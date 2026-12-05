const learningContent = {
    walking: {
        title: "Walking surface",

        description:
            "Different paving materials and surface patterns " +
            "can influence pedestrian mobility. Uneven surfaces " +
            "may create difficulties for people using wheelchairs, " +
            "walking aids or strollers.",

        question:
            "How might these paving surfaces affect someone " +
            "using a wheelchair or walking aid?"
    },

    level: {
        title: "Level changes",

        description:
            "Raised edges and changes in ground level may affect " +
            "movement through public spaces. Clearly identifiable " +
            "level changes and suitable pedestrian routes can " +
            "support safer and more independent movement.",

        question:
            "How might changes in ground level affect movement, " +
            "and what would you need to check on site?"
    },

    obstacles: {
        title: "Obstacles and clear routes",

        description:
            "Street furniture, lampposts and other fixed objects " +
            "can influence pedestrian movement. Providing clear " +
            "and unobstructed walking routes is particularly " +
            "important for people with mobility or visual impairments.",

        question:
            "How should street furniture be positioned to " +
            "maintain clear pedestrian routes?"
    }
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

  if (!content) return;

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
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      document.querySelector(".information-card").scrollIntoView({
        behavior: reducedMotion ? "instant" : "smooth",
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
