import type { LandingPage } from '@/lib/pages-types';

/* Comparison pages. Only state facts read on the competitor's own site, with the date checked.
   Recheck competitor facts before each update: prices and plans change often. */

export const comparePages: LandingPage[] = [
  {
    section: 'compare',
    slug: 'otter-ai-alternative',
    name: 'Otter.ai alternative',
    title: 'Otter.ai Alternative: Offline, No Subscription',
    description: 'Looking for an Otter.ai alternative? EchoLocal transcribes on your phone with no account, no cloud and no subscription. An honest comparison of both.',
    eyebrow: 'Compare',
    h1: 'An Otter.ai alternative for recordings that should stay private.',
    lede: 'Otter is a cloud meeting assistant. EchoLocal is an offline transcription app. If you want your audio to stay on your phone, and to pay once, this is the difference.',
    visual: 'offline',
    answer: 'EchoLocal is an Otter.ai alternative for people who want transcription without the cloud. Otter uploads recordings to its servers, focuses on online meetings and charges a subscription for its paid plans. EchoLocal transcribes, labels speakers and summarises on the phone, needs no account, and sells Pro as a one-time purchase. Otter is the better fit if you want a bot that joins and records video calls for a team.',
    blocks: [
      {
        h2: 'Choose Otter if…',
        bullets: [
          'You want an assistant that joins Zoom, Teams or Google Meet calls for you.',
          'Your team shares and searches transcripts together in the cloud.',
          'You are comfortable with recordings being processed and stored on Otter’s servers.',
        ],
      },
      {
        h2: 'Choose EchoLocal if…',
        bullets: [
          'Your recordings are confidential: sources, clients, patients, or anything under NDA.',
          'You record in person, often without signal: lectures, interviews, site visits, travel.',
          'You need [live captions](/features/live-captions/), [video files](/features/transcribe-video-to-text/), [WhatsApp voice notes](/features/whatsapp-voice-message-to-text/) or [subtitles](/features/srt-subtitle-generator/).',
          'You would rather pay once than subscribe.',
        ],
      },
    ],
    table: {
      caption: 'EchoLocal and Otter.ai side by side',
      head: ['', 'EchoLocal', 'Otter.ai'],
      rows: [
        ['Where transcription runs', 'On your phone', 'Otter’s cloud servers'],
        ['Transcribes without internet', 'Yes', 'No, transcription happens on Otter’s servers'],
        ['Account', 'None', 'Required'],
        ['Joins online meetings', 'No', 'Yes, as a meeting assistant'],
        ['Free plan', 'Unlimited live recording; imports up to 15 min each', '300 minutes a month, 30 minutes per conversation, 3 file imports'],
        ['Paid plan', 'Pro, one-time purchase', 'Pro from $8.33 a month billed annually, or $16.99 monthly'],
        ['Speaker labels', 'On the device; 3 recordings a month free', 'Yes'],
        ['Summaries', 'On the device; 3 a month free', 'Yes, in the cloud'],
        ['Caption mode for in-person conversations', 'Yes, full screen with type-to-reply', 'Not its focus'],
      ],
      note: 'Otter.ai details are from otter.ai and its pricing page, checked on 15 November 2026. Prices can change and may vary by region. Otter.ai is a trademark of its owner; EchoLocal is not affiliated with it.',
    },
    faq: [
      { q: 'Is there a free Otter.ai alternative?', a: 'EchoLocal is free to download, with unlimited live recording and dictation, Translate to English, and 3 summaries and 3 speaker-labelled recordings a month on the free plan. Imported files are limited to 15 minutes each until you buy Pro once.' },
      { q: 'Is there an Otter.ai alternative that works offline?', a: 'Yes. EchoLocal transcribes on your phone with no internet. Otter processes audio in the cloud.' },
      { q: 'Is Otter.ai private?', a: 'Otter stores and processes recordings on its servers under its own security and privacy policies. If you need audio to never leave your device, use an on-device app like EchoLocal.' },
      { q: 'Can EchoLocal import my Otter recordings?', a: 'If you can download the audio file from Otter, EchoLocal can import and transcribe it on your phone.' },
    ],
    related: ['/features/offline-transcription/', '/features/ai-meeting-notes/', '/use-cases/meeting-transcription/'],
    updated: '2026-11-15',
  },
];
