# Hermes Bot Quick Switch

A lightweight, zero-dependency Hermes Desktop plugin that lets you jump directly to Bot #1–#9 with **`⌘1`–`⌘9`** (macOS) or **`Ctrl+1`–`Ctrl+9`** (Windows / Linux) — just like switching browser tabs.

## Why?

In Hermes Desktop, `⌘1`–`⌘9` is bound to `view.tabSlot.1..9` ahead of `profile.switch.1..9`, so whenever tabs are open, `⌘+number` switches pane/session tabs instead of switching bots.

This plugin intercepts `⌘1`–`⌘9` / `Ctrl+1`–`Ctrl+9` in the capture phase and activates the Nth bot in your Bots roster directly.

## Features

- **Direct `⌘1`–`⌘9` / `Ctrl+1`–`Ctrl+9` switching** (supports both top-row `Digit1–9` and `Numpad1–9`).
- **Works across views**: even if you are on the Sessions tab on cold start, it wakes the Bots pane and switches to the target bot.
- **Safe guards**: automatically stands down inside dialogs, sheets, the `⌘K` command palette, IME composition, and HUD mode.
- **Zero visual clutter**: no badges, no DOM mutations, no extra observers.
- **Command Palette toggle (`⌘K`)**: `Bot Quick Switch: ⌘1–9 switch bot` (`On` / `Off`).

## Installation

### Option 1: Install from Hermes Desktop
Open **Settings → Plugins → Install from Git** and enter:

```text
227uijk/hermes-bot-quick-switch
```

Then reload Hermes Desktop (`⌘R`).

### Option 2: Manual install
Copy `plugin.js` into your Hermes Desktop plugins directory:

```bash
mkdir -p ~/.hermes/desktop-plugins/bot-quick-switch
cp plugin.js ~/.hermes/desktop-plugins/bot-quick-switch/plugin.js
```

Press `⌘R` in Hermes Desktop to load it.

## License

MIT
