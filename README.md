# A tan for Thunderbird

The warm, sandy palette of [Code with a tan](https://github.com/bimbo1989/code-with-a-tan), for all of Thunderbird, in one add-on.

## What's inside `addon/`

| File | What it does |
| --- | --- |
| `theme.json` | The theme colors: title bar, tabs, toolbars, search field, folder pane, menus. `background.js` applies them at startup with `theme.update` |
| `tan.css` | What a theme cannot reach: the spaces toolbar on the left, the message list, the message header and the body of plain emails |
| `api/` | A small Experiment API that registers `tan.css` as a user style sheet while the add-on is enabled |
| `icons/` | The sun lotion icon of the VS Code theme, at 32, 48, 96 and 128 pixels |

Disabling or removing the add-on takes both the colors and the style sheet away.

## Build

```sh
./build.sh
```

This creates `a-tan-for-thunderbird.xpi` from `addon/`.

## Install

In Thunderbird: **Tools → Add-ons and Themes → ⚙︎ → Install Add-on From File…**, then pick `a-tan-for-thunderbird.xpi`. Thunderbird warns that the add-on has full access, since it uses an Experiment API.

It is an extension, not a theme: it is listed under Extensions, and while it is enabled its colors take the place of whatever theme is selected.

To try changes without reinstalling: **Tools → Developer Tools → Debug Add-ons → Load Temporary Add-on…** and pick `addon/manifest.json`.

## Credits

Icon made by [Freepik](https://www.freepik.com/) from [www.flaticon.com](https://www.flaticon.com/), licensed by [CC 3.0 BY](http://creativecommons.org/licenses/by/3.0/).

## License

[MIT](LICENSE), except the icon, which is licensed under CC BY 3.0 (see Credits).
