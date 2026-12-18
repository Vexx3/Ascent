---
title: "Extend the kit"
description: "Find the right place to add your own Roblox scripts."
---

Use [Config](/Ascent/guide/configuration/) to change a setting. For a custom
reward, save value, or command, put your code in a separate script and use
[the hooks](/Ascent/guide/hooks/). Edits inside a kit package need to be reapplied
after [an update](/Ascent/guide/updating/).

## Where code goes

Start with the feature named in Output. Most features use the same folder
name on the server and client.

| Feature | Where it is |
| :-- | :-- |
| Towers, winpads, Practice and All Jumps | `Server > Towers`, `Client > Towers` |
| The ticket shop and game passes | `Server > Shop`, `Client > Shop` |
| Cosmetics | `Server > Cosmetics`, `Client > Cosmetics` |
| Teleports and personal servers | `Server > Teleport`, `Client > Teleport` |
| Settings | `Server > Settings`, `Client > Settings` |
| Saving | `Server > Accounts` |
| The admin console | `Server > Commands`, `Client > Commands` |

`Server` is `ServerScriptService > Server`, `Client` is
`StarterPlayer > StarterPlayerScripts > Client`, and `Shared` is
`ReplicatedStorage > Shared`.

A feature's entry point is usually its `<Feature>Service` on the server or
`<Feature>Controller` on the client.

## Requiring modules

Modules inside the kit's code packages can use the Roblox aliases in their
`.config` ModuleScripts.

```luau
const Difficulty = require("@Shared/Towers/Difficulty")
const AccountData = require("@Shared/Accounts/AccountData")
```

Keep each `.config` inside its package. `@Client` follows the running copy of
the client package in `PlayerScripts`.

Use Roblox's built-in paths from a package's entry script or from scripts
outside its alias scope.

| Path | Finds |
| :-- | :-- |
| `@self/Child` | A module inside this script. |
| `./Sibling` | A module next to this one. |
| `../Up/And/Over` | A module up one level, then back down. |
| `@game/Service/...` | A module starting at a service. |

Use `@Client` or a relative path to reach client modules from other client
scripts. An absolute path through `StarterPlayer` reaches the template.

Server code can require `Server` and `Shared`. Client code can require `Client` and
`Shared`. Shared code can only require `Shared`.

## Adding a server feature

For a feature that must start with Ascent, add a service and start it from the
server entry point.

1. Make a folder `Server > <Feature>`, with a ModuleScript named
   `<Feature>Service` that returns a table with a `start()` function.
2. Inside `start()`, check a `started` flag so it can only run once.
3. Add a line that calls it to the `Server` script, in the right spot in the
   startup order.

## Keeping it safe

- Give rewards, handle purchases, count wins, teleport and save on the server only.
- Use the kit's existing network messages where you can. Only add one when the
  client really needs it. See [Networking](/Ascent/guide/api/#networking).
- Save through the kit's Scribe setup. Don't add a second DataStore.

Found a bug in the kit? Send a [bug report](https://github.com/Vexx3/Ascent/issues/new?template=bug_report.yml).
