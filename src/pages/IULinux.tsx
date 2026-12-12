import { Link } from 'react-router-dom';
import IULinuxPublications from '../components/IULinuxPublications';
import Seo from '../components/Seo';
import { iulinuxPublicationsPath, iulinuxRelease as release } from '../data/iulinux';

const evidence = [
  ['521', 'Automated regression tests passed'],
  ['RSA-4096', 'APT repository signing key'],
  ['61', 'Pages in the published Technical and User Handbook'],
];

const architecture = [
  ['Package distribution', 'I independently maintain the APT repository and sign its metadata with an RSA-4096 key. APT authenticates updates before installation.'],
  ['Package transactions', 'Update Guardian protects package transactions. Users can review changes before authorizing installation.'],
  ['Kernel and graphics', 'IULinux coordinates kernel updates with NVIDIA driver maintenance.'],
  ['Power management', 'IULinux detects available hardware controls and saves processor power presets across restarts.'],
  ['Installation and upgrades', 'The Beta 1 installation ISO is unchanged. New installations use that image and receive Beta 2 through APT.'],
];

export default function IULinux() {
  return <>
    <Seo title={release.name} description="Architecture, engineering validation, and publications for the IULinux public beta." path="/iulinux" image={release.screenshot} />
    <header className="shell case-intro">
      <p className="eyebrow">Independent engineering project · Operating systems</p>
      <h1>{release.name}</h1>
      <p className="byline">Public Beta · <time dateTime={release.date}>{release.published}</time> · amd64</p>
      <p className="lede">A Linux workstation distribution built on Ubuntu 26.04 LTS and KDE Plasma. Beta 2 ships through APT, so existing installations can update in place without reinstalling.</p>
      <div className="actions">
        <a className="button primary" href={release.website}>Visit the official IULinux website</a>
        <Link className="button secondary" to={iulinuxPublicationsPath}>View publications</Link>
      </div>
    </header>

    <div className="shell">
      <figure className="desktop-shot">
        <a href={release.screenshot}><img src={release.screenshot} alt={release.screenshotAlt} width="2048" height="1276" fetchPriority="high" /></a>
        <figcaption>Beta 1 running on physical ASUS hardware. <a href={release.screenshot}>View full-resolution screenshot</a></figcaption>
      </figure>

      <section className="case-section">
        <h2>Engineering achievements and validation</h2>
        <dl className="evidence-grid">
          {evidence.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
        </dl>
      </section>

      <section className="case-section">
        <h2>System architecture</h2>
        <dl className="architecture-rows">
          {architecture.map(([label, description]) => <div key={label}><dt>{label}</dt><dd>{description}</dd></div>)}
        </dl>
        <p className="note"><strong>Qualification scope.</strong> Graphics switching, advanced power controls, and Secure Boot behavior depend on hardware, drivers, and firmware. Qualify those capabilities on the target system.</p>
      </section>

      <IULinuxPublications />

      <section className="case-section">
        <h2>Official project resources</h2>
        <p>Installation instructions, release downloads, screenshots, and user documentation are maintained on the official IULinux website.</p>
        <div className="actions">
          <a className="button primary" href={release.website}>Official IULinux website</a>
          <a className="button secondary" href={release.iso}>Download Beta 1 ISO</a>
        </div>
        <div className="research-links">
          <a className="text-link" href={release.website + '#download'}>Official download page</a>
          <a className="text-link" href={release.iso + '.sha256'}>SHA-256 checksum file</a>
          <a className="text-link" href={release.archive}>Package repository</a>
          <a className="text-link" href={release.source}>Operating-system source</a>
          <a className="text-link" href="https://github.com/IrfanUruchi/iulinux-website">Website source</a>
        </div>
        <p className="checksum"><span>Beta 1 ISO SHA-256</span><code>{release.sha256}</code></p>
      </section>
    </div>
  </>;
}
