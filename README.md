# United Green Energy

A one-page website for United Green Energy System, a real rooftop solar company that started in Karimpan, Idukki, in 2012 and now takes on work across Kerala. Unlike the other sites in this folder, the business is real: the name, address, phone numbers, email, hours, GSTIN and the figures from the government portal come from public listings (see "Where the facts come from"). Check them with the owner before the site goes live.

The whole page is in English and in Malayalam, with a button at the top to change between them.

It's plain HTML, CSS and JavaScript, with no build step and nothing to install.

## Run it

Serve the folder and open it in a browser. In the folder, run this and go to http://localhost:5190/:

```
python -m http.server 5190
```

In this workspace the "refs" preview already serves it at http://localhost:5190/UGE/unitedgreen/.

Everything the page uses is in this folder: scripts, photos and fonts. It loads nothing from other sites. The only outside links are the ones a visitor clicks: WhatsApp, phone, email, Google Maps, Facebook and the government portal.

## What's on the page

| Section | What it does |
|---|---|
| Header | Logo, links to each section, the language button ("മലയാളം" on the English page, "English" on the Malayalam one) and an outlined WhatsApp button. Below 1100 px wide the links fold into a Menu button, and on phones WhatsApp becomes a round button with its own mark (below 350 px it is left out, as the plan bar has a WhatsApp button too). The language button is there at every size. |
| Hero | Kept to four things: the headline, one line, one button ("See your solar plan", which goes to the plan) and a tiled roof covered in solar panels. The roof is cut out of its photo and has no frame, so the hero's ice blue is its sky, and its tiles and panels pick up the coral and the midnight. On phones the headline, the line, the button and most of the roof fit the first screen. |
| Your solar plan | The visitor types or slides the units from their KSEB bill, picks two months or one month, and home or business. The card shows the system size, the subsidy, the roof space needed and what the system makes. "WhatsApp us this plan" opens WhatsApp with the plan already written out. |
| Portal line | United Green's listing on the PM Surya Ghar portal: registered vendor, 62 installations, rated 4.9 out of 5 by 55 customers, with the date and where anyone can check it. |
| The government subsidy | Up to ₹78,000. A chart of the subsidy by system size, with the visitor's plan marked on it. Who can claim it, how to pay for the rest (a bank loan under the scheme, or instalments through Bajaj Finserv), and what isn't covered. |
| Across Kerala | Three photos, the coast, the midlands and the high ranges, with what changes on each kind of site: salt air, tiled and flat roofs, and lightning. |
| Systems | On-grid, hybrid and off-grid side by side. The "Show a power cut" switch shows what each one does when KSEB supply fails. A line below lists the other things United Green fits. |
| How it works | Five steps from sending the bill to the subsidy, with the wait for KSEB's net meter marked as the longest. A line down the steps fills as the visitor scrolls. |
| Questions | Eight common questions that open and close. |
| Contact | The two phone numbers and the email, the shop's address with whether it's open right now in Kerala time, a Google Maps link, and the site-visit form. The form opens WhatsApp, or the visitor's email, with their message written out. The page itself sends and keeps nothing, and the form says so. |
| Footer | Shop, phone numbers, hours, GSTIN and a link back to the top. |
| Plan bar | Once the visitor scrolls past the plan card, a small bar at the bottom shows their plan's size and subsidy, with Change (on phones: Call) and WhatsApp. It hides again near the contact section. |

## Files

| File | Contents |
|---|---|
| `index.html` | The English page: text, the plan card, the table, the questions, the form, and structured data for search engines |
| `ml.html` | The same page in Malayalam, part for part |
| `styles.css` | Color tokens, fonts, layout, phone and tablet rules, the opening, reduced motion |
| `core.js` | Shared helpers, a small event system, and the WhatsApp number and email address |
| `words.js` | Every line the scripts write, in both languages: the calculator's results, the WhatsApp and email messages, the opening hours and the power cut line |
| `plan.js` | The plan card, and everything else that shows the plan: the chart, the plan bar, the WhatsApp links and the form's "Add my plan" line |
| `app.js` | The rest: opening hours in Kerala time, the header, the menu, the power cut switch, the photo and chart reveals, the steps line, the plan bar and the form |
| `photos/` | 14 photo files (5 photos at the sizes the page uses, plus the sharing preview), the logo and two icons |
| `fonts/` | Mona Sans, Figtree and Anek Malayalam as WOFF2 files, with their licenses |

The scripts load in that order at the end of both pages. A short script in the `<head>` runs before anything is drawn: it turns on the styles for JavaScript and reads the reduced motion setting. Each part of `app.js` runs on its own, so an error in one is logged to the console and the others keep working.

Without JavaScript the page still reads top to bottom. The plan card shows a short guide instead ("about 240 units every two months suits a 1 kW system…"), and its WhatsApp button still opens a chat. The power cut switch and the plan bar are hidden, the menu button is hidden, and the form is replaced by a line with the phone number and a WhatsApp link.

## Two languages

The Malayalam version is a page of its own, `ml.html`, not words swapped in by a script. It works without JavaScript, search engines can find it, and its address can be sent to someone. Both pages use the same styles, photos and scripts. The scripts look at the page's language and take their words from `words.js`.

**Changing a text means changing it twice:** in `index.html` and in `ml.html`, or in both halves of `words.js` if a script writes it. Have someone who writes Malayalam well check the Malayalam.

When a visitor presses the language button, the other page opens at the same place, with the same plan, the same questions open, the power cut switch as it was, and whatever they had typed in the form. This is passed along once, inside that browser tab, and then forgotten. The site doesn't remember the language between visits: `index.html` always opens in English and `ml.html` in Malayalam.

How the Malayalam is written:

- Spellings follow Kerala's newspapers: കെഎസ്ഇബി, പിഎം സൂര്യഘർ, സോളാർ, കിലോവാട്ട്, വാട്സാപ്പ്.
- Figures stay in 1, 2, 3. Sentences say "78,000 രൂപ"; the calculator and the chart say ₹78,000.
- The company's name stays in English letters in the logo and the footer, as on its signboard. "Valliyampoikayil Building" and "Manipara P.O." are in English letters because their Malayalam spelling couldn't be confirmed. Ask the owner, then change them in `ml.html` (the contact section and the footer).
- The styles for Malayalam are in the last part of `styles.css`: headings are a little smaller, with more room between lines, because the letters are wider and stack below the line.

Each page tells search engines about the other in its `<head>` (`hreflang`). Once the site has its own address, make those links full web addresses.

## How the hero opens

The idea is the sun bringing the roof in. The light and the words start in the same instant, it takes two seconds, and it plays once:

- Sunlight crosses the roof from left to right, and the roof appears with it, with a glint of light on the panels. The roof is bright from the first moment: it is never seen dark or in shade.
- Meanwhile the headline slides up a line at a time, then the line under it and the button follow. Where the headline wraps by itself (phones, and upright tablets in Malayalam), it is uncovered from the top down instead.

It ends on the plain photo. After that nothing in the hero moves unless the visitor does: the glint lies along the panels under the mouse, and on a phone it crosses them as the page is scrolled.

The stronger sunlight is the same photo made brighter in the styles (`.roof-sun`), so nothing extra is downloaded. The glint is a beam of light kept inside the four corners of the panels (`clip-path` on `.roof-glass`). It turns about the point where the lines between the panels meet, so it always lies along them. **If you change the roof photo**, measure both again: the corners, and that point (`52.7% -22.6%` in `styles.css`, where the light is drawn from too, `X` and `Y` in the "sunlight" part of `app.js`).

The opening waits until the roof photo is ready, so the light and the words stay together. If the photo takes longer than 0.9 seconds, the words go first, and the roof follows when it arrives. The opening doesn't play again when the visitor changes language, and with reduced motion none of it plays. In the browser's console, `UG.sun.state()` says where the glint is.

A refresh opens the page at the very top, so the headline is never half hidden under the header. A link to a section, such as `index.html#faq`, still opens at that section, and the browser's Back button still returns to where the visitor was.

The roof's size is `--roof-w` in the hero's styles, set separately for laptops, upright tablets, phones and phones held sideways. The sizes keep the words clear of the roof; after changing the headline or `--roof-w`, check a few window sizes for overlaps.

Further down, motion is kept small: the three Kerala photos and the systems photo open out from a slightly cropped frame the first time they come into view, the chart's line draws itself once, and the line beside the five steps fills as you scroll. Nothing else moves.

## How the plan works

The numbers are at the top of `plan.js`:

- **Size.** Units ÷ months ÷ (4 units × 30 days) gives the kilowatts, rounded to the nearest half kilowatt, from 1 to 10 kW. 4 units a day per kilowatt is a fair yearly average for Kerala. Above about 10 kW the card says "Over 10 kW" and "Planned on site".
- **Subsidy.** PM Surya Ghar pays homes ₹30,000 a kilowatt for the first 2 kW and ₹18,000 for the third, so ₹30,000, ₹60,000, or ₹78,000 at most. For a business the card says "Not covered".
- **Roof.** 80 to 110 sq ft of shade-free roof per kilowatt.
- **What it makes.** Kilowatts × 4 units × 30 days × the billing months, compared with what the visitor uses now.

Every place that shows the plan reads the same numbers, so changing them in `plan.js` changes them everywhere.

## Keeping it up to date

Search `index.html` for these and change them when they change:

Everything here is in both languages, so make each change in `ml.html` too.

- **Portal figures.** "62 installations listed", "Rated 4.9 out of 5 by 55 customers" and "As listed in November 2026". Check pmsuryaghar.gov.in → Registered Vendors → Kerala → Idukki every few months.
- **Subsidy deadline.** "31 March 2027" appears in the subsidy section and in a question. If the scheme is extended or changed, update both, the amounts in `plan.js` and the chart labels.
- **Loan rate.** "about 5.75% a year … That was the rate in July 2026". It follows the RBI repo rate.
- **"Checked on 11 December 2026"** under the subsidy section.
- **Hours.** In `app.js` (`HOURS`, Sunday first, in minutes after midnight) and in the footer.
- **Phone numbers and email.** In `index.html` (several places, including the structured data) and `core.js` (`UG.WA` for WhatsApp, `UG.MAIL`).
- **Photos.** See "Photos" below. They show Kerala and a rooftop system elsewhere, not United Green's own work. Real photos of their installations would be better, especially for the systems photo.
- **The sharing preview.** `photos/share.jpg`, 1200 × 630. Once the site has its own address, add a canonical link and `og:url` in the `<head>` and make the `og:image` address absolute.

## Color and contrast

The palette is the one supplied on 14 December 2026, "Midnight Blue + Emerald Green": midnight, emerald, coral and ice. White is added for cards, and every other color is a mix of these.

Midnight and emerald do most of the work. Coral is kept for what people press and what needs noticing, so it stands out. Ice opens the page and tints the calmer areas.

| Name | Code | Mix | Used for |
|---|---|---|---|
| midnight | `#10274D` |  | Headings, the Across Kerala band, the footer, the plan bar, text on buttons |
| emerald | `#27866B` |  | The subsidy figure, the chart line, ticks, the slider, focus rings |
| coral | `#EB6B4D` |  | Buttons, the plan's dot and slider handle, "Switched off", labels on midnight |
| ice | `#D6EFF0` |  | The hero, the steps band, number fields and switches, the chart's fill |
| white | `#FFFFFF` |  | Cards, the header once the page is scrolled, text on dark bands |
| paper | `#F6FBFC` | white + 22% ice | Page background |
| ink-2 | `#314566` | midnight + 14% white | Body text on tints |
| slate | `#4E5F7B` | midnight + 26% white | Quieter text |
| line | `#939EAF` | midnight + 55% white | Lines only |
| rule | `#BED7DC` | ice + 12% midnight | Hairlines |
| soft | `#AAC3CC` | ice + 22% midnight | Quieter text on midnight |
| rule-d | `#405774` | midnight + 24% ice | Hairlines on midnight |
| emerald-deep | `#216F64` | emerald + 24% midnight | Small green text, the step numbers, "On battery" |
| emerald-band | `#26826A` | emerald + 4% midnight | The contact band |
| rule-e | `#73B09F` | emerald + 35% white | Hairlines on the contact band |
| coral-deep | `#AE584D` | coral + 28% midnight | Form errors, the "Usually the longest wait" tag |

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

On 14 December 2026 the same check was run on every piece of text on the live page, including the power cut view, a business plan, the form's errors and the open menu. All of it passed.

Text sits on the plain page, never on a photo, so no photo contrast checks are needed.

To change the palette, edit the tokens at the top of `styles.css`, then rerun the contrast checks for every pair above. `theme-color` in `index.html` is the ice of the hero.

## Motion and accessibility

- Reduced motion follows the operating system setting. With it on, the hero is there from the start, the photos and the chart don't animate, the plan's figures don't flick when they change, and links scroll without gliding. There's no on-page switch for it.
- Every control works with the keyboard. There's a skip link, and an emerald focus ring (white on the dark bands).
- The plan's result is read out by screen readers a moment after the visitor stops typing or sliding. The two-way choices are buttons marked pressed or not.
- The power cut switch is a button marked pressed or not, and the line beside it says what's happening.
- The menu closes with Escape (focus goes back to the menu button), with a click outside it, or with any of its links.
- The form's errors are shown under each field, marked for screen readers, and focus goes to the first field that needs fixing.
- Each page is marked with its own language, and so is the language button, so screen readers read them with the right voice.
- Buttons are at least 38 px tall (the home or business and months choices); the main buttons are 42 to 52 px.
- There's no print stylesheet and no special style for Windows high contrast mode.

## Debugging

- After editing a file, reload with Ctrl+F5 (Cmd+Shift+R on a Mac). Python's simple server doesn't tell the browser to check for changes.
- In the browser console:
  - `UG.clock.fake = { y: 2026, m: 12, d: 14, day: 1, min: 600 }` pretends it's 10 am on Monday 14 December 2026 in Kerala (`day` counts from Sunday as 0, `min` is minutes after midnight). Then `UG.clock.paint()` redraws the opening status. Set `UG.clock.fake = null` to go back to the real time.
  - `UG.plan.calc()` returns the current plan. `UG.plan.state` holds the units, months and home or business.
  - `UG.form.message()` returns the message the form would send.

## Keeping it from looking generated

The copy and design follow the same checklist as the other sites in this folder:

- Colors from the palette the user supplied: midnight, emerald, coral and ice, used flat. No gradients, glass panels, glows or gradient text.
- No invented numbers or praise. The only rating is the portal's, with its date and where to check it.
- Concrete copy: units, kilowatts, rupees, square feet, dates and places. No "elevate", "crafted", "experience", "journey" or "seamless".
- Sentence case for headings, and no small spaced-out capital labels.
- The hero is set to the left, not centered, with one button (See your solar plan). No row of three icon cards, no emoji bullets, no filler.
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

## Where the facts come from

| Fact on the site | Source, and when it was checked |
|---|---|
| Registered PM Surya Ghar vendor; 62 installations; 4.9 out of 5 from 55 ratings | [pmsuryaghar.gov.in](https://pmsuryaghar.gov.in/) → Registered Vendors → Kerala → Idukki, November 2026 |
| Started in 2012; the address near Bishop's House, Karimpan, Manipara P.O. 685602 | JustDial listing, and the shop's signboard |
| +91 94970 94334, ugeidukki@gmail.com | United Green's Facebook page |
| +91 88484 19834 | Facebook cover banner and the government portal |
| Monday to Saturday, 9 am to 5 pm | Google Business Profile |
| Bajaj Finserv instalments; "Let the sunshine in"; the products they fit | Facebook cover banner, shop signboard, installation photos |
| GSTIN 32AKQPB7044M1ZZ | The earlier United Green site |
| Subsidy of ₹30,000, ₹60,000 or ₹78,000; who can claim it; panels made in India; a hybrid counted on its panels only | pmsuryaghar.gov.in; [MNRE guidelines](https://mnre.gov.in/static/uploads/2025/07/fa89c9df8a171d9bfb30e3c7124fd12e.pdf); [PIB backgrounder, 17 Nov 2026](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/nov/doc_10505_20261117_09330401.pdf); checked 11 December 2026 |
| Scheme until 31 March 2027; applications closed after 15 days without a vendor or 45 days without an installation | [PIB backgrounder](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/nov/doc_10505_20261117_09330401.pdf); [Energetica India](https://www.energetica-india.net/news/mnre-to-archive-inactive-pm-surya-ghar-applications-from-nov-30) |
| Bank loans without collateral, about 5.75% for up to 10 years (July 2026) | pmsuryaghar.gov.in, Consumer Financing page |
| About 4 units per kW per day; 80 to 110 sq ft per kW | KSEB's solar questions page; [Global Solar Atlas](https://globalsolaratlas.info/) for the monsoon dip |
| Surplus units carry forward to the end of the yearly settlement | [KSERC net metering regulations, 2020](https://www.cbip.org/regulationsdata/Kerala/Feb2020/KSERC_Original.pdf); [KSERC order OP 64/2022](https://dev.erckerala.org/api/storage/orders/pMLZmd7OFgbSXhvCW5BbRUg1a50Y4WLpAbVHrF1R.pdf) |
| Lightning arrester and earthing required | MNRE technical specifications for the scheme; [Kerala Kaumudi on lightning in Kerala](https://www.keralakaumudi.com/en/kerala/general/kerala-lightning-hotspot-district-alert-1818390) |
| Panels keep more than 90% of their output after 10 years and 80% after 25 | MNRE guidelines for the scheme |
| On-grid systems switch off in a power cut | [MNRE consumer questions](https://jbvnl.co.in/SOLAR/MNRE%20FAQ%20for%20consumer.pdf) |

Left out on purpose:

- **Kerala's new net metering rules.** KSERC's 2025 regulations were stayed by the Kerala High Court ([LiveLaw](https://www.livelaw.in/high-court/kerala-high-court/kerala-high-court-kserc-domestic-on-grid-power-prosumer-forum-kerala-corruption-kseb-309476)), so the page describes net metering only in general terms.
- **Prices and payback times.** They change and depend on the roof.
- **Google and JustDial ratings.** They have only a few reviews; the portal's 55 ratings are used instead.

## Please confirm with the owner before going live

1. That they take on work anywhere in Kerala, as the page now says ("from Kasaragod to Thiruvananthapuram"), and how far they travel for site visits.
2. The coast: that they use frames and fittings made for salt air (for example hot-dip galvanised or aluminium) on coastal jobs.
3. The portal figures and their date.
4. The loan rate, and that Bajaj Finserv instalments are still offered.
5. The "Surplus units carry forward to the end of March" line in the monsoon question. Kerala's settlement rules have been changing; confirm what KSEB applies now.
6. The products in "We also supply…", and the brands they fit.
7. That the five steps match how they work.
8. The domain. Their Facebook page lists unitedgreenenergy.in.
9. A sharper logo file. `photos/logo-mark.png` was cropped from their Facebook banner.
10. The GSTIN in the footer, which comes from the earlier United Green site.
11. The Malayalam. It was checked line by line, but not by a person who speaks it. Someone at United Green should read `ml.html` once, try the calculator in it, and give the Malayalam spelling of the building's name and the post office.

## How this site differs from the house rules

The rules in this folder were written for made-up businesses. United Green is real, so:

- The contact details are real and come from public listings, instead of details that can't reach anyone.
- The form doesn't say "demo". It opens WhatsApp or the visitor's email with the message written out, and says that nothing is sent until the visitor presses send there.
- No invented content from the earlier United Green site was reused (no installation counts, satisfaction scores or projects that can't be checked).
- The photos are none of the ones used on the earlier United Green sites. Only the logo, which isn't a photo, was kept.

## Photos

All five photos are from Unsplash, under the Unsplash License. None are Unsplash+ photos. Three show Kerala. The hero roof is in Nelspruit, South Africa, and the systems photo was taken in Hanoi, Vietnam. None show United Green's own work, so swap in real installation photos when there are some. The license doesn't require credit, and since nothing about how the site was made appears on the page, the credits are here.

The files in `photos/` are WebP copies, cropped and sized the way the page uses them, slightly sharpened after resizing; the sharing preview is a JPEG. 14 files, 3.04 MB in all.

The hero roof was edited more than the others: the house, garden and walls behind it were removed, the photo was mirrored so the roof rises to the right, the shadow of a chimney on the panels and a strip of silver tape on the tiles were retouched, and its colors were moved slightly toward the palette. The files are see-through around the roof, so the hero's background color can change without new photos (only `share.jpg` has the ice blue built in). To use another roof there, it has to be cut out the same way.

| Where | Files in `photos/` | Original | Photographer |
|---|---|---|---|
| Hero: solar panels on a tiled roof, cut out | `roof-900.webp`, `-1400`, `-2000`, `-2600` | [VAegToqdX3A](https://unsplash.com/photos/VAegToqdX3A) | Sergio Martins |
| Across Kerala: the coast | `coast-600.webp`, `-960` | [hXE58aEf3io](https://unsplash.com/photos/hXE58aEf3io) | Manas Nandurkar |
| Across Kerala: the midlands, paddy fields | `midlands-600.webp`, `-1000` | [photo-1585229190075-5d94076e3c81](https://images.unsplash.com/photo-1585229190075-5d94076e3c81) (image address; the page address wasn't recorded) | Sreehari Devadas |
| Across Kerala: the high ranges | `highrange-600.webp`, `-1000` | [hgTnF-2w5fM](https://unsplash.com/photos/hgTnF-2w5fM) | Shai Pal |
| Systems: panels above a terrace, behind a flowering orchid tree | `terrace-700.webp`, `-1100`, `-1600` | [rY7NZOEiCzY](https://unsplash.com/photos/rY7NZOEiCzY) | Cong Long Vu |
| Sharing preview (the hero roof on ice blue) | `share.jpg` | [VAegToqdX3A](https://unsplash.com/photos/VAegToqdX3A) | Sergio Martins |

`logo-mark.png`, `icon-32.png` and `icon-180.png` are United Green's own logo.

## Fonts

Mona Sans for headings and the big figures, Figtree for text, and Anek Malayalam for everything in Malayalam, all under the SIL Open Font License 1.1, from Google Fonts. They're in `fonts/` as WOFF2 files (6 files, 149 KB in all; the English page loads 83 KB of them), each family with its license file.

The first version used Noto Serif Display, a tall serif with very thin strokes. It looked delicate beside the roof photo, so on 14 December 2026 eighteen other families were tried on the hero, and three of them on the whole page. Mona Sans, set wide (112% width) and semi-bold, is solid and calm next to the tiles and panels, and its numbers are easy to read, which matters on a page full of units and rupees. Figtree is lighter and friendlier, so headings and text stay easy to tell apart. Anek Malayalam is a sans too, with the same weight and the same open shapes, so the Malayalam page has the same look. Manjari was tried beside it and looked rounder and lighter than the rest. On the Malayalam page, figures and English letters still come from Mona Sans and Figtree.

Only one width and one weight of Mona Sans is stored, to keep the file small. Another weight needs another file. The headings use `--display` and `--display-w` in `styles.css`.

The Latin files cover English. The rupee sign comes from a separate small file for each family, loaded only when it's needed. `anek-malayalam.woff2` holds all the Malayalam letters and is loaded only by `ml.html`. `anek-malayalam-button.woff2` holds just the few letters of the language button, for the English page.

## Licenses

`THIRD-PARTY-LICENSES.txt` covers the fonts and photos. No license file covers the site's own code and copy yet.
