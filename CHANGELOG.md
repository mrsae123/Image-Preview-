# Changelog

All notable changes to Image Preview are documented here. Dates are approximate to when each version was built.

## v3.1.1
- Note: v3.0.0 and v3.1.0 were test builds that were never released. Everything in them is included here, on top of v2.31.3.
- New: **Character Library (beta, off until you switch it on).** Turn on **Character Library (beta)** in the plugin's settings and a **Character Library** button appears in the panel. It opens at once and shows the characters of the open chat. To reach any other character in Tavo, type at least 3 letters of its name (2 for a name in another script) and tap **Search**: Tavo is asked once for the characters whose names start with what you typed, the first 200 are kept and 30 are shown at a time (**Show more**), a tap opens that character's page, and closing the page brings you back to the same results. **Search anywhere in names** finds words in the middle of a name. Tavo's own name search matches letters exactly, capital letters included (as seen in tests on a phone), so type the name the way it is written; if nothing is found, a capital first letter on each word is tried once. Nothing corrects spelling mistakes.
- New: **The Library never asks Tavo for the whole list of characters.** Tavo has no way to hand characters over a page at a time, and asking for thousands at once froze Tavo in a test build, so the Library asks one question at a time and only about the name you typed. Card pictures are asked for only while their row is near the screen, three at a time at most and not while the list is moving. Closing the Library lets everything go. If Tavo is slow to answer, the Library says so after 6 seconds and waits instead of asking again. If a search never comes back (Tavo froze or was closed during it), the next start says so and waits for a tap before searching again.
- Improved: **Pinned pictures keep what they loaded when the panel starts again.** When Tavo starts a newer copy of the panel (for example while the AI is writing), the pictures that had finished loading are handed to it for 3 seconds instead of every pin asking for its picture again; whatever nobody takes in that time is let go. This is meant to calm pinned pictures that blink; it has not been confirmed on a phone yet.
- Improved: **Pins come back quietly after the page was cut off.** If the page before this one never said goodbye (the system ended it, for example after a long idle), the pins return without the turn-on effect, so a restart cannot look like the pictures being switched on again. The turn-on effect still plays for pins you add and when a chat is opened normally. The Diagnostics "black box" note gained a 0/1 mark of whether the last page said goodbye, and the log says when pins were restored this way.
- Fixed: **One tap acted twice on the floating buttons.** The floating button and the Character page button act when the finger lifts, and the browser then still sent a click for the same tap, which landed on whatever had just opened under the finger (measured in a real browser: it arrived on the new page). That one click is now ignored (the first click within 0.7 seconds and 48 pixels of the lift); any other click goes through.
- Improved: **Tapping Character page twice quickly** no longer opens it twice: a second plain "open" within 0.8 seconds of the page opening is ignored. Choosing a character inside the page is never held back.
- Improved: **Wording for Tavo's new renderer name.** The settings and messages now say Tavo's **Standard Renderer** (older Tavo versions call it Advanced Rendering) and to keep **Legacy Renderer** off.
- New: **A new icon.**
- New: **Ownership is clearer.** Every official package carries a copy of the MIT License and a copyright line at the top of its scripts, the plugin's author reads "Emon (silent000)", and the Terms of Use have one more sentence saying that only builds published by Emon on his own GitHub and Tavo Hub accounts are official (the Terms are not asked for again). See [`OFFICIAL.md`](OFFICIAL.md).
- No change to permissions (`file`, `network`, `variable`, `input`, `message`). No new host and no new request to an outside address. One new stored value: while a Library search is out, a small mark (a random number and a time, no names) is kept in Tavo's variables and removed when the search ends (see SECURITY.md). The Library reads characters through Tavo's own name search and never changes them.

## v2.31.3
- Note: v2.31.2 was a test build that was never released. Everything in it is included here, on top of v2.31.1.
- Fixed: **Pictures wrapped in a link to a picture were hidden as promos.** Clean view treated a link to Janitor's own picture host (`ella.janitorai.com`) or Discord's (`cdn.discordapp.com`) as a promo link and removed the picture inside it. On one JannyAI test card that was 24 of 86 pictures (the green bar said "32 promo hidden", now 8). A link that ends in a picture file is now a picture link on any host, so its picture is shown and can be tapped to see it bigger. Links to those sites' pages (profiles, invites) and links to ad hosts stay promos. Pictures that Clean view used to hide are now loaded like the card's other pictures (only when you scroll close to them, as before).
- Improved: **Tabs made of collapsible parts work.** Some cards build tabs from a row of collapsible parts (`<details>`) whose panels are as wide as the whole row (`width: 200%` and a negative left margin), which only a full browser can draw; the Character page used to squeeze an opened panel into one narrow column. A part opened inside a row now takes a line of its own at full width, and the card's group name ("open one, the others close") is kept, rebuilt with Image Preview's own prefix.
- Improved: **A header the card drew itself keeps its own look.** When a card gives a collapsible part's title its own box (flex, padding, background, border, width or height), the Character page no longer puts its own toggle circle on top of it (it covered words such as "WEATHER +" and "MY SOUNDTRACK" on one test card). Plain titles keep the circle.
- Improved: **Side by side stays side by side while it fits.** Pictures with a width (`width="150"`, `style="width:48%"`), pictures in table cells, table rows (now rows of cells), boxes with a width and `float: left` or `right`, columns with `flex: 1` (each asks for a readable minimum, so four columns wrap instead of being crushed to a few letters) and a card's `min-width` (for example `8rem`, never wider than the page) now sit in a row when they fit and wrap when they do not. A test page with a table of two pictures went from roughly 1,430 to roughly 430 pixels tall (measured with stand-in pictures).
- Improved: **Round and square pictures.** A picture with a width and a height (or an aspect ratio) is cropped to that shape, as an avatar or a thumbnail is meant to be, instead of being stretched. A big one- or two-letter first letter ("drop cap") sits beside its paragraph.
- Fixed: **No blank gaps from indented source.** A card written as plain text with HTML parts (collapsible parts, boxes inside boxes) but without paragraphs, `<div>`s or line breaks of its own used to show the blank lines and shifted words that its indentation made. Next to the edge of a block they are now dropped, the way a browser drops them.
- Improved: **One part that cannot be drawn no longer blanks the Character page.** Each part of a card is drawn on its own; if one fails, its plain words are shown and the rest of the page stays.
- New: **Choose the Character page button's icon and background.** In the monkey's pop-up, a new "Character page button" group offers 🗿 (the default), 🌹, 🐥, 🎶, 💜, ⭐, 🌙, 🦋, 🔮, 📖, 🎭, 🐱, 🍀, ✨ or **Your own emoji…** (the first character of what you type or paste), and a colored background or none. The choice is saved with the other "Make it yours" choices and is shown only as text. The Image Preview menu's Character page entry follows the icon, and "Back to defaults" brings the 🗿 and its colored background back.
- Improved: **Diagnostics** adds one line when the Character page opens: how a card's page is built, as counts (parts, depth, collapsible parts, pictures, tables, flex, grid, float, scroll boxes, parts the card hides) and what is left out on purpose (scripts, buttons, inputs, positioned or animated parts, picture addresses in styles). Numbers and short words only, never a word, link or name from the card.
- Improved: the ❔ Help guide and the plugin settings say that the shortcut button's icon can be changed, in English and Bengali.
- Note: a few designs still cannot be drawn. CSS grid columns stack in one column; audio players, buttons and scripts do not run; a card's own scroll boxes are drawn in full; and a tab strip is shown as a list of parts in which the opened one takes its own line.
- No change to permissions (`file`, `network`, `variable`, `input`, `message`). No new host, no new kind of network request, no new setting on the plugin's settings page and no new stored value: the new icon and background choices are three more entries in the "Make it yours" choices that were already saved (an emoji you type is cut to its first character and only ever shown as text). The Character page's work happens on your device while the page is open.


## v2.31.1
- New: **Diagnostics keeps a short "black box" note.** The last 14 Diagnostics lines, the number of pins, a few times and some memory numbers are copied into the page's browser storage on your device (local and session storage) when the panel is ready, when something notable happens, about every 11 seconds while the page is in front (sooner when there is a new line), and when the page goes away. If the page is started again, its log begins with `previous page: lived ..., last seen ... ago, pins ...` and the last lines of the old page. Nothing is sent anywhere. The note holds numbers, short words and the names of page parts only, never a link, a picture name or chat text; a note that is older than an hour or does not have the expected shape is ignored, and a line that looks like a link is not printed.
- New: **Diagnostics watches the pinned pictures.** When a pin leaves the screen, changes size, or moves although none of its own settings changed (not while you are touching the panel's page), the log says when, which pin, and what is around it: the level and the kind of page part that hides or moves it (for example `level 1 body display none`), with the memory numbers. Pins that change at the same moment share one line. At most 20 such lines per page.
- New: **Diagnostics notes memory and stalls.** A memory line a few seconds after the page starts and then once a minute (the script heap where the browser says it, the size of the pin pictures at full size as an upper bound, how many parts the page has); a line when the page is busy for a quarter of a second or more (at most 12); a line when the system freezes or resumes the page or keeps it in memory; how the page was opened (for example "reload"); and whether the browser keeps storage for the page.
- Improved: the Help guide's Diagnostics text says what the log now holds and that a short copy of its last lines is kept on the phone, in English and Bengali.
- Note: this is an evidence release, not a fix. A pinned picture that sometimes goes away and comes back while the AI is writing could not be explained from the old log, because a restart of the page erased the log with it. This version changes nothing you see. If it happens, open Help, then Diagnostics, right after, tap Copy and send the log.
- No change to permissions (`file`, `network`, `variable`, `input`, `message`). No new host, no new network request, no new setting, no new internal event and nothing new in Tavo's variables. One new stored value: the "black box" note in the page's browser storage (see SECURITY.md). Once a second the panel reads the position of up to six pins and what surrounds the first one (roughly half a millisecond for four pins, measured on a computer with stand-in pictures); besides that there is the existing 4-second heartbeat and a memory sample every 10 seconds, and the rest is driven by the browser's own events.


## v2.31.0
- New: **Page view reads the data a page keeps inside itself.** Many sites keep their pictures as a list inside the page (Next.js `__NEXT_DATA__`, a `<script type="application/json">` block, JSON-LD, Inertia's `data-page`, or a `window.__INITIAL_STATE__ = {...}` line) and draw them with JavaScript afterwards. When a page shows few pictures of its own (up to 3) and hardly any words (under 300 characters), Page view now reads that list as data and shows the pictures, marked "from the page's own data". Nothing on the page runs: the JSON is read with a JSON parser (a `= {...}` line is cut out with one scan and never evaluated), at most 16 pieces, 3,000,000 characters, 40,000 values and 16 levels deep, and every address in it goes through the same link rules as any other picture (public `http(s)` only, ads and trackers dropped, file types that are not pictures refused). Up to 200 pictures are kept; an address with no picture file ending is only believed under a picture-like name in a picture-like place (at most 60); if the list has more than 200, the page says "first 200 of N". JSON-LD, which usually repeats what a page shows, is read only when the page shows no picture of its own.
- Improved: **Tavily gets a second, deeper look.** When Tavily's first read finds nothing, Page view asks once more with Tavily's deeper read (Tavily counts that as 2 credits per 5 pages instead of 1). That is at most two requests per page, each carrying only the page link and the key header. If Tavily says no, the error screen says why: a key it did not accept, or its limit reached. No second read is tried when Tavily gave no answer at all, so a slow connection does not make you wait twice.
- Improved: **"Blocked" and "checking your browser" screens are reported as that.** When the page that comes back is such a screen and Page view recognises it by its title and visible words (for example "Sorry, you have been blocked" or "Just a moment..."), Page view now says the website blocked the request and does not pass the link to Tavily. It does not try to get around a site's protection. (A screen worded in some other way can still look like an empty page, and a site that refuses the download outright, with no page coming back, still looks like any other failed download; in both cases, with a Tavily key set, Page view asks Tavily as before.)
- Improved: **Page view's site readers are a small list.** Image Chest is the first one; each reader is limited to its own site and cannot break the others or the general reader. Image Chest galleries read the same as before.
- Improved: **Diagnostics** adds lines about how a page was read: the number of pictures found, how many came from the page's data, a short word such as "app shell" or "blocked screen", and what Tavily answered (a count or an HTTP code). Numbers and short words only, never a link.
- Note: pages remembered by an older version are read again once when you open them, because the reader now finds different things. A link on another site or page type that carries its pictures as data the way Image Chest does now shows those pictures too, read as page data, instead of only its preview picture.
- No change to permissions (`file`, `network`, `variable`, `input`, `message`). No new host, no new network request to an outside address (Tavily is asked at most twice instead of once, with the same link and the same key header), no new setting and no new stored value. The one new read is the JSON that is already inside a downloaded page, read in memory.

## v2.30.1
- Note: v2.30.0 was a test build that was never released. Everything in it is included here, on top of v2.29.1.
- New: **The Character page opens on the card's own page.** Cards from sites such as JannyAI and Janitor carry a designed page of their own (pictures, centered lines, boxes and collapsible parts). When the open card has one, the Character page now opens on it at full width, in place of starting with the raw Description text. The plugin finds that page by looking at the card's text: pictures and collapsible parts count most, then boxes, headings and paragraphs, and the creator notes win a tie. For cards from JannyAI it is usually the Personality field; for other cards it is often the creator notes. Description, personality, scenario and notes wait together under one closed **Card details** part, a tap away. A card with no such page looks as before: its parts one after another. The page is drawn first, so a very long Description can no longer use up the share of the page that its pictures need.
- New: **Collapsible parts really collapse.** A card's `<details>` and `<summary>` parts used to be drawn open and flat, which made a long page very long (one test card was roughly 23,000 pixels tall and is roughly 1,700 now, measured with stand-in pictures). They are now real collapsible parts, closed unless the card says `open`. A picture inside a part's title is a banner: tapping it opens or closes the part instead of zooming. A part with no title is called **Show more**, and an empty part is not drawn. They are rebuilt as plain elements like every other box: no attribute of the card (id, class, handlers) is copied, a card's own colours, borders and spacing are carried over by the same rules as before, at most 80 parts are made (more are shown flat), and how deep they can nest is limited.
- New: tap the card's picture at the top of the Character page to see it full screen.
- New: **Save to device names the file after the card.** A picture or GIF saved to your device used to carry an Image Preview file name. It is now named after the open card's title plus the date and time, for example `The_Chester_Family_Pt_1_20261121-083015.png`. Letters of any language are kept, symbols and emoji are dropped, a long title is cut at 40 letters (at a word end when one is close), and a title with nothing usable gives `Image_...`. The picture's own bytes are handed to Tavo's save/share sheet unchanged. A picture over 25 MB, and a file that is not a picture type, keep their old file name (renaming holds the picture in memory once, as text).
- Fixed: **Save preview and Save to device did not work for a card's own profile picture** (they said "Image operation failed"). That picture lives inside Tavo, at an address of the app itself rather than on the web, and the Save buttons refused such addresses. It is now read from the app's own address (no internet is used), kept only if its first bytes say "picture", refused when it is over 25 MB (by its size header, or after reading), and saved like any other picture. Pin on chat is unchanged: it still points at the card's picture itself.
- Improved: **odd picture addresses are refused before anything is asked for or written.** An address that is not a web link, not a picture inside the link itself (`data:`) and not a picture of the app used to cause a headers-only request and a short temporary text file that was deleted again; now nothing is requested or written. The app's own address is accepted only when it is relative or starts with the app's own address; anything with another scheme or host, `..`, encoded dots or slashes (`%2e`, `%2f`), a backslash, a control character, or a path into the plugin's own files or scripts is not treated as the app's own picture and is never read as one (a web address follows the usual link rules instead).
- Fixed: **a space at the start of bold, italic and similar text was lost on the Character page** ("the<strong> neglected child</strong>" showed as "theneglected child"; "FANTASY ✧ ANGST" lost the space before the ✧).
- Improved: **pinned images come back quietly after a page reload.** If the page behind the panel is reloaded (not a new chat), pins that come back within about 15 seconds after the panel's previous page was last alive return without the TV turn-on effect, as they already did when Tavo mounted the panel again. To know that, the panel keeps a small note in the page's session storage: how many pins were on screen and a time, written when the pins appear, every few seconds while the page is in front, and when it goes away. It holds no link, picture name or chat text and is never sent anywhere. Also, the TV turn-on marker is now taken off a pin about a second after it appears even if the browser never reports the end of the animation, so it cannot stay on a pin and play again later.
- Improved: **Diagnostics.** The "settled" line also shows sideways scrolling and the page width, the log says how long ago the panel's previous page was alive (when there was one), and it adds a line when the page moves a pinned picture by itself, when the screen view slides sideways or zooms by itself, and when the TV turn-on effect starts on a pin (the effect's name only). Numbers, times and that name only; still only in the page's memory, the last 80 lines, copied only when you tap Copy.
- Improved: the Help guide describes the Character page's new layout and the new name of saved pictures, in English and Bengali.
- No change to permissions (`file`, `network`, `variable`, `input`, `message`). No new host, no new network request to an outside address, no new setting and no new internal event. One new read of a card's own picture from the app's own address (inside the app, no internet), and one new small stored value (the pin count and time, in the page's session storage).

## v2.29.1
- Note: v2.29.0 was a test build that was never released. Everything in it is included here, on top of v2.28.2.
- New: **Language setting.** Tavo's own Language list does not offer Bangla, so the plugin's settings now have their own **Language** choice: **Same as Tavo** (the default), **English** or **বাংলা**. It changes Image Preview's own screens (the panel, the Help guide, the Terms, the menu and their messages). Tavo draws the names on its settings page, the input menu and the sidebar itself, so those still follow Tavo's language; a plugin cannot change them. The choice lives in the plugin's own Tavo settings (not in a separate storage), and "Same as Tavo" behaves exactly as before. The panel's words for this come from a new file, `ui/lang.js`, a copy of the runtime part of the two locale files; `entry.js` carries a small copy of its two toast texts.
- New: **Character page shortcut button.** Off by default. Turn on **Character page shortcut button** in the plugin's settings and a small round 🗿 button appears on the chat. One tap opens the Character page (after the Terms are agreed), without opening the panel or the menu first. Drag it anywhere; it remembers its place (kept like the floating button's place, in Tavo's global variables) and stays clear of the top bar and the input. **Reset floating button position** in the Image Preview menu moves it, and the floating button, back, and the Storage manager's look group counts and resets it too. The Character page row in the menu uses 🗿 as well.
- New: **Stealth Mode for each button.** The floating button keeps its own **Stealth Mode** switch; **Character page button: Stealth Mode** is a second, separate switch. A hidden button still works when tapped, shows itself while it is touched or dragged, and for a moment after you switch it on or reset it. You can hide one, both or neither.
- New: **Diagnostics.** The Help guide ends with a closed **Diagnostics** section: a short log (the last 80 lines) of mounts of the panel, screen sizes, how many pins were restored, where the pins are a moment after the screen size changed, and focus changes. Numbers and timings only, never a link or chat text. It lives in the page's memory (never saved, never sent) and goes to the clipboard only when you tap Copy. It is there so that problems such as jumping pictures can be reported with facts.
- Improved: **pinned images come back silently.** When Tavo mounts the panel again (a chat switch, a plugin reload), each pin returns in the same place and size without the TV turn-on effect; that effect now plays only for a picture you have just pinned and when pins first appear (for example when a chat opens). A pin is only moved back when it is really out of reach of the screen, measured against the screen's steady size (the tallest height seen at this width, handed on to the next copy of the panel), so an open keyboard cannot pull pins toward the middle of the shorter page. A pin's largest size follows that steady size too, instead of the page the keyboard shortens. A pin's shape (width to height) is remembered once its picture has loaded, so a pin that comes back has its height from the first frame.
- Fixed: **the floating button (once you had moved it) and an open game window crept upward for good** each time the keyboard opened: both were fitted into the shorter page and stayed where they were put. They are fitted to the steady screen size now.
- Fixed: after you turn the phone, a pin that ended up off the side of the new screen is brought back (and remembered). A change of height alone, such as the keyboard, never moves pins.
- Fixed: a mouse or stylus that only hovered over the floating button (nothing pressed) dragged it. It is dragged only while pressed now; taps are unchanged.
- Fixed: two settings descriptions were cut off on Tavo's settings page, which shows two lines of a description. They are shorter, in English and Bengali.
- Improved: the Help guide describes the Language setting, the shortcut button with its Stealth Mode, and the Diagnostics section, in English and Bengali.
- No change to permissions (`file`, `network`, `variable`, `input`, `message`). No new network call, no new host and no new internal event. Three new settings: `uiLanguage`, `characterShortcut` and `characterStealth`.

## v2.28.2
- Note: v2.28.0 and v2.28.1 were test builds that were never released. Everything in them is included here, on top of v2.27.1.
- New: **Gallery.** Add pictures and GIFs from your phone once, then use them in any chat. Tap **Gallery** in the panel (or in the Image Preview menu), tap **Add pictures**, and in Tavo's picker open your folder and choose Select all. Tavo lets a plugin copy a picked file into its own storage but gives no way to keep a link to a folder on the phone, so the Gallery keeps copies: they take space, your originals are never read again, changed or deleted, and the Gallery cannot notice new files on your phone. Add them again and the ones already there (the same file name, in any language, and the same size) are skipped.
- New: **Collections.** Keep pictures apart (for example "Wallpapers" and "Reactions"). Each collection works in every chat, or in one chat only. Rename or delete a collection from its ⋯ button (deleting removes only the copies in Image Preview). Pictures whose collection name was lost still show, under **Unsorted**.
- New: **Made for big collections.** Search by name, newest first or A to Z, 48 pictures per page so a small phone never has hundreds of pictures decoded at once, select mode (this page or all matches), a space warning before an add of 200 MB or more, and Stop at any time. Files over 25 MB and files that are not really pictures are skipped and counted.
- New: **Small previews.** A phone photo is 12 megapixels, and a page of them drawn at full size can use up a small phone's drawing memory (the list lags and goes black), so every picture gets a small preview (a JPEG about 240 pixels on its short side, around 10 KB, kept beside the picture), made while you add it and, for pictures that have none, while you browse: one at a time, the page on screen first, never while you are adding, moving or removing, and it stops when you close the Gallery. Until a preview exists its tile is empty (the full photo is never loaded into the grid), and a picture whose preview cannot be made is shown as it is. SVG files are tiny and need none. A picture of more than 100 megapixels is saved but never drawn (it could take a phone down). A damaged preview is thrown away and made again. Removing, moving and deleting a collection keep the previews in step, and a preview whose picture is gone is cleaned up (only after reading that place completely).
- New: tap a picture for Fullscreen, **Pin** (puts a copy in this chat's Saved Previews, so a pin never depends on the Gallery; a still JPEG photo bigger than about 1,600 pixels is shrunk first so Saved Previews is not slowed down, while GIF, PNG, WebP and smaller pictures are copied untouched), Move to another collection, Save to device or Remove. A move merges a picture into another only when the two files are identical byte for byte; a look-alike with the same name and size is kept as a second picture.
- New: **Image Preview menu.** The chat's right sidebar can only list buttons and cannot fold them, so it now has one button, **Image Preview menu**. It opens every tool (Gallery, Scan chat for images, Character page, Page view, Recycle Bin, Storage manager, Reset floating button position) in two groups that open and close and remember how you left them (both closed the first time). It replaces the six separate sidebar buttons.
- Improved: **Recycle Bin.** Every picture now shows its own days left in a clear pill ("12 days left", amber from 3 days, red "Last day", "Expiring soon" when the time is up). Before, the count was squeezed into a small grey line with the chat name and could be cut off.
- Improved: **Careful by design.** Changing the search or the collection clears the selection, so Remove and Move only act on what you picked in the list you are looking at. Closing and reopening the Gallery during a job cannot upset the next job. A refused delete of a temporary copy is tried once more. Picture sizes from the picker are checked (whole bytes only), and a picture is never saved under a name the Gallery could not read back.
- Improved: the Storage manager lists the Gallery with the space it uses (pictures and their previews; the count is pictures). Nothing is cleaned from there: open the Gallery to remove pictures.
- Improved: the Help guide describes the Gallery and the menu in English and Bengali, and every mention of "the right sidebar" now points to the menu. It also says that Tavo's file storage can be read by other scripts that run inside Tavo (such as a card's JavaScript). The privacy line in Help and the README now names the Gallery as the second thing (after the Recycle Bin) that is shared across chats.
- Note: live access to a folder on the phone was investigated. Tavo's documented plugin API has no folder picker, and the web engine's own folder picker is not proven to work inside Tavo, so it is not used.
- No change to permissions (`file`, `network`, `variable`, `input`, `message`). One new internal event (open the Image Preview menu); the six sidebar tools are now reached through it.

## v2.27.1
- Note: v2.27.0 was a test build that was never released. Everything in it is included here, on top of v2.26.3.
- New: **Lists and quotes on the Character page.** Lines that start with `-`, `*`, `+`, `•` or `1.` (also `1)`) now show as real bullet and numbered lists; a deeper indent makes a sub-list, and an indented line carries on the item above. Lines that start with `>` show as quotes. Before, these symbols were shown as plain characters. It also works for cards that mix HTML with this kind of writing, and `---` or `* * *` is still a rule.
- New: **A card's own look on the Character page.** Text colours (dark text on a light box too), backgrounds and gradients, borders, rounded corners, spacing, side-by-side rows, letter spacing, line height, upper/lower case, dimming and soft text shadows are carried over, so a designed profile looks like the card its creator made. Nothing is copied as it was written: each value is read as numbers and keywords, rebuilt and held to limits. Pictures as backgrounds, positioning, animation, transforms, filters, clipping and `display: none` are never carried, and text a card tries to hide (zero size, see-through, a box too narrow to hold words) is shown anyway.
- Improved: text always stays readable. The text colour is checked against the background it lands on (a colour that can't be read is replaced), and a gradient that no text colour can be read on becomes its average colour. Rows always wrap on a phone, the sideways spacing of nested boxes is capped (about 56 px in all), at most 600 boxes are decorated, and a card's boxes can shrink below their content, so a link pill or a long word can't push a narrow box off the page.
- Security: **crafted text could freeze the Character page and Page view.** One heading line (`# a`) followed by thousands of spaces made the heading check run for a very long time: in tests, 2,000 spaces took 3 seconds and 3,000 took 11 seconds on a computer (a phone is slower), and the time grew much faster than the text. Headings are now found in one pass: 290,000 spaces take 0.04 seconds.
- Improved: more of a card's HTML is understood: `!important`, `clamp()` font sizes, 4- and 8-digit hex colours (such as `#fff8`), named colours (`gold`, `hotpink`), `serif` fonts and the modern `rgb(10 20 30 / 50%)` style. When a card sets the same colour twice in one style, the last one now wins, as in a browser.
- Improved: the text area of the Character page and Page view no longer scrolls sideways.
- No new internal events and no change to permissions (`file`, `network`, `variable`, `input`, `message`).

## v2.26.3
- Note: v2.26.2 was a test build that was never released. Everything in it is included here, on top of v2.26.1.
- Fixed: **Page view showed only one picture for Image Chest links.** Image Chest sends its pages as an empty shell and keeps the pictures as data inside the page, not as ordinary images, so only the page's preview picture was found. Page view now reads that picture list, in order, and shows the whole gallery: 80 pictures first, then **Show more** for the rest, up to 500. Duplicates, videos and unsafe or private addresses are left out, and if the page has no usable list it is read the normal way. Other sites are read exactly as before (identical results on thousands of random pages in tests).
- Fixed: a page you had opened with an older version could keep showing its old saved copy for ever, so a saved one-picture copy hid the pictures that are found now. Pages saved by an older reader are now read again once; the old copy is still shown if the page can't be reached.
- Improved: when a page only gives its preview picture and hardly any words (usually a page that draws itself with JavaScript), Page view now says so, and asks Tavily to read it if you saved a key, instead of quietly showing one picture. After the pictures load it also tells you how many failed (tap one marked ⚠ to try again).
- New: **Storage manager** (chat sidebar → Storage manager, or the monkey's pop-up → Storage manager…). It shows what Image Preview keeps on your phone, in plain words: saved previews, pins, Recycle Bin, temporary files, page history, lookup history, search keys, appearance and games. Each part explains what it is, why it is needed and what happens if you delete it. Every clean-up shows exactly what will go first, and emptying the Recycle Bin needs an extra tick because it can't be undone. Only Image Preview's own files and settings are shown or deleted.
- Fixed: leftover temporary files. Pages opened with Page view left temporary files behind if the app closed at the wrong moment, and the old clean-up never recognised them; interrupted downloads and a failed “Save to device” could also leave copies. All of them are now cleaned up, but only when they are provably old, and anything touched lately is kept.
- New: **Text size** in the monkey's pop-up: a slider (85% to 130%) with a preview and a default-size button.
- New: **Background motion**: Static (default), Subtle, Enhanced or Off. Static keeps the panel still, your phone's “reduce motion” setting is always respected, and nothing animates while the panel is closed.
- Improved: Page view finds pictures that sites hide behind lazy-loading, and a page with a “load more” button now says that only its first pictures are shown.
- Improved: a warmer look: softer ivory text and one shared set of colours for the new screens.
- A new internal event opens the Storage manager (`emon-iv-open-storage-v2`), so there are now seven. No change to permissions (`file`, `network`, `variable`, `input`, `message`).

## v2.26.1
- Note: v2.25.2, v2.25.3 and v2.26.0 were test builds that were never released. Everything in them is included here, on top of v2.25.1.
- New: **Page view.** Look at a web page's pictures and words without leaving Tavo. Links on the Character page now show as small pills that open it right there; you can also paste any link into the link field and tap 🌐 Page view, use the input's + → **Preview a link**, use the new **Page view** action in the chat's right sidebar, or tap Preview on a web-search result. Tap a picture to see it full screen, tick the circle in its corner to select it, and **Save pictures** keeps them in Saved Previews. Recent pages are remembered. The page is read as inert text (nothing on it runs or loads), and ads, trackers and one-pixel images are counted, never kept.
- New: **Clean view.** The Character page and Found images leave out promo banners, Discord/Patreon-style links, profile-link “creators”, one-pixel trackers and scraper stamps such as “[retrieved by …]”. A green bar says how many items were hidden; **Show all** (or **Show hidden promo** in Found images) brings them back.
- New: **Tavily** can be used as a web-search engine next to Brave (free plan, no card). Tap Brave or Tavily to choose which one goes first; if it fails the other is tried, then the free fallback. Tavily can also read pages that only show their pictures with JavaScript (the page's link is sent to Tavily for that). A Tavily key is sent only to `api.tavily.com`, as a request header.
- Improved: the **Character page** keeps centered text, text sizes, bold, italic and underline from a card's intro. Its pictures load only when you scroll close to them, stay hidden until fully loaded and then fade in, so the page jumps much less. The Help guide, Character page and other pop-ups release their extra graphics memory once they have finished opening, so scrolling feels lighter.
- Fixed: DataCat-style picture links in Found images were being cut short, so every picture showed up twice and half of them could never load. Pictures now also load a few at a time, retry on their own, and a failed one can be tapped to try again.
- Improved: **Scan this chat** asks Tavo for only the newest 5,000 messages instead of loading the whole chat first.
- Security: crafted text can no longer freeze Tavo. A character card, lorebook, chat message or web page made of thousands of unfinished tags, or of a huge run of blank space, could make some text checks run for a very long time (in tests, 120,000 characters of blank space took 17 seconds on a computer, and a phone is slower). Nine checks were rewritten to read the text in one pass or with a hard limit, and a hostile 300,000-character text now opens in under a second in tests.
- Security: links that spell out a private address (for example `192-168-1-1.sslip.io` or `127.0.0.1.nip.io`) and well-known wildcard-DNS names (`nip.io`, `sslip.io`, `xip.io`, `traefik.me`, `localtest.me`, `lvh.me` and a few more) are now refused like other private-network links.
- Security: every image saved from the web is checked again once it has arrived. A link without a file ending must start like a picture (before, anything unrecognised was kept as `.jpg`), and for every other link the web engine has to accept the saved file as a picture, even if the server claimed it was an image; otherwise the file is deleted at once. A `data:` image that isn't really a picture is refused too.
- Fixed: if Tavo mounts a new copy of the panel before it removes the old one, the new copy now works (it could be left without working buttons). A panel whose page is gone no longer reacts to the menu actions (Extract images from text used to clear your typed text even then), and a menu action nobody answers now says “Image Preview isn't ready yet” instead of doing nothing.
- Improved: the Terms of Use no longer says the plugin doesn't “send your data anywhere”. It says nothing is sent to the author, and Quick Lookup (which sends the words you type to the service you use) is named. The Terms version is unchanged, so nobody is asked again. The Help guide now says a download that turns out not to be a picture is deleted right away.
- Under the hood: the panel is split into three files (`panel.html`, `styles.css`, `panel.js`) and stays hidden until its styles have loaded. The language files keep only the current version's release note, which makes the package about 32 KB smaller.
- A new internal event opens Page view for a link (`emon-iv-web-open-v2`), so there are now six. No change to permissions (`file`, `network`, `variable`, `input`, `message`).

## v2.25.1
- Note: v2.24.0 and v2.25.0 were test builds that were never released. Everything in them is included here, on top of v2.23.0.
- New: **Terms of Use.** The first time you open Image Preview you tick a box to agree to a short, friendly Terms of Use (it also points to Tavo's own Terms of Service). Until you agree, nothing opens, scans, restores or tidies up: the floating button, Extract images from text, Scan this chat, the Recycle Bin and the Character page all ask first, and "Not now" keeps everything closed and keeps whatever you had typed. Your answer is only a version number and a time, stored on your device; read the terms again any time in ❔ Help → About & support. "Reset floating button position" still works without agreeing.
- New: **Character page.** Tap Character page in the panel (or in the chat's right sidebar, a new sidebar action) to read the open chat's character card as one scrollable page: creator notes, description, personality and scenario, with the pictures and GIFs right where the card put them, like a bot's intro page. It understands the rich text Janitor-style cards use as well as Markdown and plain text, fills in `{{user}}` and `{{char}}`, keeps bright text colours (not backgrounds), squeezes long runs of blank lines, lets you tap a picture to see it bigger, and has a name switcher for group chats. Pictures written as `//` links, `http://` links or embedded PNG/JPEG/GIF/WebP/AVIF/BMP data all work (never SVG). It reads the card on your device only when you open it and changes nothing; the text is only ever turned into a short allow-list of plain elements, so a card can't run code or load private addresses. Opening it from the panel closes the panel.
- New: **up to 30 pinned images** at once. A 31st pin asks you to remove one first, and "Pin selected" stops at 30 and says so. An older chat with more than 30 pins keeps the extra ones safe: they wait, are counted under Pinned on chat, and come back one by one as you remove pins.
- New: **Saved Previews shows 200 images at a time** (it stopped at 40 before), with a Show more tile at the end for the next batch.
- New: ❔ Help now has an **About & support** section (Terms of Use and a Discord link) and an "If something won't close or open" tip. The whole Help guide was brought up to date for the Character page, the 30-pin limit, Show more and the safer downloads, and the plugin description was cut down to the essentials.
- Security: **only images, GIFs and web pages are ever downloaded.** Links ending like a video, music file, archive, app, document, font or model file are refused before anything is fetched. For other links, and for links that end like an image, the plugin first asks the link's own server for its headers only (the body is never read; no cookies, no Referer) and refuses what isn't an image or a web page, and what is too big (images over 50 MB, web pages over 6 MB). When a server hides this, an oversized web page is thrown away unread, and an oversized image is deleted right after it arrives. Save all asks about its next links a few at a time (at most six) so it isn't slowed down. Web page previews give up after 30 seconds.
- Security: the plugin's internal events (open the Recycle Bin, reset the floating button, show the Extract picker, start a chat scan, open the Character page) now carry a version in their name, and an older copy of the panel that is still alive in the page after an update (before Tavo is restarted) can no longer react to them. The plugin also clears pins and pop-ups an older copy left behind. After updating, close Tavo completely and open it again once.
- Security: a character's avatar is only loaded if it is an app path or a public image address, like every other picture.
- Fixed: the **PINNED ON CHAT** list said "No pinned images yet" after reopening a chat even though the pins were on screen (it was drawn before the pins were restored). Restored pins are also pulled back into the visible area if they were saved under the top bar or off the side.
- Fixed: pop-ups now start below the app's top bar (and above the system bar), so a pop-up's × is never out of reach. Help and Character page also have a Close button at the bottom, and tapping outside still closes them.
- Fixed: tapping Save or Pin twice quickly could save or pin the same image twice. The same address already being downloaded now shares that one download.
- Fixed: "Extract images from text" cleared your typed text even when none of its links could be used (private-network links, for example). It now clears the text only once the picker really opens, and links starting with `//` (common in copied page code) are recognised.
- Fixed: a web page that never answered left "Loading…" on screen forever; it now gives up after 30 seconds, and an older tap can no longer overwrite a newer one. A download that finished after the plugin had given up could leave a stray copy; it is now deleted.
- Fixed: the Recycle Bin now writes (and checks) its entry before it removes the image, so a failed write can no longer leave a picture in neither place.
- Fixed: "already saved" now remembers up to 1,000 saved links and imported files (it was 300), so older images are still recognised.
- Fixed: Save all now shows "Saving 3 of 40…" and keeps its buttons locked while it works, even if you close and reopen the picker. A huge pasted `data:` image (over 8 million characters) is refused instead of being copied into your saved pins.
- Fixed: the floating button is kept on screen when the phone is rotated, and labels (open pop-ups and pin toolbars included) follow the language when it changes, also when Settings → Enabled is off.
- Improved: scanning a very large chat lets the screen breathe more often. Restoring pins, tidying temporary files and emptying an expired Recycle Bin now wait until the Terms are agreed to.
- No change to permissions (`file`, `network`, `variable`, `input`, `message`).

## v2.23.0
- Fixed: the "Found images" pop-up (Scan this chat for images, Extract images from text) squeezed its title and picture tiles together: part of the text was hidden, tiles overlapped and the grid couldn't be scrolled. The title, summary and buttons now keep their full size and only the picture grid scrolls. The Recycle Bin pop-up had the same problem and is fixed the same way.
- New: **Rescan chat always answers.** The button shows "Scanning…", then says what happened (no new images, how many are new, list updated, scan failed, or chat changed) and a toast repeats it. A rescan keeps the tiles you left out, and when nothing changed it leaves the grid (and its loaded pictures) alone. If the chat no longer has any image links, the old list is cleared instead of being left on screen.
- New: **no more duplicate saves.** Save selected and Save all (from Scan this chat for images and from Extract images from text) skip every image that is already in Saved Previews and save only the new ones. The picker marks those images "Saved" and they can't be ticked, so the counts show only what's new ("13 found · 3 already saved · 10 selected"), and the result reads like "Saved 10 new · 3 already saved". Import from device now also skips a file you already imported (matched by file name and size, remembered inside that chat only).
- Fixed: image links longer than 500 characters were never recognised as already saved, so they could be saved twice.
- Fixed: a Markdown image link with a query string (`![x](https://…/a.jpg?w=1)`) was listed twice, the second time with a stray ")" on the end. The link finder now trims a closing bracket or sentence punctuation stuck to the end of a bare link (one linear pass, so crafted text can't slow it down).
- Tidier panel: the repeated privacy lines and long hints are gone. The hint under "Scan this chat for images" is one short line, the drag hint shows only while there is a preview, "Saved images stay in this chat." replaces the old note (which said Delete removes images from storage, but they go to the Recycle Bin first), and finished status messages fade away on their own. Privacy details stay in the ? Help guide, the plugin description and `SECURITY.md`.
- Performance pass: in long lists, picture thumbnails now load as you scroll instead of all at once, and the picker uses one click handler and one error handler for the whole grid instead of two per tile.
- ? Help guide and the English and Bengali texts updated.
- No change to permissions (`file`, `network`, `variable`, `input`, `message`), link rules or the plugin's four internal events.

## v2.22.0
- New: **Scan this chat for images.** Tap it in the panel (or the chat's right sidebar) and the plugin searches the whole open chat — the character card (description, personality, scenario, first message, examples, notes, prompts, all greetings), the persona, the attached lorebooks (enabled entries) and every message, newest first — for image and GIF links, then shows them in the same picker as "Extract images from text". A summary line says where they came from, and Rescan searches again after the chat changes. It only runs when tapped, only reads (never changes anything), sends nothing anywhere, skips private-network and tracker links, and is capped (newest 5,000 messages, 6 MB of text, 200 tiles).
- New permission: `message` (read-only use), needed to read the chat's messages for the scan.
- Fixed: a mistake in the link finder (a variable that was never declared) that would have broken "Extract images from text" on engines that run scripts in strict mode.
- Security: only public web links can be opened or downloaded. `localhost`, home-network addresses (`192.168.x.x`, `10.x.x.x`, `*.local` ...), addresses with a username/password and non-web links (`javascript:`, `intent:`, `file:` ...) are refused, and the "Open" buttons follow the same rule.
- Security: games you add now run with no network access at all (a strict Content-Security-Policy sits at the very top of each game's page, on top of the existing sandbox). Games must be one self-contained HTML file with no outside links, as the "Copy AI prompt" text already asks.
- Security: "Extract images from text" now reads only the first 300,000 characters, returns at most 1,000 links, scans in one linear pass so a crafted paste can no longer freeze the app, shows at most 200 tiles (and says so), and skips private-network links.
- Fixed: deleting many images at once could make the Recycle Bin lose entries (their files stayed but were no longer listed). Deletes into the bin now go one at a time.
- Fixed: an interrupted restore (app closed mid-way) could leave entries listed whose image had already moved. Entries are now removed the moment their copy is safe, and entries whose file is gone are dropped.
- Fixed: a download that never finishes could lock the Save buttons for good. Downloads now give up after 45 seconds.
- Fixed: one damaged Recycle Bin entry can no longer make the whole bin fail to open; expired-entry cleanup keeps entries whose file could not be deleted so it can retry.
- Fixed: tapping Clear all twice quickly could run it twice.
- Fixed: if Tavo removed the plugin while a pop-up was open, the pop-up could stay stranded on screen.
- New `SECURITY.md` explains what the plugin does with data and how to report a problem.
- Security: a wallpaper link pointing at a private address is refused too.

## v2.21.1
- Note: this version was taken down from GitHub and Discord so security hardening and stress tests could be finished. That work shipped in v2.22.0 and later; please update if you installed v2.21.1 (including from the Tavo Hub).
- The look options (wallpaper, background, font, floating button icon and color) now live only in the little monkey's pop-up, so Settings stays short. Choices apply right away and "Back to defaults" undoes them.
- The monkey is now a small, cute baby monkey next to the panel title.
- Recycle Bin: Restore now puts images into the chat you have open instead of switching you to their original chat (Tavo can only save into the open chat, and switching mid-restore could cut it short). The Recycle Bin list refreshes right after a restore.
- Fixed: closing Game Corner while a custom game was still loading could leave that game running hidden in the background.
- Fixed: after deleting a saved image, an older refresh could briefly bring it back on screen.
- Fixed: Delete could say "deleted" (and remove the image's pin) even when the image had not actually reached the Recycle Bin. If it fails now, nothing is changed and you're told.
- Fixed: a failed download of an image link without a file extension could leave a temporary file behind.
- ? Help guide updated.

## v2.21.0
- Meet the monkey: a little monkey munches a banana at the top of the panel. Poke him and he gets grumpy, then opens "Make it yours" — wallpaper from your phone (or an image link), wallpaper darkness, panel background, panel font, and the floating button's icon and color, all in one place. Everything applies right away instead of waiting for the next chat, and one button returns to your Settings defaults.
- The bottom "Panel Look" section is gone; the monkey replaces it.
- ? Help guide updated.

## v2.20.0
- New "Wallpaper from phone": pick any photo from your phone as the panel background. It applies right away, is shrunk to a sensible size so the panel stays quick, and shows behind the panel and all its pop-ups. Remove wallpaper puts things back. A phone wallpaper takes priority over a pasted link or a preset.
- ? Help guide's "Make it yours" section updated.

## v2.19.0
- Customize the panel: pick a font (Default, Serif, Rounded, Monospace, Handwriting) and a background (Forest, Ocean, Sunset, Rose, Midnight, Aurora), or paste your own wallpaper image link and set how dark it is. It applies to the panel and all its pop-ups.
- Select and Clear all in Saved Previews are now disabled when there's nothing saved, instead of opening an empty selection bar.
- Tapping empty space on a pinned image's row no longer opens it fullscreen by accident. It has its own fullscreen button now.
- ? Help guide has a new "Make it yours" section.

## v2.18.0
- Fixed: Save selected / Save all could save duplicates if tapped twice quickly. Both buttons now lock while saving.
- Fixed: Save preview and Pin could claim success on a device-imported image whose file had already been deleted for good. They now check first and say the original is gone.
- New "Delete selected" in Saved Previews' Select mode, next to Pin selected. Sends just the ones you pick to the Recycle Bin (with a confirmation).
- Select all / Select none added to Extract images from text (the Recycle Bin already had them).
- Recycle Bin cards have a small fullscreen button, so you can look at an image before restoring it or deleting it forever.
- Floating button customization: choose an icon (Leaf, Classic, Moon, Star, Blossom, Butterfly, Wave, Orb) and a color theme (Forest, Violet, Sunset, Ocean, Rose, Monochrome) in Settings. The new default is a Forest leaf; Classic + Violet is one setting away.
- Pinning an image that's already in Saved Previews no longer re-scans every file each time (and a batch pin no longer re-scans once per image).
- Two confusing lines in the ? Help guide reworded, plus a small defensive CSS fix for a reported scroll snag.

## v2.17.0
- Extract images from text is now save-only (Save selected / Save all). Pinning moved to Saved Previews so you can save everything you found in one pass, then choose later what goes on the chat.
- New Select mode in Saved Previews: tap Select, pick any saved images, then Pin selected.
- New Recycle Bin: deleting a saved image (one at a time, or with Clear all) now moves it to a global Recycle Bin instead of erasing it. Restore puts it back in the chat it came from; anything left alone clears itself out after 7 or 30 days (your choice in Settings). Each image's countdown starts the moment it's deleted, and adding more later never resets an older one.
- New "Open Recycle Bin" action in the chat's right sidebar.
- The extraction picker no longer forces the main panel open.
- ? Help guide updated to match.

## v2.16.0
- Pinning an image now refreshes the Saved images shelf right away. Pinned images were always kept as saved files; the shelf just didn't update, which made unpinning look like it threw the image away.
- New "Clear all" next to "Pinned on chat" to unpin everything at once (with a confirmation). It only unpins; nothing is deleted from Saved images.
- Settings info text trimmed back down; the how-to guidance lives in the ? Help guide.

## v2.15.0
- New "Extract images from text" action in the chat input's + menu. Paste any wall of text or HTML — a character card, a copied post, anything — and tap it: the plugin pulls out every image/GIF link (ignoring the rest of the text) and shows them as a picker. Everything found starts selected; tap a tile to leave one out, then "Pin selected" pins the rest at once, or "Pin all" skips selection entirely. Broken links are marked and can't be pinned.

## v2.14.0
- "Reset floating button position" moved out of Settings and into a one-tap action in the chat's right sidebar. As a settings switch it had no way to turn itself back off — leaving it on kept silently re-resetting the button's position every time a chat was opened. Tapping the new sidebar action resets it once, snaps the button back immediately if it's on screen, gives it a small purple pulse, and confirms with a toast.
- Quick Lookup history (Translate / Meaning / Web Search) is now saved per chat instead of one shared device-wide list, so lookups from different conversations no longer get mixed together.

## v2.13.17
- "Save to device" no longer claims "Image exported." the instant it hands the file to Tavo's own Save-to-downloads/Share sheet. That sheet is the real feedback now, before you've even chosen anything; a toast still shows if something actually fails.

## v2.13.16
- Help, Info, Rename and the saved-image action sheet now stay correctly anchored to the phone screen even if the chat page scrolls or shifts around them.
- Fixed a side effect of that: these pop-ups could briefly pick up the wrong font size/spacing from the chat screen instead of the plugin's own look.
- The saved-image sheet's scroll position is protected again while its thumbnail is still loading.

## v2.13.15
- Fixed the saved-image sheet (and Info/Rename) still sometimes opening scrolled down, hiding the ✕ close button: a slow-loading thumbnail could make the browser quietly re-scroll the sheet right after it opened. Scrolling now stays locked to the top.
- A little warmth added back to the pouch-close rope-and-loop effect, without touching the heavier main-panel animation, so it stays smooth on slower phones.

## v2.13.14
- Fixed the ❔ Help button closing itself the instant it was tapped.
- Fixed pop-ups briefly overlapping each other when one closed and another opened right after it (e.g. tapping Info or Rename from the saved-image action sheet).
- Pop-ups now always reopen scrolled to the top, so the ✕ close button and Delete are never hidden.

## v2.13.13
- Performance pass: the black-hole and pouch animations now use movement and fading instead of animated blur, glow and shape changes, cutting lag on phones.
- Saved-preview and chat-profile thumbnails load a little lazier to lighten the initial work.
- Reduced-motion mode now closes pop-ups, the panel and pins instantly instead of waiting on animation timers.

## v2.13.12
- Fixed the game window's height quietly growing a little more every time it was reopened.
- Slowed the new v2.13.11 animations down so they're easier to actually see.
- Made the pouch/lasso close visually distinct from the pop-up crush-close.
- Added a matching TV-flicker close for unpinning an image.

## v2.13.11
- Fixed Snake's on-screen arrow pad shrinking the play board.
- Pop-ups now crush into the ✕ when closing.
- The game window and pinned images now open with a CRT-style flicker-in.
- The main panel now opens like a black hole pulling itself open, and closes with a drawstring-pouch pull.

## v2.13.10
- Quick Lookup is now a real rope-and-anchor: the ⚓ hangs from a rope and sways by itself. Pull it down to open the tools; tap it or pull it down again to close. The boxed corner button and the pull-up-to-close gesture are gone.
- Fixed the 🎮 Game Corner button, which did nothing.
- Fixed Rename on saved images. It now only changes the label, so images can no longer vanish. Images lost by the old rename reappear in Saved previews.
- Fixed Save preview doing nothing (or saying "already saved") when the same image had earlier been sent to the device.
- Closing pop-ups (image actions, Info, Rename, Help), the panel and the game now animates like opening does.
- Save to device no longer leaves temporary copies behind.
- Cancelling a touch on ❔ or 🎮 no longer opens them by accident.
- Rewrote the ❔ guide to match the current features.
- Buttons like Look up, Clear and Import from device are a little taller.

## v2.13.9
- Quick Lookup's closed state takes only a small ⚓ slot instead of disturbing the layout below.
- Help and Game Corner no longer fire their open action twice on one tap.
- (Known issues, fixed in 2.13.10: the Game Corner button, saved-image Rename and Save preview.)

## v2.13.8
- Quick Lookup collapses to a small ⚓ anchor.
- Saved previews use neutral labels such as "Saved image" and "Saved GIF".

## v2.13.7
- Added Rename to saved-image actions, with names shown under thumbnails.
- First pull-down anchor controls for Quick Lookup, Help and Game Corner.
- Safer paginated metadata lookup for Image Info.

## v2.13.6
- Delete now asks first, with a clear "are you sure?" before removing a saved image.
- Pop-ups (Info, Rename, image actions, Help) open and close with a smooth animation.
- Buttons and saved-image cards give a small press-down feel when tapped.
- Smoother scrolling in the main panel on lower-end phones.
- New: a single ❔ Help button in the panel header, explaining every feature in one place.

## v2.13.5
- Fixed: saving or pinning the same picture more than once no longer creates duplicate files.

## v2.13.4
- Fixed: pins made from a URL or webpage no longer show the generic label "Image" — they now get a real name from the page's title or the picture's filename, falling back to the site's domain if the filename is just a random code.
- Added missing translations for the image-actions sheet's headings.
- The pin-sort (newest/oldest) option and the pin toolbar's Info button, both added in v2.13.0, were intentionally removed around this version to simplify the pin list.

## v2.13.1
- Rename now opens a clear pop-up with Save/Cancel, instead of a tiny inline box.
- Fixed accidental renames triggered by losing focus, and taps on the rename box opening fullscreen by mistake.
- Replaced the pin toolbar's rename button with Rotate and Flip.
- Reset now also repositions a pin that ended up somewhere hard to reach.
- Crowded toolbars wrap onto a second row instead of clipping.
- Saved-preview cards show the real website an image came from, if known.
- Saved-preview cards are now a tap-to-open action sheet instead of a row of tiny buttons.

## v2.13.0
- Image Info: format, dimensions, file size, and source for any image.
- Save to device and Copy link on the live preview.
- Pin manager: rename and sort (newest/oldest) pins from the PINNED ON CHAT list; tap a row to open fullscreen.

## v2.12.0
- One ⚙ settings button for every game: shared player name, per-game options, per-game resets, and a "reset all games" option.
- Pause for Snake and Memory Bomb.
- Snake: points per bite by mode, a Shop button, and higher store prices.
- Backup image loading (tries other images if one fails), ad filtering, GIF support.
- Double-tap a pinned image to open it fullscreen.

## v2.11.0
- Snake: fully round world (wrap around edges), horror-style score titles, a Settings panel (mode + controls), and a choice between Swipe or on-screen Arrow buttons.
- Memory Bomb: new emoji sets unlock as you climb levels.

## v2.10.0
- Snake: Easy/Medium/Extreme modes, a Points Store (skins, food, boards), and childhood-memory score titles.
- Memory Bomb (replacing Memory Match): a bomb timer, move targets, card-swap tricks, funny fail titles, and a collectible wisdom library on wins.

## v2.9.0
- New Game Library: pick a game from a list at the top of the game window.
- Two new built-in games: Snake and Memory Match, alongside the original Jump Game.
- Support for adding your own games (paste HTML or import a file), run in an isolated sandbox.

## v2.6.1
- First stable release. Image preview and pinning, Quick Lookup, and the original Jump Game.
