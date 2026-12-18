---
title: "Studio structure"
description: "Locate configuration, tower assets, and your own scripts in Explorer."
---

Start in `ReplicatedStorage > Config` for settings or `Workspace > Towers` for the build itself.

## What you edit

| Explorer path | What's in it |
| :-- | :-- |
| `ReplicatedStorage > Config` | All of the kit's settings. Start here. |
| `Workspace > Towers` | Your towers. |
| `Workspace > Portals` | The parts players touch to enter a tower. See [Markers & Portals](/Ascent/guide/markers-portals/). |
| `Workspace > Markers` | Named spots players get sent to, such as `SpawnLocation` and `WinroomSpawn`. |
| `Workspace > Rig` | The character the shop shows cosmetics on. |
| `Workspace > Lobby` | Optional. Your lobby, which players can hide while they climb with the **Unload All** setting. |
| `ServerStorage > TowerCheckpoints` | Each tower's checkpoints. |
| `ServerStorage > TowerClientObjects` | Each tower's client objects. See [Client-Sided Objects](/Ascent/guide/client-objects/). |
| `ServerStorage > TicketShopItems > Tools` | Tools sold in the shop or given by game passes. |
| `ServerStorage > Cosmetics` | Trails and auras. |
| `ServerStorage > CompletionTools` | Tools given for beating a tower. |
| `ServerScriptService > CustomCommands` | Your own admin commands. |

Put custom server scripts next to `Server` in `ServerScriptService`. Put custom
LocalScripts next to `Client` in `StarterPlayer > StarterPlayerScripts`. Ascent
updates replace the contents of its packages. See [Hook into the kit](/Ascent/guide/hooks/).

## Hub files

The Hub uses the same `Config` as the Area. Put each camera and its scenery in `Workspace > Rings > <Area ID>`. See [Connect the Hub](/Ascent/guide/ring-select/).

## Names that matter

- Tower acronyms, shop item IDs and cosmetic IDs are case-sensitive, and they're
  saved with players. Don't rename them after release.
- A Tool or model that Config names must match it exactly, spaces and capitals
  included, such as `Gravity Coil`.
- An Area’s `id` connects `Config > Worlds`, `Config > Towers`, and the Hub camera folder. Its numeric `placeId` is the Roblox teleport destination.
