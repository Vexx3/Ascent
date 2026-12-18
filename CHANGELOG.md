# Changelog

See [Update Ascent](https://kiels.dev/Ascent/guide/updating/) for the changes to make in each place.

## [Unreleased]

## [3.0.0] - 2026-12-19

### Added

- Optional `cacheClientObjects` lets players restart a tower without downloading its client objects again. It defaults to `false`.
- BloxstrapRPC can share the current Area, tower, difficulty, mode, and rush progress on Discord.

### Changed

- **Breaking:** Update the server and client packages together. Both places need matching Blink modules for tower loads, timers, cosmetics, and shop requests.
- Ascent is available under the MIT License.
- Ascent uses Scribe 2.9.0. Trials grant temporary pass access. Permanent VIP rewards are granted once, after purchase.
- Entering Practice preserves the character, position, and elapsed time. Entering All Jumps or returning to Normal restarts the run.
- Friend lookups use Roblox's in-experience and in-server friends APIs.

### Removed

- Ascent Setup no longer records Studio account information in place attributes.

### Fixed

- Recoverable damage in Practice and All Jumps keeps the timer and checkpoints even with Restart on Death enabled.
- Discord webhook posts queue in order and follow Discord's retry and rate-limit headers during bursts.
- Placing checkpoints in towers with many pushboxes sharing a folder takes less work.
- Large towers spend less time preparing client objects on entry and restart.
- Restarting a Normal tower or rush respawns the character and stops unfinished teleporter movement.
- Gift requests wait for pending username lookups. Retrying a gift preserves the recipient on a purchase prompt that closes late.
- A delayed saved-run rename cannot rename or lock a different run saved into the same slot.
- When a tower changes, resuming at an older checkpoint no longer applies button and object states from a discarded checkpoint.
- Auto Save checks the selected slot again before writing. It uses newly available slots first and retries after a failed save.
- The server and client retain the same 500 most recent checkpoints. Dead characters can no longer leave unsaved markers.
- Switching towers discards old saved-run restores. Removing a checkpoint cancels a pending teleport to its marker.
- Personal server code rotation and sharing changes now wait for pending refreshes; a refresh cannot restore a revoked or expired code.
- Failed code rotation cannot recreate an expired code. Cleanup from a previous personal server preserves the owner's newer destination.
- Personal server owners who disconnect while their arrival is loading can still rejoin during the grace period.
- Overlapping last-personal-server lookups share one MemoryStore read instead of bypassing the cache.
- Erasing fastest times cancels queued writes, waits for active writes, and discards stale cached reads.
- Fastest-time boards update when a write succeeds, even when a player opens the board while the write is pending.
- A revoked ticket-shop item can be bought again without an old purchase claim skipping its price and ownership grant.
- Practice checkpoints and saved keybindings work when All Jumps is disabled.
- Failed cosmetics refreshes preserve the last successful catalog.
- The tower plugin edits the returned configuration, handles reserved words and escaped characters in acronyms, and frees the old acronym after a rename.
- A game pass's chat tag could be missing for a player whose pass loaded while their group rank was still being looked up.
- Studio undo history survives a failed plugin action.

## [2.0.0] - 2026-11-09

### Added

- [Modifiers](https://kiels.dev/Ascent/guide/modifiers/) change ticket and Elo rewards for towers and rushes.
- [Saved runs](https://kiels.dev/Ascent/guide/saved-runs/) let players resume an All Jumps run in a later session.
- [Far messages](https://kiels.dev/Ascent/guide/announcements-webhooks/#far-messages) announce a player's progress when a difficult Normal run ends.
- Personal servers can be free or load only the towers the owner selects.
- [Goal badges](https://kiels.dev/Ascent/guide/badges/#goal-badges) can reward completions, difficulty milestones, Elo, and session time.
- Ascent announces new personal bests.
- Tower warnings, such as for flashing lights, from `warning` in `Config > Towers`.
- Checkpoints also put back boosts, keys, morphers and pushboxes, each with a setting to switch it off.
- Hooks: `Events.runEnded`, `AccountData.read(player)`, and `personalBest` and `modifiers` on `towerWon` and `rushWon`.
- The Output and the plugin name a checkpoint more than 50 studs outside its tower.
- The Output says which version of Ascent each server runs.
- [Feature switches](https://kiels.dev/Ascent/guide/configuration/#turning-features-on-and-off) let owners disable optional systems.
- Ascent Setup can print a diagnostic report for support.
- A tower can have any number of signs, and a sign can be anything with a colour, such as a model, a Highlight, a light, a text label or particles, with its own colours if you like.
- Ascent Setup can create and rename towers and add portals.
- Ascent Setup can move the installed code packages to their expected locations.

### Changed

- **Breaking:** The Config folder moved to `ReplicatedStorage > Config`. Move it before replacing `Shared`.
- **Breaking:** Ascent now requires the `Modifiers` and `Credits` modules in `Config`.
- **Breaking:** the Practice tools are named `Noclip`, `Heal` and `Godmode`.
- **Breaking:** Ascent now distributes the game code as Roblox packages. Follow the [upgrade steps](https://kiels.dev/Ascent/guide/updating/).
- `fake-win` takes a tower from Config instead of a typed ending name and a difficulty.
- The plugin is installed from the [Creator Store](https://create.roblox.com/store/asset/133971753175712/Ascent-Setup) and updates there, and the Check window says whether the place or the plugin is behind.
- New projects start with Elo and featured shop items disabled.
- The timer starts after the tower loads. Recheck any minimum time close to the fastest legitimate clear.
- Personal servers use Roblox's new reserved server IDs. Share codes made before updating stop working.
- A tower rush has no Practice mode.
- Scribe 2.6.1, TopbarPlus 3.5.0 and Purse 1.2.0.

### Removed

- Players can no longer attach notes to gifts.
- The `notify` command was removed.

### Fixed

- A death in All Jumps or Practice puts you back exactly at your checkpoint, in the pose it was placed in.
- Going to a checkpoint or restarting lets go of seats, swings and ropes first.
- Reset Objects keeps the tower checkpoints already reached, so a win is no longer refused afterwards.
- Spectating plays the watched player's song, with this release's `MusicSystemManager`.
- Rapid changes to a saved setting now keep the last value.

### Security

- The server checks the player's distance from a winpad, portal, or marker before accepting a touch.
- Switching out of Practice or All Jumps while placing checkpoints can no longer grant a Normal win.
- Saved run names go through Roblox's text filter.
- The server refuses Reset Objects in Normal mode.

## [1.2.0] - 2026-09-28

### Added

- Event towers, closed Areas, and rushes can be excluded from the main completion count.

### Changed

- The hub's `Shared` is the same as a tower place's.
- Failures during play are structured logs that Creator Analytics can group.

## [1.1.1] - 2026-09-27

### Fixed

- The hub counted All Jumps wins as beaten.

## [1.1.0] - 2026-09-27

### Added

- `firstRating` in `Config > Towers`, for charts that start below Easy.
- `falloff` in `Config > Elo.points`, so a player's hardest towers count most.

### Changed

- Elo prices a tower from the bottom of the chart.

### Fixed

- Heal parts in v6 towers heal.

## [1.0.0] - 2026-09-27

The first stable release. The names in [Hooking Into the Kit](https://kiels.dev/Ascent/guide/hooks) stay as they are within 1.x.

### Added

- Staff roles for the admin console, with a lowest role per command group.
- Commands: `gamepass-grant`, `gamepass-revoke`, `tower-grant`, `tower-revoke`, `shop-item-revoke`, `mute`, `unmute`, `freeze`, `unfreeze` and `staff`.
- Hooks for your own Scripts: `Events`, `CustomData` and the `CustomCommands` folder.
- Players can join friends and personal servers from the Hub.
- Config is checked when the server starts, and `configVersion` says when it needs editing.

### Changed

- **Breaking:** functions that yield end in `Async`, such as `TowerRegistry.loadForPlayerAsync`.
- **Breaking:** `Config > Chat.tags.byGamePass` is gone.
- **Breaking:** webhooks ship switched off. Set `webhooks.enabled = true` once the secrets exist.
- **Breaking:** Scribe 2.5.0. Publish every place together, then shut down old servers.
- Reset on Death is Restart on Death, and covers every death.
- A checkpoint puts the tower's buttons and lighting back.

### Fixed

- A win announced across servers could be lost if the player left in that moment.
- A personal server's closing countdown could not be called off.
- A slow moment of Roblox's group service took group cosmetics off players.
- Rejoin in a personal server opened a public one.
- The shop could charge more than it showed.
- Removing an All Jumps checkpoint threw away the rest on a death.
- A saved name spelled like one of Scribe's methods, or a `%` in a message, broke it.
- All Jumps' default keys clashed with Quick Restart and Corner Flip.
- A tower acronym with a symbol in it broke Config.
- A typo in a Tower Setup number box deleted the value.

### Security

- The server checks Area requirements again when a player arrives.
- The shipped Config names nobody: no user IDs, game passes or products of the kit's author.
- Every client message is bounded and rate-limited, and always has a listener.
- A tower's client objects go only to the player they are for, rather than to the whole server.
- A gift note is shown as text, so it cannot draw rich text on the recipient's screen.
- Runs that used a Studio test tool earn nothing.
- Webhook posts ping nobody, whatever a player's name spells.

## 1.0.0-rc.3 - 2026-09-21

### Added

- Players can gift a game pass, with an optional note.
- An FPS cap players can set and step through with keys.
- An Area can be locked behind Elo.
- Global leaderboards for towers, All Jumps and Elo.

### Changed

- **Breaking:** one Elo replaces `normalElo` and `allJumpsElo`.
- `elo-board` is now `leaderboard`.
- Scribe 2.4.0.

### Fixed

- An old-kit profile's completions import as the right towers.
- One misnumbered checkpoint folder no longer stops the server.
- Honest players were kicked for crossing two checkpoints quickly.
- Dying restarted the tower in All Jumps and Practice.

## 1.0.0-rc.2 - 2026-09-15

### Added

- `Config > CustomSettings`, for settings of your own.
- An Area can be locked behind a badge.
- The Blink schema ships in the place.

### Changed

- **Breaking:** `subDifficulties` entries say `upTo` rather than `threshold`.

### Fixed

- A difficulty's decimal named the band below the one it is in.
- One anti-cheat kick posted a webhook report per limb.
- A failed badge award or webhook post was simply lost.
- A slow badge award could hold up saving the run.

## 1.0.0-rc.1 - 2026-09-04

### Added

- The first release: tower loading, winpads, rushes, Practice and All Jumps, Elo, tickets and a shop, cosmetics, game passes, chat tags, announcements, personal servers, an admin console and a Studio plugin.
- Saves from fanofpixels' Multi-Tower Kit carry over. See [Moving An Old Kit Across](https://kiels.dev/Ascent/guide/migrating).

[Unreleased]: https://github.com/Vexx3/Ascent/releases
[3.0.0]: https://github.com/Vexx3/Ascent/releases/tag/v3.0.0
[2.0.0]: https://github.com/Vexx3/Ascent/releases/tag/v2.0.0
[1.2.0]: https://github.com/Vexx3/Ascent/releases/tag/v1.2.0
[1.1.1]: https://github.com/Vexx3/Ascent/releases/tag/v1.1.1
[1.1.0]: https://github.com/Vexx3/Ascent/releases/tag/v1.1.0
[1.0.0]: https://github.com/Vexx3/Ascent/releases/tag/v1.0.0
