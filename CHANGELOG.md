# Changelog

Otter Notes is a fork of Beaver Notes 4.x (Electron).

## 4.4.2 — 2026-12-11

### Added
- Update check against GitHub releases. The app asks
  `api.github.com/repos/kimodelle/otter-notes/releases/latest` on start and
  every 24 hours. When a newer version exists, a prompt offers the download
  page, Later, or "Don't tell me again" for that version. The app never
  installs an update by itself.
- Maintainer switch: `OTTER_NOTES_DISABLE_UPDATES=1` turns the check off. The
  app then makes no request to GitHub, and the About page says updates come
  from the package manager. Flatpak builds are off by default.
- About page shows the repo, the bug tracker and the upstream project.

### Changed
- Updates run on our own repository, not on the Beaver Notes feed.

## 4.4.1 — 2026-12-11

First community build.

### Changed
- Rebranded as Otter Notes: name, app id `io.github.kimodelle.otter-notes`,
  icons from the otter logo, README and metadata.
- Data lives in `~/.config/Otter Notes`. On first start the app copies data
  from `~/.config/Beaver Notes` or `~/.config/Beaver-notes` if the new folder
  is empty.
- Auto-updater is off, so an upstream 5.x build cannot replace this one.
- AppImage uses normal (gzip) compression instead of xz, because xz read at
  11 MB/s through the AppImage mount and the start took minutes.

### Fixed
- Linux start failure. On some systems the GPU process could not start under
  Chromium's sandbox. The page failed to load and the app exited with
  `GPU process isn't usable`. Every Linux build now passes
  `--disable-gpu-sandbox`. Hardware acceleration stays on; the renderer
  sandbox is not touched. Chromium itself leaves the GPU process unsandboxed
  on Linux with X11 for the same reason.

### Packages
- `otter-notes-4.4.1-x86_64.AppImage`
- `otter-notes-4.4.1-amd64.deb`
- `otter-notes-4.4.1-x86_64.rpm`
- `otter-notes-4.4.1-x64.tar.gz`
- Flatpak `io.github.kimodelle.otter_notes` (local test build)

### Known limits
- The renderer runs with `nodeIntegration: true`, so Chromium's renderer
  sandbox is off. This comes from upstream 4.4.0 and is the largest security
  gap. Fix later with a preload and `sandbox: true`.
- Notes inside the Flatpak live in
  `~/.var/app/io.github.kimodelle.otter_notes/config/Otter Notes`.
