const QUESTIONS = [
  {
    text: "When you scroll through the news, which headline makes you stop and read?",
    options: [
      { label: "Record-breaking heat waves and melting glaciers",                              scores: { climate: 3 } },
      { label: "Thousands fleeing conflict and crossing borders",                              scores: { refugees: 3 } },
      { label: "A new virus spreading rapidly across multiple countries",                      scores: { pandemics: 3 } },
      { label: "A nation secretly developing long-range nuclear missiles",                     scores: { nuclear: 3 } },
    ]
  },
  {
    text: "Which of these stories would you click on next?",
    options: [
      { label: "A terrorist attack and the global response that followed",                     scores: { terrorism: 3 } },
      { label: "A report on the widening gap between billionaires and the poor",               scores: { inequality: 3 } },
      { label: "A democracy quietly sliding into one-party rule",                              scores: { authoritarianism: 3 } },
      { label: "Rivers and aquifers drying up across three continents",                        scores: { water: 3 } },
    ]
  },
  {
    text: "Which of these headlines concerns you most?",
    options: [
      { label: "Women denied schooling, voting rights, or legal protection in dozens of nations", scores: { gender: 3 } },
      { label: "Prisoners tortured and journalists disappeared by their own governments",      scores: { humanrights: 3 } },
      { label: "A major government database of millions of citizens hacked and exposed",       scores: { cyber: 3 } },
      { label: "Crop failures and famine spreading across three regions simultaneously",       scores: { food: 3 } },
    ]
  },
  {
    text: "Which history class topic do you still think about?",
    options: [
      { label: "The Industrial Revolution and the birth of large-scale environmental destruction", scores: { climate: 2, inequality: 1 } },
      { label: "World War II — especially the Holocaust and the suffering of civilians",       scores: { humanrights: 2, authoritarianism: 1 } },
      { label: "The Cold War arms race and nuclear standoffs like the Cuban Missile Crisis",   scores: { nuclear: 3 } },
      { label: "Colonialism and the wealth it extracted from the developing world",            scores: { inequality: 2, humanrights: 1 } },
    ]
  },
  {
    text: "Which of these school units fascinated you most?",
    options: [
      { label: "The rise of fascism and authoritarian dictators in the 20th century",          scores: { authoritarianism: 2, humanrights: 1 } },
      { label: "Civil rights movements and mass protests around the world",                    scores: { humanrights: 2, gender: 1 } },
      { label: "Historic plagues — the 1918 flu, the Black Death, or the AIDS crisis",        scores: { pandemics: 3 } },
      { label: "Famine, land use, and how nations have fed — or failed — their people",       scores: { food: 2, inequality: 1 } },
    ]
  },
  {
    text: "If you could spend a year solving one global problem, what would it be?",
    options: [
      { label: "Reversing the effects of climate change before it becomes irreversible",       scores: { climate: 3 } },
      { label: "Building safe homes and legal protection for the world's refugees",            scores: { refugees: 3 } },
      { label: "Dismantling nuclear weapons stockpiles worldwide",                             scores: { nuclear: 3 } },
      { label: "Ensuring every person on Earth has access to clean, safe water",               scores: { water: 3 } },
    ]
  },
  {
    text: "Which of these problems feels most urgent to you personally?",
    options: [
      { label: "The world's richest 1% controlling more than half of all global wealth",       scores: { inequality: 3 } },
      { label: "Governments jailing journalists and silencing political opposition",           scores: { authoritarianism: 3 } },
      { label: "Women and girls still denied equal rights and opportunities worldwide",        scores: { gender: 3 } },
      { label: "Hundreds of millions of people unable to reliably feed their families",        scores: { food: 3 } },
    ]
  },
  {
    text: "Which documentary would you choose for a Friday night?",
    options: [
      { label: "A deep dive into a terrorist organization and its ideological origins",        scores: { terrorism: 3 } },
      { label: "A hacker who exposed a government's global mass surveillance program",         scores: { cyber: 3 } },
      { label: "Footage from inside a refugee camp, filmed over ten years",                    scores: { refugees: 2, humanrights: 1 } },
      { label: "How global agriculture is struggling to feed a growing world",                 scores: { food: 2, water: 1 } },
    ]
  },
  {
    text: "Which future scenario worries you the most?",
    options: [
      { label: "A pandemic worse than COVID-19, with no vaccine available for years",          scores: { pandemics: 3 } },
      { label: "A cyberattack that shuts down a country's power grid or hospital system",      scores: { cyber: 3 } },
      { label: "A nuclear exchange triggered by miscalculation between rival states",          scores: { nuclear: 2, terrorism: 1 } },
      { label: "A major river basin drying up and sparking wars over water access",            scores: { water: 2, food: 1 } },
    ]
  },
  {
    text: "Which historical injustice feels most unresolved in the world today?",
    options: [
      { label: "The economic legacies of colonialism still shaping poverty in the Global South", scores: { inequality: 2, humanrights: 1 } },
      { label: "The mass displacement caused by 20th-century wars and ethnic cleansing",       scores: { refugees: 2, humanrights: 1 } },
      { label: "Centuries of gender oppression and the exclusion of women from power",         scores: { gender: 3 } },
      { label: "Torture, disappearances, and killings under authoritarian regimes",            scores: { authoritarianism: 2, humanrights: 1 } },
    ]
  },
  {
    text: "Which statement resonates with you most deeply?",
    options: [
      { label: "Technology is a double-edged sword — it can protect or destroy civilization",  scores: { cyber: 2, nuclear: 1 } },
      { label: "Hunger and thirst are political choices, not natural disasters",               scores: { food: 2, water: 1 } },
      { label: "Fear is the most powerful weapon any government or extremist group possesses", scores: { terrorism: 2, authoritarianism: 1 } },
      { label: "No person should ever be stateless, homeless, or without legal protection",    scores: { refugees: 2, humanrights: 1 } },
    ]
  },
  {
    text: "Which kind of essay would you be most proud to write?",
    options: [
      { label: "One that traces a global crisis back through decades of political decisions",   scores: { authoritarianism: 1, nuclear: 1, terrorism: 1 } },
      { label: "One that gives voice to ordinary people caught in a catastrophe",              scores: { refugees: 1, gender: 1, humanrights: 1 } },
      { label: "One that uses scientific data to explain a turning point in history",          scores: { climate: 1, pandemics: 1, water: 1 } },
      { label: "One that exposes hidden systems of power and economic injustice",              scores: { inequality: 1, food: 1, cyber: 1 } },
    ]
  },
  {
    text: "If you were writing a research paper, which archive would excite you most?",
    options: [
      { label: "Declassified government files on covert operations and digital surveillance",  scores: { cyber: 2, terrorism: 1 } },
      { label: "WHO and CDC records tracing the spread of historic epidemics",                 scores: { pandemics: 3 } },
      { label: "UN reports on refugee flows, statelessness, and international asylum law",     scores: { refugees: 2, humanrights: 1 } },
      { label: "Economic data comparing wealth distribution across generations and nations",   scores: { inequality: 2, food: 1 } },
    ]
  },
  {
    text: "Which of these phrases best describes how you think about world problems?",
    options: [
      { label: "Follow the science — data and research reveal the real truth",                 scores: { climate: 2, pandemics: 1 } },
      { label: "Follow the money — power and greed explain almost everything",                 scores: { inequality: 2, cyber: 1 } },
      { label: "Follow the people — human stories reveal what statistics miss",                scores: { refugees: 1, gender: 1, humanrights: 1 } },
      { label: "Follow the weapons — violence and its threat shape every negotiation",         scores: { nuclear: 1, terrorism: 2 } },
    ]
  },
  {
    text: "Which class beyond history would make you the best writer on your topic?",
    options: [
      { label: "Environmental science or biology",                                             scores: { climate: 2, pandemics: 1, water: 1 } },
      { label: "Political science or government",                                               scores: { authoritarianism: 2, nuclear: 1, terrorism: 1 } },
      { label: "Economics or sociology",                                                        scores: { inequality: 2, food: 1, refugees: 1 } },
      { label: "Computer science or media studies",                                            scores: { cyber: 2, authoritarianism: 1 } },
    ]
  },
];


// ── TOPICS / RESULTS ────────────────────────────────────────────────────────

const TOPICS = {
  climate: {
    name: "Climate Change",
    desc: "You're drawn to the long arc of humanity's relationship with the natural world — and the growing consequences of ignoring it. Your eye for data and your sense of urgency make you ideally suited to trace how environmental decisions have reshaped civilizations, sparked conflicts, and continue to define the 21st century.",
    angles: [
      "How the Industrial Revolution's fossil fuel dependence created today's climate crisis",
      "Colonial land exploitation and deforestation: the environmental debt of empire",
      "The history of international climate agreements — from Kyoto to Paris — and why they've struggled",
      "Climate refugees: mapping the first wave of displacement driven by environmental collapse",
      "The relationship between climate change and global food and water insecurity",
    ]
  },
  refugees: {
    name: "The Refugee Crisis",
    desc: "You feel the weight of human displacement — the millions of people history has forced to flee violence, persecution, and environmental collapse. Your empathy and instinct for storytelling will help you humanize one of the most urgent and enduring crises in modern history.",
    angles: [
      "The Syrian refugee crisis in the context of 20th-century mass displacement",
      "The Partition of India in 1947: the largest forced migration in recorded history",
      "How the 1951 Refugee Convention shaped — and failed to keep pace with — modern crises",
      "Statelessness: the Rohingya people and the legal vacuum of having no nationality",
      "European border policy and the tension between national sovereignty and humanitarian obligation",
    ]
  },
  pandemics: {
    name: "Pandemics",
    desc: "You're fascinated by how invisible forces — viruses, bacteria, and public health failures — have toppled empires and rewritten history. Your scientific curiosity, combined with your historical instincts, makes you perfectly placed to explore how disease and political response have shaped civilizations.",
    angles: [
      "The 1918 Influenza Pandemic: how a disease helped end World War I and killed more than the war itself",
      "The Black Death and how the bubonic plague transformed Medieval European society",
      "HIV/AIDS: a political history of stigma, inaction, and global health inequality",
      "COVID-19 in historical perspective: what past pandemics teach us about response and recovery",
      "The role of the WHO in coordinating — and sometimes failing — global pandemic preparedness",
    ]
  },
  nuclear: {
    name: "Nuclear Proliferation",
    desc: "You're drawn to the high-stakes world of geopolitics, deterrence, and the existential risks that come with weapons capable of ending civilization. Your analytical mind will thrive unpacking the history of nuclear strategy, arms races, and the fragile agreements that have kept the peace — so far.",
    angles: [
      "The Manhattan Project and the moral reckoning of Hiroshima and Nagasaki",
      "The Cold War arms race: how the U.S. and USSR built enough weapons to destroy the world many times over",
      "The Cuban Missile Crisis: thirteen days that brought the world to the edge of nuclear war",
      "Nuclear non-proliferation treaties — what they achieved and where they have fallen short",
      "North Korea, Iran, and the challenge of containing new nuclear states in the 21st century",
    ]
  },
  terrorism: {
    name: "Terrorism",
    desc: "You're captivated by the intersection of ideology, violence, and political desperation. Your analytical instincts will help you trace how terrorist movements emerge, what grievances fuel them, and how the world's response has — for better and worse — shaped the course of modern history.",
    angles: [
      "The origins of Al-Qaeda and how Cold War-era U.S. foreign policy contributed to its rise",
      "September 11, 2001 and the global 'War on Terror': causes, consequences, and controversies",
      "State-sponsored terrorism: how governments have used non-state actors as geopolitical tools",
      "The IRA, ETA, and the history of ethnonationalist terrorism in Europe",
      "De-radicalization programs: what history tells us about how people leave extremist movements",
    ]
  },
  inequality: {
    name: "Global Economic Inequality",
    desc: "You see the world through a lens of fairness, systems, and economic power. Your curiosity about why wealth concentrates — and who pays the price — makes you a natural historian of the structures that have divided the world's rich and poor across centuries.",
    angles: [
      "How colonialism extracted wealth from the Global South and why its economic legacy persists today",
      "The World Bank, IMF, and structural adjustment: did international aid help or hurt developing nations?",
      "Child labor from Victorian England to modern supply chains: how poverty shapes who works",
      "The rise of the billionaire class: how 20th-century economic systems created unprecedented wealth concentration",
      "Tax havens, offshore finance, and the hidden architecture of global inequality",
    ]
  },
  authoritarianism: {
    name: "Authoritarianism",
    desc: "You're drawn to the machinery of power — how governments rise, consolidate control, crush dissent, and sometimes collapse. Your sharp analytical instincts will serve you well examining the regimes that defined the 20th century and the troubling echoes appearing in the 21st.",
    angles: [
      "The conditions that allowed fascism to rise in 1930s Europe — and what warning signs historians identify",
      "Propaganda, censorship, and media control as tools of authoritarian regimes from Stalin to today",
      "The Arab Spring: why popular democratic movements succeeded in some countries and failed in others",
      "China's 21st-century authoritarianism: surveillance, the social credit system, and repression in Xinjiang",
      "Democratic backsliding: how elected leaders have dismantled democratic norms from within",
    ]
  },
  water: {
    name: "Water Scarcity",
    desc: "You think in systems — and you understand that the most fundamental resources are also the most political. Your connection to the physical and the systemic makes you well-placed to explore one of the 21st century's most underreported crises: the world running out of fresh water.",
    angles: [
      "The history of water conflicts: disputes over the Nile, the Tigris-Euphrates, and the Indus River systems",
      "How colonial-era dam-building and irrigation projects transformed and depleted global water systems",
      "The drying of the Aral Sea: one of the worst environmental disasters of the 20th century",
      "The privatization of water: when corporations own a public resource and the communities left behind",
      "Climate change and the coming freshwater crisis: melting glaciers, depleted aquifers, and a shrinking supply",
    ]
  },
  gender: {
    name: "Gender Inequality",
    desc: "You care deeply about fairness and see clearly how gender has structured power, law, and opportunity across every society in history. Your passion for justice and your ability to center overlooked voices will produce a genuinely powerful and original essay.",
    angles: [
      "The global suffrage movement: a century-long struggle for women's right to vote",
      "Women in wartime: how World War II transformed women's labor, resistance, and social expectations",
      "Gender-based violence as a weapon of war: from Bosnia to the Democratic Republic of Congo",
      "The history of reproductive rights as a political battleground across the 20th century",
      "Female leadership in independence movements: the women behind decolonization's front lines",
    ]
  },
  humanrights: {
    name: "Human Rights Violations",
    desc: "You're driven by moral conviction and a deep sense of justice. The history of human rights — its victories and its catastrophic failures — calls to your instinct to bear witness, document wrongs, and insist on accountability. Your writing will give voice to those history has tried to silence.",
    angles: [
      "The drafting of the Universal Declaration of Human Rights in 1948 and the political battles behind it",
      "Genocide in the 20th century: Armenia, the Holocaust, Cambodia, Rwanda — and the failure to prevent them",
      "Torture, disappearances, and state terror under Latin American military dictatorships",
      "The International Criminal Court: how humanity attempted to put war crimes on trial",
      "Indigenous rights movements and the long struggle for recognition of prior sovereignty",
    ]
  },
  cyber: {
    name: "Cybersecurity",
    desc: "You think about power, information, and who controls both. The history of cybersecurity is really the history of the 21st century's new battleground — where states, corporations, and individuals fight over data, privacy, and infrastructure. Your analytical mind will find rich and largely untold territory here.",
    angles: [
      "Stuxnet and the birth of cyberwarfare: how the U.S. and Israel attacked Iran's nuclear program with code",
      "The history of internet surveillance: from ECHELON to the NSA revelations of Edward Snowden",
      "Russian cyberattacks on Ukraine and Estonia: the first major acts of state-sponsored cyber aggression",
      "Social media, disinformation, and the manipulation of democratic elections in the 2010s",
      "Data as a geopolitical weapon: how China's tech strategy challenges Western digital infrastructure",
    ]
  },
  food: {
    name: "Food Insecurity",
    desc: "You understand that hunger is never simply a matter of supply — it is always also a matter of politics, power, and whose lives are treated as expendable. Your empathy and systems-level thinking make you well-suited to trace the political history of who eats, who starves, and why.",
    angles: [
      "The Irish Famine (1845–1852): a natural disaster made catastrophic by colonial policy",
      "The Soviet Holodomor: how Stalin's agricultural policies engineered famine in Ukraine",
      "The Green Revolution: how 20th-century agricultural science fed billions — and the hidden costs it imposed",
      "Food as a weapon of war: sieges, sanctions, and the deliberate starvation of civilian populations",
      "The global food system today: how multinational corporations and climate change threaten future food security",
    ]
  },
};


// ── STATE ───────────────────────────────────────────────────────────────────

let currentQ = 0;
let answers  = new Array(QUESTIONS.length).fill(null);

// ── LiNKS to HTML ??? Okay ────────────────────────────────────────────────────────────────

const screens = {
  intro:  document.getElementById('screen-intro'),
  quiz:   document.getElementById('screen-quiz'),
  result: document.getElementById('screen-result'),
};

const elProgress = document.getElementById('progress-bar');
const elCounter  = document.getElementById('question-counter');
const elQuestion = document.getElementById('question-text');
const elOptions  = document.getElementById('options-grid');
const elBtnPrev  = document.getElementById('btn-prev');
const elBtnNext  = document.getElementById('btn-next');
const elTopic    = document.getElementById('result-topic');
const elDesc     = document.getElementById('result-desc');
const elAngles   = document.getElementById('result-angles');

// ── NAVIGATION  keeps going to the next page, stops you from going to far backwards──────────────────────────────────────────────────────────────

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
}

document.getElementById('btn-start').addEventListener('click', () => {
  currentQ = 0;
  answers  = new Array(QUESTIONS.length).fill(null);
  renderQuestion();
  showScreen('quiz');
});

document.getElementById('btn-restart').addEventListener('click', () => {
  showScreen('intro');
});

elBtnPrev.addEventListener('click', () => {
  if (currentQ > 0) { currentQ--; renderQuestion(); }
});

elBtnNext.addEventListener('click', () => {
  if (currentQ < QUESTIONS.length - 1) {
    currentQ++;
    renderQuestion();
  } else {
    showResult();
  }
});

// ── stops questions from piling up.  ─────────────────────────────────────────────────────────

function renderQuestion() {
  const q   = QUESTIONS[currentQ];
  const pct = (currentQ / QUESTIONS.length) * 100;

  elProgress.style.width = pct + '%';
  elCounter.textContent  = `Question ${currentQ + 1} of ${QUESTIONS.length}`;
  elQuestion.textContent = q.text;

  elOptions.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn       = document.createElement('button');
    btn.className   = 'option-btn' + (answers[currentQ] === i ? ' selected' : '');
    btn.textContent = opt.label;
    btn.addEventListener('click', () => selectOption(i));
    elOptions.appendChild(btn);
  });

  elBtnPrev.disabled = currentQ === 0;
  updateNextBtn();
}

function selectOption(index) {
  answers[currentQ] = index;
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.classList.toggle('selected', i === index);
  });
  updateNextBtn();
}

function updateNextBtn() {
  const hasAnswer       = answers[currentQ] !== null;
  elBtnNext.disabled    = !hasAnswer;
  elBtnNext.textContent = currentQ === QUESTIONS.length - 1
    ? 'See My Result ▸'
    : 'Next ▸';
}
// ── adds total for each group, not in total or that wouldn't makes sense. students get the results of whatever has the highest total for each group,, might be problem if a tie, but it should just randm default to one on most browsers PLEASE!!!!   ─────────────────────────────────────────────────────────

function showResult() {
  const totals = {};
  answers.forEach((answerIdx, qIdx) => {
    if (answerIdx === null) return;
    const scores = QUESTIONS[qIdx].options[answerIdx].scores;
    for (const [key, val] of Object.entries(scores)) {
      totals[key] = (totals[key] || 0) + val;
    }
  });
  const winner = Object.entries(totals).sort((a, b) => b[1] - a[1])[0][0];
  const topic  = TOPICS[winner];
  
  const now = new Date();
  const stamp = now.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    + ' at '
    + now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  document.getElementById('result-label').textContent = `On ${stamp}, the Compass Points To…`;

  document.getElementById('result-notice').textContent = 'Consult the advice and ideas below, take a screen shot or take notes. These ideas will help you as you complete your research in the History Hub.';

  elTopic.textContent = topic.name;
  elDesc.textContent  = topic.desc;
  elAngles.innerHTML  = '';
  topic.angles.forEach(angle => {
    const li       = document.createElement('li');
    li.textContent = angle;
    elAngles.appendChild(li);
  });
  elProgress.style.width = '100%';
  showScreen('result');

  const hubLink = document.getElementById('hub-link');
  hubLink.href = 'https://codepen.io/Chandra-Schwab/full/RNGzjwq'; // ← REPLACE '#' WITH YOUR HISTORY HUB URL
}