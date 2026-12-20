import type { LandingPage } from '@/lib/pages-types';

/* Feature pages. Each targets one researched search intent; see docs/seo-keyword-strategy.md.
   Every claim here must match the app: check echo_local_app/docs/production-readiness.md first. */

const UPDATED = '2026-11-15';

export const featurePages: LandingPage[] = [
  {
    section: 'features',
    slug: 'offline-transcription',
    name: 'Offline transcription',
    title: 'Offline Transcription App for iPhone and Android',
    description: 'Transcribe audio to text with no internet. EchoLocal runs Whisper on your phone: no account, no upload, encrypted on the device. Free to start.',
    eyebrow: 'Works in airplane mode',
    h1: 'Offline transcription that runs on your phone.',
    lede: 'Record or import audio and video and get timestamped, editable text without a connection. The speech model runs on the device, so nothing is uploaded.',
    visual: 'offline',
    answer: 'EchoLocal is an offline transcription app for iPhone and Android. It runs OpenAI’s Whisper speech model on the phone through whisper.cpp, so recording, transcribing, speaker labels, summaries and translation all work in airplane mode. There is no account, and recordings and transcripts are stored encrypted with AES-256 on the device.',
    facts: [
      ['Platforms', 'iPhone and iPad (iOS 16.4 or later), Android 10 or later'],
      ['Speech engine', 'whisper.cpp with OpenAI Whisper models: Tiny, Base, Small, Medium'],
      ['Needs internet', 'Only to download an optional model, or to buy or restore Pro'],
      ['Account', 'None'],
      ['Storage', 'AES-256 encrypted on the device, optional Face ID, Touch ID or passcode lock'],
      ['Languages', '19, or automatic detection. [See the list](/#languages)'],
      ['Price', 'Free plan, plus a one-time Pro purchase. [Compare plans](/#pricing)'],
    ],
    blocks: [
      {
        h2: 'What works without a connection',
        paras: ['Everything you use day to day. The Tiny model is installed with the app, so you can transcribe the moment you open it, even if the phone has never been online.'],
        bullets: [
          '**Live dictation:** text appears as you speak, and recording continues with the screen locked.',
          '**Imported files:** audio and video from the Files app, the photo library, or Share and “Open with” in other apps. See [video to text](/features/transcribe-video-to-text/).',
          '**Speaker labels, summaries and translation to English**, once their models are on the phone.',
          '**Search, edit, bookmark and export**, with every word still linked to its moment in the audio.',
        ],
      },
      {
        h2: 'Why offline matters',
        paras: [
          'Most transcription services upload your recording to a server, process it there and keep a copy for some time. That is often fine. It is not fine for a source interview, a patient conversation or a meeting under NDA, and it does not work in a lecture hall with no signal. We wrote about [what happens when you upload a recording](/blog/what-happens-when-you-upload-a-recording/).',
          'Because no server does the work, there are no per-minute fees either. The free plan has unlimited live dictation, and Pro is a single purchase, not a subscription.',
        ],
      },
      {
        h2: 'Check it yourself',
        paras: ['You don’t have to take our word for it. Turn on airplane mode, record a minute, and import a file. Both work. The app only asks for a connection when you choose to download a larger model or buy Pro.'],
      },
      {
        h2: 'Better results with your own words',
        paras: ['Add names, places and jargon to **Custom words** and EchoLocal suggests those spellings to the model, which helps with names like “Dr. Okonkwo” or drug and product names. Keep the list short: too many words can make results worse.'],
      },
    ],
    table: {
      caption: 'The four speech models',
      head: ['Model', 'Size on the phone', 'Plan', 'Good for'],
      rows: [
        ['Tiny', '75 MB, installed', 'Free', 'Quick notes, older phones'],
        ['Base', '142 MB download', 'Free', 'Everyday use'],
        ['Small', '466 MB download', 'Pro', 'Accents, noisy rooms, translation'],
        ['Medium', '1.5 GB download', 'Pro', 'Best accuracy on phones with plenty of memory'],
      ],
      note: 'The app checks your phone’s memory and marks a model “Not recommended” when it is too large. More in [Whisper models compared](/blog/whisper-models-tiny-base-small-medium/).',
    },
    faq: [
      { q: 'Is there an offline transcription app for Android?', a: 'Yes. EchoLocal runs the Whisper model on Android phones (Android 10 or later) as well as on iPhone, and transcribes with no connection.' },
      { q: 'Can I transcribe audio without internet on iPhone?', a: 'Yes. Record or import audio in EchoLocal with airplane mode on. The Tiny model comes installed, so it works from the first launch.' },
      { q: 'Does EchoLocal use OpenAI Whisper?', a: 'Yes, Whisper models running locally through whisper.cpp. Nothing is sent to OpenAI or anyone else.' },
      { q: 'How accurate is offline transcription?', a: 'It depends on the language, the speaker, the room and the model. Larger models are more accurate. Try your own audio on the free Tiny and Base models before relying on it.' },
      { q: 'Is it HIPAA compliant?', a: 'EchoLocal has no HIPAA or SOC 2 certification. Keeping audio on the device can support your obligations, but check with your compliance team before using it for regulated work.' },
    ],
    related: ['/features/transcribe-video-to-text/', '/use-cases/interview-transcription/', '/compare/otter-ai-alternative/'],
    updated: UPDATED,
  },

  {
    section: 'features',
    slug: 'live-captions',
    name: 'Live captions',
    title: 'Live Captions App for Deaf and Hard of Hearing',
    description: 'Full-screen live captions on your phone, with large text, high-contrast themes and type-to-reply. Works offline and saves the conversation privately.',
    eyebrow: 'Caption mode',
    h1: 'Live captions you can read across the table.',
    lede: 'Caption mode turns speech into large, full-screen text for deaf and hard-of-hearing people. It works without a connection, and you can type a reply for the other person to read.',
    visual: 'captions',
    answer: 'EchoLocal’s caption mode is a free live captions app for iPhone and Android. It shows speech as large full-screen text with six text sizes and dark, light and yellow-on-black themes, keeps the screen on, and has a type-to-reply box that turns to face the other person. Captions run on the phone with no internet, and the conversation is saved to your encrypted library.',
    facts: [
      ['Price', 'Free, no time limit'],
      ['Text', 'Six sizes, up to very large'],
      ['Themes', 'Dark, light, and yellow on black'],
      ['Reply', 'Type to reply, shown the right way up for the other person'],
      ['Internet', 'Not needed'],
      ['Afterwards', 'Saved as a transcript you can search, edit and export'],
    ],
    blocks: [
      {
        h2: 'Made to be read in real life',
        paras: ['At a pharmacy counter, a parents’ evening or a family dinner, captions only help if you can read them at a glance. Caption mode fills the screen with the newest words, keeps the phone awake, and stays smooth in long conversations.'],
        bullets: [
          '**Large type**, in six sizes, that still fits at 200% system text size.',
          '**High-contrast themes**, including yellow on black, all checked against WCAG AA contrast.',
          '**Type to reply:** write what you want to say and the text turns to face the person opposite.',
          '**Captions in English:** with translation on, people speaking another of the supported languages appear as English text. See [translate audio to English](/features/translate-audio-to-english/).',
        ],
      },
      {
        h2: 'Private by design',
        paras: ['Doctor’s appointments and legal conversations are exactly where captions matter most, and where you least want audio sent to a server. Caption mode uses the same on-device model as the rest of EchoLocal, so nothing leaves the phone.'],
      },
      {
        h2: 'Keep the conversation',
        paras: ['When you close captions, the conversation is saved to your library on the device. You can search it later, play back any word, add [speaker labels](/features/speaker-identification/), or ask for a [summary](/features/ai-meeting-notes/). Delete it whenever you like.'],
      },
    ],
    steps: {
      howToName: 'How to use live captions on your phone',
      items: [
        { title: 'Open caption mode', text: 'Tap Full-screen captions on the record screen.' },
        { title: 'Pick a size and theme', text: 'Choose a text size and a theme you can read easily in the light you are in.' },
        { title: 'Point the phone at the speaker', text: 'Tap Start and put the phone where it can hear the person talking. Text appears within a moment of them speaking.' },
        { title: 'Reply by typing', text: 'Tap Type to reply, write your answer, and show the screen to the other person.' },
      ],
    },
    faq: [
      { q: 'What is the best live caption app for deaf people?', a: 'It depends on what you need. EchoLocal is built for in-person conversations on your own phone: large text, high-contrast themes, type-to-reply, and no internet needed. It is free and saves the text privately so you can look back at it.' },
      { q: 'Do live captions work without internet?', a: 'In EchoLocal, yes. The speech model runs on the phone, so captions work in airplane mode, underground or abroad.' },
      { q: 'Does caption mode work for phone calls?', a: 'No. It captions what the phone’s microphone hears in the room. It does not caption calls or audio playing inside other apps.' },
      { q: 'Are live captions accurate?', a: 'Captions are automatic and can miss or misread words, especially with background noise, several people talking at once, or strong accents. Moving the phone closer to the speaker helps most.' },
      { q: 'Is caption mode free?', a: 'Yes. Caption mode and live dictation are unlimited on the free plan.' },
    ],
    related: ['/features/translate-audio-to-english/', '/features/speaker-identification/', '/features/offline-transcription/'],
    updated: UPDATED,
  },

  {
    section: 'features',
    slug: 'transcribe-video-to-text',
    name: 'Video to text',
    title: 'Transcribe Video to Text on Your Phone, Offline',
    description: 'Turn MP4, MOV, MKV and other videos into timestamped text on your phone. Only the audio is used, nothing is uploaded, and you can export SRT subtitles.',
    eyebrow: 'Video and audio import',
    h1: 'Transcribe video to text, right on your phone.',
    lede: 'Pick a video from your photo library or files and EchoLocal writes out what is said, with timestamps. The video never leaves the device.',
    visual: 'video',
    answer: 'EchoLocal transcribes video files on iPhone and Android without uploading them. It reads MP4, MOV, M4V, MKV, WebM, AVI and 3GP, copies only the audio track into the app, and produces timestamped text you can edit, search and export as TXT, Markdown, or SRT and VTT subtitles. Your original video is not changed.',
    facts: [
      ['Video formats', 'MP4, MOV, M4V, MKV, WebM, AVI, 3GP'],
      ['Audio formats', 'MP3, M4A, WAV, AAC, FLAC, OGG, Opus, OGA, AIFF, CAF, WMA, WebM audio'],
      ['Where from', 'Photo library, Files, or Share and “Open with” from other apps'],
      ['Length', 'Up to 15 minutes per file free; any length with Pro'],
      ['Export', 'TXT and Markdown free; SRT and VTT with Pro'],
    ],
    blocks: [
      {
        h2: 'Only the sound is kept',
        paras: ['When you import a video, EchoLocal copies just its audio track into the encrypted library. The picture is never stored, so a long screen recording or phone video doesn’t fill up your storage twice. A video with no sound gets its own clear message instead of an empty transcript.'],
      },
      {
        h2: 'From video to subtitles',
        paras: ['Once the transcript is ready, tap any word to check it against the audio, fix names, and export SRT or VTT subtitles timed to the speech. More on the [subtitle generator](/features/srt-subtitle-generator/).'],
      },
      {
        h2: 'Long files and batches',
        paras: ['Pro removes the 15-minute limit and lets you queue several files at once. The queue shows progress and time left, carries on while you use other screens, and resumes if the app is closed mid-file.'],
      },
    ],
    steps: {
      howToName: 'How to transcribe a video on your phone',
      items: [
        { title: 'Choose the video', text: 'Tap Import, then Choose a video to open your photo library, or Choose audio or video to browse files. You can also share a video to EchoLocal from another app.' },
        { title: 'Pick the language', text: 'Choose the spoken language, or leave it on Detect automatically.' },
        { title: 'Let it transcribe', text: 'EchoLocal extracts the audio and transcribes it on the phone. You can leave the screen while it works.' },
        { title: 'Check and export', text: 'Tap words to hear them, fix anything that’s wrong, then export as text or subtitles.' },
      ],
    },
    faq: [
      { q: 'How do I convert a video to text on iPhone?', a: 'Import the video into EchoLocal from Photos or Files, choose the language, and it transcribes on the phone. Export the text or subtitles when it’s done.' },
      { q: 'Can I transcribe a video without uploading it?', a: 'Yes. EchoLocal runs the speech model on your phone, so the video and its audio stay on the device.' },
      { q: 'Can it transcribe YouTube or TikTok links?', a: 'No. EchoLocal works with video files on your phone. It does not download videos from links.' },
      { q: 'Is there a length limit?', a: 'The free plan imports files up to 15 minutes, one at a time. Pro has no length limit and can queue many files.' },
    ],
    related: ['/features/srt-subtitle-generator/', '/features/voice-memo-to-text/', '/features/whatsapp-voice-message-to-text/'],
    updated: UPDATED,
  },

  {
    section: 'features',
    slug: 'translate-audio-to-english',
    name: 'Translate to English',
    title: 'Translate Audio to English Offline, on Your Phone',
    description: 'Speak or import audio in Arabic, Spanish, Urdu, Japanese and 14 other languages and get English text. Translation runs on the phone with no internet.',
    eyebrow: 'Translate to English',
    h1: 'Hear another language. Read it in English.',
    lede: 'Turn on Translate to English and EchoLocal writes English text from speech in 18 other languages, live or from a file, without a connection.',
    visual: 'translate',
    answer: 'EchoLocal can translate speech into English text on the phone. With Translate to English turned on, live dictation, caption mode and imported audio or video in any of its 18 other supported languages, including Arabic, Urdu, Spanish, Chinese and Japanese, come out as English. It uses Whisper’s built-in translation, runs offline, and sends nothing to a translation service.',
    facts: [
      ['Direction', 'Into English only'],
      ['From', 'Arabic, Chinese, Dutch, French, German, Indonesian, Italian, Japanese, Korean, Polish, Portuguese, Russian, Spanish, Swedish, Turkish, Ukrainian, Urdu, Vietnamese'],
      ['Works on', 'Live dictation, caption mode, recordings and imported files'],
      ['Internet', 'Not needed'],
      ['Best models', 'Small or Medium (Pro) translate best'],
    ],
    blocks: [
      {
        h2: 'Where it helps',
        bullets: [
          'A voice message from family in Arabic or Urdu. See [WhatsApp voice messages](/features/whatsapp-voice-message-to-text/).',
          'A recorded lecture or interview in Spanish, French or Japanese.',
          'Following a conversation abroad in [caption mode](/features/live-captions/), with the captions in English.',
          'Video clips in another language that you need to understand or subtitle.',
        ],
      },
      {
        h2: 'What to expect',
        paras: [
          'Translation is done by the same Whisper model that transcribes, in one step. It is good at getting the meaning across, and less reliable for exact wording, names and numbers. Word timing on translated text is approximate, because the English words don’t line up one to one with the spoken ones.',
          'Larger models translate noticeably better, so use Small or Medium for anything important. Have a fluent speaker check translations you will rely on.',
        ],
      },
    ],
    steps: {
      howToName: 'How to translate audio to English on your phone',
      items: [
        { title: 'Turn on translation', text: 'In Settings, turn on Translate to English.' },
        { title: 'Choose the spoken language', text: 'Pick the language being spoken, or Detect automatically. Translation is off for English speech.' },
        { title: 'Record or import', text: 'Dictate, open caption mode, or import a file. The text appears in English.' },
      ],
    },
    faq: [
      { q: 'Can I translate Arabic audio to English offline?', a: 'Yes. Choose Arabic, or Detect automatically, turn on Translate to English, and record or import the audio. It runs on the phone.' },
      { q: 'How do I translate Urdu audio to English?', a: 'The same way: pick Urdu, turn on Translate to English, then record or import. Urdu has had less testing than other languages, so check important passages with someone fluent.' },
      { q: 'Can it translate from English into other languages?', a: 'No. Translation goes into English only.' },
      { q: 'Can I keep the original-language transcript too?', a: 'Each pass produces one text. To get both, transcribe the file once with translation off and once with it on.' },
    ],
    related: ['/features/whatsapp-voice-message-to-text/', '/features/live-captions/', '/features/transcribe-video-to-text/'],
    updated: UPDATED,
  },

  {
    section: 'features',
    slug: 'voice-memo-to-text',
    name: 'Voice memo to text',
    title: 'Voice Memo to Text, Transcribed Privately',
    description: 'Transcribe iPhone Voice Memos and Android recordings of any length, in 19 languages, without uploading them. Search, edit and export the text.',
    eyebrow: 'Voice memos',
    h1: 'Turn voice memos into text you can search.',
    lede: 'Share a recording from Voice Memos or your Android recorder to EchoLocal and get timestamped text, on the phone, in 19 languages.',
    visual: 'screen:library',
    visualAlt: 'The EchoLocal library listing transcribed recordings with dates and durations.',
    answer: 'To transcribe a voice memo with EchoLocal, share it from Voice Memos on iPhone, or from your recorder or files app on Android, and choose EchoLocal. The app transcribes it on the phone in any of 19 languages and gives you timestamped text you can tap to replay, edit, search and export. Files up to 15 minutes are free, and Pro handles any length.',
    facts: [
      ['From', 'Voice Memos (M4A), Android recorder apps, Files, other apps'],
      ['Languages', '19, chosen or detected'],
      ['Length', '15 minutes free per file; any length with Pro'],
      ['Internet', 'Not needed'],
    ],
    blocks: [
      {
        h2: 'When the built-in transcript isn’t enough',
        paras: ['Phones now offer some transcription of their own, but it can be limited to certain languages, regions or devices, and the text is hard to take anywhere. EchoLocal gives you an editable transcript in 19 languages, linked word by word to the audio, that you can export as TXT, Markdown or subtitles.'],
      },
      {
        h2: 'Long memos',
        paras: ['Pro removes the length limit, so a two-hour recording is fine. Files are processed in chunks with progress and time left, and the job resumes if the app is closed.'],
      },
      {
        h2: 'Find things later',
        paras: ['Every transcript goes into one encrypted library with full-text search, so you can find the memo where you mentioned a name or a number. Add bookmarks to important moments while listening.'],
      },
    ],
    steps: {
      howToName: 'How to transcribe a voice memo on iPhone',
      items: [
        { title: 'Open the memo', text: 'In Voice Memos, open the recording’s menu and tap Share.' },
        { title: 'Send it to EchoLocal', text: 'Choose EchoLocal in the share sheet. On Android, share from your recorder or use Open with.' },
        { title: 'Read and edit', text: 'The transcript appears in your library. Tap a word to hear it, and fix anything the model misheard.' },
      ],
    },
    faq: [
      { q: 'Can I transcribe a voice memo on iPhone?', a: 'Yes. Share the memo from Voice Memos to EchoLocal and it is transcribed on the phone.' },
      { q: 'Why couldn’t Voice Memos transcribe my audio?', a: 'Built-in transcription can depend on your language, region, device and settings. EchoLocal transcribes M4A memos in 19 languages regardless of those settings.' },
      { q: 'How do I transcribe a long voice memo?', a: 'With Pro there is no length limit. The free plan handles files up to 15 minutes.' },
      { q: 'Does the memo get uploaded?', a: 'No. EchoLocal copies it into its encrypted library on your phone and transcribes it there. Your original memo is not changed.' },
    ],
    related: ['/features/whatsapp-voice-message-to-text/', '/features/ai-meeting-notes/', '/use-cases/lecture-transcription/'],
    updated: UPDATED,
  },

  {
    section: 'features',
    slug: 'whatsapp-voice-message-to-text',
    name: 'WhatsApp voice messages',
    title: 'WhatsApp Voice Message to Text, Privately',
    description: 'Share a WhatsApp voice note to EchoLocal and read it as text, in 19 languages, or translated into English. Runs on your phone, with nothing uploaded.',
    eyebrow: 'Voice messages',
    h1: 'Read a voice message when you can’t listen.',
    lede: 'Share a WhatsApp voice note to EchoLocal and get the text in a few seconds, in its own language or in English. It never leaves your phone.',
    visual: 'translate',
    answer: 'EchoLocal transcribes WhatsApp voice messages on iPhone and Android. Share the voice note from WhatsApp to EchoLocal, and it reads the OGG/Opus audio, transcribes it on the phone in any of 19 languages, and can translate it into English. Nothing is uploaded, and the text is saved in an encrypted library.',
    facts: [
      ['Formats', 'OGG and Opus (WhatsApp voice notes), plus other audio files'],
      ['Languages', '19, or translated into English'],
      ['Internet', 'Not needed'],
      ['Price', 'Free for messages up to 15 minutes'],
    ],
    blocks: [
      {
        h2: 'Beyond the built-in option',
        paras: ['WhatsApp has its own voice message transcripts, but they cover a limited set of languages. EchoLocal works in 19, including Arabic, Urdu, Turkish, Indonesian and Vietnamese, and can [translate the message into English](/features/translate-audio-to-english/).'],
      },
      {
        h2: 'Private messages stay private',
        paras: ['Voice notes are personal. Online converters ask you to upload them; EchoLocal transcribes on the phone, stores the result encrypted, and only shares text when you choose to.'],
      },
    ],
    steps: {
      howToName: 'How to transcribe a WhatsApp voice message',
      items: [
        { title: 'Share the voice note', text: 'In WhatsApp, select the voice message and use Share or Forward to share it outside WhatsApp.' },
        { title: 'Choose EchoLocal', text: 'Pick EchoLocal from the share options. If it isn’t listed, save the file and import it from Files.' },
        { title: 'Read it', text: 'The text appears in a moment. Turn on Translate to English first if you want it in English.' },
      ],
    },
    faq: [
      { q: 'How do I transcribe WhatsApp voice messages?', a: 'Share the voice note from WhatsApp to EchoLocal. It is transcribed on your phone and saved in your library.' },
      { q: 'Can I translate a WhatsApp voice message from Arabic to English?', a: 'Yes. Turn on Translate to English in Settings, then share the voice note to EchoLocal.' },
      { q: 'Does it read my WhatsApp chats?', a: 'No. EchoLocal only sees the files you share to it. It has no access to WhatsApp itself.' },
    ],
    related: ['/features/translate-audio-to-english/', '/features/voice-memo-to-text/', '/features/offline-transcription/'],
    updated: UPDATED,
  },

  {
    section: 'features',
    slug: 'speaker-identification',
    name: 'Speaker labels',
    title: 'Speaker Identification for Transcripts, On Device',
    description: 'EchoLocal labels who said what in interviews and meetings. Speaker diarization runs on your phone, and labels carry into every export, including VTT.',
    eyebrow: 'Speaker labels',
    h1: 'See who said what.',
    lede: 'EchoLocal tells voices apart and labels each part of the transcript. Rename speakers once and the names appear everywhere, including your exports.',
    visual: 'speakers',
    answer: 'EchoLocal adds speaker labels to transcripts on the phone, a process called speaker diarization. It uses small open models (pyannote segmentation and 3D-Speaker), a one-time 29 MB download, so audio is never uploaded. You can rename speakers, move a passage to a different speaker, and the labels appear in TXT, Markdown, SRT and VTT exports.',
    facts: [
      ['Download', '29 MB, once'],
      ['Internet', 'Only for that download'],
      ['Editing', 'Rename a speaker everywhere, or move a passage to someone else'],
      ['Export', 'Labels in every format; VTT uses voice tags'],
      ['Price', '3 recordings a month free; unlimited with Pro'],
    ],
    blocks: [
      {
        h2: 'How it works',
        paras: ['Whisper writes the words but doesn’t know who spoke them. After transcription, EchoLocal runs a second set of models that split the audio by voice and match each part to a speaker. Telling it how many people speak, when you know, makes the result more accurate.'],
      },
      {
        h2: 'Where it does well, and where it doesn’t',
        paras: ['Speaker labels work best when voices sound clearly different and people take turns. Voices that sound alike, people talking over each other, and very short replies are harder. Check important passages, and fix any mistakes with a tap.'],
      },
      {
        h2: 'Made for interviews and meetings',
        paras: ['Speaker labels make an [interview transcript](/use-cases/interview-transcription/) readable at a glance and give [summaries](/features/ai-meeting-notes/) the context to say who agreed to what.'],
      },
    ],
    faq: [
      { q: 'Can Whisper identify different speakers?', a: 'Whisper on its own does not. EchoLocal adds speaker identification with separate on-device models after Whisper has transcribed the audio.' },
      { q: 'Is speaker identification done in the cloud?', a: 'No. It runs on your phone after a one-time 29 MB model download.' },
      { q: 'Can I rename speakers?', a: 'Yes. Tap a name to rename it, and it changes everywhere in that transcript and its exports.' },
      { q: 'How many speakers can it handle?', a: 'There is no fixed limit, but accuracy drops as voices become more numerous and similar. For best results, tell the app how many people speak.' },
    ],
    related: ['/use-cases/interview-transcription/', '/use-cases/meeting-transcription/', '/features/ai-meeting-notes/'],
    updated: UPDATED,
  },

  {
    section: 'features',
    slug: 'ai-meeting-notes',
    name: 'On-device summaries',
    title: 'Offline AI Meeting Notes and Summaries',
    description: 'Get a summary and action items from any transcript, made by an AI model on your phone. No cloud, no account, no meeting bot. 3 a month free.',
    eyebrow: 'Summaries',
    h1: 'AI meeting notes that never leave the room.',
    lede: 'EchoLocal summarises a transcript and pulls out action items with an AI model running on your phone. No bot joins the call and no text goes to a server.',
    visual: 'summary',
    answer: 'EchoLocal writes summaries and action items from your transcripts using an AI model on the phone. On iPhones with Apple Intelligence (iOS 26) it uses Apple’s on-device model; on Android and other iPhones it uses an open model, Qwen3 1.7B, a one-time 1.1 GB download that runs offline. Summaries stay in the transcript’s language and are stored encrypted with it.',
    facts: [
      ['iPhone', 'Apple’s on-device model, on iOS 26 with Apple Intelligence'],
      ['Android and other iPhones', 'Qwen3 1.7B, a 1.1 GB one-time download, on phones with about 6 GB of memory or more'],
      ['Output', 'A short summary and action items with owners and dates when they are mentioned'],
      ['Internet', 'Only for the one-time download'],
      ['Price', '3 a month free; unlimited with Pro'],
    ],
    blocks: [
      {
        h2: 'Notes from any recording',
        paras: ['Record a meeting in the room, import a call recording, or summarise a lecture or interview. Long transcripts are summarised in parts and then merged, so a full meeting still fits. Combine it with [speaker labels](/features/speaker-identification/) and the action items can name people.'],
      },
      {
        h2: 'Why on-device matters here',
        paras: ['Most AI note takers send the recording and transcript to a cloud model, and many join the call as a bot. EchoLocal does neither. That makes it usable for conversations covered by an NDA, a client privilege or plain good manners.'],
      },
      {
        h2: 'Always check it',
        paras: ['A summary can miss or misread things, so EchoLocal labels it as made on the device and keeps the full transcript a tap away. If you edit the transcript, the app tells you the summary is out of date and lets you make a new one.'],
      },
    ],
    faq: [
      { q: 'Is there an AI meeting notes app that works offline?', a: 'Yes. EchoLocal records or imports the meeting, transcribes it, and writes the summary and action items on the phone, all without internet once the models are downloaded.' },
      { q: 'Does it join Zoom, Teams or Google Meet?', a: 'No. There is no meeting bot. Record the meeting on your phone in the room, or import a recording you already have.' },
      { q: 'Which phones can make summaries?', a: 'iPhones with Apple Intelligence on iOS 26, and other phones with about 6 GB of memory or more, which can use the downloadable open model. The option is hidden on phones that can’t run either.' },
      { q: 'What languages can it summarise?', a: 'Summaries are written in the transcript’s language. Some languages may not be supported by the on-device model yet, and the app says so when that happens.' },
    ],
    related: ['/use-cases/meeting-transcription/', '/features/speaker-identification/', '/compare/otter-ai-alternative/'],
    updated: UPDATED,
  },

  {
    section: 'features',
    slug: 'srt-subtitle-generator',
    name: 'Subtitle generator',
    title: 'SRT and VTT Subtitle Generator for Your Phone',
    description: 'Generate SRT and WebVTT subtitles from video or audio on iPhone and Android. Timed to the speech, editable, with speaker tags. No upload.',
    eyebrow: 'SRT and VTT export',
    h1: 'Make subtitles from a video, on your phone.',
    lede: 'Import a video, check the transcript, and export SRT or VTT subtitles timed to the speech. Nothing is uploaded and there is no watermark.',
    visual: 'subtitles',
    answer: 'EchoLocal generates SRT and WebVTT subtitle files from audio or video on iPhone and Android. It transcribes on the phone with word-level timing, lets you correct the text while keeping the timing of unchanged words, and exports subtitles with your choice of line length, lines per cue and cue duration. VTT files include speaker voice tags. Subtitle export is part of the one-time Pro purchase.',
    facts: [
      ['Formats', 'SRT (SubRip) and VTT (WebVTT)'],
      ['Styling', 'Characters per line (42 by default), lines per cue, maximum cue length, VTT position top or bottom'],
      ['Speakers', 'Included; VTT uses voice tags'],
      ['Plan', 'Pro, one-time purchase'],
    ],
    blocks: [
      {
        h2: 'Edit first, export second',
        paras: ['Every word keeps its timestamp, even after you fix the words around it, so a name the model misheard doesn’t throw off the timing. Tap a word to hear it before you correct it.'],
      },
      {
        h2: 'SRT or VTT?',
        paras: ['Use SRT for most video editors and YouTube; use VTT for web players and HTML5 video. Our guide [SRT vs VTT](/blog/srt-vs-vtt/) explains the differences and why a mismatched file can fail.'],
      },
      {
        h2: 'For creators who work offline',
        paras: ['Draft subtitles on the train, then drop the file into your editor. Pair it with [video import](/features/transcribe-video-to-text/) and [Translate to English](/features/translate-audio-to-english/) to make English subtitles for clips in other languages.'],
      },
    ],
    steps: {
      howToName: 'How to make an SRT file from a video',
      items: [
        { title: 'Import the video', text: 'Choose it from Photos or Files. EchoLocal uses only the audio.' },
        { title: 'Fix the transcript', text: 'Correct names and terms. Timing stays attached to each word.' },
        { title: 'Export subtitles', text: 'Open Export, pick SRT or VTT, adjust line length and cue length, and share the file.' },
      ],
    },
    faq: [
      { q: 'How do I make an SRT file from audio?', a: 'Import or record the audio in EchoLocal, check the transcript, then export as SRT. It is timed to the speech automatically.' },
      { q: 'Can I burn subtitles into the video?', a: 'No. EchoLocal exports subtitle files. Add them in your video editor or upload them alongside the video.' },
      { q: 'Is the subtitle generator free?', a: 'SRT and VTT export are part of Pro, a one-time purchase. Transcription and TXT or Markdown export are free.' },
    ],
    related: ['/features/transcribe-video-to-text/', '/blog/srt-vs-vtt/', '/features/translate-audio-to-english/'],
    updated: UPDATED,
  },
];
