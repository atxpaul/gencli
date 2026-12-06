import { existsSync } from 'node:fs';
import semver from 'semver';
import { ask } from './ask.js';

const commandPattern = /^[a-z0-9][a-z0-9._-]*$/i;
const required = value => Boolean(value.trim()) || 'Please add a value.';

export async function questions() {
    const name = await ask({
        name: 'name',
        message: 'CLI name',
        hint: 'kebab-case only',
        validate(value) {
            if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value) ||
                value.length > 214) {
                return 'Enter a valid npm package name in kebab-case.';
            }
            return !existsSync(value) || `Directory already exists: ./${value}`;
        },
    });
    const command = await ask({
        name: 'command',
        message: 'CLI command',
        hint: '(optional: if different from CLI name)',
        validate: value => !value || commandPattern.test(value) || 'Enter a valid command name.',
    });
    const description = await ask({
        name: 'description',
        message: 'CLI description',
        validate: required,
    });
    const version = await ask({
        name: 'version',
        message: 'CLI version',
        initial: '0.0.1',
        validate: value => Boolean(semver.valid(value)) || 'Enter a valid semantic version.',
    });
    const license = await ask({ name: 'license', message: 'CLI license', initial: 'UNLICENSED', validate: required });
    const authorName = await ask({ name: 'authorName', message: 'CLI author name', validate: required, remember: true });
    const authorEmail = await ask({ name: 'authorEmail', message: 'CLI author email', validate: required, remember: true });
    const authorUrl = await ask({ name: 'authorUrl', message: 'CLI author URL', validate: required, remember: true });

    return {
        name,
        command: command || name,
        description,
        version: version.trim().replace(/^v/, ''),
        license,
        author: { name: authorName, email: authorEmail, url: authorUrl },
    };
}
