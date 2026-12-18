---
title: "Troubleshooting"
description: "Find fixes for common setup, save, tower, and purchase problems."
---

In Studio, open **View > Output**, press **Play**, and look for **Ascent Config**
or **Ascent setup**. Those messages identify the tower, item, or setting to check.

In the published game, press `F9` to open the Developer Console. Expand the
save, teleport, or purchase warning to see the reason and the player's user ID.

## Asking for help

1. Press **Play** in Studio, reproduce the problem, and stop the playtest.
2. Open the [Ascent Setup plugin](/Ascent/guide/tower-setup-plugin/)'s **Check** window and
   press **Print a report for support**.
3. In the Output, copy everything from `Ascent report` to `end of the Ascent
   report`.
4. Include the report, the steps to reproduce the problem, and what you expected to happen.

The report includes the kit version, failing checks, and playtest errors.
If it lists edited kit scripts, explain what you changed when you send it.

## Setup

### The Output says "Ascent Config: ... need a look"

Read the lines below the heading. They name the Config module and the value to fix.

### The place doesn't finish starting

1. Run **Ascent > Check**. Confirm that the open place contains the [correct code packages](/Ascent/guide/getting-started/#install-the-code).
2. Read the first error in Output. A missing Config module can stop startup before the remaining checks run.
3. In Studio, retry with `dataStoreStudioMode = "Mock"`. If that works, check your [test save configuration](/Ascent/guide/player-data/#test-persistent-data).

### Output says a pass has no ID

In `Config > GamePasses`, check `PersonalServers`, `SaveSlots`, and `VIP`. Give each pass you sell its own numeric Roblox pass ID. Set `disabled = true` on each unused entry. A missing pass ID disables that pass.

### A tower uses an older framework

Output lists the tower acronym and both versions. Test that tower's moving platforms, buttons, and lighting. Verify that restarting restores their original state before you replace any client objects.

## Saved data

### Progress doesn't save in Studio

`dataStoreStudioMode = "Mock"` is the default and resets test data each time you
stop. To test saves across playtests, use `"Live"` and a separate Studio save key.
Follow the [persistent data test](/Ascent/guide/player-data/#test-persistent-data) to enable Studio API access.

### Progress doesn't save in the published game

Check that the place is published and `dataStoreKey` in `Config > Project` is
set. Then open the Developer Console (`F9`) and look for a save warning.

### Everyone lost their progress

Compare `dataStoreKey` in `Config > Project` with the previous published
version. If it changed accidentally, restoring the original key reconnects
the game to its old saves.

## Towers

### "\<Tower\> has no checkpoints"

Check that `ServerStorage > TowerCheckpoints` has a non-empty folder named
after the tower's acronym. Place and number the parts using the
[checkpoint setup](/Ascent/guide/tower-setup/#place-checkpoints-in-order).

### A player says their win didn't count

If the player was kicked, the kick message says why:

| Kick message | What happened | Fix |
| :-- | :-- | :-- |
| "Completed the tower out of order" | They missed a checkpoint. | Make the checkpoint wide and thin, across the whole path. If it happens to everyone, a checkpoint may be far from the tower. The Output and the plugin's Towers window name it. |
| "Completed the tower too early" | They were faster than the tower's [minimum time](/Ascent/guide/tower-setup/#minimum-time). | If honest players hit it, lower the minimum time. |
| "Touched the winpad of a tower you're not in" | The winpad is inside another tower's folder. | Move the winpad into the right tower. |

Some wins don't count, but don't kick either:

- **Practice mode** never wins a tower.
- **A boost item** was used in a tower or rush that bans them.
- **A side ending** (a winpad with its own `EndingID`) is announced but doesn't
  count as beating the tower. See [Winpads & Endings](/Ascent/guide/winpads-endings/).

### A tower is missing from completion counts

It needs an entry in `Config > Towers` with an `area`, and its name in
`Workspace > Towers` must match the acronym exactly. The
[Ascent Setup plugin](/Ascent/guide/tower-setup-plugin/#making-a-tower) can
add the entry.

### A tower shows the wrong difficulty

Look inside the tower for a `Difficulty` StringValue or NumberValue left over from
an older kit. It overrides Config. Delete it.

### A portal doesn't do anything

Look for **`Skipping <Tower>`** in the Output. It means the tower has no spawn, or
its checkpoints aren't numbered `1`, `2`, `3` without gaps.

A portal also does nothing while the player is in a different tower or a rush.

### Touching the winpad does nothing

The winpad must be a part named exactly `WinPad`, with a capital P. `Winpad`
doesn't work. The Ascent Setup plugin can rename it for you.

### Wins are refused as too fast while testing

Set the tower's [minimum time](/Ascent/guide/tower-setup/#minimum-time) to `0` while you
test, and put it back before release.

## Tickets and the shop

### Beating a tower gives no tickets

Check the tower's details in Completions for **Ticket Cooldown**. If it isn't
on cooldown, check the run and its reward settings against
[When a win pays](/Ascent/guide/ticket-shop/#when-a-win-pays).

### A shop item doesn't give its tool

Its `template` (or `name`, if there's no `template`) must match a Tool in
`ServerStorage > TicketShopItems > Tools` exactly.

### A shop item says the cosmetic is missing

A trail or aura in the shop is matched to its cosmetic by **ID**. A shop item
called `Fallen` unlocks the cosmetic called `Fallen`.

### A cosmetic unlocks but nothing shows on the player

There must be a model with the same name in `ServerStorage > Cosmetics > Trails`
or `ServerStorage > Cosmetics > Auras`.

### Beating a tower gives no completion tool

The folder in `ServerStorage > CompletionTools` must be named exactly like the
tower's acronym and hold a Tool.

### An item never shows up in the shop

Items with `featuredOnly` only appear on the Featured page. An item with a
misspelled `category` or `rarity`, or one whose cosmetic kind is turned off, is
left out, and the Output names it.

## Game passes

### Owning the pass does nothing

Check that `id` is the **game pass** ID (not a badge or product ID) and that
`disabled` isn't set. Then rejoin, or run the `gamepass-refresh` command.

## Teleports and personal servers

### Teleporting does nothing while testing

A teleport needs the place it goes to published in the same experience, and
personal servers only work in the published game. Test them there.

### An Area is missing

Its `placeId` is `0`, or it has `disabled = true`.

### An Area is locked when it shouldn't be

Check that each tower's `area` in `Config > Towers` is a real Area `id`. A tower
with a wrong `area` counts for no World.

A World with no towers of its own needs `scope = "All"` in its requirements. See
[Access requirements](/Ascent/guide/worlds-personal-servers/#access-requirements).

### A player was sent back to the hub as they arrived

The destination server checks requirements again when a player joins. Check the reason in Output and compare `Config > Worlds` in both places.

### Personal server codes don't work

Check that both places are published in one experience and `personalServers.enabled` is `true`. Test the latest code in Roblox. Regenerating a code invalidates previous codes.

## Admin console

### F4 doesn't open the console

Check that `Config > Admin > enabled` is `true` and `activationKeys` includes `F4`. Verify the account's [user ID or group rank](/Ascent/guide/commands/#roles-and-permissions). Testing with `allowStudio` enabled gives everyone the top role in Studio.

### A command exists but does nothing

Its `<Name>Server` module is missing from
`ServerScriptService > Server > Commands > Catalog`. The Output says which one.
