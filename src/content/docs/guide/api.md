---
title: API overview
description: Choose the right Ascent module for tower events, run state, rewards, saves, and configuration.
---

Each reference page lists the module's Explorer path, signatures, and types. The pages are generated from [Ascent’s Luau source](https://github.com/Vexx3/Ascent-Kit). Follow a related type under a signature to see its fields.

## Start with an event

Use [Server events](/Ascent/reference/server/events/) to record rewards and [Client events](/Ascent/reference/client/events/) for local effects. The two `Events` modules pass different arguments, even for signals with the same name.

Place this Script in `ServerScriptService` alongside the `Server` package. Complete a tower in Normal mode, then check Output for the player’s name, tower acronym, and time.

```luau
const ServerScriptService = game:GetService("ServerScriptService")
const Events = require(ServerScriptService.Server.Events)

Events.towerWon:Connect(function(player, win)
	print(player.Name, win.tower, win.time)
end)
```

See [TowerWin](/Ascent/reference/server/events/#towerwin) for the full payload and [Hook into the kit](/Ascent/guide/hooks/) for examples that save progress.

## Find a module

| Task | Module |
| --- | --- |
| Look up a tower or start a run | [TowerRegistry](/Ascent/reference/server/towerregistry/) |
| Read the current attempt or change mode | [PlayerLifecycle](/Ascent/reference/server/playerlifecycle/) |
| Save a value you own | [CustomData](/Ascent/reference/server/customdata/) |
| Read a profile | [AccountData](/Ascent/reference/shared/accountdata/) |
| Record attempts and wins | [Progress](/Ascent/reference/server/progress/) |
| Read a custom preference | [CustomSettings](/Ascent/reference/shared/customsettings/) |
| Check a score | [EloAwards](/Ascent/reference/server/eloawards/) and [Elo](/Ascent/reference/shared/elo/) |
| Grant a reward | [Badges](/Ascent/reference/server/badges/), [Tickets](/Ascent/reference/server/tickets/), [PermanentTools](/Ascent/reference/server/permanenttools/) |
| Equip a trail or aura | [CosmeticsService](/Ascent/reference/server/cosmeticsservice/) |
| Announce a result | [AnnouncementsService](/Ascent/reference/server/announcementsservice/) and [Webhook](/Ascent/reference/server/webhook/) |
| Schedule a countdown | [ShutdownService](/Ascent/reference/server/shutdownservice/) |

## Read a type

- **Tower definitions** describe the loaded parts in [TowerInfo](/Ascent/reference/shared/towertypes/#towerinfo). The [Towers schema](/Ascent/reference/config/towers/) describes the fields you edit in Config.
- **Player data** persists between sessions. See [AccountTypes](/Ascent/reference/shared/accounttypes/) for saved runs, checkpoints, and statistics.
- **Shop data** uses [ShopTypes](/Ascent/reference/shared/shoptypes/) for the catalog and purchase results. [CosmeticTypes](/Ascent/reference/shared/cosmetictypes/) defines ownership and equipped items.
- **Configuration** uses [a schema for each module](/Ascent/guide/configuration/#find-the-module). A `?` after a type means the value can be `nil`.

## Saved data

On the server, [AccountData](/Ascent/reference/shared/accountdata/) provides the player's profile and [Scribe](https://scribe.ericplane.dev/) accessors. This example checks for a loaded profile before reading its ticket balance.

```luau
const ReplicatedStorage = game:GetService("ReplicatedStorage")
const AccountData = require(ReplicatedStorage.Shared.Accounts.AccountData)

const function ticketBalance(player: Player): number?
	const data = AccountData.waitForDataAsync(player)
	if data == nil then
		return nil
	end
	return data.tickets.Get()
end
```

For custom counters and flags, use [CustomData](/Ascent/reference/server/customdata/). For a one-time purchase, check ownership inside the grant transaction before charging the player.

### Client reads

Put the following in a LocalScript under `StarterPlayer > StarterPlayerScripts`. `Observe` supplies the current balance when data arrives and runs again when the balance changes.

```luau
const ReplicatedStorage = game:GetService("ReplicatedStorage")
const AccountData = require(ReplicatedStorage.Shared.Accounts.AccountData)

const disconnect = AccountData.Client.tickets.Observe(function(amount)
	print("Ticket balance", amount)
end)

script.Destroying:Connect(disconnect)
```

For a configured pass, `AccountData.Client.GetPrice("VIP")` and `AccountData.Client.GetProductInfo("VIP")` read the client cache. They can return `nil` before the price loads. Use `AccountData.Client.ObserveProductInfo("VIP", callback)` to receive updates and call the returned function when you stop listening.

## Towers

Wait for [Events.waitForStartAsync](/Ascent/reference/server/events/#waitforstartasync) before reading the registry. Check that the player has unlocked the destination Area before calling [loadForPlayerAsync](/Ascent/reference/server/towerregistry/#loadforplayerasync). The registry loads towers by acronym.

For a fresh attempt, omit the optional [LoadRequest](/Ascent/reference/server/towerregistry/#loadrequest). To reset only the client objects, use [resetClientObjectsAsync](/Ascent/reference/server/towerregistry/#resetclientobjectsasync). It preserves the character, timer, and current checkpoint.

## A player's current run

[PlayerLifecycle.getSession](/Ascent/reference/server/playerlifecycle/#getsession) returns the live [PlayerInfo](/Ascent/reference/shared/towertypes/#playerinfo) or `nil`. Read its fields without changing them. Reward logic belongs on the server.

## Shutdowns

Pass a deadline in Unix seconds, such as `os.time() + 60`, to [ShutdownService.announce](/Ascent/reference/server/shutdownservice/#announce). Keep that timestamp to cancel the same countdown. Your script still needs to close the server.

## Packages

| Package | What the kit uses it for |
| :-- | :-- |
| [Scribe](https://scribe.ericplane.dev/) | Saving, game pass ownership and prices |
| [Trove](https://sleitnick.github.io/RbxUtil/api/Trove) | Cleaning up connections and instances |
| [Signal](https://sleitnick.github.io/RbxUtil/api/Signal) | The kit's events |
| [TopbarPlus](https://1foreverhd.github.io/TopbarPlus/) | Buttons in the top bar |
| [Cmdr](https://eryn.io/Cmdr/docs/intro/) | The admin console |
| [Purse](https://github.com/ryanlua/purse) | The backpack |

## Networking

In a source checkout, change `game.blink` and run `npm run generate:network`. Run `npm test` to rebuild both places and verify the generated modules.

In a Studio-only copy, the schema is in `ServerScriptService > Server > Network > NetworkSchema`. Use the [Blink](https://github.com/1Axen/blink) plugin for the following steps.

1. Paste in the contents of `NetworkSchema`.
2. Add your message, and press **Generate**.
3. Put the results at `ReplicatedStorage > Shared > Network > BlinkClient` and
   `ServerScriptService > Server > Network > BlinkServer`.

:::caution[Always replace both]
Generate both modules from the same schema. A mismatch can cause the client and server to decode the same message differently.
:::
