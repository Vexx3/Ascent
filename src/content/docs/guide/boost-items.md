---
title: "Tools"
description: "Set up boosts, heals, practice tools, and completion rewards."
---

Tag a Tool as `Boost` if using it should affect win credit. Store Practice tools in `ServerStorage > PracticeTools` and tower rewards in `ServerStorage > CompletionTools`.

## Boosts

To make a speed coil count as a boost, select it and add the `Boost` tag under
**Properties > Tags**. Use `BoostName` if its announcement needs a custom name.

| Add to the Tool | Type | What it does |
| :-- | :-- | :-- |
| `Boost` | Tag | Marks it as a boost. |
| `BoostName` | String attribute | Marks it as a boost, and announces it under this name. |
| `DebugItem` | Boolean attribute | Marks it as a test tool. A run that used one earns nothing at all. |

If a player equips a boost while in a tower, that run gets no tickets and no
[Elo](/Ascent/guide/elo/), and its win announcement lists the boost. Old tools with a
`BoostName` StringValue still work.

### Banning boosts

- A tower with the `NoBoosts` tag doesn't count a win that used a boost.
- Citadels and Obelisks ban boosts because of their
  [tower type](/Ascent/guide/difficulties/#tower-types). A tower's own `noBoosts` in
  `Config > Towers` overrides its type, so `noBoosts = false` allows boosts in one
  Citadel.
- In a rush with `noBoosts = true`, equipping a boost **kills the player**.

### Studio test tools

Studio playtests give you every Tool in `ServerStorage > StarterPackStudio` with
`DebugItem` set. Use these to test endings. A run that uses one earns no win credit.

## Heals

Add the `Heal` tag to a healing Tool. Use `Boost` separately if equipping it should affect rewards.

## Practice tools

In Practice mode, players get three tools from `ServerStorage > PracticeTools`. They
must have exactly these names:

| Tool | What it does |
| :-- | :-- |
| `Noclip` | Lets the player walk through the tower. |
| `Heal` | Heals the player to full health. |
| `Godmode` | Toggles damage protection during [Practice](/Ascent/guide/practice-all-jumps/#practice-tools). |

They're taken away when the player leaves Practice. If one is missing, the Output
names it. Practice tools are coloured with the `Practice` colour in the backpack,
and the backpack's filters treat them separately from a boost with the same name.

## Completion tools

These are Tools a player gets for beating a tower in Normal mode, on its main
ending. Put them in a folder named after the tower's acronym:

```text
ServerStorage
└─ CompletionTools
   └─ ToH
      ├─ Speed Coil
      └─ Gravity Coil
```

The tools appear in the player's backpack after the clear and on future joins.
If the folder name doesn't match a tower acronym, check Output.
