---
title: "Modifiers"
description: "Set up run modifiers and their ticket and Elo rewards."
---

Set `enabled = true` in `Config > Modifiers`. A modifier can change the camera, physics, or rewards for a run.

## Start a modified run

A tower or rush needs a portal in this Area. Test it once in Normal mode without modifiers, then again with one effect enabled. Compare the reward against the multipliers below. Modified runs also support All Jumps.

Modifiers stay on through restarts, and through deaths in All Jumps. They end when
the player leaves the tower, wins it or switches mode. Their effects pause while
the player spectates someone.

## What a win pays

| | How modifiers change it |
| :-- | :-- |
| **Tickets** | The normal payout, multiplied by each modifier's `tickets`, and kept between `tickets.min` and `tickets.max`. The usual ticket cooldown still applies. |
| **Elo** | The tower's worth, multiplied by 1 plus each modifier's `elo`, and kept between `elo.min` and `elo.max`. Only the player's best set for each tower counts, so Elo never goes down. See [Player Elo](/Ascent/guide/elo/#modifiers). |
| **Badges** | None, if any modifier has `badges = false`. |
| **The win** | Doesn't count at all if any modifier has `counts = false`. The player still reaches the winroom, and is told why. |
| **Best times** | Never saved with modifiers on. |
| **Saved runs** | A run with a `savedRuns = false` modifier can't be saved. |

Win announcements list the modifiers used. See
[Announcements & Webhooks](/Ascent/guide/announcements-webhooks/).

## Config

```luau
enabled = true,

tickets = { min = 0, max = 3 },
elo = { min = 0.25, max = 2 },

-- List the tower or rush acronyms that cannot use modifiers.
excludedTowers = {},

list = {
	{
		key = "SpinnyCamera",
		name = "Spinny Camera",
		description = "The camera never stops spinning.",
		effect = "Spin",
		settings = { degreesPerSecond = 40 },
		tickets = 1.25,
		elo = 0.1,
	},
	{
		key = "LowGravity",
		name = "Low Gravity",
		description = "Jumps go higher and fall slower. Pays less, and gives no badge.",
		effect = "LowGravity",
		settings = { scale = 0.5 },
		tickets = 0.5,
		elo = -0.3,
		badges = false,
		savedRuns = false,
	},
},
```

| Setting | What it does |
| :-- | :-- |
| `key` | The modifier's ID. It's saved with players, so **don't rename it**. Up to 32 characters, with no commas. |
| `name`, `description` | Name and description of the effect. |
| `effect` | One of the [built-in effects](#the-built-in-effects). Leave it out to [make your own](#a-modifier-of-your-own). |
| `settings` | How strong the effect is. Anything you leave out uses the effect's default. |
| `tickets` | Multiplies the tickets a win pays. Defaults to `1`. |
| `elo` | Adds to the tower's Elo: `0.1` is 10% more. Defaults to `0`. |
| `allJumps` | `false` makes it Normal mode only. |
| `badges` | `false` means a win gives no badges. |
| `savedRuns` | `false` means the run can't be saved. |
| `counts` | `false` means a win doesn't count at all. |

Add a tower acronym to `excludedTowers` to prevent modified runs there. You can reuse
one effect at different strengths. Output lists invalid settings at startup.

## The built-in effects

| `effect` | `settings` (default) | What it does |
| :-- | :-- | :-- |
| `Spin` | `degreesPerSecond` (40) | Keeps turning the camera. |
| `LowFieldOfView` | `fieldOfView` (40) | Narrows the camera's view. |
| `Blur` | `size` (10, up to 56) | Blurs the screen. |
| `Earthquake` | `everyMin`, `everyMax` (6, 12), `lasts` (2.5), `strength` (1.2) | Every so often, the camera freezes in place and shakes. |
| `TunnelVision` | `size` (0.5) | Blacks out everything but a circle in the middle. |
| `NoStopping` | `minSpeed` (4), `grace` (3), `stillFor` (0.75), `damage` (15), `every` (0.5) | Standing still hurts. Climbing counts as moving. |
| `NoColors` | none | Turns everything grey. |
| `FirstPerson` | none | Locks the camera in first person. |
| `Darkness` | `brightness` (-0.35), `contrast` (0.1) | Darkens the screen. |
| `CosmicClone` | `count` (3), `delay` (2), `reach` (3), `damage` (50), `hitCooldown` (1), `color` | Copies of the player follow their exact path, a little behind, and touching one hurts. |
| `LowGravity` | `scale` (0.5) | Jumps go higher and falls are slower. |
| `InvertedMovement` | none | Forward is backward and left is right. |

Damage from a modifier works like a kill brick. A death ends a Normal run, and in
All Jumps sends the player back to their checkpoint.

## A modifier of your own

Leave `effect` out of the Config entry. Apply the custom effect from a
LocalScript when the modifier starts and undo it when the attempt ends.

```luau
{
	key = "TinyPlayer",
	name = "Tiny Player",
	description = "You're a quarter of your size.",
	settings = {},
	tickets = 1.2,
	elo = 0.1,
},
```

Then a LocalScript in `StarterPlayer > StarterPlayerScripts`, next to the kit's
`Client` folder:

```luau
const Players = game:GetService("Players")

const Client = script.Parent:WaitForChild("Client")
const Events = require(Client:WaitForChild("Events"))

local function scale(size: number)
	local character = Players.LocalPlayer.Character
	if character ~= nil then
		character:ScaleTo(size)
	end
end

Events.modifierStarted:Connect(function(key)
	if key == "TinyPlayer" then
		scale(0.25)
	end
end)

Events.modifierEnded:Connect(function(key)
	if key == "TinyPlayer" then
		scale(1)
	end
end)
```

- `modifierStarted` fires with the modifier's key and its Config entry, each time
  an attempt starts.
- `modifierEnded` fires when the attempt ends. Undo your changes here.
- A change made in a LocalScript only happens for that player. If the server needs
  to enforce something, see [Hook into the kit](/Ascent/guide/hooks/).
