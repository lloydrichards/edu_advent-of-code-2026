# edu_advent-of-code-2026

A TypeScript workspace built with Effect. Runtime: `bun`. Package manager: `bun@1.4.2`.

## Get started

Use Bun 1.4.2 and Node.js 24 or later. Run from the project root:

```sh
bun install
```

## Workspaces

| Workspace                    | Responsibility                       |
| ---------------------------- | ------------------------------------ |
| [apps/cli-app](apps/cli-app) | A command-line interface application |

Shared compiler configuration lives in `packages/config-typescript`. Workspace READMEs describe local setup, configuration, and development commands.

Complete any database or environment setup in those guides before starting the apps. Run development commands from each app directory, or use your monorepo tool to run the apps together.

## Commands

Run from the project root. Build and test commands run in workspaces that define the corresponding script. Without a monorepo tool, use the commands in each workspace README.

| Command              | Purpose                    |
| -------------------- | -------------------------- |
| `bun run build`      | Build workspaces           |
| `bun run type-check` | Check workspace TypeScript |

- `bun run lint` lints source files.
- `bun run format` formats files.
  When a package has tests, add a `"test": "vitest run"` script to its `package.json`. Run it from the package or use the workspace test command from the root.

## Initial scaffold recipe

From a separate parent directory, create a new `edu_advent-of-code-2026` directory:

```sh
bunx stack-effect@latest create edu_advent-of-code-2026 --catalog official --catalog labs --target workspace/edu_advent-of-code-2026:workspace-devenv-husky,workspace-devenv-nix-flake --target cli/:cli-command-hello --yes
```

This records the stack selection when this README was first generated. It does not include later code changes or targets added with `stack-effect add`. `@latest` and catalog updates can change the generated output.

See the [Stack Effect documentation](https://stack-effect.lloydrichards.dev) for CLI commands, targets, modules, and catalog options.
