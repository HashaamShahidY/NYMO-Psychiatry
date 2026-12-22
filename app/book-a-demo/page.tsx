import { A } from "@/components/core/A";
import { Icon } from "@/components/core/Icon";
import { FaqBlock, Net, Orbs, Page, crumbSchema, faqSchema } from "@/components/core/Sections";
import { SITE } from "@/lib/site/content";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({
  path: "/book-a-demo/",
  title: "Book a Demo | NYMO Psychiatry",
  description: "Book a demo of NYMO Psychiatry, practice management and clinical software for UK psychiatrists. Call 0330 088 7169 or send your details.",
});

const FAQ_IDX = [0, 1, 9];
const WAYS = [["sms", "mobile", "Text message"], ["whatsapp", "chat", "WhatsApp"], ["call", "phone", "Phone call"]] as const;

type FieldProps = { id: string; label: string; type: string; ac: string; ph: string; inputMode?: "tel" };
function Field({ id, label, type, ac, ph, inputMode }: FieldProps) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <input id={id} name={id} type={type} autoComplete={ac} required aria-describedby={`${id}-err`} placeholder={ph} inputMode={inputMode} />
      <p className="err" id={`${id}-err`}><Icon name="alert" className="inl" /><span></span></p>
    </div>
  );
}

export default function BookDemo() {
  return (
    <Page path="/book-a-demo/" demoPage schema={[crumbSchema("/book-a-demo/", "Book a demo"), faqSchema(FAQ_IDX)]}>
      <section className="phero demo on-dark" aria-labelledby="h1"><Net density=".35" /><Orbs /><div className="wrap">
        <div className="phero-copy">
          <nav aria-label="Breadcrumb"><ol className="crumbs"><li><A href="/">Home</A></li><li aria-current="page">Book a demo</li></ol></nav>
          <h1 id="h1" className="rise">See a full psychiatric consultation <em>in NYMO</em></h1>
          <p className="lead rise r2">Bring an example of how you work today. We will show you the same consultation in NYMO, from the first booking to the GP letter.</p>
          <ul className="tick-chips rise r3">{["Tailored to how you practise", "Solo, clinic or larger team", "Made-up patient data only", "UK-based team"].map((t) => <li key={t}><Icon name="check" />{t}</li>)}</ul>
          <ol className="next-steps rise r3">
            <li><span><b>Send your details</b>Four fields. We may send a code to check your phone and email.</span></li>
            <li><span><b>We call you</b>A member of our UK team calls to find a time that suits you.</span></li>
            <li><span><b>Your demo</b>We walk through a consultation in NYMO, from booking to the GP letter.</span></li>
          </ol>
          <div className="call-box rise r4"><span className="ic"><Icon name="phone" /></span><div><small>Prefer to talk now?</small><a href={`tel:${SITE.tel}`} data-loc="demo-page">{SITE.phone}</a></div></div>
        </div>
        <div className="form-card rise r2">
          <h2 data-intent-text='{"demo":"Book a demo","quote":"Request a quote","speak":"Speak to our team"}'>Book a demo</h2>
          {/* Brief: some visitors may be patients in distress; this sits above the form */}
          <p className="form-warn" role="note"><Icon name="alert" />This form is for healthcare professionals and is not monitored for urgent messages. For urgent mental health support, call NHS 111. In an emergency, call 999.</p>
          {/* data-endpoint receives the form; data-verify checks the phone and email first. Next API routes here, PHP in the WordPress theme */}
          {/* method="post": if the script never loads, details must not end up in the page address */}
          <form data-demo-form="" noValidate data-endpoint={process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "/api/enquiry/"} data-verify={process.env.NEXT_PUBLIC_VERIFY_BASE ?? "/api/verify/"} method="post" action="/thank-you/">
            <div className="err-summary" tabIndex={-1} role="alert"><b>There is a problem</b><ul></ul></div>
            <Field id="name" label="Full name" type="text" ac="name" ph="Dr Alex Morgan" />
            <Field id="business" label="Business name" type="text" ac="organization" ph="Ashcombe Psychiatry" />
            <Field id="phone" label="Telephone number" type="tel" ac="tel" ph="07700 900123" inputMode="tel" />
            <Field id="email" label="Email address" type="email" ac="email" ph="alex@yourpractice.co.uk" />
            <p className="field-hint" data-email-hint="" role="status" hidden>Did you mean <button type="button"></button>?</p>
            {["website", "source_page", "source_button", "intent", "campaign", "package"].map((n) => <input key={n} type="hidden" name={n} />)}
            <div className="form-foot"><button type="submit" className="btn btn-primary"><span>Send my details</span><Icon name="arrow" /></button>
              <p className="privacy-note"><Icon name="lock" /><span>We only use your details to contact you about NYMO. See our <A href="/privacy-policy/">privacy policy</A> and <A href="/terms/">website terms</A>.</span></p></div>
          </form>
          {/* Second step, shown by lib/core/verify.js when code verification is switched on */}
          <form className="verify" data-verify-panel="" noValidate hidden method="post" action="/thank-you/">
            <p className="verify-step" data-v="step"></p>
            <h3 tabIndex={-1} data-v="title"></h3>
            <p data-v="text"></p>
            <div className="verify-ways" role="group" aria-label="How to send the code" data-v="ways">
              {WAYS.map(([id, icon, label]) => <button key={id} type="button" className="btn btn-outline" data-way={id}><Icon name={icon} />{label}</button>)}
            </div>
            <div data-v="entry">
              <div className="field">
                <label htmlFor="code">Enter the code</label>
                <input id="code" name="code" type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={12} aria-describedby="code-err" />
              </div>
              <button type="submit" className="btn btn-primary"><span>Confirm</span><Icon name="arrow" /></button>
              <div className="verify-more"><button type="button" data-v="again"></button><button type="button" data-v="other">Send it another way</button></div>
            </div>
            <p className="verify-msg" id="code-err" role="status" data-v="msg"></p>
            <p className="verify-help"><button type="button" data-v="back">Change my details</button><span>No code? Call <a href={`tel:${SITE.tel}`} data-loc="demo-verify">{SITE.phone}</a></span></p>
          </form>
        </div>
      </div></section>
      <FaqBlock idx={FAQ_IDX} h2="Before you book" />
    </Page>
  );
}
