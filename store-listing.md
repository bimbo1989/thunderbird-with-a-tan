# Store listing — addons.thunderbird.net

File to upload: `a-tan-for-thunderbird.xpi` (run `./build.sh` first).

## Name

A tan for Thunderbird

## Summary (max 250 characters)

The warm, sandy palette of the Code with a tan VS Code theme, for all of Thunderbird: toolbars, folders, message list, calendar, address book, settings and plain message bodies.

## Description

A tan for Thunderbird brings the warm, sandy palette of Code with a tan, a Solarized-inspired VS Code theme, to the whole of Thunderbird.

It colors:
- the title bar, tabs, toolbars, search fields and menus;
- the spaces toolbar, the folder pane and the message list;
- the message header, the conversation summary and the body of plain emails (emails with their own colors keep them);
- the calendar, including weekends, the mini month and the event list;
- the address book, chat, Settings and the Add-ons Manager;
- checkboxes, radio buttons and primary buttons, in a matching brown.

It is an extension rather than a plain theme, because a theme alone cannot reach the message list, the calendar or the settings pages. Disable it to go back to your usual theme.

Source code: https://github.com/bimbo1989/thunderbird-with-a-tan

Icon made by Freepik from www.flaticon.com, licensed under CC BY 3.0.

## Category

Appearance (or Themes, if offered for extensions)

## License

MIT

## Notes to reviewer

This add-on uses a small Experiment API (`tanStyle`, in `api/implementation.js`) for one purpose only: at startup it registers the add-on's own `tan.css` as a user style sheet through `nsIStyleSheetService`, and unregisters it on shutdown. It loads no remote code, collects no data and makes no network requests.

The style sheet is needed because the message list, spaces toolbar, calendar and in-content pages use internal CSS variables that the WebExtension theme API cannot set. `tan.css` only overrides color variables and background colors, scoped with `@-moz-document` to Thunderbird's own chrome and about: pages, and to message URLs for the message body (without `!important`, so emails keep their own colors).

The theme colors themselves are applied with the standard `theme.update` API from `background.js`.

There is no build step: the `.xpi` is a zip of the `addon/` folder.
