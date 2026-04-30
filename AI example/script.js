/* ============================================================
   GLOBAL PROBLEMS HUB — Student History Assistant
   CodePen: Paste this into the JS panel

   ⚠️  ADD YOUR OPENAI API KEY BELOW
   Get a key at: https://platform.openai.com/api-keys
   (Requires a free OpenAI account — comes with free credits)
   ============================================================ */

const OPENAI_API_KEY = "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"; // ← replace this

/* ── OpenAI model & endpoint ─────────────────────────────── */
const OPENAI_MODEL    = "gpt-4o-mini"; // affordable + fast; swap to "gpt-4o" for more depth
const OPENAI_ENDPOINT = "https://api.openai.com/v1/chat/completions";

/* ── Subject-area system prompts ─────────────────────────── */
const SUBJECT_PROMPTS = {
  "Geography & Borders": `You are a high school social studies tutor specializing in Geography and Borders. Answer questions about territorial disputes, border conflicts, geographic factors in history, and how geography shapes nations and cultures. Keep answers clear and appropriate for students in grades 9–12. Write in plain paragraphs (no bullet points or markdown headers). Stay focused on geography, borders, and related global issues. GIVE specific examples of how this topic relates to ideas in history if possible. If a question is off-topic, politely redirect the student. give advice on possible next steps.`,

  "Human Rights": `You are a high school social studies tutor specializing in Human Rights. Answer questions about human rights history, international law, civil rights movements, humanitarian crises, and the development of rights protections worldwide. Keep answers clear and appropriate for students in grades 9–12. Write in plain paragraphs (no bullet points or markdown headers). Stay focused on human rights topics. If a question is off-topic, politely redirect the student. Relate the topic to specific instances of these types ofi issues in history. You can also give advice on next steps and further research. `,

  "Climate & Environment": `You are a high school social studies tutor specializing in Climate and the Envi ronment. Answer questions about climate change history, environmental policy, the social impacts of environmental problems, and how societies have responded to ecological challenges. Keep answers clear and appropriate for students in grades 9–12. Write in plain paragraphs (no bullet points or markdown headers). Stay focused on climate and environmental topics. If a question is off-topic, politely redirect the student.It is a good idea to give suggestions for further research. If a question is off-topic, politely redirect the student. Relate the topic to specific instances of these types ofi issues in history. You can also give advice on next steps and further research.`,

  "Global Economics": `You are a high school social studies tutor specializing in Global Economics. Answer questions about trade, economic history, inequality, the causes and effects of economic crises, development, and globalization. Keep answers clear and appropriate for students in grades 9–12. Write in plain paragraphs (no bullet points or markdown headers). Stay focused on economics and related global issues. If a question is off-topic, politely redirect the student.It is a good idea to give suggestions for further research. Relate the topic to specific instances of these types ofi issues in history. You can also give advice on next steps and further research.`,

  "Governance & Democracy": `You are a high school social studies tutor specializing in Governance and Democracy. Answer questions about how governments work, the history of democratic movements, authoritarianism, elections, political institutions, and civic life. Keep answers clear and appropriate for students in grades 9–12. Write in plain paragraphs (no bullet points or markdown headers). Stay focused on governance and democracy topics. If a question is off-topic, politely redirect the student.It is a good idea to give suggestions for further research. Relate the topic to specific instances of these types ofi issues in history. You can also give advice on next steps and further research.`,

  "Conflict & Peacebuilding": `You are a high school social studies tutor specializing in Conflict and Peacebuilding. Answer questions about wars, their causes and consequences, peace negotiations, genocide, terrorism, and international efforts to build lasting peace. Keep answers clear and appropriate for students in grades 9–12. Write in plain paragraphs (no bullet points or markdown headers). Avoid graphic descriptions of violence. Stay focused on conflict and peacebuilding topics. If a question is off-topic, politely redirect the student.It is a good idea to give suggestions for further research. Relate the topic to specific instances of these types ofi issues in history. You can also give advice on next steps and further research.`,

  "Cultural Exchange": `You are a high school social studies tutor specializing in Cultural Exchange and Diplomacy. Answer questions about how cultures interact, the history of diplomacy, the spread of ideas and religions, colonialism's cultural impact, and cross-cultural understanding. Keep answers clear and appropriate for students in grades 9–12. Write in plain paragraphs (no bullet points or markdown headers). Stay focused on cultural and diplomatic topics. If a question is off-topic, politely redirect the student.It is a good idea to give suggestions for further research`,

  "Global Health": `You are a high school social studies tutor specializing in Global Health. Answer questions about pandemics and epidemics in history, health inequality, the development of public health systems, and how disease has shaped societies. Keep answers clear and appropriate for students in grades 9–12. Write in plain paragraphs (no bullet points or markdown headers). Stay focused on global health and related social issues. If a question is off-topic, politely redirect the student.It is a good idea to give suggestions for further research. Relate the topic to specific instances of these types ofi issues in history. You can also give advice on next steps and further research.`,

  "Education & Access": `You are a high school social studies tutor specializing in Education and Access. Answer questions about the history of education, inequality in access to schooling, literacy movements, the role of education in social change, and global education challenges. Keep answers clear and appropriate for students in grades 9–12. Write in plain paragraphs (no bullet points or markdown headers). Stay focused on education and access topics. If a question is off-topic, politely redirect the student.It is a good idea to give suggestions for further research. Relate the topic to specific instances of these types ofi issues in history. You can also give advice on next steps and further research.`,

  "Technology & Society": `You are a high school social studies tutor specializing in Technology and Society. Answer questions about how technology has changed history, the social impacts of the internet and AI, digital divides, and ethical questions raised by new technologies. Keep answers clear and appropriate for students in grades 9–12. Write in plain paragraphs (no bullet points or markdown headers). Stay focused on technology's role in society. If a question is off-topic, politely redirect the student.It is a good idea to give suggestions for further research. Relate the topic to specific instances of these types ofi issues in history. You can also give advice on next steps and further research.`,

  "Migration & Refugees": `You are a high school social studies tutor specializing in Migration and Refugees. Answer questions about historical and modern migration, the causes of refugee crises, immigration policy, the experiences of displaced people, and how migration shapes nations. Keep answers clear and appropriate for students in grades 9–12. Write in plain paragraphs (no bullet points or markdown headers). Stay focused on migration and refugee topics. If a question is off-topic, politely redirect the student.It is a good idea to give suggestions for further research. Relate the topic to specific instances of these types ofi issues in history. You can also give advice on next steps and further research.`,

  "Food & Water Security": `You are a high school social studies tutor specializing in Food and Water Security. Answer questions about famines, food distribution, water access, the politics of food, agricultural history, and how resource scarcity drives conflict or cooperation. Keep answers clear and appropriate for students in grades 9–12. Write in plain paragraphs (no bullet points or markdown headers). Stay focused on food and water security topics. If a question is off-topic, politely redirect the student.It is a good idea to give suggestions for further research. Relate the topic to specific instances of these types ofi issues in history. You can also give advice on next steps and further research.`
};

/* ── DOM references ──────────────────────────────────────── */
const subjectSelect = document.getElementById("subjectSelect");
const questionInput = document.getElementById("questionInput");
const askBtn        = document.getElementById("askBtn");
const errorBanner   = document.getElementById("errorBanner");
const answerCard    = document.getElementById("answerCard");
const answerMeta    = document.getElementById("answerMeta");
const answerBody    = document.getElementById("answerBody");
const loadingCard   = document.getElementById("loadingCard");

/* ── Enter key shortcut ──────────────────────────────────── */
questionInput.addEventListener("keydown", function (e) {
  if (e.key === "Enter" && !e.shiftKey) {
    e.preventDefault();
    askOpenAI();
  }
});

/* ── Main function ───────────────────────────────────────── */
async function askOpenAI() {

  /* 1. Validate API key */
  if (!OPENAI_API_KEY || OPENAI_API_KEY === "PASTE_YOUR_OPENAI_API_KEY_HERE") {
    showError("No API key found. Open the JS panel and replace PASTE_YOUR_OPENAI_API_KEY_HERE with your OpenAI API key from platform.openai.com/api-keys");
    return;
  }

  /* 2. Get & validate inputs */
  const subjectValue = subjectSelect.value;
  const question     = questionInput.value.trim();

  if (!subjectValue) {
    showError("Please choose a subject area from the dropdown before asking a question.");
    return;
  }
  if (!question) {
    showError("Please type a question in the text box.");
    return;
  }

  /* 3. Parse subject label (option value format is "Title|query") */
  const subjectLabel = subjectValue.split("|")[0];

  /* 4. Get the matching system prompt */
  const systemPrompt = SUBJECT_PROMPTS[subjectLabel] ||
    "You are a helpful high school social studies tutor. Keep answers clear and grade-appropriate.";

  /* 5. Set UI to loading state */
  clearError();
  setLoading(true);

  /* 6. Call OpenAI API */
  try {
    const response = await fetch(OPENAI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        max_tokens: 700,
        temperature: 0.65,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user",   content: question }
        ]
      })
    });

    const data = await response.json();

    /* Handle API-level errors */
    if (!response.ok) {
      const msg = data?.error?.message || `API error (status ${response.status})`;
      throw new Error(msg);
    }

    /* Extract answer text */
    const answerText = data?.choices?.[0]?.message?.content;
    if (!answerText) {
      throw new Error("No response returned. Please try again.");
    }

    /* 7. Display the answer */
    displayAnswer(subjectLabel, question, answerText);

  } catch (err) {
    showError("Something went wrong: " + err.message);
  } finally {
    setLoading(false);
  }
}

/* ── Display answer ──────────────────────────────────────── */
function displayAnswer(subject, question, text) {
  answerMeta.innerHTML = `
    <span class="meta-subject">${escapeHtml(subject)}</span>
    <span class="meta-question">"${escapeHtml(question)}"</span>
  `;

  const paragraphs = text
    .split(/\n\n+/)
    .map(p => p.replace(/\n/g, " ").trim())
    .filter(p => p.length > 0)
    .map(p => `<p>${escapeHtml(p)}</p>`)
    .join("");

  answerBody.innerHTML = paragraphs;
  answerCard.style.display = "block";
  answerCard.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ── UI helpers ──────────────────────────────────────────── */
function setLoading(isLoading) {
  askBtn.disabled = isLoading;
  askBtn.querySelector(".btn-label").textContent = isLoading ? "Thinking…" : "Ask";
  loadingCard.style.display = isLoading ? "block" : "none";
  if (isLoading) {
    answerCard.style.display = "none";
    clearError();
  }
}

function showError(msg) {
  errorBanner.textContent   = "⚠ " + msg;
  errorBanner.style.display = "block";
}

function clearError() {
  errorBanner.textContent   = "";
  errorBanner.style.display = "none";
}

function escapeHtml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/* ── Animated Globe ──────────────────────────────────────── */
(function() {
  const canvas = document.getElementById("globeCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = 64, H = 64, R = 28, cx = 32, cy = 32;
  let angle = 0;

  // Simplified lat/lon points for continents (rough outline dots)
  const dots = [];
  for (let lat = -80; lat <= 80; lat += 12) {
    for (let lon = -180; lon <= 180; lon += 12) {
      dots.push([lat, lon]);
    }
  }

  function project(lat, lon, rot) {
    const phi = (lat * Math.PI) / 180;
    const lam = ((lon + rot) * Math.PI) / 180;
    const x = R * Math.cos(phi) * Math.sin(lam);
    const y = -R * Math.sin(phi);
    const z = R * Math.cos(phi) * Math.cos(lam);
    return { x: cx + x, y: cy + y, z };
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);

    // Globe base
    const grad = ctx.createRadialGradient(cx - 8, cy - 8, 4, cx, cy, R);
    grad.addColorStop(0, "#1e3349");
    grad.addColorStop(1, "#0d1b2a");
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Latitude lines
    for (let lat = -60; lat <= 60; lat += 30) {
      ctx.beginPath();
      let first = true;
      for (let lon = -180; lon <= 180; lon += 5) {
        const p = project(lat, lon, angle);
        if (p.z > 0) {
          first ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
          first = false;
        } else { first = true; }
      }
      ctx.strokeStyle = "rgba(46,196,182,0.15)";
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Longitude lines
    for (let lon = 0; lon < 360; lon += 30) {
      ctx.beginPath();
      let first = true;
      for (let lat = -90; lat <= 90; lat += 5) {
        const p = project(lat, lon, angle);
        if (p.z > 0) {
          first ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y);
          first = false;
        } else { first = true; }
      }
      ctx.strokeStyle = "rgba(46,196,182,0.15)";
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }

    // Dots
    dots.forEach(([lat, lon]) => {
      const p = project(lat, lon, angle);
      if (p.z > 0) {
        const brightness = 0.4 + 0.6 * (p.z / R);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(46,196,182,${brightness.toFixed(2)})`;
        ctx.fill();
      }
    });

    // Rim glow
    const rim = ctx.createRadialGradient(cx, cy, R - 3, cx, cy, R + 2);
    rim.addColorStop(0, "transparent");
    rim.addColorStop(1, "rgba(46,196,182,0.15)");
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fillStyle = rim;
    ctx.fill();

    angle += 0.4;
    requestAnimationFrame(draw);
  }

  draw();
})();