---
title: "Announcements and webhooks"
description: "Send win announcements, far messages, and anti-cheat reports."
---

Use `Config > Towers` to choose which wins reach every server. Use `Config > Chat` for message templates and optional Discord delivery.

## Win announcements

Edit the chat wording in [Win messages](/Ascent/guide/chat/#win-messages).

To announce a difficulty's wins to **every** server, turn on `announceGlobally`
(Normal wins) or `announceAllJumpsGlobally` (All Jumps wins) on that difficulty in
`Config > Towers`.

## Discord webhooks

1. In Studio, turn on **Experience Settings > Security > Allow HTTP Requests**.
2. In Discord, make a webhook for each channel you want to post in, and copy its
   URL.
3. In the Creator Dashboard, open your experience's **Secrets** page and add a
   secret for each one. Set its domain to `discord.com` and use the direct
   Discord webhook URL as its value. Add `?wait=true` to have Discord confirm
   delivery. Use `&wait=true` if the URL already has query parameters.

   | Secret | Posts |
   | :-- | :-- |
   | `NORMAL_WEBHOOK` | Normal wins. |
   | `SC_WEBHOOK` | Normal wins at Soul Crushing and above. |
   | `ALL_JUMPS_WEBHOOK` | All Jumps wins. |
   | `ANTICHEAT_WEBHOOK` | Players kicked for failing a win check, if `antiCheat` is on. |

4. Set `webhooks.enabled = true` in `Config > Chat`. Keep the URL in the secret store. Never paste it into a Config script.
5. Publish the updated place. In a new server, complete a Normal run and verify that the matching Discord channel receives one announcement.

Which secret a Normal win uses depends on its
[difficulty category](/Ascent/guide/difficulties/#difficulty-categories), so you can send a
category to a secret of your own.

The posts are written in `webhooks` in `Config > Chat`:

| Setting | What it is |
| :-- | :-- |
| `normalMessage` | The post for a Normal win. |
| `allJumpsMessage` | The post for an All Jumps win. |
| `rushMessage`, `allJumpsRushMessage` | The post for a tower rush win. |
| `boostsUsedMessage` | An extra line listing the boosts used. |
| `modifiersMessage` | An extra line listing the run's [modifiers](/Ascent/guide/modifiers/). |
| `antiCheat` | Whether to post anti-cheat kicks. Off by default. |

You can use `{PlayerName}`, `{EndingName}`, `{DifficultyEmoji}`, `{Time}`,
`{BoostList}` and `{ModifierList}` in posts, and `{TowerCount}` in rush posts.

### Delivery problems

Each Roblox server queues Discord posts and follows the wait time Discord returns
when it rate-limits a request. If all 64 waiting slots fill, new posts are skipped.

If Output shows HTTP 401 or 404, check that your secret holds the current Discord
URL. For HTTP 403, check the webhook's channel permissions and the secret's
allowed domain. The server stops using a secret after one of these responses.
After fixing the secret or permissions, test in a new server.

## Far messages

When a run ends far up a hard tower without a win, that server's chat says so:

> [SERVER]: kiel died VERY far in ToTDS after 12:34.56

Far messages are on as long as `farMessages` is in `Config > Chat`. Set
`chat = false` inside it to turn off the chat line.

To post them to Discord as well:

1. Turn on **Allow HTTP Requests**.
2. Add a secret named `FAR_WEBHOOK`, holding a Discord webhook URL.
3. Set `farMessages.discord = true` in `Config > Chat`.

### Which runs count

Far messages are for runs that end without a win. Set an entry in `actions`
to `""` to hide that kind of ending.

| How the run ended | Word |
| :-- | :-- |
| The player died | `died` |
| The player restarted | `restarted` |
| The player pressed Exit Tower | `exited` |
| The player left the game | `quit` |
| The player switched to Practice | `practiced` |
| The player switched to All Jumps | `all-jumped` |
| The player loaded a [saved run](/Ascent/guide/saved-runs/) | `savedRun`, off by default |

- Practice runs never count.
- All Jumps runs only count with `allJumpsRuns = true`.
- Runs that used a boost count, unless `boostedRuns = false`.
- A run faster than the tower's [minimum time](/Ascent/guide/tower-setup/#minimum-time)
  says nothing, so give every tower a minimum time.
- Players can turn their own far messages off with the **Disable Progress Message**
  setting (`disableProgress`).

### How far is far

A set pairs each word with a checkpoint threshold. For example,
`{ word = "VERY far", at = 0.7 }` applies after 70% of the checkpoints.
Towers need checkpoints to use far messages.

| Set | Levels |
| :-- | :-- |
| `Catastrophic` | far |
| `Horrific+` | far (70%), VERY far (90%) |
| `Citadel` | pretty far, VERY far |
| `Rediculously Long` | far, VERY far, EXTREMELY FAR |
| `Inhumanely Long` | far, VERY far, EXTREMELY FAR, REDICULOUSLY FAR |
| `Impossibly Long` | slightly far, then the four above |

A tower uses the first of these it has:

1. **Its own set:** `farMessages = "Impossibly Long"` on its entry in
   `Config > Towers`, or a `FarMessages` attribute on the tower. `"None"` turns far
   messages off for that tower.
2. **Its tower type's set**, from `byType`.
3. **Its difficulty's set**, from `byDifficulty`. A difficulty's set also covers
   every harder difficulty, up to the next one listed.

```luau
ToEL = { name = "Tower of Extreme Length", difficulty = 12.4, area = "Ring1", farMessages = "Impossibly Long" },
```

### Marking exact spots

To start a level at an exact checkpoint, give that checkpoint (in
`ServerStorage > TowerCheckpoints`) a `FarMessage` string attribute with the
level's word, such as `"VERY far"`. If a tower has any marked checkpoints, it only
uses those.

### The messages

`chatMessage` is the chat line, and `discordMessage` is the Discord post. Both can
use `{Player}`, `{Action}`, `{Far}`, `{Tower}`, `{TowerName}`, `{Difficulty}`,
`{Time}`, `{Progress}` (such as `72%`) and `{Checkpoint}` (such as `7/10`).

- `{DifficultyEmoji}` is a Discord emoji, so only use it in `discordMessage`.
- The chat line supports [rich text](https://create.roblox.com/docs/ui/rich-text),
  so `<b>{Far}</b>` works.
- The `[SERVER]:` tag in front is `wins.serverPrefix` in `Config > Messages`.

To log runs your own way, use the [`runEnded` event](/Ascent/guide/hooks/#server-events).

## Anti-cheat kicks

A player who fails a win check is kicked, and the server sees a random line from
`antiCheatKickMessages` in `Config > Chat`.

If `webhooks.antiCheat` is on, each kick is also posted to `ANTICHEAT_WEBHOOK`,
with the player, the tower, which check failed, the times, the checkpoints reached
and the items they had. "7 of 8 checkpoints" usually means a checkpoint is too small
to walk through, not that the player cheated.
