/**
 * Everything that must be filled in before launch lives here.
 * A value of null renders as a highlighted [placeholder] on the page, so a gap can't ship unnoticed.
 */
export const site = {
  name: 'EchoLocal',
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://echolocal.ahmedbuildapps.com').replace(/\/$/, ''),
  description:
    'Offline transcription app for iPhone and Android. Turn speech, video and voice memos into text, with live captions and summaries. No account, no upload.',
  /** The company or person publishing the app. Shown in the privacy policy and terms. */
  legalName: 'ahmedbuildapps' as string | null,
  /** Public support and privacy address. */
  contactEmail: 'ahmdahmed259@gmail.com' as string | null,
  /** Country or state whose law governs the terms. */
  jurisdiction: null as string | null,
  /** Set once the listings are live. Until then the page shows "Coming soon". */
  appStoreUrl: null as string | null,
  playStoreUrl: null as string | null,
};

export const LEGAL_UPDATED = '20 December 2026';
