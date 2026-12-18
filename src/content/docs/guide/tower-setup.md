---
title: "Build a tower"
description: "Set up a spawn, checkpoints, a portal, and a winpad."
---

Set up one route from a portal to a winpad before adding optional features. This example uses `ToH` as the permanent tower ID and `Ring1` as the Area ID.

## Create the tower

1. In the Area place, open **Ascent > Towers > New tower**. Enter the acronym, full name, difficulty, and Area. Use **Add it to Config > Towers** if the entry doesn't exist.
2. Place `Spawn` at the start and `WinPad` at the finish. Anchor both parts. Make sure players can touch the winpad.
3. Add a [portal](/Ascent/guide/markers-portals/#portals) in `Workspace > Portals`. Its `TowerPortal` StringValue must contain `ToH`.
4. Place checkpoints along every legal path, then check the folder structure below.

If you're building by hand, create the same objects in Explorer. Only the Area containing `ToH` needs its physical parts. Every place needs the catalog entry.

```text
Workspace
└─ Towers
   └─ ToH            -- a Folder or Model named with the acronym
      ├─ Spawn       -- where the run starts (a part, or a SpawnLocation)
      ├─ WinPad      -- the part that wins the tower
      └─ Frames      -- your build, named however you like
ServerStorage
└─ TowerCheckpoints
   └─ ToH
      ├─ 1           -- parts, numbered from the bottom of the climb
      ├─ 2
      └─ 3
Config > Towers
└─ ToH = { name = "Tower of Hell", difficulty = 5.33, area = "Ring1" },
```

## Place checkpoints in order

The server checks that the player went through every checkpoint in order before
counting a win. Practice and All Jumps have [separate respawn checkpoints](/Ascent/guide/practice-all-jumps/#placing-checkpoints).

1. Make each checkpoint a wide, thin, invisible part across the whole path.
   Turn off `CanCollide` so players can pass through it.
2. Number them `1`, `2`, `3` and so on, with no gaps, in the order players reach
   them. Use **Renumber by height** only if the whole route climbs upward. For a route that descends, number parts in travel order.
3. Put them in `ServerStorage > TowerCheckpoints > <acronym>`.

### Check the placement in Studio

In the supplied Ring 1 place, select `ToTM` in **Ascent > Towers**. Use **Checkpoints** to bring the parts into view. Compare the numbered parts with the order a player follows through the tower.

<figure class="studio-example">
  <img src="/Ascent/images/tower-checkpoint.jpg" alt="A translucent red checkpoint outlined in blue across the climb beside a truss in ToTM" width="1392" height="678" loading="lazy" />
  <figcaption>Checkpoint 2 in ToTM. The player passes through the red volume on the route up the wall.</figcaption>
</figure>

Use **Checkpoints** again to return the parts to `ServerStorage`. Check the [tower configuration fields](/Ascent/reference/config/towers/#tower) before testing a complete run.

### How wins are checked

- A tower without checkpoints counts a win for anyone who reaches the winpad.
- Set a [minimum time](#minimum-time) to reject clears that happen too fast.
- Checkpoints are also how the game measures how far a run got, for
  [far messages](/Ascent/guide/announcements-webhooks/#far-messages).
- All Jumps wins are checked the same way.

## Minimum time

Set `MinimumTime` on the tower or `minimumTime` in its Config entry. Use seconds
and pick a value slightly below the fastest legitimate clear you've timed. A
faster clear triggers "Completed the tower too early". Use `0` to turn the check off.

## Register the tower

Set the tower's attributes in `Workspace > Towers` for the place it's built in.
Add its entry to `Config > Towers` so the other places can use it in Completions,
Area unlocks, and [`recount-badges`](/Ascent/guide/commands/). The plugin can copy
the attributes into the entry.

### Attributes on the tower

Select the tower and add these in the Properties window, under **Attributes**:

| Attribute | Type | What it does |
| :-- | :-- | :-- |
| `TowerName` | string | The tower's full name, which players see. |
| `Difficulty` | number | Its difficulty, such as `5.33`. See [Difficulties](/Ascent/guide/difficulties/). |
| `Area` | string | The `id` of the Area it's in, such as `Ring1`. |
| `BadgeID` | number | A badge for beating it. |
| `TowerPoints` | number | Points for beating it. Defaults to `1`. |
| `AllJumpsPoints` | number | Points for beating it in All Jumps. Defaults to `TowerPoints`. |
| `TowerType` | string | Its tower type, such as `Citadel`. |
| `MinimumTime` | number | See [Minimum time](#minimum-time). |
| `AJBadgeID` | number | A badge for beating it in All Jumps. |
| `TicketMultiplier` | number | Multiplies the tickets it pays. |
| `AllowRebeats` | boolean | Pays tickets every time it's beaten, ignoring the ticket cooldown. |
| `Warning` | string or boolean | A warning shown before the climb. See [below](#a-warning-before-climbing). |

To ban boost items in the tower, give it the `NoBoosts` **tag** (Properties >
Tags).

:::caution[Towers from an older kit]
Value objects from an older kit, such as a `Difficulty` StringValue, win over
attributes. A `Difficulty` of `"Extreme"` reads as exactly `9.00` and overrides
your Config, so delete it if the tower shows the wrong difficulty. The plugin
points these out.
:::

### The entry in Config

```luau
towers = {
	ToH = { name = "Tower of Hell", difficulty = 5.33, area = "Ring1" },
},
```

Every setting is listed in the [Configuration reference](/Ascent/guide/configuration/#towers).
The acronym is saved with every player who beats the tower, so **don't rename it**
after release.

## A warning before climbing

For a tower with flashing lights or loud sounds, set `warning` in
`Config > Towers` or add a `Warning` attribute to the tower.

```luau
towers = {
	ToFL = { name = "Tower of Flashing Lights", difficulty = 6, area = "Ring1", warning = true },
	ToLS = { name = "Tower of Loud Sounds", difficulty = 4, area = "Ring1", warning = "This tower gets very loud near the top." },
},
```

- `true` shows the default warning, `towerWarning.default` in `Config > Messages`.
  Text shows your own words instead, and `{TowerName}` is replaced with the
  tower's name.
- The warning shows every time the player enters the tower, but not when they
  restart. The timer keeps running while it's up.
- Players can dismiss a warning for a specific tower. This preference is saved.

## Signs that change colour

Use signs to mark towers a player has beaten. A portal part and its label on the
lobby chart can both change colour. Signs can also be models, Highlights,
lights, or particle emitters.

1. Select the tower and open **Signs** in the plugin's Towers window.
2. Select everything that should change colour.
3. Press **Add selected**.

To do it by hand, put an ObjectValue named `Sign` anywhere in the tower and set
its `Value` to the thing that should change colour.

The colours are `towerSigns` in `Config > Visuals`. To change one sign, give its
ObjectValue an attribute:

| Attribute | What it does |
| :-- | :-- |
| `SignProperty` | Which colour changes, such as `OutlineColor` on a Highlight. Separate several with commas. |
| `BeatenColor` | Its own colour once the tower is beaten. |
| `AllJumpsColor` | Its own colour once the tower is beaten in All Jumps only. |

Without `SignProperty`, Ascent tries `Color`, `Color3`, `FillColor`, `TextColor3`,
`ImageColor3`, and `BackgroundColor3` in that order and changes the first match.
For a model or folder, it changes each part inside.

## What goes on the tower, and what goes in Config

| On the tower | In `Config > Towers` |
| :-- | :-- |
| Its name, difficulty, Area, badges, points and type | The list of difficulties, with their names and colours |
| Its minimum time, ticket multiplier and rebeats | Tower types and what each pays |
| The `NoBoosts` tag | Sub-difficulties and difficulty categories |
| Its winpads' endings | Tower rushes |

## Client objects

Buttons, moving platforms and anything else each player should run on their own
screen go in `Workspace > Towers > ToH > ClientSidedObjects`, or in
`ServerStorage > TowerClientObjects > ToH`. See
[Client-Sided Objects](/Ascent/guide/client-objects/).

## Test the route

Start a Normal run through the portal. Check the spawn position and climb through every checkpoint. Touch the winpad and confirm a win. Test any shortcuts or branching paths separately. If a legitimate route skips a checkpoint, move or widen that checkpoint before publishing.

Restart partway through a second attempt. The character should return to the spawn and any moving client objects should reset.
