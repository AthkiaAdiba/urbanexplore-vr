const learningContent = {
  walking: {
    title: "Walking Surface",

    description:
      "Different paving materials can affect mobility. " +
      "Cobblestones may create difficulties for some users, " +
      "while smoother and continuous surfaces may support " +
      "more comfortable movement.",

    question:
      "Which route might be easier with a wheelchair " +
      "or stroller, and why?",
  },

  level: {
    title: "Level changes",

    description:
      "Steps and changes in ground level can restrict " +
      "independent access. Step-free alternatives may " +
      "improve accessibility for people with different " +
      "mobility needs.",

    question:
      "Who might find these steps difficult, and what " +
      "additional information would you need to check?",
  },

  crossing: {
    title: "Street Crossing",

    description:
      "Accessible pedestrian crossings should consider " +
      "people with different sensory and mobility needs. " +
      "Tactile paving, clear markings and suitable " +
      "crossing signals can support safer movement.",

    question:
      "What would help someone with low vision " + "cross this street safely?",
  },
};

const hotspots = document.querySelectorAll(".hotspot");
const buttons = document.querySelectorAll(".activity-button");

const infoTitle = document.querySelector("#info-title");
const infoDescription = document.querySelector("#info-description");
const infoQuestion = document.querySelector("#info-question");

const progressBar = document.querySelector("#progress-bar");
const progressText = document.querySelector("#progress-text");

const completionMessage = document.querySelector("#completion-message");

const resetButton = document.querySelector("#reset-button");

// Store explored activities without duplicates.
const visited = new Set();

function selectActivity(topic) {
  const content = learningContent[topic];

  // Update educational information.
  infoTitle.textContent = content.title;
  infoDescription.textContent = content.description;
  infoQuestion.textContent = content.question;

  // Record progress.
  visited.add(topic);

  // Update hotspot colours.
  hotspots.forEach((hotspot) => {
    const isVisited = visited.has(hotspot.dataset.topic);

    hotspot.setAttribute("color", isVisited ? "#22C55E" : "#FF9800");
  });

  // Update activity buttons.
  buttons.forEach((button, index) => {
    const isVisited = visited.has(button.dataset.topic);
    const isActive = button.dataset.topic === topic;

    button.classList.toggle("active", isActive);
    button.classList.toggle("visited", isVisited);

    button.setAttribute("aria-pressed", isActive);

    button.querySelector(".number").textContent = isVisited ? "✓" : index + 1;
  });

  updateProgress();
}

// Update learning progress.
function updateProgress() {
  progressBar.value = visited.size;
  progressText.textContent = `${visited.size} / 3`;

  completionMessage.hidden = visited.size !== 3;
}

// Interaction through the A-Frame scene.
hotspots.forEach((hotspot) => {
  hotspot.addEventListener("click", () => {
    selectActivity(hotspot.dataset.topic);

    if (window.innerWidth <= 900) {
      document.querySelector(".information-card").scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  });
});

// Alternative interaction through HTML buttons.
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    selectActivity(button.dataset.topic);
  });
});

// Reset all learning activities.
resetButton.addEventListener("click", () => {
  visited.clear();

  hotspots.forEach((hotspot) => {
    hotspot.setAttribute("color", "#FF9800");
  });

  buttons.forEach((button, index) => {
    button.classList.remove("active", "visited");

    button.setAttribute("aria-pressed", "false");

    button.querySelector(".number").textContent = index + 1;
  });

  infoTitle.textContent = "Start your investigation";

  infoDescription.textContent =
    "Select a hotspot or an activity button " + "to explore accessibility.";

  infoQuestion.textContent = "What makes a public space accessible?";

  updateProgress();
});
