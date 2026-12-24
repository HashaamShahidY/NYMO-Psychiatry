import { Icon } from "@/components/core/Icon";
import { CtaBand, FaqBlock, Page, PageHero, SecHead, crumbSchema, faqSchema, vars } from "@/components/core/Sections";
import { pageMeta } from "@/lib/site/meta";

export const metadata = pageMeta({
  path: "/pricing/",
  title: "Psychiatry Software Pricing | NYMO Psychiatry",
  description: "Psychiatry software pricing for solo psychiatrists, clinics and larger teams, from £149 + VAT per month. Build your setup and get a quote.",
});

// Brief: "Plans start from £149 + VAT per month" (to be confirmed). Other prices come by quote.
const PLANS: [name: string, price: string, text: string, list: string[]][] = [
  ["Solo psychiatrist", "From £149 + VAT a month", "For psychiatrists in private practice on their own.", ["Booking, records and the consultation screen", "Mental State Examination and rating scales", "Reports, letters and invoices", "Patient portal"]],
  ["Psychiatric clinic", "Priced by quote", "For clinics with several clinicians and an admin team.", ["Everything in Solo", "One shared view of the caseload", "Role-based access for clinicians and administrators", "Practice reporting"]],
  ["Larger team", "Priced by quote", "For multi-site and multi-clinician services.", ["Everything in Clinic", "Help moving your existing records", "Training for each team", "UK-based support on hand"]],
];
const PRACTICES: [string, string][] = [["Solo psychiatrist", "One clinician"], ["Psychiatric clinic", "Several clinicians and admin"], ["Larger team", "Multi-site or multi-clinician"]];
const MODS: [string, string][] = [["NYMO Rx", "Electronic private prescribing (optional)"], ["NYMO Smart AI", "Notes, reports and letters drafted for your approval"], ["NYMO Pay", "Deposits, invoices and patient payments"], ["Data migration", "Help importing your existing records"]];
const FAQ_IDX = [9, 1, 6, 8];

export default function Pricing() {
  return (
    <Page path="/pricing/" schema={[crumbSchema("/pricing/", "Pricing"), faqSchema(FAQ_IDX)]}>
      <PageHero h1="Pricing for psychiatrists, clinics and larger teams" lead="Plans start from £149 + VAT per month. Pricing for our psychiatry software depends on your team size and the features you need. Build your setup below and we will send a quote.">
        <div className="btn-row rise r3"><a className="btn btn-primary" href="/book-a-demo/" data-intent="quote">Request a Quote<Icon name="arrow" /></a><a className="btn btn-ghost" href="/book-a-demo/">Book a Demo</a></div>
      </PageHero>

      <section className="sec" aria-labelledby="plans-h"><div className="wrap">
        <SecHead eb="Plans" h2="Three ways to start" id="plans-h" lead="Every plan includes UK hosting, role-based access, an audit trail and UK-based support." />
        <div className="g3 plan-cards">
          {PLANS.map((x, i) => (
            <article key={x[0]} className="card reveal" style={vars({ "--d": i })}>
              <h3>{x[0]}</h3><p className="plan-price">{x[1]}</p><p>{x[2]}</p>
              <ul>{x[3].map((l) => <li key={l}><Icon name="check" />{l}</li>)}</ul>
              <a className="btn btn-outline" style={{ marginTop: "auto" }} href={`/book-a-demo/?package=${encodeURIComponent(x[0])}`} data-intent="quote">Request a quote<span className="sr"> for {x[0]}</span></a>
            </article>
          ))}
        </div>
      </div></section>

      <section className="sec sec-pale" aria-labelledby="qb-h"><div className="wrap">
        <SecHead eb="Quote builder" h2="Build your setup" id="qb-h" lead="Choose what you need. We will confirm the price in your quote." />
        <form className="qb" data-quote="">
          <div className="qb-card">
            <fieldset><legend className="qb-step"><i>1</i>How is your practice set up?</legend>
              <div className="svc-grid">
                {PRACTICES.map((s, i) => (
                  <label key={s[0]} className="svc" data-svc-card=""><input type="radio" name="svc" value={s[0]} defaultChecked={i === 0} /><b>{s[0]}</b><small>{s[1]}</small></label>
                ))}
              </div></fieldset>
            <fieldset><legend className="qb-step"><i>2</i>How many clinicians will use NYMO?</legend>
              <div className="range"><label className="sr" htmlFor="qsize">Number of clinicians</label><input id="qsize" type="range" min={1} max={30} defaultValue={1} data-q-size="" /><output htmlFor="qsize" data-q-size-out="">1 clinician</output></div></fieldset>
            <fieldset style={{ marginBottom: 0 }}><legend className="qb-step"><i>3</i>Add what you need</legend>
              <div className="mods">
                {MODS.map((m) => <label key={m[0]} className="mod"><input type="checkbox" name="mod" value={m[0]} /><span><b>{m[0]}</b><small>{m[1]}</small></span></label>)}
              </div></fieldset>
          </div>
          <aside className="qb-sum on-dark" aria-labelledby="sum-h"><p className="eyebrow">Your setup</p><h2 id="sum-h">Quote summary</h2><div data-q-summary="" aria-live="polite"></div>
            <a className="btn btn-primary" href="/book-a-demo/" data-intent="quote" data-q-link="">Request a quote for this setup<Icon name="arrow" /></a>
            <p className="fine">Plans start from £149 + VAT per month. Your price is confirmed in your quote.</p></aside>
        </form>
      </div></section>

      <FaqBlock idx={FAQ_IDX} h2="Pricing questions" />
      <CtaBand />
    </Page>
  );
}
