---
title: "Player Elo"
description: "Configure how tower completions add to a player's Elo."
---

Set `enabled = true` in `Config > Elo` to rank players by their tower clears.
Each tower counts once at its best value. By default, All Jumps is worth a
quarter of the same tower in Normal mode. A failed attempt leaves Elo alone.

## How it's worked out

Ascent calculates a base value for each tower from its difficulty.

```text
points = scale × difficultyGrowth ^ (difficulties above the first)
```

With the defaults (`scale = 10`, `difficultyGrowth = 1.8`):

| Rating | Difficulty | Points |
| --: | :-- | --: |
| 1 | Easy | 10 |
| 5 | Challenging | 105 |
| 8 | Insane | 612 |
| 11 | Catastrophic | 3,570 |

One Catastrophic is worth as much as 357 Easy towers.

Ascent sorts those values highest first, then applies `falloff` to each place
in the list.

```text
elo = hardest + second × 0.95 + third × 0.95² + ...
```

With `falloff = 0.95`, the total stays below 20 times the highest tower value.
For example, 100 Easy clears earn 199 Elo while one Catastrophic clear earns
3,570.

| Player has beaten | Elo | A plain sum would be |
| :-- | --: | --: |
| 100 Easy | 199 | 1,000 |
| 200 Challenging | 2,099 | 20,995 |
| 1 Catastrophic | 3,570 | 3,570 |
| 1 Catastrophic and 10 Insane | 8,238 | 9,693 |
| 30 Insane | 9,616 | 18,367 |

## Settings

Edit `ReplicatedStorage > Config > Elo`.

| Setting | Default | What it does |
| :-- | :-- | :-- |
| `enabled` | `false` | Set to `true` to start calculating Elo for eligible wins. |
| `points.scale` | `10` | What a tower of the first difficulty is worth. |
| `points.difficultyGrowth` | `1.8` | How much more each difficulty is worth than the one below. Higher makes only the hardest towers matter. `1` makes every tower worth the same. |
| `points.falloff` | `0.95` | How much each tower counts compared with the next harder one. `1` adds them all up in full, and `0` counts only the hardest. If you leave it out, it's `1`. |
| `leaderstat.enabled` | `false` | Shows Elo in the player list. |
| `leaderstat.name` | `"Elo"` | The name of that player list column. |
| `normal.enabled`, `allJumps.enabled` | `true` | Whether wins in that mode count. |
| `normal.multiplier` | `1` | What a Normal win is worth. |
| `allJumps.multiplier` | `0.25` | What an All Jumps win is worth. `0` stops them counting. |
| `normal.countRushClears`, `allJumps.countRushClears` | `true` | Whether towers beaten during a rush count. |

Disabling a mode removes its contribution from the score. Ascent keeps its
clear history and uses it again if you re-enable the mode.

## Use Elo for access

Set `requirements.elo` on an Area to require a minimum score. Check the [Area rules](/Ascent/guide/worlds-personal-servers/#behind-elo) before changing the formula in a live game. See [Leaderboards](/Ascent/guide/player-data/#leaderboards) for the score store.

## Which wins count

A win counts once the server has accepted it, after checking checkpoints and the
minimum time. Wins in Practice, wins using a boost item, and wins using a Studio
test tool don't earn Elo, but a later clean win of the same tower does. Each tower
in a rush counts on its own.

## Modifiers

A tower beaten with [modifiers](/Ascent/guide/modifiers/) is worth more or less, depending on
the set. Its points are multiplied by 1 plus each modifier's `elo`, kept between
`elo.min` and `elo.max` in `Config > Modifiers`.

Each tower counts once, at the best set it's been beaten with. A win with a
modifier that has `counts = false` earns no Elo.

## Changing difficulties later

A player's Elo is worked out again every time they join, so if you change a
tower's difficulty or a setting here, everyone's Elo follows. Publish the change to
every place at the same time.

- The Elo leaderboard catches up as players come back.
- Tickets that were already paid stay paid.
- A tower you remove from `Config > Towers` stops counting. Putting it back brings
  its points back.

## Reading it from a script

```luau
const ServerScriptService = game:GetService("ServerScriptService")
const EloAwards = require(ServerScriptService.Server.Accounts.EloAwards)
const Events = require(ServerScriptService.Server.Events)

Events.playerDataReady:Connect(function(player)
	const result = EloAwards.get(player)
	if result ~= nil then
		print(player.Name, result.score)
	end
end)
```
