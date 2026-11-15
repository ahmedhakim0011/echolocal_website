import type { LandingPage } from '@/lib/pages-types';

const UPDATED = '2026-11-15';

export const useCasePages: LandingPage[] = [
  {
    section: 'use-cases',
    slug: 'interview-transcription',
    name: 'Interview transcription',
    title: 'Interview Transcription App for Private Sources',
    description: 'Transcribe interviews on your phone with speaker labels, timestamps and word-by-word playback. Nothing is uploaded. For journalists and researchers.',
    eyebrow: 'Journalists and researchers',
    h1: 'Interview transcription without handing over the tape.',
    lede: 'Record or import an interview and get a timestamped transcript with speaker labels, made on your phone. Your source’s voice never reaches a server.',
    visual: 'speakers',
    answer: 'EchoLocal is an interview transcription app for iPhone and Android that works entirely on the phone. It records or imports the interview, transcribes it with Whisper, labels each speaker, and links every word to the audio so you can check quotes. Nothing is uploaded, there is no account, and transcripts are encrypted with AES-256.',
    facts: [
      ['Input', 'Record live, or import audio and video files'],
      ['Speakers', 'Labelled automatically, rename once'],
      ['Quote checking', 'Tap any word to hear that moment'],
      ['Export', 'TXT and Markdown free; SRT and VTT with Pro'],
      ['Privacy', 'On-device, encrypted, optional app lock'],
    ],
    blocks: [
      {
        h2: 'Protect the people who talk to you',
        paras: ['A cloud transcription service is another party holding a copy of your recording, under its own retention policy and its own legal obligations. For a confidential source that can be one party too many. Our guide to [transcribing confidential interviews](/blog/transcribing-confidential-interviews/) covers the risk in more detail.'],
      },
      {
        h2: 'Built for checking quotes',
        bullets: [
          'Tap a word to hear exactly how it was said, then fix it. Unchanged words keep their timestamps.',
          '[Speaker labels](/features/speaker-identification/) separate interviewer and interviewee.',
          'Add the names and terms you expect to **Custom words**, so the model spells them right.',
          'Bookmark key moments while recording or listening, and jump back to them later.',
          'Search across every interview you have transcribed.',
        ],
      },
      {
        h2: 'For qualitative research',
        paras: ['Export a clean text or Markdown transcript, with speaker labels and timestamps, ready to code in your analysis tool. Keeping the audio on an encrypted device can help with ethics-board data handling rules, but check what your protocol requires.'],
      },
      {
        h2: 'Interviews in other languages',
        paras: ['Transcribe in 19 languages, or use [Translate to English](/features/translate-audio-to-english/) for a working English version. Have a fluent speaker check anything you will quote.'],
      },
    ],
    faq: [
      { q: 'What is the best app to transcribe interviews privately?', a: 'Look for one that transcribes on the device instead of uploading. EchoLocal does all the work on your phone, labels speakers, and links every word to the audio for quote checking.' },
      { q: 'How do I transcribe an interview for qualitative research?', a: 'Record with consent, transcribe in EchoLocal, correct the text against the audio, add speaker names, then export as text or Markdown for your analysis software.' },
      { q: 'Is it legal to record and transcribe an interview?', a: 'Recording laws vary by country and state, and some require everyone’s consent. Always ask before recording. Transcribing doesn’t change the rules that apply to the recording.' },
      { q: 'Can I transcribe a phone interview?', a: 'EchoLocal doesn’t record calls. If you have a recording of the call from another app, import the file.' },
    ],
    related: ['/features/speaker-identification/', '/blog/transcribing-confidential-interviews/', '/features/offline-transcription/'],
    updated: UPDATED,
  },

  {
    section: 'use-cases',
    slug: 'lecture-transcription',
    name: 'Lecture transcription',
    title: 'Record and Transcribe Lectures Offline',
    description: 'Record a lecture with no signal, then search it, bookmark key moments and get a summary. EchoLocal transcribes on your phone, free for live recording.',
    eyebrow: 'Students',
    h1: 'Record the lecture. Search it before the exam.',
    lede: 'EchoLocal records and transcribes lectures on your phone, even in a hall with no reception. Find any moment by searching, then tap a word to hear it.',
    visual: 'screen:editor',
    visualAlt: 'The EchoLocal editor showing a transcript with timestamps above each block and playback controls.',
    answer: 'To record and transcribe a lecture on your phone, start a recording in EchoLocal and leave it on the desk. It keeps recording with the screen locked, transcribes on the device with no internet, and saves a searchable transcript linked to the audio. Live recording is unlimited on the free plan, and you can add bookmarks and an on-device summary.',
    facts: [
      ['Recording length', 'Unlimited for live recording, free'],
      ['Signal', 'Not needed'],
      ['Screen', 'Can be locked while recording'],
      ['Extras', 'Bookmarks, summaries, search across every lecture'],
    ],
    blocks: [
      {
        h2: 'In the hall',
        bullets: [
          'Put the phone close to the lecturer, not at the back of the room.',
          'Tap **Mark this moment** when something sounds exam-worthy.',
          'Turn on airplane mode if you like. It also stops notifications.',
        ],
      },
      {
        h2: 'After the lecture',
        paras: ['Search every lecture for a term from the syllabus, then tap a word to hear the explanation. Ask for a [summary](/features/ai-meeting-notes/) to see the main points, and export the transcript to your notes. Our walkthrough [How to record a lecture with no signal](/blog/record-and-search-a-lecture-offline/) goes step by step.'],
      },
      {
        h2: 'Lectures in a second language',
        paras: ['If the course is taught in a language you are still learning, [Translate to English](/features/translate-audio-to-english/) gives you an English version alongside your notes, and [caption mode](/features/live-captions/) can show live text during the lecture.'],
      },
    ],
    faq: [
      { q: 'How do I record a lecture on iPhone?', a: 'Open EchoLocal, tap record and place the phone near the speaker. It keeps recording with the screen locked and transcribes as it goes.' },
      { q: 'Can I record a whole lecture for free?', a: 'Yes. Live recording and dictation are unlimited on the free plan. The 15-minute limit applies only to imported files.' },
      { q: 'Am I allowed to record lectures?', a: 'Check your university’s policy and ask the lecturer. Accessibility arrangements often cover recording.' },
    ],
    related: ['/blog/record-and-search-a-lecture-offline/', '/features/ai-meeting-notes/', '/features/live-captions/'],
    updated: UPDATED,
  },

  {
    section: 'use-cases',
    slug: 'meeting-transcription',
    name: 'Meeting transcription',
    title: 'Meeting Transcription App With No Bot and No Cloud',
    description: 'Record in-person meetings on your phone and get a transcript, speaker labels and action items, all made on the device. No meeting bot, no upload.',
    eyebrow: 'Meetings',
    h1: 'Meeting notes without a bot in the room.',
    lede: 'Put your phone on the table. EchoLocal transcribes the meeting, labels who spoke, and writes a summary with action items, all on the device.',
    visual: 'summary',
    answer: 'EchoLocal is a meeting transcription app that runs on your phone instead of the cloud. Record an in-person meeting or import a call recording, and it produces a timestamped transcript, speaker labels, and a summary with action items using on-device models. No bot joins your call and nothing is uploaded.',
    facts: [
      ['Works for', 'In-person meetings, or recordings of calls you import'],
      ['Output', 'Transcript, speaker labels, summary, action items'],
      ['Bot', 'None'],
      ['Internet', 'Not needed after the one-time model downloads'],
    ],
    blocks: [
      {
        h2: 'When a cloud note taker isn’t an option',
        paras: ['Board meetings, HR conversations, client sessions and anything under NDA are often off limits for tools that upload audio. EchoLocal keeps the recording, transcript and summary on one encrypted phone, behind an optional Face ID or passcode lock.'],
      },
      {
        h2: 'From recording to action items',
        bullets: [
          'Record on the phone, or import the file your video call app saved.',
          'Tell EchoLocal how many people spoke for better [speaker labels](/features/speaker-identification/), then rename them.',
          'Tap Summarise on this device for a short [summary and action items](/features/ai-meeting-notes/).',
          'Export the notes as Markdown and share them with the team.',
        ],
      },
    ],
    faq: [
      { q: 'Is there an offline meeting transcription app?', a: 'Yes. EchoLocal transcribes, labels speakers and summarises meetings on the phone, with no internet needed once the models are downloaded.' },
      { q: 'Can it transcribe Zoom or Teams meetings?', a: 'Not live. If your meeting tool saves a recording, import the file into EchoLocal and it will transcribe it on the phone.' },
      { q: 'Do I need to tell people I am recording?', a: 'Yes, as a rule. Consent laws vary by place, and many require everyone’s agreement. Say so at the start of the meeting.' },
    ],
    related: ['/features/ai-meeting-notes/', '/features/speaker-identification/', '/compare/otter-ai-alternative/'],
    updated: UPDATED,
  },
];
