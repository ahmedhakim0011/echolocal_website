# EchoLocal SEO and GEO keyword strategy

Researched 15 November 2026. The raw evidence is in [research/](research/):

| File | Contents |
| --- | --- |
| `keywords.md` | About 75 keywords by cluster, plus real questions |
| `autocomplete.json` | Google Autocomplete for 64 seeds (US, UK, India), plus a–z expansions |
| `questions_autocomplete.json` | Question-form autocomplete |
| `seodata_volumes.json` | Every search volume used below, with source URL and date |
| `competitors.md` | Competitor sites, pricing, page types, and ranking domains |

## How sure we are

- **Volume.** Numbers are US monthly averages from Google Ads data, as published on seodata.dev keyword pages. They are Keyword Planner buckets, so treat them as orders of magnitude. Ahrefs and Semrush figures were behind logins, and Google Trends refused requests (HTTP 429).
- **Missing numbers.** Many long-tail terms have no published number. That means nobody has looked them up yet, not that no one searches for them.
- **Autocomplete.** It proves people type a phrase, but says nothing about how many.
- **Reddit.** No forum or Reddit data was available, so the FAQ wording comes from autocomplete, not from "People also ask".
- **Rule for this site:** a page targets a term only when the term shows up in autocomplete or has a published volume. Phrases with no evidence (such as "transcription app no subscription", "airplane mode transcription" and "journalist transcription app") appear as selling points in the copy, never as page targets.

## The main finding

"Offline" terms are what make EchoLocal different, but few people search for them: "offline speech to text" gets about **70 a month** in the US. People search for **the job they want done**. So each page targets a job keyword and uses offline and private as the reason to pick EchoLocal.

## Keyword map

| Page | Primary target | Evidence (US monthly) | Supporting terms |
| --- | --- | --- | --- |
| `/features/transcribe-video-to-text/` | transcribe video to text | 8,100 | video transcription 18,100 |
| `/features/translate-audio-to-english/` | translate audio to english | 5,400 | autocomplete: "transcribe arabic audio to text", "how to translate urdu audio to english", "transcribe spanish audio" |
| `/features/live-captions/` | live caption app | live caption 3,600; captioning apps 2,900; live caption app 590; live captions app 480 | autocomplete: "best transcription app for deaf people", "apps for deaf" (UK) |
| `/features/voice-memo-to-text/` | voice memo to text | transcribe voice memo 1,900; voice memo to text 1,300 | autocomplete: "voice memo couldn't transcribe audio", "transcribe long voice memo" |
| `/features/whatsapp-voice-message-to-text/` | voice message transcription | 1,600 | autocomplete: "how to transcribe whatsapp voice messages", "translate whatsapp voice message from arabic to english" |
| `/features/srt-subtitle-generator/` | subtitle generator | 1,900; auto subtitle generator 720; srt file creator 480; srt generator 110 | autocomplete: "how to make srt file from audio" |
| `/features/ai-meeting-notes/` | ai meeting notes | 1,900, with a high cost per click ($14) | ai note taker 22,200 (broad); autocomplete: "offline meeting transcription app" |
| `/features/offline-transcription/` | offline transcription app | Autocomplete only; offline speech to text 70 | whisper transcription 1,900; "is there an offline transcription app"; "transcribe audio locally" |
| `/features/speaker-identification/` | speaker identification transcription | Autocomplete: "can whisper identify different speakers" | diarization |
| `/use-cases/interview-transcription/` | interview transcription | 1,600 | autocomplete: "how to transcribe an interview for qualitative research" |
| `/use-cases/meeting-transcription/` | meeting transcription app | 590 | "offline meeting transcription app" |
| `/use-cases/lecture-transcription/` | lecture transcription | 50 | autocomplete: "how to record a lecture on iphone" |
| `/compare/otter-ai-alternative/` | otter ai alternative | otter.ai alternative 1,600; otter ai alternative 1,300; alternatives 880; competitors 260 | autocomplete: "is otter ai safe / private", "otter ai local alternative" |
| `/` (home) | offline transcription app for iPhone and Android | brand plus category | transcription app 2,900; speech to text app 2,900; voice to text app 4,400 |

**Deliberately not targeted:**

- **"speech to text" (33,100) and "transcribe audio to text" (22,200).** Competition is high, and most people searching want a free website tool, not a phone app.
- **"whisper app" (18,100).** These searches are mostly for an unrelated social app.
- **Hindi.** It shows strong demand in India, but the app removed it from the language list.

## Competitor gaps the copy leans on

Checked on each competitor's own site on 15 November 2026. Details are in `research/competitors.md`.

1. **Android.** The closest offline competitors (Whisper Notes, Aiko, MacWhisper) are Apple-only.
2. **Captions that save the text and work offline.** Cloud caption services exist, but EchoLocal's mix of on-device captions, type-to-reply and a saved transcript was not found elsewhere.
3. **WhatsApp voice notes (OGG/Opus) and video files on the phone.** Aiko's own page says it can't open .ogg.
4. **One-time Pro.** Otter, Notta, TurboScribe and AudioPen all charge subscriptions.
5. **Features most offline apps lack.** Live dictation, speaker labels, summaries, translation and SRT/VTT in one app.

## GEO (answer engine) measures in place

- **"In short" answer box.** Every landing page opens with a 2–3 sentence, self-contained answer that names the product, platform, how it works and its limits. Answer engines quote passages like this.
- **"At a glance" facts.** These are the specific facts (formats, sizes, OS versions, prices) that AI answers like to cite.
- **Honest limits.** "Into English only", "doesn't caption phone calls", "no HIPAA certification". These make the content trustworthy and stop the app being recommended for things it can't do.
- **Structured data:**
  - home page: `MobileApplication`, `Organization`, `WebSite` and `FAQPage`;
  - each landing page: `WebPage`, `BreadcrumbList` and `FAQPage`, plus `HowTo` where it has steps;
  - all of them linked by `@id`.
- **`/llms.txt`.** A plain-text fact sheet for AI crawlers, covering what EchoLocal does, what it doesn't, and links to every page.
- **Dated facts.** Each page shows the date its facts were last checked against the app, and the comparison page cites when Otter's site was read.
- **Crawling.** `robots.txt` allows all crawlers, including AI ones. Keep it that way.

## What to do next (needs you)

1. **Store listings.** The App Store and Play descriptions in `echo_local_store/aso/` don't mention captions, speakers, summaries, translation or video yet. AI answers cite store text directly, so update them to match the site.
2. **Search Console and Bing Webmaster Tools.** Submit `sitemap.xml` after launch, then replace these estimates with real impression data after 4–6 weeks.
3. **Get listed where answers come from.** Pitch the ranking listicles named in `research/competitors.md`. Start with the Android lists, where few offline apps exist. Also submit to directories such as AlternativeTo and HearingTracker's app list.
4. **Localized pages.** Demand shows up as "X audio to English" for Arabic, Urdu, Spanish, Japanese, Korean, Vietnamese, Indonesian and Russian. Before building pages in those languages:
   - check native-language autocomplete (hl=ar, hl=ur, and so on);
   - have a native speaker test each language; Urdu and Spanish results are weak in the app's own benchmarks.
5. **Screenshots.** The feature pages use drawn illustrations for captions, speakers, summaries and translation, because there are no screenshots of these yet. Replace them with real ones when you take store screenshots.
6. **Naming conflict.** "echo transcription app" already appears in autocomplete, so watch brand searches after launch.
