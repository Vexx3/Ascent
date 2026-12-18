---
title: "Ascent Setup plugin"
description: "Install the plugin, build a tower, and check your place."
---

Open **Ascent > Towers** to add or edit a tower. Open **Ascent > Check** to find
missing packages, incomplete towers, or incorrect place settings. Use `Ctrl+Z` to undo plugin changes.

## Installing it

1. Open the plugin on the [Creator Store](https://create.roblox.com/store/asset/133971753175712/Ascent-Setup)
   and press **Get Plugin**.
2. Open Studio. The **Ascent** tab appears in the toolbar.
3. If it doesn't, open **Plugins > Manage Plugins** and switch the plugin on.

The **Check** window tells you if the plugin and your place are on different
versions, and which one to update.

## The toolbar

| Button | Works in | What it does |
| :-- | :-- | :-- |
| **Towers** | Tower places | Lists your towers. Select a tower to see its page. |
| **Add Checkpoint** | Tower places | Adds a checkpoint to the selected tower, where your camera is looking. |
| **Checkpoints** | Tower places | Brings the selected tower's checkpoints into view for editing. Press again to put them back. |
| **Test Tower** | Tower places | Playtests the selected tower. Select a part first to start there with win credit disabled. |
| **Cameras** | The hub | Shows which way each Area's camera points. |
| **Look Through** | The hub | Looks through the selected Area camera. Press again for the next one. |
| **Aim Here** | The hub | Moves the selected Area camera to your current view. |
| **Check** | Both | Checks the place is ready to publish. |
| **Config** | Both | Opens one of the Config scripts. |

To give a button a keyboard shortcut, open Studio's **Customize Shortcuts**
window and search for *Ascent*.

## Making a tower

1. Point your camera where the tower should go.
2. Press **Towers**, then **New tower**.
3. Enter the permanent acronym, tower name, Area, and difficulty. Choose **Make tower**.

Follow the tower's **To do** list. Check `Spawn`, `WinPad`, the [portal](/Ascent/guide/markers-portals/), and the [checkpoint order](/Ascent/guide/tower-setup/#place-checkpoints-in-order) before testing.

:::caution[Pick the acronym carefully]
Wins are saved under the acronym. Rename a tower only before anyone has played it.
:::

:::tip[Using Rojo?]
Untick **Add it to Config > Towers**, and add the tower's line to your own file.
Rojo overwrites changes made to synced scripts in Studio.
:::

## The Check window

Before publishing, open **Check** and review each item. Some checks have a fix
button beside the message.

If the place isn't published yet, pick its Area at the top of the window. New
towers go in that Area.

When you need help, press **Print a report for support** at the bottom of the
window. See [Asking for help](/Ascent/guide/troubleshooting/#asking-for-help).
