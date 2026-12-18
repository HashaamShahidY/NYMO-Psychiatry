// NYMO Psychiatry: interactive product screens with made-up patients.
// Behaviour lives in lib/site/behaviour.js (each block is found by its data-attribute).
// Brief rules for screens: made-up patients, neutral clinical content, no medicine names
// (a hatched bar stands in), and never a risk score, rating or traffic light.
import type { ReactNode } from "react";
import { Icon } from "@/components/core/Icon";
import type { MockName } from "@/lib/site/content";

const Redact = ({ w = 90 }: { w?: number }) => <span className="redact" style={{ width: w }} aria-label="Hidden" />;

const Bar = ({ app, meta }: { app: string; meta: string }) => (
  <div className="scr-bar">
    <span className="app"><i aria-hidden="true">N</i>{app}</span>
    <span className="meta">{meta}</span>
  </div>
);
const PRACTICE = "Ashcombe Psychiatry";
const DR = "Dr M. Rahman";

/* ---------------- 1. Consultation screen (hero) ---------------- */
const SECTIONS: { k: string; label: string; done: boolean; body: ReactNode }[] = [
  {
    k: "history", label: "History", done: true,
    body: (
      <dl className="kv">
        <dt>Referral</dt><dd>GP referral for review of mood and sleep</dd>
        <dt>Before visit</dt><dd>History form and PHQ-9 completed online</dd>
        <dt>Social</dt><dd>Works full time. Lives with partner.</dd>
      </dl>
    ),
  },
  {
    k: "mse", label: "Mental State Examination", done: true,
    body: (
      <dl className="kv mse">
        <dt>Appearance</dt><dd>Casually dressed, good eye contact</dd>
        <dt>Speech</dt><dd>Normal rate and volume</dd>
        <dt>Mood</dt><dd>Described as &ldquo;flat&rdquo;; reactive affect</dd>
        <dt>Thought</dt><dd>No formal thought disorder</dd>
        <dt>Perception</dt><dd>No abnormalities reported</dd>
        <dt>Cognition</dt><dd>Alert and orientated</dd>
        <dt>Insight</dt><dd>Good</dd>
      </dl>
    ),
  },
  {
    k: "risk", label: "Risk", done: true,
    body: (
      <>
        <p className="c-text">Formulation recorded in my own words: current circumstances, what has changed since the last review and what helps keep Eleanor safe.</p>
        <dl className="kv"><dt>Safety plan</dt><dd>Agreed and shared with Eleanor</dd><dt>Review</dt><dd>12 Feb 2027</dd></dl>
      </>
    ),
  },
  {
    k: "rx", label: "Prescription", done: false,
    body: (
      <dl className="kv"><dt>Item</dt><dd><Redact w={96} /> <span className="redact-note">hidden</span></dd><dt>Via</dt><dd>NYMO Rx</dd><dt>Status</dt><dd>Ready for you to sign</dd></dl>
    ),
  },
  {
    k: "letter", label: "GP letter", done: false,
    body: (
      <>
        <p className="c-text">Dear Dr Patel, I reviewed Ms Eleanor Hart by video on 16 December&hellip;</p>
        <dl className="kv"><dt>Draft</dt><dd>Prepared from this consultation</dd><dt>Status</dt><dd>Waiting for your approval</dd></dl>
      </>
    ),
  },
];

export function ConsultScreen() {
  const start = 3; // open on the first section still to do
  const done = SECTIONS.filter((s) => s.done).length;
  return (
    <div className="screen consult" data-consult="">
      <Bar app="NYMO Psychiatry · Consultation" meta={PRACTICE} />
      <div className="scr-body">
        <div className="rx-head">
          <div><div className="scr-title">Eleanor Hart</div><div className="scr-sub">Follow-up · Video · {DR}</div></div>
          <span className="pill pill-info" data-c-count="">{done} of {SECTIONS.length} complete</span>
        </div>
        <div className="c-bar" aria-hidden="true"><i data-c-bar="" style={{ width: `${(done / SECTIONS.length) * 100}%` }}></i></div>
        <div className="c-grid">
          <div className="c-nav" role="tablist" aria-label="Consultation sections">
            {SECTIONS.map((s, i) => (
              <button key={s.k} type="button" role="tab" id={`c-tab-${s.k}`} aria-controls={`c-panel-${s.k}`} aria-selected={i === start} tabIndex={i === start ? 0 : -1}
                className={s.done ? "done" : undefined} data-c-tab={s.k}>
                <span className="c-st" aria-hidden="true"><Icon name="check" /></span>{s.label}<span className="sr" data-c-sr="">{s.done ? " (complete)" : " (to do)"}</span>
              </button>
            ))}
          </div>
          <div className="c-panels">
            {SECTIONS.map((s, i) => (
              <div key={s.k} className="c-panel" role="tabpanel" id={`c-panel-${s.k}`} aria-labelledby={`c-tab-${s.k}`} hidden={i !== start} data-c-panel={s.k}>
                <div className="c-panel-h">{s.label}</div>
                {s.body}
              </div>
            ))}
          </div>
        </div>
        <div className="c-foot">
          <button type="button" className="mini-btn" data-c-done=""><Icon name="check" /><span>Mark section complete</span></button>
          <span className="scr-sub" data-c-left="">Still to do: {SECTIONS.filter((s) => !s.done).map((s) => s.label).join(", ")}</span>
        </div>
      </div>
      <p className="sr" aria-live="polite" data-live=""></p>
    </div>
  );
}

/* ---------------- 2. Consultation map: one screen, five labels ---------------- */
const PARTS: [k: string, label: string, row: string, cap: string][] = [
  ["history", "History", "History taken", "Taken before and during the appointment, starting from the patient's own online history form."],
  ["mse", "Mental State Examination", "Mental State Examination recorded", "A structured section within the consultation."],
  ["risk", "Risk", "Risk formulation and safety plan", "Your formulation, safety plan and review date, in your own words. No scores or ratings."],
  ["rx", "Prescription", "Prescription ready to sign", "Prescribed through NYMO Rx, with dose history close to hand."],
  ["letter", "GP letter", "GP letter drafted", "Drafted for you to check, approve and share with the GP."],
];
export function ConsultMap() {
  return (
    <div className="cmap" data-cmap="">
      <div className="cmap-labels" role="group" aria-label="Parts of the consultation">
        {PARTS.map(([k, label], i) => (
          <button key={k} type="button" className={`cmap-label l${i}`} data-part-btn={k} aria-pressed={i === 2} data-cap={PARTS[i][3]}><i aria-hidden="true"></i>{label}</button>
        ))}
      </div>
      <div className="screen">
        <Bar app="NYMO Psychiatry · Consultation" meta="Eleanor Hart" />
        <div className="scr-body">
          <div className="scr-title">Before Eleanor leaves</div>
          <ul className="cmap-rows">
            {PARTS.map(([k, , row], i) => (
              <li key={k} data-part={k} className={i === 2 ? "hl" : undefined}><span className={`cmap-dot${i < 3 ? " ok" : ""}`} aria-hidden="true"><Icon name="check" /></span>{row}<span className={`pill ${i < 3 ? "pill-ok" : "pill-grey"}`}>{i < 3 ? "Done" : "To do"}</span></li>
            ))}
          </ul>
          <p className="cmap-cap" aria-live="polite" data-cmap-cap="">{PARTS[2][3]}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 3. Psychiatry dashboard ---------------- */
const DASH: [k: string, label: string, rows: [string, string, string][]][] = [
  ["assess", "Assessments due", [["Priya Shah", "New assessment", "Fri 19 Dec"], ["Tom Reilly", "Follow-up assessment", "Mon 22 Dec"], ["Grace Lin", "New assessment", "Tue 23 Dec"], ["Omar Haddad", "Follow-up assessment", "Mon 5 Jan"]]],
  ["risk", "Risk reviews due", [["James Okafor", "Risk review", "Fri 19 Dec"], ["Eleanor Hart", "Risk review", "12 Feb"]]],
  ["meds", "Medication reviews due", [["Tom Reilly", "Medication review", "6 Jan"], ["Priya Shah", "Medication review", "Overdue · 2 Dec"], ["Grace Lin", "Medication review", "9 Jan"]]],
  ["reports", "Reports to approve", [["Eleanor Hart", "GP letter", "Draft ready"], ["James Okafor", "Assessment report", "Draft ready"], ["Sam Ellis", "School letter", "Draft ready"]]],
];
export function Dashboard() {
  return (
    <div className="screen" data-dash="">
      <Bar app="NYMO Psychiatry · Dashboard" meta={`${PRACTICE} · ${DR}`} />
      <div className="scr-body">
        <div className="dash-tiles" role="group" aria-label="Show items">
          {DASH.map(([k, label, rows], i) => (
            <button key={k} type="button" data-dash-tile={k} aria-pressed={i === 0}><b>{rows.length}</b><span>{label}</span></button>
          ))}
        </div>
        {DASH.map(([k, label, rows], i) => (
          <table key={k} className="tbl" data-dash-list={k} hidden={i !== 0}>
            <caption className="sr">{label}</caption>
            <thead><tr><th scope="col">Patient</th><th scope="col">Item</th><th scope="col">Due</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r[0] + r[1]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody>
          </table>
        ))}
        <div className="dash-foot"><span>Outstanding balances</span><b>£1,240 · 3 invoices</b></div>
      </div>
    </div>
  );
}

/* ---------------- 4. Risk documentation (no scores, no ratings) ---------------- */
// Review dates are counted from a fixed made-up "today" so server and browser agree.
export const RISK_BASE = "2026-12-18";
const REVIEWS: [label: string, days: number][] = [["2 weeks", 14], ["4 weeks", 28], ["3 months", 91]];
export function RiskScreen() {
  return (
    <div className="screen" data-risk="" data-base={RISK_BASE}>
      <Bar app="NYMO Psychiatry · Risk" meta={`James Okafor · ${DR}`} />
      <div className="scr-body">
        <div className="risk-block">
          <div className="ph-label">Risk formulation</div>
          <p className="c-text">Written in your own words: current circumstances, what has changed since the last review, and the people and plans that help keep James safe.</p>
        </div>
        <div className="risk-block">
          <div className="ph-label">Safety plan</div>
          <ul className="evid">
            <li><Icon name="check" />Agreed with James</li>
            <li><Icon name="check" />Contacts and next steps written down together</li>
            <li><Icon name="check" />Copy available in his patient portal</li>
          </ul>
        </div>
        <div className="risk-block">
          <div className="ph-label">Review</div>
          <div className="seg" role="group" aria-label="Review in">
            {REVIEWS.map(([l, d], i) => <button key={l} type="button" data-days={d} aria-pressed={i === 1}>{l}</button>)}
          </div>
          <p className="scr-sub risk-date">Next review: <b data-risk-date="">15 Jan 2027</b></p>
        </div>
        <button type="button" className="mini-btn" data-risk-save=""><Icon name="record" /><span>Save to record</span></button>
        <p className="ph-status" data-risk-saved="" hidden role="status"><Icon name="check" /><span>Saved by {DR}. The review now shows on the dashboard.</span></p>
      </div>
    </div>
  );
}

/* ---------------- 5. Medication reviews and monitoring ---------------- */
const MEDS = [
  { n: "Tom Reilly", due: "6 Jan", mon: "Blood test outstanding", s: "review mon", hist: [["12 Sep", "Started", 84], ["10 Oct", "Dose reviewed", 84], ["7 Nov", "No change", 84]] },
  { n: "Priya Shah", due: "Overdue · 2 Dec", mon: "Up to date", s: "review", hist: [["3 Jun", "Started", 70], ["2 Sep", "Dose reviewed", 70]] },
  { n: "Grace Lin", due: "9 Jan", mon: "Weight and blood pressure due", s: "review mon", hist: [["1 Aug", "Started", 92], ["29 Oct", "No change", 92]] },
  { n: "Eleanor Hart", due: "12 Feb", mon: "Up to date", s: "", hist: [["14 Jul", "Started", 76], ["16 Dec", "No change", 76]] },
] as const;
export function MedsScreen() {
  return (
    <div className="screen" data-meds="">
      <Bar app="NYMO Psychiatry · Medication reviews" meta={PRACTICE} />
      <div className="scr-body">
        <div className="rx-head"><div className="scr-title">Reviews and monitoring</div>
          <div className="seg" role="group" aria-label="Filter patients">
            <button type="button" data-f="all" aria-pressed="true">All</button><button type="button" data-f="review" aria-pressed="false">Review due</button><button type="button" data-f="mon" aria-pressed="false">Monitoring</button>
          </div></div>
        <table className="tbl" style={{ marginTop: 8 }}>
          <thead><tr><th scope="col">Patient</th><th scope="col">Next review</th><th scope="col">Monitoring</th></tr></thead>
          <tbody>
            {MEDS.map((m, i) => (
              <tr key={m.n} data-row="" data-s={m.s} tabIndex={0} className={i === 0 ? "sel" : undefined} data-hist={JSON.stringify(m.hist)} data-name={m.n}>
                <td>{m.n}</td><td>{m.due}</td>
                <td>{m.mon === "Up to date" ? <span className="pill pill-ok">Up to date</span> : <><span className="pill pill-warn">{m.mon}</span> <button type="button" className="mini-btn ghost" data-received="">Mark received</button></>}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="dose" data-dose="" aria-live="polite">
          <div className="ph-label">Dose history · <span data-dose-name="">{MEDS[0].n}</span></div>
          <ol className="dose-list" data-dose-list="">
            {MEDS[0].hist.map((h) => <li key={h[0]}><span>{h[0]}</span><Redact w={h[2]} /><b>{h[1]}</b></li>)}
          </ol>
        </div>
        <p className="redact-note" style={{ marginTop: 8 }}>Medicine names hidden in this example.</p>
      </div>
    </div>
  );
}

/* ---------------- 6. Rating scales over time ---------------- */
const SCALES: [k: string, label: string, max: number, vals: number[]][] = [
  ["phq9", "PHQ-9", 27, [17, 14, 11, 9, 7]],
  ["gad7", "GAD-7", 21, [13, 12, 9, 8, 6]],
  ["dass21", "DASS-21", 126, [52, 44, 38, 30, 26]],
];
const MONTHS = ["Aug", "Sep", "Oct", "Nov", "Dec"];
const CW = 320, CH = 150, PX = 28, PY = 18;
const pt = (v: number, i: number, max: number) => [PX + i * ((CW - PX * 2) / (MONTHS.length - 1)), CH - PY - (v / max) * (CH - PY * 2)];
export function ScalesScreen() {
  return (
    <div className="screen" data-scales="">
      <Bar app="NYMO Psychiatry · Questionnaires" meta={`Priya Shah · ${DR}`} />
      <div className="scr-body">
        <div className="rx-head"><div className="scr-title">Scores over time</div>
          <div className="seg" role="group" aria-label="Questionnaire">
            {SCALES.map(([k, l], i) => <button key={k} type="button" data-scale={k} aria-pressed={i === 0}>{l}</button>)}
          </div></div>
        <svg className="chart" viewBox={`0 0 ${CW} ${CH}`} role="img" aria-label="Questionnaire totals over five months">
          {[0.25, 0.5, 0.75].map((f) => <line key={f} x1={PX} x2={CW - PX} y1={PY + f * (CH - PY * 2)} y2={PY + f * (CH - PY * 2)} className="grid" />)}
          {MONTHS.map((m, i) => <text key={m} x={pt(0, i, 1)[0]} y={CH - 2} className="ax">{m}</text>)}
          {SCALES.map(([k, , max, vals], si) => (
            <g key={k} data-series={k} className={si === 0 ? "on" : undefined}>
              <polyline points={vals.map((v, i) => pt(v, i, max).join(",")).join(" ")} />
              {vals.map((v, i) => { const [x, y] = pt(v, i, max); return <g key={i}><circle cx={x} cy={y} r="4" /><text x={x} y={y - 9} className="val">{v}</text></g>; })}
            </g>
          ))}
        </svg>
        <table className="sr"><caption>Totals by month</caption><thead><tr><th scope="col">Questionnaire</th>{MONTHS.map((m) => <th key={m} scope="col">{m}</th>)}</tr></thead>
          <tbody>{SCALES.map(([k, l, , vals]) => <tr key={k}><th scope="row">{l}</th>{vals.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody></table>
        <p className="scr-sub" style={{ marginTop: 6 }}><Icon name="alert" className="inl" />Scores inform the conversation. They do not make the diagnosis.</p>
      </div>
    </div>
  );
}

/* ---------------- 7. NYMO Rx prescribing ---------------- */
export function RxScreen() {
  return (
    <div className="screen" data-prescribe="">
      <Bar app="NYMO Rx · Private prescription" meta={PRACTICE} />
      <div className="scr-body">
        <div className="rx-head"><div><div className="scr-title">Grace Lin</div><div className="scr-sub">From today&rsquo;s consultation · {DR}</div></div><span className="pill pill-warn" data-rx-status="">Awaiting signature</span></div>
        <dl className="kv" style={{ marginTop: 10 }}><dt>Item</dt><dd><Redact w={104} /> <span className="redact-note">hidden</span></dd><dt>Directions</dt><dd>As agreed in the care plan</dd><dt>Care plan</dt><dd>Reviewed today</dd></dl>
        <div className="ph-label" style={{ marginTop: 12 }}>Dose history</div>
        <ol className="dose-list" data-rx-hist="">
          <li><span>1 Aug</span><Redact w={92} /><b>Started</b></li>
          <li><span>29 Oct</span><Redact w={92} /><b>No change</b></li>
        </ol>
        <button type="button" className="mini-btn" data-rx-sign="" style={{ marginTop: 12 }}><Icon name="lock" /><span>Sign securely</span></button>
        <p className="ph-status" data-rx-done="" hidden role="status"><Icon name="check" /><span data-rx-msg="">Signed by {DR}.</span></p>
        <p className="redact-note" style={{ marginTop: 8 }}>Medicine names hidden in this example.</p>
      </div>
    </div>
  );
}

/* ---------------- 8. Child and adolescent record ---------------- */
export function YoungPersonScreen() {
  return (
    <div className="screen" data-yp="">
      <Bar app="NYMO Psychiatry · Young person" meta={PRACTICE} />
      <div className="scr-body">
        <div className="rx-head"><div><div className="scr-title">Sam Ellis, 15</div><div className="scr-sub">Referred by GP · Dr A. Ward</div></div>
          <div className="seg" role="tablist" aria-label="Record sections">
            {["Contacts", "Consent", "School"].map((t, i) => <button key={t} type="button" role="tab" id={`yp-t${i}`} aria-controls={`yp-p${i}`} aria-selected={i === 0} tabIndex={i === 0 ? 0 : -1} data-yp-tab={i}>{t}</button>)}
          </div></div>
        <div className="yp-panel" role="tabpanel" id="yp-p0" aria-labelledby="yp-t0" data-yp-panel="0">
          <ul className="gp-list">
            <li><span><Icon name="user" />Joanne Ellis · Mother</span><span className="scr-sub">07700 900456</span></li>
            <li><span><Icon name="user" />Peter Ellis · Grandfather</span><span className="scr-sub">Shares care at weekends</span></li>
          </ul>
        </div>
        <div className="yp-panel" role="tabpanel" id="yp-p1" aria-labelledby="yp-t1" data-yp-panel="1" hidden>
          <ul className="gp-list">
            <li><span><Icon name="check" />Sam</span><span className="pill pill-ok">Agreed · 2 Dec</span></li>
            <li><span><Icon name="user" />Joanne Ellis</span><span className="pill pill-warn" data-yp-consent="">Awaiting</span></li>
          </ul>
          <button type="button" className="mini-btn" data-yp-send=""><Icon name="mail" /><span>Send consent form</span></button>
        </div>
        <div className="yp-panel" role="tabpanel" id="yp-p2" aria-labelledby="yp-t2" data-yp-panel="2" hidden>
          <dl className="kv"><dt>School</dt><dd>Ashfield Academy</dd><dt>Contact</dt><dd>Ms K. Doyle, SENCo</dd><dt>Sharing</dt><dd>Agreed with Sam and his mother</dd><dt>Forms</dt><dd>Young person&rsquo;s questionnaire sent</dd></dl>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 9. Patient portal (two phones) ---------------- */
const Phone = ({ className = "", children }: { className?: string; children: ReactNode }) => (
  <div className={`phone${className ? " " + className : ""}`}><div className="phone-in"><div className="phone-notch"></div>{children}</div></div>
);
export function Portal() {
  return (
    <div className="phones" data-portal="">
      <Phone>
        <div className="ph-head"><b>{PRACTICE}</b><span>Hello, Eleanor</span></div>
        <div className="ph-body">
          <div className="ph-label">Before your appointment</div>
          {["Complete history form", "PHQ-9 questionnaire", "Give consent"].map((t) => (
            <button key={t} type="button" className="ph-task" data-task="" aria-pressed="false"><i><Icon name="check" /></i>{t}</button>
          ))}
          <div className="ph-card"><div className="ph-label">Next appointment</div><b className="ph-appt">Thu 10:30 · Video</b><span className="scr-sub">With {DR}</span></div>
          <p className="scr-sub" data-tasks-left="">3 things to do</p>
        </div>
      </Phone>
      <Phone className="ph-2">
        <div className="ph-head"><b>Letters and invoices</b><span>Shared by your practice</span></div>
        <div className="ph-body">
          <div className="ph-msg"><Icon name="doc" /><span><b>Letter to your GP</b><small>Approved by {DR} · PDF</small></span></div>
          <div className="ph-card"><div className="ph-label">Invoice INV-2041</div><b className="ph-appt">£180.00</b><span className="scr-sub">Follow-up appointment</span></div>
          <button type="button" className="mini-btn ph-btn" data-pay=""><Icon name="card" /><span>Pay invoice</span></button>
          <p className="ph-status" data-paid="" hidden role="status"><Icon name="check" />Paid. A receipt has been sent to your email.</p>
        </div>
      </Phone>
    </div>
  );
}

/* ---------------- 10. Online psychiatry: today's list + video ---------------- */
export function VideoScreen() {
  return (
    <div className="screen" data-video="">
      <Bar app="NYMO Psychiatry · Today" meta={`${DR} · Video clinic`} />
      <div className="scr-body vid-grid">
        <ul className="vid-list">
          <li className="on"><b>10:30 Eleanor Hart</b><span className="pill pill-ok">Deposit paid</span><small>Video · Forms complete</small></li>
          <li><b>11:30 James Okafor</b><span className="pill pill-grey">In person</span><small>Forms complete</small></li>
          <li><b>14:00 Priya Shah</b><span className="pill pill-info">Video</span><small>Questionnaire sent</small></li>
        </ul>
        <div className="vid-room" data-vid-room="">
          <div className="vid-avatar" aria-hidden="true">EH</div>
          <p className="vid-state" data-vid-state="" aria-live="polite">Eleanor is in the waiting room</p>
          <span className="vid-time" data-vid-time="" hidden>00:00</span>
          <button type="button" className="mini-btn" data-vid-start=""><Icon name="video" /><span>Start video consultation</span></button>
          <button type="button" className="mini-btn ghost" data-vid-end="" hidden>End and open notes</button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 11. AI scribe: draft beside approved version ---------------- */
export function AiLetters() {
  return (
    <div className="ai2" data-ai="">
      <div className="screen ai-doc">
        <Bar app="NYMO Smart AI" meta="Draft GP letter" />
        <div className="scr-body">
          <div className="rx-head"><div className="scr-title">Draft for review</div><span className="pill pill-warn">Draft</span></div>
          <div className="letter" data-ai-draft="">
            <p>Dear Dr Patel,</p>
            <p>I reviewed Ms Eleanor Hart by video on 16 December. We discussed her completed questionnaire and how her sleep and mood have been since our last appointment.</p>
            <p data-ai-private="">She also talked about her brother&rsquo;s situation at home.</p>
            <p>Plan: continue the current treatment plan, with a review in <mark data-edit="four weeks">a month</mark>.</p>
          </div>
          <div className="ai-tools">
            <button type="button" className="mini-btn ghost" data-ai-remove="" aria-pressed="false">Remove family detail</button>
            <button type="button" className="mini-btn" data-approve=""><Icon name="check" /><span>Approve</span></button>
          </div>
          <p className="scr-sub ai-tip"><Icon name="pen" className="inl" />Click the highlighted phrase to accept the edit.</p>
        </div>
      </div>
      <div className="screen ai-final" data-ai-final="">
        <Bar app="Approved version" meta="Sent to the GP" />
        <div className="scr-body">
          <p className="ai-wait" data-ai-wait="">Nothing is sent until you approve the draft.</p>
          <div className="letter" data-ai-out="" hidden></div>
          <div className="stamp" data-approved="" hidden><Icon name="shield" /><div><b>Approved by {DR}</b><small>Consultant Psychiatrist · <span data-approved-time=""></span></small></div></div>
          <button type="button" className="mini-btn ghost" data-ai-reset="" hidden style={{ marginTop: 10 }}>Reset example</button>
        </div>
      </div>
    </div>
  );
}

export const MOCKS: Partial<Record<MockName, () => ReactNode>> = {
  consult: ConsultScreen, dash: Dashboard, risk: RiskScreen, meds: MedsScreen, scales: ScalesScreen, rx: RxScreen,
  yp: YoungPersonScreen, portal: Portal, video: VideoScreen, ai: AiLetters,
};
