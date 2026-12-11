<h1 align="center">Otter Notes</h1>

<p align="center"><b>Fast. Private. Local-first.</b><br />
A community fork of Beaver Notes 4.x (Electron).</p>

## Why this fork

Beaver Notes 5.0 replaced the Electron app with a new rewrite. This fork keeps
the 4.4.0 code base, so the old look, the old behaviour and the old data file
(`config.json`) still work.

- Notes stay on your device.
- No sign-ups, no tracking, no telemetry.
- The auto-updater is turned off. This fork never installs upstream 5.x over itself.

## Install

Build a package from this repository:

```bash
npx -y yarn@1.22.22 install
npx -y yarn@1.22.22 build
npx electron-builder --config electron-builder.config.cjs --linux AppImage
```

The files land in `dist/`. Make the AppImage executable and run it.

For a `.deb`, use the same command with `--linux deb`, or add `deb` to the
target list. The `.deb` target needs `libcrypt.so.1` inside the build tool
(`libxcrypt-compat` on Arch and Artix). On a Debian host it works directly.

For a `.rpm`, add `--linux rpm`. This needs `rpmbuild` (`rpm-tools` on Arch and
Artix). The `fpm` tool inside electron-builder 24 fails with rpm 6, because the
build root changed. Build the `.rpm` with `rpmbuild` and a spec file instead.

## Where your notes live

| Build | Folder |
|---|---|
| Otter Notes (AppImage, deb, rpm) | `~/.config/Otter Notes` |
| Beaver Notes 4.x (Flatpak) | `~/.var/app/com.beavernotes.beavernotes/config/Beaver Notes` |

On the first start, Otter Notes copies data from `~/.config/Beaver Notes` or
`~/.config/Beaver-notes` if the new folder is empty. Old folders are kept.
For a Flatpak install, copy the folder by hand:

```bash
cp -a "$HOME/.var/app/com.beavernotes.beavernotes/config/Beaver Notes" \
      "$HOME/.config/Otter Notes"
```

## Linux GPU note

Every Linux build starts with `--disable-gpu-sandbox`, set in
`packages/main/src/index.js`. Without it, the GPU process fails to start on
some systems, and the app closes before a window shows. Hardware acceleration
stays on.

Why this is acceptable here:

- The renderer sandbox is separate and does not change.
- Chromium leaves the GPU process unsandboxed on Linux with X11 anyway
  (`docs/security/process-sandboxes-by-platform.md`).
- Notes are local files. The app does not browse the open web.

Do not add `--no-sandbox`. That switch turns off the renderer sandbox too.

## Automatic updates

The app asks GitHub for the latest release on start and every 24 hours. If a
newer version exists, it shows a prompt with three buttons: open the download
page, later, or do not ask again for that version. It never installs anything
by itself, because a deb or rpm must go through the package manager.

### Turn updates off (distribution maintainers)

Start the app with `OTTER_NOTES_DISABLE_UPDATES=1`. The app then makes no network
request to GitHub, and the About page says that updates come from the package
manager. Put the variable in your launcher script or desktop file.

Flatpak builds are off by default, because `flatpak update` owns them.

Example launcher for a distribution package:

```sh
exec env OTTER_NOTES_DISABLE_UPDATES=1 "/opt/Otter Notes/otter-notes" "$@"
```

## Backlog

`docs/upstream-bugs.md` lists the 161 issues reported against Beaver Notes 4.x
before the v5 rewrite, grouped by area. Check it before you change a feature.
`AGENTS.md` tells helpers and agents to use it.

## Credits

Otter Notes is built on [Beaver Notes](https://github.com/Beaver-Notes/Beaver-Notes)
by Daniele Rolli and its contributors. License: MIT. See `LICENSE`.

This fork is not connected to the Beaver Notes project.
