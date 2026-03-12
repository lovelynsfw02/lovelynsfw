const STRINGS = {
  en: {
    age_badge: "18+ Only",
    age_title: "Adult Content Warning",
    age_body: "This website contains adult content. By entering you confirm you are 18 years or older.",
    age_accept: "I am 18+ and agree",
    age_leave: "Leave",
    hero_title: "Generate fictional adult art with clear rules.",
    hero_sub: "Text to image to video. No real persons. No face swaps. No clothing removal.",
    cta_generate: "Generate",
    cta_policy: "Read policy",
    free_title: "Free starter pack",
    free_item_1: "1 image generation",
    free_item_2: "1 video (5 seconds)",
    free_item_3: "Then pay per credit",
    gen_title: "Generator",
    gen_sub: "Describe a fictional adult character and a scene.",
    prompt_label: "Prompt",
    prompt_placeholder: "Describe a fictional adult character in a safe, consensual scenario.",
    duration_label: "Video duration",
    ratio_label: "Aspect ratio",
    seed_label: "Seed (optional)",
    gen_btn: "Generate",
    upgrade_btn: "Upgrade",
    policy_title: "Content policy (summary)",
    policy_item_1: "Allowed: fictional adult characters only.",
    policy_item_2: "Not allowed: real persons, face swaps, or deepfakes.",
    policy_item_3: "Not allowed: clothing removal requests.",
    policy_item_4: "Not allowed: minors or any under-18 content.",
    policy_item_5: "Not allowed: non-consensual or exploitative content.",
    footer_note: "This MVP uses serverless GPU workers. Results depend on policy compliance.",
    results_title: "Results",
    results_empty: "No results yet.",
    msg_enter_prompt: "Please enter a prompt.",
    msg_free_used: "Free credits are used. Upgrade required to continue.",
    msg_submitting: "Submitting request...",
    msg_queued_prefix: "Request queued. Job ID: ",
    msg_error: "Something went wrong. Try again.",
    msg_payments: "Payments are not configured yet.",
    msg_polling: "Waiting for GPU output..."
  },
  ar: {
    age_badge: "18+ &#1601;&#1602;&#1591;",
    age_title: "&#1578;&#1581;&#1584;&#1610;&#1585; &#1605;&#1581;&#1578;&#1608;&#1609; &#1604;&#1604;&#1576;&#1575;&#1604;&#1594;&#1610;&#1606;",
    age_body: "&#1607;&#1584;&#1575; &#1575;&#1604;&#1605;&#1608;&#1602;&#1593; &#1610;&#1581;&#1578;&#1608;&#1610; &#1593;&#1604;&#1609; &#1605;&#1581;&#1578;&#1608;&#1609; &#1604;&#1604;&#1576;&#1575;&#1604;&#1594;&#1610;&#1606;. &#1576;&#1583;&#1582;&#1608;&#1604;&#1603; &#1578;&#1572;&#1603;&#1583; &#1571;&#1606; &#1593;&#1605;&#1585;&#1603; 18 &#1587;&#1606;&#1577; &#1571;&#1608; &#1571;&#1603;&#1579;&#1585;.",
    age_accept: "&#1571;&#1606;&#1575; 18+ &#1608;&#1571;&#1608;&#1575;&#1601;&#1602;",
    age_leave: "&#1605;&#1594;&#1575;&#1583;&#1585;&#1577;",
    hero_title: "&#1608;&#1604;&#1617;&#1583; &#1605;&#1581;&#1578;&#1608;&#1609; &#1582;&#1610;&#1575;&#1604;&#1610; &#1604;&#1604;&#1576;&#1575;&#1604;&#1594;&#1610;&#1606; &#1576;&#1602;&#1608;&#1575;&#1593;&#1583; &#1608;&#1575;&#1590;&#1581;&#1577;.",
    hero_sub: "&#1606;&#1589; &#1573;&#1604;&#1609; &#1589;&#1608;&#1585;&#1577; &#1573;&#1604;&#1609; &#1601;&#1610;&#1583;&#1610;&#1608;. &#1576;&#1583;&#1608;&#1606; &#1571;&#1588;&#1582;&#1575;&#1589; &#1581;&#1602;&#1610;&#1602;&#1610;&#1610;&#1606;. &#1576;&#1583;&#1608;&#1606; &#1578;&#1576;&#1583;&#1610;&#1604; &#1608;&#1580;&#1607;. &#1576;&#1583;&#1608;&#1606; &#1573;&#1586;&#1575;&#1604;&#1577; &#1605;&#1604;&#1575;&#1576;&#1587;.",
    cta_generate: "&#1575;&#1576;&#1583;&#1571; &#1575;&#1604;&#1578;&#1608;&#1604;&#1610;&#1583;",
    cta_policy: "&#1575;&#1602;&#1585;&#1571; &#1575;&#1604;&#1587;&#1610;&#1575;&#1587;&#1577;",
    free_title: "&#1581;&#1586;&#1605;&#1577; &#1605;&#1580;&#1575;&#1606;&#1610;&#1577; &#1604;&#1604;&#1576;&#1583;&#1569;",
    free_item_1: "&#1578;&#1608;&#1604;&#1610;&#1583; &#1589;&#1608;&#1585;&#1577; &#1608;&#1575;&#1581;&#1583;&#1577;",
    free_item_2: "&#1601;&#1610;&#1583;&#1610;&#1608; &#1608;&#1575;&#1581;&#1583; (5 &#1579;&#1608;&#1575;&#1606;&#1610;)",
    free_item_3: "&#1576;&#1593;&#1583;&#1607;&#1575; &#1575;&#1604;&#1583;&#1601;&#1593; &#1581;&#1587;&#1576; &#1575;&#1604;&#1603;&#1585;&#1610;&#1583;&#1578;",
    gen_title: "&#1575;&#1604;&#1605;&#1608;&#1604;&#1617;&#1583;",
    gen_sub: "&#1589;&#1601; &#1588;&#1582;&#1589;&#1610;&#1577; &#1582;&#1610;&#1575;&#1604;&#1610;&#1577; &#1576;&#1575;&#1604;&#1594;&#1577; &#1608;&#1605;&#1588;&#1607;&#1583;&#1611;&#1575;.",
    prompt_label: "&#1575;&#1604;&#1608;&#1589;&#1601;",
    prompt_placeholder: "&#1589;&#1601; &#1588;&#1582;&#1589;&#1610;&#1577; &#1582;&#1610;&#1575;&#1604;&#1610;&#1577; &#1576;&#1575;&#1604;&#1594;&#1577; &#1601;&#1610; &#1587;&#1610;&#1606;&#1575;&#1585;&#1610;&#1608; &#1570;&#1605;&#1606; &#1608;&#1605;&#1578;&#1608;&#1575;&#1601;&#1602;.",
    duration_label: "&#1605;&#1583;&#1577; &#1575;&#1604;&#1601;&#1610;&#1583;&#1610;&#1608;",
    ratio_label: "&#1606;&#1587;&#1576;&#1577; &#1575;&#1604;&#1571;&#1576;&#1593;&#1575;&#1583;",
    seed_label: "Seed (&#1575;&#1582;&#1578;&#1610;&#1575;&#1585;&#1610;)",
    gen_btn: "&#1578;&#1608;&#1604;&#1610;&#1583;",
    upgrade_btn: "&#1578;&#1585;&#1602;&#1610;&#1577;",
    policy_title: "&#1587;&#1610;&#1575;&#1587;&#1577; &#1575;&#1604;&#1605;&#1581;&#1578;&#1608;&#1609; (&#1605;&#1604;&#1582;&#1589;)",
    policy_item_1: "&#1605;&#1587;&#1605;&#1608;&#1581;: &#1588;&#1582;&#1589;&#1610;&#1575;&#1578; &#1582;&#1610;&#1575;&#1604;&#1610;&#1577; &#1576;&#1575;&#1604;&#1594;&#1577; &#1601;&#1602;&#1591;.",
    policy_item_2: "&#1605;&#1605;&#1606;&#1608;&#1593;: &#1571;&#1588;&#1582;&#1575;&#1589; &#1581;&#1602;&#1610;&#1602;&#1610;&#1608;&#1606; &#1571;&#1608; &#1578;&#1576;&#1583;&#1610;&#1604; &#1608;&#1580;&#1607; &#1571;&#1608; &#1583;&#1610;&#1576; &#1601;&#1610;&#1603;.",
    policy_item_3: "&#1605;&#1605;&#1606;&#1608;&#1593;: &#1591;&#1604;&#1576; &#1573;&#1586;&#1575;&#1604;&#1577; &#1575;&#1604;&#1605;&#1604;&#1575;&#1576;&#1587;.",
    policy_item_4: "&#1605;&#1605;&#1606;&#1608;&#1593;: &#1575;&#1604;&#1602;&#1615;&#1589;&#1617;&#1585; &#1571;&#1608; &#1571;&#1610; &#1605;&#1581;&#1578;&#1608;&#1609; &#1578;&#1581;&#1578; 18.",
    policy_item_5: "&#1605;&#1605;&#1606;&#1608;&#1593;: &#1605;&#1581;&#1578;&#1608;&#1609; &#1594;&#1610;&#1585; &#1578;&#1608;&#1575;&#1601;&#1602;&#1610; &#1571;&#1608; &#1575;&#1587;&#1578;&#1594;&#1604;&#1575;&#1604;&#1610;.",
    footer_note: "&#1607;&#1584;&#1607; &#1606;&#1587;&#1582;&#1577; MVP &#1578;&#1587;&#1578;&#1582;&#1583;&#1605; &#1593;&#1605;&#1575;&#1604; GPU &#1587;&#1610;&#1585;&#1601;&#1585;&#1604;&#1587;. &#1575;&#1604;&#1606;&#1578;&#1575;&#1574;&#1580; &#1578;&#1593;&#1578;&#1605;&#1583; &#1593;&#1604;&#1609; &#1575;&#1604;&#1575;&#1604;&#1578;&#1586;&#1575;&#1605; &#1576;&#1575;&#1604;&#1587;&#1610;&#1575;&#1587;&#1577;.",
    results_title: "&#1575;&#1604;&#1606;&#1578;&#1575;&#1574;&#1580;",
    results_empty: "&#1604;&#1575; &#1578;&#1608;&#1580;&#1583; &#1606;&#1578;&#1575;&#1574;&#1580; &#1576;&#1593;&#1583;.",
    msg_enter_prompt: "&#1610;&#1585;&#1580;&#1609; &#1603;&#1578;&#1575;&#1576;&#1577; &#1608;&#1589;&#1601;.",
    msg_free_used: "&#1575;&#1606;&#1578;&#1607;&#1578; &#1575;&#1604;&#1578;&#1580;&#1585;&#1576;&#1577; &#1575;&#1604;&#1605;&#1580;&#1575;&#1606;&#1610;&#1577;. &#1575;&#1604;&#1578;&#1585;&#1602;&#1610;&#1577; &#1605;&#1591;&#1604;&#1608;&#1576;&#1577; &#1604;&#1573;&#1603;&#1605;&#1575;&#1604; &#1575;&#1604;&#1578;&#1608;&#1604;&#1610;&#1583;.",
    msg_submitting: "&#1580;&#1575;&#1585;&#1613; &#1573;&#1585;&#1587;&#1575;&#1604; &#1575;&#1604;&#1591;&#1604;&#1576;...",
    msg_queued_prefix: "&#1578;&#1605; &#1573;&#1585;&#1587;&#1575;&#1604; &#1575;&#1604;&#1591;&#1604;&#1576;. &#1585;&#1602;&#1605; &#1575;&#1604;&#1605;&#1607;&#1605;&#1577;: ",
    msg_error: "&#1581;&#1583;&#1579; &#1582;&#1591;&#1571;. &#1581;&#1575;&#1608;&#1604; &#1605;&#1585;&#1577; &#1571;&#1582;&#1585;&#1609;.",
    msg_payments: "&#1576;&#1608;&#1575;&#1576;&#1577; &#1575;&#1604;&#1583;&#1601;&#1593; &#1594;&#1610;&#1585; &#1605;&#1601;&#1593;&#1604;&#1577; &#1576;&#1593;&#1583;.",
    msg_polling: "&#1601;&#1610; &#1575;&#1606;&#1578;&#1592;&#1575;&#1585; &#1605;&#1582;&#1585;&#1580;&#1575;&#1578; GPU..."
  }
};

const state = {
  lang: localStorage.getItem("lang") || "en",
  ageConfirmed: localStorage.getItem("ageConfirmed") === "true",
  freeImageUsed: localStorage.getItem("freeImageUsed") === "true",
  freeVideoUsed: localStorage.getItem("freeVideoUsed") === "true"
};

const els = {
  ageGate: document.getElementById("age-gate"),
  ageAccept: document.getElementById("age-accept"),
  ageLeave: document.getElementById("age-leave"),
  langToggle: document.getElementById("lang-toggle"),
  ctaGenerate: document.getElementById("cta-generate"),
  ctaPolicy: document.getElementById("cta-policy"),
  prompt: document.getElementById("prompt"),
  duration: document.getElementById("duration"),
  ratio: document.getElementById("ratio"),
  seed: document.getElementById("seed"),
  generate: document.getElementById("generate"),
  upgrade: document.getElementById("upgrade"),
  message: document.getElementById("message"),
  policy: document.getElementById("policy"),
  results: document.getElementById("results"),
  resultsBody: document.getElementById("results-body")
};

function getDict() {
  return STRINGS[state.lang] || STRINGS.en;
}

function setMessage(text, kind) {
  els.message.textContent = text;
  els.message.dataset.kind = kind || "info";
}

function applyLang(lang) {
  const dict = STRINGS[lang] || STRINGS.en;
  document.documentElement.lang = lang;
  document.body.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) {
      el.innerHTML = dict[key];
    }
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key]) {
      el.setAttribute("placeholder", dict[key]);
    }
  });
  els.langToggle.textContent = lang === "ar" ? "EN" : "AR";
  state.lang = lang;
  localStorage.setItem("lang", lang);
}

function showAgeGate() {
  if (!state.ageConfirmed) {
    els.ageGate.classList.add("show");
  }
}

function hideAgeGate() {
  els.ageGate.classList.remove("show");
}

function checkFreeUsage(duration) {
  if (!state.freeImageUsed && !state.freeVideoUsed) {
    return duration === 5;
  }
  return false;
}

function renderResults(output) {
  if (!output || (!output.image_url && !output.video_url)) {
    els.resultsBody.textContent = getDict().results_empty;
    return;
  }

  const container = document.createElement("div");
  container.className = "result-media";

  if (output.image_url) {
    const img = document.createElement("img");
    img.src = output.image_url;
    img.alt = "Generated image";
    container.appendChild(img);
  }

  if (output.video_url) {
    const video = document.createElement("video");
    video.src = output.video_url;
    video.controls = true;
    video.playsInline = true;
    container.appendChild(video);
  }

  els.resultsBody.innerHTML = "";
  els.resultsBody.appendChild(container);
}

async function pollJob(jobId) {
  const dict = getDict();
  setMessage(dict.msg_polling, "info");
  for (let i = 0; i < 40; i += 1) {
    const res = await fetch(/api/job/);
    if (res.ok) {
      const data = await res.json();
      const output = data.result || (data.runpod && data.runpod.output) || null;
      if (output && (output.image_url || output.video_url)) {
        renderResults(output);
        setMessage(dict.msg_queued_prefix + jobId, "ok");
        return;
      }
      if (data.runpod && data.runpod.status && data.runpod.status.toLowerCase() === "failed") {
        setMessage(dict.msg_error, "error");
        return;
      }
    }
    await new Promise((resolve) => setTimeout(resolve, 5000));
  }
  setMessage(dict.msg_error, "error");
}

async function submitGenerate() {
  const dict = getDict();
  const prompt = els.prompt.value.trim();
  const duration = parseInt(els.duration.value, 10);
  const aspect_ratio = els.ratio.value;
  const seed = els.seed.value ? parseInt(els.seed.value, 10) : null;

  if (!prompt) {
    setMessage(dict.msg_enter_prompt, "error");
    return;
  }

  if (!checkFreeUsage(duration)) {
    setMessage(dict.msg_free_used, "error");
    return;
  }

  setMessage(dict.msg_submitting, "info");

  const res = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, duration_seconds: duration, aspect_ratio, seed })
  });

  if (!res.ok) {
    const err = await res.json();
    const reason = err?.detail?.reason || err?.detail?.message || "Rejected";
    setMessage(reason, "error");
    return;
  }

  const data = await res.json();
  state.freeImageUsed = true;
  state.freeVideoUsed = true;
  localStorage.setItem("freeImageUsed", "true");
  localStorage.setItem("freeVideoUsed", "true");

  setMessage(dict.msg_queued_prefix + data.job_id, "ok");
  renderResults(null);
  pollJob(data.job_id);
}

els.ageAccept.addEventListener("click", () => {
  state.ageConfirmed = true;
  localStorage.setItem("ageConfirmed", "true");
  hideAgeGate();
});

els.ageLeave.addEventListener("click", () => {
  window.location.href = "about:blank";
});

els.langToggle.addEventListener("click", () => {
  applyLang(state.lang === "ar" ? "en" : "ar");
});

els.ctaGenerate.addEventListener("click", () => {
  document.getElementById("generator").scrollIntoView({ behavior: "smooth" });
});

els.ctaPolicy.addEventListener("click", () => {
  els.policy.scrollIntoView({ behavior: "smooth" });
});

els.generate.addEventListener("click", () => {
  submitGenerate().catch(() => {
    setMessage(getDict().msg_error, "error");
  });
});

els.upgrade.addEventListener("click", () => {
  setMessage(getDict().msg_payments, "info");
});

applyLang(state.lang);
showAgeGate();