# Upstream bug list: Beaver Notes 4.x

Issues from the old Electron app (`Beaver-Notes/Beaver-Notes`), reported before the
v5 rewrite on 2026-11-27. This is the backlog for Otter Notes 4.x. Check it before
you change a feature, and add a "fixed in" note when a fix lands.

Two warnings about the source data:

- Most items are **closed**, but many were closed by the v5 rewrite without a fix.
  A closed item is not a solved item. Read the thread.
- The issue labels are unreliable. The area groups below are mine, made from
  the titles.

Collected 2026-12-11: 161 issues (9 open, 67 labelled bug).

## Summary

| Area | Open | Bug | Request | Total |
|---|---|---|---|---|
| Data loss and corruption | 0 | 2 | 0 | 2 |
| Crashes and performance | 0 | 2 | 1 | 4 |
| Sync and backup | 0 | 1 | 1 | 5 |
| Encryption and passwords | 0 | 2 | 0 | 3 |
| Export and import | 4 | 3 | 4 | 12 |
| Notes, folders and tags | 1 | 15 | 10 | 35 |
| Editor and formatting | 2 | 20 | 13 | 48 |
| Images, files and media | 1 | 3 | 1 | 8 |
| Links between notes | 0 | 5 | 0 | 7 |
| Search and command prompt | 0 | 1 | 1 | 2 |
| Linux and packaging | 0 | 1 | 2 | 5 |
| Windows | 0 | 1 | 0 | 2 |
| macOS | 0 | 0 | 0 | 1 |
| Interface and windows | 0 | 3 | 1 | 6 |
| Localization | 0 | 2 | 1 | 3 |
| Other | 1 | 6 | 5 | 18 |

## Data loss and corruption

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 386 | Pictures from clipboard are lost in next session | bug | closed | 2025-12-27 | 4 |
| 405 | Notes getting deleted / lost | bug | closed | 2026-02-19 | 2 |

## Crashes and performance

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 398 | Blank Notifications Keep Popping | bug | closed | 2026-02-08 | 7 |
| 97 | The current development branch contain some changes I extra made you need to know | - | closed | 2024-01-28 | 5 |
| 221 | Preview of KaTeX equations lag behind formula | request | closed | 2024-07-16 | 1 |
| 393 | The language does not change when "Portuguese (Brazil)" is selected. | bug | closed | 2026-01-06 | 0 |

## Sync and backup

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 261 | Providing Self Host Cloud Sync | - | closed | 2024-11-01 | 9 |
| 293 | Git sync with encryption | request | closed | 2025-05-20 | 3 |
| 140 | Syncing note written yesterday on another device | bug | closed | 2024-03-09 | 3 |
| 406 | [Bug] Vite pre-transform error: Failed to resolve @/composable/translations in packages/renderer/src/utils/sync.js | - | closed | 2026-02-20 | 1 |
| 450 | Clicking sync button doesn't sync embedded images | - | closed | 2026-08-22 | 0 |

## Encryption and passwords

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 116 | Notes encryption can be bypassed during the running | bug | closed | 2024-02-11 | 39 |
| 395 | Reset password | bug | closed | 2026-01-24 | 3 |
| 264 | Encrypt the whole notebook with one password | - | closed | 2024-11-14 | 1 |

## Export and import

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 425 | Typst Support | request | open | 2026-06-15 | 1 |
| 410 | Import .onepkg notebooks from OneNote | request | open | 2026-03-27 | 1 |
| 457 | Import google keep notes on beaver notes | request | open | 2026-09-28 | 0 |
| 359 | Export in one page PDF | request | open | 2025-10-24 | 0 |
| 423 | Export folder is empty | bug | closed | 2026-06-09 | 5 |
| 167 | 'Export failed' message on exporting in Flatpak | bug | closed | 2024-04-25 | 5 |
| 244 | Problem with .md import | - | closed | 2024-09-09 | 3 |
| 184 | Ctrl+P opens print menu instead of the command prompt | - | closed | 2024-05-16 | 3 |
| 227 | Data.json structure parity of pocket(Android) and desktop app not given | - | closed | 2024-08-05 | 2 |
| 280 | PDF Export Shows Click to Draw for Drawing Block | bug | closed | 2025-03-10 | 1 |
| 342 | Docker server version | - | closed | 2025-07-31 | 0 |
| 222 | Importing notes from .md files | - | closed | 2024-07-18 | 0 |

## Notes, folders and tags

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 226 | Daily Notes/Journal like Logseq, Reflect Notes, etc | request | open | 2024-08-05 | 2 |
| 409 | Adding new note from the Edited Note section will not add it anywhere. | bug | closed | 2026-03-10 | 5 |
| 354 | Auto-switch to the new note on click on Add note button | bug | closed | 2025-10-15 | 5 |
| 220 | Inconsistent naming of "Beaver Notes" on Windows (actual name, uninstall info, shortcut) | - | closed | 2024-07-16 | 5 |
| 291 | Adding tags via keyboard problem | bug | closed | 2025-05-17 | 4 |
| 275 | Pasting Multi-Line Text into a New Note Removes New Lines | - | closed | 2025-01-31 | 4 |
| 360 | Add date (today) into the note with the / command | request | closed | 2025-11-04 | 3 |
| 211 | Feature request: Folder tree | - | closed | 2024-07-08 | 3 |
| 124 | Choice of colors for tags | - | closed | 2024-02-21 | 3 |
| 85 | Add a control to adjust the global font size in notes | request | closed | 2024-01-23 | 3 |
| 404 | Icon folder customization bug (v. 4.3) | bug | closed | 2026-02-19 | 2 |
| 399 | New note creation issues | bug | closed | 2026-02-11 | 2 |
| 397 | Images not displaying when re-opening note | bug | closed | 2026-01-26 | 2 |
| 273 | Support `--user-data-dir="/path/to/dir"` parameter for `Beaver-notes.exe` | bug | closed | 2025-01-07 | 2 |
| 229 | Color picker for tags & highlights | request | closed | 2024-08-07 | 2 |
| 125 | Add the option to organize notes in a sidebar. | request | closed | 2024-02-22 | 2 |
| 422 | Search notes in folders (Beaver pocket1.6) | - | closed | 2026-06-05 | 1 |
| 419 | When impiort a markdown folder, create a beaver folder by that name | bug | closed | 2026-04-06 | 1 |
| 392 | Title not updated when creating a new note or following a page link | bug | closed | 2026-01-03 | 1 |
| 389 | Creating, editing, deleting or accessing a link in a note is very awkward | request | closed | 2025-12-27 | 1 |
| 388 | Titles can no longer be collapsed | bug | closed | 2025-12-27 | 1 |
| 385 | New note isn't editable in Linux-Version | bug | closed | 2025-12-27 | 1 |
| 361 | Footnotes are conflicting with exposants | bug | closed | 2025-11-08 | 1 |
| 290 | Feature Idea: Kanban Boards in Beaver-Notes | - | closed | 2025-05-08 | 1 |
| 288 | Wrong download link on Beaver Notes website | - | closed | 2025-04-29 | 1 |
| 285 | Note to note link not working | - | closed | 2025-04-13 | 1 |
| 169 | Cannot Create Tags in Note Editor | bug | closed | 2024-04-26 | 1 |
| 101 | New Note > Add title > Clicking enter and or numpad enter does not "focus note" | - | closed | 2024-01-31 | 1 |
| 448 | 5.0 Beta 2: If you quickly type the text in the title, the end of the title is eaten up | bug | closed | 2026-08-13 | 0 |
| 441 | Feature Request: Folder Operations | request | closed | 2026-07-26 | 0 |
| 431 | Deleting folder confirmation popup typo | bug | closed | 2026-06-30 | 0 |
| 408 | Make folder icon smaller | - | closed | 2026-03-07 | 0 |
| 387 | The entire note should be clickable | request | closed | 2025-12-27 | 0 |
| 374 | Create new note while editing an existing one | request | closed | 2025-11-28 | 0 |
| 341 | Adding Folder | request | closed | 2025-07-31 | 0 |

## Editor and formatting

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 444 | Bug: Lack of Right-to-Left (RTL) text support in editor and reader | bug | open | 2026-07-26 | 3 |
| 445 | Feature Request: Add popular built-in color themes (Dracula, Nord, Catppuccin, Tokyo Night, etc.) | request | open | 2026-07-26 | 0 |
| 192 | Collapsible Block | request | closed | 2024-06-12 | 21 |
| 149 | Editing pasted text looses formatting | bug | closed | 2024-03-17 | 10 |
| 243 | Can't Paste Formatted Text | - | closed | 2024-09-08 | 8 |
| 81 | Request to close spellchecker | bug | closed | 2024-01-20 | 7 |
| 164 | Feature request: Text Colour and Portable Mode | request | closed | 2024-04-24 | 6 |
| 223 | Releases hash / checksum for Windows mixes portable and setup + portable has wrong file name | - | closed | 2024-07-20 | 4 |
| 282 | I can't write under the table because there is no line below | bug | closed | 2025-03-23 | 3 |
| 276 | (custom) Theme Colors | - | closed | 2025-02-05 | 3 |
| 269 | Error listen EADDRINUSE address already in use 3000 | - | closed | 2024-12-30 | 3 |
| 219 | Release portable ZIP for Windows without autoupdater, works better with package managers like Scoop and WinGet | request | closed | 2024-07-16 | 3 |
| 146 | Full width option in the editor | request | closed | 2024-03-12 | 3 |
| 66 | Code blocks don't work well | bug | closed | 2024-01-08 | 3 |
| 452 | Weird behavior when switching between text colors and highlight colors | - | closed | 2026-08-22 | 2 |
| 346 | Clear Formatting | request | closed | 2025-08-22 | 2 |
| 335 | Interface settings and editor details adjusted | - | closed | 2025-07-12 | 2 |
| 274 | 'Clear Font - OLED' causes UI shrinkage in Fullscreen Mode | - | closed | 2025-01-24 | 2 |
| 268 | Filename of artifact vs. SHA256 list does not match | - | closed | 2024-12-27 | 2 |
| 266 | Some errors and Undo not working after embed | bug | closed | 2024-12-22 | 2 |
| 195 | Indentation error in code block | bug | closed | 2024-06-17 | 2 |
| 172 | Tabbing to indent a bullet indents text but not bullet | bug | closed | 2024-05-03 | 2 |
| 152 | The editor toolbar insertion of table issues. | request | closed | 2024-03-20 | 2 |
| 143 | Cursor in URL Input field | request | closed | 2024-03-11 | 2 |
| 102 | Upgraded "select font" options | - | closed | 2024-02-01 | 2 |
| 70 | A little problem about font load | bug | closed | 2024-01-12 | 2 |
| 428 | Pressing ESC is not letting me get out of reader mode | bug | closed | 2026-06-30 | 1 |
| 421 | reader mode | bug | closed | 2026-04-20 | 1 |
| 391 | Page link selection/editing | bug | closed | 2026-01-03 | 1 |
| 362 | Cannot paste text including links | bug | closed | 2025-11-08 | 1 |
| 349 | Checkboxes and text does not line up in Windows | bug | closed | 2025-09-11 | 1 |
| 345 | Checkboxes and text does not line up | - | closed | 2025-08-14 | 1 |
| 339 | Pressing enter after using the slash command does not use the selected option (Only works via mouse click) | bug | closed | 2025-07-22 | 1 |
| 338 | Make the Collapsible Headers in line with the rest of the content | request | closed | 2025-07-22 | 1 |
| 292 | Pasting into the code block does not work well | bug | closed | 2025-05-19 | 1 |
| 287 | Copy/Paste Return Behavior | bug | closed | 2025-04-26 | 1 |
| 241 | Spellcheck doesn't provide suggestions | request | closed | 2024-09-07 | 1 |
| 197 | In a block of code, pressing the Tab key does not indent 4 spaces properly | - | closed | 2024-06-19 | 1 |
| 185 | Scrollbar doesn't switch to dark colors on dark mode | bug | closed | 2024-05-19 | 1 |
| 100 | Paste from clipboard support (not just drag and drop) | request | closed | 2024-01-31 | 1 |
| 92 | Leave some space at the end of editor | request | closed | 2024-01-25 | 1 |
| 57 | Using Milkdown as Markdown Parser | - | closed | 2024-01-04 | 1 |
| 442 | Feature Request: Table Operations | - | closed | 2026-07-26 | 0 |
| 430 | Auto mode in code block should show currently detected language | bug | closed | 2026-06-30 | 0 |
| 356 | Making the status of collapsible headings visible | request | closed | 2025-10-20 | 0 |
| 329 | Custom fonts | - | closed | 2025-06-23 | 0 |
| 326 | Header list jump doesn't work when clicking | - | closed | 2025-06-02 | 0 |
| 281 | Can't Write If There is a Drawing Block | bug | closed | 2025-03-10 | 0 |

## Images, files and media

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 458 | Bug: Uploading videos dont seem to work | - | open | 2026-10-26 | 0 |
| 160 | AppImage Questions | request | closed | 2024-04-19 | 4 |
| 454 | Downloaded "AppImage" file's name doesn't match given cmd-line snippet | - | closed | 2026-09-11 | 1 |
| 424 | Image alignment icons/symbols | bug | closed | 2026-06-14 | 1 |
| 344 | Image Insertion via dialog | bug | closed | 2025-08-13 | 1 |
| 267 | After embedding, not able to make a new line | - | closed | 2024-12-22 | 1 |
| 239 | Wrong name for "video" button | bug | closed | 2024-09-06 | 1 |
| 451 | Embedding files like .zip or .txt or any type doesn't work | - | closed | 2026-08-22 | 0 |

## Links between notes

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 258 | Link feature doesn't work | bug | closed | 2024-10-22 | 2 |
| 151 | Hyperlink issue | - | closed | 2024-03-19 | 2 |
| 350 | Links box doesn't hide | bug | closed | 2025-09-15 | 1 |
| 216 | broken github link | - | closed | 2024-07-13 | 1 |
| 390 | Link tooltip wrong shortcut | bug | closed | 2026-01-03 | 0 |
| 357 | A link should end with a space | bug | closed | 2025-10-20 | 0 |
| 351 | Link box have 2 bugs | bug | closed | 2025-09-15 | 0 |

## Search and command prompt

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 443 | Feature Request: Exit button in Search & Word Count (Minor Enhancement) | request | closed | 2026-07-26 | 1 |
| 327 | Search menu doesn't always jump to found results | bug | closed | 2025-06-02 | 1 |

## Linux and packaging

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 154 | Flatpak | request | closed | 2024-04-12 | 6 |
| 375 | Signed Installer | - | closed | 2025-11-28 | 5 |
| 358 | Flatpak runtime EOL | - | closed | 2025-10-22 | 1 |
| 348 | CTRL+N not working flatpak version 4.1.0 | bug | closed | 2025-09-05 | 1 |
| 343 | Small Bug with the Flatpak App | request | closed | 2025-08-02 | 1 |

## Windows

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 271 | v3.8.0 does not have Windows ARM64 artifacts | - | closed | 2025-01-06 | 4 |
| 383 | Download for Windows button not working | bug | closed | 2025-12-06 | 1 |

## macOS

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 407 | What is the minimum macOS version required to run version 4.3.0 | - | closed | 2026-03-05 | 2 |

## Interface and windows

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 262 | Margins around application window when tiling | bug | closed | 2024-11-08 | 6 |
| 171 | Huge zoom on focus mode | bug | closed | 2024-04-27 | 4 |
| 336 | Add Column Layout Option | request | closed | 2025-07-12 | 2 |
| 238 | Zoom in/out | - | closed | 2024-09-04 | 2 |
| 187 | Option to hide the File, Edit, etc menus | - | closed | 2024-05-19 | 2 |
| 429 | Right mouse button click menu is not opening correctly | bug | closed | 2026-06-30 | 1 |

## Localization

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 230 | Duplicate Japanese text in header | bug | closed | 2024-08-11 | 7 |
| 242 | Add Translation for Page Types in Drawing | bug | closed | 2024-09-08 | 1 |
| 109 | Language support for v. 2.7.0 | request | closed | 2024-02-06 | 0 |

## Other

| # | Title | Type | State | Reported | Comments |
|---|---|---|---|---|---|
| 453 | Brew install script uses deprecated "postflight" scripts rather than supported "postflight_steps" | - | open | 2026-09-08 | 0 |
| 233 | Drawing Support | request | closed | 2024-08-29 | 6 |
| 214 | "Focus Mode" on Ultra Wide Monitor Fails | - | closed | 2024-07-12 | 6 |
| 240 | Add Emphasizer for Buttons in Drawing | bug | closed | 2024-09-06 | 5 |
| 173 | Make setting page cleaner | request | closed | 2024-05-04 | 5 |
| 71 | Some questions about style | - | closed | 2024-01-14 | 4 |
| 363 | I can't get early access to beta on the Play Store. | - | closed | 2025-11-18 | 3 |
| 263 | Option to adjust text width | request | closed | 2024-11-10 | 3 |
| 259 | 添加不了图片，播放不了视频,导入导出无用 | bug | closed | 2024-10-23 | 3 |
| 249 | Add Colours for Drawing | - | closed | 2024-09-23 | 3 |
| 245 | Start on the overview page | request | closed | 2024-09-13 | 2 |
| 215 | Unable to install from scoop | bug | closed | 2024-07-13 | 2 |
| 207 | Is it possible to replace the default ctrl+shift+z with ctrl+z? | - | closed | 2024-07-04 | 2 |
| 418 | Attached file cannot be saved | bug | closed | 2026-04-04 | 1 |
| 364 | update for runtime missing on flathub | - | closed | 2025-11-24 | 1 |
| 265 | Doesn't work if port 3000 is in use | bug | closed | 2024-11-26 | 1 |
| 142 | Toolbar scrolls when there's enough space | bug | closed | 2024-03-11 | 1 |
| 98 | Missing vim mode/keybindings | request | closed | 2024-01-30 | 1 |

## Reported after v5 (check the version first)

These came in after the rewrite. Some may still apply to 4.x.

| # | Title | Type | State | Reported |
|---|---|---|---|---|
| 482 | Codeblock - All line numbers appear on the same line / Syntax highlighting doesn’t work | - | open | 2026-12-10 |
| 480 | Request: Restore window geometry on startup | - | open | 2026-12-05 |
| 479 | Images don't working properly | bug | open | 2026-12-05 |
| 478 | Latest Update blocks access to all local notes | bug | open | 2026-12-03 |
| 477 | Data redirect flag, like pre v5.0.0 | - | open | 2026-12-01 |
| 476 | All my notes are gone | bug | closed | 2026-11-30 |
| 475 | Desktop with Pocket local sync is impossible: Yjs commits vs data.json | - | closed | 2026-11-30 |
| 474 | a fully markdown editor | request | open | 2026-11-30 |
| 473 | Synchronization and exit failure | bug | open | 2026-11-29 |
| 472 | Synchronization Failure [BUG] #bug | - | closed | 2026-11-29 |
| 471 | Beaver Notes Appears Completely Blank | bug | open | 2026-11-29 |
| 470 | Add option to get Markdown source code | request | open | 2026-11-29 |
| 469 | New password confirmation fails when trying to change password | bug | open | 2026-11-29 |
| 468 | Disable mandatory Encryption | bug | open | 2026-11-29 |
| 467 | Menu Bar hiding logic is odd | bug | open | 2026-11-29 |
| 466 | Can't close application | bug | open | 2026-11-29 |
