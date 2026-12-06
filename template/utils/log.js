import chalk from 'chalk';

export function log(info) {
    console.log(`\n${chalk.yellow.inverse(' DEBUG LOG ')}\n`, info, '\n');
}
