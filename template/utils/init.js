import process from 'node:process';
import chalk from 'chalk';
import pkg from '../package.json' with { type: 'json' };

export function init({ clear = true }) {
    if (clear && process.stdout.isTTY) console.clear();
    const title = chalk.bgHex('#6cc24a').black.bold(` ${pkg.name} `);
    const author = pkg.author.name ? chalk.dim(` by ${pkg.author.name}`) : '';
    console.log(`\n${title} v${pkg.version}${author}\n${chalk.dim(pkg.description)}\n`);
}
