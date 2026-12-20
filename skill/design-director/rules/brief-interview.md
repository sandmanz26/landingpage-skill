# Guiding the user to what they want

A vague request ("make a landing page for a wedding organizer") leaves every decision to chance.
Before research, help the user narrow it down in one short exchange, so the work scopes down
instead of drifting. Guide, do not interrogate: one message, at most five questions, each with
choices and a recommendation, and "up to you" always allowed.

Ask in English, the team's language since 2026-12-20; when a user writes in another language
(an Indonesian client), ask in theirs. Replies such as "terserah", "lanjut" and "percayakan ke AI"
mean "up to you", "go on" and "leave it to the AI".

## How every question to the user is asked (all steps and gates)

The user is often not a designer (owner, 2026-11-06: "berikan keterangan yang jelas, contoh yang
jelas": give clear explanations and clear examples). Every question, at the brief, at a gate or anywhere else, has four parts:

1. **The question in plain words**, no design jargon ("Should the colours feel calm or bold?", not
   "Do you want a monochromatic or a complementary palette?").
2. **What it changes**, in one line ("This decides whether the page feels quiet or lively").
3. **A concrete example for each choice**: a site they may know, a picture (sketch, swatch, a
   screenshot from the library), or a one-line description of how it would look for *their*
   business ("Bold: deep green across the price section, yellow for the buttons, like Quite Nice").
4. **A recommendation with its reason, and "leave it to the AI"** as an answer that is always
   accepted; the choice then follows the recommendation and is logged as such.

A question without an example is not asked: find the example first, or decide and say so.

## The one message (brief step, before the brief gate)

Ask only what is missing from the request and the project. In this order:

1. **Who and what for.** "Who is this page for, and what is the one thing they should do?"
   Offer the likely answers for this business (check a date on WhatsApp / fill in a form / buy).
2. **The product.** The Head of Product's question (`rubric/council.md`), in the four-part form:
   "What is this product for, and what changes for its users once they use it? This decides what
   the page puts first and which number tells us whether it works. Example: 'office workers stop
   queueing for lunch; we measure weekly subscriptions; only the landing page now, the ordering app
   next quarter'. Recommendation: one number you check every week. Or leave it to the AI." The answer fills the brief's `## Product` (vision, user
   and outcome, metric, scope in/out, existing patterns); "leave it to the AI" gives a proposal
   marked `(AI proposal)`. When 1 and 2 are both missing, ask them as one question, so the
   message stays at five.
3. **Sites they like.** "Send 1–3 sites you like and, if you have one, 1 you dislike. They do not
   have to be in your business." This is the strongest scoping tool: capture them
   (`capture.mjs` or inspect + evidence) and turn them into dials with
   `dials.mjs suggest <liked dirs> --dislike <dirs>`. When the user sends none, offer two or three
   from the team library (`library.mjs groups`, `library.mjs find`) by name and one line each.
4. **The feeling in three words.** Offer a short list instead of an open question: warm, calm,
   luxurious, bold, playful, tidy, traditional, modern, intimate, festive. Translate the picks into
   dial values and say the translation back ("luxurious + calm = quiet colours, type ×6 in a thin
   serif, photographs").
5. **What exists.** Photos, product UI, logo and brand colours, real prices, reviews. Ask for
   the materials as in **Materials** below; what is missing decides the imagery dial and what may
   never be invented.
6. **What is ruled out.** Colours, styles or claims the brand or the user rules out.

When the request already answers a question, do not ask it. When the user answers "up to you",
take the team's taste (`team/visual-defaults.json`) and say so in one line.

## Materials: ask for them, and say what stands in when they are missing

Owner, 2026-11-06. Missing materials are the commonest reason a page looks unfinished, and the user
often has them but does not know they matter. In the one message, ask for each of the three below
in the four-part form above (plain question, what it changes, an example, a recommendation with
"leave it to the AI"), then record the answer in the brief.

| Material | Ask, in plain words, with an example | When it is missing |
| --- | --- | --- |
| **Photos** of the real place, people, product, work | "Do you have real photos of your place, team or product? Real photos make the page feel like yours, not a template. Example: the kitchen while the catering is prepared; 5-10 phone photos are enough." | Ask which stand-in pictures they want and offer the five paths in **No photos: stand-in pictures** below (`rules/illustration.md`). **If no client photographs and no good stock photographs are found, tell the user at the start**: "The pictures on this page will be illustrations or stand-ins for now, because there are no photos and no image tool is connected", and repeat it in the deliver report with the shot list. Owner: "jika user tidak link ke mcp yang bisa generate image maka kita sampaikan bahwa kita menggunakan dummy dulu" (if the user has no image-generating tool connected, tell them we use stand-ins for now). |
| **Product UI**: screenshots, a Figma link, a screen recording (only when the product is software or has an app) | "Do you have screenshots or a Figma file of your app? Future customers want to see the product before they sign up. Example: the dashboard, the ordering screen, the phone view." | Follow up once. If there is still no interface, ask: "There is no app screen yet. Shall I make a **realistic mock with sample data** (looks like the real app, marked as a sample, you replace it later) or just a **labelled placeholder** (a box that says 'app screen')? Recommendation: the mock, because customers judge by the product. Or leave it to the AI." **"Leave it to the AI" chooses the mock.** The mock is built from the product's real features, every sample element carries `data-sample` (`inspect.mjs` reports INFO `sample-ui`), its numbers are never presented as customer results (SKILL.md: proof is never sampled), and it is listed in the deliver report. A placeholder is a labelled box with the shot needed. Owner: "follow up user untuk minta; jika belum ada interface tanya apakah perlu dibuatkan dummy atau placeholder saja" (follow up to ask; if there is no interface yet, ask whether a mock or just a placeholder is wanted). |
| **Brand assets**: logo, colours, fonts, a brand book | "Do you have a logo or official colours? If so, the page uses them; if not, I make a temporary logo from your name. Example: a PNG or SVG logo file, colour codes from your designer, or a photo of the shop sign." | A short brand kit at the direction step and a placeholder wordmark (`brand/method.md` §9), listed in the deliver report. |

### No photos: stand-in pictures (owner, 2026-11-07; paths widened 2026-11-12)

When the user has no photos, ask in the four-part form which stand-in pictures they want until
theirs exist (`rules/illustration.md` has the paths, the quality bar and the tools):

> "There are no real photos yet. Pictures decide whether the page feels alive, so I need to know
> which stand-ins you want until your photos are ready:
> **(a) Stock photos you pick**: choose them yourself on unsplash.com and paste the links here, no
> sign-up needed (example: search "catering kitchen", open a photo, right-click → *Copy image
> address*, paste `https://images.unsplash.com/photo-…`);
> **(b) Stock photos I find**: works at once without sign-up (results are uneven), or far better
> with one free *key* from Unsplash, Pexels or Pixabay (5 minutes, steps below; example: I search
> "rice boxes on an office desk" and send a sheet of 8 to choose from);
> **(c) Free AI-generated pictures**: I make draft pictures (example: "a rolled mat on a wooden
> floor, morning light"); quality is limited, there is a small watermark, and they must be
> replaced before launch;
> **(d) Designed placeholders**: simple drawn frames in your page's colours that show which photo
> goes there later (example: a trainer's silhouette labelled "trainer rolling out the mat,
> morning"), plus illustration where a section has to explain something;
> **(e) No pictures**: the page relies on type, colour and shape alone.
> Recommendation: (a) if you have 5 minutes to choose, because you know the feeling best; if not,
> (d), because a tidy placeholder beats a photo that does not quite fit. Or leave it to the AI."

- **(a) Pasted links, no key.** `photos.mjs get <link>` takes an `images.unsplash.com/…` link (the
  image loads without a key) or an `unsplash.com/photos/…` page link (needs the key, or a page
  that answers; often bot-blocked, then ask for the image address). Credit the photographer:
  `credits.json` records the name when the link allows and says "photographer unknown" with how to
  fix it when it does not (`--by "<name>" --page <photo page link>`); ask the user for the page link
  or the name. `plus.unsplash.com` (Unsplash+) is a paid licence: refused.
- **(b) Automatic search.** Works at once on Openverse and Wikimedia Commons (no key; uneven
  pictures). A free key adds far better ones; any one of the three is enough: Unsplash (steps
  below), Pexels (pexels.com/api → sign in → *Your API Key* → `PEXELS_API_KEY`) or Pixabay
  (pixabay.com/api/docs → sign in, the key is shown on that page → `PIXABAY_API_KEY`). Keys are
  stored the same way as in step 5. For Unsplash give the user these steps:
  1. Sign up at unsplash.com/join.
  2. Open unsplash.com/developers and click **Register as a developer**.
  3. Go to unsplash.com/oauth/applications → **New Application**, accept the API guidelines, give
     it a name.
  4. Copy the **Access Key** only, never the **Secret Key**. A new app runs in demo mode: about 50
     requests per hour, enough for one project.
  5. Store it as the environment variable `UNSPLASH_ACCESS_KEY`: locally in the shell profile
     (`export UNSPLASH_ACCESS_KEY=…` in `~/.zshrc` or `~/.bashrc`, then a new terminal), in a cloud
     session in the environment's settings (secrets / environment variables). **Never paste it into
     the chat and never commit it into the skill or the project.**
  Then `photos.mjs search "<subject>" --sheet .design/photos/sheet.png`, show the sheet, `get` the
  chosen ones (`rules/illustration.md` step 1).
- **(c) AI-generated drafts.** `photos.mjs generate "<what the picture shows>"` (free, no key, about
  one picture per 45 s; `rules/illustration.md` → AI-generated drafts): objects, places and light
  only, marked `data-generated`, replaced before launch. A connected image tool the user has
  replaces it.
- **(d) Designed placeholders**, with drawn illustration where a picture must explain something:
  `placeholder.mjs` (`rules/illustration.md` → Designed placeholders), with the shot list.
- **(e) No pictures.** The `imagery` dial is set to `type` (`rules/visual-dials.md`).

**"Leave it to the AI"** → search (b) with whatever keys are set and keep only pictures that pass
the quality bar (`rules/illustration.md`); every shot left over gets (d). Never (e) without the
user choosing it. Every stand-in is listed in the deliver report with the shot list; a found
photograph is never presented as the client's own. If the user says no stand-ins are needed, the
plan is (d): designed placeholders with the shot list.

**Brand strength** (owner, 2026-11-16). When the business is sold on identity (fashion, beauty,
women's products, lifestyle, food and drink brands), ask it as its own question in the four-part
form: "Do you want **strong** branding (a signature element in every section: shape, illustration,
motion; example: the arched frame and your packaging colours from the top to the footer) or
**basic first** (colours, type, a temporary logo; faster, can be strengthened later)? This decides
whether the page feels like your brand or like any online shop. Recommendation: strong. Or leave it
to the AI." The
answer is the `brand` dial (`rules/visual-dials.md`); "leave it to the AI" is `strong` in these
sectors. With `strong`, offer a `brand` run first (`modes/brand.md`) when there is no brand kit.

**Visitor facts** (`rules/floor.md` → Facts) are asked for in the same message: "What do people
usually ask before they come or order? Example: opening hours, address and parking, facilities,
prices, how to order, how to pay." The answers go to the brief's `## Visitor facts` table
(6+ rows); what the client has not answered is a marked sample or "n/a" with the reason.

Research materials (old copy, brochures, chat exports, reviews) are asked for as in
`modes/create.md` step 1 and recorded in the same section. A `section` run skips this: it works
inside a design whose materials exist.

The brief records it (`progress.mjs done brief` refuses a brief in `create`, `site` and `brand`
without a `## Materials` section that names photos, product UI, and brand assets, "n/a" allowed
when there is no product UI):

```markdown
## Materials
| Material | What exists | Plan |
| Photos | none | stand-ins: (b) photos.mjs search, keep only what passes the quality bar, credits; the rest (d) designed placeholders (placeholder.mjs) and drawn illustration, user told at the start; shot list at delivery |
| Product UI | none after a follow-up | user: "leave it to the AI" → realistic mock with sample data (data-sample) |
| Brand assets | no logo; colours free | short brand kit, placeholder wordmark |
| Image tool | none connected | - |
| Research materials | 40 Google reviews, old menu PDF | research step |
```

`progress.mjs done deliver` then wants `.design/deliver.md` to list the shot list when the brief
plans dummy, drawn or placeholder pictures, to name the AI-generated drafts when it plans them, and
the sample UI when it plans a mock.

## What the answers become

- The brief card (`.design/brief.md`) records the answers in the user's words.
- `.design/targets.suggested.json` from `dials.mjs` (or from the three words) is shown at the
  direction gate as the starting position of the dials; where the liked sites disagree, ask.
- Liked and disliked sites become references with roles (`rules/copyright.md`); their do-not-copy
  lists apply.

## Then let the user choose early, not late

At the direction gate (guided gates) build each direction's **first screen as a quick sketch**
(`.design/directions/sketch-a.html`, `-b`, `-c`): the real headline and sub, the action, the dial
values, the main picture idea; nothing below the first screen. Put them side by side with
`compare.mjs .design/directions/sketch-a.html .design/directions/sketch-b.html .design/directions/sketch-c.html --labels "<names>"`
and let the user pick or mix. Choosing from sketches costs a few minutes; choosing between finished
pages costs a whole build per page. Because the user has chosen the composition:

- the hero best-of-3 with the jury is skipped (the user already chose it);
- at standard effort the look uses two jurors (art director and customer researcher) instead of
  five, unless the user asks for more;
- full-page variants (`--variants`) stay available for thorough effort or when the user asks.
