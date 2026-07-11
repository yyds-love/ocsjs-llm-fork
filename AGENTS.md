# Repository Guidelines

## Project Structure & Module Organization
This is a pnpm workspace for the OCS online course script project. Source packages live under `packages/`: `core` contains resolver and worker logic, `scripts` contains userscript entry points, project adapters, and CSS/Less assets, and `utils` contains shared helper utilities. Tests are in `tests/`, with resolver cases maintained in `tests/cases.json`. Build and maintenance tasks are in `scripts/`; GitHub issue templates and release workflows are in `.github/`.

## Build, Test, and Development Commands
Install dependencies with `pnpm install`. Use `pnpm dev` to run the core development build and refresh the simplified changelog. Use `pnpm build` for the production build driven by `scripts/build-core.js`. Run `pnpm tsc` before larger changes; it executes linting and the TypeScript build checks. Run `pnpm test` for resolver tests, or filter a section with `pnpm test -- --filter single` or another title keyword.

## Coding Style & Naming Conventions
The codebase is TypeScript-first and uses Prettier plus ESLint. Formatting is enforced by `pnpm lint`, which runs `pnpm format` and fixes ESLint issues under `packages/`. Prettier uses tabs, semicolons, single quotes, `printWidth: 120`, and no trailing commas. Prefer existing file naming patterns such as `question.resolver.ts`, `answer.wrapper.parser.ts`, and project adapter names under `packages/scripts/src/projects/`.

## Testing Guidelines
The current test entry is `tests/resolver.test.ts`, executed with `tsx`. Add or adjust resolver coverage by editing `tests/cases.json`; avoid changing the test runner unless the assertion behavior itself must change. Keep case groups aligned with resolver categories such as single choice, multiple choice, judgement, and completion. Always run `pnpm test` after resolver or string-matching changes.

## Commit & Pull Request Guidelines
Git history follows Conventional Commit-style subjects, including `fix:`, `perf:`, `docs:`, and scoped forms such as `fix(script): ...`. Use short imperative summaries and include a scope when it clarifies the touched package or feature. Pull requests should describe the change, list validation commands run, link related issues, and include screenshots or script output when UI or userscript behavior changes. Do not include generated release commits unless performing a release.

## Security & Configuration Tips
Avoid committing credentials, local browser profiles, or generated package outputs. Keep package versions coordinated through the workspace and prefer `workspace:*` for internal package dependencies.
