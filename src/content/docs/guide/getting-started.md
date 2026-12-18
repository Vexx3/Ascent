---
title: "Set up Ascent"
description: "Install the Hub and Area packages, configure your first place, and test a complete tower run."
---

Ascent uses two types of Roblox places. Players join the **Hub** and travel to an **Area** to climb towers. For your first test, use one Hub and one Area in the same experience.

Already have a game? Follow [Update Ascent](/Ascent/guide/updating/) or [Move from an older kit](/Ascent/guide/migrating/) to keep your existing saves.

## Getting the kit

1. Get the **Ascent Hub** and **Ascent Area** place files and request access to the code packages in the [Ascent Discord](https://discord.gg/z7Q4drgpCt).
2. Install [Ascent Setup](https://create.roblox.com/store/asset/133971753175712/Ascent-Setup). Open Studio and check that the **Ascent** toolbar is available.
3. Save a local backup of each file. Work on copies until both places pass the tests below.

Ascent is free under the [MIT License](https://github.com/Vexx3/Ascent/blob/main/LICENSE). Keep the copyright and license notice with copies you share.

## Install the code

Open each file in Studio. Use the account that has package access.

1. In **Toolbox > Creations > Group Packages**, insert the packages listed for that file. **Server** and **Client** have separate Hub and Area versions.
2. Run **Ascent > Check** and choose **Move into place**. Compare the result with the table.
3. Select the `PackageLink` inside each code package and enable `AutoUpdate`. Run **Check** again. Resolve missing or misplaced packages before pressing **Play**.

| Explorer location | Area | Hub |
| --- | --- | --- |
| `ReplicatedStorage` | `Shared`, `Packages` | `Shared`, `Packages` |
| `ServerScriptService` | `Server`, `ServerPackages` | `Server` |
| `StarterPlayer > StarterPlayerScripts` | `Client` | `Client` |

If you can't find a package, check the account and group in Toolbox. [Ascent Setup](/Ascent/guide/tower-setup-plugin/) lists the expected packages for the open place.

## Create the two places

1. Publish the Hub as the start place of a **private** experience.
2. Open the Area file. Publish it as a **new place** in that same experience. Keep the Hub as the start place.
3. In Creator Dashboard, open each place and record its **Place ID**. The experience ID identifies the entire game and won't work as a teleport destination.
4. Set the Hub's maximum player count to `1`. Use R6 avatars and check that the Area contains the `Start` and `Winners` teams.

See [Publish games and places](https://create.roblox.com/docs/production/publishing/publish-games-and-places) for Roblox's publishing steps.

## Connect Ring 1

Open `ReplicatedStorage > Config` in the Area. Make the following changes there, then [share Config with the Hub](/Ascent/guide/configuration/#sharing-config-between-your-places).

### Choose save keys

In `Project`, choose two different names for a new game. Keep them identical across your places.

```luau
dataStoreKey = "MyGame_Live_v1",
dataStoreKeyStudio = "MyGame_Studio_v1",
dataStoreStudioMode = "Mock",
```

:::caution[Existing game]
Keep your current live key. A new key loads a different set of profiles, so returning players will appear to have lost their progress.
:::

### Replace the example place IDs

In `Worlds`, replace the two numbers at the top with your own Place IDs. For example, if the Hub is `123456789` and Ring 1 is `987654321`, use the following values.

```luau
const HUB_PLACE_ID = 123456789
const RING_1_PLACE_ID = 987654321
```

Keep the `Ring1` entry in `worlds`. Remove the example Areas below it, or set `UNPUBLISHED` to `0`. The template points those examples at Ring 1 until you change them.

### Check a tower

In `Config > Towers`, find the entry for a tower in `Workspace > Towers`. Its acronym must match the folder name and its `area` must match `"Ring1"`. Keep the same catalog in both places so the Hub can count wins.

To create a tower, use **Ascent > Towers > New tower** and follow [Build a tower](/Ascent/guide/tower-setup/). In the Hub, check for `Workspace > Rings > Ring1 > Camera`. See [Connect the Hub](/Ascent/guide/ring-select/).

## Test before opening the game

| Where | Test | Expected result |
| --- | --- | --- |
| Area in Studio | Run **Ascent > Check** and press **Play**. | Output identifies the Area build. Resolve any **Ascent Config** or **Ascent setup** warnings. |
| Area in Studio | Enter through the portal, pass through the numbered checkpoints in order, and touch `WinPad` in Normal mode. | The run counts as a Normal win. Starting from a selected part with the plugin disables win credit. |
| Hub in Studio | Press **Play**. | The camera faces Ring 1 and the Area has towers to count. |
| Published experience in Roblox | Join the Hub, travel to Ring 1, then return to the Hub. | You arrive at the two places you published. Studio cannot complete cross-place teleports. |

`"Mock"` starts fresh each Studio session. For a test that spans sessions, follow [Test persistent data](/Ascent/guide/player-data/#test-persistent-data).

## Before you publish

- Check [staff permissions](/Ascent/guide/commands/), [pass IDs](/Ascent/guide/game-passes/), and [badges](/Ascent/guide/badges/). Disable features you haven't configured.
- Set a [minimum clear time](/Ascent/guide/tower-setup/#minimum-time) and test every legal route.
- Review the [place access setting](#place-settings), then publish each place with the same Config. Test from a new server.

## Place settings

In Creator Dashboard, set **Audience > Access Settings > Access Control for Places** to **Secure within universe only**. Check that no Area overrides this setting under **Place > Access > Direct Access Control**. Players can then reach each Area through a server-initiated teleport from the same experience. See [Roblox's teleport guide](https://create.roblox.com/docs/projects/teleport).
