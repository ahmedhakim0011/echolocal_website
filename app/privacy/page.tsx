import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactEmail, LegalName } from '@/components/Chrome';
import { LEGAL_UPDATED } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'EchoLocal collects none of your recordings or transcripts. Here is exactly what stays on your phone and when the app goes online.',
  alternates: { canonical: '/privacy/' },
};

export default function Privacy() {
  return (
    <article className="page legal">
      <header>
        <h1 className="page-title">Privacy policy</h1>
        <p className="post-meta">Last updated {LEGAL_UPDATED}</p>
      </header>
      <div className="summary">
        <h2>The short version</h2>
        <ul className="check">
          <li>Your recordings and transcripts stay on your phone, and we never receive them.</li>
          <li>There is no account, analytics, advertising or crash reporting in the app.</li>
          <li>The app goes online only when you download an optional model, or buy or restore Pro.</li>
          <li>Anything you export or share is your own copy, and it is not encrypted by EchoLocal.</li>
        </ul>
      </div>
      <div className="prose">
        <h2>Who we are</h2>
        <p>EchoLocal is published by <LegalName />. This policy covers the EchoLocal app for iPhone, iPad and Android, and this website. Questions go to <ContactEmail />.</p>

        <h2>What the app handles</h2>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Data the app handles">
          <table className="table">
            <thead><tr><th scope="col">Data</th><th scope="col">Do we receive it?</th><th scope="col">Where it goes</th></tr></thead>
            <tbody>
              <tr><th scope="row">Microphone audio</th><td>No</td><td>Encrypted on your device</td></tr>
              <tr><th scope="row">Imported audio and video</th><td>No</td><td>Only the audio is copied, converted and encrypted on your device. Your original file is not changed</td></tr>
              <tr><th scope="row">Speaker labels, summaries, bookmarks, custom words</th><td>No</td><td>Made and stored encrypted on your device</td></tr>
              <tr><th scope="row">Transcripts</th><td>No</td><td>Encrypted on your device</td></tr>
              <tr><th scope="row">Settings</th><td>No</td><td>On your device</td></tr>
              <tr><th scope="row">Exports</th><td>No</td><td>Only where you send them, through the share sheet or a save dialog</td></tr>
              <tr><th scope="row">Purchases</th><td>Purchase record only</td><td>Apple or Google takes the payment. Our purchase provider, RevenueCat, records the purchase against a random app ID</td></tr>
            </tbody>
          </table>
        </div>

        <h2>When the app uses the internet</h2>
        <p>Only in two cases, and only when you ask:</p>
        <ul>
          <li><strong>Downloading a model.</strong> This covers the larger speech models, the speaker-label models and the open summary model. The app makes an HTTPS request to the service hosting the model file, currently Hugging Face. That service can see your IP address and which model you requested, as with any download, and handles that information under its own policies. The request contains none of your audio or text.</li>
          <li><strong>Buying or restoring Pro.</strong> This goes through the App Store or Google Play, under Apple’s or Google’s terms and privacy policies, and through RevenueCat, which confirms the purchase. RevenueCat receives a random app ID, the purchase record, basic device details such as the operating system version and an approximate location (country) worked out from your IP address, never your audio or text. After you buy, the app also checks with it when it starts. We don’t receive your payment details.</li>
        </ul>

        <p>Summaries on iPhones with Apple Intelligence use Apple’s on-device model through the system, not a server. The app does not use Apple’s Private Cloud Compute or any other online model.</p>

        <h2>How your data is protected</h2>
        <p>Recordings and transcripts are encrypted with AES-256 on your device, with keys held in its secure storage. You can also add an app lock using Face ID, Touch ID, your device’s biometrics or passcode.</p>
        <p>This protection has limits you should know about:</p>
        <ul>
          <li><strong>Temporary files.</strong> During conversion, transcription and playback, short-lived unencrypted audio exists in the app’s temporary folder, because the speech engine and audio player read from a file. These files are deleted after use, and any left over are removed the next time the app starts.</li>
          <li><strong>Exports.</strong> Exported files leave the encrypted library and are not encrypted. The app warns you about this.</li>
          <li><strong>Your device.</strong> Your data is only as safe as your phone. Use a strong passcode and keep the system up to date.</li>
        </ul>

        <h2>Backups and losing your phone</h2>
        <p>We keep no copy of your data, so we can’t recover it. Android backup and device transfer are turned off for the app. On Apple devices, the encryption keys stay on the device, so a library restored from a backup can’t be decrypted, and the app will offer to start again. Export anything you want to keep elsewhere.</p>

        <h2>Permissions</h2>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="App permissions">
          <table className="table">
            <thead><tr><th scope="col">Permission</th><th scope="col">Why</th><th scope="col">When</th></tr></thead>
            <tbody>
              <tr><th scope="row">Microphone</th><td>Live transcription</td><td>Your first recording, after an explanation in the app</td></tr>
              <tr><th scope="row">Photo library</th><td>Choosing a video to transcribe</td><td>Only when you pick a video, through the system picker</td></tr>
              <tr><th scope="row">Face ID or biometrics</th><td>App lock</td><td>Only if you turn it on</td></tr>
              <tr><th scope="row">Background audio (iOS), foreground service (Android)</th><td>Keep recording with the screen locked</td><td>Only while recording. Android shows a notification</td></tr>
              <tr><th scope="row">Internet (Android)</th><td>Model download and purchases</td><td>Granted automatically when you install</td></tr>
            </tbody>
          </table>
        </div>

        <h2>Your choices and rights</h2>
        <p>Because we hold none of your recordings or transcripts, we have nothing of yours to look up, correct or delete on request. You stay in control on the device: delete a transcript in the app, or uninstall the app to remove its library.</p>
        <p>Depending on where you live, you may have rights under laws such as the GDPR. Contact us at <ContactEmail /> with any question, and you can complain to your local data protection authority. Apple and Google handle their own purchase records, so contact them directly about those.</p>

        <h2>Recording other people</h2>
        <p>You are responsible for following the recording and consent laws that apply to you. These vary by country and state, and some places require everyone’s consent.</p>

        <h2>Regulated work</h2>
        <p>EchoLocal has no HIPAA or SOC 2 certification. Keeping audio on the device can support your obligations, but it does not meet them by itself. Check with your compliance team before using it for regulated work.</p>

        <h2>Children</h2>
        <p>EchoLocal is a general-purpose tool and isn’t directed at children. We don’t knowingly collect personal information from anyone, including children.</p>

        <h2>This website</h2>
        <p>This site uses no cookies and no analytics, and loads no third-party scripts, fonts or images. Our hosting provider may keep standard server logs, such as IP addresses and pages requested, to run and secure the site. Links to other sites, including the sources in our articles, are covered by those sites’ own policies. If you email us, we use your message and address only to reply.</p>

        <h2>Changes to this policy</h2>
        <p>If this policy changes, we’ll update this page and the date at the top. If the app ever starts collecting data, we’ll say so here and in its store listings before that change ships. See also our <Link href="/terms/">terms of use</Link>.</p>
      </div>
    </article>
  );
}
