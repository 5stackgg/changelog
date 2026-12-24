# 5Stack changelog

What changed in 5Stack each day: new features, improvements and fixes across the web app, game servers and self-hosted panels, grouped by the section of 5Stack they touch. Each entry is written automatically from that day's merged changes (US Eastern time).

## Wednesday, December 23, 2026

Today's update brings automatic YouTube Shorts for grenade lineups, sharper and smoother replays, and fixes for leagues and tournaments.

### Tournaments
- **Improved:** Players banned from the platform can no longer register a team, join a tournament roster or enter as a free agent. A ban given after sign-up takes the player out until the tournament starts, and the notice to the captain and organizer now says when this leaves the team short of players.
- **Fixed:** A tournament page no longer stays blank until a reload. The loading outline now stays until the page is ready.

### Leagues & Events
- **Fixed:** League matches can now be created on panels with servers in several regions. When a season names no region, the two teams choose it.
- **Fixed:** A banned player on a roster no longer stops a league season from starting, and one season that can't start no longer holds up the others. Administrators are told when a season is more than a day past its start so they can start it from its page.
- **Fixed:** When a suggested league match time is refused, the other team's original offer now stays in place.

### Utility
- **New:** Administrators can connect a YouTube channel under Settings > YouTube and Kick to post public lineups as Shorts automatically, each into its map's playlist. Lineups that are already public go up one after another, and new ones post at most 3 a day. The Google client ID and secret can now be entered right on that page.

### Demos & Replays
- **New:** Smokes and fires hidden by a roof, wall or tree now show through it in the 3D replay, as players already do.
- **Improved:** Replays run smoother on slower devices by lowering sharpness while playing and restoring it when paused. A paused replay also uses far less power.
- **Fixed:** Several replay map problems are fixed. Buildings at the map's edge are no longer sliced off, and planter soil no longer looks like roofs. Mirage keeps its sandstone walls, and Vertigo no longer has floating crane cables.

### Streams & Highlights
- **Fixed:** Deleted highlights no longer show as "Missing" or count as failures in the render queue. "Retry all clips" now renders only the clips it counts, and old failures are hidden.

### Career
- **New:** A player's first 5Stack match now earns 1,000 Stacks, once per account. Imported matches no longer earn Stacks.

### Notifications
- **Improved:** Notices in the bell now show their full message instead of cutting off after one line.

### Self-hosting
- **Improved:** Replay map rebuilds are faster and wait for enough free memory, so they no longer starve game servers on the same node. Finished maps are kept if a rebuild runs out of time.
- **Improved:** The GPU node page shows when a shader bake is downloading its image and why the download failed. A bake whose image keeps failing now ends with the real error.

### General
- **New:** Streamers get a Streaming section in the left menu, with Creator Night and Studio. Who can see them is unchanged.

## Tuesday, December 22, 2026

Today's update rebuilds 3D replay maps, fixes stats after a match is restored to an earlier round, and changes how rented DatHost servers are limited.

### Matches
- **Fixed:** When everyone leaves a plain server mid-map and comes back, the match picks up from the round it was at, paused until both teams are ready, instead of restarting at 0-0 in warmup. A map with no rounds played yet goes back to warmup and ready-up.

### Tournaments
- **Fixed:** Stage standings no longer count kills and rounds that a match restore undid.

### Leagues & Events
- **Improved:** Who holds an award from a non-public event is shown only to people who can see that event, and to the holder.

### Utility
- **New:** Each lineup has a shareable page that works signed out. It shows where to stand, the throw's path, the six public lineups that land closest, the pictures and how to throw, with Save Lineup and Practice This. On 5stack.gg, a lineup's share menu also has Download Short once its vertical Short is ready.
- **New:** Flash lineup previews place bots where players of the other side usually stand, and end on the ones the flash blinds, with each blind time shown.
- **New:** Administrators can download the public lineup library from Settings › Utility and import that file on another panel. Large files are imported in parts.
- **Improved:** Lineup Shorts play the game's own sound, and the text on flash Shorts no longer covers the blind times.
- **Improved:** The utility maps fill the full width on desktop, four across.
- **Improved:** Place names on the utility map start hidden. The labels button still turns them on, and that choice is remembered.
- **Fixed:** Lineup preview films no longer show a "Slow server frame" warning in the corner.
- **Fixed:** The upvote arrow and number in the lineup panel line up with the button beside them.

### Demos & Replays
- **Improved:** In 3D, the replay map keeps every roof, wall and tower and fades a soft circle only where one hides a player or a planted bomb. The circle opens just before a player walks under cover. Office and Vertigo stay cut open as before.
- **Improved:** 3D maps have whole buildings and walls, finer small details like railings and benches, and colours taken from the game's own materials. Map files are smaller.
- **Improved:** Several maps look closer to the game. Cobble has closed towers and snow on roofs. Train's trains have their real colours, Anubis's obelisk stands whole, and Nuke's dome no longer hides Ramp.
- **Fixed:** Chimney smoke on Italy is no longer drawn as large brown sheets.

### Streams & Highlights
- **Improved:** Highlight clips get ready several seconds faster per kill on maps a node has already rendered.
- **Fixed:** The first AWP kill recorded after the game starts no longer freezes briefly at the shot.

### Studio
- **Fixed:** Scoreboard graphics no longer count kills, deaths and assists from rounds that a match restore undid.

### Stats & Leaderboards
- **Fixed:** Season awards, the K/D and headshot leaderboards, head to head, multi-kills, nemesis, weapon stats, damage and player roles no longer count rounds that a match restore undid. Restoring forward again brings the numbers back.
- **Fixed:** Kills, damage, grenades and bomb events in the seconds after a round ends now count toward that round, not the next one.
- **Fixed:** A kill made after a round was already decided no longer creates a clutch. Restoring a match no longer creates false clutches.
- **Fixed:** When a round's first two kills happen at the same moment, the opening duel goes to the same player on every page.

### Players & Teams
- **Improved:** Roles on a player's Performance tab load much faster.
- **Fixed:** The "How we work out these stats" link shows only on the Performance and Matches tabs.

### Game servers
- **New:** CS:GO matches run on your own nodes in Steam Relay regions again. Players join at the server's own address, while CS2 stays on the relay. The region page and the self-hosting guide explain this.
- **Improved:** Rented DatHost servers are limited by the money in the DatHost account instead of a monthly cap. The Spend overview shows about how many more matches the balance covers. Administrators get alerts when it runs low, when renting stops, or when the balance can't be read.
- **Improved:** DatHost rentals are sized and priced by the match's own player slots, and substitutes no longer add slots.
- **Improved:** The live region list loads faster on panels that rent from DatHost.

## Monday, December 21, 2026

Today adds RCON only mode for game server nodes, many Studio producer desk changes, TeamSpeak 6 support and a set of fixes for phones.

### Draft Rooms
- **Fixed:** A draft room can no longer be created as CS:GO or switched to CS:GO while CS:GO is turned off. Rooms already on CS:GO keep it.

### Matches
- **New:** Join TeamSpeak can open TeamSpeak 6 or TeamSpeak 3, chosen with an "Opens in" switch under the button that your browser remembers. With TeamSpeak 6, Join now puts you in your team's channel instead of Default Channel, and the TeamSpeak guide covers both apps.
- **Improved:** On phones the match scoreboard fits the screen, with each player shown as a small face and a name, smaller numbers and the stats guide and More buttons beside the tabs. Tables that scroll sideways now fade at the edge.
- **Fixed:** On phones a long status line no longer pushes the match header past its card or clips the score and buttons.

### Tournaments
- **Improved:** Closing registration and drawing a bracket do less work. Updating a stage's standings after a match finishes is about twice as fast.

### Utility
- **New:** Moderators can review lineups in batches. Open a lineup, choose Decline or Make public, move on to the next, and send all answers at once with Send Answers. Answers survive map changes, filters and reloads, and an answer is dropped if the author edits that lineup.

### Demos & Replays
- **Improved:** The 2D replay draws maps more cleanly. It shows only the playable area, opens roofs only over rooms, colours props by what they are and draws water as water. Site paint stays on the ground, site letters show over crates and bridges, and the lower floors of Vertigo and Nuke show only that floor.
- **Fixed:** Demo uploads from game servers, game voice uploads and the storage check in Demo Settings work again with the panel's built-in storage.

### Streams & Highlights
- **New:** While a bomb is planted, health bars on the stream HUD stay at each player's real health and stripe the part the blast would take, turning red at 20 or less. Custom HUD files can use the same striped fill, and the HUD guide explains how.
- **Improved:** Streams and highlight renders start CS2 sooner, and a highlight render starts CS2 while its demo is still downloading.
- **Improved:** Streams, highlight renders and watched demos now get a CPU of their own on a busy node when one is spare.
- **Fixed:** Seeking back from halftime in a Watch demo, and highlight clips of a half's last round, no longer leave CS2's scoreboard over the picture.
- **Fixed:** A clip's link now shows the clip's preview in Discord from whatever page the clip is open on.
- **Fixed:** A stream that crashes without reporting is cleared within 10 minutes instead of staying listed as live. Its place goes to the next waiting stream.
- **Fixed:** Switching a live broadcast to another match no longer stops the broadcast when the stream can't be reached. It stays on its current match.

### Studio
- **New:** A producer can start the show before any match is picked, for example opening on Starting soon. The game joins once a match is picked.
- **New:** The Rotation tile lets producers pick which tournament pages it cycles through. It also sets whether Auto-follow puts Break or Rotation on air between matches.
- **New:** A caster's mic turns off during breaks, and a minute before the break ends a heads-up offers to turn it back on. If the show returns with the mic still off, the caster is asked to turn it on, but a mic the caster turned off themselves is left alone.
- **Improved:** The producer desk's bottom row is gone. Economy, the board's position and its camera are now in the Scoreboard pop-up, and Game camera is on the Program label. The tournament rail counts down to the next match, and the instant replay filters sit in the top row.
- **Fixed:** Auto-follow cuts back to Game only after the next match's TV delay has passed, so the program no longer shows CS2 loading.
- **Fixed:** Changing Scoreboard settings before the show no longer makes Scoreboard the opening scene. A new "Open the show on this" button in its pop-up does that.

### Career
- **Improved:** The Career guide now describes flat XP, where every player earns the same per match, instead of the old rating bands.

### Moderation & Support
- **Fixed:** The Abandoned Matches tab on a player's Sanctions sheet pages correctly past 20 matches. If the list gets shorter, it returns to the last page that still exists.

### Game servers
- **New:** RCON only mode lets a panel, a node or a single node server run Ranked matches without the plugin, for example when a CS2 update breaks it. Turn it on in Settings › Servers, in the node page's plugin pin or in the server form, and read the new Running Without the Plugin guide for what works.
- **New:** Region pages show CS2 and CS:GO separately for DatHost, each with the hourly price of a 5v5 and the number of cities. The Spend table groups DatHost rentals by game, and CS:GO matches only go to DatHost cities that host CS:GO.
- **Improved:** A new CS:GO guide covers:
- **Fixed:** On servers without the plugin, players who join are now counted as connected. Lineup players who switch sides after the match goes live are sent back, and anyone placed on a team who isn't in a lineup is moved off it.
- **Fixed:** On servers without the plugin, a player who was sent back to their side is no longer sent off again when they rejoin.
- **Fixed:** A server without the plugin is looked after again within about 30 seconds after the panel restarts, instead of two minutes.
- **Fixed:** CS:GO matches are no longer placed on your own nodes in regions that use Steam relay, because players can't join them there.
- **Fixed:** Out-of-memory alerts for game servers are no longer missed or repeated when a node's clock is wrong.

### Self-hosting
- **New:** Admins can choose who gets each unfinished feature in Settings › Health › Beta features: off, staff only or everyone. The page is hidden when there are no beta features.
- **Fixed:** The update script now repairs the gateway setup that k3s 1.37.4 can leave failed after moving a panel from 1.36. A failed reinstall can no longer lead to Traefik being removed, and when an install step never ran the script says why.

### General
- **Improved:** Pages fit phones better. The page switcher fits the screen, and large headlines, profile numbers, stat tiles and page titles are a step smaller.
- **Fixed:** The in-app browsers of Steam and Pinterest now open the full site instead of a plain preview page. Links copied from Steam's browser show the right preview in Discord.
- **Fixed:** Settings › Teams saves a size typed again right after a save, and no longer goes on showing an older value.
- **Fixed:** Settings › Branding keeps unsaved text and colour edits when a switch or logo upload saves.

## Saturday, December 19, 2026

Settings forms are clearer about default values, and a few panel settings issues are fixed.

### Demos & Replays
- **Fixed:** The demo settings page no longer shows "Unsaved changes" right after it loads when nothing has been touched.

### Game servers
- **Improved:** New game servers now default to 32 max players, matching the default used when editing a server.

### General
- **Improved:** Text and number boxes with a default now start empty and show the default as greyed-out hint text. Leaving a settings box empty uses the default, and typing in a box then clearing it no longer counts as an unsaved change.

## Friday, December 18, 2026

Today brings CS:GO 5v5 matchmaking, TeamSpeak for LAN regions, server managers and a way to move a match to a fresh server, along with many game server fixes.

### Matchmaking
- **New:** CS:GO 5v5 matchmaking can be turned on in Settings › Matchmaking. It adds a CS:GO 5v5 row under More ways to play for parties of up to 5 or exactly 10, with its own map pool, ELO ladder and leaderboard, and CS:GO results never move CS2 ratings. Draft rooms can be hosted on CS:GO with that pool, and the settings page warns when nothing in your regions can host CS:GO.

### Matches
- **New:** In LAN regions with a TeamSpeak server, the match page and draft room show a TeamSpeak card with a seat for each player, one Join button and the TeamSpeak 3 download, and each team gets its own private channel. Coaches are muted during play except in tactical timeouts unless the new Coaches Can Always Talk option is on, and whoever runs the match can let a team's coach talk.
- **New:** Fix a Problem › "The server has a problem" now moves the match to a new server in its region, including from a dedicated server, and picks up at the last saved round. Staff and tournament organizers can pick the node, and practice servers keep Reboot.
- **New:** On servers without the 5Stack plugin, players get chat replies when they ready, unready, can't ready, or join a team in warmup, including who is still needed.
- **Improved:** Matches on servers without the 5Stack plugin now handle knife picks, players on the wrong side and pauses the same way the plugin does, and a refused pick, resume or timeout says why.
- **Fixed:** Reboot now shows only to people who can use it. The match page also updates its options when the first map starts, without a reload.

### Tournaments
- **New:** Fix a Problem on a finished tournament match offers "The last round has to be played again", which shows the map, round and score it goes back to before you confirm. The server then loads that round on its own, without asking the teams to vote.

### Demos & Replays
- **Fixed:** A map's demo is no longer sometimes lost when another file from the same match is uploaded just as the recording starts.
- **Fixed:** An uploaded CS:GO demo, or one that breaks before any game data, now gets a clear error instead of an empty result.

### Streams & Highlights
- **New:** When a live stream isn't showing its match, its LIVE tag turns amber and says why, such as "Hang tight, reconnecting to Twitch", on the match page and the Watch page.
- **Improved:** Twitch broadcasts from NVIDIA nodes now use about a quarter less CPU and memory at the same 1080p60 quality. The panel's CPU encoder setting now applies to them too.
- **Fixed:** A live stream that can't get into its match server keeps trying to rejoin instead of giving up after three tries.

### Career
- **Fixed:** A player's Stacks balance now uses 2,500 Stacks per level when the setting is missing, matching the settings page. The Career guide now lists the current defaults of 160 XP a match, 80 for a win and 2,500 Stacks a level.

### Notifications
- **Fixed:** Self-hosted panels no longer list a Panel alerts setting under Staff alerts. Only 5stack.gg receives that alert.

### Game servers
- **New:** Administrators can name players who manage a single dedicated server without a staff role. Managers get a My Servers list and the server's page with its players, console, logs, settings and files, and files can now be downloaded.
- **New:** When a CS2 update breaks the 5Stack plugin, administrators can switch a node, or the whole panel, to run Ranked CS2 servers without the plugin, and demos still record. Practice servers, renders and game modes keep the plugin.
- **New:** Administrators can run one TeamSpeak 3 server in each LAN region from the Regions page. It supports 32 people on the free license, or more with a license you add, and can record voice like a 5Stack call. A new guide covers running TeamSpeak on a LAN, and panel updates now move TeamSpeak to newer releases because the built-in free license ends in July 2027.
- **New:** You can set the memory each match server starts with, and administrators can set it for each public server. With CPU pinning on, a server near its limit is given more memory while it runs, up to double its starting amount. Administrators get bell alerts when memory is raised, can't be raised (Kubernetes older than 1.34 can't raise it), or runs out, and the CPU pinning guide covers it.
- **New:** CS:GO matches can run on Ranked CS:GO dedicated servers, on nodes with CS:GO installed, and on rented servers. Each server the panel starts gets its own Steam game server token, made with your Steam Web API key, and each region shows whether it can host CS:GO.
- **New:** Administrators can start a test player that joins a server as a real CS2 or CS:GO client from a free GPU node, so a match can be tested without anyone at a PC.
- **Improved:** The server form now starts with a Game section for choosing CS2 or CS:GO, then the server's name. External servers choose to run with SwiftlyS2, CounterStrikeSharp or RCON only, and RCON only replaces the separate plain server choice and is for Ranked servers only.
- **Improved:** A plain server's page no longer shows the plugin config. The guide explains how to move one onto the plugin by creating a new external server.
- **Improved:** Crash reports from game servers never include server passwords or the Steam token.
- **Fixed:** A dedicated server on a node can't be turned on while a match or practice session is still using its ports.
- **Fixed:** A server's Players tab now lists everyone during a match on a plain CS2 server, and only connected players on CounterStrikeSharp servers, so Kick works.
- **Fixed:** Ranked CS:GO servers now keep GOTV on, so their demos record.
- **Fixed:** One broken file in a server's folder no longer stops plugin syncing or demo uploads for the whole node. A damaged CS2 version file no longer takes a node offline.

### Self-hosting
- **New:** A new guide lists what your panel sends to 5Stack, when, and how long it's kept. Data about a removed server is deleted 30 days after it's uninstalled, and the Diagnostics page now describes what turning crash reports off stops.
- **Improved:** The panel now reserves only the CPU it uses, so it fits on a 2-core server, and the Requirements page says when you need more. On the node running the panel's database, game servers leave 2.5 CPUs for the panel.
- **Improved:** The guides now explain how to send a debug bundle yourself from the browser console.

## Thursday, December 17, 2026

Today's update brings matches on servers without the 5Stack plugin, themes and sponsors on stream overlays, Kick as a Studio destination, and full-core CPU pinning for game servers.

### Matches
- **New:** Each team's average ELO now shows beside its name on the scoreboard.
- **Fixed:** A server start-up error no longer stays on a match once its server connects and the match is running normally.

### Tournaments
- **New:** Organizers can take a finished tournament match back to the start of its last round. This undoes the result, ELO and bracket move but keeps the veto, finished maps, earlier rounds and the same players, and the reset preview shows which round and score it returns to.

### Demos & Replays
- **New:** Cobblestone now has a radar in the 2D replay and the stream HUD, with both bomb sites marked.

### Streams & Highlights
- **New:** Stream overlays can now use your own theme, logo and sponsors. Settings › Broadcast HUDs offers six built-in themes or your own, sponsors in three layouts, and a live preview, and tournament organizers can give a tournament its own look under Manage tournament › Broadcast look. The look applies to the stream HUD and to Studio scenes, and the Broadcast HUDs guide explains how to set it up.
- **New:** Live streams sent straight to a Twitch channel can now run on AMD GPU nodes, not just NVIDIA ones, and the streaming settings and guides say so.
- **Improved:** On the stream HUD, a defuse kit now shows as a blue tab like the bomb's. The series box now puts the stage first and shows the picking team's logo under each map and the tournament's logo when it has one.
- **Improved:** Live streams on NVIDIA nodes now use far less CPU.
- **Fixed:** A live stream that can't recover after five minutes now ends with the reason shown, freeing its GPU node instead of appearing live with nothing behind it.

### Studio
- **New:** Kick is now its own destination for a Studio show, next to Twitch and YouTube, and only needs your stream key. Kick's server address also works under "Other app" exactly as Kick shows it, including on outputs you saved earlier.

### Stats & Leaderboards
- **New:** Administrators can void a finished match's ELO from the match's Fix a Problem menu, and restore it later. The match's result and stats stay, and later matches keep the points they earned.
- **Improved:** On a phone, tapping an ELO change opens its breakdown, which stays open while you scroll it.

### Notifications
- **Improved:** Push notifications turn back on by themselves when the browser drops them on a device where you enabled them. Signing out or turning push off still ends them, and the next person on that device doesn't get yours.

### Moderation & Support
- **Improved:** Ban notices to administrators now name the player, including in phone notifications.

### Game servers
- **New:** You can now run matches on a stock CS2 or CS:GO server with RCON on and no 5Stack plugin. Choose "Plain server, no plugin" when creating a server: the panel shows what such servers can't offer, such as demos, cameras and the radar feed, and a new guide covers setup and troubleshooting.
- **Improved:** CPU pinning now gives each game server a full CPU core and 3 GB of memory, raised while the server runs up to 6 GB. Each node shows how many servers fit with pinning on and off, a new guide explains the measured capacity on common CPUs, and the reserved CPU cores warning has been reworded to match.
- **Fixed:** The list of players on a CS2 server no longer leaves anyone off when a slot in the middle is empty.
- **Fixed:** Kick now works on CS2 servers and always removes the right player, and a ban now kicks the player right away on CS2.
- **Fixed:** A server's on/off switch now shows only to administrators, the only people who can change it, and the guide now says the same.

### Self-hosting
- **New:** A new Community Edition guide explains what the version you run yourself includes, how to set up LAN matchmaking, and what to use instead of the features it leaves out.
- **Fixed:** Community Edition panels can now change Auto cancel duration, Live match timeout and Veto pick timer in a new Match timing section of the settings page. Saving that page no longer overwrites hidden matchmaking settings.

### General
- **New:** 5stack.gg's welcome page now has a world map showing the regions and cities where matchmaking runs.
- **Improved:** The FAQ and Terms now fit Community Edition panels. The Getting Around guide now matches the current navigation.
- **Fixed:** Flipping a switch on the Matchmaking, Events, News, Streaming or Highlights settings no longer throws away edits you haven't saved, and Discard returns to the current saved values.
- **Fixed:** Staff with fewer than three admin pages no longer see a pin star that did nothing.

## Wednesday, December 16, 2026

Today adds a larger speech model for match voice, evens out voice volume in demos, and fixes several issues in live streams, Studio and notifications.

### Demos & Replays
- **New:** Turning voice into text can now use the Whisper Large v3 speech model. The model picker checks each model against the machine it would actually run on, including a GPU.
- **New:** Administrators can re-read a match's voice from its demos and rewrite the text, including for matches that were never read. Voice that players deleted does not come back.
- **Improved:** Every player's voice in a demo now plays at the same loudness, so a quiet microphone is no longer drowned out by a loud one.
- **Improved:** The "Turn voice into text" setting now says each model needs RAM. When a model would run on a GPU, it also shows the graphics memory needed and how much the card has free.
- **Improved:** When captions aren't available, the replay's voice bar says why. They may still be in progress, they may have failed, or nothing said could be made out. Captions switch on by themselves when they arrive.
- **Improved:** Turning voice into text recognizes more Nuke callouts, such as Marshmallow, Main, Red, Crane, Catwalk, top Hut, top Mini and under Heaven.

### Streams & Highlights
- **Improved:** The Live stream latency help text now explains that streams on a TV delay never go below 1000 ms.
- **Fixed:** The live game camera on a TV delay now holds up much better on lossy connections, with far fewer broken frames.
- **Fixed:** Live streams and highlight clips no longer briefly fall about 50 to 100 ms behind the sound and then jump forward.
- **Fixed:** Teams without a logo now show their initials on the stream HUD, such as T1 and T2 instead of T for both. Custom HUDs and the HUD guide's example follow the same rule.

### Studio
- **Improved:** Studio shows can now use an AMD GPU on nodes without AppArmor, such as a Debian container on Proxmox. The AMD GPU guide has been updated to match.
- **Fixed:** Starting a show next to a game already streaming from an AMD GPU node now shares that GPU. Before, the show ran on the CPU or failed to start.
- **Fixed:** When a Studio show can't start on an AMD GPU node, it now ends properly and releases the game and GPU it was holding.

### Notifications
- **Fixed:** A new article now appears and counts only once in the notification bell and in the phone app's icon badge.

## Tuesday, December 15, 2026

Today adds recorded team calls with captions in the 2D replay, smoother stream replays, and a set of tournament and map pool fixes.

### Matches
- **New:** Matches can record team calls with the new Record Team Calls option, which is off by default and has a default in Settings. Everyone sees when a call is recorded, players can leave the recording without leaving the call or opt out of every match, and each map card's Team Voice section lets you delete your calls or add your own team recording. The Voice Chat guide explains how it works.
- **Improved:** An older map pool is now headed "Previous Active Duty Map Pool" in every language.
- **Fixed:** A pool's maps now keep the order they were picked in. A match without a map veto plays them in that order, and changing other match options no longer resets the maps.
- **Fixed:** Turning custom maps or Map Veto off and on, or changing the match type and back, restores the earlier picks and pool instead of jumping to the newest pool. Older pools stay selected on matches, quick-hosted rooms and tournaments, and saving no longer creates a duplicate custom pool.

### Tournaments
- **New:** With no stages yet, the Stages section offers one-press formats: Groups + Playoffs, Swiss + Playoffs, Round Robin + Playoffs, and Single or Double Elimination. The add-stage form also gets a Cancel button.
- **Improved:** Swiss stages that eliminate teams now take 8, 16, 24 or 32 teams, or one fewer, so no team sits out a round. The stage form and the guide offer only those sizes, a tournament set up with another size can't start, and Swiss stages already running play on unchanged.
- **Fixed:** The Swiss bracket lists every team that advanced or was eliminated and counts a bye as a win. It keeps empty slots only for matches still to play, and league stages that eliminate nobody no longer show Advanced and Eliminated boxes.
- **Fixed:** A tournament can no longer end up with two stages of the same number, even after a quick double click on Add Stage.
- **Fixed:** The Match Rules form now shows a permission error when a save doesn't go through, instead of reporting success.

### Demos & Replays
- **New:** The 2D replay can play a team's voice from recorded calls, in-game voice and imported FACEIT demos. A voice bar offers captions or words on the map, mute, volume and markers showing when people talk, and staff can switch teams or pick Both teams.
- **New:** In the 2D replay, a dead player who talks lights up in the player panel with their words beside it. Lines are translated into your language where your browser supports it, and you can hover a line to see the original.
- **Improved:** When Turn voice into text is on, captions are written as soon as a demo is processed, so you no longer wait for them the first time you open the replay.
- **Improved:** Voice captions now recognize short callouts like Mid, Con, A main and B site, and common slang like "dinked", refrag and util.
- **Fixed:** Separate callouts are no longer merged into one caption line or shown at the wrong moment.
- **Fixed:** Voice plays each burst of talk to its end instead of cutting off words, and the Captions / On the map switch appears as soon as words are on the way.

### Studio
- **Improved:** The Studio program now runs at 60 fps by default. When its FPS is left on Default, it follows the match stream's frame rate, and the setting's label shows that rate.
- **Improved:** Auto replays are prepared as soon as a round ends and air the moment the replay window opens, instead of waiting for freeze time.
- **Fixed:** Camera replays no longer open or close on a moment of black, and replays in the Break scene no longer drop frames.
- **Fixed:** After a match ends, the program shows "Be right back" instead of the game's main menu until the next match goes live.
- **Fixed:** A replay whose play gains a late kill is cued again and saved again with the whole play.
- **Fixed:** A play's "Saving" row on the desk now stays until its clip is uploaded, and clears on time for the undelayed camera.

### Stats & Leaderboards
- **New:** The leaderboard table shows each player's match count on every board that tracks matches.
- **Improved:** Players who only play LAN matches now get the full ELO card, built from their LAN rating, with season comparisons and their place on last season's LAN board.

### Moderation & Support
- **New:** Rokkan can check team voice for abuse by the same standard as chat and file a report for staff to review, with the words and a short clip. It is off by default, needs Turn voice into text to be on, and never punishes anyone automatically.

### Self-hosting
- **New:** Panels can turn recorded team voice into text on their own speech server, under Settings › Application › Cameras & microphones › Turn voice into text. It is off by default, lets you choose Large v3 Turbo or Small with the memory each needs, and gives way to game servers.
- **New:** On panels with NVIDIA GPUs, the speech server runs on a free GPU node and hands the node back as soon as a match or other GPU work needs it.
- **Improved:** Setting up the stream edge relay now checks your Cloudflare key first and gives a sign-in link when the key can't deploy the relay, and it tells you when a domain's nameserver switch is still pending. Long setup runs keep working after the sign-in key renews, and the guide explains when you get a sign-in link.
- **Fixed:** The speech server now starts reliably after a panel update, even when the first attempt fails.

### General
- **Fixed:** Player names in any script now draw correctly on share and recap link pictures instead of as boxes, including Hindi, Arabic, Urdu, Hebrew, Korean, Chinese, Japanese, Thai and accented letters. Long names no longer run into the flag.

## Monday, December 14, 2026

Today adds LAN ELO beside matchmaking ELO, team voice recordings, tournament screens for Studio, and many fixes to tournaments and match settings.

### Draft Rooms
- **Fixed:** A draft room's veto is no longer canceled a minute after check-in opens.

### Matches
- **New:** Matches, tournaments and league seasons can choose who starts the veto: Random, Higher seed, Higher ELO, Team 1 or Team 2. The same team opens the region and map veto, and the choice also shows in the region settings when only the region veto is on.
- **New:** Max Rounds has a Custom option for any number from 1 to 30, in match settings, draft rooms and tournaments.
- **New:** Set Match Winner, Cancel Match, and Set Map Winner when it decides the match now ask a second time while people are still playing.
- **New:** A match page shows Finished, the final score and the winner as soon as a series is decided. A strip below lists what is still on the way, such as rating, stats, replay and highlights.
- **Improved:** Every organizer of a match, including a tournament's own organizers, can use Force Ready once the map is in warmup.
- **Improved:** Picking a match winner on the site while a map is being played now ends the game on the server with its end screen. Servers on an older plugin keep playing as before.
- **Fixed:** The region veto now runs when maps are picked by hand or Map Veto is off, so these matches no longer go live without a region. A resumed match picks up its city bans where they stopped.
- **Fixed:** A map cut short by a forfeit or a tie now finishes on dedicated and rented servers too. Its demo is kept on dedicated servers that run on a node.
- **Fixed:** Match, draft room, bracket, stage and tournament settings keep the saved region and maps, and Discard restores everything. Settings that load late no longer show the Save bar, and the team picker keeps showing the picked team.
- **Fixed:** Matches and draft rooms on an older map pool show that pool's maps, and re-hosted draft rooms keep their custom maps.

### Tournaments
- **New:** Organizers can drag teams to swap them on a drawn elimination bracket until the tournament starts. Captains are told when a move clears the match time they had agreed.
- **New:** Round robin stages with two or more groups can split seeds In Order or in a Snake. New stages start on Snake.
- **New:** New Swiss stages play their advancement and elimination matches as best of 3 when the map pool has three or more maps.
- **Improved:** Swiss stages now pair, rank and seed teams by Valve's Major rules, and a Swiss can finish with any number of teams.
- **Fixed:** A Swiss or round robin that follows a group stage now takes the best teams from its results, not the original seeds.
- **Fixed:** Any stage type can follow an elimination stage, and the next stage fills correctly, including teams with byes. Winners going into a double elimination no longer land in its losers bracket.
- **Fixed:** Matches can no longer be scheduled or reopened before the tournament starts. Moving the start also moves round 1 and open no-show deadlines.
- **Fixed:** Captains can propose times when the tournament start is weeks away, and the schedule dialog shows why a time was refused.
- **Fixed:** The Seed box hides once the bracket is drawn, and the tournament wizard keeps custom maps after the match type changes.

### Leagues & Events
- **Improved:** Awarding a forfeit win on a league season page now asks first and names both teams.

### Coach
- **New:** Ask Rokkan can read what your own team said in a map's voice transcripts. Match reviews never use them.

### Demos & Replays
- **New:** Players can hear what their team said in demos that carry voice, such as FACEIT demos, and read a transcript on request.
- **New:** A match can record its teams' voice call while a map is being played. Each lineup can listen back and read a transcript, and can upload its own recording lined up with the demo. Players can opt out or delete their own recordings, and everything is deleted after 30 days.
- **New:** Administrators can turn on recording of in-game voice on the panel's own servers, kept with the replay for 30 days. Each player hears only their own team.
- **New:** Administrators choose which role can download FACEIT demos under Settings › Application › Demos. A match's own players and coaches can always download them.
- **Improved:** Voice in the replay now jumps to the right spot in every browser, including Safari. Existing voice files are converted automatically.
- **Fixed:** A call that is being recorded no longer says it isn't.

### Streams & Highlights
- **Improved:** The player chip on highlight clips now draws in about 2 seconds instead of 27. Emoji in names now show in a single color.
- **Fixed:** HUD digits roll straight to the new value. Teams without a tag no longer all show as TEA.

### Studio
- **New:** Studio can put a running tournament on screen with Bracket, Standings, Results, Teams and Rotation scenes. Each scene is only offered when it has something to show.
- **New:** End show now also deletes the studio, and off-air studios can be deleted from the Studios list and the desk.
- **Improved:** Studios whose show ended more than a day ago and whose match or tournament is over are cleared with this update, and can't be restored.
- **Improved:** Studio and the GPU node panel show the current boot step and offer Skip shaders while a stream starts.
- **Improved:** The lines behind Studio's full-screen scenes no longer move, so text is easier to read.
- **Fixed:** Auto replay no longer occasionally skips a round's play.

### Stats & Leaderboards
- **New:** LAN matches now have their own LAN ELO, shown beside matchmaking ELO on profiles, LAN rosters, the ELO hover card and a LAN season podium. Seasons choose where each rating starts, and new seasons start matchmaking ELO at the bottom of the tier a player finished in.
- **New:** On panels with LAN ELO, the leaderboard has an Online / LAN switch that flips every board.
- **Fixed:** Profiles show LAN ELO only for players who play on LAN.
- **Fixed:** The last season's peak label on the profile chart sits above its dot.
- **Fixed:** The leaderboard's tab strip no longer fades after picking the last tab.

### Players & Teams
- **New:** Teammates from even one match in a session now get their own group under your team's name.
- **Fixed:** A session only lists people from matches that were played to an end.
- **Fixed:** Picking an opponent in the team page's veto simulator now loads their veto history.

### Discord
- **Improved:** On Community Edition panels, the Discord bot and Activity now offer rooms and 10-Mans instead of a queue. The Activity lists open rooms from any voice channel, the #play board shows open rooms, and scrim posts are taken down.

### Notifications
- **Fixed:** Links in Rokkan's and the Steam bot's messages no longer show a site banner under the message.

### Game servers
- **Improved:** New game server nodes start in the LAN region. Move nodes your players reach over the internet to an online region so their matches count for matchmaking ELO.

### Self-hosting
- **New:** A guide for running game server and GPU nodes in Proxmox LXC containers. The join command now prints the correct container lines and links to it.
- **Improved:** Deploying the Backblaze, Playcast or stream worker to Cloudflare now uses the panel's Cloudflare key when it can. Otherwise it prints a single sign-in link, with no menus or questions.
- **Improved:** The Backblaze proxy moves to version 3, and downloads of uploaded demos through it now need a link the panel signs. The panel asks you to deploy the worker again; update the panel first.

### General
- **Improved:** Upcoming match times show the day and time instead of "in 4 days," and hovering shows the time zone. Date pickers follow your language and first day of the week.
- **Improved:** Site updates no longer reload open pages or briefly fail requests. Older tabs get the New version notice within seconds, and a page opened during an update recovers on refresh.
- **Improved:** The welcome page's Live now row fills up with recent matches. Its veto demo plays faster, through every ban, on repeat.
- **Improved:** The self-hosting page has a new address, and old links redirect to it.
- **Fixed:** Names with flags, emoji, styled letters or non-Latin scripts now show whole in initials, team tags, shortened names and share pictures, including Thai, Cyrillic, Greek, Georgian, Chinese, Japanese and Korean.
- **Fixed:** Link previews refresh when a share picture changes.

## Friday, December 11, 2026

The broadcast Studio can now follow a tournament on its own, gets CS2 watch channels and a new scoreboard, and staff can now moderate others with the same role.

### Matches
- **Fixed:** Opening a match that had a region veto no longer plays the "pick made" sound, even on finished matches.

### Coach
- **New:** Admin › Overview has a Rokkan Quality section that shows whether each new Rokkan version scored better or worse than the one before. Click a card to see each version's scores and how they changed.

### Streams & Highlights
- **Improved:** The stream HUD shows the tournament's logo next to its name and stage.
- **Improved:** Ending or switching a live stream is quicker.

### Studio
- **New:** Studios can auto-follow a tournament. They show the best match no other studio is showing, with matches in play or about to start first, then the next scheduled one. The desk shows what's up next and explains why if auto-follow stops, and each studio in the studio manager has its own auto-follow switch.
- **New:** Each Studio gets a lettered Playcast channel that players can watch in CS2 by copying its command. The tournament page lists the channels on its matches, and the match page's TV bar shows the match's channel, which organizers can assign or remove.
- **New:** The Studio's Scoreboard and Casters scenes now look like the in-game HUD, with team tables, round history and the series' maps. The scoreboard can sit in the centre or along the bottom, with one of the Studio's cameras showing behind it.
- **Improved:** The Studio scoreboard counts rounds and halves correctly for Wingman and overtime. Its ADR now matches the match stats.

### Moderation & Support
- **Improved:** Staff can now moderate players at or below their own role, but never themselves, so admins can act on other admins. Reports about players with your own role now appear in your moderation queue, except reports about you, and the moderation guides explain the new rule.

## Thursday, December 10, 2026

Today brings saved instant replay clips for stream studios, play nights on player profiles, and pages that load in one piece across the site.

### Draft Rooms
- **Improved:** The draft room form now gives Region settings its own step after Game Settings, as match creation does, instead of hiding it in Advanced Settings.

### Matches
- **Improved:** A finished match's page now shows its score, MVP, team flags and scoreboard stats together, so the page no longer freezes or jumps when you scroll right after opening it. Finished matches also load faster because they skip map veto history they never show.

### Tournaments
- **Improved:** Stage results and bracket times update faster when a tournament match finishes or a stage changes.
- **Fixed:** In the award drawer, pressing Save with no name now opens the Award tab and highlights the name field. Before, the button did nothing.

### Studio
- **New:** The replay camera saves each round's top 3 plays as clips that can air straight away. Replay tiles show whether a play is Ready, Saving or still in progress, along with the clip's length and the killer's picture. Ready plays preview from the saved clip and can be lined up in an Up next row to air in order.
- **New:** Saved plays join the Break reel, and the replay lower third shows the killer's picture and the clip's length.
- **New:** Diagonal and Shutters transitions are available. Every wipe now holds the old picture until it covers the frame. The default wipe is now 1 second, and studios using a cut or a 600 ms wipe move to a 1-second wipe.
- **Improved:** A ready replay loops in Preview until you press Take. Take then airs it from the play's first frame.
- **Improved:** Replays of recent plays now start almost instantly instead of taking about 8 seconds to load. Replays queued while the camera is idle also wait less often.

### Players & Teams
- **New:** Play nights group your matches by session on your profile's Matches tab, the Recent Matches card and the hub. Each night shows its record, your stats compared with your usual, highlights, and the people you played with and against. Nights where a team mostly played itself are shown as in-house. The Matches tab now lists only matches inside nights, so canceled and practice matches no longer appear there.

### Discord
- **Fixed:** The Discord match overview now shows Join Match and the connect string once the match's server is up.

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
- **Fixed:** New players now start with a 100 ms ping limit instead of the panel's maximum, so far-away regions no longer count as their matchmaking regions. Players with no working region that close keep the panel's maximum.

### Draft Rooms
- **New:** Draft rooms can set a max ping, and players above it can't join unless the host invites them. Region pickers show your ping to each region, and the rooms list shows your ping for each room, with Regions and Max ping filters and a Best ping sort.
- **New:** When someone misses a draft match's one-minute check-in, the match cancels and the room reopens with everyone still in it. Before starting again, the host chooses whether to keep or drop the players who missed check-in.

### Matches
- **Improved:** On phones, the match's connect card and header now show "Join from your PC" instead of Join Server and the connect command, and the Discord Activity does the same.
- **Fixed:** The map veto now waits for the region veto to finish, including map bans made in Discord, so matches no longer go live without a region. Discord now shows "Banning regions" or "Banning cities" only when the site does.
- **Fixed:** Resuming a match that was canceled during its map veto now keeps its region, whether the teams picked it or an organizer set it, so the veto no longer gets stuck.
- **Fixed:** While the teams are banning cities, organizers can no longer change the match's region, and Select server is hidden.
- **Fixed:** During a region or city veto, Fix a Problem's "Act for" and "Give more time" now name the team that is on the clock.
- **Fixed:** The city veto no longer resets the header city or the match status when you sign in. It also stops waiting after 10 seconds if it gets no answer.

### Studio
- **Fixed:** Instant replays on live streams play again. Replay demos now open and record correctly in CS2, and a replay that CS2 can't load fails right away instead of leaving the desk on "Getting it ready".

### Self-hosting
- **Improved:** The NVIDIA driver guide now works on Ubuntu 26.04 as well as 22.04 and 24.04. It also adds a check to run before rebooting that the driver will load on the next kernel.
- **Fixed:** CS2 crashes on GPU nodes no longer fill the node's disk with crash dumps, which could stop the replay camera from running.

## Tuesday, December 8, 2026

Today brings a reworked Studio producer desk, city choice for rented servers, a new game server port range, and many fixes across matches and streams.

### Matchmaking
- **Improved:** Scrim Finder teams now have to pick at least one region, and a team without one is not shown, matched or alerted. The scrim alert option now explains who gets notified and how often it repeats.
- **Improved:** Pings to rented server cities now wait for the connection and are reused for up to 50 minutes, so far-away cities no longer show as unreachable and page loads ping less often.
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
- **New:** Admins can set a daily window for highlight rendering in App Settings.
- **Improved:** The round MVP now stays up for 10 seconds into freezetime, and the stream HUD's radar effects run at 60 fps.
- **Improved:** Streams, replays and highlight renders start about 2.5 minutes faster when CS2 is already up to date.
- **Fixed:** A Playcast stream now follows a series to the next map instead of staying on the final scoreboard.
- **Fixed:** A highlight clip that hits a frozen game is now retried instead of uploading a still picture.

### Studio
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
- **Improved:** One Go live button starts the game feed and the show together, and the desk explains TV delay problems in a single plain line. The Studio accepts the match's own TV delay, and a pre-live match with no delay gets 115 seconds when a show picks it.
- **Improved:** Start show now sits in the desk's top bar, and the game camera controls live in their own window. The desk runs full width, Preview shows the real game, and the Program monitor has a mute button.
- **Improved:** Starting soon steps aside once it has been used, and taking Starting soon or Ending at the wrong moment asks you to confirm. The Casters scene is disabled until a caster joins.
- **Improved:** End show now also stops the game feed of a match that is still on, and warns first when this cuts off co-stream links. A studio that is on air stays in the lobby after its match ends.
- **Improved:** Replay camera problems now show in plain words instead of an endless "Getting it ready".
- **Improved:** The Game scene no longer repeats the HUD's scoreboard graphics, and the On screen settings keep only Economy. HUD pickers offer only HUDs that work, and a stream falls back to the built-in HUD when the saved default can't be drawn.
- **Improved:** The Break highlight reel now plays with sound and runs smoothly, and its caption only shows for 4 seconds.
- **Fixed:** The Studio program now shows the game picture instead of "Be right back". The camera pop-out also shows the game during a show and keeps its controls on screen at any window size.
- **Fixed:** Instant replays on newer CS2 builds no longer get stuck on "Getting it ready".
- **Fixed:** Studio's Twitch output now sends to a linked Twitch channel. Twitch broadcasts no longer show as a black box on the Watch page and match page, and a rejected Twitch app secret now says exactly what to fix.
- **Fixed:** Taking the game clears the Break countdown, and Preview stays blank while its scene is already on air. The desk also suggests a break between maps of a series, and the scene settings button keeps its size.
- **Fixed:** Studio camera tiles now show a player's roster photo, matching the stream HUD.

### Players & Teams
- **New:** The players list has a Career Level column and can be sorted by level.
- **Improved:** A new player's country is now set from their Steam profile, or else their location, instead of being guessed from their time zone.
- **Improved:** Team settings now pick the owner with player search limited to the roster. Long names no longer overflow the player search, and full-width pickers across the site now fill their width.
- **Fixed:** Layout issues in Your Teams, the bans list and the level badge are fixed.

### Discord
- **Improved:** Looking-for-team posts in Discord that no longer apply are now deleted instead of left as closed posts.

### Notifications
- **Improved:** Push notifications skip your phone while you have 5Stack open on a desktop, and skip a desktop while the site is in front of you. Ready checks and admin calls still ring every device.
- **Improved:** Read notifications older than 14 days are now cleared from the bell.

### Moderation & Support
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
- **New:** Settings › Application › Video Encoding has advanced stream quality options for match streams, the Studio program, Twitch, YouTube and other RTMP destinations: resolution, frame rate, video bitrate and audio bitrate. You can also set the bitrate of highlight and utility videos and the NVIDIA encoder preset for live streams and highlights.
- **Improved:** Live streams encoded on NVIDIA GPUs stall less after a scene change on a limited upload.
- **Fixed:** Live streams no longer show torn frames during camera pans.
- **Fixed:** Player cameras on the stream HUD keep their shape and are no longer zoomed in when boxes of different shapes, such as the side panel and the round MVP card, are on screen together. Both cameras stay live, and the horizontal HUD's narrow panel now fits a long K/D/A line and a three-digit ADR.

### Studio
- **New:** Studio has instant replays. The producer desk's Replay desk lets you pick any aired kill, watch it from any player or in slow motion off air, then send it to air. Auto replays show the round's best play in freeze time and recent big plays in tactical timeouts. A show with replays needs two GPU nodes.
- **New:** The match page has one Open Studio button that goes straight to the producer desk. On the desk, the Live monitor walks you through going live, waiting for a GPU and starting the show. A status strip with stream links under the player replaces the Streams tab.
- **New:** The Control Room is now part of Studio. The desk has a Game camera panel with player cameras, the auto-director and HUD controls. A new Studio page lists your studios and live and upcoming matches.
- **New:** Notes to casters are now a chat. Everyone shares one room, each caster has a private room with the producers, and you can see who has read your latest message. Casters can reply from the caster booth.
- **New:** Studio programs can now run on AMD GPU nodes as well as NVIDIA ones. Live streams sent straight to Twitch still need NVIDIA.
- **Fixed:** On the Studio producer desk, output rows, the countdown and the casters' status line up properly on narrow screens and phones.

### Stats & Leaderboards
- **Fixed:** In a season's Awards section, long award names and prize lists now wrap instead of overflowing. One click outside the award editor now closes both the editor and the season panel.

### Players & Teams
- **Fixed:** Daily team suggestions work again.

### Discord
- **New:** Discord Tables are now Auto Matchmaking, which keeps one 10-Man voice channel with a free seat in every region. When a region's 10-Mans fill up, the bot opens another one, up to 4 per region, and deletes the extra once it is empty. The #play board is now called the Activity.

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

Older days are in [entries](entries).
