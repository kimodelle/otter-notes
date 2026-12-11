# Working notes for this repo

Otter Notes is a fork of Beaver Notes 4.4.0 (Electron + Vue). Read `README.md`
first, then `CHANGELOG.md`.

## Backlog

`docs/upstream-bugs.md` lists the 161 issues reported against Beaver Notes 4.x
before the v5 rewrite. It is the backlog for this app.

- Open that file before you change a feature or fix a bug. Look for the area you
  touch.
- Most items are closed, but many were closed by the v5 rewrite without a fix.
  Read the issue thread before you assume an item is solved.
- When a fix lands, add `(fixed in <version>)` to that row.

## Rules

- Keep `--disable-gpu-sandbox` in every Linux build. See "Linux GPU note" in
  `README.md`.
- Never add `--no-sandbox`.
- Notes must not be lost. Test data migration before a release.
