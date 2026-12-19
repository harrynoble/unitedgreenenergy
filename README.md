# United Green Energy

A one-page website for United Green Energy System, a real rooftop solar company that started in Karimpan, Idukki, in 2012 and now takes on work across Kerala. Unlike the other sites in this folder, the business is real. The name, address, phone numbers, email, hours, GSTIN and the government portal's figures come from public listings. The brands, services, warranties, accreditations and the places they have worked come from the company profile and content pack (see "Where the facts come from"). Check them with the owner before the site goes live.

The whole page is in English and in Malayalam, with a button at the top to change between them.

It's plain HTML, CSS and JavaScript, with no build step and nothing to install.

## Run it

Serve the folder and open it in a browser. In the folder, run this and go to http://localhost:5190/:

```
python -m http.server 5190
```

In this workspace the "refs" preview already serves it at http://localhost:5190/UGE/unitedgreen/. The published copy is at https://harrynoble.github.io/unitedgreenenergy/.

This file is for the site's owner and whoever looks after it. `_config.yml` tells GitHub Pages to leave it out of the published site; it can still be read in the GitHub repository itself.

Everything the page uses is in this folder: scripts, photos, logos and fonts. It loads nothing from other sites. The only outside links are the ones a visitor clicks: WhatsApp, phone, email, Google Maps, Facebook and the government portal.

## What's on the page

| Section | What it does |
|---|---|
| Header | Logo, links to five sections, the phone number, the language button ("മലയാളം" on the English page, "English" on the Malayalam one) and a WhatsApp button. Below 1100 px wide the links fold into a Menu button, which lists all eight sections. The phone number shows in full from 1360 px wide, in both languages, and as a handset from 760 px; on phones it is in the menu, and the plan bar has a Call button. Where space is short, WhatsApp becomes a round button with its own mark; below 350 px it is left out, as the plan bar has a WhatsApp button too. The language button is there at every size; below 390 px it drops its globe, so the company's name still fits on two lines. |
| Hero | The headline, one line, one button ("See your solar plan", which goes to the plan) and, right beside the button, "Free estimate in 30 seconds" with a small stopwatch. It comes in with the button, so it is among the first things a visitor reads. On phones, and on laptop screens where it would reach the roof, it sits under the button. Then a tiled roof covered in solar panels, cut out of its photo with no frame, so the hero's ice blue is its sky. On phones and upright tablets the roof sits below the words. |
| Portal band | The accreditations, each in a box with its mark: the PM Surya Ghar logo beside "Registered vendor", the ANERT emblem beside "ANERT Kerala Accredited" and the MNRE seal beside "MNRE Accredited". Below them the portal line, "60+ installations under the scheme" and "Customers rate us 4.9/5 on the subsidy portal", with a note saying when the figures were read, what they count and how anyone can check them. Generous space below it before the plan begins. |
| Your solar plan | "Start with your KSEB bill." The visitor gives their last bill in units or in rupees (typed, slid or picked), two months or one month, and home or business. The card shows the system size, the subsidy, the roof space, what the system makes, how much the KSEB bill falls, and the typical cost after the subsidy with how long it takes to pay back. "WhatsApp us this plan" opens WhatsApp with the plan already written out. |
| The government subsidy | Up to ₹78,000, paid into the household's own bank account. The deadline (31 March 2027) and the portal's 15-day and 45-day limits. A chart of the subsidy by system size, with the visitor's plan marked on it. Who can claim it, how to pay for the rest (a bank loan under the scheme, with a monthly figure for the visitor's plan, or instalments through Bajaj Finserv), and what isn't covered. |
| Across Kerala | Three photos, the coast, the midlands and the high ranges, with what changes on each kind of site: salt air, tiled and flat roofs, and lightning. Also the free maintenance visit every six months for five years. |
| Systems | On-grid, hybrid and off-grid side by side. The "KSEB supply" switch (On / Power cut) shows what each one does when the supply fails. Then microinverters for shaded roofs, "The makes we install" (panels; inverters and batteries; cables, earthing and lightning protection, each with the makers' logos, well spaced, and the warranties), and "Other solar and power solutions": four products, each with its own WhatsApp question. |
| For businesses | "From 3 kW to megawatt plants": what United Green does for a plant, why solar saves a business more, and a WhatsApp button. Then "Some of the places we have worked": four resorts, a school, a hospital and a national park, each with what it is and where, in two columns (one on phones). |
| How it works | Five steps from sending the bill to the subsidy, each with how long it takes. KSEB's net meter is marked as the wait that depends on KSEB. A line down the steps fills as the visitor scrolls. |
| Questions | Twelve common questions that open and close. |
| Contact | The two phone numbers and the email, the shop's address with whether it's open right now in Kerala time, a Google Maps link, and the site-visit form. The form opens WhatsApp, or the visitor's email, with their message written out. The page itself sends and keeps nothing, and the form says so. |
| Footer | The logo with "Let the sunshine in.", a line about the company and its accreditations; the sections; what they do; the address, phone numbers, email and hours; links to Google Maps, Facebook, WhatsApp and the portal; the GSTIN and a link back to the top. |
| Plan bar | Once the visitor scrolls past the plan card, a small bar at the bottom shows their plan's size and subsidy, with Change (on phones: Call) and WhatsApp. It hides again near the contact section. |

## Files

| File | Contents |
|---|---|
| `index.html` | The English page: text, the plan card, the table, the questions, the form, and structured data for search engines |
| `ml.html` | The same page in Malayalam, part for part |
| `styles.css` | Color tokens, fonts, layout, phone and tablet rules, the opening, reduced motion |
| `core.js` | Shared helpers, a small event system, the WhatsApp number and email address, and `UG.hold` (see "Boxes that keep their size") |
| `words.js` | Every line the scripts write, in both languages: the calculator's results, the WhatsApp and email messages, the opening hours and the power cut line |
| `plan.js` | The plan card, and everything else that shows the plan: the chart, the loan example, the plan bar, the WhatsApp links and the form's "Add my plan" line |
| `app.js` | The rest: opening hours in Kerala time, the header, the menu, keeping the hero's estimate line clear of the roof, the power cut switch, the photo and chart reveals, the steps line, the plan bar, the form, the language button and the light when something is pressed |
| `photos/` | 15 photo files (5 photos at the sizes the page uses, and a sharing picture for each language), United Green's logo and two icons, and the PM Surya Ghar, ANERT and MNRE marks |
| `photos/makes/` | The ten makers' logos |
| `fonts/` | Mona Sans, Figtree and Anek Malayalam as WOFF2 files, with their licenses |
| `_config.yml` | Tells GitHub Pages not to publish this README |
| `THIRD-PARTY-LICENSES.txt` | Who owns the fonts, photos and logos, and on what terms they're used |

The scripts load in that order at the end of both pages. A short script in the `<head>` runs before anything is drawn: it turns on the styles for JavaScript and reads the reduced motion setting. Each part of `app.js` runs on its own, so an error in one is logged to the console and the others keep working.

Without JavaScript the page still reads top to bottom. The hero keeps to the headline, the line and the button (there is no 30-second estimate without the script). The plan card shows a short guide instead ("about 240 units every two months suits a 1 kW system…"), and its WhatsApp button still opens a chat. The power cut switch and the plan bar are hidden, the menu button is hidden, and the form steps aside, leaving the phone numbers, email and shop beside it.

## Two languages

The Malayalam version is a page of its own, `ml.html`, not words swapped in by a script. It works without JavaScript, search engines can find it, and its address can be sent to someone. Both pages use the same styles, photos and scripts. The scripts look at the page's language and take their words from `words.js`.

**Changing a text means changing it twice:** in `index.html` and in `ml.html`, or in both halves of `words.js` if a script writes it. Have someone who writes Malayalam well check the Malayalam.

When a visitor presses the language button, the other page opens at the same place, with the same plan, the same questions open, the power cut switch as it was, and whatever they had typed in the form. This is passed along once, inside that browser tab, and then forgotten. It relies on the two pages having the same parts in the same order (211 of them on 18 December 2026), so keep them matched. The site doesn't remember the language between visits: `index.html` always opens in English and `ml.html` in Malayalam.

How the Malayalam is written:

- Spellings follow Kerala's newspapers: കെഎസ്ഇബി, പിഎം സൂര്യഘർ, സോളാർ, കിലോവാട്ട്, വാട്സാപ്പ്.
- Figures stay in 1, 2, 3. Sentences say "78,000 രൂപ"; the calculator and the chart say ₹78,000.
- The company's name stays in English letters in the logo and the footer, as on its signboard. So do the makers' names and the places' names. "Valliyampoikayil Building" and "Manipara P.O." are in English letters because their Malayalam spelling couldn't be confirmed. Ask the owner, then change them in `ml.html` (the contact section and the footer).
- The styles for Malayalam are in the last part of `styles.css`: headings are a little smaller, with more room between lines, because the letters are wider and stack below the line.

Each page tells search engines about the other in its `<head>` (`hreflang`), with full addresses on the published site.

## How the hero opens

The idea is the sun bringing the roof in. The light and the words start in the same instant, it takes two seconds, and it plays once:

- Sunlight crosses the roof from left to right, and the roof appears with it, with a glint of light on the panels. The roof is bright from the first moment: it is never seen dark or in shade.
- Meanwhile the headline slides up a line at a time, then the line under it, and then the button and the free estimate together. Where the headline wraps by itself (phones, and upright tablets in Malayalam), it is uncovered from the top down instead.

It ends on the plain photo. After that nothing in the hero moves unless the visitor does: the glint lies along the panels under the mouse, and on a phone it crosses them as the page is scrolled.

The stronger sunlight is the same photo made brighter in the styles (`.roof-sun`), so nothing extra is downloaded. The glint is a beam of light kept inside the four corners of the panels (`clip-path` on `.roof-glass`). It turns about the point where the lines between the panels meet, so it always lies along them. **If you change the roof photo**, measure both again: the corners, and that point (`52.7% -22.6%` in `styles.css`, where the light is drawn from too, `X` and `Y` in the "sunlight" part of `app.js`).

The opening waits until the roof photo is ready, so the light and the words stay together. If the photo takes longer than 0.9 seconds, the words go first, and the roof follows when it arrives. The opening doesn't play again when the visitor changes language, and with reduced motion none of it plays. In the browser's console, `UG.sun.state()` says where the glint is.

A refresh opens the page at the very top, so the headline is never half hidden under the header. A link to a section, such as `index.html#faq`, still opens at that section, and the browser's Back button still returns to where the visitor was.

### Keeping the words clear of the roof

The roof's size is `--roof-w` in the hero's styles, set separately for laptops, upright tablets, phones and phones held sideways. On phones and upright tablets the roof sits below the words, so they can't meet.

On laptops the roof sits beside the words, and the free-estimate line beside the button reaches furthest towards it. A small script ("hero fit" in `app.js`) knows the shape of the roof's left edge: `EDGE`, five points measured from `photos/roof-2000.webp`, from the top of the photo to its foot, each giving how far in from the left the tiles start. If the line would come within 24 px of the tiles, the script moves it under the button (the class `is-stack` on the hero), and if it would still touch them there, it wraps it short of them. It measures where the line comes to rest, not where it starts in the opening, and runs again when the window changes size and once the fonts have loaded. **If you change the roof photo or the hero's words**, measure `EDGE` again from the new photo, and check a few window sizes.

On 18 December 2026 every line of the hero's words, the button and the free-estimate line were checked against the roof's own pixels at 26 window sizes from 360 × 740 to 2560 × 1440, in both languages, and at 10 of those sizes without JavaScript. None touches the tiles, nothing scrolls sideways, and the free-estimate line is on the first screen at every size. It sits beside the button at most sizes and under it on phones and on short or narrow laptop screens (for example 1024 × 600 and 1100 × 760, and up to 1366 × 768 in Malayalam, where the line is longer).

Further down, motion is kept small: the three Kerala photos and the systems photo open out from a slightly cropped frame the first time they come into view, the chart's line draws itself once, and the line beside the five steps fills as you scroll. Nothing else moves.

## Boxes that keep their size

Nothing on the page changes size when a visitor clicks or types. That covers the plan card (the Units / Amount in ₹ switch, every figure and label, and the note), the chart's reading and the loan example under it, the power cut line and the labels in the systems table, and the header links, which turn bold for the section on screen.

Each of these boxes holds hidden copies of every wording it can show, stacked in the same spot, so it is always as big as its longest wording. The copies can't be seen, clicked, selected or heard by screen readers. The work is done by `UG.hold` in `core.js` and the `.hold` rules in `styles.css`; `plan.js` gives it every wording the card can show (`kinds()`). A wording added to `words.js` is included automatically.

On 18 December 2026 about 700 states (units and rupees, one and two months, home and business, the smallest and largest plans, the power cut on and off) were checked in both languages at 11 window sizes. Nothing moved.

## How the plan works

The numbers are at the top of `plan.js`, with their sources in the comment above them:

- **Size.** Units ÷ months ÷ (4 units × 30 days) gives the kilowatts, rounded to the nearest half kilowatt, from 1 to 10 kW. 4 units a day per kilowatt is a fair yearly average for Kerala. Above about 10 kW the card says "Planned on site".
- **A bill in rupees.** The card works out the most units whose KSEB bill comes within the amount, then sizes the system from those.
- **The bill.** KSEB's rates in force from 1 April 2025 to 31 March 2027: for a home, the first 250 units a month slab by slab and every unit at one rate above that, plus the fixed charge, meter rent and the 10% electricity duty. A two-month bill is twice the bill for half the units. For a business, the LT-VII(A) rates; its fixed charge depends on the connected load, so it is left out of both bills and the saving is the same. The fuel surcharge changes every month and is left out.
- **Subsidy.** PM Surya Ghar pays homes ₹30,000 a kilowatt for the first 2 kW and ₹18,000 for the third, so ₹30,000, ₹60,000, or ₹78,000 at most. For a business the card says "Not covered".
- **Roof.** 80 to 110 sq ft of shade-free roof per kilowatt.
- **What it makes.** Kilowatts × 4 units × 30 days × the billing months, compared with what the visitor uses now.
- **The bill falls by.** The bill now, less the bill for the units the panels don't cover. A home keeps its fixed charge for its total use and its meter rent.
- **Typical cost.** ₹60,000 to ₹70,000 a kilowatt for an on-grid system with Indian panels, less the subsidy, and how many years of savings that is.
- **Loan example.** For homes up to 3 kW: 90% of the typical price over 10 years at the scheme's rate, the RBI repo rate plus 0.5% (6.5% from 4 December 2026).

Every place that shows the plan reads the same numbers, so changing them in `plan.js` changes them everywhere.

## Keeping it up to date

Everything here is in both languages, so make each change in `ml.html` too.

- **Portal figures.** In the band under the hero: "60+ installations under the scheme", "Customers rate us 4.9/5 on the subsidy portal" and "Portal figures from November 2026". The portal listed 62 installations and a 4.9 out of 5 rating from 55 households in November 2026; the page says 60+ so it stays true as the number grows. Check pmsuryaghar.gov.in → Registered Vendors → Kerala → Idukki every few months, and change the rating if it moves.
- **Subsidy deadline.** "31 March 2027" appears in the subsidy section and in the first question, with the portal's 15-day and 45-day limits. If the scheme is extended or changed, update those, the amounts in `plan.js` and the chart labels.
- **Loan rate.** "about 6.5% a year now" in the subsidy section, and `LOAN.rate` in `plan.js`. It follows the RBI repo rate.
- **KSEB's rates.** In `plan.js` (`HOME_SLABS`, `HOME_FLAT`, `HOME_FIXED`, `BIZ_FLAT`, `DUTY`, `METER`). They run until 31 March 2027, and KSEB has asked for new rates from 1 April 2027.
- **Prices.** `PRICE` in `plan.js`.
- **Hours.** In `app.js` (`HOURS`, Sunday first, in minutes after midnight), in the contact section and in the footer.
- **Phone numbers and email.** In `index.html` (several places, including the structured data) and `core.js` (`UG.WA` for WhatsApp, `UG.MAIL`).
- **Makes and places.** In the systems and business sections. A maker's logo is an `<img>` in `photos/makes/` with the maker's name as its text, and its width in `index.html` sets its size (the height follows the file's shape). The logos sit in an even grid, three to a row where there's room and two on phones and upright tablets, so a new logo should be no wider than about 150 px. To show a name in words instead, replace the `<img>` with the name.
- **Photos.** See "Photos" below. They show Kerala and a rooftop system elsewhere, not United Green's own work. Real photos of their installations would be better, especially for the systems photo and the places they've worked.
- **The web address.** The `canonical`, `hreflang`, `og:url` and `og:image` addresses in the `<head>` of both pages point at the published copy. When the site moves to its own domain, change them there.
- **After changing `styles.css` or a `.js` file.** Both pages load them with a version tag on the end, such as `styles.css?v=20261219f`. Change that tag (all five links, in both pages) whenever one of those files changes, so visitors' browsers fetch the new file instead of mixing it with an old copy they kept.

## Color and contrast

The palette is the one supplied on 14 December 2026, "Midnight Blue + Emerald Green": midnight, emerald, coral and ice. White is added for cards, and every other color is a mix of these.

Midnight and emerald do most of the work. Coral is kept for what people press and what needs noticing, so it stands out. Ice opens the page and tints the calmer areas.

| Name | Code | Mix | Used for |
|---|---|---|---|
| midnight | `#10274D` |  | Headings, the free-estimate line, the Across Kerala and business bands, the footer, the plan bar, text on buttons, the makers' logos |
| emerald | `#27866B` |  | The subsidy figure, the chart line, the slider, focus rings |
| coral | `#EB6B4D` |  | Buttons, the plan's dot and slider handle, the power cut switch and its "Switched off" labels, a few labels on midnight |
| ice | `#D6EFF0` |  | The hero, the plan section, the steps band, number fields and switches, the chart's fill |
| white | `#FFFFFF` |  | Cards, the header once the page is scrolled, text on dark bands |
| paper | `#F6FBFC` | white + 22% ice | Page background, including the portal band |
| ink-2 | `#314566` | midnight + 14% white | Body text on tints |
| slate | `#4E5F7B` | midnight + 26% white | Quieter text |
| line | `#939EAF` | midnight + 55% white | Lines only |
| rule | `#BED7DC` | ice + 12% midnight | Hairlines |
| soft | `#AAC3CC` | ice + 22% midnight | Quieter text on midnight, such as where each place is |
| rule-d | `#405774` | midnight + 24% ice | Hairlines on midnight |
| emerald-deep | `#216F64` | emerald + 24% midnight | Small green text, ticks, the stopwatch beside the free estimate, the step numbers, "On battery" |
| emerald-band | `#26826A` | emerald + 4% midnight | The contact band |
| rule-e | `#73B09F` | emerald + 35% white | Hairlines on the contact band |
| coral-deep | `#AE584D` | coral + 28% midnight | Form errors, the power cut line, KSEB's step |

Contrast, by the WCAG formula. Normal text needs 4.5:1, large text 3:1.

| Text on background | Ratio | Result |
|---|---|---|
| midnight on paper | 14.18 | Pass |
| midnight on white | 14.79 | Pass |
| midnight on ice | 12.30 | Pass |
| midnight on coral (buttons) | 4.75 | Pass |
| ink-2 on paper | 9.26 | Pass |
| ink-2 on white | 9.66 | Pass |
| ink-2 on ice | 8.03 | Pass |
| slate on paper | 6.20 | Pass |
| slate on white | 6.47 | Pass |
| slate on ice | 5.38 | Pass |
| emerald-deep on paper | 5.71 | Pass |
| emerald-deep on white | 5.96 | Pass |
| emerald-deep on ice | 4.96 | Pass |
| white on emerald-deep | 5.96 | Pass |
| coral-deep on white | 4.88 | Pass |
| white on midnight | 14.79 | Pass |
| ice on midnight | 12.30 | Pass |
| soft on midnight | 8.02 | Pass |
| coral on midnight | 4.75 | Pass |
| white on emerald-band (contact band) | 4.68 | Pass |
| emerald on white | 4.46 | Passes for large text only, so it is used for the big subsidy figure. Small green text uses emerald-deep |
| white on emerald | 4.46 | Just short for small text, which is why the contact band is 4% deeper |
| white on coral | 3.11 | Fails for button text, so buttons use midnight text |
| coral on paper, white or ice | 3.11 or less | Never used for text |

On 18 December 2026 the same check was run on every piece of text on both pages, at laptop and phone widths: 272 pieces at 1520 px and 257 at 390 px on each page. All of them passed. Earlier checks covered the power cut view, a business plan, the form's errors and the open menu.

Text sits on the plain page, never on a photo: on laptops the hero's words are kept clear of the roof (see "Keeping the words clear of the roof"). The PM Surya Ghar, ANERT and MNRE marks keep their own colors; the makers' logos are midnight, 14:1 on the page.

To change the palette, edit the tokens at the top of `styles.css`, then rerun the contrast checks for every pair above. `theme-color` in `index.html` is the ice of the hero.

## Motion and accessibility

- Reduced motion follows the operating system setting. With it on, the hero is there from the start, the photos and the chart don't animate, the plan's figures don't flick when they change, and links scroll without gliding. There's no on-page switch for it.
- Every control works with the keyboard. There's a skip link, and an emerald focus ring (white on the dark bands).
- The plan's result is read out by screen readers a moment after the visitor stops typing or sliding. The two-way choices are buttons marked pressed or not.
- The power cut switch is a button marked pressed or not, and the line beside it says what's happening.
- The menu closes with Escape (focus goes back to the menu button), with a click outside it, or with any of its links.
- The form's errors are shown under each field, marked for screen readers, and focus goes to the first field that needs fixing.
- The seals are a list named "Accreditations". The scheme's logo is read out as "PM Surya Ghar: Muft Bijli Yojana"; the ANERT and MNRE marks are skipped by screen readers, because the words beside them already say the same. The makers' logos are read out by their names. The stopwatch beside the free estimate is skipped too.
- Each page is marked with its own language, and so is the language button, so screen readers read them with the right voice.
- Buttons are at least 38 px tall (the home or business and months choices); the main buttons are 42 to 52 px. Footer links are 16 px text with 35 px tall rows.
- **Pressing.** Phones' own grey or blue tap box is switched off. Instead a press lets the light in: a soft, warm light spreads from the point touched and fills the button, the button settles to 97.5% of its size, and on release the light fades as it finishes spreading and the button rises back. Rows (the questions, the ways to reach us, the phone menu, the form's tick box) light the same way without settling; small text links dim to half and come back. The light is warm white on coral buttons, white on dark ones and a faint coral on white and ice. It comes in over about a third of a second and goes in about half a second, with no bounce. A finger waits 60 ms before anything lights, so scrolling past a button doesn't flash it; a mouse, pen or key shows at once, and every press stays lit for at least 180 ms so the quickest tap is seen. Enter and the space bar light a button from its middle. With reduced motion on, nothing grows or settles: a plain tint comes and goes. The timing is in `app.js` ("Presses") and the look in `styles.css` ("22 Taps and clicks").
- Hover colors only apply where there is a pointer that can hover, so a tapped button on a phone doesn't stay dark after the finger lifts.
- There's no print stylesheet and no special style for Windows high contrast mode.

## Debugging

- After editing a file, reload with Ctrl+F5 (Cmd+Shift+R on a Mac). Python's simple server doesn't tell the browser to check for changes.
- In the browser console:
  - `UG.clock.fake = { y: 2026, m: 12, d: 14, day: 1, min: 600 }` pretends it's 10 am on Monday 14 December 2026 in Kerala (`day` counts from Sunday as 0, `min` is minutes after midnight). Then `UG.clock.paint()` redraws the opening status. Set `UG.clock.fake = null` to go back to the real time.
  - `UG.plan.calc()` returns the current plan. `UG.plan.state` holds the units, months, home or business, and whether the bill was given in units or rupees.
  - `UG.form.message()` returns the message the form would send.
- If the free-estimate line sits under the button on a laptop, the hero has the class `is-stack`: the script found it would come too close to the roof beside the button. If it is also wrapped, it has a `max-width` set.

## Keeping it from looking generated

The copy and design follow the same checklist as the other sites in this folder:

- Colors from the palette the user supplied: midnight, emerald, coral and ice, used flat. No gradients, glass panels, glows or gradient text.
- No invented numbers or praise. The only rating is the portal's, with its date, what it counts and where to check it.
- Concrete copy: units, kilowatts, rupees, square feet, dates and places. No "elevate", "crafted", "experience", "journey" or "seamless".
- Sentence case for headings, and no small spaced-out capital labels above them. Each section starts with its own heading and a change of band or a rule, not a label.
- The hero is set to the left, not centered, with one button (See your solar plan). The free estimate beside it is plain text, not a second button. No row of three icon cards, no emoji bullets, no filler.
- The makers' logos are drawn in one color at one height, with wide gaps, so they read as a quiet row of names, not a wall of stickers. The places are a plain list, like a directory.
- Corner radius depends on the element: every framed photo has the same small corners (`--photo-r` in `styles.css`), the cards are rounder and the buttons are fully round.
- Real photographs. Nothing on the page is drawn to look like a photo, and the hero roof is a real one with its background removed.
- Motion has a job: the opening brings the roof in with the sunlight once, the glint answers the visitor's own mouse or scrolling, the reveals mark new photos, and the steps line shows progress. Nothing counts up, and nothing fades in just because it scrolled into view.

Sources:

- [Anti-AI-slop ban list](https://github.com/Laith0003/ux-skill/wiki/Anti-AI-slop-ban-list.md)
- [How to detect AI slop in your design](https://github.com/Laith0003/ux-skill/wiki/How-to-detect-AI-slop-in-your-design)
- [7 tells that a UI is AI-generated](https://pages.thefountaininstitute.com/posts/7-tells-that-a-ui-is-ai-generated), The Fountain Institute
- [How to make your website not look AI-generated](https://21st.dev/blog/website-not-look-ai-generated), 21st.dev
- [Signs of AI writing](https://www.pangram.com/signs-of-ai-writing), Pangram

## Where the design's ideas came from

The layout came from looking at how solar and home-energy companies sell, in December 2026: [Octopus Energy Solar](https://octopus.energy/solar/) and [Aira](https://www.airahome.com/en-gb) in the UK, [1KOMMA5°](https://1komma5.com/de/) and [Autarq](https://www.autarq.com/) in Germany, [Tryba Solar](https://www.tryba-solar.fr/) in France, [Lunar Energy](https://www.lunarenergy.com/) and [Quilt](https://www.quilt.com/) in the US, and Indian sites that lead with the subsidy and WhatsApp. What they share: a quick estimate near the top, the subsidy in plain rupees, the steps and the waits spelled out, and one easy way to get in touch. For Kerala that way is WhatsApp, so it's the main action everywhere.

The section-by-section changes of 18 December 2026 follow the website audit supplied that day (United Green Energy Website Audit & Section-by-Section Recommendations, PDF), and the user's corrections after it.

**The footer** was made larger on 18 December 2026. No design authority gives a footer height in pixels, so it follows measured examples and the published guidance:

- Desktop: well-known sites measured at 1440 × 900 range from about 590 px (Apple, Basecamp) to about 1,300 px, and the usual advice is 300 to 600 px, avoiding 800 px or more ([Better Design](https://better-design.com/blog/website-footer), [Clique Studios](https://www.cliquestudios.com/university/resources/website-footer), [Framer Websites](https://www.framerwebsites.com/blog/website-footer-design)). This footer is 596 px tall at 1440 × 900 (615 px in Malayalam), about two-thirds of a screen, in four columns.
- Phones: keep it to one or two screens (Better Design). This one is 1,128 px at 390 × 844 (1,153 px in Malayalam), about 1⅓ screens, in one column.
- What goes in it: on a long one-page site, a "doormat" that repeats the sections, plus the address, phone, email, hours, social links and the legal line ([NN/g, Footers 101](https://www.nngroup.com/articles/footers/); [NN/g, Contact Us guidelines](https://www.nngroup.com/articles/contact-us-page/)). Groups need clear headings ([Baymard](https://baymard.com/blog/footer-ux)).
- Text and spacing: 16 px link text on a 1.5 line, as in [Material 3](https://m3.material.io/styles/typography/type-scale-tokens) and most accessibility guides, with rows taller than the 24 px minimum of [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

## Where the facts come from

| Fact on the site | Source, and when it was checked |
|---|---|
| Registered PM Surya Ghar vendor; 62 installations (shown as 60+); 4.9 out of 5 from 55 ratings (shown as "Customers rate us 4.9/5") | [pmsuryaghar.gov.in](https://pmsuryaghar.gov.in/) → Registered Vendors → Kerala → Idukki, November 2026 |
| How the ratings are collected: each household is asked to rate its installer once the system is in | MNRE's vendor rating framework, OM 318/52/2023, 24 July 2024 |
| ANERT Kerala and MNRE accreditation, and their marks | The company profile and content pack; the two marks were supplied for the site on 18 December 2026. See "Please confirm with the owner" |
| Started in 2012; the address near Bishop's House, Karimpan, Manipara P.O. 685602 | JustDial listing, the shop's signboard, India Post's records for PIN 685602 |
| +91 94970 94334, ugeidukki@gmail.com | United Green's Facebook page; the content pack |
| +91 88484 19834 | Facebook cover banner, the government portal and the content pack |
| Monday to Saturday, 9 am to 5 pm | Google Business Profile |
| "Let the sunshine in", Bajaj Finserv instalments | Facebook cover banner, the shop's signboard, the content pack |
| GSTIN 32AKQPB7044M1ZZ | The earlier United Green site and the content pack |
| The makes they install, the warranties (12 years on panels, output for up to 30 years, 5 years on workmanship), microinverters, the other products, the work for businesses, the five steps' terms and the free maintenance visits | The content pack (United Green Energy — Company Profile, Brands & Website Content Pack, PDF) |
| Excel Earthings' name | The company's own site, [excelearthings.com](https://excelearthings.com/) (Excel Earthings Pvt Ltd). The pack spells it "Excel Earthing" |
| The places they have worked | The content pack |
| Where the four Munnar resorts are | Kerala Tourism's accredited centres: [The Fog](https://www.keralatourism.org/accredited-centres/view_details/MjY0NA==), [The Munnar Queen](https://www.keralatourism.org/accredited-centres/view_details/MjYzMg==), [The Leaf](https://www.keralatourism.org/accredited-centres/view_details/MjY0NQ==); [munnar.com](https://munnar.com/vibe-resort-munnar) for Vibe and [The Munnar Queen](https://www.munnar.com/munnar-queen) |
| De Paul International Residential School, Erattayar | [Edustoke](https://www.edustoke.com/residential/idukki/de-paul-international-residential-school--erattayar), [Careers360](https://school.careers360.com/schools/de-paul-international-residential-school-pushpagiri-idukki), [Ezyschooling](https://ezyschooling.com/school/de-paul-international-residential-school-idukki) |
| Subsidy of ₹30,000, ₹60,000 or ₹78,000; who can claim it; panels made in India; a hybrid counted on its panels only; the subsidy goes to the household's own account and is processed within 15 days of KSEB's approval | [MNRE guidelines](https://mnre.gov.in/static/uploads/2025/07/fa89c9df8a171d9bfb30e3c7124fd12e.pdf) (sections 5, 6(p), 6(s), 6(t)); [PIB backgrounder, 17 Nov 2026](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/nov/doc_10505_20261117_09330401.pdf) |
| Scheme until 31 March 2027; applications closed after 15 days without a vendor or 45 days without an installation, except those with a JanSamarth loan | MNRE guidelines, section 2(d); [PIB backgrounder, 17 Nov 2026](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/nov/doc_10505_20261117_09330401.pdf); MNRE office memorandum of 23 November 2026 on archiving inactive applications, as reported by [SolarQuarter](https://solarquarter.com/2026/11/26/mnre-introduces-phased-archiving-of-inactive-pm-surya-ghar-applications-from-november-30/) and [Energetica India](https://www.energetica-india.net/news/mnre-to-archive-inactive-pm-surya-ghar-applications-from-nov-30); [Energetica India](https://www.energetica-india.net/news/pm-surya-ghar-portal-stops-accepting-new-applications) on the portal's closing to new applications on 10 December 2026 |
| Bank loans without collateral for up to 3 kW, up to 10 years, at the repo rate plus 0.5%: about 6.5% | MNRE guidelines, section 6(r); [RBI, 4 Dec 2026](https://www.rbi.org.in/scripts/BS_PressReleaseDisplay.aspx?prid=64116) (repo rate 6.00%). 6.5% is that sum, not a figure a bank has published |
| KSEB's home and business rates, duty, meter rent | [KSEB tariff circular, 22 March 2025](https://kseb.in/uploads/Downloadtemsuppy/Tariff%20Revision%20Circular%202025-2027-17429697391004759589.pdf), valid to 31 March 2027; KSEB has asked for a revision from April 2027 ([Kerala Kaumudi](https://www.keralakaumudi.com/en/kerala/general/kerala-electricity-tariff-hike-kseb-april-2027-1834546)) |
| A home with solar keeps its fixed charge for its total use | [KSERC order in OP 43/2025, 22 Sep 2025](https://dev.erckerala.org/api/storage/orders/LQfZOqyvp09jHL15ZT13MeuAHGAxNUy7SwJzsxf6.pdf) |
| ₹60,000 to ₹70,000 a kilowatt, and the GST cut to 5% | [Kerala Kaumudi, 22 Apr 2026](https://keralakaumudi.com/en/news/news.php?id=1735466&u=) (about ₹2 lakh for 3 kW); [KSEB solar questions](https://kseb.in/uploads/Downloadtemsuppy/Frequently%20asked%20Questions-%20%20About%20solar-17165537201453270153.pdf); [Indian Bank](https://indianbank.bank.in/departments/ib-home-loan-new-roof-top-solar-scheme); [pv magazine](https://www.pv-magazine.com/2025/09/23/india-solar-module-cell-prices-fall-after-gst-cut-to-5/) |
| About 4 units per kW per day; 80 to 110 sq ft per kW | KSEB's solar questions; [Global Solar Atlas](https://globalsolaratlas.info/) for the monsoon dip |
| Surplus units carry forward to the end of the yearly settlement | [KSERC net metering regulations, 2020](https://www.cbip.org/regulationsdata/Kerala/Feb2020/KSERC_Original.pdf), [as amended in 2022](https://kseb.in/uploads/Downloadtemsuppy/RE%20Regulations%202020-Amendment%20%20apprvd%20to%20web-1700564783716009214.pdf); [KSERC order OP 64/2022](https://dev.erckerala.org/api/storage/orders/pMLZmd7OFgbSXhvCW5BbRUg1a50Y4WLpAbVHrF1R.pdf) |
| Moving a KSEB connection into a new name; the security deposit | [Kerala Electricity Supply Code](https://dev.erckerala.org/api/storage/final-regulations/cIS1TrXKOYUTvG2WI8EEUDllQNoHTknctzmuJPhr.pdf), regulation 91 (name), regulations 67(6) and 73 (deposit) |
| A business may claim accelerated depreciation and GST input credit | Income-tax Rules 2026 (40% for solar power systems); GST Notification 9/2025. GST rulings vary, so the page sends the reader to their accountant |
| Lightning arrester and earthing required | MNRE technical specifications for the scheme; [Kerala Kaumudi on lightning in Kerala](https://www.keralakaumudi.com/en/kerala/general/kerala-lightning-hotspot-district-alert-1818390) |
| On-grid systems switch off in a power cut | [MNRE consumer questions](https://jbvnl.co.in/SOLAR/MNRE%20FAQ%20for%20consumer.pdf) |

Left out on purpose:

- **Kerala's new net metering rules.** KSERC's 2025 regulations were stayed by the Kerala High Court ([LiveLaw](https://www.livelaw.in/high-court/kerala-high-court/kerala-high-court-kserc-domestic-on-grid-power-prosumer-forum-kerala-corruption-kseb-309476)), so the page describes net metering only in general terms.
- **The scheme's national totals.** Sources disagree, and they change every week.
- **Google and JustDial ratings.** They have only a few reviews; the portal's rating is used instead.
- **The makers' and the places' own photos.** They're copyrighted (see "Photos").

## Please confirm with the owner before going live

1. **Whether the subsidy portal is taking new applications.** New registrations on pmsuryaghar.gov.in closed on the night of 10 December 2026 ([Energetica India, 14 Dec 2026](https://www.energetica-india.net/news/pm-surya-ghar-portal-stops-accepting-new-applications)). The portal opened briefly on 12 December for a limited number of places, then closed again, saying it will post a notice when places are available. The first question now says that the portal stops taking new applications when it is full and asks visitors to check with United Green before applying, but the page still presents the subsidy as open until 31 March 2027. Ask the owner what they are telling customers now, and add a line to the subsidy section and the first question if needed.
2. **The MNRE seal and "MNRE Accredited".** The seal supplied for the site says "Govt. of India MNRE Approved", with "Channel partner" under it; those two words were taken off as asked, so the seal now reads as a general approval. MNRE has said that it does not authorise or empanel any vendor for rooftop solar ([PIB, December 2021](https://pib.gov.in/PressReleasePage.aspx?PRID=1779707)); vendors register under its schemes instead. United Green should hold the MNRE document the seal stands for. If it doesn't, remove the seal and change the wording here and in the footer to something like "Registered under MNRE's PM Surya Ghar scheme".
3. **The ANERT emblem and "ANERT Kerala Accredited".** That the empanelment is current, its exact name, and that ANERT lets its empanelled firms show its emblem. ANERT is a Kerala government agency, and its emblem isn't free to use without its leave.
4. **The makers' logos.** That United Green may show them. Enphase's marks need its written permission (its Installer Network gives members a limited licence). Deye's brand guide asks for its original files in its blue or reversed out, at least 15 px tall, so a navy version may need Deye's agreement. Premier Energies' and Adani Solar's website terms don't allow their marks to be used with other companies' products. Check each dealer or installer agreement; where it isn't allowed, show the maker's name in words instead.
5. **The places they have worked.** That each client is happy to be named. Which Sacred Heart Hospital it is (the pack suggests Paynkulam, Idukki). The towns were taken from public listings: Chithirapuram for the four Munnar resorts and Erattayar for the school.
6. That they take on work anywhere in Kerala, as the page says ("from Kasaragod to Thiruvananthapuram"), and how far they travel for site visits.
7. The coast: that they use the frames and bolts the page describes (hot-dip galvanised steel or aluminium, SS 304 bolts) on coastal jobs.
8. The portal figures and their date.
9. The loan rate (6.5% is worked out from the repo rate, not published by a bank), and that Bajaj Finserv instalments are still offered.
10. The "carry forward" lines in the questions about the monsoon and the KSEB bill. Kerala's settlement rules have been changing; confirm what KSEB applies now.
11. The makes, the warranties, the payment stages and the five steps, as they now appear on the page.
12. The domain. Their Facebook page lists unitedgreenenergy.in, which no longer exists.
13. A sharper logo file. `photos/logo-mark.png` was cropped from their Facebook banner.
14. The GSTIN in the footer.
15. The Malayalam. It was checked line by line, but not by a person who speaks it. Someone at United Green should read `ml.html` once, try the calculator in it, and give the Malayalam spelling of the building's name and the post office.
16. Photos of their own work, especially at the places they've worked, if they have them and the clients agree.

## How this site differs from the house rules

The rules in this folder were written for made-up businesses. United Green is real, so:

- The contact details are real and come from public listings, instead of details that can't reach anyone.
- The form doesn't say "demo". It opens WhatsApp or the visitor's email with the message written out, and says that nothing is sent until the visitor presses send there.
- No invented content from the earlier United Green site was reused (no installation counts, satisfaction scores or projects that can't be checked).
- The photos are none of the ones used on the earlier United Green sites. Only the logo, which isn't a photo, was kept.
- Other organisations' marks appear: the PM Surya Ghar scheme's logo, the ANERT emblem and an MNRE seal on the accreditations, and the makers' logos in "The makes we install". The house rules don't cover this; see "Logos" and "Please confirm with the owner".

## Photos

All five photos are from Unsplash, under the Unsplash License. None are Unsplash+ photos. Three show Kerala. The hero roof is in Nelspruit, South Africa, and the systems photo was taken in Hanoi, Vietnam. None show United Green's own work, so swap in real installation photos when there are some. The license doesn't require credit, and since nothing about how the site was made appears on the page, the credits are here.

The files in `photos/` are WebP copies, cropped and sized the way the page uses them, slightly sharpened after resizing; the two sharing pictures are JPEGs. 15 photo files, 3.26 MB in all.

The hero roof was edited more than the others: the house, garden and walls behind it were removed, the photo was mirrored so the roof rises to the right, the shadow of a chimney on the panels and a strip of silver tape on the tiles were retouched, and its colors were moved slightly toward the palette. The files are see-through around the roof, so the hero's background color can change without new photos (only the sharing pictures have the ice blue built in). To use another roof there, it has to be cut out the same way, and the hero's measurements taken again (see "How the hero opens").

| Where | Files in `photos/` | Original | Photographer |
|---|---|---|---|
| Hero: solar panels on a tiled roof, cut out | `roof-900.webp`, `-1400`, `-2000`, `-2600` | [VAegToqdX3A](https://unsplash.com/photos/VAegToqdX3A) | Sergio Martins |
| Across Kerala: the coast | `coast-600.webp`, `-960` | [hXE58aEf3io](https://unsplash.com/photos/hXE58aEf3io) | Manas Nandurkar |
| Across Kerala: the midlands, paddy fields | `midlands-600.webp`, `-1000` | [photo-1585229190075-5d94076e3c81](https://images.unsplash.com/photo-1585229190075-5d94076e3c81) (image address; the page address wasn't recorded) | Sreehari Devadas |
| Across Kerala: the high ranges | `highrange-600.webp`, `-1000` | [hgTnF-2w5fM](https://unsplash.com/photos/hgTnF-2w5fM) | Shai Pal |
| Systems: panels above a terrace, behind a flowering orchid tree | `terrace-700.webp`, `-1100`, `-1600` | [rY7NZOEiCzY](https://unsplash.com/photos/rY7NZOEiCzY) | Cong Long Vu |
| Sharing pictures (the hero roof on ice blue, with the headline in English or in Malayalam) | `share.jpg`, `share-ml.jpg` | [VAegToqdX3A](https://unsplash.com/photos/VAegToqdX3A) | Sergio Martins |

`logo-mark.png`, `icon-32.png` and `icon-180.png` are United Green's own logo.

**No photos of the places they've worked.** Only Eravikulam National Park had a photo free to reuse; the resorts', school's and hospital's own pictures and booking-site photos are copyrighted. One park among seven names would look odd, so the places are listed in words, with what each is and where. Photos of United Green's installations at those places, with the clients' agreement, would be the best addition.

## Logos

**PM Surya Ghar.** `photos/pm-surya-ghar.svg` is the scheme's logo from the national portal ([PMSuryaGharLogo.svg](https://pmsuryaghar.gov.in/assets/images/website/PMSuryaGharLogo.svg), downloaded 18 December 2026, 74,695 bytes). It is unchanged, except that the numbers in the drawing were rounded to make the file smaller (58,721 bytes). It is shown small, 40 px tall, and 34 px on phones, beside "Registered vendor", never with the Prime Minister's photo or the national emblem, and nothing on the page suggests the government endorses United Green.

**ANERT and MNRE.** `photos/anert.png` and `photos/mnre.png` were made from two pictures supplied for the site on 18 December 2026: the ANERT emblem (360 × 277 px) and a red "Govt. of India MNRE Approved" seal (554 × 554 px). As asked, the lettering under each was left out: the word "ANERT" under the emblem and "Channel partner" around the foot of the seal. Each was cut out of its white background, made about three times the size it's shown at (198 × 120 and 133 × 132 px) and saved with fewer colors, which looks the same and keeps the files small (7,878 and 4,411 bytes). They are shown at the same height as the scheme's logo, in place of the plain tick the seals had before. Neither contains the State Emblem of India, which a business may not use. See "Please confirm with the owner" before going live.

**The makers.** `photos/makes/` holds the ten makers' logos, each made from the maker's own file (from its website's header, its shop, its logo download or, for Enphase, Wikimedia Commons). Each is drawn in one color, the midnight of the text, so the row is calm and every logo is equally easy to read. In SVG files the maker's drawing is kept as it is, inside a frame trimmed to its outline, and painted midnight; in PNG files the shape is kept and filled with midnight. They sit at about the same visual size, 22 to 34 px tall, which their width in `index.html` sets, with 52 px between them on laptops (36 px on phones). On laptops each group's logos sit on one row (the five inverter makers on two); between 960 and 1200 px wide, and on tablets, the group's name sits above its logos to give them room. To change a logo, keep it in one color and a similar height.

Downloaded on 18 December 2026, each checked for scripts and outside links before use (none had any):

| Maker | Downloaded from | Size | Used as |
|---|---|---|---|
| Adani Solar | [adanisolar.com](https://www.adanisolar.com/-/media/Project/AdaniSolar/Common/logoSolar.png) | 3,602 bytes | `adani-solar.png`, 2,991 bytes |
| Waaree | [shop.waaree.com](https://cdn11.bigcommerce.com/s-unnwlv5df8/images/stencil/original/logo_final_new_1657128016__75544.original.png) | 6,344 bytes | `waaree.png`, 5,658 bytes |
| Waaree (not used) | [waaree.com](https://www.waaree.com/upload/media/image_1_1_1749036191.png) | 10,625 bytes | |
| Premier Energies | [premierenergies.com](https://cdn.prod.website-files.com/6a9fd7ce911b41e911fa6dab/6ae448d05c062727d8b73be0_PE-logo.svg) | 25,633 bytes | `premier-energies.svg`, 25,944 bytes |
| Enphase | [Wikimedia Commons](https://upload.wikimedia.org/wikipedia/commons/2/2d/Enphase_logo.svg) | 9,173 bytes | `enphase.svg`, 8,807 bytes |
| Deye | [deyeinverter.com logo download](https://www.deyeinverter.com/deyeinverter/2025/08/20/deyelogo-1.zip) | 230,854 bytes (only its logo picture, 9,246 bytes, was used) | `deye.png`, 7,434 bytes |
| Deye (not used) | [deyeinverter.com](https://www.deyeinverter.com/template/en/images/logo.png) | 4,644 bytes | |
| PVblink | [pvblink.com](https://www.pvblink.com/assets/images/PVblink%20Website%20Logo.svg) | 10,066 bytes | `pvblink.svg`, 10,170 bytes |
| UTL Solar | [utlsolar.com](https://d3nut88kxhmnud.cloudfront.net/2020/08/UTL-Solar-Final-Logo-min.png) | 13,962 bytes | `utl-solar.png`, 11,650 bytes |
| Microtek | [microtek.in](https://www.microtek.in/img/logo.svg) | 3,619 bytes | `microtek.svg`, 3,924 bytes |
| Polycab | [polycab.com](https://polycab.com/images/logo.svg) | 2,675 bytes | `polycab.svg`, 2,934 bytes |
| Polycab (not used) | [polycab.com](https://polycab.com/images/logo-gradient-trans.png) | 1,715 bytes | |
| Excel Earthings | [excelearthings.com](https://excelearthings.com/images/Excel-Earthings-Pvt-Lmt-Logo.png) | 15,715 bytes | `excel-earthings.png`, 12,191 bytes |

The ten files in `photos/makes/` come to 91,703 bytes. Ask the owner to confirm that United Green may show them (see "Please confirm with the owner").

## Fonts

Mona Sans for headings and the big figures, Figtree for text, and Anek Malayalam for everything in Malayalam, all under the SIL Open Font License 1.1, from Google Fonts. They're in `fonts/` as WOFF2 files (6 files, 149 KB in all; the English page loads 83 KB of them), each family with its license file.

The first version used Noto Serif Display, a tall serif with very thin strokes. It looked delicate beside the roof photo, so on 14 December 2026 eighteen other families were tried on the hero, and three of them on the whole page. Mona Sans, set wide (112% width) and semi-bold, is solid and calm next to the tiles and panels, and its numbers are easy to read, which matters on a page full of units and rupees. Figtree is lighter and friendlier, so headings and text stay easy to tell apart. Anek Malayalam is a sans too, with the same weight and the same open shapes, so the Malayalam page has the same look. Manjari was tried beside it and looked rounder and lighter than the rest. On the Malayalam page, figures and English letters still come from Mona Sans and Figtree.

Only one width and one weight of Mona Sans is stored, to keep the file small. Another weight needs another file. The headings use `--display` and `--display-w` in `styles.css`.

The Latin files cover English. The rupee sign comes from a separate small file for each family, loaded only when it's needed. `anek-malayalam.woff2` holds all the Malayalam letters and is loaded only by `ml.html`. `anek-malayalam-button.woff2` holds just the few letters of the language button, for the English page.

## Licenses

`THIRD-PARTY-LICENSES.txt` covers the fonts, the photos, the WhatsApp mark, the scheme's logo, the ANERT and MNRE marks, and the makers' logos. No license file covers the site's own code and copy yet.
