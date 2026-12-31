import streamDeck, { LogLevel } from '@elgato/streamdeck';

import { GhosttyWindowAction } from './actions/GhosttyWindowAction';
import { ProjectAction } from './actions/ProjectAction';
import { UsageAction } from './actions/UsageAction';

// Enable logging for debugging
streamDeck.logger.setLevel(LogLevel.DEBUG);

// Register the actions
streamDeck.actions.registerAction(new GhosttyWindowAction());
streamDeck.actions.registerAction(new UsageAction());
streamDeck.actions.registerAction(new ProjectAction());

// Connect to the Stream Deck
streamDeck.connect();
