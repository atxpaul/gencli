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

## Publishing

Configure a GitHub Actions trusted publisher in the npm package settings.
Use organization or user `atxpaul`, repository `gencli`, and workflow filename
`npm.yml`. Leave the environment field empty. The workflow uses OIDC.

To publish, update the package version and lockfile, merge the changes, and
publish a GitHub Release tagged `v<version>` from that commit. The npm workflow
runs verification on Node.js 22 and 24 before publishing.
