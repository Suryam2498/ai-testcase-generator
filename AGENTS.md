# AGENTS.md

This repository currently contains no application source code or build
configuration. This document defines conventions and expectations for
agentic coding agents (e.g., OpenCode, Cursor, Copilot, etc.) that may
operate in this workspace as the project evolves.

If and when a specific language or framework is introduced, update this
file to reflect the concrete toolchain and standards.

---------------------------------------------------------------------
## 1. Build, Lint, and Test Commands

At the time of writing:

- No package manager is configured.
- No build system is configured.
- No linter is configured.
- No test framework is configured.

Agents introducing a stack must:

- Choose a well-supported ecosystem (e.g., Node.js, Python, Go, Rust).
- Add explicit build, lint, and test scripts.
- Update this section with exact commands.

### Expected Command Conventions (When Added)

Agents should standardize on the following patterns:

- Install dependencies:
  - Node: `npm install` or `pnpm install`
  - Python: `pip install -r requirements.txt`
  - Go: `go mod tidy`
  - Rust: `cargo build`

- Run full test suite:
  - Node (Jest/Vitest): `npm test`
  - Python (pytest): `pytest`
  - Go: `go test ./...`
  - Rust: `cargo test`

- Run a single test:
  - Jest/Vitest: `npm test -- path/to/file.test.ts`
  - Pytest (file): `pytest path/to/test_file.py`
  - Pytest (single test):
    `pytest path/to/test_file.py::TestClass::test_name`
  - Go: `go test ./package -run TestName`
  - Rust: `cargo test test_name`

- Run linter:
  - Node (ESLint): `npm run lint`
  - Python (ruff/flake8): `ruff check .`
  - Go: `golangci-lint run`
  - Rust: `cargo clippy`

- Format code:
  - Node (Prettier): `npm run format`
  - Python (black): `black .`
  - Go: `gofmt -w .`
  - Rust: `cargo fmt`

When a stack is added, define canonical scripts in a single entry point
(e.g., `Makefile`, `package.json`, or `justfile`) so agents do not guess.

---------------------------------------------------------------------
## 2. Repository Structure Guidelines

Until a concrete architecture exists, follow these structural rules:

- Keep source code under `src/`.
- Keep tests under `tests/` (or colocated `*.test.*` files).
- Keep scripts under `scripts/`.
- Keep documentation under `docs/`.
- Do not mix generated files with handwritten source.
- Avoid committing build artifacts.

Agents must not introduce deep nesting without justification.

---------------------------------------------------------------------
## 3. Code Style and Conventions

These rules apply regardless of language unless overridden by a
language-specific style guide added later.

### General Principles

- Prefer clarity over cleverness.
- Keep functions small and single-purpose.
- Avoid premature abstraction.
- Use explicit naming over comments where possible.
- Minimize global mutable state.

### Imports and Dependencies

- Group imports in this order:
  1. Standard library
  2. Third-party dependencies
  3. Local project modules
- Separate groups with a blank line.
- Avoid wildcard imports.
- Remove unused imports.
- Do not introduce heavy dependencies for trivial tasks.

### Formatting

- Use an automatic formatter when available.
- Use spaces, not tabs.
- Keep line length <= 100 characters unless the ecosystem defaults differ.
- Ensure files end with a newline.
- Avoid trailing whitespace.

### Types and Type Safety

- Prefer static typing when the language supports it.
- Avoid `any` / dynamic escape hatches unless unavoidable.
- Encode invariants in types where possible.
- Validate external input at boundaries.

### Naming Conventions

- Use descriptive, intention-revealing names.
- Avoid abbreviations unless standard (e.g., `id`, `url`).
- Functions: verbs or verb phrases.
- Variables: nouns.
- Types/classes: PascalCase.
- Constants: UPPER_SNAKE_CASE (if idiomatic for language).

### Error Handling

- Never silently swallow errors.
- Prefer explicit error returns over panics/exceptions in libraries.
- Add context when rethrowing or wrapping errors.
- Fail fast on programmer errors.
- Log at boundaries, not deep in core logic.

### Logging

- Do not log sensitive data.
- Use structured logging when available.
- Avoid excessive debug noise in production paths.

### Testing Standards

- Every non-trivial function should have tests.
- Test behavior, not implementation details.
- Cover edge cases and failure modes.
- Avoid brittle snapshot tests unless justified.
- Keep tests deterministic.

---------------------------------------------------------------------
## 4. Git and Commit Conventions

- Use imperative commit messages:
  - "Add user validation"
  - "Fix race condition in cache"
- Keep commits focused and atomic.
- Do not commit secrets or `.env` files.
- Do not rewrite history unless explicitly required.

Suggested commit prefixes:

- `feat:` new functionality
- `fix:` bug fix
- `refactor:` internal restructuring
- `test:` tests only
- `docs:` documentation only

---------------------------------------------------------------------
## 5. Security and Safety Rules

- Never hardcode credentials.
- Validate all external input.
- Escape or parameterize database queries.
- Avoid shell injection risks.
- Prefer least-privilege configurations.

If authentication, payments, or cryptography are introduced, this file
must be expanded with stricter guidance.

---------------------------------------------------------------------
## 6. Cursor and Copilot Rules

At the time of writing:

- No `.cursor/rules/` directory exists.
- No `.cursorrules` file exists.
- No `.github/copilot-instructions.md` exists.

If any of these are added, their constraints must be incorporated into
this document and treated as authoritative.

---------------------------------------------------------------------
## 7. Agent Operating Rules

Agents working in this repository must:

- Avoid destructive commands unless explicitly requested.
- Avoid rewriting unrelated files.
- Update this file when introducing new tooling.
- Prefer small, incremental changes.
- Add tests alongside new functionality.

When the first real stack is introduced, replace placeholder sections
with concrete commands and conventions.

---------------------------------------------------------------------
End of AGENTS.md
