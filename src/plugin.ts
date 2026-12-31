import streamDeck, { LogLevel } from '@elgato/streamdeck';

import { GhosttyWindowAction } from './actions/GhosttyWindowAction';
import { OpenAiUsageAction } from './actions/OpenAiUsageAction';
import { ProjectAction } from './actions/ProjectAction';
import { SkydiveAction } from './actions/SkydiveAction';
import { UsageAction } from './actions/UsageAction';

// Enable logging for debugging
streamDeck.logger.setLevel(LogLevel.DEBUG);

// Register the actions
streamDeck.actions.registerAction(new GhosttyWindowAction());
streamDeck.actions.registerAction(new UsageAction());
streamDeck.actions.registerAction(new OpenAiUsageAction());
streamDeck.actions.registerAction(new ProjectAction());
streamDeck.actions.registerAction(new SkydiveAction());

// Connect to the Stream Deck
streamDeck.connect();
