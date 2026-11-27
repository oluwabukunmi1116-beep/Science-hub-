const syllabus = {
  JSS1: {
    description: "Build your foundations in life, materials, energy and the world around you.",
    subjects: [
      {
        name: "Biology",
        label: "Life science",
        icon: "🌱",
        className: "biology",
        introduction: "Study living things, their basic needs and how they relate to their surroundings.",
        topics: ["Living and non-living things", "Classification of plants and animals", "Parts and functions of plants", "The human body and personal hygiene", "Habitats and simple food chains"]
      },
      {
        name: "Chemistry",
        label: "Matter and materials",
        icon: "⚗️",
        className: "chemistry",
        introduction: "Explore everyday materials and the changes they undergo.",
        topics: ["Matter and its properties", "Solids, liquids and gases", "Changes of state", "Pure and impure substances", "Separation of mixtures"]
      },
      {
        name: "Physics",
        label: "Energy and forces",
        icon: "⚡",
        className: "physics",
        introduction: "Meet the forces, energy and simple machines we see in everyday life.",
        topics: ["Measurement and common units", "Force and simple motion", "Work, energy and power", "Simple machines: levers, pulleys and inclined planes", "Light, shadows and sound"]
      }
    ]
  },
  JSS2: {
    description: "Extend your understanding of organisms, substances, forces and energy.",
    subjects: [
      {
        name: "Biology",
        label: "Life science",
        icon: "🌿",
        className: "biology",
        introduction: "Learn how organisms function, reproduce and interact in their environment.",
        topics: ["Cells as the basic units of life", "Nutrition in plants and animals", "Digestive system and healthy eating", "Reproduction and growth in plants", "Adaptation, ecosystems and conservation"]
      },
      {
        name: "Chemistry",
        label: "Matter and materials",
        icon: "⚗️",
        className: "chemistry",
        introduction: "Investigate the particles and reactions behind familiar substances.",
        topics: ["Elements, compounds and mixtures", "Atoms and simple molecules", "Physical and chemical changes", "Air and water", "Acids, bases and indicators"]
      },
      {
        name: "Physics",
        label: "Energy and forces",
        icon: "⚡",
        className: "physics",
        introduction: "Explore how heat, light, electricity and forces affect the world around you.",
        topics: ["Density and flotation", "Heat transfer and temperature", "Reflection of light and mirrors", "Magnets and magnetic materials", "Electric circuits and safety"]
      }
    ]
  }
};

const subjectGrid = document.querySelector("#subject-grid");
const classDescription = document.querySelector("#class-description");

function renderSyllabus(className) {
  const classSyllabus = syllabus[className];
  classDescription.textContent = classSyllabus.description;
  subjectGrid.replaceChildren();

  classSyllabus.subjects.forEach((subject) => {
    const article = document.createElement("article");
    article.className = `subject-card ${subject.className}`;

    const icon = document.createElement("div");
    icon.className = "subject-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = subject.icon;

    const label = document.createElement("p");
    label.className = "subject-label";
    label.textContent = subject.label;

    const heading = document.createElement("h3");
    heading.textContent = subject.name;

    const introduction = document.createElement("p");
    introduction.textContent = subject.introduction;

    const topicHeading = document.createElement("h4");
    topicHeading.className = "topics-heading";
    topicHeading.textContent = `${className} topics`;

    const topics = document.createElement("ul");
    subject.topics.forEach((topic) => {
      const item = document.createElement("li");
      item.textContent = topic;
      topics.append(item);
    });

    article.append(icon, label, heading, introduction, topicHeading, topics);
    subjectGrid.append(article);
  });
}

document.querySelectorAll(".class-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".class-tab").forEach((classTab) => {
      const isActive = classTab === tab;
      classTab.classList.toggle("is-active", isActive);
      classTab.setAttribute("aria-pressed", String(isActive));
    });
    renderSyllabus(tab.dataset.class);
  });
});

renderSyllabus("JSS1");

const questions = [
  {
    subject: "Biology",
    question: "Which part of a cell contains most of its genetic material?",
    options: ["The nucleus", "The cell membrane", "The cytoplasm", "The cell wall"],
    answer: 0
  },
  {
    question: "Which process do green plants use to make glucose from light energy?",
    options: ["Respiration", "Photosynthesis", "Digestion", "Fermentation"],
    answer: 1
  },
  {
    question: "Which blood cells help defend the body against pathogens?",
    options: ["Red blood cells", "White blood cells", "Platelets", "Nerve cells"],
    answer: 1
  },
  {
    question: "In a food chain, what is the main role of a producer?",
    options: ["To hunt other organisms", "To break down rocks", "To make its own food, usually using sunlight", "To recycle plastic"],
    answer: 2
  },
  {
    question: "Which part of a plant usually absorbs water from the soil?",
    options: ["Flower", "Root", "Fruit", "Leaf"],
    answer: 1
  },
  {
    question: "Which structure forms a boundary around an animal cell?",
    options: ["Cell membrane", "Root hair", "Petal", "Seed coat"],
    answer: 0
  },
  {
    question: "An organism's natural home is called its:",
    options: ["Population", "Habitat", "Skeleton", "Climate"],
    answer: 1
  },
  {
    question: "Which sense organ is mainly used for hearing?",
    options: ["Eye", "Skin", "Ear", "Tongue"],
    answer: 2
  },
  {
    question: "Which of these is a characteristic of living things?",
    options: ["They all have wheels", "They can grow", "They are all made of metal", "They never need energy"],
    answer: 1
  },
  {
    question: "What does a seed need, among other suitable conditions, to begin germinating?",
    options: ["Water", "Cooking oil", "Paint", "Salt crystals"],
    answer: 0
  },
  {
    subject: "Chemistry",
    question: "What is the smallest particle of an element that still has the properties of that element?",
    options: ["A molecule", "An atom", "A cell", "A mixture"],
    answer: 1
  },
  {
    question: "A substance with a pH of 3 is best described as:",
    options: ["Acidic", "Neutral", "Alkaline", "A pure metal"],
    answer: 0
  },
  {
    question: "What is the chemical symbol for oxygen?",
    options: ["Ox", "O", "Og", "Oy"],
    answer: 1
  },
  {
    question: "In which state of matter do particles usually move freely past one another while staying close together?",
    options: ["Solid", "Liquid", "Gas only", "Vacuum"],
    answer: 1
  },
  {
    question: "When ice melts into liquid water, this is a:",
    options: ["Physical change", "Chemical reaction", "Combustion", "Rusting process"],
    answer: 0
  },
  {
    question: "Water (H₂O) is an example of a:",
    options: ["Compound", "Element", "Metal", "Single atom"],
    answer: 0
  },
  {
    question: "Which method can separate insoluble sand from water?",
    options: ["Filtration", "Magnetising", "Freezing the sand", "Using a thermometer"],
    answer: 0
  },
  {
    question: "Air is best described as:",
    options: ["A mixture of gases", "A single element", "A liquid metal", "Pure oxygen only"],
    answer: 0
  },
  {
    question: "Which change is a chemical change?",
    options: ["Cutting paper", "Melting ice", "Rusting iron", "Dissolving sugar"],
    answer: 2
  },
  {
    question: "A solution with a pH greater than 7 is usually:",
    options: ["Alkaline", "Acidic", "Frozen", "A metal"],
    answer: 0
  },
  {
    subject: "Physics",
    question: "What is the SI unit of force?",
    options: ["Joule", "Watt", "Newton", "Volt"],
    answer: 2
  },
  {
    question: "Which kind of energy is stored in a stretched elastic band?",
    options: ["Thermal energy", "Chemical energy", "Elastic potential energy", "Sound energy"],
    answer: 2
  },
  {
    question: "What is the SI unit of length?",
    options: ["Kilogram", "Metre", "Second", "Litre"],
    answer: 1
  },
  {
    question: "A pulley is an example of a:",
    options: ["Simple machine", "Chemical substance", "Living organism", "Sound wave"],
    answer: 0
  },
  {
    question: "How does light usually travel through a uniform transparent material?",
    options: ["In straight lines", "In circles", "Only downhill", "It does not travel"],
    answer: 0
  },
  {
    question: "A clear shadow is most likely formed when light is blocked by a:",
    options: ["Transparent object", "Opaque object", "Beam of light", "Sound wave"],
    answer: 1
  },
  {
    question: "Which material is a good conductor of heat?",
    options: ["Copper", "Wool", "Plastic foam", "Dry wood"],
    answer: 0
  },
  {
    question: "What must usually happen for a simple electric circuit to work?",
    options: ["The circuit must be complete", "The battery must be removed", "The wire must be cut", "The switch must stay open"],
    answer: 0
  },
  {
    question: "Which force pulls objects toward Earth?",
    options: ["Friction", "Gravity", "Magnetism only", "Air resistance"],
    answer: 1
  },
  {
    question: "Which object is most likely to be attracted to a magnet?",
    options: ["Iron nail", "Rubber band", "Paper cup", "Wooden ruler"],
    answer: 0
  }
];

questions.forEach((item, index) => {
  item.subject = ["Biology", "Chemistry", "Physics"][Math.floor(index / 10)];
});

const questionCount = document.querySelector("#question-count");
const scoreLabel = document.querySelector("#score");
const progressTrack = document.querySelector(".progress-track");
const progressFill = document.querySelector("#progress-fill");
const subjectLabel = document.querySelector("#question-subject");
const questionText = document.querySelector("#question-text");
const answerForm = document.querySelector("#answer-form");
const optionsContainer = document.querySelector("#answer-options");
const feedback = document.querySelector("#feedback");
const submitButton = document.querySelector("#submit-answer");
const nextButton = document.querySelector("#next-question");
const quizComplete = document.querySelector("#quiz-complete");
const finalScore = document.querySelector("#final-score");
const answerKeyContent = document.querySelector("#answer-key-content");

let currentQuestion = 0;
let score = 0;
let answered = false;

function renderQuestion() {
  const item = questions[currentQuestion];
  questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  scoreLabel.textContent = `Questions answered: ${currentQuestion}`;
  subjectLabel.textContent = item.subject;
  questionText.textContent = item.question;
  feedback.textContent = "";
  feedback.className = "feedback";
  submitButton.hidden = false;
  nextButton.hidden = true;
  answered = false;
  optionsContainer.replaceChildren(optionsContainer.querySelector("legend"));

  item.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "answer-option";
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "answer";
    input.value = String(index);
    input.required = true;
    const text = document.createElement("span");
    text.textContent = option;
    label.append(input, text);
    optionsContainer.append(label);
  });
}

answerForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (answered) return;

  const selected = answerForm.querySelector('input[name="answer"]:checked');
  if (!selected) {
    feedback.textContent = "Choose an answer before checking.";
    feedback.className = "feedback feedback-prompt";
    return;
  }

  answered = true;
  const item = questions[currentQuestion];
  const isCorrect = Number(selected.value) === item.answer;
  if (isCorrect) score += 1;
  optionsContainer.querySelectorAll('input[name="answer"]').forEach((input) => {
    input.disabled = true;
  });

  scoreLabel.textContent = `Questions answered: ${currentQuestion + 1}`;
  feedback.textContent = "Answer saved. The answer key will appear after all 30 questions.";
  feedback.className = "feedback";
  submitButton.hidden = true;
  nextButton.textContent = currentQuestion === questions.length - 1 ? "See my results" : "Next question";
  nextButton.hidden = false;
});

nextButton.addEventListener("click", () => {
  currentQuestion += 1;
  if (currentQuestion >= questions.length) {
    answerForm.hidden = true;
    questionCount.textContent = "All 30 questions answered";
    subjectLabel.hidden = true;
    questionText.hidden = true;
    quizComplete.hidden = false;
    finalScore.textContent = `You scored ${score} out of ${questions.length}. ${score === questions.length ? "Excellent work!" : "Review the answer key and try again!"}`;
    renderAnswerKey();
    progressFill.style.width = "100%";
    progressTrack.setAttribute("aria-valuenow", String(questions.length));
    return;
  }
  updateProgress();
  renderQuestion();
});

function renderAnswerKey() {
  answerKeyContent.replaceChildren();
  const subjects = [...new Set(questions.map((item) => item.subject))];

  subjects.forEach((subject) => {
    const heading = document.createElement("h5");
    heading.textContent = `${subject} — 10 answers`;
    const list = document.createElement("ol");

    questions.forEach((item, index) => {
      if (item.subject !== subject) return;
      const entry = document.createElement("li");
      entry.textContent = `${item.question} Answer: ${item.options[item.answer]}.`;
      list.append(entry);
    });

    answerKeyContent.append(heading, list);
  });
}

document.querySelector("#restart-quiz").addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  answerForm.hidden = false;
  subjectLabel.hidden = false;
  questionText.hidden = false;
  quizComplete.hidden = true;
  updateProgress();
  renderQuestion();
});

function updateProgress() {
  const completed = currentQuestion;
  progressFill.style.width = `${(completed / questions.length) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", String(completed));
}

renderQuestion();