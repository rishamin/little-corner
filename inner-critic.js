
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
      normal: "You developed perfectionism as an attempt to gain safety, acceptance, and support. But perfection is an impossible standard, not a requirement for being safe. You are allowed to be human, make mistakes, and still deserve care.",
      little: "You don't have to be perfect to be safe or loved. Everyone makes mistakes. You are still worthy of care."
    },
    2: {
      title: "All-or-None Thinking",
      normal: "Things do not have to be completely right or completely wrong. There is room for partial success, mixed feelings, uncertainty, and progress that is not perfect.",
      little: "Things don't have to be all good or all bad. Something can be partly okay. You can make a small step."
    },
    3: {
      title: "Self-Hate and Shame",
      normal: "Shame often grows from being treated as though your needs, feelings, or mistakes make you unacceptable. You are not defective. You deserve kindness and respect, including from yourself.",
      little: "You are not bad or broken. Having feelings and making mistakes doesn't make you unworthy."
    },
    4: {
      title: "Worrying and Overthinking",
      normal: "Endless thinking can feel like preparation or protection, but it rarely creates the certainty you are looking for. You can pause, return to the present, and respond to problems when they actually arise.",
      little: "You don't have to solve everything right now. You can take a break from thinking and come back to today."
    },
    5: {
      title: "Unfair Comparisons",
      normal: "Comparing your inside experience with someone else's outside appearance is unfair. You have different circumstances, resources, histories, and needs. Your progress does not have to look like anyone else's.",
      little: "You don't have to be like someone else. Your life and your needs are different. Your own progress counts."
    },
    6: {
      title: "Guilt",
      normal: "Feeling guilty does not automatically mean you have done something wrong. You are allowed to have needs, say no, disappoint someone, and make choices that protect your wellbeing.",
      little: "Feeling guilty doesn't always mean you did something bad. You are allowed to have needs and say no."
    },
    7: {
      title: "Shoulding",
      normal: "Rigid rules about what you should do can turn ordinary life into a constant test. Try replacing 'I should' with 'I would like to', 'I choose to', or 'It would help if'.",
      little: "You don't have to do everything perfectly. You can choose what matters and take one step at a time."
    },
    8: {
      title: "Over-productivity",
      normal: "Your worth is not measured by how much you accomplish. Rest is not a reward you have to earn. You are allowed to stop, recover, and have time that serves no productive purpose.",
      little: "You are not a machine. You can rest even when your tasks aren't finished."
    },
    9: {
      title: "Harsh Judgments",
      normal: "Harsh labels do not help you understand yourself or other people. Try describing what happened without turning it into a judgment about someone's entire character.",
      little: "You don't need to call yourself names. One mistake doesn't describe who you are."
    },
    10: {
      title: "Catastrophizing",
      normal: "Fear can make a possible danger feel certain and immediate. Try separating what you know from what you fear might happen. You can prepare for realistic risks without treating every possibility as a disaster.",
      little: "A scary possibility is not the same as something that is happening. Try to look at what you know right now."
    },
    11: {
      title: "Negative Focus",
      normal: "When you are frightened or overwhelmed, your attention may lock onto what is wrong. This does not mean that everything is wrong. Gently make room for neutral and positive information too.",
      little: "Your mind may notice only the bad things right now. That doesn't mean the good or ordinary things have disappeared."
    },
    12: {
      title: "Time Urgency",
      normal: "Not everything needs to happen immediately. Slowing down does not make you lazy or irresponsible. You can choose a realistic pace and allow yourself time to think.",
      little: "You don't have to hurry all the time. You are allowed to do things slowly."
    },
    13: {
      title: "Performance Anxiety",
      normal: "Anxiety about doing something badly can make it harder to begin. You do not need to guarantee a good result before trying. You can do something imperfectly, learn, and adjust as you go.",
      little: "You don't have to know how to do everything before you start. It's okay to learn while doing."
    },
    14: {
      title: "Perseverating About Being Attacked",
      normal: "Expecting criticism or attack can be a learned way of staying alert in unsafe environments. But you do not have to anticipate every possible reaction. You can notice what is happening now and decide how to respond.",
      little: "You don't have to guess what everyone might say or do. You can look at what is happening now and choose what to do next."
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
      if (customThoughtInput.value.trim()) {
        thoughtButtons.forEach(button => {
          button.classList.remove("selected");
          button.setAttribute("aria-pressed", "false");
        });

        selectedThought = customThoughtInput.value.trim();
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

  const patternCards = document.querySelectorAll(".pattern-card");

  patternCards.forEach(card => {
    const summary = card.querySelector("summary");

    if (!summary) return;

    summary.addEventListener("click", () => {
      // Native <details> handles opening and closing.
      // This listener is intentionally kept lightweight.
    });
  });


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
  // INITIAL STATE
  // ----------------------------------------

  showStep(1, false);

});
