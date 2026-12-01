import { athlete, sign } from "./athlete.js";

const get = (id) => document.getElementById(id);
const chapters = [
  {
    location: "Unknown orbit",
    title: "That is definitely a second moon.",
    paragraphs: [
      "Your alarm goes off. You reach for your phone and scoop up a handful of purple sand. Overhead, one moon is setting. Another is still climbing.",
      "Something buzzes under your pillow. A silver ticket reads EARTHBOUND PASSENGER. On the back is a map to an arena.",
    ],
    next: "Follow the map",
  },
  {
    location: "Arena box office",
    title: "One seat back to Earth.",
    paragraphs: [
      "The clerk slides a pair of posing trunks across the counter. “The portal opens in thirty days. Only the bodybuilding champion gets through.”",
      "A notice on the wall says the judges score each athlete’s most developed muscle group. Your name is already stitched into the waistband.",
    ],
    next: "Enter the gym",
  },
];
const groups = [
  { name: "Arms", exercise: "Biceps curl", form: "Your elbows stay close when you curl", question: "Do my arms look that big when I flex?" },
  { name: "Chest", exercise: "Chest press", form: "Your presses travel in a steadier line", question: "Does my chest fill the frame the way theirs does?" },
  { name: "Legs", exercise: "Squat", form: "Your knees track more evenly as you squat", question: "Do my shoulders look wide enough beside theirs?" },
];
const rivals = [
  { name: "Quadfather", counts: [4, 7, 19], kit: "#b8acff", skin: "#a96f56" },
  { name: "Lady Lat", counts: [6, 15, 9], kit: "#ff9c88", skin: "#f0b795" },
];
const mirrorDays = [1, 15];
const trainingTotal = 30;

function newRun() {
  return {
    page: 0,
    sessions: 0,
    counts: [0, 0, 0],
    pick: -1,
    last: -1,
    phase: "story",
    lens: "form",
    viewedComparison: false,
    mirrorObservation: "",
    message: "Your first session starts here.",
  };
}

let run = newRun();
const trainingButtons = groups.map(({ name, exercise }, index) => {
  const button = document.createElement("button");
  button.type = "button";
  const label = document.createElement("span");
  label.textContent = name;
  const detail = document.createElement("small");
  detail.textContent = exercise;
  button.append(label, detail);
  button.addEventListener("click", () => {
    run.pick = index;
    run.message = `${name} selected.`;
    updateWorkoutControls();
  });
  get("workouts").append(button);
  return button;
});

function setHeading(label, title) {
  get("chapter-label").textContent = label;
  get("chapter-title").textContent = title;
}

function focusHeading(id = "chapter-title") {
  get(id).focus({ preventScroll: true });
  window.scrollTo(0, 0);
}

function renderStory() {
  const { location, title, paragraphs, next } = chapters[run.page];
  setHeading(location, title);
  get("passage").replaceChildren(...paragraphs.map((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    return paragraph;
  }));
  get("prologue").classList.toggle("arena", run.page === 1);
  get("next-page").textContent = next;
}

function blockSize() {
  const nextStop = [...mirrorDays, trainingTotal].find((day) => day > run.sessions);
  return Math.min(5, nextStop - run.sessions);
}

function updateWorkoutControls() {
  trainingButtons.forEach((button, index) => {
    button.setAttribute("aria-pressed", String(index === run.pick));
  });
  get("recover").disabled = run.pick < 0;
  get("recover").textContent = run.sessions === trainingTotal - 1 ? "Recover & enter the finals" : "Sleep & recover";

  const days = blockSize();
  get("repeat").hidden = days < 2;
  get("repeat").disabled = run.pick < 0;
  get("repeat").textContent = `Repeat this workout for ${days} days`;
  get("workout-status").textContent = run.message;
}

function renderTraining() {
  const day = run.sessions + 1;
  setHeading(`Training day ${String(day).padStart(2, "0")}`, "Back in the gym");
  get("scene-label").textContent = "Training room";
  get("mirror-scene").dataset.lens = "training";
  get("rival-card").hidden = true;
  get("mirror-caption").textContent = run.sessions
    ? `Training log · ${groups.map(({ name }, index) => `${name} ${run.counts[index]}`).join(" / ")}`
    : "Your reflection on day one";
  updateWorkoutControls();
}

function renderMirror() {
  const middle = run.sessions === 15;
  setHeading(`After day ${String(run.sessions).padStart(2, "0")}`, "The training mirror");
  get("mirror-title").textContent = middle ? "A new poster went up." : "Check the last rep.";
  get("mirror-intro").textContent = middle
    ? "The contest poster is right beside your reflection. Try looking at both."
    : "You glance at the mirror during your last set.";
  get("lenses").hidden = !middle;
  updateLens();
}

function updateLens() {
  const middle = run.sessions === 15;
  const comparison = run.lens === "comparison";
  const activity = groups[run.last];
  get("mirror-scene").dataset.lens = run.lens;
  get("scene-label").textContent = comparison ? "Comparison view" : "Form check";
  get("rival-card").hidden = !comparison;
  get("form-lens").setAttribute("aria-pressed", String(!comparison));
  get("comparison-lens").setAttribute("aria-pressed", String(comparison));
  get("mirror-caption").textContent = comparison ? "Warm frame · contest pose" : "Guide lines · alignment during the last rep";
  get("mirror-reading").textContent = comparison
    ? `“${activity.question}”`
    : middle
      ? `${activity.form}. You finished ${run.counts[run.last]} ${activity.name.toLowerCase()} workouts by day 15.`
      : `${activity.form} on the last rep.`;
  get("leave-mirror").disabled = middle && !run.viewedComparison;
  get("leave-mirror").textContent = get("leave-mirror").disabled ? "View the poster to continue" : `Continue to day ${run.sessions + 1}`;
}

function renderGym() {
  const atMirror = run.phase === "mirror";
  get("workout-panel").hidden = atMirror;
  get("mirror-panel").hidden = !atMirror;
  get("athlete-body").innerHTML = athlete(run.counts, "#c7b7f9", "#df9669", atMirror ? -1 : run.last);
  if (atMirror) {
    renderMirror();
  } else {
    renderTraining();
  }
}

function train(days) {
  if (run.phase !== "training" || run.pick < 0) return;
  run.last = run.pick;
  run.pick = -1;
  run.counts[run.last] += days;
  run.sessions += days;
  const group = groups[run.last].name;
  run.message = days === 1
    ? `One ${group.toLowerCase()} session logged. You recovered overnight.`
    : `${days} ${group.toLowerCase()} sessions and nights of recovery logged.`;

  if (mirrorDays.includes(run.sessions)) {
    run.phase = "mirror";
    if (run.sessions === 15) run.mirrorObservation = `${groups[run.last].form}.`;
    run.lens = "form";
    renderGame(true);
  } else if (run.sessions === trainingTotal) {
    run.phase = "final";
    renderGame(true);
  } else {
    renderGame();
    trainingButtons[run.last].focus({ preventScroll: true });
  }
}

function renderFinal() {
  setHeading("Competition night", "Under the stage lights");
  const player = {
    name: "YOU",
    counts: run.counts,
    kit: "#e4f784",
    skin: "#df9669",
  };
  const lineup = [rivals[0], player, rivals[1]].map((entry) => ({
    ...entry,
    score: 49 + 2 * Math.max(...entry.counts),
  }));
  const [, you] = lineup;
  const place = 1 + lineup.filter((entry) => entry !== you && entry.score >= you.score).length;
  const spotlights = '<path d="M-120 0L-169 160H-52L-96 0ZM-10 0L-59 160H59L10 0ZM96 0L52 160H169L120 0Z" fill="#f6d9a2" opacity=".14"/>';
  get("stage-picture").innerHTML = spotlights + lineup.map((entry, index) => {
    const x = (index - 1) * 108;
    return `<g transform="translate(${x} 7) scale(.73)"><g class="arrival">${athlete(entry.counts, entry.kit, entry.skin)}</g></g>`
      + sign(x, 161, entry.name, 10) + sign(x, 176, `${entry.score} PTS`, 9);
  }).join("");
  get("stage-picture").setAttribute("aria-label", lineup.map(({ name, score }) => `${name}, ${score} points`).join(". "));
  get("result-title").textContent = `${["First", "Second", "Third"][place - 1]} place · ${you.score} points`;
  get("result-story").textContent = place === 1
    ? "The portal opens onto your own bedroom. You step through, still wearing the posing trunks."
    : "The champion steps through. The portal folds shut. The clerk hands you a ticket for next season.";
  get("result-rule").textContent = "The judges award two points per session in your most-trained muscle group, plus 49 base points. Ties go to returning competitors.";
  get("totals").innerHTML = groups.map(({ name }, index) => {
    const count = run.counts[index];
    return `<li><span>${name}</span><meter aria-label="${name} sessions" min="0" max="30" value="${count}"></meter><span>${count}</span></li>`;
  }).join("");
  get("result-form").textContent = `Day 15 form note · ${run.mirrorObservation}`;
}

function renderGame(moveFocus = false) {
  const { phase, sessions } = run;
  get("progress-block").hidden = phase === "story";
  get("progress").value = sessions;
  get("progress-label").textContent = `${sessions} of 30 sessions complete`;
  get("prologue").hidden = phase !== "story";
  get("training").hidden = phase !== "training" && phase !== "mirror";
  get("final").hidden = phase !== "final";

  if (phase === "story") {
    renderStory();
  } else if (phase === "final") {
    renderFinal();
  } else {
    renderGym();
  }
  if (moveFocus) focusHeading();
}

function navigate() {
  const route = location.hash;
  if (route === "#main") return;
  const play = route === "#play";
  get("home").hidden = play;
  get("experience").hidden = !play;
  if (play) {
    renderGame(true);
  } else if (route === "#project") {
    get("project-title").focus({ preventScroll: true });
    get("project").scrollIntoView({ block: "start" });
  } else if (route === "#home") {
    focusHeading("title");
  }
}

get("rival-body").innerHTML = athlete(rivals[0].counts, rivals[0].kit, rivals[0].skin);
get("next-page").addEventListener("click", () => {
  run.page++;
  if (run.page === chapters.length) run.phase = "training";
  renderGame(true);
});
get("recover").addEventListener("click", () => train(1));
get("repeat").addEventListener("click", () => train(blockSize()));
get("form-lens").addEventListener("click", () => {
  run.lens = "form";
  updateLens();
});
get("comparison-lens").addEventListener("click", () => {
  run.lens = "comparison";
  run.viewedComparison = true;
  updateLens();
});
get("leave-mirror").addEventListener("click", () => {
  run.phase = "training";
  renderGame(true);
});

const replies = {
  mirror: "What changed when the poster moved into view?",
  log: "Which entry would still matter to you if the judges never saw it?",
  stage: "How did the judges’ scoring rule shape what you chose to train?",
  unsure: "Think back to the mirror and the stage. When did you look at your character differently?",
};
const reflectionButtons = [...document.querySelectorAll("[data-reflection]")];
for (const button of reflectionButtons) {
  button.addEventListener("click", () => {
    for (const option of reflectionButtons) {
      option.setAttribute("aria-pressed", String(option === button));
    }
    get("reflection-reply").textContent = replies[button.dataset.reflection];
  });
}
get("restart").addEventListener("click", () => {
  run = newRun();
  for (const button of reflectionButtons) button.setAttribute("aria-pressed", "false");
  get("reflection-reply").textContent = "";
  renderGame(true);
});
window.addEventListener("hashchange", navigate);
navigate();
