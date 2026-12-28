# How this website was made

The prompts, decisions and design rules behind the new Infinnium website, so it can be changed or repeated later.

It was made in conversation with Claude Code, from 26 to 28 December 2026. The best results came from short, honest reactions to something visible: "this is 50%", "it looks repetitive", "the ending is not right".

**Contents**

1. [The result](#1-the-result)
2. [The prompts, in order](#2-the-prompts-in-order)
3. [The prompts that mattered most](#3-the-prompts-that-mattered-most)
4. [Prompts to reuse](#4-prompts-to-reuse)
5. [Design rules](#5-design-rules)
6. [Every page and its scene](#6-every-page-and-its-scene)
7. [How it works inside](#7-how-it-works-inside)
8. [What went wrong, and what we learned](#8-what-went-wrong-and-what-we-learned)
9. [How it was checked](#9-how-it-was-checked)
10. [Still to confirm with the company](#still-to-confirm-with-the-company)

## 1. The result

- 22 pages: home, three products, a solutions overview, ten solutions, partner, about, news with three articles, and contact.
- Live 3D scenes drawn in the browser. No videos and no 3D library.
- Scroll stories on the homepage, 4iG and BreachProfiler.
- First a plain demo that opens with a double-click, then the same site in Angular 19.
- The company saw the demo and approved the design.

## 2. The prompts, in order

The words in quotes are the original messages, with small typing mistakes left in. Buttons that were clicked are marked *(choice)*.

### Day 1: from idea to a full website

| Prompt | What it led to |
|---|---|
| "This is my website. You can check and get idea like in which domain i work. I am looking this website as a old look and feel. But in current phase there are many website that looks very modern and Full of interactive design … I have to make over this website and give demo to my company … Also i want it domain friendly. Just make ideas and than we are working on this. First check this web site properly and analyse this.." | An analysis of infinnium.com before any design |
| "Also we make over our product 4ig and there are different color palate, in which one is using 4075AD, 9AD0E2, F3F1E2" | The blue 4iG palette |
| "New 4iG web page, showing redesigned app screens inside it" *(choice)* | 4iG was built first |
| "Yes, build it" *(choice)* | A written design came first, then the build |
| "i want a very modern realistict and very charming website" | A higher bar: real materials and light |
| "this is just 50% of what i assuming it has to be" | A restart of the idea. Asked what was missing, the answer was everything: more realistic 3D, more motion, richer lower sections, a different style |
| "All three, one story: Data hall opens, files stream through the ring, glass files get redacted" *(choice)* | Three concepts became one scroll story on the 4iG page |
| "Infinnium homepage at this same level, in teal and coral" *(choice)* | The homepage with the infinity loop |
| A pasted copy of the site menu, and "i want this all as a full website" | All 22 pages |
| "i like this one but check it once and make it more crystal with all things perfectly align and looking good" | Sharper pictures, cut-glass materials, measured alignment |
| "Everywhere there are loops only, it looks very repeatative" | A different scene for every page. The loop stayed on the homepage only |
| Two screenshots, and "why footer looks like this and its not align for every screen … some of things are way to big like did not cover in screen" | Sizes that follow the height of the screen, not only the width |
| "if i open any solution and scrol than i see one more below why is it bug?" | A full-screen preview became a slim "Next solution" link |
| "This is the perfect. Make it as our First Prototype … at some point it looks like just chip artifacts" | A frozen first version, then real printed pages in place of blank cards |
| "I want to create a below the imagination thing. Like at the first scroll they have to say wooow till the last scroll it has to be same." | A test with pre-rendered film in Blender |

### Day 2: complete and online

| Prompt | What it led to |
|---|---|
| "just take of this render and blinder step and make it normal that is before blender" | The film was dropped. Live scenes stayed |
| Two pictures, and "can we change this loop with anything else like the orignal website pic i attache" | The interactive honeycomb |
| "is this all covers in our websire" | A page-by-page comparison with the current website |
| "Add everything: All three step diagrams as interactive sections, plus the missing details on all ten pages" *(choice)* | Step-by-step sections and "Also included" lists |
| "now each and every information is covered right?" | A second, stricter comparison that found more gaps |
| "Add all gaps … leave out unconfirmed claims" *(choice)* | Complete product pages, roles, biographies, the 4iG file pile |
| "i have to put it on netfly so other can access it" | The live demo on Netlify |

## 3. The prompts that mattered most

1. **"First check this web site properly and analyse this."** Understanding the business came before design.
2. **"This is just 50%."** It stopped a safe design early and raised the bar for everything after it.
3. **"It looks very repetitive."** One good idea used everywhere stops being special.
4. **"Show openings first."** Comparing two live versions was quicker and safer than choosing from words.
5. **"There is no line like this in the original website."** Good-sounding text still has to be true.

## 4. Prompts to reuse

Replace the words in [brackets].

**Start a makeover**
> This is my website: [address]. Read every page and tell me what the company does, who visits, and what looks old. Then give me ideas for a modern, interactive version that fits our business. Do not build yet.

**Ask for concepts**
> Build three quick live openings for [page], each with a different idea. Put them on one page so I can compare them. Leave the real website unchanged.

**Turn a feature into a story**
> Make [product] a scroll story with four or five steps. The camera should travel through the scene as I scroll. Each step shows one thing the product does, with one short headline. End at [the action you want].

**Raise the quality**
> This is about [50]% of what I imagine. Ask me what is missing before you change anything.

**Keep the style together**
> Use the same materials as the rest of the site: cut glass, printed paper and light. No plastic-looking objects. Every page needs its own scene, but they must look like one family.

**Keep the words honest**
> Take the headline from our original page: [address]. Do not invent claims or numbers. List anything we must confirm.

**Compare with the original**
> Compare this page with [address], line by line. List what is missing, what you changed and what you invented. Change nothing yet.

**Fix a layout problem**
> [Screenshot] This does not fit my screen. Find the cause, fix it on every page, and check sizes from phone to large monitor.

**Make an update later**
> Change [this] in the demo first. Check it on laptop and phone. Then bring it to Angular with `npm run netlify` and compare both versions.

## 5. Design rules

**Colours**

| Use | Infinnium pages | 4iG page |
|---|---|---|
| Main accent | `#86E5D1` mint | `#9AD0E2` sky |
| Strong colour | `#1F8377` teal | `#4075AD` blue |
| Dark text and buttons | `#08282A` | `#12263A` |
| Warning, risk, people affected | `#E76F51` coral | `#E76F51` coral |
| Light background | `#E6F1EC`, `#F9DCCF`, `#CDEBE2` | `#F3F1E2` cream |

Coral always means something: risk, private data, or a person affected.

**Type:** Manrope, stored with the site. Large, tight headlines and short sentences. Text of 16 to 21 pixels.

**Materials:** cut glass that bends what is behind it, printed paper with readable (invented) text, brass, polished wood, and points of light. Soft shadows and shiny floors. Nothing that looks like plastic.

**Motion**
- Movement must explain something: files get sorted, details get hidden, relevant files light up.
- The big moments follow the scroll, so the visitor is in control.
- People who turn off motion get still pictures with the same words.

**Layout**
- Sizes follow both the width and the height of the screen (`--s: min(1vw, 1.7vh)`), because many laptops are wide but short.
- One idea per screen. Text on the left or right, never on top of the busiest part of the scene.
- Dark and light sections alternate, and solution pages use three different layouts.

**Words**
- Plain English, short sentences, no jargon where a normal word works.
- Facts come from the current website. Claims that cannot be proven are left out.
- All people, companies and documents inside the demos are invented.

## 6. Every page and its scene

| Page | Scene | Headline |
|---|---|---|
| Home | Glass infinity loop you ride along | Know your data. Govern it in place. |
| 4iG® | Data hall, ring of files, glass documents | Govern your data where it lives |
| BreachProfiler™ | Vault breaks, pages are read, a crowd, one person | Whose data was in there? |
| ObscurePI® | Glass files with private lines covered | Hide the person. Keep the file. |
| Solutions | Ten crystal towers | Ten ways to take control |
| Data mapping | A landscape of connected points | See where your data lives. |
| Information governance | Files flowing into a crystal | One place to govern everything. |
| Archival | The data hall | Keep it safe. Find it fast. |
| Retention | Hourglass with files in the sand | Keep it as long as the law says. No longer. |
| Legal hold | A gavel; relevant files rise and glow | Preserve critical data, right where it is. |
| eDiscovery | A searchlight over a sea of files | Fewer haystacks. Faster needles. |
| Data requests | A fingerprint being scanned | Find one person across every system. |
| Redaction | Close-up of glass files | Hide the private parts. Keep the file. |
| Breach response | A crystal ball bursting with red light | Know who to notify, fast. |
| Disposition | Files dissolving into dust | Let go of what you never needed. |
| Partner | Two strands joining | Two strengths. One team. |
| About | The team's portraits | Complex work. Simple to use. |
| Contact | A globe linking Virginia and Ahmedabad | Let's look at your data together |

## 7. How it works inside

- **3D:** written directly in WebGL2, with no library. The scenes share one set of materials (`matter`), so they look like one family.
- **Speed:** the picture's sharpness adapts to the computer. Scenes stop when they are out of view.
- **The figure of light** is modelled with maths once and stored as a small table.
- **Fonts, pictures and icons** are stored with the site, so nothing loads from other websites.
- **Angular 19:** standalone components, and each page loads only what it needs. The scenes run outside Angular's change detection, and are shut down when the visitor leaves the page.
- **One source:** `tools/sync.mjs` reads the demo and creates the templates, words, styles and scenes used here.

## 8. What went wrong, and what we learned

| What happened | Lesson |
|---|---|
| The first idea, a room of file boxes, looked like a small model | Ask what is missing instead of polishing the wrong idea |
| The loop was used on almost every page | Give every page its own scene |
| Sections were too tall for a real laptop | Test the screen the visitor really has, including short ones |
| Pre-rendered film meant 8 to 9 hours of rendering and a 40 to 50 MB page | Live scenes are lighter and easier to change |
| Plastic-looking figures and an ice cube did not fit | Keep to the same materials everywhere |
| Practice frames were visible and looked blurry | Watch the first seconds of a page the way a visitor does |
| "Freeze what matters. Nothing else." was invented | Take headlines from the original, or say clearly that they are new |
| "Everything is covered" was not true at first | Compare line by line before answering |

## 9. How it was checked

- 22 pages at eight widths, from 375 to 2560 pixels: overlaps, cut-off text, readable colours, size of buttons.
- Automatic tests for links, the form and the redaction demo (in the demo project).
- Angular against the demo: text, pictures and buttons compared by position, size and colour, at laptop and phone size, with no differences.
- **Not yet checked:** real phones, Safari and Firefox.

## Still to confirm with the company

- The figures: 50+ connectors, 600+ definitions, 1500+ retention policies (one current page says 1400), 10+ PB.
- "Many tools copy your data first" and "Nothing is copied first".
- 24/7 support, and the list of connected tools and their logos.
- The headlines in section 6. Apart from Legal hold, most were written for this site and are not quotes from the current one.
- The Redaction headline: "private parts" can be misread in English. A suggestion is "Redact everything you need, all at once."
- Permission from each person for their photo and short biography.
- **Left out on purpose:** "over $1 billion in fines", "better-than-human accuracy", "750 million records", "Privacy Shield", "6R™".
