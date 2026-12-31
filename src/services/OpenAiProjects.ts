import * as os from 'node:os';
import * as path from 'node:path';
import { CachedRead, query } from './appDatabase';
import { OpenAiKind } from './desktopSessions';
import { DetectedProject } from './detect';
import { chatGptProjectId } from './project';

/** A ChatGPT chat or Codex thread that belongs to a project */
export interface ProjectChat {
  id: string;
  kind: OpenAiKind;
  /** The project's ChatGPT id */
  project: string;
}

const SETTINGS = ['chatgpt-sidebar-state-v2', 'local-projects', 'thread-project-assignments'];
type Fields = Record<string, unknown>;
type Row = { id: string; kind: OpenAiKind; project: string | null; cwd: string | null };

/**
 * ChatGPT projects and what is in them, from files the ChatGPT app keeps on this Mac. Never writes.
 * The files are internal to the app, so anything missing or unexpected is skipped, not an error.
 */
export class OpenAiProjects {
  private readonly catalogDb: string;
  private readonly settingsDb: string;
  private readonly cached: CachedRead<ProjectChat[]>;

  constructor(homeDir: string = os.homedir()) {
    this.catalogDb = path.join(homeDir, '.codex', 'sqlite', 'codex.db');
    this.settingsDb = path.join(homeDir, '.codex', '.codex-global-state.sqlite');
    this.cached = new CachedRead([this.catalogDb, this.settingsDb], () => this.readChats(), []);
  }

  /** Projects to offer in the settings screen, by name */
  async list(): Promise<DetectedProject[]> {
    const { 'chatgpt-sidebar-state-v2': accounts } = await this.readSettings().catch((): Fields => ({}));
    const projects = values(accounts).flatMap(account => values(account.projects)).flatMap(({ id, name }) => {
      const url = `https://chatgpt.com/g/${id}/project`;
      return chatGptProjectId(url) && typeof name === 'string' ? [{ url, folder: '', name }] : [];
    });
    // Each account has its own list, and a project can be in more than one
    return [...new Map(projects.map(project => [project.url, project])).values()].sort((a, b) => a.name.localeCompare(b.name) || a.url.localeCompare(b.url));
  }

  /** Every chat and thread in a project, newest first */
  chats(nowMs: number = Date.now()): Promise<ProjectChat[]> {
    return this.cached.get(nowMs);
  }

  /** The app's own id for a ChatGPT project, if it is set up on this Mac */
  async localId(project: string): Promise<string | undefined> {
    const { 'local-projects': local } = await this.readSettings().catch((): Fields => ({}));
    const id = values(local).find(({ chatGptBacking }) => (chatGptBacking as Fields | undefined)?.projectId === project)?.id;
    return typeof id === 'string' ? id : undefined;
  }

  private async readChats(): Promise<ProjectChat[]> {
    const [settings, rows] = await Promise.all([
      this.readSettings(),
      query(this.catalogDb, `select json_group_array(json_object('id', thread_id, 'project', project_id, 'cwd', cwd,
        'kind', iif(source_kind = 'chatgpt', 'chatgpt', 'codex')))
        from (select * from local_thread_catalog where not missing_candidate order by source_updated_at desc)`) as Promise<Row[]>,
    ]);
    // Codex threads belong to a project on this Mac, which can be linked to a ChatGPT one
    const linked = new Map<unknown, unknown>();
    const folders: [string, unknown][] = [];
    for (const { id, rootPaths, chatGptBacking } of values(settings['local-projects'])) {
      const project = (chatGptBacking as Fields | undefined)?.projectId;
      linked.set(id, project);
      for (const root of Array.isArray(rootPaths) ? rootPaths : []) {
        if (typeof root === 'string') folders.push([path.resolve(root), project]);
      }
    }
    folders.sort(([a], [b]) => b.length - a.length); // the innermost folder wins
    const assigned = (settings['thread-project-assignments'] ?? {}) as Record<string, Fields | undefined>;
    const projectOf = ({ id, kind, project, cwd }: Row): unknown => {
      if (kind === 'chatgpt') return project;
      if (assigned[id]) return linked.get(assigned[id].projectId);
      return folders.find(([root]) => cwd === root || cwd?.startsWith(`${root}/`))?.[1];
    };
    return rows.flatMap(row => {
      const project = projectOf(row);
      return typeof project === 'string' ? [{ id: row.id, kind: row.kind, project }] : [];
    });
  }

  private async readSettings(): Promise<Fields> {
    const keys = SETTINGS.map(key => `'${key}'`).join();
    const rows = await query(this.settingsDb,
      `select json_group_array(json_object('key', key, 'value', json(value))) from settings where key in (${keys})`);
    return Object.fromEntries((rows as { key: string; value: unknown }[]).map(({ key, value }) => [key, value]));
  }
}

/** The objects in an object or list, leaving out anything else */
function values(value: unknown): Fields[] {
  const all = typeof value === 'object' && value !== null ? Object.values(value) : [];
  return all.filter((each): each is Fields => typeof each === 'object' && each !== null);
}
