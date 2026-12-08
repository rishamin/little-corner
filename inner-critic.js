
document.addEventListener("DOMContentLoaded", () => {
  // ----------------------------------------
  // LITTLE MODE
  // ----------------------------------------

  const littleModeToggle = document.getElementById("little-mode-toggle");
  const LITTLE_MODE_KEY = "littleOnesHaven_littleMode";

  function setLittleMode(enabled) {
    document.body.classList.toggle("little-mode", enabled);

    if (littleModeToggle) {
      littleModeToggle.setAttribute("aria-pressed", String(enabled));

      const toggleLabel = littleModeToggle.querySelector(".toggle-label");

      if (toggleLabel) {
        toggleLabel.textContent = enabled ? "Turn off" : "Turn on";
      }
    }

    try {
      localStorage.setItem(LITTLE_MODE_KEY, enabled ? "on" : "off");
    } catch (error) {}
  }

  // Вспоминаем выбор с прошлого раза
  try {
    if (localStorage.getItem(LITTLE_MODE_KEY) === "on") setLittleMode(true);
  } catch (error) {}

  if (littleModeToggle) {
    littleModeToggle.addEventListener("click", () => {
      setLittleMode(!document.body.classList.contains("little-mode"));
      refreshGardenDialogue();
    });
  }


  // ----------------------------------------
  // PAUSE & NOTICE: CONTENT
  // ----------------------------------------

  const patternResponses = {
    1: {
      title: "Perfectionism",
      description: "The belief that you must perform perfectly to be safe, accepted, or worthy of support.",
      normal: "Aiming high is not the same as being flawless. Mistakes are a normal part of learning, and they say very little about your worth. Sometimes “good enough” is exactly the right place to stop.",
      little: "You don't have to be perfect to be safe or loved. Everyone makes mistakes. You are still worthy of care.",
      littleDescription: "Feeling like everything has to be perfect.",
      kinder: "I don't have to be perfect to deserve love or support. I can make mistakes. A mistake doesn't make me bad. I can learn and still be kind to myself."
    },
    2: {
      title: "All-or-None Thinking",
      description: "Seeing situations in extremes, as complete success or complete failure, with little room for nuance.",
      normal: "Most situations sit somewhere in the middle. When you notice words like “always”, “never”, or “completely”, try asking what is partly true, partly working, or still possible.",
      little: "Things don't have to be all good or all bad. Something can be partly okay. You can make a small step.",
      littleDescription: "Thinking that one mistake means everything went wrong.",
      kinder: "One hard moment doesn't mean everything is bad. Things can be mixed. Something can go wrong without everything going wrong."
    },
    3: {
      title: "Self-Hate & Shame",
      description: "Treating yourself as fundamentally bad, unacceptable, or undeserving of care because of your feelings or flaws.",
      normal: "Shame says that you are the problem. It can help to look at the one specific thing that happened, and to speak to yourself the way you would speak to a friend going through the same.",
      little: "You are not bad or broken. Having feelings and making mistakes doesn't make you unworthy.",
      littleDescription: "Feeling like there is something wrong with you.",
      kinder: "I am not a bad person for having big feelings. I can be upset, angry, or scared. I still deserve care. I don't have to be mean to myself."
    },
    4: {
      title: "Overthinking & Worry",
      description: "Repeatedly reviewing details, second-guessing decisions, anticipating problems, and trying to control uncertain outcomes.",
      normal: "Going over something again and again can feel protective, but it rarely brings the certainty you are looking for. You can decide how much thinking is enough, write down what you can do today, and let the rest wait.",
      little: "You don't have to solve everything right now. You can take a break from thinking and come back to today.",
      littleDescription: "Thinking about the same thing again and again, trying to make sure nothing goes wrong.",
      kinder: "I don't have to figure everything out right now. I can't control everything. I can do what I can and let the rest wait."
    },
    5: {
      title: "Unfair Comparisons",
      description: "Comparing yourself unfavorably with other people or with your own moments of highest performance.",
      normal: "You know all of your own struggles, but you only see the polished parts of other people's lives. Different starting points lead to different paths. Your progress is best measured against where you were before.",
      little: "You don't have to be like someone else. Your life and your needs are different. Your own progress counts.",
      littleDescription: "Feeling like everyone else is doing better than you.",
      kinder: "I don't know everything about other people's lives. I don't have to be at my best every day. I can have a hard day and still be doing okay."
    },
    6: {
      title: "Guilt",
      description: "Treating the feeling of guilt as proof that you have done something wrong or deserve punishment.",
      normal: "Guilt is a signal to check whether something needs repairing. If it does, you can acknowledge it, make amends, and let it go. If it doesn't, the feeling can be there without being in charge.",
      little: "Feeling guilty doesn't always mean you did something bad. You are allowed to have needs and say no.",
      littleDescription: "Feeling guilty and thinking you must have done something bad.",
      kinder: "Feeling guilty doesn't always mean I did something wrong. If I made a mistake, I can try to make it right. I don't have to punish myself forever."
    },
    7: {
      title: "Shoulding",
      description: "Using rigid internal rules and demands about what you should do, feel, or achieve.",
      normal: "A “should” often hides a rule you never actually chose. Try asking what you want, need, or value here, and swap “I should” for “I'd like to” or “it would help if” when it fits.",
      little: "You don't have to do everything perfectly. You can choose what matters and take one step at a time.",
      littleDescription: "Feeling like you must do everything you tell yourself to do.",
      kinder: "Maybe I don't have to say “I should”. I can ask what I want or need. Some things can wait."
    },
    8: {
      title: "Over-productivity",
      description: "Measuring your worth through constant activity, productivity, and achievement.",
      normal: "Your value does not depend on how much you get done. Rest is part of how people keep going, not a prize for finishing everything. Some hours are allowed to simply be yours.",
      little: "You are not a machine. You can rest even when your tasks aren't finished.",
      littleDescription: "Feeling like you always have to be doing something useful.",
      kinder: "I am a person, not a machine. I can rest and play. I don't have to earn every break."
    },
    9: {
      title: "Harsh Judgments",
      description: "Using insults, labels, and harsh judgments toward yourself or others.",
      normal: "Labels like “stupid” or “worthless” don't tell you anything useful. Try describing what happened in plain words, then ask what you might do differently next time, without insulting anyone, including yourself.",
      little: "You don't need to call yourself names. One mistake doesn't describe who you are.",
      littleDescription: "Calling yourself names or treating yourself harshly.",
      kinder: "I don't have to talk to myself like a bully. I can be upset about something without being cruel to myself or anyone else."
    },
    10: {
      title: "Catastrophizing",
      description: "Imagining the worst possible outcome, exaggerating danger, or interpreting ordinary discomfort as a sign of disaster.",
      normal: "Fear can make the worst case feel certain. Try separating what you know from what you are imagining, and ask what is most likely, and what you could do if something harder did happen.",
      little: "A scary possibility is not the same as something that is happening. Try to look at what you know right now.",
      littleDescription: "Imagining that something terrible is about to happen.",
      kinder: "I feel scared, but that doesn't mean something bad is happening. A scary thought is not a prediction. I can look at what is really here."
    },
    11: {
      title: "Negative Focus",
      description: "Focusing repeatedly on what is wrong while overlooking positive qualities, accomplishments, and experiences.",
      normal: "When you are stressed, your attention can stick to what is wrong. Slowly widen it: what is neutral, ordinary, or even pleasant right now? Noticing those things doesn't deny the difficult ones.",
      little: "Your mind may notice only the bad things right now. That doesn't mean the good or ordinary things have disappeared.",
      littleDescription: "Seeing only the bad things and forgetting everything else.",
      kinder: "Not everything is bad. I can notice one thing I like, one thing I did, or one small thing that feels nice. The good things count too."
    },
    12: {
      title: "Time Urgency",
      description: "Feeling that everything must be done immediately, even when there is no actual emergency.",
      normal: "A sense of hurry can show up even when nothing is truly urgent. Check whether there is a real deadline. If there isn't, you can choose a slower pace and let your body catch up.",
      little: "You don't have to hurry all the time. You are allowed to do things slowly.",
      littleDescription: "Feeling like you have to hurry all the time.",
      kinder: "I don't have to rush. I can slow down. Not everything needs to happen right now."
    },
    13: {
      title: "Performance Anxiety",
      description: "Becoming so afraid of failure, judgment, or criticism that it becomes difficult to begin or complete tasks.",
      normal: "Fear of getting it wrong can make starting feel impossible. Make the first step small and imperfect on purpose. You can improve something once it exists.",
      little: "You don't have to know how to do everything before you start. It's okay to learn while doing.",
      littleDescription: "Feeling too scared to start because you might get something wrong.",
      kinder: "I don't have to do it perfectly. I can start small. Being scared doesn't mean I can't try. I don't have to listen to every fear."
    },
    14: {
      title: "Fear of Being Attacked",
      description: "Expecting other people to behave like past bullies or critics, even when there is no clear evidence of a current threat.",
      normal: "If people have hurt or criticized you before, your mind may expect it again. You can notice what is actually happening now, look for signs of safety as well as warning signs, and take your time deciding whom to trust.",
      little: "You don't have to guess what everyone might say or do. You can look at what is happening now and choose what to do next.",
      littleDescription: "Expecting people to hurt you because someone hurt you before.",
      kinder: "Not everyone is like the people who hurt me. I can take my time getting to know someone. I can notice when I feel safe, too."
    }
  };

  // ========================================
// THOUGHT GARDEN — INTERACTIONS
// ========================================

const gardenGroups = {
  1: {
    title: "Perfectionism Attacks",
    description: "When the inner critic demands too much, turns mistakes into failures, and makes self-worth depend on performance.",
    little: "When your inner critic says you must be perfect and that mistakes are not allowed."
  },

  2: {
    title: "Self-Criticism Attacks",
    description: "When the inner critic uses guilt, rigid expectations, overwork, and harsh judgments to keep you under pressure.",
    little: "When your inner critic uses guilt, rules, and harsh words to make you feel bad about yourself."
  },

  3: {
    title: "Endangerment Attacks",
    description: "When the inner critic makes the world feel more dangerous, creates urgency, and keeps anticipating threats.",
    little: "When your inner critic makes everything feel dangerous and tells you to always be on guard."
  }
};

const gardenDialogue = document.getElementById("garden-dialogue");
const dialogueNumber = document.getElementById("dialogue-number");
const dialogueTitle = document.getElementById("dialogue-title");
const dialogueText = document.getElementById("dialogue-text");
const dialogueResponseLabel = document.getElementById("dialogue-response-label");
const dialogueClose = document.querySelector(".dialogue-close");

let openedDialogue = null; // что сейчас открыто: { kind, id }

function showGardenDialogue(kind, id, shouldScroll) {
  if (!gardenDialogue) return;

  const littleMode = document.body.classList.contains("little-mode");
  let title, text, number, isPattern;

  if (kind === "pattern") {
    const pattern = patternResponses[id];
    if (!pattern) return;

    title = pattern.title;
    text = littleMode ? pattern.little : pattern.normal;
    number = `PATTERN ${String(id).padStart(2, "0")}`;
    isPattern = true;
  } else {
    const group = gardenGroups[id];
    if (!group) return;

    title = group.title;
    text = littleMode ? group.little : group.description;
    number = "THOUGHT GARDEN";
    isPattern = false;
  }

  openedDialogue = { kind, id };

  dialogueNumber.textContent = number;
  dialogueTitle.textContent = title;
  dialogueText.textContent = text;

  dialogueResponseLabel.hidden = !isPattern;

  if (isPattern) {
    dialogueResponseLabel.textContent = littleMode
      ? "A kinder thought"
      : "A kinder response";
  }

  gardenDialogue.hidden = false;

  if (shouldScroll) {
    gardenDialogue.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  }
}

// Вызывается при переключении Little Mode: обновляет открытое окошко
function refreshGardenDialogue() {
  if (openedDialogue && gardenDialogue && !gardenDialogue.hidden) {
    showGardenDialogue(openedDialogue.kind, openedDialogue.id, false);
  }
}

// Give every petal a real name (screen readers and hover tooltip)

document.querySelectorAll(".flower-petal").forEach((petal) => {
  const pattern = patternResponses[Number(petal.dataset.pattern)];

  if (pattern) {
    petal.setAttribute("aria-label", `Pattern ${petal.dataset.pattern}: ${pattern.title}`);
    petal.title = pattern.title;
  }
});
  
// Click on a petal

document.querySelectorAll(".flower-petal").forEach((petal) => {
  petal.addEventListener("click", () => {
    showGardenDialogue("pattern", Number(petal.dataset.pattern), true);
  });
});

// Click on a flower center

document.querySelectorAll(".flower-center-button").forEach((center) => {
  center.addEventListener("click", () => {
    showGardenDialogue("group", Number(center.dataset.group), true);
  });
});

// Close dialogue

if (dialogueClose) {
  dialogueClose.addEventListener("click", () => {
    gardenDialogue.hidden = true;
  });
}

  // ----------------------------------------
  // PAUSE & NOTICE: STEP NAVIGATION
  // ----------------------------------------

  const steps = [1, 2, 3, 4].map(number =>
    document.getElementById(`checkin-step-${number}`)
  );

  const progressFill = document.getElementById("progress-fill");
  const progressLabel = document.getElementById("progress-label");

  let currentStep = 1;
  let selectedThought = "";
  let selectedPatterns = [];
  let selectedPatternHints = [];
  let precheckedFor = "";

  const stepLabels = [
    "Notice the thought",
    "Recognize the pattern",
    "Find another perspective",
    "Choose what helps"
  ];

function showStep(stepNumber, moveView = true) {
  currentStep = stepNumber;

  const activeStep = steps[stepNumber - 1];

  // Show the next step before moving focus
  if (activeStep) {
    activeStep.hidden = false;
    activeStep.setAttribute("aria-hidden", "false");

    const focusTarget = activeStep.querySelector(
      "h2, h3, h4, button, input, textarea"
    );

      if (focusTarget && moveView) {
      if (!focusTarget.hasAttribute("tabindex") &&
          !["BUTTON", "INPUT", "TEXTAREA"].includes(focusTarget.tagName)) {
        focusTarget.setAttribute("tabindex", "-1");
      }

      focusTarget.focus({ preventScroll: true });
    }
  }

  // Hide all inactive steps after moving focus
  steps.forEach((step, index) => {
    if (!step) return;

    const isActive = index + 1 === stepNumber;

    if (!isActive) {
      step.hidden = true;
      step.setAttribute("aria-hidden", "true");
    }
  });

  if (progressFill) {
    progressFill.style.width = `${stepNumber * 25}%`;
  }

  if (progressLabel) {
    progressLabel.textContent =
      `Step ${stepNumber} of 4 · ${stepLabels[stepNumber - 1]}`;
  }

  if (activeStep && moveView) {
    activeStep.scrollIntoView({
      behavior: "smooth",
      block: "nearest"
    });
  }
}


  // ----------------------------------------
  // STEP 1: NOTICE THE THOUGHT
  // ----------------------------------------

  const thoughtButtons = document.querySelectorAll("[data-thought]");
  thoughtButtons.forEach(button => button.setAttribute("aria-pressed", "false"));
  const customThoughtInput = document.getElementById("custom-thought");
  const step1Next = document.getElementById("step-1-next");
  const thoughtHint = document.getElementById("thought-hint");
  const selectedThoughtBox = document.getElementById("selected-thought");
  const patternSuggestion = document.getElementById("pattern-suggestion");

  function hideThoughtHint() {
    if (thoughtHint) thoughtHint.hidden = true;
  }

  thoughtButtons.forEach(button => {
    button.addEventListener("click", () => {
      thoughtButtons.forEach(item => {
        item.classList.remove("selected");
        item.setAttribute("aria-pressed", "false");
      });

      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");

      selectedThought = button.dataset.thought || "";

      selectedPatternHints = (button.dataset.patterns || "")
        .split(",")
        .map(Number)
        .filter(Boolean);

      hideThoughtHint();

      if (customThoughtInput) {
        customThoughtInput.value = "";
      }
    });
  });

  if (customThoughtInput) {
    customThoughtInput.addEventListener("input", () => {
  selectedThought = customThoughtInput.value.trim();

  if (selectedThought) {
    thoughtButtons.forEach(button => {
      button.classList.remove("selected");
      button.setAttribute("aria-pressed", "false");
    });

    selectedPatternHints = [];
    hideThoughtHint();
  }
});
  }

    if (step1Next) {
    step1Next.addEventListener("click", () => {
      const customText = customThoughtInput?.value.trim();

      if (customText) {
        selectedThought = customText;
      }

      // Ничего не выбрано: мягкая подсказка вместо тишины
      if (!selectedThought.trim()) {
        if (thoughtHint) thoughtHint.hidden = false;
        return;
      }

      // Показываем выбранную мысль на следующем шаге
      if (selectedThoughtBox) {
        selectedThoughtBox.textContent = `“${selectedThought}”`;
      }

      // Предвыбираем подходящие паттерны (только если мысль новая,
      // чтобы не стирать то, что человек уже поменял вручную)
      if (precheckedFor !== selectedThought) {
        patternCheckboxes.forEach((checkbox) => {
          checkbox.checked = selectedPatternHints.includes(Number(checkbox.value));
        });

        precheckedFor = selectedThought;
      }

      if (patternSuggestion) {
        patternSuggestion.hidden = selectedPatternHints.length === 0;
      }

      showStep(2);
    });
  }


  // ----------------------------------------
  // STEP 2: RECOGNIZE THE PATTERN
  // ----------------------------------------

  const patternCheckboxes = document.querySelectorAll(
    '#pattern-options input[type="checkbox"]'
  );

    const step2Back = document.getElementById("step-2-back");
  const step2Next = document.getElementById("step-2-next");
  const patternHint = document.getElementById("pattern-hint");

  patternCheckboxes.forEach((checkbox) => {
    checkbox.addEventListener("change", () => {
      if (patternHint) patternHint.hidden = true;
    });
  });

  if (step2Back) {
    step2Back.addEventListener("click", () => showStep(1));
  }

  if (step2Next) {
    step2Next.addEventListener("click", () => {
      selectedPatterns = Array.from(patternCheckboxes)
        .filter(checkbox => checkbox.checked)
        .map(checkbox => Number(checkbox.value))
        .filter(number => patternResponses[number]);

            if (selectedPatterns.length === 0) {
        if (patternHint) patternHint.hidden = false;
        return;
      }

      renderPerspectives();
      showStep(3);
    });
  }


  // ----------------------------------------
  // STEP 3: FIND ANOTHER PERSPECTIVE
  // ----------------------------------------

  const perspectiveResults = document.getElementById("perspective-results");
  const step3Back = document.getElementById("step-3-back");
  const step3Next = document.getElementById("step-3-next");

  function renderPerspectives() {
    if (!perspectiveResults) return;

    perspectiveResults.innerHTML = "";

    selectedPatterns.forEach(number => {
      const pattern = patternResponses[number];
      if (!pattern) return;

      const article = document.createElement("article");
      article.className = "perspective-card";
      article.dataset.pattern = String(number);

      const heading = document.createElement("h4");
      heading.textContent = `${number}. ${pattern.title}`;

      const normalText = document.createElement("p");
      normalText.className = "normal-text";
      normalText.textContent = pattern.normal;

      const littleText = document.createElement("p");
      littleText.className = "little-text";
      littleText.textContent = pattern.little;

      article.append(heading, normalText, littleText);
      perspectiveResults.appendChild(article);
    });
  }

  if (step3Back) {
    step3Back.addEventListener("click", () => showStep(2));
  }

  if (step3Next) {
    step3Next.addEventListener("click", () => showStep(4));
  }


  // ----------------------------------------
  // STEP 4: CHOOSE WHAT HELPS
  // ----------------------------------------

  const step4Back = document.getElementById("step-4-back");
  const finishButton = document.getElementById("finish-checkin");
  const finalResponse = document.getElementById("final-response");
  const choiceHint = document.getElementById("choice-hint");

  document.querySelectorAll('input[name="response-choice"]').forEach((input) => {
    input.addEventListener("change", () => {
      if (choiceHint) choiceHint.hidden = true;
    });
  });

  if (step4Back) {
    step4Back.addEventListener("click", () => showStep(3));
  }

  if (finishButton) {
    finishButton.addEventListener("click", () => {
      const selectedChoice = document.querySelector(
        'input[name="response-choice"]:checked'
      );

            if (!selectedChoice) {
        if (choiceHint) choiceHint.hidden = false;
        return;
      }

      const responses = {
        believable: {
          normal: "You found a perspective that feels believable. You do not have to solve everything at once. Keep this thought nearby and return to it when you need it.",
          little: "This thought feels possible. You can keep it with you and come back to it later."
        },
        gentler: {
          normal: "You do not have to force yourself to believe a completely different thought. A small reduction in self-criticism is already a meaningful shift.",
          little: "You don't have to believe everything right away. A little less harshness is enough for now."
        },
        "not-yet": {
          normal: "It is okay if this perspective does not feel believable yet. You can simply notice it without trying to accept it. New ways of thinking often take time.",
          little: "You don't have to believe this right now. It's okay to just notice it."
        },
        pause: {
          normal: "You can stop here. You do not need to analyze, fix, or resolve anything right now. Taking a pause is a valid response.",
          little: "You can stop for now. You don't have to figure everything out today."
        }
      };

      const response = responses[selectedChoice.value];

      if (finalResponse && response) {
        finalResponse.innerHTML = "";

        const normalText = document.createElement("p");
        normalText.className = "normal-text";
        normalText.textContent = response.normal;

        const littleText = document.createElement("p");
        littleText.className = "little-text";
        littleText.textContent = response.little;
finalResponse.append(normalText, littleText);
if (miniGardenCount < MINI_GARDEN_MAX) {
  const gardenNote = document.createElement("a");
  gardenNote.className = "garden-note";
  gardenNote.href = "#mini-garden";
  gardenNote.textContent = "A little flower just grew in your garden ♡";
  finalResponse.appendChild(gardenNote);
}

// Create Restart button
const restartButton = document.createElement("button");
restartButton.className = "restart-button";
restartButton.id = "restart-checkin";
restartButton.type = "button";
restartButton.textContent = "Restart";

finalResponse.appendChild(restartButton);

restartButton.addEventListener("click", restartCheckin);

finalResponse.hidden = false;
        
      }
      // Move the result outside Step 4
      if (finalResponse) {
        steps[3].insertAdjacentElement("afterend", finalResponse);
        finalResponse.hidden = false;
      }

      // Hide Step 4 completely
      if (steps[3]) {
        steps[3].hidden = true;
        steps[3].setAttribute("aria-hidden", "true");
      }
      growGardenFlower();
      // Mark the check-in as complete
      if (progressFill) {
        progressFill.style.width = "100%";
      }

      if (progressLabel) {
        progressLabel.textContent = "Reflection complete";
      }

      if (finalResponse) {
        finalResponse.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });
      }
    });
  }

// ----------------------------------------
// RESTART CHECK-IN
// ----------------------------------------

function restartCheckin() {
    // Reset selected data
  selectedThought = "";
  selectedPatterns = [];
  selectedPatternHints = [];
  precheckedFor = "";

  if (selectedThoughtBox) {
    selectedThoughtBox.textContent = "Your selected thought will appear here.";
  }

  [thoughtHint, patternSuggestion, patternHint, choiceHint].forEach((hint) => {
    if (hint) hint.hidden = true;
  });

  // Reset thought buttons
  thoughtButtons.forEach(button => {
    button.classList.remove("selected");
    button.setAttribute("aria-pressed", "false");
  });

  // Clear custom thought
  if (customThoughtInput) {
    customThoughtInput.value = "";
  }

  // Reset pattern checkboxes
  patternCheckboxes.forEach(checkbox => {
    checkbox.checked = false;
  });

  // Reset response choices
  document.querySelectorAll('input[name="response-choice"]').forEach(input => {
    input.checked = false;
  });

  // Reset final response
  if (finalResponse) {
    finalResponse.hidden = true;
    finalResponse.innerHTML = "";

    // Return result container to its original position
    if (steps[3]) {
      steps[3].appendChild(finalResponse);
    }
  }

  // Reset finish button
  if (finishButton) {
    finishButton.textContent = "Finish";
    finishButton.disabled = false;
  }

  // Return to Step 1
  showStep(1);
}
  
  // ----------------------------------------
  // EXPLORE ALL PATTERNS
  // ----------------------------------------

  function buildCardVersion(className, descriptionText, headingText, bodyText) {
    const wrapper = document.createElement("div");
    wrapper.className = className;

    const description = document.createElement("p");
    description.className = "pattern-description";
    description.textContent = descriptionText;

    const heading = document.createElement("h4");
    heading.textContent = headingText;

    const body = document.createElement("p");
    body.textContent = bodyText;

    wrapper.append(description, heading, body);
    return wrapper;
  }

  const patternList = document.getElementById("pattern-list");

  if (patternList) {
    Object.keys(patternResponses).forEach((key) => {
      const number = Number(key);
      const pattern = patternResponses[number];

      const card = document.createElement("details");
      card.className = `pattern-card ${number <= 9 ? "blue-card" : "pink-card"}`;
      card.id = `pattern-${number}`;
      card.dataset.pattern = String(number);

      const summary = document.createElement("summary");

      const numberEl = document.createElement("span");
      numberEl.className = "pattern-number";
      numberEl.textContent = String(number).padStart(2, "0");

      const titleEl = document.createElement("span");
      titleEl.className = "pattern-title";
      titleEl.textContent = pattern.title;

      const arrowEl = document.createElement("span");
      arrowEl.className = "pattern-arrow";
      arrowEl.setAttribute("aria-hidden", "true");
      arrowEl.textContent = "⌄";

      summary.append(numberEl, titleEl, arrowEl);

      const content = document.createElement("div");
      content.className = "pattern-content";
      content.append(
        buildCardVersion("normal-text", pattern.description, "A more balanced response", pattern.normal),
        buildCardVersion("little-text", pattern.littleDescription, "A kinder thought", pattern.kinder)
      );

      card.append(summary, content);
      patternList.appendChild(card);
    });
  }

  // ----------------------------------------
  // KITTEN COMPANION
  // ----------------------------------------

  const kittenButton = document.getElementById("kitten-interaction");
  const kittenMessage = document.getElementById("kitten-message");

  const kittenMessages = [
    "You can take your time.",
    "One thought doesn't define you.",
    "You don't have to be perfect here.",
    "A pause is allowed.",
    "You deserve the same patience you give to others.",
    "You can try again later.",
    "You are allowed to be a work in progress."
  ];

  let kittenMessageIndex = 0;

  if (kittenButton) {
    kittenButton.addEventListener("click", () => {
      kittenMessageIndex =
        (kittenMessageIndex + 1) % kittenMessages.length;

      if (kittenMessage) {
        kittenMessage.textContent = kittenMessages[kittenMessageIndex];
      }
    });
  }
  // ----------------------------------------
  // KITTEN POKE (wiggle + little heart, no speech bubble)
  // ----------------------------------------

  const kittenPoke = document.getElementById("kitten-poke");

  function floatHeart(x, y) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const heart = document.createElement("span");
    heart.textContent = "♡";
    heart.setAttribute("aria-hidden", "true");
    heart.style.cssText =
      "position:fixed;pointer-events:none;z-index:200;color:#D69AB7;" +
      "left:" + x + "px;top:" + y + "px;" +
      "font-size:" + (16 + Math.random() * 8) + "px;" +
      "transform:translate(-50%, 0);opacity:1;" +
      "transition:transform 1s ease-out, opacity 1s ease-out;";
    document.body.appendChild(heart);

    heart.getBoundingClientRect(); // даём браузеру «запомнить» старт

    const drift = Math.random() * 50 - 25;
    heart.style.transform = "translate(calc(-50% + " + drift + "px), -70px)";
    heart.style.opacity = "0";

    setTimeout(() => heart.remove(), 1000);
  }

  if (kittenPoke) {
    kittenPoke.addEventListener("click", () => {
      // перезапускаем покачивание, даже если тыкают быстро
      kittenPoke.classList.remove("poked");
      void kittenPoke.offsetWidth;
      kittenPoke.classList.add("poked");

      // сердечко: если оно не нужно, удали эти две строки
      const box = kittenPoke.getBoundingClientRect();
      floatHeart(box.left + box.width / 2 + (Math.random() * 40 - 20), box.top + 8);
    });

    kittenPoke.addEventListener("animationend", (event) => {
      if (event.animationName === "kitten-poke") {
        kittenPoke.classList.remove("poked");
      }
    });
  }

  
  // ----------------------------------------
  // SOFTEN THE SENTENCE
  // ----------------------------------------

  // Shared helper: choose the text for the current mode
  function modeText(normal, little) {
    return document.body.classList.contains("little-mode") ? little : normal;
  }

  // Dictionary of rigid, absolute and self-critical expressions.
  // More specific expressions are placed before general ones.
  // Matching is case-insensitive and protected against partial words.

  const softenWords = [

    // ========================================
    // ABSOLUTES ABOUT TIME
    // ========================================

    { pattern: "no matter what i do|no matter what|whatever i do", options: ["sometimes", "often", "this time"] },
    { pattern: "every single time|every time|each time", options: ["sometimes", "this time", "a few times"] },
    { pattern: "again and again|over and over", options: ["a few times", "sometimes", "more than once"] },
    { pattern: "all the time", options: ["sometimes", "a lot lately", "more than I'd like"] },
    { pattern: "for ever|forever|for good", options: ["for a while", "for now", "right now"] },
    { pattern: "constantly|continually|permanently|always", options: ["sometimes", "often", "lately", "this time"] },
    { pattern: "not ever|never", options: ["rarely", "hardly ever", "don't always"] },

    // ========================================
    // ABSOLUTES ABOUT AMOUNT AND PEOPLE
    // ========================================

    { pattern: "not a single one|not one|none of them", options: ["not all", "few", "some"] },
    { pattern: "everyone else|everybody else", options: ["other people", "some other people", "many other people"] },
    { pattern: "all of them|all of us|everybody|everyone", options: ["some people", "many people", "a few people"] },
    { pattern: "no one|nobody|no-one", options: ["not everyone", "not many people", "some people don't"] },
    { pattern: "a hundred percent|one hundred percent", options: ["partly", "in some ways", "somewhat"] },
    { pattern: "completely|totally|entirely|absolutely|utterly|wholly", options: ["partly", "in some ways", "a bit", "somewhat"] },
    { pattern: "nothing", options: ["not everything", "very little", "not much"] },
    { pattern: "everything", options: ["a lot", "many things", "some things", "this one thing"] },
    { pattern: "none", options: ["not all", "few", "some"] },
    { pattern: "impossible", options: ["really hard", "hard right now", "not clear yet"] },

    // ========================================
    // CATASTROPHIZING AND FORTUNE-TELLING
    // ========================================

    { pattern: "everything will go wrong|it will all go wrong", options: ["some things might be difficult", "I don't know what will happen yet", "I can take things one step at a time"] },
    { pattern: "it'?s going to be a disaster|this will be a disaster", options: ["this might be difficult", "I don't know how it will turn out yet", "I can prepare for possible difficulties"] },
    { pattern: "there'?s no way this will work|there is no way this will work", options: ["I'm not sure this will work", "there are some uncertainties", "I can try and see what happens"] },
    { pattern: "i'?ll never be able to|i will never be able to", options: ["I can't do it yet", "I haven't found a way that works for me", "I might learn with time and support"] },
    { pattern: "something bad is going to happen", options: ["I'm worried something bad might happen", "I feel unsafe right now", "I don't know what will happen"] },
    { pattern: "bound to fail|doomed to fail", options: ["I'm afraid this might not work", "there is a risk of setbacks", "the outcome is still uncertain"] },
    { pattern: "disaster|catastrophe|nightmare|tragedy|train wreck", options: ["setback", "hard moment", "difficult day"] },
    { pattern: "the worst|worst", options: ["not my best", "having a hard time", "struggling"] },

    // ========================================
    // MIND-READING AND ASSUMPTIONS
    // ========================================

    { pattern: "everyone thinks i'?m|everybody thinks i'?m", options: ["I'm worried people might think I'm", "I don't know what everyone thinks", "some people may have different opinions"] },
    { pattern: "they all think i'?m", options: ["I'm worried they might think I'm", "I don't know what they all think", "some people may see things differently"] },
    { pattern: "they hate me|everyone hates me|nobody likes me", options: ["I'm afraid they don't like me", "I'm feeling rejected right now", "I don't know exactly how they feel"] },
    { pattern: "they must think|he must think|she must think", options: ["I'm guessing they might think", "I'm worried they could think", "I don't know what they're thinking"] },
    { pattern: "i know what they think|i know what everyone thinks", options: ["I'm making a guess about what they think", "I have an impression, but I can't know for sure", "I can ask instead of assuming"] },
    { pattern: "everyone is judging me|they'?re judging me", options: ["I'm worried about being judged", "I feel exposed right now", "I don't know what others are thinking"] },

    // ========================================
    // CAN'T, MUST AND SHOULD
    // ========================================

    { pattern: "can'?t do anything(?: right)?|cannot do anything(?: right)?", options: ["find some things hard", "am still learning", "can do some things and am learning others"] },
    { pattern: "shouldn'?t have|should not have|shouldn'?t've|ought not to have", options: ["wish I hadn't", "regret having", "might have chosen differently"] },
    { pattern: "should have|should've|ought to have", options: ["could have", "wish I had", "might have"] },
    { pattern: "can'?t ever|cannot ever|can never", options: ["don't always", "find it hard to", "am still learning to"] },
    { pattern: "shouldn'?t|should not|mustn'?t|must not", options: ["don't have to", "might not want to", "would rather not"] },
    { pattern: "can'?t|cannot|can not|am unable to|unable to", options: ["can't yet", "find it hard to", "am still learning to"] },
    { pattern: "must|have to|has to|need to|needs to|got to|gotta|supposed to", options: ["want to", "would like to", "can choose to", "get to"] },
    { pattern: "should|ought to", options: ["could", "would like to", "might"] },

    // ========================================
    // PERFECTIONISM AND PERFORMANCE PRESSURE
    // ========================================

    { pattern: "i have to get it right the first time", options: ["I can try more than once", "I can adjust as I learn", "first attempts don't have to be perfect"] },
    { pattern: "if i can'?t do it perfectly|if i cannot do it perfectly", options: ["I can try even if it's imperfect", "I can learn as I go", "doing something imperfectly is still doing something"] },
    { pattern: "good enough isn'?t enough|good enough is not enough", options: ["good enough can be enough", "I can choose a realistic standard", "I don't have to exceed every expectation"] },
    { pattern: "it has to be perfect|it must be perfect|needs to be perfect", options: ["it can be good enough", "it can be a work in progress", "it doesn't have to be perfect"] },
    { pattern: "i can'?t make mistakes|i must not make mistakes", options: ["mistakes are part of learning", "I can make mistakes and repair them", "I don't have to get everything right"] },
    { pattern: "i should be better at this by now", options: ["I'm learning at my own pace", "skills develop over time", "I have my own circumstances and starting point"] },
    { pattern: "bad at everything|good at nothing|terrible at everything|fail at everything", options: ["finding some things hard", "still learning a lot", "learning many things"] },

    // ========================================
    // DISCOUNTING THE POSITIVE
    // ========================================

    { pattern: "it doesn'?t count|that doesn'?t count", options: ["it may still matter", "it counts even if it wasn't perfect", "I can acknowledge what I did"] },
    { pattern: "it was just luck|i was just lucky", options: ["luck may have played a part", "I also contributed to this", "I can recognize my own effort"] },
    { pattern: "anyone could have done it", options: ["other people might have done it differently", "I still did something worthwhile", "it doesn't make my effort meaningless"] },
    { pattern: "it wasn'?t a big deal|it is not a big deal|it'?s not a big deal", options: ["it mattered to me", "it was meaningful in its own way", "I don't have to minimize it"] },
    { pattern: "i did nothing special|nothing i do matters", options: ["my efforts can matter in small ways", "not everything needs to be extraordinary", "ordinary things still count"] },
    { pattern: "i could have done better", options: ["I can learn from this", "there is room to improve", "I did what I could with what I had"] },

    // ========================================
    // EMOTIONAL REASONING
    // ========================================

    { pattern: "i feel like a failure", options: ["I feel disappointed in myself", "I'm having a difficult moment", "feeling like a failure doesn't make me one"] },
    { pattern: "i feel stupid|i feel worthless|i feel useless", options: ["I'm feeling insecure right now", "I'm being hard on myself", "this feeling doesn't define my worth"] },
    { pattern: "if i feel this way, it must be true", options: ["feelings are real, but they aren't always facts", "I can feel something without treating it as proof", "there may be other explanations"] },
    { pattern: "i feel guilty, so i must have done something wrong", options: ["guilt doesn't always mean wrongdoing", "I can examine what happened separately from how I feel", "I can take responsibility without blaming myself for everything"] },
    { pattern: "i feel unsafe|i feel threatened", options: ["I feel unsafe right now", "something is reminding me of danger", "I can check what is happening in the present"] },

    // ========================================
    // INVALIDATING NEEDS AND BOUNDARIES
    // ========================================

    { pattern: "my needs don'?t matter|my needs do not matter", options: ["my needs matter too", "my needs deserve attention", "I am allowed to have needs"] },
    { pattern: "i don'?t need anything|i do not need anything|i shouldn'?t need anything", options: ["it's okay to need things", "I can ask for support", "having needs is part of being human"] },
    { pattern: "i'?m being selfish for|i am being selfish for|i'?m selfish if|i am selfish if", options: ["taking care of myself isn't automatically selfish", "my needs can coexist with other people's needs", "I can consider both myself and others"] },
    { pattern: "i shouldn'?t complain|i should not complain|i have no right to complain", options: ["I can acknowledge when something is difficult", "my feelings deserve to be heard", "I don't have to compare my struggles"] },
    { pattern: "i don'?t deserve a break|i do not deserve a break|i haven'?t earned a break", options: ["rest is a basic need", "I don't have to earn rest", "I can pause when I need to"] },
    { pattern: "i have no right to say no|i can'?t say no", options: ["I am allowed to set boundaries", "I can decline respectfully", "other people's disappointment doesn't automatically make my boundary wrong"] },

    // ========================================
    // COMPARISONS AND PERSONAL TIMELINES
    // ========================================

    { pattern: "everyone is ahead of me|everyone is doing better than me", options: ["people have different timelines", "I only see part of other people's lives", "my progress doesn't have to match theirs"] },
    { pattern: "i'?m falling behind|i am falling behind|i'?m so far behind", options: ["I'm moving at my own pace", "my circumstances are different", "I can focus on my next step"] },
    { pattern: "at my age i should|by now i should", options: ["there is no universal timeline", "people reach milestones at different times", "I can have my own timeline"] },
    { pattern: "why can'?t i be like them|why can'?t i be normal", options: ["I have different needs and circumstances", "I don't have to follow someone else's path", "I can find what works for me"] },

    // ========================================
    // BLAME, WORTH AND HOPELESSNESS
    // ========================================

    { pattern: "all my fault|entirely my fault|totally my fault|completely my fault", options: ["partly my responsibility", "one part of what happened", "something I can learn from"] },
    { pattern: "my fault", options: ["partly my responsibility", "one part of what happened", "something I can learn from"] },
    { pattern: "hate myself|hate who i am|hate being me", options: ["am being really hard on myself", "feel awful about myself right now", "am hurting right now"] },
    { pattern: "(?:there'?s |there is )?something (?:is )?wrong with me", options: ["I'm having a hard time right now", "I have big feelings right now", "I need some care right now"] },
    { pattern: "(?:there'?s |there is )?no point", options: ["it's hard to see the point right now", "I can't see the point yet", "I'm not sure what the point is right now"] },
    { pattern: "pointless|meaningless", options: ["hard to see the point of right now", "unclear to me right now", "not clear yet"] },
    { pattern: "don'?t deserve|do not deserve", options: ["deserve to have", "am allowed to have", "can ask for"] },
    { pattern: "ruin(?:ed|s|ing)? everything|mess(?:ed|es|ing)? everything up|mess(?:ed|es|ing)? up everything|screw(?:ed|s|ing)? everything up|screw(?:ed|s|ing)? up everything", options: ["make mistakes", "get some things wrong", "have a hard time sometimes"] },
    { pattern: "not good enough|not smart enough|not pretty enough|not strong enough|not enough|never enough|unworthy|not worthy|undeserving", options: ["still learning", "doing my best", "enough as I am", "worthy of care"] },
    { pattern: "too sensitive|too emotional|too needy|too dramatic|too much|too slow|too weak", options: ["someone who feels things deeply", "going at my own pace", "doing my best", "enough as I am"] },

    // ========================================
    // LABELS AND PUT-DOWNS
    // ========================================

    { pattern: "(?:such |really |just )?an? (?:total |complete |absolute |huge )?(?:idiot|moron|fool|loser|failure|fraud|disappointment|burden|joke|screw-?up|embarrassment|nobody|waste of space|waste of air)", options: ["someone who made a mistake", "someone who's still learning", "a person having a hard time"] },
    { pattern: "stupid|dumb|idiotic|useless|worthless|pathetic|hopeless|helpless|incompetent|inadequate|defective|broken|weak|lazy|selfish|annoying|unlovable|unlikeable|unlikable|boring|ugly|disgusting|gross|repulsive", options: ["struggling right now", "still learning", "tired and overwhelmed", "doing my best"] },
    { pattern: "terrible|awful|horrible|dreadful|ridiculous|embarrassing|humiliating", options: ["really hard", "not what I wanted", "a hard one", "not my best"] },
    { pattern: "failure|failures", options: ["setback", "hard moment", "lesson"] },
    { pattern: "failed", options: ["had a setback", "didn't get the result I wanted", "found it hard"] }
  ];

  const softenExamples = [
    "I always ruin everything.",
    "Nobody ever listens to me, and I'm completely useless.",
    "I should have known better. I'm such an idiot.",
    "Everything is a disaster, and it's all my fault.",
    "I can't do anything right, and everyone else has it figured out.",
    "Everyone thinks I'm awkward, and I'll never fit in.",
    "I should be further ahead by now. I'm falling behind.",
    "I don't deserve a break until everything is finished."
  ];

  const softenInput = document.getElementById("soften-input");
  const softenGo = document.getElementById("soften-go");
  const softenExample = document.getElementById("soften-example");
  const softenOutput = document.getElementById("soften-output");
  const softenStatus = document.getElementById("soften-status");
  const softenSentence = document.getElementById("soften-sentence-text");
  const softenChoices = document.getElementById("soften-choices");

  let softenParts = [];
  let softenExampleIndex = 0;

  // Preserve capitalization at the beginning of a replacement
  function softenApplyCase(original, replacement) {
    const first = original.charAt(0);

    if (first && first === first.toUpperCase() && first !== first.toLowerCase()) {
      return replacement.charAt(0).toUpperCase() + replacement.slice(1);
    }

    return replacement;
  }

  // Find matches, prioritize the earliest and longest expressions,
  // and prevent overlapping or partial-word matches.
  function parseSoftenText(text) {
    const clean = text.replace(/[’‘]/g, "'");
    const found = [];

    softenWords.forEach((entry, entryIndex) => {
      const regex = new RegExp(
        "(?<![A-Za-z0-9_])(?:" + entry.pattern + ")(?![A-Za-z0-9_])",
        "gi"
      );

      let match;

      while ((match = regex.exec(clean)) !== null) {
        if (!match[0].length) {
          regex.lastIndex++;
          continue;
        }

        found.push({
          start: match.index,
          end: match.index + match[0].length,
          entryIndex
        });
      }
    });

    // Earliest match first; longest match wins when starting at the same position.
    found.sort((a, b) =>
      a.start - b.start ||
      (b.end - b.start) - (a.end - a.start) ||
      a.entryIndex - b.entryIndex
    );

    const parts = [];
    let cursor = 0;

    found.forEach(hit => {
      // Ignore matches that overlap an already selected expression.
      if (hit.start < cursor) return;

      if (hit.start > cursor) {
        parts.push({ text: clean.slice(cursor, hit.start) });
      }

      parts.push({
        text: clean.slice(hit.start, hit.end),
        entryIndex: hit.entryIndex,
        choice: null
      });

      cursor = hit.end;
    });

    if (cursor < clean.length) {
      parts.push({ text: clean.slice(cursor) });
    }

    return parts;
  }

  function renderSoftener(focusIndex) {
    softenSentence.replaceChildren();

    let loudCount = 0;
    let softCount = 0;

    softenParts.forEach((part, index) => {
      if (part.entryIndex === undefined) {
        softenSentence.append(document.createTextNode(part.text));
        return;
      }

      loudCount++;
      if (part.choice) softCount++;

      const word = document.createElement("button");
      word.type = "button";
      word.className = part.choice ? "soft-word swapped" : "soft-word loud";
      word.textContent = part.choice || part.text;
      word.dataset.index = String(index);

      word.setAttribute(
        "aria-label",
        part.choice
          ? `Softened to: ${part.choice}. Tap to change.`
          : `Loud expression: ${part.text}. Tap for alternative wording.`
      );

      word.addEventListener("click", () => openSoftenChoices(index));
      softenSentence.appendChild(word);
    });

    const plural = loudCount === 1 ? "expression" : "expressions";

    if (loudCount === 0) {
      softenStatus.textContent = modeText(
        "I didn't spot any extra-rigid expressions. If the sentence still sounds harsh, try adding “right now” or “this time”.",
        "I didn't find any loud words. You can still add “right now” or “this time”."
      );
    } else if (softCount === 0) {
      softenStatus.textContent = modeText(
        `I found ${loudCount} rigid ${plural}. Tap one to explore alternatives. You may need to adjust the sentence so it reads naturally.`,
        `I found ${loudCount} loud ${plural}. Tap one to choose a gentler version.`
      );
    } else if (softCount < loudCount) {
      softenStatus.textContent = modeText(
        `You softened ${softCount} of ${loudCount}. Tap any highlighted expression to change it.`,
        `You softened ${softCount} of ${loudCount}. Tap a word to change it.`
      );
    } else {
      softenStatus.textContent = modeText(
        "Read it slowly, maybe out loud. Does the revised sentence feel more accurate and less harsh?",
        "Read it slowly. Does the sentence feel a little kinder?"
      );
    }

    if (focusIndex !== undefined) {
      const target = softenSentence.querySelector(`[data-index="${focusIndex}"]`);
      if (target) target.focus({ preventScroll: true });
    }
  }

  function openSoftenChoices(index) {
    const part = softenParts[index];
    const entry = softenWords[part.entryIndex];

    softenChoices.replaceChildren();

    const title = document.createElement("p");
    title.textContent = modeText(
      `Instead of “${part.text}”, you could say:`,
      `Instead of “${part.text}”, try:`
    );

    softenChoices.appendChild(title);

    const row = document.createElement("div");
    row.className = "choice-row";

    entry.options.forEach(option => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "choice-chip";
      chip.textContent = softenApplyCase(part.text, option);

      chip.addEventListener("click", () => {
        part.choice = softenApplyCase(part.text, option);
        softenChoices.hidden = true;
        renderSoftener(index);
      });

      row.appendChild(chip);
    });

    const keep = document.createElement("button");
    keep.type = "button";
    keep.className = "choice-chip keep";
    keep.textContent = part.choice ? "Put my word back" : "Keep my word";

    keep.addEventListener("click", () => {
      part.choice = null;
      softenChoices.hidden = true;
      renderSoftener(index);
    });

    row.appendChild(keep);
    softenChoices.appendChild(row);
    softenChoices.hidden = false;
  }

  function runSoftener() {
    const text = softenInput.value.trim();

    softenChoices.hidden = true;
    softenOutput.hidden = false;

    if (!text) {
      softenParts = [];
      softenSentence.replaceChildren();

      softenStatus.textContent = modeText(
        "Write a thought first, and I'll look for rigid or self-critical expressions.",
        "Write a thought first."
      );

      return;
    }

    softenParts = parseSoftenText(text);
    renderSoftener();
  }

  if (
    softenInput &&
    softenGo &&
    softenExample &&
    softenOutput &&
    softenStatus &&
    softenSentence &&
    softenChoices
  ) {
    softenGo.addEventListener("click", runSoftener);

    softenExample.addEventListener("click", () => {
      softenInput.value = softenExamples[softenExampleIndex];
      softenExampleIndex = (softenExampleIndex + 1) % softenExamples.length;
      runSoftener();
    });
  }


  // ----------------------------------------
  // SPOT THE PATTERN (practice, no points)
  // ----------------------------------------

  // pattern = the best fit; also = patterns that fit too
  const spotPhrases = [
    { text: "If it's not perfect, it's not worth showing anyone.", pattern: 1, also: [13] },
    { text: "I always mess everything up.", pattern: 2, also: [9, 3] },
    { text: "There is something fundamentally wrong with me.", pattern: 3, also: [9] },
    { text: "What if I said the wrong thing? I keep replaying it again and again.", pattern: 4, also: [6, 10] },
    { text: "Everyone else has their life figured out except me.", pattern: 5, also: [2, 3] },
    { text: "I feel so guilty, so I must have done something terrible.", pattern: 6, also: [3] },
    { text: "I should have done better. I should be further by now.", pattern: 7, also: [1, 5] },
    { text: "I can't rest until absolutely everything is done.", pattern: 8, also: [7, 12] },
    { text: "I'm so stupid. I can't do anything right.", pattern: 9, also: [3, 2] },
    { text: "If I make one mistake, everything will fall apart.", pattern: 10, also: [2, 1] },
    { text: "Nothing good happened today. It was all bad.", pattern: 11, also: [2] },
    { text: "I have to hurry, or something bad will happen.", pattern: 12, also: [10] },
    { text: "I can't even start. I'll probably get it wrong.", pattern: 13, also: [1, 10] },
    { text: "They are going to criticize me. I can feel it.", pattern: 14, also: [10] }
  ];

  const spotPhraseEl = document.getElementById("spot-phrase");
  const spotOptionsEl = document.getElementById("spot-options");
  const spotFeedbackEl = document.getElementById("spot-feedback");
  const spotNextEl = document.getElementById("spot-next");

  let spotOrder = [];
  let spotIndex = -1;
  let currentSpot = null;

  function spotShuffle(list) {
    const copy = [...list];

    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }

    return copy;
  }

  function showNextSpot() {
    spotIndex++;

    if (spotIndex >= spotOrder.length) {
      spotOrder = spotShuffle(spotPhrases);
      spotIndex = 0;
    }

    currentSpot = spotOrder[spotIndex];

    spotPhraseEl.textContent = `“${currentSpot.text}”`;
    spotFeedbackEl.hidden = true;
    spotNextEl.hidden = true;
    spotOptionsEl.replaceChildren();

    // 4 choices: the best fit, one that also fits, and two others
    const ids = [currentSpot.pattern];
    ids.push(currentSpot.also[Math.floor(Math.random() * currentSpot.also.length)]);

    const others = spotShuffle(
      Object.keys(patternResponses)
        .map(Number)
        .filter((n) => n !== currentSpot.pattern && !currentSpot.also.includes(n))
    );

    while (ids.length < 4 && others.length) {
      ids.push(others.shift());
    }

    spotShuffle(ids).forEach((id) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "spot-option";
      button.dataset.pattern = String(id);
      button.textContent = patternResponses[id].title;
      button.addEventListener("click", () => answerSpot(id));
      spotOptionsEl.appendChild(button);
    });
  }

  function answerSpot(chosenId) {
    const phrase = currentSpot;
    const answer = patternResponses[phrase.pattern];

    spotOptionsEl.querySelectorAll("button").forEach((button) => {
      const id = Number(button.dataset.pattern);
      button.disabled = true;

      if (id === phrase.pattern) button.classList.add("correct");
      if (id === chosenId) button.classList.add("chosen");
    });

    let message;

    if (chosenId === phrase.pattern) {
      message = modeText(
        `Good eye! This one sounds most like “${answer.title}”. ${answer.description}`,
        `Good eye! It sounds like “${answer.title}”. ${answer.littleDescription}`
      );
    } else if (phrase.also.includes(chosenId)) {
      message = modeText(
        `That fits too! Many thoughts have more than one pattern. This one sounds most like “${answer.title}”: ${answer.description}`,
        `That fits too! Thoughts can have more than one pattern. This one sounds most like “${answer.title}”: ${answer.littleDescription}`
      );
    } else {
      message = modeText(
        `Interesting guess. This one sounds most like “${answer.title}”: ${answer.description} Trust whichever one feels familiar to you.`,
        `Nice try! This one sounds like “${answer.title}”: ${answer.littleDescription} Trust what feels familiar to you.`
      );
    }

    spotFeedbackEl.textContent = message;
    spotFeedbackEl.hidden = false;
    spotNextEl.hidden = false;
  }

  if (spotPhraseEl && spotOptionsEl && spotFeedbackEl && spotNextEl) {
    spotNextEl.addEventListener("click", showNextSpot);
    showNextSpot();
  }

    // ----------------------------------------
  // YOUR LITTLE GARDEN (a flower for every finished pause)
  // ----------------------------------------

  const MINI_GARDEN_KEY = "littleOnesHaven_innerCriticGarden";
  const MINI_GARDEN_MAX = 40;

  const miniGardenFlowers = document.getElementById("mini-garden-flowers");
  const miniGardenEmpty = document.getElementById("mini-garden-empty");
  const miniGardenReset = document.getElementById("mini-garden-reset");

  let miniGardenCount = 0;

  try {
    miniGardenCount = Math.min(
      parseInt(localStorage.getItem(MINI_GARDEN_KEY), 10) || 0,
      MINI_GARDEN_MAX
    );
  } catch (error) {}

  function saveMiniGarden() {
    try {
      localStorage.setItem(MINI_GARDEN_KEY, String(miniGardenCount));
    } catch (error) {}
  }

  function createMiniFlower(index, isNew) {
    const flower = document.createElement("img");
    flower.src = "assets/daisy.png";
    flower.alt = "";
    flower.className = isNew ? "mini-flower blooming" : "mini-flower";

    // the same flower always gets the same tilt and size, so the garden looks steady after reload
    const tilt = ((index * 37) % 31) - 15;
    const size = 46 + ((index * 53) % 17);

    flower.style.setProperty("--tilt", tilt + "deg");
    flower.style.width = size + "px";

    return flower;
  }

  function updateMiniGardenState() {
    if (miniGardenEmpty) miniGardenEmpty.hidden = miniGardenCount > 0;
    if (miniGardenReset) miniGardenReset.hidden = miniGardenCount === 0;
  }

  function renderMiniGarden() {
    if (!miniGardenFlowers) return;

    miniGardenFlowers.replaceChildren();

    for (let i = 0; i < miniGardenCount; i++) {
      miniGardenFlowers.appendChild(createMiniFlower(i, false));
    }

    updateMiniGardenState();
  }

  // Called when someone finishes a pause
  function growGardenFlower() {
    if (!miniGardenFlowers || miniGardenCount >= MINI_GARDEN_MAX) return;

    miniGardenFlowers.appendChild(createMiniFlower(miniGardenCount, true));
    miniGardenCount++;

    saveMiniGarden();
    updateMiniGardenState();
  }

  if (miniGardenReset) {
    miniGardenReset.addEventListener("click", () => {
      if (!window.confirm("Start a fresh garden? The flowers will go away.")) return;

      miniGardenCount = 0;
      saveMiniGarden();
      renderMiniGarden();
    });
  }

  renderMiniGarden();

                            // ----------------------------------------
  // INITIAL STATE
  // ----------------------------------------

  showStep(1, false);

});
