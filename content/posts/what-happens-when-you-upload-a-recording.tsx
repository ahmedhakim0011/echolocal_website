import Link from 'next/link';
import { Callout, Checklist, DataFlow } from '@/components/blog/visuals';
import { images } from '@/lib/images';
import type { PostMeta } from '@/lib/posts';

export const meta: PostMeta = {
  slug: 'what-happens-when-you-upload-a-recording',
  title: 'What happens when you upload a recording to a transcription service',
  description: 'Who can reach your audio after you upload it, what the terms usually cover, and five questions to ask before you press the button.',
  date: '2026-11-05',
  minutes: 6,
  tag: 'Privacy',
  image: images.microphone,
  sources: [
    { label: 'Freedom of the Press Foundation: How secure are journalists’ favorite transcription tools?', url: 'https://freedom.press/digisec/blog/how-secure-are-journalists-favorite-transcription-tools/' },
    { label: 'Kilpatrick: Otter.ai suit highlights risks of using user data to train AI', url: 'https://ktslaw.com/en/Blog/GlobalPrivacy-and-CybersecurityLaw/2025/9/Otterai-Suit-Highlights-Risks-of-Using-User-Data-to-Train-AI' },
    { label: 'Mintz: HHS publishes guidance on HIPAA and cloud computing', url: 'https://www.mintz.com/insights-center/viewpoints/2146/2016-10-19-hhs-publishes-guidance-hipaa-and-cloud-computing' },
  ],
};

export default function Post() {
  return (
    <>
      <p className="intro">Uploading a recording feels like using a tool. In practice, you are giving a company a copy. That is often a fair trade. It should still be a decision you make on purpose.</p>

      <h2>Your audio takes a different route</h2>
      <p>A cloud service does the speech recognition on its own computers, so your file has to get there first. An on-device app does the same work on your phone. The result can look identical, but the two routes put different people in a position to reach your recording.</p>
      <DataFlow />

      <h2>What a provider can usually do</h2>
      <p>The Freedom of the Press Foundation reviewed Descript, Otter, Rev and Trint, tools that journalists told them they use. Its conclusion about access was plain: “each of these companies has the technical ability to access the audio.” Encryption in transit and at rest doesn’t change that, because the service has to read the audio to transcribe it.</p>
      <p>The policies on top of that ability vary. In the foundation’s review, some companies commit to accessing data only in limited cases, while Rev decides employee access case by case. It also found that Rev uses customer data to train its AI models by default, with an opt-out, and that none of the services it examined publishes a transparency report on legal requests.</p>
      <p>None of this means these companies misuse recordings. It means you are relying on their policies, their staff, their vendors and their security, and those can all change after you upload.</p>

      <h2>Training is now part of the question</h2>
      <p>Speech models improve with real speech, which gives providers a reason to want your audio. Otter, for example, told the foundation that it trains on recordings and transcripts through an automated process, with the training data separated from account details.</p>
      <p>Whether that is enough is being argued in court. A federal class action filed in California in 2025 alleges that Otter recorded private conversations without proper consent from everyone on the call, and used those recordings to train its models. These are allegations rather than findings, and we have not confirmed how the case has progressed. The lesson for everyone else is narrower: <strong>the people in a recording may not be the person who agreed to the terms.</strong></p>

      <Callout title="If you work in healthcare" tone="sand">
        <p>HHS guidance from 2016, as <a href="https://www.mintz.com/insights-center/viewpoints/2146/2016-10-19-hhs-publishes-guidance-hipaa-and-cloud-computing" rel="noreferrer">summarized by the law firm Mintz</a>, treats a cloud provider that stores protected health information as a business associate, even if it holds only encrypted data and no key. That generally means a business associate agreement. Local processing can reduce what you hand to others, but it doesn’t make you compliant on its own, and EchoLocal has no HIPAA certification. Ask your compliance team.</p>
      </Callout>

      <h2>Five questions before you upload</h2>
      <Checklist
        items={[
          <><strong>Who can open it?</strong> Look for what the terms say about staff access and human review.</>,
          <><strong>How long is it kept?</strong> Check whether deleting a file also removes it from backups, and when.</>,
          <><strong>Does it train models?</strong> Search the terms and privacy policy for “train” and “improve”. Check whether the setting is on by default.</>,
          <><strong>Who else handles it?</strong> Most services use outside cloud and AI vendors. Look for a list of subprocessors.</>,
          <><strong>Did everyone in the recording agree?</strong> Your consent may not cover the other voices, and recording laws differ by place.</>,
        ]}
      />

      <h2>When the cloud is the right choice</h2>
      <p>On-device transcription has costs too. A phone has less memory than a data center, so the largest models won’t run on it. You also lose web-based team features, and there is no second copy if you lose the phone. If your audio is a public webinar and you want shared editing, a cloud service may well be the better tool.</p>
      <p>The useful question isn’t which approach is better overall. It’s how much this particular recording could hurt someone if it ended up in the wrong place.</p>

      <h2>Where EchoLocal fits</h2>
      <p>We built <Link href="/">EchoLocal</Link> for the recordings where that answer is “quite a lot”. Transcription runs on your phone, with no account and no upload, and your library is encrypted with AES-256. The app goes online only when you download a larger model, or buy or restore Pro. Our <Link href="/privacy/">privacy policy</Link> sets out the details, including the limits.</p>
    </>
  );
}
