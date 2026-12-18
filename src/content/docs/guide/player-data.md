---
title: "Player data"
description: "Understand saves, leaderboards, migrations, and recovery."
---

Set the save keys in [`Config > Project`](/Ascent/guide/configuration/#saved-data).
Ascent uses [Scribe](https://scribe.ericplane.dev/) to read and write saves.
The modules live in `ReplicatedStorage > Shared > Accounts`.

| Module | What it is |
| :-- | :-- |
| `Template` | What a save looks like, with every field's starting value. |
| `AccountTypes` | The Luau types for a save. |
| `AccountData` | Loads and saves player data, and runs the leaderboards. |
| `Migrations` | Steps that update old saves to the current shape. |

## Test persistent data

1. In `ReplicatedStorage > Config > Project`, check that `dataStoreKeyStudio` differs from `dataStoreKey`. For an isolated test, use a private test experience.
2. Publish the test place. Enable **Studio Access to API Services** in its security settings and set `dataStoreStudioMode = "Live"`.
3. Press **Play** and complete a tower in Normal mode. Stop the test, then start a new session with the same account. Check that the clear is still recorded.
4. Return to `"Mock"` for routine playtests. That mode discards changes when the session ends.

The [Roblox data store guide](https://create.roblox.com/docs/cloud-services/data-stores) explains why Studio access should be limited to a test experience.

## What's saved

[PlayerData](/Ascent/reference/shared/accounttypes/#playerdata) lists the exact Luau field types. The table below explains how the kit uses them.

| Field | What it holds |
| :-- | :-- |
| `towers`, `allJumps` | Tower points, for Normal and All Jumps. |
| `elo` | The player's [Elo](/Ascent/guide/elo/). |
| `completedTowers`, `completedAjTowers` | The towers they've beaten, by acronym. |
| `completedTowerRushes` | The rushes they've beaten. |
| `towerStats`, `towerRushStats` | Attempts, wins, time spent and best times. |
| `tickets` | Their ticket balance. |
| `ownedShopItems`, `ownedCosmetics`, `equippedCosmetics` | Shop items and cosmetics. |
| `backpackSlots`, `backpackFilters` | The backpack's order, and which items are switched off. |
| `dismissedWarnings` | The towers whose [warning](/Ascent/guide/tower-setup/#a-warning-before-climbing) they chose not to see again. |
| `settings` | Their settings and keys, including `settings.custom` for [your own settings](/Ascent/guide/custom-settings/). |
| `custom` | Your own values, saved through `Server > CustomData`. See [Hook into the kit](/Ascent/guide/hooks/#saving-values-of-your-own). |
| `savedRuns` | Their [saved runs](/Ascent/guide/saved-runs/), indexed by slot number. |
| `savedRunStates` | What each saved run needs to carry on. Never sent to the client. |
| `eloModifierRuns` | The best set of [modifiers](/Ascent/guide/modifiers/) each tower has been beaten with. Never sent to the client. |
| `eloTowers`, `eloAjTowers`, `eloHistoryImported`, `claimedGamePassRewards`, `boardTimes` | The kit's own bookkeeping. Never sent to the client. |

Lists of IDs are Scribe sets: use `Has`, `Add` and `Remove` on them.

## Leaderboards

Ascent records three global rankings. Use the exact store names below when configuring a Roblox leaderboard.

| Board | Ranks by | DataStore |
| :-- | :-- | :-- |
| `Towers` | `towers` | `LB_Towers` |
| `AllJumps` | `allJumps` | `LB_AllJumps` |
| `Elo` | `elo` | `LB_Elo` |

You can also show one as Roblox's own leaderboard, on your experience's page:

1. In the [Creator Dashboard](https://create.roblox.com/dashboard/creations), open
   your experience.
2. Add a leaderboard using the DataStore name from the table. The key is the
   player's `UserId`.
3. Turn on **Active leaderboard**.

Roblox shows one active leaderboard per experience. Keep the existing
DataStore name after release so the board still reads its old scores.

Use the `leaderboard` [admin command](/Ascent/guide/commands/) to inspect a board. To read the first ten Elo entries in a server Script, use the following code.

```luau
const ReplicatedStorage = game:GetService("ReplicatedStorage")
const AccountData = require(ReplicatedStorage.Shared.Accounts.AccountData)
const Data = AccountData.Server

for _, entry in Data.GetLeaderboard("Elo", 10) do
	print(entry.Rank, entry.Name, entry.Score)
end
```

In Studio, the `"Mock"` and `"NoSave"` modes use a temporary leaderboard that's
gone when you stop testing.

### Fastest times

Every tower and rush also has a leaderboard of its fastest times, for Normal and for
All Jumps. Each one is its own OrderedDataStore:

| Leaderboard | DataStore name |
| :-- | :-- |
| A tower, Normal | `LB_Time_` followed by the acronym, such as `LB_Time_ToH` |
| A tower, All Jumps | `LB_TimeAJ_` followed by the acronym |
| A rush, Normal | `LB_RushTime_` followed by the rush's key |
| A rush, All Jumps | `LB_RushTimeAJ_` followed by the rush's key |

Times are stored in hundredths of a second, keyed by `UserId`, fastest first.

Renaming a tower empties its fastest times. The name can be at most 50 characters
including the prefix, and the Output names any acronym that's too long.
`data-erase` removes a player from every leaderboard.

## Adding a saved field

:::tip[Use a hook for a custom value]
- For your own numbers, text and true/false values, use `Server > CustomData`. See
  [Hook into the kit](/Ascent/guide/hooks/#saving-values-of-your-own).
- For a player setting, add it to `Config > CustomSettings`. See
  [Add a saved setting](/Ascent/guide/custom-settings/).
:::

To add a field to the kit's own save:

1. Add the field and its starting value to `Template`.
2. Add it to `PlayerData` in `AccountTypes`.
3. Read and change it through Scribe, from the feature it belongs to.
4. Test it with `dataStoreStudioMode = "Mock"`.

Once your game is released, rename or reshape a field by adding a numbered step to
`Migrations`. Always use the next number, and never reuse one. Scribe's guides to
[templates](https://scribe.ericplane.dev/templates/) and
[configuration](https://scribe.ericplane.dev/configuration/) explain more.

## Reading saved data on the client

In a LocalScript, observe the field you need through `AccountData.Client`. For example, `AccountData.Client.settings.Observe(callback)` supplies the initial settings and any later changes. See the [client example](/Ascent/guide/api/#client-reads) for disconnecting the observer.

## When saving fails

Scribe removes a player from the game if their save can't load, or if their session
moved to another server. What they're told is in the `dataKicks` group of
`Config > Messages`.

Admins can check on a player's data with `data-summary`, force a save with
`data-save`, and delete it on request with `data-erase`. See
[Admin Commands](/Ascent/guide/commands/).

## Recovering lost wins

Run `recount-badges <player>` to rebuild lost tower clears from a player's
badges. The command reads `badgeId` from `Config > Towers`, so put the ID
there for every tower you want to recover. Best times and attempts stay
intact. If Roblox can't return the badges, the command leaves the save alone.

## Players from an older kit

See [Moving an Old Kit Across](/Ascent/guide/migrating/#your-players-keep-their-progress).
