# EchoLocal keyword research (evidence-based), 2026-11-15

## Method and evidence strength
- **Autocomplete (AC):** 64 seeds x gl=us/gb/in plus a-z suffixes for 8 seeds (us), 400+ calls with 0 failures. A second pass of 23 question prefixes. Raw files: `research/autocomplete.json`, `research/questions_autocomplete.json`. AC shows that people type a phrase. It gives no volume. `hl=en` makes us/gb/in mostly identical. Differences appear only on broad heads (in: Hindi/"kya hai" variants, "for whatsapp"; gb: "apps for deaf").
- **Volume (V):** The only numbers I could see publicly came from **seodata.dev** keyword pages. Each page says "Monthly average for US, from the Google Ads API". Dates are per row (2026-05 to 2026-11). Saved in `research/seodata_volumes.json`. These are Keyword Planner buckets for US only. Many long-tail pages return 404 because the term has not been looked up yet, so a 404 means no data, not zero demand. Ahrefs and Semrush show numbers only behind a login or in images, so nothing usable came from them. **Google Trends:** blocked (HTTP 429).
- **Reddit:** The JSON API was blocked and `site:reddit.com` searches returned vendor pages. Question phrasing therefore comes from AC question prefixes plus SERP content.
- Zero AC results (no observable demand): "transcription app no subscription", "transcription app one time purchase", "otter ai alternative offline", "airplane mode transcription", "translate audio to english offline", "journalist transcription app", "therapy session transcription app", "offline dictation app android". Use these phrases as on-page selling points, not as page targets.

## Keyword table (V = US monthly, seodata.dev/Google Ads; AC = autocomplete, gl codes)

| Cluster | Keyword | Evidence | Intent | Target page |
|---|---|---|---|---|
| Core offline/private | offline transcription app | AC us/gb/in (+ "best", "free", "android", "is there an…") ; V: no page | Commercial | Home / /offline-transcription |
| | offline speech to text | V 70; AC us/gb/in (+app, android, whisper, ios) | Comm/Info | /offline-transcription |
| | offline speech to text app (for android) | AC us/gb/in | Commercial | /android |
| | offline audio / voice transcription app | AC us/gb/in | Commercial | /offline-transcription |
| | best offline transcription app / software | AC us (a-z) | Commercial | /offline-transcription |
| | transcribe audio to text offline (free) | AC us | Transactional | /offline-transcription |
| | speech to text without internet | AC us (+ "app without internet", "android", "ipad") | Comm/Info | /offline-transcription |
| | transcribe audio locally | AC us (a-z) | Commercial | /privacy |
| | speech to text app privacy | AC us | Commercial | /privacy |
| | transcription app without AI / that doesn't use AI | AC us | Commercial | FAQ (clarify "on-device AI, no cloud") |
| | on device transcription (iphone / android / ios) | AC us | Info/Comm | /how-it-works |
| | transcription app (iphone / android / free) | V 2,900 (app), 1,300 (free); AC us/gb/in | Commercial | Home, /iphone, /android |
| | speech to text app | V 2,900; AC us/gb/in | Commercial | Home |
| | voice to text app | V 4,400; AC us/gb/in | Commercial | Home |
| | transcribe audio to text (free) | V 22,200 / 8,100 (high competition 0.8) | Transactional | /transcribe-audio (stretch goal) |
| | dictation app / dictation app offline | V 2,900; AC us ("dictation software offline", "offline dictation app") | Commercial | /dictation |
| Voice memos | transcribe voice memo(s) | V 1,900; AC us/gb/in (+iphone, ipad, mac, free) | Trans/Info | /transcribe-voice-memos |
| | voice memo to text | V 1,300 | Transactional | same |
| | voice message transcription | V 1,600 | Transactional | same / WhatsApp page |
| | how to transcribe voice memos on iphone/android | AC us | Informational | Guide |
| | voice memo couldn't transcribe audio / transcribe long voice memo / iphone voice memo transcribe language | AC us | Info (pain point) | Guide: "When Voice Memos can't transcribe" |
| WhatsApp / import | transcribe whatsapp voice message(s) (android/iphone) | AC us/gb/in; V: no page | Transactional | /whatsapp-voice-notes |
| | whatsapp voice note to text (app/converter/free) | AC us | Transactional | same |
| | translate whatsapp voice message to english / from arabic to english | AC us | Transactional | same + /translate |
| | transcribe ogg to text / m4a to text / mp3 to text | AC us (a-z "transcribe audio ogg to text", "mp3 to text with timestamps", "mp3 to text arabic") | Transactional | /formats |
| Video | transcribe video to text | V 8,100; "video transcription" 18,100 | Transactional | /transcribe-video |
| | transcribe video to text iphone / android | AC us/gb/in ("can iphone transcribe video to text", "apps that transcribe video to text") | Transactional | same |
| | video to text app (free) | AC us/gb/in | Transactional | same |
| Subtitles | subtitle generator | V 1,900; "auto subtitle generator" 720 | Transactional | /srt-vtt-subtitles |
| | srt generator / srt file creator | V 110 / 480 | Transactional | same |
| | srt file generator from audio / generate srt from audio / generate subtitles from audio | AC us/gb/in | Transactional | same |
| | how to make srt file (from audio) | AC us | Informational | Guide |
| Captions / accessibility | live captions app | V 480; "live caption" 3,600; "captioning apps" 2,900; "live caption app" 590 | Commercial | /live-captions |
| | live caption app for deaf / captioning apps for hearing impaired | AC us/gb/in | Commercial | /live-captions |
| | speech to text app for hard of hearing / hearing impaired | AC us/gb/in (many variants) | Commercial | /live-captions |
| | best transcription app for deaf people / for hearing impaired | AC us | Commercial | /live-captions |
| | live transcribe (app / iphone / for iphone free) | AC us/gb/in (very broad, 228 a-z variants); V: no page | Navigational (Google app) + Comm | /live-transcribe-alternative-iphone |
| | live transcribe vs ava / vs otter / vs live caption | AC us | Commercial | Comparison pages |
| | does live transcribe work offline | AC us/gb/in (it does on Android with packs) | Informational | FAQ / comparison |
| Speakers | transcription with speaker identification (free / ai / audio / meeting) | AC us | Commercial | /speaker-labels |
| | transcribe audio by speaker | AC us | Commercial | same |
| | can whisper identify different speakers | AC us | Informational | FAQ |
| Summaries | ai meeting notes | V 1,900 (CPC $14); "ai note taker" 22,200 | Commercial | /ai-summaries |
| | summarize meeting notes app (best / free / ai) | AC us | Commercial | same |
| | offline meeting transcription (app) | AC us/gb/in | Commercial | /meetings |
| | meeting transcription app (iphone / android / free) | V 590; AC us/gb/in | Commercial | /meetings |
| Translate | translate audio to english | V 5,400 | Transactional | /translate-to-english |
| | translate voice memo / voice message to english (spanish, arabic, chinese, hindi) | AC us | Transactional | same |
| Use cases | lecture transcription app (free / best / reddit) | V 50 ("lecture transcription"); AC us/gb/in | Commercial | /students |
| | lecture recording (and transcription) app / record lectures app (for students) | AC us/gb/in | Commercial | /students |
| | how to record a lecture on iphone | AC us | Informational | Guide |
| | interview transcription (app / free) | V 1,600; AC us/gb/in | Commercial | /journalists-researchers |
| | how to transcribe an interview (for qualitative research) | AC us | Informational | Guide |
| | best transcription app for journalists | AC us (a-z) | Commercial | /journalists-researchers |
| | is apple dictation hipaa compliant | AC us (only HIPAA hit) | Informational | /healthcare-therapists (careful claims) |
| Whisper | whisper transcription (app) | V 1,900; "whisper ai transcription" 480; AC us | Commercial | /whisper-app |
| | whisper app iphone / android, whisper ai app iphone, openai whisper iphone app | AC us/gb/in. "whisper app" V 18,100 is mostly the old social app, so ignore it | Commercial/Nav | /whisper-app |
| | offline speech to text whisper | AC us | Commercial | /whisper-app |
| Competitor | otter ai alternative | V 1,300; "otter.ai alternative" 1,600; "…alternatives" 880; "competitors" 260; "…free" 40 | Commercial | /otter-alternative |
| | otter ai local alternative / otter ai alternatives open source | AC us | Commercial | same |
| | is otter ai safe / secure / private (reddit) | AC us | Informational | same (privacy section) |
| | is otter ai free / does otter ai cost money | AC us | Info | same |
| Languages | transcribe arabic audio (to text / free) | AC us/gb/in | Transactional | /languages/arabic |
| | arabic speech to text (app) | AC us/gb/in | Commercial | /languages/arabic |
| | urdu speech to text (app / iphone) / transcribe audio urdu to english | AC us/gb/in | Commercial | /languages/urdu |
| | transcribe spanish audio (to text) | AC us/gb/in | Transactional | /languages/spanish |
| | transcribe audio japanese / korean / chinese / vietnamese / indonesia / portuguese / german / dutch | AC us (a-z) | Transactional | /languages/* |
| | speech to text russian / vietnamese / persian offline | AC us | Commercial | /languages/* (Russian, Vietnamese only) |

**Language notes:** AC with hl=en shows strong demand for "X audio to English" (Arabic, Urdu, Spanish, Japanese, Hindi). Hindi is not supported, but gl=in is heavy with Hindi queries. Translation pages for Arabic and Urdu would need native-language AC (hl=ar, hl=ur) to check. Not done here. Name caution: AC shows "echo transcription app" as an existing query, so a product named "Echo" may already compete for brand search.

## Real questions people ask (for FAQs)
1. "is there an offline transcription app" (AC us/gb/in)
2. "does live transcribe work offline" (AC us/gb/in; Google support says yes with downloaded language packs, Android only)
3. "is there a free transcription app" (AC; V 30)
4. "can I transcribe a voice memo on iphone" (AC)
5. "how to transcribe voice memos on android" (AC)
6. "voice memo couldn't transcribe audio" / "iphone voice memo transcribe language" (AC, pain point)
7. "how to transcribe whatsapp voice messages" / "…voice notes to text" (AC; WhatsApp's built-in transcripts support few languages per beebom/soyacincau articles)
8. "how to translate whatsapp voice message from arabic to english" (AC)
9. "can iphone transcribe a video" / "is there an app that transcribes videos" (AC)
10. "is there an app that transcribes audio to text" (AC)
11. "how to make srt file from audio" (AC)
12. "what is the best transcription app for deaf people" (AC)
13. "how to get live captions on iphone / android" (AC)
14. "can whisper identify different speakers" / "can whisper ai identify speakers" (AC)
15. "is otter ai safe" / "is otter ai secure and private" / "is otter ai safe reddit" (AC)
16. "is otter ai free" / "does otter ai cost money" (AC)
17. "does otter ai notify participants" (AC)
18. "how to record a lecture on iphone" (AC)
19. "how to transcribe an interview for qualitative research" (AC)
20. "is apple dictation hipaa compliant" (AC)
21. "how to transcribe urdu audio to text" / "how to translate urdu audio to english" (AC)
22. "how to transcribe arabic audio" (AC)
23. "is it legal to transcribe a phone call" (AC under "confidential transcription app")
24. "transcribe audio longer than 30 minutes" (AC, length-limit pain point)

## Bottom line
- The best-evidenced, winnable targets: **otter ai alternative** (~1.3-1.6K, privacy angle backed by "is otter ai safe" questions), **transcribe voice memo / voice memo to text** (1.3-1.9K), **live captions app / captioning apps** (480-2.9K), **interview transcription** (1.6K), **whisper transcription** (1.9K), **subtitle/SRT generator** (110-1.9K) and **translate audio to english** (5.4K, mostly web-tool intent).
- "Offline" terms carry little volume (70/mo US for "offline speech to text"). They appear in autocomplete across all three countries, so they work as differentiators and support pages, not as traffic drivers.
- Head terms ("transcribe audio to text" 22K, "speech to text" 33K) are high-competition and web-tool dominated. Treat them as long-term goals.
