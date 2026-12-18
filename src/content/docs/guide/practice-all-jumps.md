---
title: "Practice and All Jumps"
description: "Set up modes, checkpoints, and practice tools."
---

In `Config > Project`, set `practiceEnabled` and `allJumpsEnabled` independently. Entering Practice keeps the player's position and timer. Entering All Jumps or returning to Normal starts a new attempt.

| Mode | What it's for | What it earns |
| :-- | :-- | :-- |
| **Normal** | A run from the bottom to the top in one go. | Win credit, tickets, badges, tools, and [Elo](/Ascent/guide/elo/). |
| **Practice** | Learn the tower with practice tools and checkpoints. | No win credit. |
| **All Jumps** | Beating a tower with your own checkpoints. | An All Jumps win, the tower's All Jumps badge and less Elo. No tickets or tools. |

Practice is unavailable during a [tower rush](/Ascent/guide/tower-rushes/).

## Placing checkpoints

In Practice and All Jumps, players place their own checkpoints as they climb:

| Action | Default key |
| :-- | :-- |
| Place a checkpoint | `E` |
| Go back to it | `Q` |
| Delete it | `V` |

- Deleting a checkpoint removes the newest one.
- Recoverable damage returns the player to the latest checkpoint, or the tower spawn if none exists. The timer keeps running even with **Restart on Death** enabled.
- Restarting a run clears every checkpoint. An actual character death or Roblox reset also starts a new attempt when [Restart on Death](/Ascent/guide/settings/#dying-and-resetting) is enabled.
- Going back to a checkpoint puts you exactly where you were: the same spot, the
  same speed and the same pose.

Restarting in these modes sends the player to the tower's spawn without
rebuilding the tower.

**Reset Objects** (`G`) rebuilds the tower's buttons and
moving parts without restarting the run. Your checkpoints stay.

## Practice tools

In Practice mode, players get three [practice tools](/Ascent/guide/boost-items/#practice-tools):
`Noclip`, `Heal` and `Godmode`.

Godmode persists through death. It ends when the player restarts, leaves the tower, or exits Practice.

## Checkpoint defaults

Set these defaults in `Config > Settings`.

| Behavior | Config > Settings |
| :-- | :-- |
| Marker see-through | `checkpointTransparency` |
| Turn the camera back | `checkpointCamera` |
| Put buttons back | `checkpointButtons` |
| Put lighting back | `checkpointLighting` |
| Put boosts back | `checkpointBoosts` |
| Put keys and objects back | `checkpointObjects` |

## What a checkpoint puts back

Returning to a checkpoint restores the objects below when their switches are on.

| What | How |
| :-- | :-- |
| **Buttons** | Pressed or not pressed, and a timed button with the time it had left. Works with v5 and v6 buttons. |
| **Lighting** | Whatever lighting changers had set. v5 and v6. |
| **Boosts** | Each one with the time it had left. A boost you picked up after the checkpoint ends. v5 and v6. |
| **Keys** | You're holding them again, and a timed key has its time back. v6 only. |
| **Morphers** | Back to the morph you had. v6 only. |
| **Pushboxes** | Back where they were. A box spawned after the checkpoint is removed. |

Before moving you, the game lets go of anything holding you: a v6 zipline,
balloon, swing, vine, seat or attacher, a Roblox seat, and any weld or rope
attached to something outside your character.

**Changes that stay in place**

- A key you used on a door, and the door it opened.
- A v6 morph without a timer, if you pressed it after the checkpoint.
- v5 keys, morphers and mounts, which keep track of themselves.
- A v5 pushbox spawned after the checkpoint.
- Objects that move or reset on their own, such as vanishing platforms, conveyors,
  elevators, beat blocks and spinners.
- Property changers, sequencers, music zones and dialogs.

## Saving a run

Players can save an All Jumps run to a slot and finish it later. See
[Saved Runs](/Ascent/guide/saved-runs/).
