---
title: "Game passes"
description: "Configure pass benefits, tools, and gifting."
---

Create your pass in **Creator Dashboard > Monetization > Passes**. Copy its ID
into `Config > GamePasses` and set what it gives. Roblox supplies the name,
image, description, and price.

## Configure the built-in passes

```luau
VIP = {
	id = 0,
	kind = "VIP",
	ticketMultiplier = 1.25,
	trail = "VIPTrail",
	chatTag = "VIP",
	tickets = 200,
	-- giftProductId = 1234567890,
},
PersonalServers = {
	id = 0,
	kind = "PersonalServers",
},
SaveSlots = {
	id = 0,
	kind = "SaveSlots",
},
```

Each entry starts with `id = 0`. Enter the corresponding pass ID for every pass you sell. Add `disabled = true` to unused entries so the setup check skips them. For example, use `SaveSlots = { id = 0, kind = "SaveSlots", disabled = true }` if you offer only free save slots.

During a free trial confirmed by Roblox, players can use the pass's perks and
still buy the pass. The one-time VIP ticket bonus and saved VIP trail are granted
when the player owns the pass outright, including through a gift.

| Setting | For | What it does |
| :-- | :-- | :-- |
| `id` | All passes | The pass's Roblox ID. `0` means off. |
| `kind` | All passes | What the pass is: `"Tool"`, `"VIP"`, `"PersonalServers"` or `"SaveSlots"`. |
| `disabled` | All passes | Turns the pass off. |
| `giftProductId` | All passes | A developer product that gifts the pass. See [Gifting a pass](#gifting-a-pass). |
| `tool` | `Tool` | The Tool the pass gives. |
| `ticketMultiplier` | `VIP` | Multiplies the tickets the owner earns. |
| `trail` | `VIP` | A trail the pass unlocks. |
| `chatTag` | `VIP` | A chat tag from `tags.styles` in `Config > Chat`. |
| `tickets` | `VIP` | Tickets given once, when the player first has the pass. |

Keep the Config key after release. Ascent uses it to track gifts and claimed
rewards, even if you change the pass's display name in Roblox.

- A `PersonalServers` pass lets its owners make
  [personal servers](/Ascent/guide/worlds-personal-servers/#personal-servers).
- A `SaveSlots` pass unlocks the [saved run slots](/Ascent/guide/saved-runs/#set-it-up) that
  ask for it.

## Add a Tool pass

```luau
MyToolPass = {
	id = 1234567890,
	kind = "Tool",
	tool = "My Tool",
},
```

Put a Tool named `My Tool` in `ServerStorage > TicketShopItems > Tools`. Owners
get one copy, including after a respawn.

Taking a pass off sale preserves the perks of existing owners.

## Gifting a pass

Ascent uses a developer product for each giftable pass.

1. In the Creator Dashboard, create a developer product with the same price as the
   pass.
2. Put the product's ID in the pass's `giftProductId`.

The developer product grants the recipient the in-game perks. It doesn't transfer Roblox ownership of the pass. Check the recipient's access after they rejoin.

:::caution[Test with a real product]
In Studio, a made-up product ID makes Roblox refuse the purchase prompt, which
shows up as a cancelled gift.
:::

## Troubleshooting

| Problem | Check |
| :-- | :-- |
| The pass isn't in the shop | Check that `disabled` is absent or `false` and that Roblox lists the pass for sale in this experience. |
| No Tool is given | `tool` matches a Tool in `ServerStorage > TicketShopItems > Tools`. |
| No VIP trail | `trail` matches a trail in `Config > Economy` and its model. |
| No VIP chat tag | `chatTag` matches a tag in `Config > Chat`. |
| The one-time tickets were given again | The pass's key was renamed. |
| Gifting is unavailable | Set `giftProductId` to a developer product belonging to this experience. |
| Every gift says cancelled | `giftProductId` isn't a developer product of this experience. |
