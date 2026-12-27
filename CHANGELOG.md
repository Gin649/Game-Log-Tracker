# Changelog

Notable changes to Game Log Tracker, newest first.

## v2.1.5.6

### Fixed
- With achievements, beaten achievements or Game Details open full screen, the scroll bar of the game's profile behind it could show at the right edge, even when there was nothing to scroll.

## v2.1.5.5

### Fixed
- In Tiles, the page could jump to the top of the Library while you were scrolled down, when the first game on screen was one you had just played.

## v2.1.5.4

Brought over from the Android app (v1.4.6 to v1.5.4).

### Added
- Games that are on RetroAchievements but have no achievements yet (they show 0/? in their profile) now have Now Playing and Mark as beaten, like games that aren't on RetroAchievements. A game you mark beaten shows as Beaten in your Library, on the Beaten tab and on Game of the Month cards. If RetroAchievements adds a set for it later, its own beat takes over and yours shows as a note in the profile.
- A Game of the Month pick that isn't on RetroAchievements now matches your copy of the game when RetroAchievements lists it with no achievements, so its card shows In progress or Beaten.

### Changed
- Tapping the Achievements card at the top of a game profile opens the achievements list full screen.
- View Achievements and View Beaten Achievements open full screen instead of as a drop-down, titled "Achievements" and "Beaten Achievements".
- The app starts with much less to read: it no longer goes through all your saved data before your games show, and guides and manuals are loaded just after the first screen appears.
- Switching between Game Library, Backlog and Beaten is quicker, and so is every update: only the list you're looking at is drawn, and the others are kept ready while the app is idle.
- Game profiles open faster. The top of the profile (cover, title, progress and playtime) shows straight away and the sections below fill in a moment later. Resting the controller on a game for a moment also gets its profile ready.
- Big tile lists and the Beaten tab open and scroll more smoothly, since games that are off screen aren't drawn until you scroll near them.
- Moving through a long Library with the controller responds quicker.

### Fixed
- Games not on RetroAchievements could be added to the Backlog more than once. Add Game now shows a game you already have as "in Backlog" or "in Library" for the console picked, and it can't be added again (the same game can still be added on another console). Game of the Month cards and "Also on" in Game Details won't add a second copy either.
- In the Library, games whose playtime hasn't been looked up yet show "—" instead of a loading bar that never finished. Their playtime appears when you open the game or sort by Playtime.
- If your username had been typed with different capitals, your playtime at the moment you beat a game could be left behind under the old name. It's now moved over when the app starts.
- Neo Geo AES and Neo Geo MVS games showed as separate consoles; they're now all under Neo Geo on the console bar and in Arrange Consoles.
- The Arrange Consoles heading and Done button could be behind the clock and battery line, or the notch, at the top of the screen.
- After importing a backup from the Android app, games not on RetroAchievements could show no cover when it came from that device's own files. A cover is now looked up for them here, and the saved one is kept for the device it came from.
- The phone's Back button left an empty screen when a section of a game profile was open full screen. It now leaves full screen.

### Not brought over
- The Controls card, console boot screens, the BIOS line, default ROMs, the new emulators and the changes to Get from PC, ports, Google Drive Sync, Dim Bottom Screen, the Home button and the Help guide: they need the Android app or are about it.
- Neo Geo games split out of Arcade, and tiles as the starting view: the first needs the Android app's list of Neo Geo games, and the web app has no Cart view.

## v2.1.5.3

Brought over from the Android app (v1.4.5).

### Added
- A new menu. It fills the screen, with its sections on the left (Display, RetroAchievements, Controller, Data, Social and About) and the one you pick on the right. On a phone the sections are a list, and each one opens from there. The phone's Back button steps back through it, and with a controller L1 and R1 step through the sections.
- About has a Credits and licences page with every source the app uses and the licences of its open-source parts.
- Without a RetroAchievements account connected, the tabs now show with a note and a Connect button. The same note shows if RetroAchievements doesn't accept your login.
- A paste button beside the Web API key box fills in the key you copied.

### Changed
- Display Options is now Display. Game view is called Game Library View, and Tiles per row is greyed out unless Tiles is picked.
- The console bar always shows logos. Names show while you arrange your consoles.
- Motion no longer has a setting. It's on unless your device is set to reduce motion (Remove animations on Android, Reduce Motion on iPhone and iPad).
- Casual and Hardcore are two buttons, so you can see which one is on.
- Social, Data and About open inside the menu instead of in their own windows.
- Connecting says whether it's the username or the Web API key that's wrong. If a new login doesn't work, the one you had stays connected.

### Not brought over
- Launcher Settings, the emulator and RetroArch changes, Tile Display (Art or Cart), Game Start Animation, Google Drive sync and the Help booklet: they need the Android app or are about it.

## v2.1.5.2

### Added
- PlayStation 4 and Xbox One games now have the Play log, like PS5, Xbox Series X|S, Switch 2 and PC: add each session's date and time by hand, and the total becomes the game's playtime.

## v2.1.5.1

### Changed
- Sorting the Library by playtime is quicker after the first time: games you haven't played since their playtime was last looked up keep it, instead of being looked up again every week.

## v2.1.5.0

### Added
- Remove a game from Recently played, for one opened by mistake: hold its card (or hold the confirm button on it with a controller) and choose Remove. It stays off the list, and off the Last played card, until you play it again. Its progress and playtime stay, and nothing changes on RetroAchievements.

## v2.1.4.9

### Fixed
- With a controller, pressing down from the last-played game at the top of Last Played moves to Recently played again, instead of scrolling the page.

## v2.1.4.8

Brought over from the Android app (v1.4.2).

### Changed
- The fonts are now part of the app instead of downloaded from Google each time, so it starts faster, and the installed app shows the right fonts even offline.
- The ROM patcher loads the first time you open a game profile that can use it, so it doesn't slow down starting the app. It still works offline.
- Achievement lists, Social, Add Game results, club cards and Recent unlocks load their pictures as you scroll, so long lists scroll more smoothly.

### Not brought over
- The quicker start from remembering your ROM list, and the new emulators (Azahar RF, Peanuts Native, Kenji-NX, Citron, Eden Duo, MAME4droid, Redream, Yaba Sanshiro 2): they need the Android app.

## v2.1.4.7

Brought over from the Android app (v1.3.8 to v1.4.1).

### Added
- Move to the Android app: in About, on Android phones and tablets. One tap saves your data to Downloads (without your RetroAchievements Web API key) and downloads the Android app. Once the app is installed and set up, Last Played offers to bring your data over.
- Arrange Consoles: hold a console on the console bar to open a full-screen list, drag a console up or down by its handle, and tap the pencil to rename it. With a controller, hold the confirm button on a console to open it, press it again to pick a console up, move it with Up and Down, and put it down with the confirm button. Y renames. Library and Backlog share one order. This replaces the small row of tabs that was hard to drag.
- After an update, the menu has a "What's new" link for a week (until you tap it) that opens the changelog. About has a What's new link too.

### Changed
- PC games are under one PC console on the console bar, whether they were added as PC, PC (Microsoft Windows), Windows or DOS. Each game keeps its own platform for its art and details.
- Review scores are found for more games whose names have a part before a colon, like 999: Nine Hours, Nine Persons, Nine Doors.
- Changing console, and drawing the Library and Beaten lists, is much quicker with a big library.
- The text box the controller is on has a clear gold outline.
- On the GotM tab, L1 and R1 switch to the previous and next club.

### Not brought over
- Android ports and the Ports tab, Get from PC, the new Launcher Settings, crash reports and the other changes for emulators, ROMs and the device: they need the Android app.

## v2.1.4.6

Brought over from the Android app (v1.3.7).

### Added
- Manuals for many more games. When Games Database has no manual, ScreenScraper is checked too, which adds systems like the Game Boy Advance. Look for Alternative Manual also lists ScreenScraper's copies of the manual for other regions, and they're saved with the region in their name.
- Games Database manuals for Wii, Wii U, WonderSwan and WonderSwan Color, Neo Geo AES, DOS, Acorn Archimedes, BBC Micro and Electron, Casio Loopy, Commodore CDTV and Plus/4, Interton VC 4000 and Magnavox Odyssey.

### Changed
- If a manual found on Games Database won't download, ScreenScraper's copy is tried before showing an error.

### Fixed
- A box art you chose in the Android app from that device's own files (like ES-DE media on the Thor) no longer shows a broken picture here after importing a backup. The usual cover is shown instead, and your choice is kept for the device it came from.

### Not brought over
- Save Manager's new emulators, the ROM check for discs, Neo Geo ROM folders, manuals from ES-DE media or found by your ROM's file name, emulator setups updated without an app update, the updated Help and the Close App fix: they need the Android app's access to ROMs, emulators and files, or are for parts the web app doesn't have. The manual fixes that live in the Workers (retrying a failed Games Database answer instead of reusing it for a day, more time for big manuals) are already live for the web app too.

## v2.1.4.5

Brought over from the Android app (v1.3.2 to v1.3.6).

### Changed
- Smoother screens: tabs and lists slide in from the side you moved to, a game's profile zooms in as the page behind it zooms away (and back out when you close it), other windows fade in and out, and the page glides instead of jumping as you move with the controller. Turn it off with Display Options, Motion, Reduced. If your device is set to reduce motion, it starts off.
- The console bar has L and R at its ends, showing the shoulder buttons that change console. They light up when pressed, and you can tap them too.

### Fixed
- A game's profile opened with the controller now starts at the top, with the cover in view, instead of scrolled down to the first button.
- ROM Hacks no longer gets stuck on "Unpacking…" with 7z and rar patches on some devices. If a patch can't be unpacked, it now says so and offers the patch file to download.

### Not brought over
- Save Manager, melonDS and ARMSX2 Nightly, Close emulators after a game and Safe mode: they need the Android app's access to emulators and save files. Help isn't in the web app.

## v2.1.4.4

### Changed
- Reviews of the Game on Other Consoles starts closed and loads 5 consoles at a time with See more, so Game Details opens faster.
- Playtimes are looked up a few seconds after the app opens, so Last Played loads first and RetroAchievements isn't asked for everything at once.
- Older games' playtimes are looked up when you open the game or sort the Library by playtime, instead of all at once when the app opens.
- While you play, new unlocks are checked every 15 seconds and only the latest ones are asked for, so each check is quicker.

### Fixed
- The "RetroAchievements is busy, retrying…" popup no longer appears. When RetroAchievements is busy, the app now waits and tries again quietly in the background.
- Fewer RetroAchievements busy delays. Playtimes for your library are loaded more gently, and games are no longer looked up again on every load when nothing has changed. A lookup that fails while RetroAchievements is busy no longer wipes a game's saved playtime, and games added by hand that aren't on RetroAchievements are no longer sent to it.

## v2.1.4.3

### Changed
- RetroAchievements' Achievement of the Week moved from the GotM tab to Last Played, between the Achievement Tracker and Recent unlocks, with its game shown as a card like the clubs' (+ Backlog, progress, Beaten or Mastered). It's hidden when there isn't one, and the GotM tab now has just the four clubs.

### Fixed
- Long patch names in ROM Hacks now show in full instead of being cut off.

## v2.1.4.2

### Changed
- The five tabs always fit on one row. On a small screen like the Thor's bottom one, or with a larger text size, their text gets just small enough to fit; when they already fit, they're left as they are.

### Added
- ROM Hacks can now open patches packed in 7z and rar files, as well as zips (many N64 hacks come as 7z). A ROM kept in a 7z or rar can be patched too. The unpacker is only downloaded (about 0.5 MB) the first time you open a 7z or rar, so the app itself stays the same size.
- A downloaded patch is recognised by what's inside the file, not its name, so a zip, 7z or rar is opened whatever it's called.
- The README credits libarchive.js (MIT), which the 7z and rar unpacking uses; its licence is in the licences folder.

## v2.1.4.1

Game of the Month, Currently playing, Social and more, brought over from the launcher.

### Added
- GotM tab, after Beaten: a tab for each club (Gin649's GotM, PRGC, RH GotX and Club Retro, plus RA AotW for RetroAchievements' Achievement of the Week, with whether you've earned it) with the games it's playing now, when each one ends, where you are with it (Backlog, In progress, Beaten or Mastered), and + Backlog for the ones you don't have yet. Picking a game opens its profile, adding it to your Backlog first if you don't have it. Games that aren't on RetroAchievements (like a PC pick) can be added too. The club's Discord link opens in a new tab or the Discord app. PRGC's games and votes come straight from its website, and the club list is shared with the Android app, so picks change without an app update. The clubs are looked at again every 30 minutes (and when you open the tab after that), and the progress on each card follows your Library. The last copy is kept, so the tab still shows when you're offline.
- Currently playing at the top of Last Played: the game you're playing (or last played) with RetroAchievements' live status for it. While you play, that game's profile shows the same line.
- Last Played keeps up while you play: when RetroAchievements shows you're in a game, the app checks for new unlocks every 10 seconds while it's on screen. A new one updates the game's count, percentage and award everywhere, Recent unlocks, the Achievement Tracker and your points.
- Set in Development: the profile of a game with no achievements yet shows a badge when someone on RetroAchievements is making a set for it. Tap it to see who, when they started and how long their claim runs.
- Social in game profiles, under ROM Hacks: the people you follow and how far they are in the game next to you, with who has beaten or mastered it and when, counted in hardcore or softcore like the rest of the app. It only loads when you open it, so profiles open as fast as before.
- Revised sets: when RetroAchievements adds achievements to a set you've beaten or mastered, the game gets a teal asterisk in the Library, Backlog and Beaten tab, and its profile says how many are new. Your award stays. Every game you've beaten or mastered is checked once in the background, slowly, and again only when its set changes.
- Saved guides and manuals in the Data window: every guide you imported and manual you downloaded, with its size, biggest first, so the ones you no longer need can be deleted in one place.

### Changed
- Recent unlocks on Last Played shows your three newest; More shows the rest.
- Backups are much smaller: they leave out guides you imported and lookups the app can fetch again. The note under Download backup in the Data window says what's left out.
- The controller's highlight stays where it was when Currently playing or the GotM tab redraws, instead of jumping back to the top.
- On a phone the five tabs share the row so they all fit.

### Fixed
- Game Details and the box art picker no longer show the description or cover of a different game with the same name on another console.
- Your playtime when you beat a game and the Achievement Tracker's year could be split in two when your username was typed with different capitals. They're now kept under one name, and the two copies are merged the first time the app starts.

### Not brought over
- The launcher's ROM check under Play, its Resume button and its own box art and playtime fixes, since they need ROMs or a running game on the device. The arcade box art fix lives in the RA proxy Worker, which both apps share, so the PWA gets it once that Worker is deployed.

## v2.1.4.0

The new floaty look, game profile and Game Details, brought over from the launcher.

### Added
- New look across the whole app: cards, buttons, tiles and menus are raised and float off the page with soft shadows.
- New game profile layout: the top of a profile fits on one screen for a "beaten" screenshot. The cover is on the left with its review score. Beside it are the title and console, a BEATEN or MASTERED badge with the date, your achievements and playtime, then the genre, release date and publisher. Wide covers, like most SNES and N64 boxes, are shown larger with the title and status beside them.
- Game Details redesign. Full screen, the title becomes a lit marquee across the top. Then a small cover with the genre, game modes, developer, publisher and NA/EU/JP release dates; how many people have played, beaten and mastered the game on RetroAchievements; average playtime; and About, always open, with a screenshot and the manual button.
- Reviews of the Game on Other Consoles: every console the game came out on, each with its review score. The best-reviewed version says BEST, and a yellow RA badge means it has achievements there. In Library opens a version you have; + Backlog adds one you don't.
- Other games in the same series: at the bottom of Game Details, closed until you open it. Each game shows the console it first came out on and its year, with In Library or + Backlog.
- Many more consoles are recognised for RA badges, including Arcade, PC Engine, Virtual Boy, MSX, WonderSwan, Neo Geo Pocket and Amstrad CPC.

### Changed
- In tile view, up and down on the controller stay in the same column.
- A long game title gets smaller to fit instead of breaking in the middle of a word.
- Marking a non-RetroAchievements game as beaten unticks Now Playing; the game stays in your Library marked Beaten.
- Pinching only changes how many tiles show; the page itself no longer zooms. Guides keep their text size buttons and manuals their zoom buttons.
- In full-screen Game Details and achievements, the D-pad moves between that screen's buttons and the right stick scrolls it.
- New Discord invite link in About and the README.

### Fixed
- In the first row of tile view, left and right on the controller jumped to the search bar instead of the next game.
- Moving down from a search result's tick box on Add your game(s) works again.

## v2.1.3.9

The controller keyboard, the new Add your game(s), review scores from more sites and one game per row, brought over from the launcher.

### Added
- Controller keyboard: press B on any text box, or X to jump to the Library or Backlog search, and a console-style keyboard opens at the bottom of the screen in your theme's colours, the same as the launcher's. D-pad to move, B to type, A to delete, X for space, Y for capitals, R2 for symbols, L1/R1 to move the cursor and Start to search. Hold B on a letter (or press and hold it on the screen) for its accents, like the é in Pokémon. Touch works too, and tapping a text box still opens your device's own keyboard. Buttons are named as printed on AYN and Retroid handhelds; with A and B swapped in Controller settings, so are A and B here.
- RA tag: when you search Any console/system, results on RetroAchievements for the chosen console get a gold RA tag and are added with their achievements straight away.
- More review sources: the review score now averages IGDB's critics and players, ScreenScraper and, for PC games, Steam players. Every source counts the same, and a source with fewer than 5 votes is left out.
- Tap the review score to see each source's score and number of votes, with a Look up again button. A score based on only a few reviews is marked with a *.
- One game per row: pinch the Library or Backlog tiles down to a single game per row, centred. Left and right on the controller go to the previous or next game.

### Changed
- Add game is now Add your game(s), and fills the screen. Game title comes first, then Which console?, and Other system is now Any console/system.
- You stay on Add your game(s) after adding a game, with your search still there. Added games are ticked and greyed out, games you already have say in Backlog or in Library, and the Search button becomes Clear search.
- Back clears a search first, on Add your game(s) and in the Library and Backlog tabs.
- A highlighted yellow button now has a light ring and a gold glow, so it's easy to see what's selected.
- The Nintendo theme uses the Pixelify Sans font, sized to read like the other themes.
- Review scores are looked up for the game's own console, so a game released on more than one system gets that system's score.
- Controller: up from a game no longer jumps past the rows pinned at the top of the page to the search bar, and up and down on the console row leave the row instead of stepping between blades.
- Playtimes for the whole library load more gently. When RetroAchievements limits how fast it answers, they wait and try again, and whatever you are opening goes first.

## v2.1.3.8

Achievement tiles, full screen and a condensed search bar, brought over from the launcher.

### Added
- Achievement tiles: a button next to Reorder switches achievements and beaten achievements to a tile view. Pinch to change how many fit in a row; at 3 per row each tile also shows its name and points. Tap a tile to see its name, unlock time and description. Tiles keep your custom order and can be dragged to reorder, and unlocked tiles have a gold frame for hardcore and teal for casual. Tile view stays on for every game until you switch back.
- Full screen: achievements, beaten achievements and Game Details have an expand button to fill the screen. The Beaten or Mastered pill shows on the right, and Locked is hidden when nothing is locked. Back, Escape or the shrink button leaves full screen.

### Changed
- The Library and Backlog tabs have one condensed bar (search, its button, then the count), so more games fit on screen.

### Fixed
- Review ratings are found for games listed with the owner's name in front, such as Disney's Darkwing Duck.
- Playtime no longer drops to zero when RetroAchievements can't be reached.

## v2.1.3.7

### Added
- On Android, a one-time pop-up introduces the Android app, Game Log Tracker DS Launcher, with its main features and a download link. It shows once and doesn't come back after you close it. It never shows inside the Android app.
- About now has a link to the Android app.

## v2.1.3.6

Console logos, pinch to resize and an Achievement Tracker, brought over from the launcher.

### Added
- Console logos: the console row now shows each console's logo in place of its name, and the row is taller to fit them. A console with no logo keeps its name. Display Options has a new Console bar choice to go back to names.
- Pinch to resize: on a touch screen, pinch anywhere on the Library or Backlog in tile view to change the tiles per row. On Beaten by Year the covers go from 2 to 10 per row. Spread two fingers for bigger, pinch them together for smaller. Your choice is remembered.
- Last Played has an Achievement Tracker: the points you earned and the achievements you unlocked in the last 24 hours, 3 days, week and month, and in the current year. It follows the mode you are in, casual or hardcore. The first time, it takes a moment to fill in.

### Changed
- Tiles per row in Display Options now goes from 2 to 6.
- Pinching on the tabs no longer zooms the whole page. Game details, guides and manuals still zoom.
- Last Played: Recent unlocks now shows your last 10.

### Fixed
- Games added by hand for Xbox Series X|S were split over two console tabs when the console's name had been saved two ways. They now share one tab.

## v2.1.3.5

The console row becomes a ring of blades, the tables sort and fit better, and a round of fixes from the launcher.

### Added
- Backlog table: the Game and Achievements headings now sort (Achievements is most points first, then least). Achievements shows the set's points as well, as in 37 / 450 pts. The System column only shows under All.
- When a game you track by hand becomes a RetroAchievements entry, it keeps what it had: its profile shows Playtime before RetroAchievements (from its play log), and a game you had already beaten gets an asterisk beside its name with the date you beat it.

### Changed
- The console row in the Library, Backlog and Beaten by Year is now a ring of blades. The console you are on sits in the middle with its full name, the two on each side show a short name, and the rest are slivers, so every console fits without scrolling. Tap a blade, drag the row sideways or use L1 and R1, and it wraps from the last console back to All. Holding a console still opens reorder and rename.
- Game Library table: the headings now sort in a set order. Game goes A to Z, then Z to A, then back to the usual order with recently played on top. Award goes mastered, beaten, in progress, then the reverse. Playtime goes shortest first, then longest. Last played goes newest first, then oldest. Games with nothing to sort by (never played, no playtime yet) stay at the bottom.
- Game Library table: dates are shorter (Nov 7/26), only a game's name runs onto a second line, and the Award column is left out while Hide Beaten is on.
- Games on a console with a play log show that time in the Playtime column and on their tile.
- The Library and Backlog open and scroll faster. Covers load as they come into view, not all at once, and a list that is already on screen is no longer rebuilt after every sync.
- Searching the Library or Backlog redraws the list a moment after you stop typing, not on every letter.
- Backups are smaller: lists that can be downloaded again are left out, and so are base ROMs remembered for the ROM patcher (pick the ROM again after restoring). Older backups still restore.
- Controller: moving up and down through your games no longer lands on a game's ✕ (remove) button, so pressing confirm opens the game. In a list, press right on a game to reach its ✕ and left to go back. In tile view the ✕ is now for touch only.

### Fixed
- Libraries with more than 500 games on RetroAchievements now load in full. Games past the first 500 were missing from the Game Library and Beaten. The Social tab shows all of a friend's beaten games as well.
- Beaten games with no playtime from RetroAchievements now show Time to beat (first unlock to last), as intended. They were being estimated as if still in progress.
- Mark as beaten fills in today's date, and the backup file is named with today's date. In the evening both could carry tomorrow's.
- Beaten dates and release dates no longer show a day early, and a game beaten on January 1 no longer lands in the year before on Beaten.
- The Backlog no longer stays on Loading when the library can't be reached.
- Game and achievement names with characters such as quotes, & or < now show correctly in the lists and profiles, and nothing written into one can run inside the app.
- An IPS patch that changes the byte at one particular spot (offset 0x454F46) is now applied in full. The rest of the patch was skipped before. An IPS patch whose download was cut short is refused, not applied in part.
- A patched ROM is no longer reported as not matching RetroAchievements when it does. SNES ROMs with a copier header, and Famicom Disk System, Nintendo DS, Atari Lynx, Atari 7800 and PC Engine games, are now checked the way RetroAchievements checks them.
- Opening a very large file in ROM Hacks (a 3DS game, for example) no longer stalls or closes the tracker. A file over 1 GB is not read in, and a message says so.
- A patch packed in an archive that has no download address no longer offers a Download button that goes nowhere.
- Reading a long manual no longer uses more memory with every page. Pages you have scrolled well past are let go and drawn again when you come back.
- A manual that has moved on Games Database is looked up again. Download manual kept failing.
- The guide reader keeps your place when you close it right after scrolling.
- A game title with & or < now shows correctly in the Game Guide panel's GameFAQs link.
- Social: a person's page no longer jumps back to the top when the rest of it loads.
- Box art picker: when a cover source can't be reached, the covers are looked up again next time. The shorter list was kept for a month.
- Pulling to refresh a game you track by hand no longer asks RetroAchievements about a game it has never heard of.
- Controller: sorting by a heading keeps the highlight on that heading, left and right step along the headings, and moving down into a grid of tiles lands on the first tile at the left.

## v2.1.3.4

A screenshot in the game's About.

### Added
- In a game's profile, the About section now always has a See more button (it used to be Read more, and only on long write-ups). Tapping it opens the rest of a long write-up and shows a ScreenScraper screenshot of the game under the text. Games with a short write-up, or none, get the button too. The screenshot is only looked up the first time you tap See more, never when the profile opens.

## v2.1.3.3

Choose your own box art.

### Added
- In a game's profile, tap the cover to see it full screen, then swipe left or right (or use the arrows) to browse other covers for that game: ScreenScraper's regional covers (USA, Europe, Japan and so on), IGDB's cover, and the one the app picked. Press Use this one to keep it. Automatic goes back to the app's own choice. It works for every game, RetroAchievements or not, and your choice is saved on your device and in your backup. The other covers are only looked up when you first swipe, never when a profile opens. Pinch and double-tap zoom work as before, and swiping is off while zoomed in.

## v2.1.3.2

A play log for consoles with no emulator.

### Added
- Play log for games on PlayStation 5, Xbox Series X|S, Nintendo Switch 2 and PC, which have no emulator to count your time. In the game's profile, open Play log and add each session with the date you played and the time in hours and minutes. Edit or delete a session at any time. The total becomes the game's Playtime, and the newest session date puts the game in Last Played, so an older session doesn't push it above games you played more recently. Logging your first session ticks Now Playing for you, which moves the game from the Backlog to the Library.

## v2.1.3.1

Bigger icons on Beaten and a scroll hint on the console row.

### Changed
- Beaten: the game icons are bigger (72 instead of 48) and sit closer together, so you can see more of your games at once.

### Added
- A small arrow appears at the right of the console row (Library, Beaten and Backlog) when there are more consoles to scroll to, and goes away once you reach the end.

## v2.1.3.0

ScreenScraper and new logos.

### Added
- Game descriptions now come from ScreenScraper first, then IGDB. They are asked through my Worker, which holds the ScreenScraper account, and remembered on your device, so a game is only looked up once.
- Box art in a game's profile now comes from ScreenScraper first, then the picture RetroAchievements or IGDB gave it. Games ScreenScraper doesn't have, and ROM hacks, keep their own picture. The same lookup also supplies the description, so each game is only asked for once.
- New Nintendo, Playstation and Xbox theme logos in the header.

### Fixed
- A game could show the box art of the same title on another system (Dr. Mario on NES showed the Game Boy box). The lookup now only accepts a match on the same system, and any earlier saved lookups are discarded.

### Changed
- The Game Log Tracker logo in the Retro theme is bigger, so it looks as large as the console logos.
- The tabs (Last Played, Game Library, Backlog, Beaten) have more room, so the controller's square no longer covers the words.

## v2.1.2.9

Themes, IGDB and Social changes from the DS Launcher app (1.1.0 to 1.2.0).

### Added
- Themes, under Display Options: Retro (the original look), Nintendo, Playstation and Xbox. Each one has its own colours, font and header logo, and the choice is remembered.
- Social: each person's last game shows how many achievements they have in it, and Recently beaten or mastered lists their latest awards.
- Game Details: games not on RA now show IGDB's time to beat and 100% figures, and a description from IGDB.

### Changed
- In Game Library and Backlog, All now stays pinned at the left of the console row while the other consoles scroll beside it, so it never moves around or scrolls out of view.
- RAWG is gone. Ratings, descriptions and Add a game searches now all use IGDB through my Worker, and the RAWG key screen is removed. Any saved RAWG key is deleted.
- Add a game waits longer for a search and retries once, so a slow answer no longer ends in an error.
- Game Details opens faster, and the Download manual note is gone.
- Social: points follow the casual/hardcore switch, a person's details load only when you tap them, and recent unlocks show the latest 5.
- Controller: in a game profile, Up and Down follow the left edge (Play, then Play port, and so on) instead of the buttons beside them.

### Fixed
- The theme fonts now apply everywhere. The Nintendo, Playstation and Xbox fonts were only reaching part of the app because many texts had their font fixed.
- A rating lookup that failed is no longer remembered, so the badge tries again instead of staying empty.
- Texts that still mentioned RAWG now say IGDB.

## v2.1.2.8

Styles from the DS Launcher app (1.1.0 to 1.1.2).

### Added
- Display Options, Game view: choose List View (the default) or Tile View for the Game Library and Backlog. Tile View shows the Last Played style tiles, with the three most recent first and the rest A-Z, and you can set 3, 4 or 5 tiles per row.

### Changed
- Easier navigation: the tabs, console row, search bar and column headings now stay in place while the list scrolls, and the controller moves through them more naturally. On the controller, left and right on the tabs and on the console row switch tab or console straight away.
- Console chips no longer show a name cut in half at the edge, and the console you are on is always in view, including the last one.
- Pull to refresh needs a shorter pull, starts only near the top edge, and its bar is smaller.

## v2.1.2.7

Styles, headings and behaviour brought over from the DS Launcher app (1.0.6 to 1.0.8).

### Added
- Reorder and rename the console tabs. Hold a tab in Game Library or Backlog to start, then drag a tab to move it, tap it to rename it, and press the teal OK button to finish. Game Library and Backlog share one order, and Beaten uses your names. Your order and names are remembered.
- Game Library now labels its two groups. The three games you played most recently sit under a gold RECENTLY PLAYED heading, and the rest are under ALL GAMES A–Z. This applies to the default A–Z sort without a search.

### Changed
- The tabs are now Last Played, Game Library, Backlog and Beaten. Overview is now Last Played and Beaten by Year is now Beaten.
- Game Library now opens sorted A–Z by name.
- The console tabs in Game Library and Backlog no longer show a game count, except in Beaten. The count beside the heading now reads, for example, (35 games), in bold gold.
- Headings are bold, as are the years in Beaten. Hide beaten is now Hide Beaten.
- The menu entries alternate gold and white. Text size is now inside Display Options, and the controller settings are under Gamepad Config.
- Only one section is open at a time in the menu, and the section you open scrolls to the top so you can see all of it. The menu scrolls if it is taller than the screen.
- Only one section is open at a time in a game profile. Opening ROM Hacks closes Game Guide, for example.
- In a game profile, Back now closes the open section first (achievements, guides, ROM hacks and so on). Pressing it again closes the profile. This works with the Back button, the back gesture and the controller's B button.
- On the controller, the tab buttons and the console buttons wrap around. Going past the last one returns to the first, and going back from the first goes to the last. The help text now calls the refresh button Y (the left button, the same one as before).

## v2.1.2.6

### Changed
- Social now fills the whole screen instead of a small window, so it is easier to read.
- Search in the guide reader no longer runs while you type. Type the full word, then tap the new → button beside the search box (the keyboard's search key works too). Previous and Next appear below the box once you search, to go through the results. Editing the word clears the old results until you search again.
- Manuals no longer have a Save PDF button, since the PDF is already saved in your storage folder.

## v2.1.2.5

### Added
- Controller support now covers handhelds whose controls arrive as keyboard keys (arrow keys, Enter, Esc, Page Up and Page Down) as well as ones that show up as a gamepad. Gamepads that don't use the browser's standard layout are accepted too, using the standard button numbers as a best guess.

### Fixed
- The controller highlight no longer depends on the browser reporting the page as focused, which some Android browsers don't do reliably.
- The controller highlight on menu items, table headers and section headings is no longer cut off at the edges.
- Opening a game with the controller no longer switches the app to fullscreen. Fullscreen on the first touch works as before.

## v2.1.2.4

### Added
- Controller support. Connect a gamepad to your phone, tablet or computer and press any button, and a gold highlight shows where you are. The D-pad or left stick moves it, A opens what's highlighted and B goes back, the right stick scrolls, Select opens the menu, and X refreshes. L1 and R1 switch the console filter, and L2 and R2 switch tabs. Touching the screen hides the highlight again, so touch works exactly as before. A Controller section in the menu can swap A and B. It works with controllers your browser reports with the standard layout, in Chrome, Edge and Firefox, and only while the page is in front.

## v2.1.2.3

### Added
- Game profiles can now filter the achievements list to the ones you haven't unlocked. A Locked button sits next to Missable above the list, shows how many are left, and remembers its setting. It follows the Casual/Hardcore toggle and can be combined with Missable.
- Game Details now shows Your Time in teal on the Time to Beat and Time to Master boxes once you have reached that point in a game. It follows the Casual/Hardcore toggle. RetroAchievements doesn't report these times, so for games you beat or master from this update on, the app saves RetroAchievements' playtime the first time it sees the new award (pull to refresh after a session to capture it promptly). For earlier games the beat time is estimated from your unlock dates and scaled to your real playtime, and is marked with ~. Master time uses your tracked playtime when RetroAchievements has it.

### Changed
- The dashboard now opens instantly with your last saved profile, recent games, unlocks and library, then updates in the background once RetroAchievements responds. If a refresh fails, what you were looking at stays on screen.
- Achievement lists are now saved on your device. Opening a game's achievements after a reload no longer needs a new request, and subset details fill in sooner.
- A saved game is re-checked as soon as its unlock count changes. Games you haven't played in a few days keep their saved data for up to a week instead of 12 hours.
- Backup files no longer include saved RetroAchievements data that is rebuilt automatically, which keeps them much smaller. The saved beat and master times are still included, since they can't be rebuilt.

## v2.1.2.2

### Added
- Game Details now ends with a Manual section for systems Games Database covers. Tap Download manual and the PDF is found, saved on your device, and opened in a built-in reader with zoom. After that it works offline, and you can Save PDF or Remove it from the same place. If the scan is the wrong language or region, Look for Alternative Manual searches the game's related systems (Genesis and Nomad, for example), swaps the saved PDF for another one, and repeated taps cycle through what it found.

## v2.1.2.1

### Fixed
- The Casual/Hardcore mode is now remembered. Previously it dropped back to Casual after tapping Update app or reloading.

## v2.1.2.0

### Changed
- Achievements with no custom order are now listed with the most recently unlocked first, followed by the ones you haven't unlocked. This applies to a game's list and its subsets, and follows the Casual/Hardcore toggle. A saved custom order still takes priority.

## v2.1.1.9

### Added
- Game profiles have a new Game Details section, above View Achievements. It shows the average time other players take to beat and to master the game, from RetroAchievements, for the mode you're in (casual numbers in casual mode, hardcore in hardcore mode), and a write-up of the game from RAWG with a Read more toggle. It loads when you open it, and a section with nothing to show is left out. Games you added by hand get the same section with just the RAWG write-up, since they have no RetroAchievements playtime.

## v2.1.1.8

### Added
- Game Library has a "Hide beaten" button next to the search box. It hides beaten and mastered games (for the mode you're in) so you only see games in progress, updates the System chip counts to match, and is remembered between visits.

### Changed
- The review score badge now averages RAWG's score with IGDB's critic and user ratings into one number, out of 100 like before. Whatever is available is used, so a game with only one source still shows that score. Needs the updated Worker with the IGDB route.
- Games with no review score show "NR" instead of "N/A".

## v2.1.1.7

### Added
- Holding a Beaten by Year tile shows the game's title above it, since phones have no hover. Tapping still opens the game.

### Changed
- Casual and hardcore mode are now fully separate for Beaten and Mastered. Casual mode shows only casual awards, and hardcore mode only hardcore ones. A game you beat or mastered in hardcore no longer shows a Beaten/Mastered pill, a Beaten by Year entry, or a count in "started games beaten" while in casual mode, and the "(HC)" suffix is gone.
- Beaten by Year tiles are simpler: the Beaten pill and the cut-off title are gone, and Mastered games get a small pill on the bottom of the icon. Tap a tile to open the game.
- Manually added (non-RA) games now use RetroAchievements' name for their system when it has one (RAWG's "NES" becomes "NES/Famicom", "Genesis" becomes "Genesis/Mega Drive", and so on), so they group under the same System chip as your RA games. Games you added earlier are renamed the next time the library loads. Platforms RA doesn't cover, like PS4 or Switch, keep their RAWG names.
- The System lists in Add Game and "Link to RetroAchievements" only show systems RetroAchievements officially supports. Consoles it doesn't (PS3 and the like) are added through "Other" instead.
- In Add Game, "Other system (not on RetroAchievements)…" is now at the top of the System list instead of the bottom, and it is selected by default, so adding a non-RA game only needs a title.

## v2.1.1.6

### Fixed
- The Back button (and back gesture) inside a game profile now closes the profile, like swiping it away, instead of leaving the app.

## v2.1.1.5

### Added
- Display > Standalone mode. Keeps your phone's system bars, including the bottom navigation bar, visible instead of going fullscreen. It is off by default, so the app opens fullscreen on the first tap as before. Switching it on leaves fullscreen straight away, and switching it off goes back in.

### Changed
- `manifest.json` now says `standalone` instead of `fullscreen`. The app asks for fullscreen itself on the first tap (unless Standalone mode is on), which is what lets the new option work. If you installed the app earlier, reinstall it (or wait for Android to refresh the install) so it stops forcing fullscreen from the manifest.

### Fixed
- Pulling down to refresh inside a game profile no longer closes the sections you had open (View Achievements, Game Guide, Subsets and so on). They stay expanded after the refresh.

## v2.1.1.4

### Fixed  
- Subset rows show their progress before you open them, e.g. "19/19 achievements · 100% · 50 pts", and keep that format once opened (it used to switch from "19 achievements" to "19/19 earned"). They also follow the Casual/Hardcore toggle while still closed.

## v2.1.1.3

### Added
- RetroAchievements Guides, in a game's Game Guide panel directly below the GameFAQs Archive download. "Find on RetroAchievements Guides" looks the game up in the guides wiki that RA set developers write (github.com/RetroAchievements/guides), lists the pages that match its title and console, and saves the one you pick to your device. There is also a search box over every guide in the wiki, for games whose guide uses a different name, and a "GitHub ↗" link on each result to open the page itself.
- Saved RA guides open in the same reader as the others, with search, bookmarks and text options. Their table of contents links jump within the guide, and the list shows them as "RA GUIDE".
- `tools/build-ra-guides-index.mjs` builds `ra-guides-index.json`, the list of guide pages in the wiki. The scheduled GitHub Action (now "Build RA indexes") refreshes it every day next to the RAPatches index.

### Fixed
- Social opens much faster. The list is saved on your device, so it shows straight away with everyone's last known status and updates behind it, instead of starting from a blank list every time. A refresh now only re-checks people who were active in the last day, plus anyone whose saved status has gone stale (15 minutes for people active this month, 2 hours for everyone else), instead of every person. The Refresh button still re-checks everyone. Statuses also load six at a time instead of four, and a failed refresh keeps the old status instead of blanking it.
- Game Library's "Last played" now matches Overview. It used to show only the date of your last achievement unlock, so playing a game without unlocking anything never moved it up. It now uses whichever is newer, the unlock or the actual last play.

### Changed
- App updates download much less. The update check now asks the server which files changed and only downloads those, instead of re-downloading the whole app (about 700 KB) every time.
- Links inside HTML guides no longer navigate the app away. `#section` links scroll the reader, and web links open in the browser. This applies to imported HTML guides too.
- Importing an HTML guide now also removes iframes, objects, embeds, forms, and `data:` links, on top of the scripts and event handlers it already removed.

## v2.1.1.2

### Added
- Subsets, a new section in a game's profile under View Beaten Achievements. It only appears for games that have RetroAchievements subsets, and it lists all of them, whether you've played them or not. Each subset opens its own achievement list with the same Reorder and Missable Only options, and you can export and import a custom order for it like the main list.
- Beaten and Mastered games on the Overview now have a small label on the corner of their box art.

### Changed
- Subsets no longer show up as separate games in Overview and Game Library. They're in their base game's profile instead.

## v2.1.1.1

### Added
- Swipe left or right on a game's profile to go back to wherever you opened it from (Overview, Game Library, Beaten by Year or Backlog). It ignores swipes that start in a text field, the video player, a sideways-scrolling list or while reordering achievements, and when the page is zoomed in.
- Display, a new item in the menu between Text Size and About. It has an option for a clock and battery readout at the top right of every screen, including the game profile and the guide reader. The battery shows as four pixel hearts that empty as it drops to 75%, 50%, 25% and 5%, with the time next to them. It works in Chrome and Edge on Android and Linux, and it's off by default.

## v2.1.1.0

### Changed
- Split the app into separate files. The scripts now live in `js/`, one per feature, and the stylesheet is in `css/`. Behavior is unchanged.
- Cleaned up the comments throughout the code.
- Updated the service worker's cache list for the new file paths.

## v2.1.0.1

### Changed
- Pull down to refresh now works on a game's profile page too. It reloads that game's profile and refreshes the data behind it.

## v2.1.0

### Added
- Social, in the menu above Data. It lists the people you follow on RetroAchievements with their avatar, what they're playing, their rich presence status, and when they were last active ("Playing now", "3h ago"). People playing right now come first, then everyone else by most recent activity.
- Tap someone in Social to see what they've unlocked in the last 14 days (tap an unlock for its description) and a link to their RetroAchievements profile.
- Social has a Refresh button and a link at the bottom for finding more people to follow.
- Every achievement in a game's list has a small teal RA button, sized to match the description text, that opens that achievement's page on RetroAchievements, where the comments and discussion are. It's hidden while reordering.

### Fixed
- The points column in the achievement list is a fixed width now, so one, two and three digit values line up and the RA button sits in the same place on every row.

## v2.0.9

### Added
- Multiple guides per game. The Game Guide panel keeps every guide you save for a game instead of replacing the last one. "+ Add another guide" lets you download, paste or import more.
- Each saved guide shows how far through it you are, for example "42% read". PDF guides don't show a percentage because the browser's own viewer handles them.
- Guides can be renamed with a Rename button on each row, so several guides for one game don't all show up as the game's name.txt. Enter saves and Escape cancels.
- An About section at the bottom of the menu with the app version, links to GitHub and Discord, a contact email, and credits.

### Fixed
- Guides saved before multiple guides existed couldn't be opened or removed. They now open, rename and delete like any other guide, and there's nothing to re-import.
- Guide names containing quotes or angle brackets could break the guide list. Names are now escaped.

## v2.0.8

### Added
- RetroAchievements requests now go through a Cloudflare Worker proxy I host, and only fall back to the public proxies if it's unavailable. This is more reliable than using the public proxies alone.
- A custom achievement order can be shared as a file. Export it from a game's achievement list, send it to a friend or post it on a forum, and they can import it into the same game on their own device.

### Changed
- In a game's profile, the completion date next to Beaten/Mastered is teal and the "Your progress" value is gold, to match the profile's other colors.

## v2.0.7

- The game profile shows the date beaten next to the Beaten badge, in the format Sep 02, 2026.
- Fixed: some hacks listed the same patch twice, and the "Official — linked by RetroAchievements" copy failed with a NetworkError. Each patch now appears once and official patches download correctly.
- The app remembers the folder your ROM came from, even when the ROM is loaded with "Remember this ROM". The "Save Patched ROM…" dialog opens in that folder. This works in Chrome and Edge. Firefox and Safari save to their default Downloads folder.
- The "What does it do?" link finds more hacks on romhack.ing. It removes "-Hack" from the name, splits run-together names into words (KirbysHalloweenAdventure becomes "Kirby's Halloween Adventure"), and restores the apostrophe in possessive names.

## v2.0.6

### Added
- Search YouTube walkthroughs. Every game profile has a Search YouTube button.
- "Find a walkthrough" opens a YouTube search for the game's title and console, with a hint on copying the link using Share, then Copy link.
- Paste as many YouTube links as you like. They're saved per game with thumbnails and titles.
- Tap a saved link to play it in the built-in player, which can go full screen.
- Saved links are included in Data backups.

## v2.0.5

### Added
- Missable achievements show a gold "!" badge in a game's achievement list, like RetroAchievements' own site, plus a "Missable Only" filter to narrow the list to just those.
- Achievements can be reordered in a game's profile by dragging or with the arrow buttons. Your order is saved per game and included in Data backups.

### Fixed
- Sync could feel slow right after this update if several backlog games turned out to already have real progress. They now move to the Library in one batched update instead of triggering a full re-render for each one.

## v2.0.4

### Added and Changed
- Backlog games move to the Game Library faster. The per-game request that already runs in the background for every game, Backlog ones included, now moves a game as soon as it sees real playtime or achievements, instead of waiting for RetroAchievements' slower bulk completion progress endpoint to catch up.
- Adding a non-RA game (PS3/PS4/PS5, Steam/PC, Xbox and so on) no longer asks you to type a console name. You pick from a platform dropdown taken from that game's RAWG data, so the same platform is always spelled the same way across custom games.
- Add Game can add several RetroAchievements games at once. Check off multiple results from a search (your selections stay across new searches), then add them all with "Add selected".
- Sorting by name in Game Library and Backlog now ignores leading RA tags like ~Hack~ and ~Homebrew~.
- The Award column in Game Library is sortable: beaten games first (alphabetical), then in-progress (alphabetical). Click again to reverse the order.

## v2.0.3

### Added and Changed
- New Backlog tab for games you've added but haven't played yet, separate from the Game Library. The tab order is now Overview, Game Library, Beaten by Year, Backlog.
- The "+ Add game" button moved from Game Library to Backlog.
- RetroAchievements games move from Backlog to Game Library on their own once RA shows real progress.
- Non-RA (manually tracked) games get a "Now Playing" checkbox in their profile. Checking it moves the game to the Game Library. Checking "Mark as beaten" also turns on Now Playing and saves the date to Beaten by Year.
- Backlog shows "Not on RA" instead of a blank dash in the achievements column for non-RA games.
- Non-RA game profiles have a "Link to RetroAchievements" panel. Search RA and convert the entry into a real RA-tracked game, with an achievement progress bar, if it turns out to be on RetroAchievements after all.

## v2.0.2

### Added and Fixed
- A button in the game profile that searches the GameFAQs cheat database.
- Playtime is more accurate and loads the most recent games first.
- Fixed a bug that stopped new updates from caching.
- Updates apply automatically the next time the app is opened after being closed.
- If the app is left idle and an update is available, a dot appears on the menu bar to prompt the update.
- Small style changes. Guides have a retro theme, and you tap Aa to switch themes.
- Mouse controls for scrolling the console chips on the PC version.

## v2.0.1

### Added
- A romhack.ing link in the ROM Hacks menu that goes to more details about the hack.

## v2.0: Big update

### Added and Changed
- GameFAQs Guide Reader.
- ROM Hacks. The list shows every matching hack for the loaded game in a scrollable panel.
- App-wide text size from 80% to 160% in 10% steps, in the menu. It's saved between visits and box art isn't affected.
- Reorganized the code into separate files with section headers for easier navigation. Same functionality.

### Fixed
- The ROM Hacks list no longer shows hacks for unrelated games (for example Super Metroid hacks showing up while browsing Super Mario World). Unverified (IPS/zip) patches are now filtered to ones that share the game's title or sit in a folder named after it.

## v1.0: Initial release

- Overview dashboard: profile stats, recently played games, recent unlocks.
- Game Library: every RA game played, searchable and sortable, with progress and playtime.
- Beaten by Year view.
- Casual / Hardcore toggle across all stats.
- Manually tracked (non-RA) games through RAWG, with optional RAWG rating badges.
- Installable PWA with offline support through a service worker.
