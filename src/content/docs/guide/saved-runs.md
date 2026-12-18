---
title: "Saved runs"
description: "Let players resume an All Jumps run later."
---

Save an All Jumps run to let the player finish it after rejoining. They can also
load it from another Area if they've unlocked the destination.

## Set it up

Set `savedRuns.enabled = true` in `Config > Project` and choose which slots to
open to everyone, gate behind clears, or sell with a pass.

```luau
savedRuns = {
	enabled = true,
	slots = {
		{},
		{},
		{},
		{ allJumps = 10 },
		{ allJumps = 25 },
		{ gamePass = "SaveSlots" },
		{ gamePass = "SaveSlots" },
	},
	autoSaveInterval = 15,
	maxCheckpoints = 50,
	cooldown = 3,
	clearOnWin = true,
},
```

| Setting | What it does |
| :-- | :-- |
| `enabled` | `true` turns saved runs on. |
| `slots` | One entry per slot, up to 30. `{}` is open to everyone, `{ allJumps = 10 }` needs ten All Jumps wins, and `{ gamePass = "SaveSlots" }` needs that game pass. |
| `autoSaveInterval` | Seconds between autosaves. At least 5. |
| `maxCheckpoints` | The most checkpoints a slot keeps, up to 200. When there are more, the oldest are dropped. |
| `cooldown` | Seconds a player must wait between saving, loading and deleting. |
| `clearOnWin` | Winning a saved run empties its slot, even a locked one. |

The `SaveSlots` pass goes in `Config > GamePasses` with `kind = "SaveSlots"`. Its
slots stay hidden until the pass has an `id`. See [Game passes](/Ascent/guide/game-passes/).

## Test a saved run

Set `allJumpsEnabled = true` in `Config > Project`. Start an All Jumps run, place a checkpoint, and save to a free slot. Load the slot and check that the character returns to the recorded checkpoint. To test across sessions, use [persistent test data](/Ascent/guide/player-data/#test-persistent-data).

- Locking a slot prevents manual deletion and overwrites. The player can still load it. A win clears it when `clearOnWin` is enabled.
- If the run is in another place, loading teleports the player there, as long as
  they've unlocked that [Area](/Ascent/guide/worlds-personal-servers/).
- A [lag free server](/Ascent/guide/worlds-personal-servers/#lag-free-servers) won't load a
  run of a tower it removed.

## Auto save

When Auto Save is enabled, Ascent saves at the configured interval and when
the player leaves. The defaults are `autoSaveRuns` and `autoSaveSlot` in
`Config > Settings`.

Ascent uses the slot already holding the run, then the selected slot if empty,
then the first empty slot. A locked slot is protected. When every slot is full,
the player gets one prompt per run to overwrite the selected slot.

## What a save keeps

- The tower or rush, and how far through the rush the player is
- The time so far, and which of the tower's checkpoints they've passed
- Boost items they've used, and the run's modifiers
- Their newest checkpoints, up to `maxCheckpoints`
- The tower's [buttons, lighting and other objects](/Ascent/guide/practice-all-jumps/#what-a-checkpoint-puts-back)
  at their last checkpoint

## Changing a tower after players have saved runs

| If you | A saved run |
| :-- | :-- |
| **Move or turn the whole tower**, spawn and all | Carries on from the same checkpoint, in the tower's new spot. |
| **Rebuild part of it** without moving it | Carries on. A checkpoint that's now inside a wall, or more than 50 studs outside the tower, is dropped. If none are left, the run can't load. |
| **Change the tower's own checkpoints** | Carries on, and counts every checkpoint below the player as passed. |
| **Reorder a rush, or add towers to it** | Finds its tower wherever the rush has it now. |
| **Delete the tower or rush, or rename its acronym** | Shows that the tower is gone, with no Load button. |
| **Move the tower to another Area** | Loading takes the player to that Area's place. |
