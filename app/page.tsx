import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import {
  CardLink, CtaBand, Eyebrow, FaqBlock, FeatureCard, Globe, IntegrationLogos, Net, Orbs, Page, ProductsBlock, SecHead,
  SecurityBlocks, Stage, Stepper, TrustStrip, faqSchema, vars,
} from "@/components/core/Sections";
import { AiLetters, ConsultMap, ConsultScreen, MedsScreen, Portal, RiskScreen, ScalesScreen } from "@/components/site/Mocks";
import { AUDIENCES, CONNECTED, FAQS, FEATURES, IMPLEMENTATION, PORTAL_LIST, SITE, HOME_PHOTO } from "@/lib/site/content";
import { Photo, hasPhoto } from "@/components/site/Photo";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({
  path: "/",
  title: "Psychiatry Practice Management Software UK | NYMO Psychiatry",
  description: "Practice management and clinical software for UK psychiatrists. Manage assessments, Mental State Examinations, prescribing, reviews and letters in one place.",
});

const faqIdx = FAQS.map((_, i) => i);
const d1 = vars({ "--d": 1 });
const mt18 = { marginTop: 18 };
const implHead = <SecHead eb="Implementation" h2="Move over without losing your way of working" id="impl-h" />;

export default function Home() {
  return (
    <Page path="/" schema={[
      { "@type": "WebSite", "@id": SITE.origin + "/#site", url: SITE.origin, name: SITE.name, publisher: { "@id": SITE.origin + "/#org" }, inLanguage: "en-GB" },
      { "@type": "SoftwareApplication", name: SITE.name, applicationCategory: "BusinessApplication", operatingSystem: "Web", description: SITE.strap, publisher: { "@id": SITE.origin + "/#org" }, areaServed: "GB", offers: { "@type": "Offer", price: "149", priceCurrency: "GBP", description: "Plans start from £149 + VAT per month" } },
      faqSchema(faqIdx),
    ]}>
      {/* 1. Hero */}
      <section className="hero on-dark" aria-labelledby="h1">
        <Net density=".35" /><Orbs />
        <div className="wrap hero-grid">
          <div>
            <span className="eyebrow-pill rise">Specialist software for UK psychiatry</span>
            <h1 id="h1" className="rise r2">Practice management and clinical software <em>for psychiatry</em></h1>
            <p className="lead rise r3">Take the history, record the Mental State Examination, document risk, prescribe and prepare the GP letter, all from one consultation screen.</p>
            <div className="btn-row rise r4"><a className="btn btn-primary" href="/book-a-demo/">Book a Demo<Icon name="arrow" /></a><A className="btn btn-ghost" href="/psychiatry-practice-management-software/">Explore the Platform</A></div>
            <p className="small rise r4">For solo psychiatrists, private clinics and multi-clinician teams.</p>
          </div>
          <div className="hero-visual rise r3">
            {/* No labels here: the consultation card covers them, leaving half-hidden pills (QA) */}
            <Globe scale=".36" cx=".55" cy=".48" showLabels={false} />
            <Stage rx={2} ry={-5} max={2}><ConsultScreen /></Stage>
          </div>
        </div>
      </section>

      {/* 2. Trust strip */}
      <TrustStrip />

      {/* 3. Connected platform */}
      <section className="sec sec-pale" aria-labelledby="conn-h"><div className="wrap split">
        <div className="prose reveal"><Eyebrow>One consultation screen</Eyebrow><h2 id="conn-h">Keep your attention on the patient, not the software</h2>
          <p className="lead" style={mt18}>{CONNECTED[0]}</p>
          <p className="lead">{CONNECTED[1]}</p>
          <A className="link-arrow" href="/psychiatric-assessment-software/">See psychiatric assessments<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><ConsultMap /></div>
      </div></section>

      {/* 4. Who we support */}
      <section className="sec" aria-labelledby="who-h"><div className="wrap">
        <SecHead eb="Who we support" h2="For psychiatrists at every stage of private practice" id="who-h" />
        <div className="g4">{AUDIENCES.map((c, i) => <CardLink key={c.t} c={c} i={i} />)}</div>
      </div></section>

      {/* 5. Clinic workflow */}
      <Stepper start={0} withCta />

      {/* 6. Platform features */}
      <section className="sec sec-pale" aria-labelledby="feat-h"><div className="wrap">
        <SecHead eb="Platform features" h2="What you need before, during and after each appointment" id="feat-h" />
        <div className="g3">{FEATURES.map((c, i) => <FeatureCard key={c.t} c={c} i={i} />)}</div>
      </div></section>

      {/* 7. Specialist capabilities */}
      <section className="sec sec-dark on-dark" aria-labelledby="spec-h"><Orbs /><div className="wrap">
        <SecHead eb="Specialist capabilities" h2={<>Support for the parts of psychiatry <em>that need most care</em></>} id="spec-h" lead="Every screen below uses made-up patients. Click inside to try it." />
        <div className="split"><div className="prose reveal"><h3>Risk recorded in your own words</h3><p className="lead">Risk changes, and it cannot be reduced to a score. NYMO gives you space to document your formulation, what helps keep the patient safe and when you will review it. Risk reviews that are due appear on your dashboard.</p><A className="link-arrow" href="/mental-health-risk-documentation/">Explore risk documentation<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage><RiskScreen /></Stage></div></div>
        <div className="split rev"><div className="prose reveal"><h3>Medication reviews that stay visible</h3><p className="lead">See whose medication review is due and where monitoring is still outstanding. Dose history and treatment plans stay with the patient&rsquo;s record.</p><A className="link-arrow" href="/medication-monitoring/">Explore medication monitoring<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage ry={4}><MedsScreen /></Stage></div></div>
        <div className="split"><div className="prose reveal"><h3>Progress you can talk through with patients</h3><p className="lead">View questionnaire results over time, beside your clinical notes. Scores inform the conversation. They do not make the diagnosis.</p><A className="link-arrow" href="/psychiatric-assessment-software/">Explore psychiatric assessments<Icon name="arrow" /></A></div><div className="reveal" style={d1}><Stage><ScalesScreen /></Stage></div></div>
      </div></section>

      {/* 8. Patient portal */}
      <section className="sec sec-pale" aria-labelledby="portal-h"><div className="wrap split">
        <div className="reveal"><Portal /></div>
        <div className="prose reveal" style={d1}><Eyebrow>Patient portal</Eyebrow><h2 id="portal-h">A private, simple way for patients to stay in touch with your practice</h2>
          <p className="lead" style={mt18}>Many patients want to share information before an appointment without long phone calls. The NYMO Patient Portal lets them do it in their own time.</p>
          <ul className="ticks">{PORTAL_LIST.map((x) => <li key={x}>{x}</li>)}</ul>
          <A className="link-arrow" href="/patient-portal/">See the patient portal<Icon name="arrow" /></A></div>
      </div></section>

      {/* 9. AI scribe and reporting */}
      <section className="sec" aria-labelledby="ai-h"><div className="wrap split ai-split">
        <div className="prose reveal"><Eyebrow>AI scribe and reporting</Eyebrow><h2 id="ai-h">Spend less of your evening writing letters</h2>
          <p className="lead" style={mt18}>NYMO Smart AI drafts consultation notes, reports and GP letters for you to review. You can correct the wording, remove anything that should not be shared and approve the final version.</p>
          <p className="callout">The AI does not diagnose, assess risk or choose treatment. Every document needs a clinician&rsquo;s approval.</p>
          <A className="link-arrow" href="/ai-scribe-psychiatry/">How NYMO Smart AI works<Icon name="arrow" /></A></div>
        <div className="reveal" style={d1}><AiLetters /></div>
      </div></section>

      {/* 10. Connected NYMO products */}
      <section className="sec sec-pale" aria-labelledby="prod-h"><div className="wrap">
        <SecHead eb="Connected NYMO products" h2="Add prescribing, payments and more when you are ready" id="prod-h" />
        <ProductsBlock />
      </div></section>

      {/* 11. Integrations */}
      <section className="sec" aria-labelledby="int-h"><div className="wrap">
        <SecHead eb="Integrations" h2="Works with the tools your practice already uses" id="int-h" center />
        <IntegrationLogos />
        <p className="reveal center-link"><A className="link-arrow" href="/security-compliance-integrations/">See integrations<Icon name="arrow" /></A></p>
      </div></section>

      {/* 12. Security and governance */}
      <section className="sec sec-pale" aria-labelledby="sec-h"><div className="wrap">
        <SecHead eb="Security and governance" h2="Built for some of the most sensitive records in healthcare" id="sec-h" />
        <SecurityBlocks />
        <p className="reveal" style={{ marginTop: 28 }}><A className="link-arrow" href="/security-compliance-integrations/">Read about security and compliance<Icon name="arrow" /></A></p>
      </div></section>

      {/* 13. Implementation */}
      <section className="sec" aria-labelledby="impl-h"><div className="wrap">
        {hasPhoto(HOME_PHOTO) ? <div className="impl-head">{implHead}<figure className="ph-band reveal"><Photo src={HOME_PHOTO} sizes="(max-width: 960px) 92vw, 560px" /></figure></div> : implHead}
        <ol className="steps4">{IMPLEMENTATION.map((s, i) => <li key={s[0]} className="reveal" style={vars({ "--d": i })}><b>{s[0]}</b><p>{s[1]}</p></li>)}</ol>
        <div className="btn-row reveal" style={{ marginTop: 32 }}><a className="btn btn-primary" href="/book-a-demo/" data-intent="speak">Speak to Our Team<Icon name="arrow" /></a></div>
      </div></section>

      {/* 14. FAQs */}
      <FaqBlock idx={faqIdx} />
      {/* 15. Final call to action */}
      <CtaBand />
    </Page>
  );
}
