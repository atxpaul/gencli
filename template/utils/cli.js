import meow from 'meow';
import pkg from '../package.json' with { type: 'json' };

export const cli = meow(`
    Usage
      ${Object.keys(pkg.bin).map(command => `$ ${command}`).join('\n      ')}

    Options
      -c, --clear     Clear the console (default: true)
      -d, --debug     Print debug info
      -h, --help      Print help
      -v, --version   Print the version
`, {
    importMeta: import.meta,
    description: false,
    allowUnknownFlags: true,
    flags: {
        clear: { type: 'boolean', default: true, shortFlag: 'c' },
        debug: { type: 'boolean', default: false, shortFlag: 'd' },
        help: { type: 'boolean', shortFlag: 'h' },
        version: { type: 'boolean', shortFlag: 'v' },
    },
});
