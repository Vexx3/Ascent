---
title: "Worlds and personal servers"
description: "Connect places, set unlock rules, and configure personal servers."
---

Set up your places in `Config > Worlds`. An **Area** is a single place, such
as Ring 1. A **World** groups related Areas. Match the
tower's `area` in `Config > Towers` to the Area's `id`.

:::tip[Replace the sample Areas before publishing]
Each sample initially points at Ring 1. Set `UNPUBLISHED = 0` to hide the unused examples. Give each live Area its own Place ID.
:::

## Add Worlds and Areas

For example, give the Hub and two Areas three distinct Place IDs. Replace all three numbers with the IDs from your experience. In this example, Ring 2 requires six completions, including one tower rated Medium or harder.

```luau
hubPlaceId = 1234567890,
worlds = {
	{
		id = "World1",
		name = "World 1 (Rings)",
		areas = {
			{ id = "Ring1", name = "Ring 1: Limbo", placeId = 73644886303842 },
			{
				id = "Ring2",
				name = "Ring 2: Desire",
				placeId = 9876543210,
				requirements = { towerCompletions = 6, difficulties = { Medium = 1 } },
			},
		},
	},
},
```

Publish all places in the same Roblox experience. Place each subrealm immediately after its parent Area in the list.

| Setting | Default | What it does |
| :-- | :-- | :-- |
| `id` | | The Area's ID. It's saved with players, so don't rename it after release. |
| `name` | | The name players see. |
| `placeId` | | The Place ID players are sent to. `0` hides the Area. |
| `requirements` | none | What a player needs to unlock the Area. See [access requirements](#access-requirements). |
| `sub` | `false` | Shows the Area as a subrealm, under the Area before it. |
| `disabled` | `false` | Hides the Area. Also works on a whole World. |
| `extended` | `false` | Excludes an event or closed Area from regular completion counts. |

The following fields belong to the `Worlds` table, outside the `worlds` list.

| Setting | Default | What it does |
| :-- | :-- | :-- |
| `hubPlaceId` | | The hub's Place ID. **Return to Hub** sends players here. |
| `personalServers.enabled` | `true` | Set to `false` to turn [personal servers](#personal-servers) off. |
| `personalServers.codeLength` | `16` | How many characters a personal server's share code has, from 8 to 30. |
| `personalServers.ownerLeaveGracePeriod` | `600` | Seconds a personal server stays open after its owner leaves. |
| `personalServers.free` | `false` | Lets every player make personal servers, without the game pass. |
| `personalServers.lagFree` | `true` | Lets owners make [lag free servers](#lag-free-servers). |

## Access requirements

Add `requirements` to an Area to lock it until a player has earned it:

```luau
requirements = {
	towerCompletions = 15,
	difficulties = { Hard = 3, Difficult = 1 },
	requiredTowers = { "ToH" },
},
```

| Requirement | The player needs |
| :-- | :-- |
| `towerCompletions` | This many different towers beaten. |
| `difficulties` | This many towers beaten at each difficulty **or harder**. |
| `requiredTowers` | These exact towers beaten. |
| `requiredBadges` | These Roblox badges. |
| `elo` | At least this much [Elo](/Ascent/guide/elo/). |
| `scope` | Leave it out to count only this World's towers. Set it to `"All"` to count towers from every World. |

The player must meet **every** requirement. In this example, beating `ToH` alone won't unlock the Area. The player also needs 15 distinct clears, including three Hard or harder and one Difficult or harder.

:::caution[A World with no towers needs `scope`]
Without `scope = "All"`, a World with no towers of its own counts nothing, so its
`towerCompletions` and `difficulties` requirements can never be met.
:::

:::tip[Lock the places too]
In the Creator Dashboard, set **Access Control for Places** to **Secure within
universe only**. Then players can only reach an Area through the kit's teleports,
which check its requirements. See [Place settings](/Ascent/guide/getting-started/#place-settings).
:::

### Behind a badge

```luau
requiredBadges = {
	{ id = 2124567890, name = "Ring 1 Champion" },
},
```

`name` is what the player is told they need. A badge a tower gives unlocks the Area
straight away. A badge given some other way is noticed the next time the player
joins.

### Behind Elo

```luau
requirements = { elo = 2500 },
```

Elo counts every tower in every World, in both Normal and All Jumps. While Elo is
off in `Config > Elo`, an Area doesn't ask for it, and the Output says so.

### Examples

These are the Areas the kit ships with:

| Area | Requirements |
| :-- | :-- |
| `Ring1` | None |
| `Ring1Sub` | `towerCompletions = 1` |
| `Ring2` | `towerCompletions = 6`, `difficulties = { Medium = 1 }` |
| `Ring2Sub` | `difficulties = { Remorseless = 2, Insane = 1 }` |
| `Ring3` | `requiredTowers = { "ToDNE" }`, `towerCompletions = 12` |
| `Zone1` | `towerCompletions = 10`, `scope = "All"` |
| `Zone1Sub` | `towerCompletions = 7`, `scope = "All"`. With Elo on, try `elo = 500`. |

## Personal servers

A personal server is a private copy of one Area. The owner can share its join
code with other players. Enable access through a pass or make it free.

- **Sell them:** set the `PersonalServers` pass's `id` in `Config > GamePasses`.
- **Give them away:** set `personalServers.free = true` in `Config > Worlds`.

To turn personal servers off altogether, set `personalServers.enabled = false`.
Regenerating a join code invalidates the previous one. Guests with the active code can join without owning the pass.

- When the owner leaves, the server closes after `ownerLeaveGracePeriod` seconds
  and guests are sent to the hub. If the owner comes back first, it stays open.
- A personal server is for one Area only.
- Personal servers don't work in Studio.
- Test creation, code rotation, and rejoining in the published experience using two accounts.

## Lag free servers

Set `personalServers.lagFree = true` in `Config > Worlds` to let owners choose which towers to load. For example, a server created with `ETV5, ETV6` keeps just those towers and their portals. Leave the list empty to load the whole Area.

- Every acronym must belong to the selected Area. An invalid entry stops server creation.
- A rush stays available only when every tower in the rush is present.
- The list is fixed when the server starts. If the list cannot be read, the server keeps all towers and reports the problem in Output.

## See also

- [Ring Select](/Ascent/guide/ring-select/), the hub
- [Game passes](/Ascent/guide/game-passes/)
