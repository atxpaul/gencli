# atx-cli-generator

Generate a Node.js CLI with native ES modules. Requires Node.js 22 or newer and npm.

```sh
npx --package atx-cli-generator gencli
```

For a global installation, run `npm install -g atx-cli-generator`, then use either `gencli` or `ncli`.

The prompts ask for the package name, an optional command alias, and package metadata.
The generator creates a new directory, installs its dependencies, and writes a lockfile.
The generated package uses `"type": "module"` and includes separate modules for
argument parsing, the welcome banner, and debug output.

Run the new CLI with `node index.js --help` from its directory. Run `gencli --help`
to see the generator's options.
