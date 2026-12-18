---
title: "Add a saved setting"
description: "Define a player preference in CustomSettings and read it from a script."
---

Use `ReplicatedStorage > Config > CustomSettings` to store a preference without changing the player data schema. This example saves a player's music preference for a custom lobby track.

## 1. Add it to Config

Check [CustomSetting](/Ascent/reference/config/customsettings/#customsetting) for the fields each setting accepts. The [CustomSettings module](/Ascent/reference/shared/customsettings/) reads those values from scripts.

Add the following entries inside the existing `CustomSettings` table. Each key identifies a saved value. Keep the key stable after release.

```luau
muteLobby = { kind = "toggle", default = false, category = "Audio" },
zoomSpeed = { kind = "number", default = 1, min = 0.5, max = 4, increment = 0.5 },
shadowQuality = { kind = "choice", default = "High", options = { "Low", "Medium", "High" } },
dashKey = { kind = "key", default = "LeftShift", category = "Controls" },
```

The server validates each value against its entry. A number must be within its limits, a choice must match an option exactly, and a key uses an `Enum.KeyCode` name. A player can save 64 toggles, 64 numbers, and 64 choices and keybinds combined.

## 2. Make it do something

### In a LocalScript

For the `muteLobby` example, add a Sound named `LobbyMusic` to `SoundService`. Put this LocalScript in `StarterPlayer > StarterPlayerScripts` alongside the `Client` package. It restores the original volume when the player unmutes the track.

```luau
const ReplicatedStorage = game:GetService("ReplicatedStorage")
const SoundService = game:GetService("SoundService")

const AccountData = require(ReplicatedStorage.Shared.Accounts.AccountData)
const CustomSettings = require(ReplicatedStorage.Shared.Settings.CustomSettings)

const music = SoundService:WaitForChild("LobbyMusic")
assert(music:IsA("Sound"), "LobbyMusic must be a Sound")
const volume = music.Volume

AccountData.Client.settings.Observe(function(settings)
	music.Volume = if CustomSettings.toggle(settings, "muteLobby") then 0 else volume
end)
```

`Observe` runs when the settings load and whenever they change. Read the other values with `CustomSettings.number(settings, "zoomSpeed")`, `CustomSettings.choice(settings, "shadowQuality")`, or `CustomSettings.key(settings, "dashKey")`.

### In a server Script

```luau
const ReplicatedStorage = game:GetService("ReplicatedStorage")
const AccountData = require(ReplicatedStorage.Shared.Accounts.AccountData)
const CustomSettings = require(ReplicatedStorage.Shared.Settings.CustomSettings)

const Data = AccountData.Server

local function speedFor(player: Player): number
	if Data.GetState(player) ~= "Ready" then
		return 1 -- their data hasn't loaded yet
	end
	return CustomSettings.number(Data.Get(player).settings, "zoomSpeed")
end
```

### Listening for a rebindable key

This example uses `AccountData` and `CustomSettings` from the first LocalScript. It reads the saved key whenever settings change.

```luau
const UserInputService = game:GetService("UserInputService")
local dashKey = Enum.KeyCode.LeftShift

AccountData.Client.settings.Observe(function(settings)
	dashKey = Enum.KeyCode[CustomSettings.key(settings, "dashKey")]
end)

UserInputService.InputBegan:Connect(function(input, gameProcessed)
	if not gameProcessed and input.KeyCode == dashKey then
		print("Dash requested")
	end
end)
```

Choose a key that doesn't conflict with your game's other actions.

## If it does not work

- Check **Ascent Config** in Output. The `default` must have the correct type for its `kind`.
- If the value changes but the effect doesn't, check that your script reads the same spelling and capitalization as the Config entry.
- If the value resets after a Studio test, check [how Studio saves data](/Ascent/guide/player-data/#test-persistent-data).
