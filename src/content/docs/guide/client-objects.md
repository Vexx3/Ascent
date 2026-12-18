---
title: "Client-sided objects"
description: "Add objects that run separately for each player."
---

Use a client-sided object when a change should affect just one player. A
client-sided button can open that player's door while everyone else's stays shut.

Ascent uses the EToH tower framework and supports objects from v5 and v6 of the
Tower Creation Kit.

## Where to put them

Keep tower objects inside the tower while building, or put them in its
`TowerClientObjects` folder. Use `EverpresentCOs` for lobby objects.

```text
Workspace
└─ Towers
   └─ ToH
      └─ ClientSidedObjects   -- inside the tower, handy while you build
ServerStorage
├─ TowerClientObjects
│  └─ ToH                     -- outside the Workspace, the same result
└─ EverpresentCOs             -- loaded for every player, all the time
```

When a player enters a tower, they get their own copy of that tower's objects.
`EverpresentCOs` is for objects outside any tower, such as lobby buttons. It's
loaded for every player as soon as they join.

## What the kit runs

The kit looks for these inside a client objects folder:

| Name | What it is |
| :-- | :-- |
| `ClientObjectScript` | A script that runs an object for the player, such as a button or a platform. |
| `RunRepoScript` | Runs one of the framework's built-in object scripts. |
| `SetCollisionGroup` | Puts a part in a collision group. |
| `LightingChanger` | A part that changes the lighting when touched. |

A folder made with the v6 Tower Creation Kit has a `KitVersion` attribute, and the
kit loads it with the v6 framework. A folder without one is loaded the v5 way, so
older objects such as v5 buttons and lighting changers keep working.

## Your place's lighting

Set the place's base lighting in Studio's `Lighting` service. A lighting changer
set to `Default` restores those properties, the sky, atmosphere, and effects.

- Only the first of each kind is used, so keep just one `Sky`.
- A post-processing effect you've turned off (`Enabled` unticked) stays off.

## Hiding other towers

Players choose how much of the map stays loaded with the **Tower Loading Behavior**
setting (`towerLoadingBehavior` in `Config > Settings`):

| Option | What it does |
| :-- | :-- |
| `Load All` | Everything stays visible. |
| `Unload Towers` | Hides the other towers' `Obby` folders. |
| `Unload All` | Hides the other towers' `Obby` folders, and `Workspace > Lobby` while the player is in a tower. |

These options change what the player sees. The server still runs the same win checks.

## Restart caching

Set `cacheClientObjects = true` in `ReplicatedStorage > Config > Project` to reuse one clean copy of the current tower's client objects. A Normal restart still respawns the character and resets the objects. Switching towers or leaving the run releases the copy.

The default is `false`. Caching uses more memory and adds work on first entry. Try it on a large tower where players restart often. Compare first entry and two restarts on a lower-memory device before enabling it across your game.

## Test an object

Enter the tower through its portal. Trigger a button, restart the tower, and verify the button and its door return to their starting states. Leave the tower and confirm the object no longer affects the player. Use two players in Studio to check that one player's button doesn't open the other player's door.
