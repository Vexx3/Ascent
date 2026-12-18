---
title: "Chat"
description: "Change chat tags and tower win messages."
---

In `ReplicatedStorage > Config > Chat`, define each tag in `tags.styles`, then assign its ID to a user, group rank, or pass. A chat tag doesn't grant [staff permissions](/Ascent/guide/commands/#roles-and-permissions).

## Chat tags

Chat puts the tag before the player's name. With [Elo](/Ascent/guide/elo/)
enabled, ranked players also show their rank, as in `#3 [VIP] PlayerName` or
`#1 PlayerName`.

### 1. Make the tag

Add it to `tags.styles`. The key is the tag's ID, and `text` is what players see:

```luau
styles = {
	Owner = { text = "[Owner]", color = Color3.fromRGB(255, 215, 0) },
	VIP = { text = "[VIP]", color = Color3.fromRGB(255, 255, 0) },
},
```

For a gradient, use `colors` instead of `color`:

```luau
Legend = {
	text = "[Legend]",
	colors = { Color3.fromRGB(255, 0, 128), Color3.fromRGB(255, 200, 0) },
},
```

The gradient spreads evenly across the tag's letters. Use plain text for
gradient tags. The player's name keeps its usual colour.

Tags show in the chat window, not in chat bubbles.

:::caution[Platform-integrated chat]
Ascent's custom tags and ranks use chat prefixes. They stop appearing when
`TextChatService.PlatformIntegratedChat` is enabled. See [Roblox's rollout announcement](https://devforum.roblox.com/t/important-textchatservice-updates-how-to-test-and-what%E2%80%99s-next/4948433)
:::

### 2. Give it to players

A player gets the **first** of these that applies to them:

1. **By user ID**, in `tags.byUser`:

   ```luau
   byUser = { [123456789] = "Owner" },
   ```

2. **By game pass**: the VIP pass's `chatTag` in `Config > GamePasses`. The tag
   appears as soon as the pass is bought.
3. **By group rank**, in `tags.byGroup`:

   ```luau
   byGroup = {
   	{ groupId = 123456, roles = { [255] = "Owner", [200] = "Moderator" } },
   },
   ```

If you give out a tag that isn't in `tags.styles`, the Output says so.

## Win messages

Edit the `messages` group in `Config > Chat` to change a win announcement.

| Setting | What it does |
| :-- | :-- |
| `winMessage` | The message for a Normal win. |
| `allJumpsWinMessage` | The message for an All Jumps win. |
| `boostsUsedMessage` | An extra line listing the boosts used. `""` turns it off. |
| `modifiersMessage` | An extra line listing the run's [modifiers](/Ascent/guide/modifiers/). `""` turns it off. |
| `channel` | The chat channel the messages go in. Defaults to `RBXSystem`. |
| `fontFace`, `fontSize` | The messages' font. |
| `fancyFontFace`, `fancyFontSize` | The font used for difficulties with `fancyFont = true`. |

You can use these in the messages, and the game fills them in: `{PlayerName}`,
`{EndingName}` and `{Time}`, plus `{BoostList}` in `boostsUsedMessage` and
`{ModifierList}` in `modifiersMessage`.

Each message starts with `[SERVER]:`, or `[GLOBAL]:` when the win is announced to
every server. You can change those in the `wins` group of `Config > Messages`.
Which difficulties are announced to every server is set in `Config > Towers`. See
[Announcements & Webhooks](/Ascent/guide/announcements-webhooks/).

[Far messages](/Ascent/guide/announcements-webhooks/#far-messages) use the same channel and
`[SERVER]:` tag, so changing those changes them too. They always use `fontFace` and
`fontSize`, never the fancy font.
