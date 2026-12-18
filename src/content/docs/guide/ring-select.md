---
title: "Connect the Hub"
description: "Link each Area to its published place and camera. Check progress and travel in Roblox."
---

The Hub is the start place. It reads destinations from `Config > Worlds` and counts towers from `Config > Towers`. An Area needs both a published destination and a camera in the Hub.

## Setting up the hub

1. Open the Hub file and [install the four Hub packages](/Ascent/guide/getting-started/#install-the-code).
2. Publish the Hub and each Area in one experience. Set the Hub as the start place and set its maximum player count to `1` in Creator Dashboard. Keep `Players.CharacterAutoLoads` off.
3. In `ReplicatedStorage > Config > Worlds`, set `HUB_PLACE_ID` to the Hub’s Place ID. Set `RING_1_PLACE_ID` to the Area’s Place ID. Add a [separate entry](/Ascent/guide/worlds-personal-servers/#add-worlds-and-areas) for each additional Area.
4. Check that every tower in `Config > Towers` has an `area` matching its Area ID. [Share Config](/Ascent/guide/configuration/#sharing-config-between-your-places) with all places and publish the changes.

## Config > RingSelect

The default paths below assume `cameraFolder = "Rings"` and `cameraPartName = "Camera"`. Leave both values unchanged if you use the supplied folder structure. Set `cameraTween` to control how long the camera takes to reach the next view.

## The camera

Under `Workspace > Rings`, create one folder for each Area. Name the folder after the Area’s `id`, including capitalization. Place an anchored part named `Camera` inside.

```text
Workspace
└─ Rings                  -- cameraFolder
   ├─ Ring1               -- the Area's id
   │  ├─ Camera           -- cameraPartName, any part
   │  ├─ Lighting         -- optional, see below
   │  └─ ...your scenery
   └─ Ring1Sub
      └─ Camera
```

The part's position and rotation set the shot. Output names Areas with no
camera part.

### Aiming a camera

Use the camera buttons on the plugin's **Ascent** tab.

1. Select a camera part and press **Look Through** to see what it sees. With
   nothing selected, it starts at the first Area's camera. Press it again to move
   to the next one.
2. Fly the Studio camera until the shot looks right.
3. Press **Aim Here** to move the camera part to your view.

**Cameras** shows or hides an arrow on each camera part. The frame drawn in front
of each camera is what a 16:9 screen shows.

## Lighting for each Area

To override the default lighting for Ring 3, create `Workspace > Rings > Ring3 > Lighting`. Add attributes with the names and types of the Lighting properties you want to change.

```text
Rings > Ring3 > Lighting
  ClockTime    2.5
  Ambient      Color3 30, 30, 50
  FogEnd       400
```

When the camera moves to that Area, the lighting changes to match. Anything you
leave out goes back to the place's own lighting.

## Test the connection

Press **Play** in the Hub. Select Ring 1 and check that the camera moves to the right scene. Compare the progress total with the Normal towers assigned to `Ring1`. Rushes and towers marked `extended = true` are excluded. All Jumps wins don't count as Normal clears.

Publish both places. Join through Roblox and travel to Ring 1, then return to the Hub. [Roblox teleports](https://create.roblox.com/docs/projects/teleport) require a published experience.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Output reports more than one player | Change the **Hub** server size in Creator Dashboard. Leave the Area's capacity alone. |
| The wrong Area loads | Check for duplicate Place IDs and replace the sample `UNPUBLISHED` value. |
| An Area is missing | Verify `placeId` is positive and the Area is enabled. |
| An Area is locked | Check every [access requirement](/Ascent/guide/worlds-personal-servers/#access-requirements) against the test player's saved progress. |
| The camera stays still | Check `Workspace > Rings > <Area ID> > Camera`. Use the Area ID, such as `Ring1`, even if the display name contains spaces. |
| Progress is zero after winning | Check the tower's `area`, acronym, and live save key in both places. Studio mock data ends with each session. |
