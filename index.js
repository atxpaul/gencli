#!/usr/bin/env node

import process from 'node:process';
import { CancelledPrompt } from './utils/ask.js';
import { cli } from './utils/cli.js';
import { generate } from './utils/generate.js';
import { init } from './utils/init.js';
import { log } from './utils/log.js';

const { input, flags } = cli;

if (input.includes('help')) cli.showHelp(0);

try {
    init(flags);
    await generate();
    if (flags.debug) log(flags);
} catch (error) {
    if (error instanceof CancelledPrompt) {
        console.error('Generation cancelled.');
        process.exitCode = 130;
    } else {
        console.error(error instanceof Error ? error.message : error);
        if (flags.debug) console.error(error);
        process.exitCode = 1;
    }
}
