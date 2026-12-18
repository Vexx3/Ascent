---
title: "Player defaults"
description: "Set restart behavior, loading, checkpoint recovery, and keybindings for new players."
---

Edit `ReplicatedStorage > Config > Settings`. These defaults apply when a player has no saved value for a setting. Test with a fresh profile in Studio's `"Mock"` mode.

## Default settings

| Field | Default | Effect |
| --- | --- | --- |
| `restartMode` | `"Hold"` | Set `"Double Tap"` for two presses or `"Off"` to disable the restart shortcut. |
| `quickResetDelay` | `1` | Seconds to hold the restart key. The default maximum is `3` seconds. |
| `restartOnDeath` | `false` | Controls whether dying starts a new attempt. |
| `highFPSPhysicsFix` | `false` | Enables the truss physics fix for high frame rates. |
| `towerLoadingBehavior` | `"Unload Towers"` | [Controls which towers and lobby objects stay loaded](/Ascent/guide/client-objects/#hiding-other-towers). |
| `autoSaveRuns`, `autoSaveSlot` | `false`, `1` | Select the [automatic save](/Ascent/guide/saved-runs/#auto-save) behavior for All Jumps. |
| `winMessages` | `true` | Allows win announcements in chat. |

For checkpoint restoration options, see [Practice and All Jumps](/Ascent/guide/practice-all-jumps/#checkpoint-defaults). To store a new preference, see [Add a saved setting](/Ascent/guide/custom-settings/).

## Dying and resetting

In Practice and All Jumps, recoverable damage always returns the player to their latest checkpoint, or to the tower spawn if they have none. The timer keeps running and the checkpoint stack stays intact.

The following rules apply when the character actually dies or the player uses Roblox's **Reset Character**.

| `restartOnDeath` | Normal | Practice or All Jumps |
| --- | --- | --- |
| `false` | The attempt ends. | The player returns to the latest checkpoint or tower spawn. |
| `true` | A new attempt starts. | A new attempt starts and clears the player's checkpoints. |

For a rush, `Config > Project > restartResetsTowerRush` controls whether restarting sends the player back to the first tower.

## FPS Cap

Keep `fpsCap = "Off"` to leave the frame rate uncapped by Ascent. The kit's limiter uses CPU time to delay frames. Edit `fpsCaps` in `Config > Project` to change the available rates.

```luau
fpsCaps = { 60, 75, 90, 144, 165, 240 },
```

## Keybinds

Use [KeyCode](https://create.roblox.com/docs/reference/engine/enums/KeyCode) names in `Settings.keybinds`. For example, set `quickRestart = "T"` only after moving the default `dance2` binding off `T`.

### Keyboard

| Key setting | Default | What it does |
| :-- | :-- | :-- |
| `quickRestart` | `R` | Restarts the tower. |
| `cornerFlipKeyboard` | `F` | Does a corner flip. |
| `allJumpsPlace` | `E` | Places an All Jumps checkpoint. |
| `allJumpsTeleport` | `Q` | Goes back to it. |
| `allJumpsRemove` | `V` | Deletes it. |
| `fpsIncrease`, `fpsDecrease` | `Equals`, `Minus` | Changes the FPS Cap. |
| `resetObjects` | `G` | Resets the tower's objects, in All Jumps and Practice. |
| `emotes` | `dance2 = "T"`, `laugh = "Y"`, `cheer = "U"` | One key per emote. |

### Controller

| Key setting | Default | What it does |
| :-- | :-- | :-- |
| `quickRestartController` | `ButtonY` | Restarts, when held. |
| `cornerFlipController` | `ButtonX` | Does a corner flip. |
| `allJumpsPlaceController` | `DPadUp` | Places a checkpoint. |
| `allJumpsTeleportController` | `DPadRight` | Goes back to it. |
| `allJumpsRemoveController` | `DPadDown` | Deletes it. |

Give each action its own default key. Output warns about duplicates. Spectate
keys can share other defaults because they only work while spectating. Leave
a key out to start the action unbound.

### Adding an emote key

1. Add the emote name to `Config > Project > emotes`.
2. Add a matching entry such as `wave = "B"` to `Config > Settings > keybinds.emotes`.
3. In `ReplicatedStorage > AscentInputs > Gameplay`, duplicate an emote `InputAction` and name the copy `Emote_wave`. Press `B` in Studio and check that the character waves.
