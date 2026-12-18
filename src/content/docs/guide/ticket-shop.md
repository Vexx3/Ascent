---
title: "Tickets and shop"
description: "Configure ticket rewards and add tools, trails, or auras."
---

Use `Config > Economy` to decide what a tower clear pays and what players can
buy with those tickets.

## Turning them off

| Setting | Default | Set to `false` to turn off |
| :-- | :-- | :-- |
| `enabled.tickets` | `true` | Tickets, the ticket counter and the shop. |
| `enabled.shop` | `true` | Just the shop. Players still earn tickets. |

Turning off a feature hides its menu and blocks its actions. Balances and
owned items are still saved for when you enable it again.

## Earning tickets

```luau
tickets = {
	cooldownDays = 7,
	rewards = { Easy = 5, Hard = 10, Insane = 250 },
	perTower = {
		ToH = { multiplier = 2 },
		ToE = { multiplier = 1.5, allowRebeats = true },
	},
},
```

| Setting | Default | What it does |
| :-- | :-- | :-- |
| `cooldownDays` | `7` | Days before the same tower pays the same player again. `0` means no cooldown. |
| `rewards` | | Tickets for each **difficulty name**. A difficulty that's `0` or left out pays nothing. |
| `perTower[acronym].multiplier` | `1` | Multiplies one tower's reward. |
| `perTower[acronym].allowRebeats` | `false` | That tower pays every time it's beaten, ignoring the cooldown. |

You can also set these on the tower itself with the `TicketMultiplier` and
`AllowRebeats` attributes. The attributes win over `perTower`.

The kit ships with these rewards:

| Easy | Medium | Hard | Difficult | Challenging | Intense | Remorseless | Insane | Extreme | Terrifying | Catastrophic |
| --: | --: | --: | --: | --: | --: | --: | --: | --: | --: | --: |
| 5 | 5 | 10 | 10 | 20 | 50 | 150 | 250 | 550 | 1125 | 2250 |

Horrific, Unreal and Nil pay `0`.

### When a win pays

A Normal clear pays tickets if it meets all of these conditions.
- It's on the tower's main winpad, not a side ending.
- No boost item was used.
- The tower's difficulty has a reward in `rewards`.
- The tower isn't on cooldown for that player.

Practice, All Jumps and tower rush wins never pay tickets.

While a tower is on cooldown, its details in Completions show **Ticket Cooldown**
with the time left, such as `5d 21h 1m 46s`. The words are `ticketCooldown` in
the `completions` group of `Config > Messages`.

### How much a win pays

```text
rewards[difficulty]
  × the tower type's ticketMultiplier      (Citadel ×2, Steeple ×0.5)
  × the tower's own multiplier
  = rounded down
  × the player's game pass multiplier      (such as VIP)
  = rounded down again
```

With the default rewards, an Insane Citadel pays 500 tickets. That's 250 for
Insane, doubled by the Citadel multiplier.

## Add a shop item

Give each item an entry in `shop.items`. Keep its key after release so past
purchases can still be found. Change `name` to update what the shop displays.

```luau
GravityCoil = {
	name = "Gravity Coil",
	description = "A permanent movement tool.",
	price = 75,
	category = "Items",
	rarity = "Rare",
	template = "Gravity Coil",
},
```

| Setting | What it does |
| :-- | :-- |
| `name` | The item's name, which players see. |
| `description` | The text shown when a player opens the item. |
| `price` | What it costs, in whole tickets. |
| `category` | `"Items"`, `"Trails"` or `"Auras"`. |
| `rarity` | `"Uncommon"`, `"Rare"`, `"Epic"`, `"Legendary"` or `"Mythic"`. Its colour comes from `rarityColors`. |
| `icon` | A Roblox image ID. An `Items` entry uses its Tool's own icon, so it only needs one if the Tool has none. Trails and auras always need one. |
| `template` | For `Items`: the name of the Tool in `ServerStorage > TicketShopItems > Tools`. Defaults to `name`. |
| `featuredOnly` | For `Items`: only sold on the Featured page, and never discounted. |

What a purchase gives:

- An `Items` purchase gives the Tool, forever.
- A `Trails` or `Auras` purchase unlocks the cosmetic **with the same ID** in
  `Economy > cosmetics`. The player equips it from the Cosmetics menu.

A purchase is only charged once, however many times the button is clicked, and
an item a player owns can't be bought again.

## Daily items

```luau
featured = {
	enabled = false,
	refreshMinutes = 60,
	refreshWarning = 30,
	itemCount = 4,
	discountPercent = 25,
	categories = { "Trails", "Auras", "Items" },
},
```

Set `enabled = true` for the rotation to appear at the top of **Shop >
Featured**. With the rotation off, Featured lists game passes and items marked
`featuredOnly`.

The row shows `itemCount` items at `discountPercent` off (`0` for no
discount, `90` at most). Every server shows the same items, and they change every
`refreshMinutes`.

Players are warned `refreshWarning` seconds before the items change (`0` for no
warning). The warning's text is the `shopRotation` group in `Config > Messages`.

## Where items go

```text
ServerStorage
├─ TicketShopItems
│  └─ Tools
│     └─ Gravity Coil
└─ Cosmetics
   ├─ Trails
   └─ Auras
```

For a trail or aura, check the [preview rig](/Ascent/guide/cosmetics/#previewing-a-cosmetic).

## Troubleshooting

| Problem | Fix |
| :-- | :-- |
| An item doesn't show up | Check its `category` is spelled exactly right. |
| Buying a tool fails | Make `template` match a Tool in `ServerStorage > TicketShopItems > Tools`. |
| Buying a trail or aura fails | Give the shop item and the cosmetic the same ID. |
| The last item in a list is cut off | Give the list a `UIListLayout` or `UIGridLayout`, and set its `AutomaticCanvasSize`. |
