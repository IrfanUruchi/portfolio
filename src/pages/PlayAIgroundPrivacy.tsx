import { Link } from 'react-router-dom';
import Seo from '../components/Seo';
import { playAIgroundPrivacyPath } from '../data/iosApps';

export default function PlayAIgroundPrivacy() {
  return <>
    <Seo title="PlayAIground Privacy Policy" description="How the current PlayAIground App Store release and the upcoming Apple Intelligence update handle your data." path={playAIgroundPrivacyPath} />
    <article className="policy shell">
      <header className="page-head">
        <p className="eyebrow">PlayAIground · Privacy</p>
        <h1>Privacy Policy.</h1>
      </header>
      <div className="policy-body">
        <h2>Current App Store release</h2>
        <p>PlayAIground does not collect personal data in this release. AI processing takes place directly on your device.</p>
        <p><a className="text-link" href="https://apps.apple.com/app/id6751442927">App Store privacy listing</a></p>
        <h2>Upcoming Apple Intelligence update</h2>
        <p>Apple’s on-device language model processes chats and imported documents on your device. PlayAIground stores conversation history and saved creations locally and does not send conversations to external AI services. Chat requires no separate AI account or API key.</p>
        <p>Apple handles image generation through Image Playground under <a className="text-link" href="https://www.apple.com/privacy/">Apple’s privacy practices</a>. System model downloads and some image features may require an internet connection.</p>
        <p>You choose what to share or export. Your device backup may include saved data, depending on your settings.</p>
        <h2>Contact</h2>
        <p>For questions about privacy or PlayAIground, please use <Link className="text-link" to="/contact">my contact page</Link>.</p>
      </div>
    </article>
  </>;
}
