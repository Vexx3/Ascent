---
title: "Hook into the kit"
description: "Add your own features with events, saved values, and commands."
---

Use hooks to run your own code after a tower clear, add saved values, or
register a command. Put the scripts beside Ascent's packages so they stay
in place during [updates](/Ascent/guide/updating/).

| You want to | Use |
| :-- | :-- |
| Do something when a player wins, loads a tower or buys something | [Server events](#server-events) |
| Respond to a run event on the client | [Client events](#client-events) |
| Save values of your own for each player | [CustomData](#saving-values-of-your-own) |
| Add admin commands | [CustomCommands](#admin-commands-of-your-own) |

## Server events

Create a Script in `ServerScriptService` next to `Server`. Require
`Server.Events` and connect to the event you need. This example listens for
tower wins.

```luau
const ServerScriptService = game:GetService("ServerScriptService")
const Events = require(ServerScriptService.Server.Events)

Events.towerWon:Connect(function(player, win)
	if win.firstWin and not win.boosted then
		print(`{player.Name} beat {win.tower} for the first time in {win.time} seconds`)
	end
end)
```

By the time `towerWon` fires, Ascent has already recorded the win. A slow or
failed listener doesn't block the kit.

See [the server signals](/Ascent/reference/server/events/#signals) for the callback arguments. Three events cover different points in an attempt.

- `towerWon` fires for each tower, including individual towers in a rush. [TowerWin](/Ascent/reference/server/events/#towerwin) includes the ending ID, elapsed time, mode, and modifiers.
- `rushWon` fires once after the final tower. Use [RushWin](/Ascent/reference/server/events/#rushwin) for the total time.
- `runEnded` covers attempts that ended without a win. [RunEnd](/Ascent/reference/server/events/#runend) includes the last checkpoint and the [reason the run ended](/Ascent/reference/shared/configtypes/#runendreason). Ascent uses this event for [far messages](/Ascent/guide/announcements-webhooks/#far-messages).

:::tip[Waiting for the kit to start]
Connect listeners when your script starts. Before reading the tower registry
or calling other kit functions, wait with `Events.waitForStartAsync()`. Read a
player's save after `playerDataReady`.
:::

Runs that used a Studio test tool from `ServerStorage > StarterPackStudio` aren't
wins and don't fire anything. Neither do wins with a modifier that doesn't count.

## Client events

For client-side effects, listen to `Client > Events` from a LocalScript in
`StarterPlayer > StarterPlayerScripts`.

```luau
const Client = script.Parent:WaitForChild("Client")
const Events = require(Client:WaitForChild("Events"))

Events.towerWon:Connect(function()
	print("Tower complete")
end)
```

[Client signals](/Ascent/reference/client/events/#signals) describe the local player's run. In particular, the client’s `towerWon` callback takes no arguments. For [custom modifiers](/Ascent/guide/modifiers/#a-modifier-of-your-own), undo each effect on `modifierEnded` so it doesn't persist into the next attempt.

:::caution[Rewards belong on the server]
Exploiters can fire client events whenever they like. Give rewards, save values and
award badges from the server's `Events`, never the client's.
:::

## Saving values of your own

Use `ServerScriptService > Server > CustomData` to save your own numbers,
strings, and booleans under names you choose.

```luau
const ServerScriptService = game:GetService("ServerScriptService")
const CustomData = require(ServerScriptService.Server.CustomData)
const Events = require(ServerScriptService.Server.Events)

Events.towerWon:Connect(function(player, win)
	const wins = CustomData.increment(player, "TotalWins", 1)
	if wins == 10 then
		-- give a badge of your own
	end
end)
```

[CustomData](/Ascent/reference/server/customdata/) supports numbers, strings, and booleans. Setting a key to `nil` removes it. Every function returns `nil` or `false` while the player's data is still loading, so
start reading from `Events.playerDataReady`. Each player can have up to 200 names of
each type. A name can be up to 64 characters, and a string up to 1000.

Use a LocalScript to observe the saved balance. Make changes on the server.

```luau
const ReplicatedStorage = game:GetService("ReplicatedStorage")
const AccountData = require(ReplicatedStorage.Shared.Accounts.AccountData)

AccountData.Client.custom.numbers.Observe(function(numbers)
	print("Total wins", numbers.TotalWins or 0)
end)
```

:::danger[Names are saved with every player]
Like a tower acronym, a name you save under is written into player data. Once your
game is out, keep it. Renaming it starts everyone from nothing.
:::

## Admin commands of your own

Make a Folder named `CustomCommands` in `ServerScriptService`. Each command in it is
two ModuleScripts: one that describes the command, and one with `Server` at the end
of its name that runs it.

```luau
-- CustomCommands > Hello
return {
	Name = "hello",
	Aliases = {},
	Description = "Says hello back.",
	Group = "My Game",
	Args = {},
}
```

```luau
-- CustomCommands > HelloServer
return function(context)
	return `Hello, {context.Executor.Name}!`
end
```

Your commands use the same roles as the kit's. Add their `Group` to `permissions` in
`Config > Admin`, with the lowest role that may use them, such as
`["My Game"] = "Moderator"`. Until you do, only the top role can use them.

To add an argument type of your own, put it in a Folder named `Types` inside
`CustomCommands`. The [Cmdr documentation](https://eryn.io/Cmdr/guide/Commands.html)
explains everything a command can have.

:::caution[Don't put "Server" in a command's file name]
Cmdr treats any ModuleScript with `Server` anywhere in its name as the half that
runs a command. A command file called `ServerTime` is mistaken for one and never
loads. Name the file something else and set `Name = "server-time"` inside it.
:::
