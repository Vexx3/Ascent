---
title: "Update Ascent"
description: "Check your current version, back up your places, and apply the required changes before publishing."
---

Check the [changelog](/Ascent/changelog/) for the version you're installing. A routine update refreshes the code packages. A **breaking** release also requires changes to your place files or Config.

## Before you start

1. Start a Studio playtest. Copy the version from the `Ascent` line in Output. On older versions, run `kit-info` in the admin console.
2. Save a backup of the Hub and every Area. Keep your current `Config`, tower builds, checkpoints, tools, and custom scripts.
3. Read the [release steps](#steps-for-each-release) that apply to your version. Work from oldest to newest.

:::danger[Upgrading from 1.2.0 or earlier]
Move `ReplicatedStorage > Shared > Config` to `ReplicatedStorage > Config` **before** replacing `Shared`. Do this in every place. Preserve the existing live save key and tower acronyms.
:::

## Update the code

Open each place in Studio. A package with `PackageLink.AutoUpdate` enabled receives published updates when the place opens. An edited copy stops updating automatically. Move your additions into [separate scripts](/Ascent/guide/hooks/) before replacing that copy.

For a release that requires new packages, [install the matching set](/Ascent/guide/getting-started/#install-the-code) for each place. The Hub and Area use different `Server` and `Client` packages.

## Update the tower framework

Only replace the framework when the release calls for it. Open the matching [Ascent Area file](https://discord.gg/z7Q4drgpCt) in a second Studio window. Copy `Framework`, `AscentInputs`, `ChangeLighting`, `DamageEvent`, and `ResetEffectGui` together into `ReplicatedStorage`. Keep your existing `Config`.

Test a tower that uses buttons, moving parts, and lighting changes. If Output names a tower built with an older framework, test its client objects individually.

## Update the plugin

In Studio, open **Plugins > Manage Plugins** and update **Ascent Setup** if a newer version is available.

## Check it worked

1. Run **Ascent > Check** in each place. Press **Play** and verify the version in Output. Resolve missing modules and invalid Config entries.
2. Enter a tower through its portal, restart, and complete it. Verify that the Hub counts towers from the same catalog.
3. Publish the Hub and all Areas. Test travel in Roblox and verify an existing account still has its progress.

## Steps for each release

### 3.0.0 (from 2.0.0)

1. Back up every place. Keep your existing Config, save keys, and tower IDs. Leave `configVersion = 2`.
2. Replace the [code packages](/Ascent/guide/getting-started/#install-the-code) together in each place. The new client and server use a different Blink schema. Mixing versions breaks tower loading, cosmetic previews, and shop requests.
3. If you build from source, run `npm run setup` and `npm test` in the updated checkout. Deploy the generated client and server modules together.
4. Check that a Normal restart resets the character and that damage in All Jumps restores the last checkpoint. Test travel between the Hub and an Area before reopening the experience.

[Client object caching](/Ascent/guide/client-objects/#restart-caching) is optional. Existing games keep the default behavior unless you add `cacheClientObjects = true` to `Config > Project`.

### 2.0.0 (from 1.2.0)

1. Move `Config` out of `Shared` as described above. Install the 2.0.0 code packages.
2. Use the 2.0.0 place assets for each place type. The Area requires `MainMenu`, `TowerGUI`, and `HUD` in `StarterGui`. The Hub requires `RingSelect`. Both require `ReplicatedStorage > Design`.
3. Copy `Modifiers` and `Credits` into `Config`. Merge your wording into the new `Messages` module. Keep the supplied `Visuals` and `RingSelect` schemas when porting overrides.
4. In each Area, check that `ServerStorage > PracticeTools` contains `Noclip`, `Heal`, and `Godmode`. Update `ServerScriptService > MainModule > MusicSystemManager` from the new Area file.
5. If you used a long delay to disable quick restart, set `Config > Settings > restartMode` to `"Off"`.
6. Set `configVersion = 2` in `Config > Project` after the changes above.

Old personal server codes expire with this update. Owners need to generate new codes.

| Optional feature | What to add |
| --- | --- |
| [Saved runs](/Ascent/guide/saved-runs/) | Copy `savedRuns` into `Project`. Add `SaveSlots` to `GamePasses` if a slot requires that pass. |
| [Far messages](/Ascent/guide/announcements-webhooks/#far-messages) | Copy `farMessages` into `Chat`. For Discord, configure the `FAR_WEBHOOK` secret and enable `discord`. |
| [Personal servers](/Ascent/guide/worlds-personal-servers/#personal-servers) | Set `free` or `lagFree` inside `Worlds.personalServers`. |
| [Modifiers](/Ascent/guide/modifiers/) | Enable `Modifiers.enabled`. Copy `modifiersMessage` into `Chat.messages` and `Chat.webhooks` to include the effects in announcements. |

### 1.2.0 (from 1.1.1)

The 1.2.0 place files include `SoundService > Menu`. Remove the obsolete `menuSounds` field from `Config > Visuals`. To exclude an event tower or Area from regular completion counts, set `extended = true` on its Config entry.

### 1.1.1 (from 1.1.0)

Update the hub's `Shared` and `StarterPlayerScripts > Client`. Nothing else
changes.

### 1.1.0 (from 1.0.0)

Nothing is required. The following changes are optional.

1. **Weighted Elo:** add `falloff = 0.95` to `Config > Elo.points`. This lowers the
   Elo of players with lots of towers far below their hardest one, so check any
   Area locked behind `elo`.
2. **A difficulty chart that starts below Easy:** add `firstRating` to
   `Config > Towers`, then update every tower's difficulty, and every category's
   `from` and `to`, to the new numbers.

### 1.0.0 (from 1.0.0-rc.3)

1. Add `configVersion = 1` to `Config > Project`.
2. Replace `Config > Messages` with the new one and copy your wording back in.
3. In `Config > Chat`, delete the loop at the top and the
   `byGamePass = gamePassTags` line.
4. Replace `Config > Admin` and put your old `userIds` into a role. Check
   `Config > Chat.tags.byUser` too: earlier versions shipped with the kit author's
   account in both.
5. In `Config > Settings`, rename `resetOnDeath` to `restartOnDeath`, and set
   `keybinds.allJumpsPlace = "E"` and `keybinds.allJumpsTeleport = "Q"`.
6. Install the matching plugin and place assets for each place type.
7. **Publish every place at the same time, then shut down old servers.** Saves
   changed shape in this version, and an old server turns away a player whose
   save a new server has written.
