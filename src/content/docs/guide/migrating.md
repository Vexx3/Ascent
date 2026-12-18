---
title: "Move from an older kit"
description: "Bring towers, settings, and player completions into Ascent."
---

Copy your towers into an Ascent Area and register them before switching the
live game. For a supported older kit, including fanofpixels' Multi-Tower Kit,
you can [test the completion import](#do-a-test-run-first) in Studio first.

## What works as it is

Copy `Workspace > Towers > YourTower` and its matching checkpoint folder into
Ascent. You can leave the following objects and attributes in place.

| In your old tower | Ascent reads it as |
| :-- | :-- |
| A `SpawnLocation` part | The tower's spawn |
| A `WinPad` part, anywhere inside | The winpad |
| A `MinimumTime` NumberValue | The minimum time |
| A `BadgeID` IntValue | The tower's badge |
| A `ProperName` StringValue | The tower's name |
| A `Difficulty` StringValue, such as `Easy` | That difficulty |
| A `ClientSidedObjects` folder | The tower's client objects |
| Winpad attributes (`EndingID`, `EndingName`, `Difficulty`, `BadgeID`, `WinroomMarker`, `PreventTowerBadge`) | The same |
| `ServerStorage > TowerCheckpoints > <acronym>` | The same |
| `ServerStorage > WinpadParticles`, `Workspace > Portals` and `Workspace > Markers` | The same |

:::caution[An old `Difficulty` value hides the decimal]
`Difficulty = "Extreme"` reads as exactly `9.00`, and it overrides `Config > Towers`.
Once the tower has its difficulty in Config, delete the old value.
:::

## What you need to add

Add a `Config > Towers` entry with the tower's Area so it appears in
Completions. In the plugin's **Towers** window, select the tower, choose its
Area under **No Area**, and press **Add to Config**.

Run **Check** after the copy. If it reports **Checkpoint folders with no
tower**, compare the folder names with the new tower acronyms.

## Where the old data folders went

| Old kit | Ascent |
| :-- | :-- |
| `GameData > Difficulties` | `difficulties` in `Config > Towers` |
| `RealmData > RealmInfo` | `Config > Worlds` |
| `RealmData > TowerRushes` | `rushes` in `Config > Towers` |
| `GameData > TowerBadges` | `BadgeID` on the tower, or `badgeId` in `Config > Towers` |
| `PlayerData` (ProfileService) | Scribe, in `Shared > Accounts` |
| `GameData > KickMessages` | `antiCheatKickMessages` in `Config > Chat` |

## Your players keep their progress

Leave the old saves in their existing DataStore. Ascent migrates each save
the first time its player joins on the new kit.

Set `dataStoreKey` in `Config > Project` to the store your live game uses, which is
the old kit's `PROFILE_STORE_KEY`. For the v4.22 kit, that's:

```luau
dataStoreKey = "[MTKv4.22 Mod]",
```

### Do a test run first

For a read-only check of your own legacy profile, set `dataStoreStudioMode` to `"NoSave"` before changing `dataStoreKeyStudio`. Replace the example store name below with your legacy store name.

```luau
dataStoreKeyStudio = "[MTKv4.22 Mod]",
dataStoreStudioMode = "NoSave",
```

Enable Studio access to API services, then press **Play** and check the
completions. Restore the separate test key and `"Mock"` mode immediately after the test. Disable Studio API access on the live experience.

:::danger
Never test with `dataStoreStudioMode = "Live"` while it points at your live
store. That writes to your players' real saves.
:::

### What comes across

| Old field | Becomes |
| :-- | :-- |
| `Towers` | `towers`, the completion count |
| `CompletedTowers` | `completedTowers` |

Old kits saved completions by tower **name**. Ascent matches each one to a `name`
in `Config > Towers`, ignoring capitals.

:::caution[Match your tower names before release]
If a tower's `name` in Config is different from what the old kit called it, its
completions won't be matched. Do the test run and check a few players first.
:::

Everything else starts fresh: settings, inventory, All Jumps, tickets, cosmetics,
stats and rushes.

## Moving your old settings

| Old setting | Ascent setting |
| :-- | :-- |
| `PROFILE_STORE_KEY` | `Project.dataStoreKey` |
| `TOWER_STAT_NAME` | `Project.towerWordPlural` |
| `TIMER_SYNC_INTERVAL` | `Project.timerSyncInterval` |
| `CHECKPOINT_INTERVAL` | `Project.checkpointInterval` |
| `RESTART_COOLDOWN` | `Project.restartCooldown` |
| `RESTART_RESETS_TOWER_RUSH` | `Project.restartResetsTowerRush` |
| `WINPAD_INTERVAL` | `Project.winpadInterval` |
| `WINPADS_CHANGE_COLOR` | `Project.winpadsChangeColor` |
| `WINPADS_CHANGE_MATERIAL` | `Project.winpadsChangeMaterial` |
| `USE_DISPLAY_NAME` | `Project.useDisplayName` |
| `CHECKPOINTS_MISSING_WARNING` | `Project.checkpointsMissingWarning` |
| `NO_MINIMUM_TIME_WARNING` | `Project.noMinimumTimeWarning` |
| `R15_WARNING` | `Project.r15Warning` |
| `REGULAR_WEBHOOK_URL`, `SC_WEBHOOK_URL`, `ALL_JUMP_MODE_URL`, `KICK_WEBHOOK_URL` | `Chat.webhooks` |
| `WEBHOOK_MESSAGE` | `Chat.webhooks.normalMessage` |

You don't need `QUIET` or `CHECKPOINTS_WORKSPACE_WARNING` any more.
