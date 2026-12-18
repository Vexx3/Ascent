---
title: "Tower rushes"
description: "Chain towers into one run and configure the rewards."
---

A rush sends players from one tower to the next after each clear. Put every
tower in the same Area.

## Set up a rush

### 1. List its towers

Open `ReplicatedStorage > Config > Towers` and add the rush to `rushes`:

```luau
rushes = {
	MyRush = {
		winroomMarker = "WinroomSpawn",
		towers = { "ToH", "ToS" },
		noBoosts = true,
	},
}
```

| Setting | Default | What it does |
| :-- | :-- | :-- |
| `towers` | | The towers' acronyms, in the order they're played. Each one must also be in `towers`. |
| `winroomMarker` | `"WinroomSpawn"` | The [marker](/Ascent/guide/markers-portals/) the player is sent to after the last tower. |
| `noBoosts` | `false` | Kills a player who equips a boost item during the rush. |

If a tower is missing from the Area, the rush won't start. The player sees
`towers.rushUnavailable` from `Config > Messages`, and Output names the missing
towers.

### 2. Add it to `towers`

Use the same key in `towers` to set the rush's display name and difficulty.
The rush has its own completion record. It doesn't count as an additional tower in the Area.

```luau
towers = {
	MyRush = { name = "My Tower Rush", difficulty = 8.50, area = "Ring1" },
},
```

You can give it a `badgeId` here too, for beating the whole rush.

The kit comes with two example rushes to copy: `ETR` and `TSR`.

### 3. Make a portal

Put a part in `Workspace > Portals` with a StringValue named `TowerRush` inside
it. Set the StringValue's `Value` to the rush's key (`MyRush`). See
[Markers & Portals](/Ascent/guide/markers-portals/).

## What a rush gives

- Each tower in the rush counts as beaten, in Normal or All Jumps, as the player
  gets through it.
- Beating the whole rush saves its own stats, and gives the `badgeId` from its
  `towers` entry.
- Towers don't pay tickets during a rush.
- After the last tower, the player is sent to `winroomMarker`.
- Rushes have no Practice mode.

By default, restarting during a rush goes back to its first tower. Set
`restartResetsTowerRush = false` in `Config > Project` to restart only the current
tower.
