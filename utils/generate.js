import { chmod, cp, lstat, mkdtemp, rename, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import process from 'node:process';
import chalk from 'chalk';
import { execa } from 'execa';
import ora from 'ora';
import pkg from '../package.json' with { type: 'json' };
import { questions } from './questions.js';

const template = new URL('../template/', import.meta.url);

export async function generate() {
    const { command, ...metadata } = await questions();
    const outDir = resolve(metadata.name);
    const displayDir = `./${metadata.name}`;
    const tempDir = await mkdtemp(join(process.cwd(), '.gencli-'));
    const spinner = ora('Installing dependencies…').start();

    try {
        const dependencies = Object.fromEntries(
            ['chalk', 'meow'].map(name => [name, pkg.dependencies[name]]),
        );
        const manifest = {
            ...metadata,
            type: 'module',
            engines: pkg.engines,
            bin: { [metadata.name]: 'index.js', [command]: 'index.js' },
            dependencies,
        };

        await cp(template, tempDir, { recursive: true });
        await rename(join(tempDir, 'gitignore'), join(tempDir, '.gitignore'));
        await writeFile(join(tempDir, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`);
        await chmod(join(tempDir, 'index.js'), 0o755);
        await execa('npm', ['install', '--package-lock'], { cwd: tempDir });

        const existing = await lstat(outDir).catch(error => {
            if (error.code !== 'ENOENT') throw error;
        });
        if (existing) throw new Error(`Directory already exists: ${displayDir}`);
        await rename(tempDir, outDir);
        spinner.succeed('CLI Generated');
    } catch (error) {
        spinner.fail('Generation failed');
        throw error;
    } finally {
        await rm(tempDir, { recursive: true, force: true });
    }

    const files = ['index.js', '.gitignore', 'package.json', 'package-lock.json',
        'utils/cli.js', 'utils/init.js', 'utils/log.js'];
    console.log(chalk.dim(`\nCreating files in ${chalk.green(displayDir)} directory:\n`));
    for (const file of files) console.log(`${chalk.green('CREATED')} ${file}`);
    console.log(chalk.green(`\nALL DONE: ${files.length} files created in ${displayDir}`));
}
