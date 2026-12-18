---
title: "Configuration reference"
description: "Find the Config module for each game feature."
---

Open `ReplicatedStorage > Config` in Explorer. Each ModuleScript returns a table. Edit the values in that table and keep the other entries. A path such as `Project > savedRuns.enabled` means the `enabled` field inside the `savedRuns` table in `Project`.

## Find the module

Follow a guide to change a setting or open its Luau type to check required fields, optional values, and nested tables.

| Guide | What to change | Luau type |
| --- | --- | --- |
| [Project](#project) | Save keys, run modes, cooldowns, and teams | [Project](/Ascent/reference/config/project/) |
| [Towers](#towers) | Tower IDs, difficulties, win conditions, and rushes | [Towers](/Ascent/reference/config/towers/) |
| [Worlds](/Ascent/guide/worlds-personal-servers/) | Place IDs, unlock requirements, and personal servers | [Worlds](/Ascent/reference/config/worlds/) |
| [RingSelect](/Ascent/guide/ring-select/#config--ringselect) | Hub camera locations and transitions | [RingSelect](/Ascent/reference/config/ringselect/) |
| [Economy](#economy) | Ticket rewards, shop items, and cosmetics | [Economy](/Ascent/reference/config/economy/) |
| [Elo](/Ascent/guide/elo/) | How much each win contributes to a player's score | [Elo](/Ascent/reference/config/elo/) |
| [Modifiers](/Ascent/guide/modifiers/#config) | Run effects and reward multipliers | [Modifiers](/Ascent/reference/config/modifiers/) |
| [GamePasses](/Ascent/guide/game-passes/) | Pass IDs, perks, and gift products | [GamePasses](/Ascent/reference/config/gamepasses/) |
| [Settings](/Ascent/guide/settings/) | New players' defaults and controls | [Settings](/Ascent/reference/config/settings/) |
| [CustomSettings](/Ascent/guide/custom-settings/) | Preferences used by your scripts | [CustomSettings](/Ascent/reference/config/customsettings/) |
| [Chat](#chat) | Chat tags, announcements, and webhook settings | [Chat](/Ascent/reference/config/chat/) |
| [Admin](/Ascent/guide/commands/#roles-and-permissions) | Staff roles and command permissions | [Admin](/Ascent/reference/config/admin/) |

The supplied [Credits](/Ascent/reference/config/credits/), [Messages](/Ascent/reference/config/messages/), and [Visuals](/Ascent/reference/config/visuals/) modules can keep their defaults. Keep the entire `Config` folder together when copying it.

:::tip[Config is checked when a server starts]
After an edit, press **Play**. Read the **Ascent Config** messages in Output. For example, if `ToH` refers to an unknown Area, compare `ToH.area` with the `id` in `Worlds`.
:::

## Turning features on and off

Set the field to `true` to enable the feature or `false` to disable it. The defaults below are for a fresh copy.

| Feature | Setting | Default |
| :-- | :-- | :-- |
| [Elo](/Ascent/guide/elo/) | `enabled` in `Config > Elo` | Off |
| [Modifiers](/Ascent/guide/modifiers/) | `enabled` in `Config > Modifiers` | Off |
| [Saved runs](/Ascent/guide/saved-runs/) | `savedRuns.enabled` in `Config > Project` | Off |
| [The shop's daily items](/Ascent/guide/ticket-shop/#daily-items) | `shop.featured.enabled` in `Config > Economy` | Off |
| [All Jumps, Practice](/Ascent/guide/practice-all-jumps/) | `allJumpsEnabled`, `practiceEnabled` in `Config > Project` | On |
| [Leaderboards](/Ascent/guide/player-data/#leaderboards) | `leaderboardsEnabled` in `Config > Project` | On |
| [Personal servers](/Ascent/guide/worlds-personal-servers/#personal-servers) | `personalServers.enabled` in `Config > Worlds` | On |
| [Tickets, the shop, cosmetics](#economy) | `enabled.tickets`, `enabled.shop`, `enabled.cosmetics` in `Economy` | On |
| [Admin console](/Ascent/guide/commands/) | `enabled` in `Config > Admin` | On |

Disabling a feature keeps existing player records. For example, switching off tickets preserves each player's balance.

:::caution[Keep saved IDs after release]
Keep tower acronyms, shop and cosmetic IDs, game pass keys, custom setting
keys, and World and Area IDs. Saved records still point to the old IDs after
a rename. Change the display name when you only need new wording.
:::

## Project

| Setting | Default | What it does |
| :-- | :-- | :-- |
| `configVersion` | `2` | Which version of Config this is. Only change it when [Updating Ascent](/Ascent/guide/updating/) tells you to. |
| `towerWord`, `towerWordPlural` | `"Tower"`, `"Towers"` | What your game calls a tower, in the menus. |
| `currencyWord`, `currencyWordPlural` | `"ticket"`, `"tickets"` | What your game calls its currency. |
| `teamNames.start`, `teamNames.winners` | `"Start"`, `"Winners"` | The names of your two teams. Both teams must exist in `Teams`. |
| `emotes` | `{ "dance2", "laugh", "cheer" }` | The emotes players can use. See [Adding an emote key](/Ascent/guide/settings/#adding-an-emote-key). |
| `fpsCaps` | `{ 60, 75, 90, 144, 165, 240 }` | The frame rates the [FPS Cap](/Ascent/guide/settings/#fps-cap) setting offers. |
| `allJumpsEnabled`, `practiceEnabled` | `true` | Set to `false` to remove that mode from the whole game. |
| `leaderboardsEnabled` | `true` | Set to `false` to remove the Leaderboards menu. |

The emotes you can list are Roblox's built-in ones: `dance`, `dance2`, `dance3`,
`laugh`, `cheer`, `point` and `wave`.

### Discord Rich Presence

BloxstrapRPC shows Ring Select, the current Area, or the tower a player is
running. It adds Practice, All Jumps, and the current tower's position in a
Tower Rush when they apply. Players see it through a compatible launcher with
[Activity Tracking and Discord Rich Presence](https://corestrap.app/wiki/features/discord-rich-presence/) enabled.

Set `discordPresence.enabled = false` in `Config > Project` to turn it off.
Change `discordPresence.name` to the title you want on Discord, or omit it to
use the launcher's default. The Area name comes from `Config > Worlds`. The
difficulty icon uses the tier's `image` in `Config > Towers`. When a tier has no Roblox asset ID, the activity shows its difficulty as text.

To change activity wording, edit `discordPresence` in `Config > Messages`.
Copy that group from the current kit if your place still uses an older Messages
module. The launcher's show-account option uses the small icon for your avatar.

### Saved data

| Setting | Default | What it does |
| :-- | :-- | :-- |
| `dataStoreKey` | `"ASCENT_STABLE"` | Where player progress is saved in the published game. Choose it once before launch. |
| `dataStoreKeyStudio` | `"STUDIO_KEY_1_SCRIBE"` | A separate save that's only used in Studio. |
| `dataStoreStudioMode` | `"Mock"` | How Studio saves. `"Mock"` forgets everything when you stop. `"Live"` saves to the Studio key. `"NoSave"` loads the Studio key but never saves to it. |

:::danger
Changing a live key makes existing saves appear empty. To reconnect those profiles, restore the original key.
:::

### Timings

| Setting | Default | What it does |
| :-- | :-- | :-- |
| `timings.touchDebounce` | `0.1` | Seconds before a part reacts to the same player touching it again. |
| `timings.teleportCooldown` | `1.5` | The shortest time, in seconds, between two teleports by one player. |
| `timings.teleportTimeout` | `30` | Seconds to wait before a teleport counts as failed. |
| `timings.maximumQuickResetDelay` | `3` | The longest Hold Time a player can pick for restarting. |
| `timings.doubleTapRestartWindow` | `0.4` | How quickly, in seconds, the two presses of a double-tap restart must come. |
| `timings.shutdownWarnings` | `{ 300, 120, 60, 30, 15 }` | How many seconds before a shutdown players get warned. |
| `timings.shutdownNotice` | `8` | Seconds each shutdown warning stays on screen. |
| `timerSyncInterval` | `2` | Seconds between checks for drift in the displayed timer. The server records official times. |
| `checkpointInterval` | `0.25` | Seconds between checks of which checkpoint a player has reached. |
| `cacheClientObjects` | `false` | [Keep a clean copy of the active tower's client objects](/Ascent/guide/client-objects/#restart-caching) to avoid downloading them again on restart. |
| `restartCooldown` | `0.1` | The shortest time, in seconds, between two restarts. |
| `restartResetsTowerRush` | `true` | Restarting during a rush goes back to its first tower. `false` restarts just the current tower. |

### Winpads and other settings

| Setting | Default | What it does |
| :-- | :-- | :-- |
| `winpadInterval` | `0.25` | Seconds between winpad colour changes. |
| `winpadsChangeColor`, `winpadsChangeMaterial` | `true` | Whether winpads flash while someone is in the tower. |
| `useDisplayName` | `false` | Use display names instead of usernames in win messages. |
| `teleportHeight` | `3` | How many studs above a checkpoint or marker a player lands. |
| `allJumpsMarkerSize` | `2, 2, 1` | The size of the block an All Jumps checkpoint shows as. |
| `savedRuns` | Off, 7 slots | See [Saved Runs](/Ascent/guide/saved-runs/#set-it-up). |
| `hidePlayersNearDistance` | `10` | How close, in studs, another player must be to be hidden by the **Near** option of Hide Players. |

### Build warnings

Use these warnings while building to catch missing checkpoints, missing
minimum times, and an incorrect avatar type. Set a warning to `false` once
you've checked it and no longer need it in live servers.

| Setting | Warns when |
| :-- | :-- |
| `checkpointsMissingWarning` | A tower has no checkpoints. |
| `noMinimumTimeWarning` | A tower has no `minimumTime`. |
| `r15Warning` | The game isn't set to R6. |
| `uncataloguedTowerWarning` | A tower in this place isn't listed in `Config > Towers`. |

## Towers

```luau
towers = {
	ToH = { name = "Tower of Hell", difficulty = 5.33, area = "Ring1" },
},
```

The key (`ToH`) is the tower's acronym, and it must match the tower's name in
`Workspace > Towers`. **Every tower needs an entry here**, or no other place knows
it exists. The [Ascent Setup plugin](/Ascent/guide/tower-setup-plugin/#making-a-tower)
can write the line for you.

| Setting | Required | What it does |
| :-- | :-- | :-- |
| `name` | Yes | The tower's full name, which players see. |
| `difficulty` | Yes | `5.33` means Low Challenging. See [Difficulties](/Ascent/guide/difficulties/). |
| `area` | Yes | The `id` of the Area the tower is in. |
| `badgeId` | No | A badge for beating the tower. |
| `ajBadgeId` | No | A badge for beating it in All Jumps. |
| `minimumTime` | No | The fastest time, in seconds, that a real player could beat it in. Faster wins are refused. |
| `towerPoints` | No | How many points beating it is worth. Defaults to `1`. |
| `allJumpsPoints` | No | Points for beating it in All Jumps. |
| `type` | No | Its tower type, such as `"Citadel"`. See [Tower types](/Ascent/guide/difficulties/#tower-types). |
| `noBoosts` | No | `true` bans boost items in this tower, and `false` allows them, whatever its type says. |
| `extended` | No | Excludes an event tower from the standard completion count. |
| `warning` | No | Warns players before they climb. See [A warning before climbing](/Ascent/guide/tower-setup/#a-warning-before-climbing). |

You can also set most of these as attributes on the tower itself. See
[Building a Tower](/Ascent/guide/tower-setup/). Endings are set on the winpads. See
[Winpads & Endings](/Ascent/guide/winpads-endings/).

Tower types, difficulties and difficulty categories are on
[Difficulties](/Ascent/guide/difficulties/). Rushes are on [Tower Rushes](/Ascent/guide/tower-rushes/), and
badges for goals, such as beating 10 towers, are on [Badges](/Ascent/guide/badges/).

## Economy

| Setting | Default | Set to `false` to turn off |
| :-- | :-- | :-- |
| `enabled.tickets` | `true` | Tickets, and the shop with them. |
| `enabled.shop` | `true` | The ticket shop. Players still earn tickets. |
| `enabled.cosmetics` | `true` | Trails and auras. |
| `enabled.cosmeticCategories.Trails`, `.Auras` | `true` | Just trails, or just auras. |

Tickets and the shop are explained on [Tickets & Shop](/Ascent/guide/ticket-shop/), and
cosmetics on [Cosmetics](/Ascent/guide/cosmetics/). `rarityColors` sets the colour of each
of the five rarities.

## GamePasses

One entry per game pass. Roblox supplies each pass's name, price and picture, so
Config only says what the pass does. See [Game passes](/Ascent/guide/game-passes/).

## Settings

The settings and keys a **new** player starts with. Players who have already
changed a setting keep their own choice. See [Player defaults](/Ascent/guide/settings/) for the settings that affect runs and controls.

## Chat

| Part | What it holds | Page |
| :-- | :-- | :-- |
| `tags` | Chat tags, such as `[Owner]` | [Chat](/Ascent/guide/chat/) |
| `messages` | The win messages in chat | [Chat](/Ascent/guide/chat/#win-messages) |
| `webhooks` | Discord posts for wins | [Announcements & Webhooks](/Ascent/guide/announcements-webhooks/) |
| `farMessages` | Messages when a run ends far up a hard tower | [Far messages](/Ascent/guide/announcements-webhooks/#far-messages) |
| `antiCheatKickMessages` | The chat line when the anti-cheat kicks someone | [Announcements & Webhooks](/Ascent/guide/announcements-webhooks/) |

## Admin

Your staff roles, given by user ID or group rank, and which roles can use which
commands. The experience's owner always has the top role. See
[Roles and permissions](/Ascent/guide/commands/#roles-and-permissions).

## Sharing Config between your places

Every place in your game needs the same `Config`. The easiest way to keep them
the same is to turn `Config` into a Roblox
[package](https://create.roblox.com/docs/projects/assets/packages), so one change
reaches every place.

1. In one place, right-click `ReplicatedStorage > Config` and choose
   **Convert to Package**.
2. Back up the other places and merge any unique changes into the shared copy. In each place, replace `ReplicatedStorage > Config` with the package. Turn on `AutoUpdate` on its `PackageLink`.
3. To change a setting later, unlock the package (the link at the top of any
   Config script), make your change, then right-click `Config` and choose
   **Publish to Package**.

:::caution[Publish Config changes to each place]
- Publish any local package edits before expecting that copy to receive updates.
- Packages only update in Studio. After a change, **publish every place**, or
  live servers keep the old settings.
- Don't delete the `PackageLink`.
- Package the whole `Config` folder. The plugin's **Check** window warns if a
  package is missing modules or is out of date.
- If you use Rojo, don't package `Config`. Rojo already keeps every place the same.
:::
