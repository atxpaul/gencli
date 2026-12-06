#!/usr/bin/env node

import { cli } from './utils/cli.js';
import { init } from './utils/init.js';
import { log } from './utils/log.js';

const { input, flags } = cli;

if (input.includes('help')) cli.showHelp(0);

init(flags);
if (flags.debug) log(flags);
