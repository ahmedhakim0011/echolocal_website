# EchoLocal competitor research: full notes

Checked: 2026-11-15, using WebSearch plus WebFetch of homepages and pricing pages.
Legend: [V] means I fetched the competitor's own page and saw it there. [S] means it came from search snippets or third-party pages and may be out of date. [?] means uncertain or conflicting.

## 1. Competitors

### Otter.ai (cloud, meetings)
- [V] Title: "Otter Meeting Agent - AI Notetaker, Transcription, Insights". Hero: "Your AI notetaker is now also your Conversational Knowledge Engine."
- [V] Nav: Use Cases (Sales, Education, Media), Resources, Enterprise, Pricing, Download (desktop, iOS, Android, Chrome ext). Blog is called "The Conversation". Related-article pages include "Speech to text" and "YouTube transcript generator" (SEO tool-style pages). No vs pages are linked from the homepage.
- [V] Pricing: Basic is free with 300 min/mo, 30 min per conversation, 3 lifetime file imports, 5 custom vocab terms, and history limited to the last 25. Pro is $16.99/mo or $8.33/mo billed annually (promo prices are shown with an asterisk). Business is $30/mo or $19.99/mo billed annually. Enterprise is custom.
- [V] Privacy: positioned on enterprise security and compliance. Cloud only (Superwhisper's comparison table also lists Otter as not working without internet [S]).
- Gaps: no offline mode, subscription, a 30-minute cap, only 3 imports on the free tier, meeting/enterprise focus, no caption mode for accessibility.

### Notta (cloud, meetings)
- [V] Title: "AI Note Taker | Free AI Meeting Transcription". Hero: "AI Note Taker to Visualize Meeting Decisions."
- [V] Nav: Features (Capture, Transcription & translation, AI features, Security), Apps & Integrations, "Built for" (Consultants, Sales, CS, Media/Podcasting, Education, Agencies), Pricing, Shop Device. Footer has vs pages for Otter, Fireflies, tl;dv and Fathom.
- [V] Free tools (/en/tools/...): audio-to-text-converter, video-to-text, voice-to-text, youtube-video-summarizer, pdf-summary, video-audio-to-blog, ai-summary, youtube-transcript-generator, plus Meet, Zoom and Teams recorders.
- [V] Pricing: free tier is 120 min/mo. Pro is from $8.17/mo billed annually.
- [V] Privacy: SOC 2 Type II and GDPR. Mentions an "on-device transcription option" (details unclear [?]). Standard processing is presumably cloud [?].

### Rev (cloud, human + AI, legal)
- [V] Title: "Investigative Intelligence & Legal Transcription Platform | Rev". Hero: "Put Rev To Work On Your Whole Case". It has pivoted to legal/investigative work.
- [V] Nav: Product, Industries (Legal, research, journalism, education, video), Resources (blog, guides, transcript library), Apps & Tools (pricing calculator, voice recorder).
- [V] Pricing: subscriptions from free up to $59.99/seat/mo. AI from $0.25/min, human from $1.99/min.
- [V] Privacy: SOC 2/3, TLS plus at-rest encryption, "never used to train third-party LLMs". Cloud.
- [S] Rev owns the "best speech to text apps for iphone" listicle (rev.com/resources/best-speech-to-text-apps-for-iphone) and an Otter-alternatives blog post.

### TurboScribe (cloud, web, Whisper)
- Homepage returned 403 to the fetch. [S] Free tier is 3 files/day at 30 min each. Unlimited is $20/mo or $10/mo billed annually, with files up to 10 h / 5 GB.
- [S] Heavy programmatic SEO: /free-whisper-transcription, /free-audio-and-video-transcription, /l/trint-alternative, /l/gotranscript-alternative, /uw/transcribe-for-free-no-account-required, and more.
- Gap: web upload to the cloud, no mobile-native live mode.

### AudioPen (cloud AI rewrite)
- [V] Title: "AudioPen | Voice Notes to Polished Text, in Any Style". Tagline: "Go from fuzzy thought to clear text".
- [V] Free tier is 3-minute recordings. Prime is $33 for 3 months, $99/yr or $159 for 2 yrs.
- [V] Apps can transcribe on-device, but the AI rewrite always runs in the cloud. Audio is deleted from servers within 48 h.
- [V] Footer sections: Tools, Alternatives, Compare, Learn.

### Speechnotes (web dictation + cloud transcription)
- [V] Tagline: "Take notes with your voice for free, or automatically transcribe audio & video recordings."
- [V] Dictation is free with ads, or $1.9/mo. Transcription is $0.1/min pay-as-you-go. Android app; the iOS app is "TextHear".
- [V] Transcription is cloud (files deleted afterwards). Dictation stays in local storage. No offline mention.

### Superwhisper (dictation, local + cloud)
- [V] Tagline: "Just speak. Write faster." Platforms: Mac, Windows, iOS, Android, Linux.
- [V] Free tier includes unlimited local Whisper models. Pro adds file transcription and translation. Monthly, yearly and lifetime options; a third-party page puts these at $8.49/mo, $84.99/yr and $249.99 lifetime [S].
- [V] Has a dedicated offline page (/offline-transcription) whose table lists Otter and Wispr Flow as not offline [S].
- [V] /vs hub with 14 dictation comparisons (/vs/wispr-flow, /vs/macwhisper, /vs/apple-dictation, /vs/voiceink ...). It includes a "How we write these" fairness note saying each comparison is written from the competitor's live website. Also /use-cases, and free tools (mic test, voice recorder, audio transcription, typing speed test, online voice-to-text).

### Wispr Flow (cloud dictation)
- [V] Title: "Wispr Flow | Voice to Text Dictation & AI Notetaker". Tagline: "Don't type, just speak."
- [V] Free tier is 2,000 words/week. Pro is a subscription. The page does not say whether processing is cloud or local; a third party says "Cloud-only, no offline mode" [S].
- [V] Persona pages: Leaders, Developers, Marketers, Creators, Customer Support, Students, Lawyers, Accessibility, Sales. Comparison pages: vs Built-in Dictation, vs Gboard, vs Apple Dictation.

### Whisper Notes (closest direct competitor: offline, iOS + Mac)
- [V] Title: "Whisper Notes - Offline Whisper Transcription App | iPhone & Mac". Hero: "Offline Whisper Transcription".
- [V] iPhone is $7.99 one-time and includes the Mac App Store build. The Mac website version is $14 one-time, or free for 5,000 words/week. Requires iPhone 12+ and iOS 18.
- [V] Privacy: "Your recordings and transcripts never leave your device." No account, no cloud, no iCloud sync.
- [V] SEO is the strongest of any indie competitor: /whisper-notes-vs-otter-ai, /superwhisper-alternative, /typeless-alternative, /notta-alternative, /alternatives, /best-offline-transcription-apps (its own comparison listicle, dated 2026-11-08), /offline-speech-to-text, /offline-transcribe, /voice-to-text-offline, /offline-transcription, /whisper-models, /languages, /mac-whisper, plus blog posts on Parakeet, diarization and offline meeting transcription. Homepage localized into about 33 languages. The FAQ says no Android version is planned, yet it has an /android waitlist page [?].
- [S] Says you can share WhatsApp audio into the app and transcribe it offline.
- Gaps: no Android, no caption mode for deaf/HoH users found [?], Apple-only.

### Aiko (Sindre Sorhus)
- [V] $24 one-time across macOS, iOS and visionOS. 14-day TestFlight trial. Whisper (large-v2 on Mac; medium or small on iOS). About 100 languages.
- [V] Exports TXT, timestamps, SRT, VTT, JSON and CSV. Translate-to-English and word replacements. Privacy label: no data collected.
- [V] Limits it states itself: no real-time transcription, editing, summaries or speaker labels; no .ogg support. EchoLocal has all of these, and .ogg/.opus matters for WhatsApp voice notes.

### MacWhisper / Whisper Transcription (Good Snooze)
- The Gumroad page fetch returned no details. [S] MacWhisper Pro is about €59–64 one-time. The iOS/Mac App Store app "Whisper Transcription" is free with in-app purchases (about $6.99/mo, $29.99/yr, $99.99 lifetime [S/?]). Mac-first.

### Just Press Record (Open Planet)
- [S] One-time $4.99–$6.99 (varies by store). Uses Apple's Speech framework, so it may hit Apple servers depending on device and language [S]. iCloud sync. Recorder first, basic transcription.

### Apple built-ins
- [S] Voice Memos transcription arrived in iOS 18 (iPhone 12+), on-device, with limited languages (count disputed [?]). Live Captions (iOS 16+) only shows captions on screen and saves no transcript [S].

### Google Live Transcribe / Recorder
- [S] Live Transcribe is free. Offline mode since March 2022, for downloaded languages only, on Pixel phones and Android devices with 6 GB+ RAM. About 70–80 languages online. Sound notifications.
- [S] Recorder is Pixel-exclusive: on-device, speaker labels, search.
- Gaps: no file import (you play audio aloud), no export formats, Android only, no Pixel-quality equivalent on other Android phones.

### Ava (captions for deaf/HoH)
- [V] Title: "Professional & AI-Based Captions for Deaf & HoH | Ava". Tagline: "Captions for All."
- [V] Services: AI Live Captions, Scribe (human), ASL. Features: SpeakerID, Ava Voice, Ava Connect, Translate.
- [V] Use-case pages: Office/Remote, Education, Healthcare, Retail, Live Events, Religious Services, K12, Universities, Venues, Public facilities. No public prices; positioned as cheaper than CART. Cloud/local not stated.
- [S] Other caption apps: Captio AI, LiveCap, "Live Transcribe" (not Google), Live Captions +, Hearo, CaptionCall (US phone calls). Soniox has persona pages such as /soniox-app/for/deaf-and-hard-of-hearing-classroom-captions.

### "Deepgram Transcribe - Speech to Text"
- [?] Could not verify a Deepgram-published app with that name. The App Store "Transcribe - Speech to Text" (id1241342461) is by DENIVIP [S]. Deepgram only has a free web tool [S].

### Indie offline iOS long tail (App Store results) [S]
OffNote, VoxScript, iTranscription, Private Recorder & Transcribe, Priviscribe, Silent Scribe, Local Voice Notes, OffScribe, TranscriAI, Whisperer, Hello Transcribe, AI Transcription: Local Whisper, Private Transcriber Offline, VoiceScriber AI, AudioScript. The category is crowded on iOS, and most of these are iPhone-only.
Android offline [S]: Transcribro (open source, whisper.cpp keyboard), Easy Transcription (Digipom), Speechnotes, Google Recorder (Pixel only). There are very few polished offline Android apps. This is the clearest gap.

## 2. Listicles / sources that rank (by query)
- "best offline transcription app iphone": whispernotes.app (/best-offline-transcription-apps, /blog/offline-speech-to-text-complete-guide, /offline-speech-to-text), fritz.ai/best-transcription-apps-for-iphone (picks NoteGPT as best overall and Aiko for offline), granola.ai/blog/best-transcription-apps-for-iphone-in-2026..., on-device-ai.pages.dev, and many App Store listings.
- "best transcription app for iphone": granola.ai, fritz.ai, sourceforge.net, fitgap.com, techjockey.com, vomo.ai, riverside.com, meowtxt.com, iamtypist.dev (x2), convertaudiototext.com, aquavoice.com.
- "otter ai alternatives": metaview.ai, vibe.us, lindy.ai, fireflies.ai, meetjamie.ai (privacy/offline angle), alternativeto.net, tldv.io, jotform.com, eesel.ai, morningdough.com, toolsforhumans.ai, amie.so, scribbl.co, fellow.ai/fellow.app, audionotes.app, rev.com, toolradar.com, toolfinder.com, aiagentrank.io. Almost all are meeting-bot vendors, so there is an open niche for "offline / mobile Otter alternative".
- "private transcription app": App Store listings, techopolis.app, producthunt (ScribeLocal), whispernotes.app/blog/best-offline-voice-memo-app-for-privacy.
- "live captions app for deaf": ava.me, disabled-world.com (Captio AI), soniox.com persona pages, rylo.com "useful apps for deaf people", hearingtracker.com app directory, plus App Store listings.
- "transcription app that works without internet": superwhisper.com/offline-transcription, openwhispr.com/use-cases/offline, plus App Store listings.
- "best offline speech to text app iphone": rev.com resources, whispernotes.app, yaps.ai/blog/best-dictation-apps-iphone, spokenly.app/blog/best-talk-to-text-apps.
- Android: zackproser.com (best Android transcription/voice apps 2026), bestforandroid.com, happyscribe.com, transkriptor.com, gotranscript.com, vomo.ai, fitgap.com.
- WhatsApp: voicenotes.com blog, gotranscript.com, wabetainfo.com, convertaudiototext.com, wildandfreetools.com, usevoicy.com.
- Reddit: no reddit.com URLs came back for any query, including a site:reddit.com query. I cannot confirm which Reddit threads AI engines cite. Likely subreddits (unverified): r/ios, r/iphone, r/androidapps, r/deaf, r/HardOfHearing, r/privacy, r/LocalLLaMA, r/productivity.

## 3. Observed GEO pattern
The answer engine's summaries leaned on vendor-owned comparison pages (whispernotes.app, superwhisper.com, yaps.ai, spokenly.app, rev.com) and App Store listings, and openly flagged them as self-promotional. Competitors' own "best X" listicles with dated pricing tables and "how we compared" notes get cited. App Store listing text is also cited directly, so the store description matters for GEO.
