import process from 'node:process';
import chalk from 'chalk';
import pkg from '../package.json' with { type: 'json' };

export function init({ clear = true }) {
    if (clear && process.stdout.isTTY) console.clear();
    const title = chalk.bgHex('#6cc24a').black.bold(' gencli for generating node CLI ');
    console.log(`\n${title} v${pkg.version} ${chalk.dim('by AtxPaul')}\n${chalk.dim(pkg.description)}\n`);
}
