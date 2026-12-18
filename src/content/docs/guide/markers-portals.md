---
title: "Markers and portals"
description: "Create touch portals and choose where players arrive."
---

Put entrance parts in `Workspace > Portals` and named destinations in
`Workspace > Markers`. For example, a `LobbyTeleporter` can send a player to
the `SpawnLocation` marker when touched.

```text
Workspace
├─ Markers
│  ├─ SpawnLocation       -- where players go when they leave a tower
│  ├─ WinroomSpawn        -- where a win sends players, unless the winpad says otherwise
│  └─ LobbyTP             -- touching it sends players to SpawnLocation
└─ Portals
   ├─ ToH Portal
   │  └─ TowerPortal      -- a StringValue whose Value is "ToH"
   ├─ Rush Portal
   │  └─ TowerRush        -- a StringValue whose Value is "TSR"
   └─ Back To Lobby
      └─ LobbyTeleporter  -- a StringValue whose Value is "SpawnLocation"
```

The portal part can have any name. Ascent reads the name and `Value` of its StringValue child. For example, the supplied ETV6 portal uses `TowerPortal` with `Value = "ETV6"`.

## Portals

<figure class="studio-example">
  <img src="/Ascent/images/ring-1-portals.jpg" width="1392" height="678" loading="lazy" alt="Tower entrances in the Ring 1 lobby" />
  <figcaption>Ring 1 uses one entrance part per destination. Its StringValue identifies the tower.</figcaption>
</figure>

1. Put a part in `Workspace > Portals`.
2. Insert one StringValue and give it a name from the table.
3. Set its `Value` to the tower, rush, or marker the portal should lead to.

| StringValue name | Its `Value` | Touching the portal |
| :-- | :-- | :-- |
| `TowerPortal` | A tower's acronym, such as `ToH` | Loads that tower. |
| `TowerRush` | A rush's acronym from `rushes` in `Config > Towers` | Starts that rush. |
| `LobbyTeleporter` | A marker's name | Teleports the player to that marker. |

- A part with none of them is skipped, and the Output names it.
- A tower portal does nothing while the player is in a different tower or a rush.
- Touching the portal of the tower the player is already in restarts it.

## Markers

A marker is a part in `Workspace > Markers`. Three names do something special:

| Marker | What it's for |
| :-- | :-- |
| `SpawnLocation` | Where players are put when they leave a tower or go back to the lobby. **Required:** the server won't start without it. |
| `WinroomSpawn` | Where a win sends the player, unless the winpad has its own `WinroomMarker`. Rushes end here too, unless they set their own `winroomMarker`. Without it, the win still counts and the player stays on the winpad. |
| `LobbyTP` | Touching this marker sends the player to `SpawnLocation` and puts them on the Start team. |

Other markers work as named destinations for the following settings and commands.

- a `LobbyTeleporter` portal's `Value`,
- a winpad's `WinroomMarker` attribute,
- a rush's `winroomMarker`,
- or the [`tower-marker`](/Ascent/guide/commands/) admin command.

Markers can be inside folders in `Markers`, except `LobbyTP`, which must be
directly inside it.

:::caution[Build portals and markers in Studio]
The server reads both folders once, when it starts. Portals or markers that a
script adds later are ignored.
:::
