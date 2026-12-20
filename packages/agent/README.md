# Backoffice Design System — agent documentation

Install this package at the same version as the UI and tokens packages.
In your application's `AGENTS.md`, require agents to read
`node_modules/@valcriss/backoffice-ds-agent/dist/AGENTS.md` before designing
or changing any interface. The documentation, registry, contracts, guides and
examples are included locally, with the original relative paths preserved.

Use the public imports from `@valcriss/backoffice-ds-ui` and
`@valcriss/backoffice-ds-tokens/css`, not the reference source files in this package.

For Claude Code projects using a `CLAUDE.md` file, import the application's
`AGENTS.md` via `@AGENTS.md`.
