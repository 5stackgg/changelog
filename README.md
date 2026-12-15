# 5Stack changelog

What changed in 5Stack each day: new features, improvements and fixes across the web app, game servers and self-hosted panels, grouped by the section of 5Stack they touch. Each entry is written automatically from that day's merged changes (US Eastern time).

## Monday, December 14, 2026

Today brings LAN ELO, voice recordings in replays, tournament screens for Studio, and many fixes to tournaments and match settings.

### Matchmaking
- **Improved:** On Community Edition panels, the Discord bot, Activity and help text offer rooms and 10-Mans instead of a queue that never finds a match. Panels with matchmaking keep everything as before.

### Matches
- **New:** Matches, tournaments and league seasons can set who starts the veto: Random, Higher seed, Higher ELO, Team 1 or Team 2. The setting also appears in the region settings when only the region veto is on.
- **New:** Max Rounds has a Custom option for any number from 1 to 30 in match settings, draft rooms and tournaments.
- **Improved:** Once a series is decided, the match page shows Finished, the final score and the winner straight away. A strip lists what is still on the way, such as rating, stats, replay and highlights. Between maps, the server bar names the next map, your starting side and the time left.
- **Improved:** Ending a match people are still playing (Set Match Winner, Cancel Match, or a deciding Set Map Winner) asks a second time, and that second question no longer appears once the last map is over.
- **Improved:** Picking a match winner on the site while the game is running now ends the game on the server with an end screen. Servers on an older plugin keep playing as before.
- **Improved:** Every organizer of a match, including a tournament's own organizers, can use Force Ready once the map is in warmup.
- **Fixed:** A map cut short by a forfeit or a tie now finishes on dedicated and rented servers too, and goes to the match's winner.
- **Fixed:** The region veto now runs when maps are picked by hand.
- **Fixed:** Resuming a canceled match continues the city bans where they stopped.
- **Fixed:** A draft room's veto is no longer canceled a minute after check-in opens.
- **Fixed:** Match, draft room, bracket, stage and tournament settings keep their saved region and maps. Discard restores everything, late-loading settings no longer show as unsaved changes, re-hosted rooms keep their custom maps, and matches on an older map pool show that pool's maps.
- **Fixed:** The team picker keeps showing the picked team's name after a discard, search or late load.

### Tournaments
- **New:** Organizers can arrange teams on a drawn elimination bracket by dragging, tapping or using the keyboard, until the tournament starts. Captains are told when a move clears a time they had agreed.
- **New:** Round robin stages with two or more groups can split seeds In Order or in a Snake. New stages start on Snake.
- **New:** New Swiss stages play their advancement and elimination matches as best of 3 and the rest as best of 1, when the map pool has at least 3 maps.
- **Improved:** Swiss stages pair, rank and seed teams by Valve's Major rules, and league Swiss groups rank the same way.
- **Improved:** A Swiss or round robin after a group stage now takes the best teams from the previous stage's results instead of their original seeds.
- **Improved:** Captains can propose match times even when the tournament starts more than two weeks away.
- **Fixed:** A Swiss stage can now finish with any number of teams.
- **Fixed:** Any stage type can follow an elimination stage and is filled correctly. Teams with a bye move on, and winners no longer land in a losers bracket.
- **Fixed:** Matches can no longer be scheduled or reopened before their tournament starts. Moving the start now moves round 1 and the no-show deadlines with it, and the schedule dialog shows why a time was refused.
- **Fixed:** The Seed box is hidden once the bracket is drawn.

### Leagues & Events
- **Improved:** Awarding a forfeit win on a league season page now asks first and names both teams.

### Coach
- **New:** Ask Rokkan can read the transcript of your own team's voice. Match reviews never use it.

### Demos & Replays
- **New:** Teams can listen back to their voice from a match and read a transcript. This covers match calls when recording is turned on for the match, in-game voice from the panel's own servers behind an administrator setting that is off by default, and FACEIT demos that carry voice.
- **New:** Only a team's own players, coach and staff can hear a team's voice recordings. Recordings are kept for 30 days, and players can delete their own sooner.
- **New:** Administrators choose which role can download FACEIT demos. A match's own players and coaches can always download them.
- **Fixed:** Voice in the replay now jumps to the right moment in every browser, including Safari.

### Streams & Highlights
- **New:** Studio can show the running tournament on screen: bracket, standings, results and teams, plus a rotation through the screens that have something to show.
- **Improved:** Highlight clips are made faster, since the player card now takes about 2 seconds instead of 27. Emoji in names on clips are now shown in white.
- **Improved:** Studio and the GPU node panel show the current boot step of a stream and offer Skip shaders while shaders compile.
- **Improved:** Studios that are off air can be deleted, and End show now also deletes the studio. Studios whose show ended more than a day ago, and whose match or tournament is over, are cleared.
- **Improved:** The lines behind Studio's full-screen scenes no longer move, which makes the text easier to read.
- **Fixed:** HUD numbers roll straight to the new digit. Teams without a tag no longer all show as TEA.
- **Fixed:** Automatic replays no longer occasionally skip a round.

### Stats & Leaderboards
- **New:** LAN matches have their own LAN ELO, shown beside matchmaking ELO on profiles, rosters, hover cards and season awards. The leaderboard has an Online / LAN switch that flips every board.
- **Improved:** New seasons start matchmaking ELO at the bottom of the tier a player finished in. Administrators can choose a full reset instead.
- **Fixed:** Profiles show LAN ELO only for players who play on LAN.
- **Fixed:** The last season's peak label on the profile chart sits above its dot.

### Players & Teams
- **New:** Sessions group the teammates you played with, even for a single match, under your team's name, with each teammate's record and rating.
- **Fixed:** Sessions only list people from matches that were played to an end.
- **Fixed:** Names with styled letters, emoji or flags no longer show a broken character in initials, team tags, shortened names, Discord server tiles, HUDs and clips.
- **Fixed:** Picking an opponent in the team page's veto simulator now loads their veto history.

### Notifications
- **Fixed:** Links sent by the Steam bot, including Rokkan's review and scouting messages, no longer show a banner card under the message.

### Game servers
- **Improved:** New game server nodes start in the LAN region. If your players connect over the internet, move the node to an online region so its matches count for matchmaking ELO.
- **Improved:** Game server nodes upload the voice files that servers leave beside their demos.
- **Improved:** Administrators can see which servers can record voice.

### Self-hosting
- **New:** A Proxmox LXC guide covers preparing a container for a game server node or GPU node. The join command now prints the matching Proxmox lines.
- **Improved:** Deploying the Backblaze, Playcast or stream worker on Cloudflare needs only one sign-in link and asks no further questions. A panel already set up on Cloudflare uses its own key without signing in.
- **Improved:** Downloads of uploaded demos through the Backblaze proxy now need a signed link. Update the panel, then redeploy the worker to version 3 when the panel asks.
- **Improved:** New installs stop on ARM servers, which 5Stack does not support, and the guides now ask for an amd64 server.

### General
- **Improved:** Upcoming match times show the exact day and time everywhere, with the time zone named. Date pickers follow your language and the first day of your week.
- **Improved:** A new release no longer reloads open pages, drops requests or leaves a page broken after a refresh. Open tabs get a "New version" notice within seconds.
- **Improved:** The welcome page's Live now row fills with recent matches, and its veto demo plays to the last map and loops faster.
- **Improved:** The self-hosting page has moved to a new Community Edition address, and old links redirect to it.
- **Fixed:** Share images draw Thai, Cyrillic, Greek, Georgian, Chinese, Japanese and Korean names, and link previews refresh when the picture changes.

## Friday, December 11, 2026

The broadcast Studio can now follow a tournament on its own, gets CS2 watch channels and a new scoreboard, and staff can now moderate others with the same role.

### Matches
- **Fixed:** Opening a match that had a region veto no longer plays the "pick made" sound, even on finished matches.

### Coach
- **New:** Admin › Overview has a Rokkan Quality section that shows whether each new Rokkan version scored better or worse than the one before. Click a card to see each version's scores and how they changed.

### Streams & Highlights
- **New:** Studios can auto-follow a tournament. They show the best match no other studio is showing, with matches in play or about to start first, then the next scheduled one. The desk shows what's up next and explains why if auto-follow stops, and each studio in the studio manager has its own auto-follow switch.
- **New:** Each Studio gets a lettered Playcast channel that players can watch in CS2 by copying its command. The tournament page lists the channels on its matches, and the match page's TV bar shows the match's channel, which organizers can assign or remove.
- **New:** The Studio's Scoreboard and Casters scenes now look like the in-game HUD, with team tables, round history and the series' maps. The scoreboard can sit in the centre or along the bottom, with one of the Studio's cameras showing behind it.
- **Improved:** The Studio scoreboard counts rounds and halves correctly for Wingman and overtime. Its ADR now matches the match stats.
- **Improved:** The stream HUD shows the tournament's logo next to its name and stage.
- **Improved:** Ending or switching a live stream is quicker.

### Moderation
- **Improved:** Staff can now moderate players at or below their own role, but never themselves, so admins can act on other admins. Reports about players with your own role now appear in your moderation queue, except reports about you, and the moderation guides explain the new rule.

## Thursday, December 10, 2026

Today brings saved instant replay clips for stream studios, play nights on player profiles, and pages that load in one piece across the site.

### Matches
- **Improved:** A finished match's page now shows its score, MVP, team flags and scoreboard stats together, so the page no longer freezes or jumps when you scroll right after opening it. Finished matches also load faster because they skip map veto history they never show.
- **Improved:** The draft room form now gives Region settings its own step after Game Settings, as match creation does, instead of hiding it in Advanced Settings.
- **Fixed:** The Discord match overview now shows Join Match and the connect string once the match's server is up.

### Tournaments
- **Improved:** Stage results and bracket times update faster when a tournament match finishes or a stage changes.
- **Fixed:** In the award drawer, pressing Save with no name now opens the Award tab and highlights the name field. Before, the button did nothing.

### Streams & Highlights
- **New:** The replay camera saves each round's top 3 plays as clips that can air straight away. Replay tiles show whether a play is Ready, Saving or still in progress, along with the clip's length and the killer's picture. Ready plays preview from the saved clip and can be lined up in an Up next row to air in order.
- **New:** Saved plays join the Break reel, and the replay lower third shows the killer's picture and the clip's length.
- **New:** Diagonal and Shutters transitions are available. Every wipe now holds the old picture until it covers the frame. The default wipe is now 1 second, and studios using a cut or a 600 ms wipe move to a 1-second wipe.
- **Improved:** A ready replay loops in Preview until you press Take. Take then airs it from the play's first frame.
- **Improved:** Replays of recent plays now start almost instantly instead of taking about 8 seconds to load. Replays queued while the camera is idle also wait less often.

### Players & Teams
- **New:** Play nights group your matches by session on your profile's Matches tab, the Recent Matches card and the hub. Each night shows its record, your stats compared with your usual, highlights, and the people you played with and against. Nights where a team mostly played itself are shown as in-house. The Matches tab now lists only matches inside nights, so canceled and practice matches no longer appear there.

### Game servers
- **Improved:** The game server node connector has been rebuilt to use less memory and CPU, leaving more room for game servers.
- **Fixed:** Commands that time out on a node are now stopped completely, so stuck processes no longer pile up.

### General
- **Improved:** Many pages now appear in one piece instead of shifting as late sections load, including match pages, player pages, the leaderboard, scrims, team pages, news, the Play page and the draft room. Page entrance animations are also quicker.
- **Fixed:** The loading placeholder now fades out beneath the incoming page instead of briefly covering it with a grey veil.
- **Fixed:** Several translations are corrected:

## Wednesday, December 9, 2026

Draft rooms gain ping limits and a check-in that reopens the room, and today also brings a batch of map veto fixes and working instant replays on streams.

### Matchmaking
- **New:** Draft rooms can set a max ping, and players above it can't join unless the host invites them. Region pickers show your ping to each region, and the rooms list shows your ping for each room, with Regions and Max ping filters and a Best ping sort.
- **New:** When someone misses a draft match's one-minute check-in, the match cancels and the room reopens with everyone still in it. Before starting again, the host chooses whether to keep or drop the players who missed check-in.
- **Fixed:** New players now start with a 100 ms ping limit instead of the panel's maximum, so far-away regions no longer count as their matchmaking regions. Players with no working region that close keep the panel's maximum.

### Matches
- **Improved:** On phones, the match's connect card and header now show "Join from your PC" instead of Join Server and the connect command, and the Discord Activity does the same.
- **Fixed:** The map veto now waits for the region veto to finish, including map bans made in Discord, so matches no longer go live without a region. Discord now shows "Banning regions" or "Banning cities" only when the site does.
- **Fixed:** Resuming a match that was canceled during its map veto now keeps its region, whether the teams picked it or an organizer set it, so the veto no longer gets stuck.
- **Fixed:** While the teams are banning cities, organizers can no longer change the match's region, and Select server is hidden.
- **Fixed:** During a region or city veto, Fix a Problem's "Act for" and "Give more time" now name the team that is on the clock.
- **Fixed:** The city veto no longer resets the header city or the match status when you sign in. It also stops waiting after 10 seconds if it gets no answer.

### Streams & Highlights
- **Fixed:** Instant replays on live streams play again. Replay demos now open and record correctly in CS2, and a replay that CS2 can't load fails right away instead of leaving the desk on "Getting it ready".

### Self-hosting
- **Improved:** The NVIDIA driver guide now works on Ubuntu 26.04 as well as 22.04 and 24.04. It also adds a check to run before rebooting that the driver will load on the next kernel.
- **Fixed:** CS2 crashes on GPU nodes no longer fill the node's disk with crash dumps, which could stop the replay camera from running.

## Tuesday, December 8, 2026

Today brings a reworked Studio producer desk, city choice for rented servers, a new game server port range, and many fixes across matches and streams.

### Matchmaking
- **Improved:** Scrim Finder teams now have to pick at least one region, and a team without one is not shown, matched or alerted. The scrim alert option now explains who gets notified and how often it repeats.
- **Improved:** Pings to rented server cities now wait for the connection and are reused for up to 50 minutes, so far-away cities no longer show as unreachable and page loads ping less often.
- **Improved:** Looking-for-team posts in Discord that no longer apply are now deleted instead of left as closed posts.
- **Fixed:** The Play page now says when matchmaking is closed.

### Matches
- **New:** Create match has its own Region step. Preferred regions use a new picker that stays open while you choose and opens as a bottom sheet on phones.
- **New:** In regions that rent DatHost servers, a match either picks the city with the most even ping for both teams or lets the teams ban cities in a city veto. Admins choose Auto pick or Veto per region and set the city order, and the match header shows the city.
- **New:** Map pools are managed inline in one table. Locking a mode's pool turns off its automatic update.
- **Improved:** Players get 3 minutes to join the first map on a rented server, counted from when the server first comes up, so boot time no longer uses up the window.
- **Improved:** Region vetoes now accept bans only on the match's own regions while the veto is open. They also no longer stall when a region loses its servers mid-veto.
- **Fixed:** A rented server that is still starting now shows as Booting on the match page instead of offline.
- **Fixed:** Unused utility shows a dash, and old veto map names stay correct after map pool changes.
- **Fixed:** Staff can restore a round with a player missing, and Call for Support is hidden once the match is over.
- **Fixed:** A map change is no longer sent twice while the map loads, and damage totals are now exact.

### Tournaments
- **Improved:** The entry panel now says why you can't register. Tournament reward items open a preview, and checking in shows a confirmation.

### Leagues & Events
- **Fixed:** League notices now show times in your own time zone.

### Utility
- **Fixed:** Joining a practice server now has the same verification requirement as starting one.

### Demos & Replays
- **Fixed:** When a map has several demo files, its stats now come from the most complete one.

### Streams & Highlights
- **New:** The Studio producer desk opens on a Setup page for casters, outputs, instant replays and co-stream links. The show runs from a Live desk where scenes and replays line up in Preview before you take them with a Cut, Fade or Wipe.
- **New:** Studio shows have Starting soon, Break and Ending cards with countdowns, plus a highlight reel on Break and team logos and player photos on screen. Caster cameras show by default only on the Casters scene.
- **New:** The Studio lobby lists your shows next to live and upcoming matches. Organizers can start a show before it has a match and pick the match later.
- **New:** Producers can switch a running show to another match from the desk without ending it.
- **New:** The game camera window has a live 2D radar that shows the action ahead of the TV delay. It also lists upcoming kills and lets you cue the camera onto a player in one click.
- **New:** A Casters on screen button puts the casters' cameras over the game. Producers can also copy a caster's invite link again.
- **New:** A Studio's game feed now starts up before the match goes live and joins as soon as the match starts, showing "CS2 ready" while it waits. After the match it stays on while the show still uses it, and viewers never see a waiting feed.
- **New:** While a match's Studio show is on air, the match page plays the show instead of the raw game.
- **New:** The instant replay band fills the desk and labels each clip with its map. Clips sort by kills and can be filtered by kills, player, map and round.
- **New:** Instant replays now work on matches without Playcast. A replay camera that starts mid-map now catches up on the plays from earlier in the map.
- **New:** When the Break countdown runs out, the desk takes the game if it is ready, and otherwise offers to go back to the game or to the casters.
- **New:** Admins can set a daily window for highlight rendering in App Settings.
- **Improved:** One Go live button starts the game feed and the show together, and the desk explains TV delay problems in a single plain line. The Studio accepts the match's own TV delay, and a pre-live match with no delay gets 115 seconds when a show picks it.
- **Improved:** Start show now sits in the desk's top bar, and the game camera controls live in their own window. The desk runs full width, Preview shows the real game, and the Program monitor has a mute button.
- **Improved:** Starting soon steps aside once it has been used, and taking Starting soon or Ending at the wrong moment asks you to confirm. The Casters scene is disabled until a caster joins.
- **Improved:** End show now also stops the game feed of a match that is still on, and warns first when this cuts off co-stream links. A studio that is on air stays in the lobby after its match ends.
- **Improved:** Replay camera problems now show in plain words instead of an endless "Getting it ready".
- **Improved:** The Game scene no longer repeats the HUD's scoreboard graphics, and the On screen settings keep only Economy. HUD pickers offer only HUDs that work, and a stream falls back to the built-in HUD when the saved default can't be drawn.
- **Improved:** The Break highlight reel now plays with sound and runs smoothly, and its caption only shows for 4 seconds.
- **Improved:** The round MVP now stays up for 10 seconds into freezetime, and the stream HUD's radar effects run at 60 fps.
- **Improved:** Streams, replays and highlight renders start about 2.5 minutes faster when CS2 is already up to date.
- **Fixed:** The Studio program now shows the game picture instead of "Be right back". The camera pop-out also shows the game during a show and keeps its controls on screen at any window size.
- **Fixed:** Instant replays on newer CS2 builds no longer get stuck on "Getting it ready".
- **Fixed:** Studio's Twitch output now sends to a linked Twitch channel. Twitch broadcasts no longer show as a black box on the Watch page and match page, and a rejected Twitch app secret now says exactly what to fix.
- **Fixed:** Taking the game clears the Break countdown, and Preview stays blank while its scene is already on air. The desk also suggests a break between maps of a series, and the scene settings button keeps its size.
- **Fixed:** A Playcast stream now follows a series to the next map instead of staying on the final scoreboard.
- **Fixed:** Studio camera tiles now show a player's roster photo, matching the stream HUD.
- **Fixed:** A highlight clip that hits a frozen game is now retried instead of uploading a still picture.

### Players & Teams
- **New:** The players list has a Career Level column and can be sorted by level.
- **Improved:** A new player's country is now set from their Steam profile, or else their location, instead of being guessed from their time zone.
- **Improved:** Team settings now pick the owner with player search limited to the roster. Long names no longer overflow the player search, and full-width pickers across the site now fill their width.
- **Fixed:** Layout issues in Your Teams, the bans list and the level badge are fixed.

### Notifications
- **Improved:** Push notifications skip your phone while you have 5Stack open on a desktop, and skip a desktop while the site is in front of you. Ready checks and admin calls still ring every device.
- **Improved:** Read notifications older than 14 days are now cleared from the bell.

### Moderation
- **New:** A staff ban on a player in a running match or tournament now waits until it ends, for at most 24 hours, unless staff start it right away. The ban list shows when a ban is waiting and when it starts, and the queue and tournament registration explain a waiting ban.
- **Improved:** Tournament ban eligibility is now judged at the tournament's start.

### Game servers
- **New:** Each region can use Our servers only, Our servers first, DatHost first or DatHost only, and can rent in several DatHost cities. Rentals go to the in-stock city with the best ping for the players.
- **New:** Admins get a DatHost on/off switch and a monthly spend cap in Settings › Game Servers. Admin › Overview has a Spend section for AI and rented servers, and the match page shows admins a rented server's city and running cost.
- **Improved:** Game server ports move to 20000–26999 with three ports per server, away from the range Kubernetes reserves. Nodes on the old range keep working and show a warning with a Move Ports dialog, and the port forwarding guide is updated.
- **Improved:** Server and node addresses are hidden behind a show button.
- **Fixed:** The public server list no longer breaks when a server reports no player count.

### Self-hosting
- **Improved:** An automatic update that is waiting for live matches now says so instead of showing a spinner. It starts as soon as no match is live.
- **Improved:** GPU nodes keep a cached copy of the Studio program's browser, so only the first show on a node downloads it.
- **Fixed:** System log lines keep their correct time.

### General
- **New:** Signed-out visitors can pick their language, and titles now show tooltips.
- **Fixed:** Russian and Ukrainian plurals now read correctly.

## Monday, December 7, 2026

Studio gets instant replays, a new Studio page and a chat with casters, alongside stream quality settings and fixes for tournaments, game servers and self-hosted panels.

### Matchmaking
- **New:** Discord Tables are now Auto Matchmaking, which keeps one 10-Man voice channel with a free seat in every region. When a region's 10-Mans fill up, the bot opens another one, up to 4 per region, and deletes the extra once it is empty. The #play board is now called the Activity.
- **Fixed:** Scrim Finder screens, including the scrim board, team sheets and "looking for scrims" cards, now show region names instead of codes. The scrim board's Region and Maps filters work again.

### Tournaments
- **Fixed:** Organizers can now create custom awards from a placement picker. The podium updates as soon as awards are switched on or off.
- **Fixed:** On panels installed before competitive seasons, finishing a map in a tournament with ELO turned off works again, and so does turning on tournament awards. Updating fixes this.
- **Fixed:** Accepting an invite to a tournament that is still in Setup no longer opens a broken page.

### Coach
- **New:** Settings › Application › AI collects the AI settings in one place. It has a switch for match reviews, AI chat moderation (moved here from Chat), Rokkan's daily and monthly question limits per player, and a monthly budget for Rokkan.

### Demos & Replays
- **Fixed:** Demo and highlight file sizes now count a GB as 1,000,000,000 bytes, matching the panel's storage totals.
- **Fixed:** A branded panel no longer imports its own match demos again as outside matches.

### Streams & Highlights
- **New:** Studio has instant replays. The producer desk's Replay desk lets you pick any aired kill, watch it from any player or in slow motion off air, then send it to air. Auto replays show the round's best play in freeze time and recent big plays in tactical timeouts. A show with replays needs two GPU nodes.
- **New:** The match page has one Open Studio button that goes straight to the producer desk. On the desk, the Live monitor walks you through going live, waiting for a GPU and starting the show. A status strip with stream links under the player replaces the Streams tab.
- **New:** The Control Room is now part of Studio. The desk has a Game camera panel with player cameras, the auto-director and HUD controls. A new Studio page lists your studios and live and upcoming matches.
- **New:** Notes to casters are now a chat. Everyone shares one room, each caster has a private room with the producers, and you can see who has read your latest message. Casters can reply from the caster booth.
- **New:** Studio programs can now run on AMD GPU nodes as well as NVIDIA ones. Live streams sent straight to Twitch still need NVIDIA.
- **New:** Settings › Application › Video Encoding has advanced stream quality options for match streams, the Studio program, Twitch, YouTube and other RTMP destinations: resolution, frame rate, video bitrate and audio bitrate. You can also set the bitrate of highlight and utility videos and the NVIDIA encoder preset for live streams and highlights.
- **Improved:** Live streams encoded on NVIDIA GPUs stall less after a scene change on a limited upload.
- **Fixed:** Live streams no longer show torn frames during camera pans.
- **Fixed:** Player cameras on the stream HUD keep their shape and are no longer zoomed in when boxes of different shapes, such as the side panel and the round MVP card, are on screen together. Both cameras stay live, and the horizontal HUD's narrow panel now fits a long K/D/A line and a three-digit ADR.
- **Fixed:** On the Studio producer desk, output rows, the countdown and the casters' status line up properly on narrow screens and phones.

### Stats & Leaderboards
- **Fixed:** In a season's Awards section, long award names and prize lists now wrap instead of overflowing. One click outside the award editor now closes both the editor and the season panel.

### Players & Teams
- **Fixed:** Daily team suggestions work again.

### Game servers
- **New:** The in-game server name, the "Log in at …" join line and the scoreboard's website button now use your panel's brand and website. Unbranded self-hosted panels no longer send players to 5stack.gg.
- **Fixed:** A dedicated server's plugin config now includes your panel's website, and the docs explain what it is for.

### Self-hosting
- **Improved:** The GPU nodes page now lists running Studio programs, each with a Stop button, and nodes in use by them no longer show as idle.
- **Fixed:** On Backblaze B2 and other versioned storage, pruned database backups and deleted files are now actually removed instead of hidden. Existing buckets shrink back to the newest 7 backups, and deleted backups can still be recovered for a week.
- **Fixed:** Demo and highlight storage limits now count a GB as 1,000,000,000 bytes, so a 30 GB limit stays at 30 GB. A panel close to its limit trims its oldest demos or highlights once on the next cleanup.
- **Fixed:** Panels on k3s 1.37.3 now repair the Gateway API chart that kept failing to install.

### General
- **Improved:** The site's dark theme is now a neutral black with grey topo lines, removing the faint purple tint seen on some screens.

## Sunday, December 6, 2026

Player profiles now show where a player stands in the current season.

### Stats & Leaderboards
- **New:** While a competitive season is running, the rank plate on player profiles shows both the current season rank and the all-time rank, each linking to its leaderboard. The season rank shows when a player is still placing, and outside a season the plate looks as it did before.

## Saturday, December 5, 2026

Today adds per-platform stream quality settings, runs Studio on AMD GPUs, and lets matches on 5stack.gg start on rented servers when every server is busy.

### Matchmaking
- **Fixed:** Draft rooms show a region's name, as set on the Regions page, instead of its code. This applies to the room list, the quick join card, the room details, the header bar and the phone settings sheet.

### Streams & Highlights
- **New:** Admins can set the output size, frame rate and bitrate for match streams, Studio programs, and each Twitch, YouTube or RTMP destination. Nothing changes until a value is saved, and Twitch destinations without a set bitrate stay at 6000 kbps.
- **New:** Admins can choose the NVIDIA encoder preset for live streams, and the bitrate and preset for highlight clips.
- **Improved:** Studio destinations that need the same lower quality share one encode, so equal settings never use a second encoder. An encode that stops comes back on its own, and one whose GPU encoder fails twice moves to software encoding.
- **Improved:** NVIDIA streams and clips encode at a higher-quality H.264 profile, and restreamed destinations have smoother bitrate peaks.
- **Improved:** AMD live streams use constant bitrate, so they stay within the set limit when the picture starts moving.
- **Improved:** In the horizontal HUD, the panel for the player on screen is the same height as the player cards, even with a camera on.
- **Improved:** The top-left panel fits every language. The round MVP's reason gets its own line with a badge, and best-of-5 and longer series show each map as an icon with its score or status.
- **Fixed:** A live Studio program goes dark while the panel restarts and comes back afterwards, instead of ending.

### Game servers
- **New:** On 5stack.gg, a match can start on a rented CS2 server when every server in its region is busy or the region has none. The server is removed when the match ends, and player-made matches use at most one rented server at a time per creator.

### Self-hosting
- **New:** Studio programs run on AMD GPU nodes too. The setup script installs Studio support on panels with NVIDIA or AMD GPUs.
- **Fixed:** The GPU nodes page shows the Studio programs running on each node, instead of showing those nodes as Idle.
- **Fixed:** The web app's Kubernetes liveness check uses its health route instead of loading the whole site.

### General
- **Improved:** Your panel's icons, colors and settings appear on the first load, so a reload no longer flashes the default look. Pages also load when the panel's settings are slow to answer.
- **Improved:** Discord support messages, forum guides, the Play page and Steam presence use your panel's Branding name.
- **Improved:** The welcome page's Watch picture shows a real 5Stack broadcast with the 5Stack HUD.
- **Fixed:** A two-finger sideways swipe at the edge of a wide table, such as the match scoreboard, no longer makes the browser go back or forward.

## Friday, December 4, 2026

Self-hosted panels can now mix NVIDIA and AMD GPU nodes, the stream HUD keeps the Round MVP up longer, and finished maps no longer pause when a player leaves.

### Matches
- **Fixed:** A player leaving as the last round ends no longer pauses the finished map, so organizers stop getting a Map Paused alert at the end of a match. Restoring a round at the last second still pauses and waits for the players.

### Streams & Highlights
- **Improved:** The Round MVP card on the stream HUD now stays up for the first five seconds of the next freezetime. The "wins the round" banner still leaves when the round ends. The Make a HUD guide now explains how custom HUDs can do the same.
- **Fixed:** Turning off a Studio destination now stops that stream right away on GPU nodes running Ubuntu 26.04. Before this fix, it kept streaming.

### Self-hosting
- **New:** A panel can now mix NVIDIA and AMD GPU nodes. The setup script offers a "Both NVIDIA and AMD" choice and asks which nodes have an AMD card. The GPU Nodes page can add an AMD node next to NVIDIA ones, and the other way round.
- **New:** Live Twitch streams and Studio use the NVIDIA nodes. An older 5Stack service still allows only one brand per panel, and its message now tells you to update it. The GPU node guides are updated to cover mixing.

## Thursday, December 3, 2026

Today brings the new built-in 5Stack HUD for streams, a reworked Settings › Discord, and an easier countdown control for producers.

### Streams & Highlights
- **New:** Streams now use the built-in 5Stack HUD, with Cards and Photos layouts and 18 languages. A new HUD language setting applies to new streams and demos.
- **New:** A Make a HUD guide explains how to build your own HUD file, including its layout, styles, motion, translations and import errors.
- **Improved:** Settings › Broadcast HUDs labels each HUD by kind, previews the built-in HUDs, and lists the file, line and column of each problem when an import fails.
- **Improved:** The broadcast deck highlights the HUD that is actually on air and shows whether it is loading, falling back or failing, and why.
- **Improved:** Web HUDs stay in your library but can't be picked or set as the default yet. A stream set to one shows the 5Stack HUD and explains why.
- **Improved:** The producer desk's countdown now has quick presets from 2 to 30 minutes plus Match start, and an hour-and-minute stepper. Times that have just passed are refused, and earlier times are set for tomorrow.
- **Improved:** Running countdowns show on the Starting soon and Break cards, the Preview and Program monitors and the multiview, each with a button that clears the countdown without switching scenes.
- **Fixed:** Restarting a match's game streamer no longer reorders its stream links.

### Self-hosting
- **Improved:** Broadcasts now pick an idle GPU before a node where a Studio program is encoding on its CPU. Studio programs are also capped in how much CPU they use, so one can no longer take over a node.

### General
- **New:** Discord play rooms and 10-Man tables get a pinned Open 5Stack button that launches the Activity. A table can also be given a region to become that region's 10-Man.
- **Improved:** Settings › Discord appears right away, and each tile checks on its own with a Try Again option. It is now split into an overview plus Bot & server, Community and Play in Discord pages, and old links still work.
- **Improved:** Pressing Build Server Layout turns the preview into a live checklist of each step, ending with an Open in Discord link.
- **Improved:** The Discord bot keeps your renames, moves and permission changes to its categories and region channels. Old archive categories are combined into one "5Stack Archive".
- **Improved:** Pings are removed from Discord registration, and the bot deletes its old ping roles.
- **Fixed:** Build Server Layout no longer gets stuck loading. It always finishes or says why it couldn't.
- **Fixed:** The Discord bot no longer creates a duplicate matches category.
- **Fixed:** Spanish labels for Linked Accounts and for linking and unlinking Discord now read correctly.

## Wednesday, December 2, 2026

Studio broadcasts and the Discord Activity get a round of fixes and polish, and self-hosted panels get two update and backup fixes.

### Matchmaking
- **New:** Hosts and staff can close a Discord Activity room with Close room. It asks first when others are inside, and isn't available during a match or on permanent tables.
- **Improved:** Join from the #play channel opens the table or room right in the Activity and seats you as soon as you're in its voice channel. It shows "You're in {name} · seat {n}", and Back to lobby keeps your seat.
- **Improved:** Rooms you host or sit in now show Your room and Go to room instead of Join, and hosting takes one Open button with a single line of instructions.
- **Improved:** The Discord Activity uses the site's smooth transitions between states and stays usable in small windows, with the main action always reachable and no sideways scrolling.
- **Fixed:** Lobbies and voice parties are no longer left open when several members leave at once, and closing one of two open Activities no longer drops you.
- **Fixed:** You can no longer join your own room or a table you already sit at. A host's unused empty room now closes when they move elsewhere.

### Streams & Highlights
- **Improved:** Caster status lines, the "Talking to you" badge, the caster room banner and output labels in Studio keep the same size in every state and language. Rows no longer jump when a caster goes on or off air.
- **Fixed:** Starting a Studio show no longer fails when a match broadcast is already using the node's hardware encoder, and a show never keeps a broadcast from starting. When hardware encoding isn't available, the show encodes on the CPU and the producer desk shows "Encoding on CPU".
- **Fixed:** The Studio home and the producer desk's caster list no longer stay stuck loading. Slow sections now say they are still loading, and real errors show in red.
- **Fixed:** Matches without a name, such as LAN matches, are now named by their teams in the Studio match picker, producer desk and caster room.
- **Fixed:** The match page's Streams tab no longer plays a second copy of the stream. It now lists the streams and live player POVs, and dragging a stream to reorder it works again.

### Self-hosting
- **Fixed:** After installing an update, your panel now restarts the node connectors on your nodes as it should, instead of failing before it gets to them.
- **Fixed:** The backups count shows how many are used out of your limit. An empty backup list no longer reads as full.

## Monday, November 30, 2026

Today brings 5Stack Studio for producing broadcasts, ready-up breaks at halftime, and files and GIFs in match chat.

### Matchmaking
- **Improved:** Opening the Discord Activity in a voice channel now asks whether to join that party or stay in your website party, instead of moving you without asking.
- **Fixed:** After a draft, players again have one minute to check in. After that, the host can swap in a backup or remove a no-show.
- **Fixed:** Editing a quick-hosted draft room keeps its timeout settings, so players no longer lose tactical and technical timeouts when a change is saved.
- **Fixed:** Matchmaking and draft room matches let captains and coaches call tactical timeouts by default.

### Matches
- **New:** With Pause at Halftime on, the match pauses at halftime and before each overtime until both teams type .r. Admins can end the break early, and organizers no longer get a Map Paused alert for these breaks.
- **New:** Match chat and team match chat accept files and GIFs. In game, these show as a short tag after the message text.
- **Improved:** When a tactical timeout or resume is refused, the message says who the match's settings allow. Spectators can no longer use a team's tactical timeout, and coaches can call one for their own side.
- **Fixed:** Wingman and Duel matches keep their full overtime money instead of being capped at 8000.

### Streams & Highlights
- **New:** 5Stack Studio lets you produce a show for a tournament or match from one place, under a tournament's Manage › Studios or a match's Streams tab. It includes a producer desk with scenes, replays and graphics, a caster room with camera and talk-back, delayed feeds for co-streamers, and restreaming to Twitch, YouTube or any RTMP service.
- **Fixed:** A live stream follows the match to the next map of a series instead of staying on the previous map or the main menu.
- **Fixed:** A highlight whose last kill ends the match keeps its full ending instead of cutting off right after the kill.

### Stats & Leaderboards
- **New:** Admins can delete a public server season from its Edit Seasons dialog. Deleting any season that has already started now asks you to type its name.

### Notifications
- **Improved:** The match found notification arrives in the language you use on the site instead of always in English.

### Game servers
- **New:** The Cookies plugin is available to install, so Retakes can keep each player's loadout preferences.
- **Improved:** The custom plugin install path explains where a plugin zipped as its own folder goes. If such a plugin fails to install, the error message now suggests the right layout.
- **Fixed:** A player who isn't allowed onto a server is kicked with the reason, instead of their game retrying the connection forever.

### Self-hosting
- **New:** Panels with NVIDIA GPU nodes can run 5Stack Studio's program output. The needed security profiles are installed on those nodes automatically.
- **Fixed:** The Discord Activity no longer gets stuck on its loading screen on self-hosted panels.

### General
- **Fixed:** Turning on Discord join questions no longer fails when the server's onboarding names a channel or role that has since been deleted.
- **Fixed:** The privacy page now explains that GIF images load directly from GIPHY for everyone who sees them, not only for the person searching.

## Saturday, November 28, 2026

Today brings 10-man tables, a #play lobby and region channels to the Discord add-on, plus a fix for match maps ending a round short.

### Matchmaking
- **New:** The Discord Activity now has 10-man tables in marked voice channels, with ten seats and two backup spots. Once all ten are seated, anyone can start a draft where the two highest-ELO players captain with a 30-second pick clock, then the match's own veto runs in the table and players move to team voice channels when it goes live.
- **New:** A #play channel in Discord shows a live board of queue counts and open rooms, and opening it in the Activity lets you quick queue, join or watch rooms, or host your own. Hosted rooms can be set to Open or Friends with a choice of draft mode, game mode and backups, and are removed 10 minutes after they empty.
- **New:** Settings › Discord adds #play board and Tables tiles that check your setup and offer one-click fixes, such as creating a 10-Man channel or marking an existing voice channel as a table.
- **Improved:** Tables follow the same entry rules as matchmaking, and when someone can't sit or a draft can't start, the message names the player or region that is blocking it.

### Game servers
- **Fixed:** On game nodes, a match map no longer restarts before CS2's win panel. The final round is now recorded and the map finishes, instead of staying live one round short.

### General
- **New:** The Discord add-on can build a server layout with a home for each region. Each home has a category with its own channels, a forum tagged LFT, LFP and Scrim, and a 10-man table, and members see only their own regions. Build Server Layout on Settings › Discord shows a preview of new and adopted channels first, along with warnings about missing permissions, Discord limits and unfinished regions.
- **New:** After the layout is built, region homes stay in sync as you add, rename, turn off or delete regions, and deleted regions are archived as read-only. Region forums list Scrim Finder teams, tournament free agents and tournament teams looking for players, and update when they change.

## Friday, November 27, 2026

Today's update lets admins decide which kinds of match count toward ELO, and shows why a match is unrated.

### Matchmaking
- **Fixed:** Large parties no longer push the seat row past the edge of the mode tiles on the Play page. Beyond two extra seats, the tile now shows a count.

### Matches
- **New:** Match organizers can turn ELO on or off for a custom or scrim match from the match page's Settings tab. It locks once the map veto starts, and everyone can see in the match options whether the match is rated.

### Tournaments
- **Improved:** ELO is now one of the tournament's options, and organizers can turn it off in the creation wizard. It locks once a tournament match reaches the map veto, and a tournament created by a player starts unrated until a tournament organizer turns ELO on.

### Stats & Leaderboards
- **New:** Admins choose which kinds of match are rated from Settings › Application › ELO. The choice is made separately for online and LAN play and covers matchmaking, full parties, drafts, scrims, custom matches and tournaments.
- **New:** Unrated matches show an amber icon that explains why. It appears on match lists, profile match history, the match header, draft lobbies and the full-party matchmaking line.

Older days are in [entries](entries).
