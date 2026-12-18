/* NYMO Psychiatry: interactive product screens (made-up patients only).
   Called by <NymoBehaviour/> after initCore, once per page view. Every listener and timer is
   tied to `signal`, so nothing runs on after the visitor leaves the page.
   Each block is driven by a data-attribute and works without the others. */
export function initSite(signal) {
  "use strict";
  var d = document, $ = function (s, c) { return (c || d).querySelector(s); }, $$ = function (s, c) { return Array.prototype.slice.call((c || d).querySelectorAll(s)); };
  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var track = function (e, x) { window.nymoTrack && window.nymoTrack(e, x || {}); };
  var on = function (el, ev, fn) { if (el) el.addEventListener(ev, fn, { signal: signal }); };
  function flash(el) { if (reduce || !el) return; el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); }
  function nowTime() { var t = new Date(); return ("0" + t.getHours()).slice(-2) + ":" + ("0" + t.getMinutes()).slice(-2); }
  function press(group, btn) { group.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); }); }
  // roving tabs: arrows/Home/End move between tabs, select follows focus
  function tabs(list, select) {
    list.forEach(function (t, i) {
      on(t, "click", function () { select(i); });
      on(t, "keydown", function (e) {
        var n = { ArrowRight: i + 1, ArrowDown: i + 1, ArrowLeft: i - 1, ArrowUp: i - 1, Home: 0, End: list.length - 1 }[e.key];
        if (n === undefined) return;
        e.preventDefault(); n = (n + list.length) % list.length; select(n); list[n].focus();
      });
    });
  }

  /* ---------- consultation screen ---------- */
  $$("[data-consult]").forEach(function (c) {
    var tabList = $$("[data-c-tab]", c), panels = $$("[data-c-panel]", c), doneBtn = $("[data-c-done]", c), live = $("[data-live]", c), cur = 0;
    tabList.forEach(function (t, i) { if (t.getAttribute("aria-selected") === "true") cur = i; });
    function render() {
      var done = tabList.filter(function (t) { return t.classList.contains("done"); });
      $("[data-c-count]", c).textContent = done.length + " of " + tabList.length + " complete";
      $("[data-c-count]", c).className = "pill " + (done.length === tabList.length ? "pill-ok" : "pill-info");
      $("[data-c-bar]", c).style.width = (done.length / tabList.length) * 100 + "%";
      var left = tabList.filter(function (t) { return !t.classList.contains("done"); }).map(function (t) { return t.textContent.replace(/\s*\((complete|to do)\)$/, ""); });
      $("[data-c-left]", c).textContent = left.length ? "Still to do: " + left.join(", ") : "Everything is complete before Eleanor leaves.";
      var isDone = tabList[cur].classList.contains("done");
      doneBtn.disabled = isDone; $("span", doneBtn).textContent = isDone ? "Section complete" : "Mark section complete";
    }
    function select(i) {
      cur = i;
      tabList.forEach(function (t, k) { t.setAttribute("aria-selected", k === i ? "true" : "false"); t.tabIndex = k === i ? 0 : -1; });
      panels.forEach(function (p, k) { p.hidden = k !== i; });
      render();
    }
    tabs(tabList, select);
    on(doneBtn, "click", function () {
      var t = tabList[cur]; t.classList.add("done"); $("[data-c-sr]", t).textContent = " (complete)";
      var name = t.textContent.replace(/\s*\((complete|to do)\)$/, "");
      live.textContent = name + " marked complete.";
      track("demo_consult_complete", { section: name });
      render(); flash($("[data-c-count]", c));
      var next = tabList.findIndex(function (x) { return !x.classList.contains("done"); });
      if (next > -1) setTimeout(function () { if (!signal.aborted) select(next); }, reduce ? 0 : 450);
    });
    render();
  });

  /* ---------- consultation map: five labels ---------- */
  $$("[data-cmap]").forEach(function (m) {
    var btns = $$("[data-part-btn]", m), cap = $("[data-cmap-cap]", m);
    btns.forEach(function (b) {
      on(b, "click", function () {
        press(btns, b);
        $$("[data-part]", m).forEach(function (r) { r.classList.toggle("hl", r.dataset.part === b.dataset.partBtn); });
        cap.textContent = b.dataset.cap; flash(cap);
      });
    });
  });

  /* ---------- dashboard ---------- */
  $$("[data-dash]").forEach(function (s) {
    var tiles = $$("[data-dash-tile]", s);
    tiles.forEach(function (t) {
      on(t, "click", function () {
        press(tiles, t);
        $$("[data-dash-list]", s).forEach(function (l) { l.hidden = l.dataset.dashList !== t.dataset.dashTile; });
        flash($('[data-dash-list="' + t.dataset.dashTile + '"]', s));
      });
    });
  });

  /* ---------- risk documentation: review date + save (no scores) ---------- */
  $$("[data-risk]").forEach(function (s) {
    var base = new Date(s.dataset.base + "T12:00:00"), btns = $$("[data-days]", s), out = $("[data-risk-date]", s), saved = $("[data-risk-saved]", s);
    var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    btns.forEach(function (b) {
      on(b, "click", function () {
        press(btns, b);
        var t = new Date(base.getTime() + (+b.dataset.days) * 864e5);
        out.textContent = t.getDate() + " " + M[t.getMonth()] + " " + t.getFullYear(); flash(out);
        saved.hidden = true;
      });
    });
    on($("[data-risk-save]", s), "click", function () {
      $("span", saved).textContent = "Saved by Dr M. Rahman at " + nowTime() + ". Review on " + out.textContent + " now shows on the dashboard.";
      saved.hidden = false; flash(saved); track("demo_risk_saved", {});
    });
  });

  /* ---------- medication reviews ---------- */
  $$("[data-meds]").forEach(function (s) {
    var rows = $$("tr[data-row]", s), filters = $$("[data-f]", s);
    filters.forEach(function (b) {
      on(b, "click", function () {
        press(filters, b);
        rows.forEach(function (r) { r.hidden = b.dataset.f !== "all" && r.dataset.s.split(" ").indexOf(b.dataset.f) < 0; });
      });
    });
    function show(r) {
      rows.forEach(function (x) { x.classList.toggle("sel", x === r); });
      $("[data-dose-name]", s).textContent = r.dataset.name;
      $("[data-dose-list]", s).innerHTML = JSON.parse(r.dataset.hist).map(function (h) {
        return '<li><span>' + h[0] + '</span><span class="redact" style="width:' + h[2] + 'px" aria-label="Hidden"></span><b>' + h[1] + "</b></li>";
      }).join("");
      flash($("[data-dose]", s));
    }
    rows.forEach(function (r) {
      on(r, "click", function (e) { if (!e.target.closest("button")) show(r); });
      on(r, "keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(r); } });
    });
    $$("[data-received]", s).forEach(function (b) {
      on(b, "click", function () {
        var td = b.closest("td"), row = b.closest("tr");
        td.innerHTML = '<span class="pill pill-ok">Received today</span>';
        row.dataset.s = row.dataset.s.replace("mon", "").trim();
        flash(td);
      });
    });
  });

  /* ---------- rating scales ---------- */
  $$("[data-scales]").forEach(function (s) {
    var btns = $$("[data-scale]", s);
    btns.forEach(function (b) {
      on(b, "click", function () {
        press(btns, b);
        $$("[data-series]", s).forEach(function (g) { g.classList.toggle("on", g.dataset.series === b.dataset.scale); });
      });
    });
  });

  /* ---------- prescribing ---------- */
  $$("[data-prescribe]").forEach(function (s) {
    var btn = $("[data-rx-sign]", s);
    on(btn, "click", function () {
      var st = $("[data-rx-status]", s), t = nowTime();
      st.textContent = "Signed"; st.className = "pill pill-ok";
      $("[data-rx-msg]", s).textContent = "Signed securely by Dr M. Rahman at " + t + ". Added to the dose history.";
      $("[data-rx-done]", s).hidden = false; btn.hidden = true;
      var li = d.createElement("li"); li.className = "new";
      li.innerHTML = '<span>Today</span><span class="redact" style="width:92px" aria-label="Hidden"></span><b>Prescribed</b>';
      $("[data-rx-hist]", s).appendChild(li); flash(li);
      track("demo_rx_signed", {});
    });
  });

  /* ---------- young person record ---------- */
  $$("[data-yp]").forEach(function (s) {
    var tabList = $$("[data-yp-tab]", s), panels = $$("[data-yp-panel]", s);
    tabs(tabList, function (i) {
      tabList.forEach(function (t, k) { t.setAttribute("aria-selected", k === i ? "true" : "false"); t.tabIndex = k === i ? 0 : -1; });
      panels.forEach(function (p, k) { p.hidden = k !== i; });
    });
    var send = $("[data-yp-send]", s);
    on(send, "click", function () {
      var p = $("[data-yp-consent]", s); p.textContent = "Form sent " + nowTime(); p.className = "pill pill-info";
      send.disabled = true; $("span", send).textContent = "Consent form sent"; flash(p);
    });
  });

  /* ---------- patient portal ---------- */
  $$("[data-portal]").forEach(function (s) {
    var tasks = $$("[data-task]", s), left = $("[data-tasks-left]", s);
    tasks.forEach(function (t) {
      on(t, "click", function () {
        t.setAttribute("aria-pressed", t.getAttribute("aria-pressed") === "true" ? "false" : "true");
        var n = tasks.filter(function (x) { return x.getAttribute("aria-pressed") !== "true"; }).length;
        if (left) left.textContent = n ? n + (n === 1 ? " thing" : " things") + " to do" : "All done before your appointment";
      });
    });
    var pay = $("[data-pay]", s);
    on(pay, "click", function () { pay.hidden = true; var st = $("[data-paid]", s); st.hidden = false; flash(st); track("demo_portal_pay", {}); });
  });

  /* ---------- video consultation ---------- */
  $$("[data-video]").forEach(function (s) {
    var start = $("[data-vid-start]", s), end = $("[data-vid-end]", s), state = $("[data-vid-state]", s), time = $("[data-vid-time]", s), room = $("[data-vid-room]", s), timer, secs = 0;
    function stop() { clearInterval(timer); timer = null; }
    signal.addEventListener("abort", stop);
    on(start, "click", function () {
      room.classList.add("live"); start.hidden = true; end.hidden = false; time.hidden = false;
      state.textContent = "In consultation with Eleanor"; secs = 0; time.textContent = "00:00";
      stop(); timer = setInterval(function () { secs++; time.textContent = ("0" + Math.floor(secs / 60)).slice(-2) + ":" + ("0" + secs % 60).slice(-2); }, 1000);
      track("demo_video_start", {});
    });
    on(end, "click", function () {
      stop(); room.classList.remove("live"); end.hidden = true; time.hidden = true;
      state.textContent = "Consultation ended. Notes are open and a follow-up can be booked."; flash(state);
      start.hidden = false; $("span", start).textContent = "Start again";
    });
  });

  /* ---------- AI scribe: draft beside approved version ---------- */
  $$("[data-ai]").forEach(function (a) {
    var draft = $("[data-ai-draft]", a), out = $("[data-ai-out]", a), wait = $("[data-ai-wait]", a), stamp = $("[data-approved]", a), reset = $("[data-ai-reset]", a), rm = $("[data-ai-remove]", a), appr = $("[data-approve]", a);
    var original = draft.innerHTML;
    function bind() {
      $$("mark[data-edit]", draft).forEach(function (m) {
        on(m, "click", function () {
          var s = d.createElement("span"); s.className = "accepted"; s.textContent = m.dataset.edit; m.replaceWith(s); flash(s);
        });
      });
    }
    bind();
    on(rm, "click", function () {
      var p = $("[data-ai-private]", draft), off = rm.getAttribute("aria-pressed") !== "true";
      rm.setAttribute("aria-pressed", off ? "true" : "false");
      p.classList.toggle("removed", off);
      rm.textContent = off ? "Family detail removed" : "Remove family detail";
    });
    on(appr, "click", function () {
      var copy = draft.cloneNode(true);
      $$(".removed", copy).forEach(function (n) { n.remove(); });
      $$("mark", copy).forEach(function (m) { m.replaceWith(d.createTextNode(m.textContent)); });
      $$(".accepted", copy).forEach(function (m) { m.replaceWith(d.createTextNode(m.textContent)); });
      out.innerHTML = copy.innerHTML; out.hidden = false; wait.hidden = true;
      $("[data-approved-time]", a).textContent = "Today, " + nowTime();
      stamp.hidden = false; reset.hidden = false; appr.disabled = true; rm.disabled = true;
      a.classList.add("is-approved"); flash(out); track("demo_ai_approved", {});
    });
    on(reset, "click", function () {
      draft.innerHTML = original; bind();
      out.hidden = true; wait.hidden = false; stamp.hidden = true; reset.hidden = true; appr.disabled = false; rm.disabled = false;
      rm.setAttribute("aria-pressed", "false"); rm.textContent = "Remove family detail"; a.classList.remove("is-approved");
    });
  });

  /* ---------- pricing quote builder ---------- */
  $$("[data-quote]").forEach(function (q) {
    var out = $("[data-q-summary]", q), link = $("[data-q-link]", q), size = $("[data-q-size]", q), sizeOut = $("[data-q-size-out]", q);
    on(q, "submit", function (e) { e.preventDefault(); }); // builder only, nothing to send
    function upd() {
      var svc = ($('input[name="svc"]:checked', q) || {}).value || "";
      $$("[data-svc-card]", q).forEach(function (c) { c.classList.toggle("on", $("input", c).checked); });
      var n = +size.value, team = n + (n === 1 ? " clinician" : " clinicians");
      sizeOut.textContent = team;
      var mods = $$('input[name="mod"]:checked', q).map(function (m) { return m.value; });
      out.innerHTML = '<div class="q-line"><span>Practice</span><b>' + svc + '</b></div><div class="q-line"><span>Team size</span><b>' + team + '</b></div><div class="q-line"><span>Add-ons</span><b>' + (mods.length ? mods.join(", ") : "None yet") + "</b></div>";
      link.href = "/book-a-demo/?intent=quote&package=" + encodeURIComponent(svc + ", " + team + (mods.length ? ", " + mods.join(", ") : ""));
    }
    on(q, "input", upd); on(q, "change", upd); upd();
  });
}
