// =============================================
// INKVERSE - MAIN JAVASCRIPT
// =============================================

const ACCOUNT_KEY = "inkverseDemoAccount";
const SESSION_KEY = "inkverseDemoSession";

// =============================================
// AGE COMMUNITY SYSTEM
// =============================================

function calculateAge(birthday) {
  const today = new Date();
  const birthDate = new Date(birthday + "T00:00:00");

  let age = today.getFullYear() - birthDate.getFullYear();

  if (
    today.getMonth() < birthDate.getMonth() ||
    (
      today.getMonth() === birthDate.getMonth() &&
      today.getDate() < birthDate.getDate()
    )
  ) {
    age--;
  }

  return age;
}

function getAgeCommunity(age) {
  if (age < 10) return "Under 10";
  if (age <= 12) return "10–12";
  if (age <= 17) return "13–17";
  if (age <= 20) return "18–20";
  return "21+";
}

// =============================================
// ACCOUNT AND PAGE FUNCTIONS
// =============================================

function showPublicPage() {
  const home = document.getElementById("home");
  const welcome = document.querySelector(".welcome-panel");

  if (home) home.style.display = "";
  if (welcome) welcome.style.display = "";
}

function showPersonalDashboard(user) {
  const home = document.getElementById("home");
  const welcome = document.querySelector(".welcome-panel");

  if (home) home.style.display = "none";
  if (welcome) welcome.style.display = "none";

  let dashboard = document.getElementById("personal-dashboard");

  if (!dashboard) {
    dashboard = document.createElement("section");
    dashboard.id = "personal-dashboard";
    dashboard.className = "welcome-panel";

    const main = document.querySelector("main");
    if (main) main.prepend(dashboard);
  }

  dashboard.innerHTML = `
    <h2>Welcome back, ${escapeHTML(user.displayName)}! 🌈</h2>
    <p>Your creative universe is waiting for you.</p>
    <p>Community: ${escapeHTML(user.community || "Not assigned")}</p>
    <button type="button" onclick="signOut()">Sign out</button>
  `;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => {
    const replacements = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return replacements[character];
  });
}

function showSignup() {
  const dialog = document.getElementById("signup-dialog");
  if (dialog) dialog.showModal();
}

function showLogin() {
  const dialog = document.getElementById("login-dialog");
  if (dialog) dialog.showModal();
}

function closeDialogs() {
  const signup = document.getElementById("signup-dialog");
  const login = document.getElementById("login-dialog");

  if (signup) signup.close();
  if (login) login.close();
}

function setupSignup() {
  const form = document.getElementById("signup-form");

  if (!form) return;

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const displayName = document.getElementById("display-name").value.trim();
    const username = document.getElementById("username").value.trim();
    const birthday = document.getElementById("birthday").value;
    const message = document.getElementById("signup-message");

    if (!displayName || !username || !birthday) {
      message.textContent = "Please complete every field.";
      return;
    }

    const age = calculateAge(birthday);

    if (age < 0 || age > 120) {
      message.textContent = "Please enter a valid date of birth.";
      return;
    }

    const user = {
      displayName,
      username,
      birthday,
      age,
      community: getAgeCommunity(age)
    };

    localStorage.setItem(ACCOUNT_KEY, JSON.stringify(user));
    localStorage.setItem(SESSION_KEY, "active");

    closeDialogs();
    showPersonalDashboard(user);
  });
}

function signOut() {
  localStorage.removeItem(SESSION_KEY);
  showPublicPage();

  const dashboard = document.getElementById("personal-dashboard");
  if (dashboard) dashboard.remove();
}

// =============================================
// INKWAVE CREATIVE CONTENT
// =============================================

function chooseRandom(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function makeTitle(prompt, fallback) {
  const words = String(prompt || "")
    .trim()
    .split(/\s+/)
    .slice(0, 5)
    .join(" ");

  return words ? words.replace(/[.!?]+$/, "") : fallback;
}

function generateInkWaveContent(task, genre, prompt) {
  const subject = prompt.trim() || "a mysterious new adventure";
  const title = makeTitle(subject, "The Forgotten Universe");

  const openings = [
    "A discovery changes everything.",
    "An unexpected visitor arrives.",
    "An old secret begins to emerge.",
    "Something unusual happens in a familiar place.",
    "A decision creates a completely new adventure."
  ];

  const twists = [
    "The person they trusted has been protecting a secret.",
    "The mysterious object belongs to someone they have not met yet.",
    "The apparent enemy has a reason for everything.",
    "An old legend turns out to be connected to the main character.",
    "The solution creates an even bigger mystery."
  ];

  const settings = [
    "a kingdom floating above the clouds",
    "a hidden city beneath an enormous forest",
    "a school built around an ancient magical tower",
    "a distant planet with two moons",
    "a forgotten island surrounded by glowing oceans"
  ];

  const names = ["Ari", "Mika", "Ren", "Sora", "Kai", "Lumi", "Tarin", "Niko"];

  switch (task) {

    case "story":
      return `
📖 STORY CREATOR

Title: ${title}

Genre: ${genre}

Opening:
${chooseRandom(openings)}

Story idea:
In ${chooseRandom(settings)}, a character named ${chooseRandom(names)} discovers that ${subject} is connected to a much larger mystery.

Beginning:
Introduce the main character, their everyday life and the unusual event that changes everything.

Middle:
The character investigates the mystery, meets unexpected allies and faces difficult choices.

Major conflict:
Their discoveries reveal that the problem is bigger than they first imagined.

Possible ending:
The character must decide what matters most: protecting what they know or risking everything to discover the truth.

YOUR NEXT STEP:
Choose the main character's goal and decide what happens after the opening.
`;

    case "continue":
      return `
➡️ STORY CONTINUATION

Your supplied text or idea:
${subject}

Possible next scene:

The moment seemed ordinary at first. Then something happened that nobody expected.

${chooseRandom(openings)}

The characters now have a new problem to solve. Their next decision could change everything.

CONTINUITY CHECK:
• Keep existing character names and personalities.
• Preserve the world's established rules.
• Remember important events from earlier chapters.
• Avoid changing facts that your story has already established.

NEXT:
Paste the last part of your story and add what you want to happen next for a more connected continuation.
`;

    case "expand":
      return `
📚 CHAPTER EXPANDER

Chapter title: ${title}

Your starting idea:
${subject}

CHAPTER STRUCTURE

1. Opening scene
Introduce the setting and show what the characters are doing.

2. First development
Something interrupts their plans and creates a new question.

3. Character moment
Give the reader a chance to understand what the characters think and feel.

4. Main event
Introduce an important discovery, challenge or confrontation.

5. Complication
Something makes the situation more difficult.

6. Chapter ending
Finish with a surprising discovery or an unanswered question.

EXPANSION TIP:
Give each scene a purpose. Let characters make choices rather than simply describing events.
`;

    case "character":
      return `
🧙 CHARACTER CREATOR

Name: ${chooseRandom(names)}
Story: ${title}
Genre: ${genre}

Personality:
Curious, determined, imaginative and occasionally impulsive.

Strengths:
• Creative problem-solving
• Loyalty to friends
• Courage when it matters

Weaknesses:
• Sometimes acts before thinking.
• Finds it difficult to ask for help.
• Can become distracted by mysteries.

Possible ability:
The ability to sense hidden connections between people, objects and places.

Character goal:
Discover the truth about ${subject}.

Character question:
What is the one thing this character is afraid of losing?
`;

    case "villain":
      return `
🦹 VILLAIN CREATOR

Villain concept: The Keeper of Secrets

Genre: ${genre}
Story connection: ${subject}

Personality:
Calm, intelligent, mysterious and extremely patient.

Motivation:
They believe the world needs to change, but their methods create conflict.

Special ability:
They can conceal information and create convincing illusions.

Weakness:
They underestimate the importance of trust and friendship.

Secret:
Their connection to the main characters is much older than anyone realises.

VILLAIN QUESTION:
Do you want your villain to become an enemy, a reluctant ally or someone whose motives are difficult to understand?
`;

    case "relationships":
      return `
💞 CHARACTER RELATIONSHIP BUILDER

Story: ${title}

Create a relationship network:

1. Main character
The centre of the relationship network.

2. Best friend
Someone who understands the main character but sometimes disagrees with them.

3. Rival
A character who challenges the main character and pushes them to improve.

4. Mentor
Someone who offers guidance but has their own secrets.

5. Family connection
A relative whose history affects the main character's journey.

6. Unexpected ally
Someone who initially appears unhelpful but becomes important.

RELATIONSHIP DEVELOPMENT:
• Give each connection a reason to exist.
• Include disagreements and shared experiences.
• Let relationships change naturally.
• Give every character their own goals.

Your idea:
${subject}

Add your character names to turn this into your own relationship map.
`;

    case "backstory":
      return `
📜 CHARACTER BACKSTORY BUILDER

Character idea:
${subject}

BACKSTORY STRUCTURE

Early life:
Where did the character grow up? What was their world like?

Important memory:
What experience shaped their personality?

Big change:
What event changed the direction of their life?

Personal motivation:
What do they want more than anything?

Hidden detail:
What important fact do they keep private?

Present-day impact:
How does their history affect their decisions now?

BACKSTORY TIP:
A character's past should help explain their choices without deciding their entire future.
`;

    case "world":
      return `
🌍 WORLD BUILDER

World name: ${title}
Genre: ${genre}

Location:
${chooseRandom(settings)}

World features:
• Several unique regions.
• Different cultures and traditions.
• A history that affects the present.
• Hidden places waiting to be discovered.
• A special natural or magical phenomenon.

Possible magic system:
Magic comes from ancient symbols that respond to the intentions of their users.

World conflict:
Different groups disagree about how the world's most powerful resource should be protected.

Your starting idea:
${subject}

WORLD-BUILDING QUESTIONS:
1. What makes this world different?
2. Who lives here?
3. What rules must everyone follow?
4. What mystery has not yet been solved?
`;

    case "manga":
      return `
🎨 MANGA SCRIPTWRITER

Title: ${title}
Genre: ${genre}

PAGE 1

Panel 1:
Wide establishing shot showing the setting.

Panel 2:
Introduce the main character.

Panel 3:
Show the character noticing something unusual.

Panel 4:
Close-up of their reaction.

Panel 5:
A mysterious event interrupts the scene.

PAGE 2

Panel 1:
The character investigates.

Panel 2:
A new character appears.

Panel 3:
Dialogue reveals a clue.

Panel 4:
The situation becomes more complicated.

Panel 5:
End the page with a dramatic reveal.

YOUR IDEA:
${subject}

Remember to decide panel sizes, camera angles and speech bubbles when designing the actual page.
`;

    case "anime":
      return `
🎬 ANIME EPISODE CREATOR

Episode title: ${title}
Genre: ${genre}

Opening:
Introduce the setting and the characters.

Scene 1:
Show the main character's current situation.

Scene 2:
Introduce an unexpected event.

Scene 3:
Allow the characters to discuss the problem.

Scene 4:
Reveal an important discovery.

Scene 5:
Create a moment of tension or excitement.

Final scene:
End with a question or reveal that encourages viewers to continue.

Episode idea:
${subject}

PRODUCTION NOTES:
• Plan character expressions.
• Decide camera movements.
• Add background sounds.
• Plan dialogue and subtitles.
• Consider the episode's pacing.
`;

    case "dialogue":
      return `
💬 DIALOGUE CREATOR

Scene: ${subject}

Character A:
"I don't think this is what we expected."

Character B:
"Then perhaps we should find out what we're really dealing with."

Character A:
"And what if the answer is worse than the mystery?"

Character B:
"At least we'd finally know the truth."

DIALOGUE TIPS:
• Give each character a recognisable speaking style.
• Avoid making everyone sound the same.
• Use pauses and reactions.
• Let conversations reveal personality.
• Give each line a purpose.

Try adding your character names and their personalities to create more specific dialogue.
`;

    case "plot":
      return `
⚡ PLOT TWIST GENERATOR

Story: ${title}
Genre: ${genre}

Your story idea:
${subject}

POSSIBLE PLOT TWIST:
${chooseRandom(twists)}

Three ways to develop it:

1. Foreshadow the twist through small clues.
2. Let the characters discover the truth at different times.
3. Make the revelation change their next decision.

ALTERNATIVE TWISTS:
• A missing character has been leaving clues.
• An old object has a completely different purpose.
• Two characters share an unexpected connection.

Remember: a good twist surprises the reader while still making sense.
`;

    case "improve":
      return `
✨ WRITING IMPROVER

Your original writing or idea:
${subject}

WAYS TO DEVELOP IT

1. Clarity
Make sure readers understand what is happening.

2. Description
Add details that help readers imagine the setting.

3. Character voice
Make each character sound different.

4. Pacing
Balance action, dialogue and quieter moments.

5. Emotion
Show how events affect the characters through their choices and reactions.

6. Structure
Make sure each scene connects to the next.

REVISION EXERCISE:
Choose one paragraph and see whether you can make its meaning clearer without losing your own writing style.

Note: This template gives writing guidance. It does not automatically rewrite or understand your entire text like a connected AI model.
`;

    case "memory":
      return `
🧠 STORY MEMORY / STORY BIBLE

Your note has been saved!

PROJECT TITLE:
${title}

ALL YOUR SAVED STORY NOTES:

${formatStoryMemory()}

STORY MEMORY REMINDERS:
• Add character names, personalities and goals.
• Record important relationships.
• Save your world's rules.
• Keep track of important events.
• Record mysteries and unanswered questions.

Your notes are saved in this browser.
`;

    case "chapter":
      return `
📖 STORY CHAPTER PLANNER

Chapter title: ${title}

Opening:
Establish where the characters are and what they want.

Development:
Introduce an obstacle or discovery.

Character moment:
Show how the characters respond.

Climax:
Bring the chapter's main conflict to its most important moment.

Ending:
Leave the reader with a reason to continue.

Starting idea:
${subject}
`;

    case "idea":
    default:
      return `
💡 IDEA GENERATOR

Here is a new ${genre.toLowerCase()} idea:

Title: ${title}

Idea:
A group of unexpected companions discovers ${chooseRandom(settings)}.

Their adventure begins when ${chooseRandom(openings).toLowerCase()}

Possible complication:
${chooseRandom(twists)}

Your starting point:
${subject}

IDEA CHALLENGE:
Choose one character, one unusual setting and one mystery. Connect all three into an original story.
`;
  }
}

// =============================================
// INKWAVE STORY MEMORY SAVING SYSTEM
// =============================================

function getStoryMemoryStorageKey() {
  const savedAccount = localStorage.getItem(ACCOUNT_KEY);

  if (savedAccount) {
    try {
      const user = JSON.parse(savedAccount);

      if (user.username) {
        return "inkverseStoryMemory_" + user.username.toLowerCase();
      }
    } catch (error) {
      console.error("Could not identify the account.");
    }
  }

  return "inkverseStoryMemory_guest";
}

function loadStoryMemory() {
  const key = getStoryMemoryStorageKey();

  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function saveStoryMemory(note) {
  const key = getStoryMemoryStorageKey();
  const memories = loadStoryMemory();

  memories.push({
    note: note,
    savedAt: new Date().toLocaleString()
  });

  localStorage.setItem(key, JSON.stringify(memories));

  return memories;
}

function formatStoryMemory() {
  const memories = loadStoryMemory();

  if (memories.length === 0) {
    return "No story notes have been saved yet.";
  }

  return memories.map((memory, index) => {
    return (
      "NOTE " + (index + 1) + "\n" +
      "Saved: " + memory.savedAt + "\n" +
      memory.note
    );
  }).join("\n\n--------------------\n\n");
}

// =============================================
// INKWAVE CHAT FUNCTIONS
// =============================================

function addInkWaveMessage(message, sender) {
  const chat = document.getElementById("inkwave-chat");

  if (!chat) return;

  const messageBox = document.createElement("div");

  messageBox.className = "inkwave-message " +
    (sender === "user" ? "user-message" : "assistant-message");

  const heading = document.createElement("strong");
  heading.textContent = sender === "user" ? "You" : "🌊 INKWAVE";

  const paragraph = document.createElement("p");
  paragraph.textContent = message;

  messageBox.appendChild(heading);
  messageBox.appendChild(paragraph);

  chat.appendChild(messageBox);
  chat.scrollTop = chat.scrollHeight;
}

function selectInkWaveTask(task) {
  const selector = document.getElementById("inkwave-task");
  const prompt = document.getElementById("inkwave-prompt");

  if (selector) {
    selector.value = task;
  }

  if (prompt) {
    prompt.focus();
    prompt.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}

function sendInkWaveMessage() {
  const taskElement = document.getElementById("inkwave-task");
  const genreElement = document.getElementById("inkwave-genre");
  const promptElement = document.getElementById("inkwave-prompt");

  if (!taskElement || !genreElement || !promptElement) return;

  const task = taskElement.value;
  const genre = genreElement.value;
  const prompt = promptElement.value.trim();

  if (!prompt) {
    promptElement.focus();
    promptElement.placeholder = "Please write an idea or message first...";
    return;
  }

  addInkWaveMessage(prompt, "user");

  let response;

  if (task === "memory") {
    try {
      saveStoryMemory(prompt);
      response = generateInkWaveContent(task, genre, prompt);
    } catch (error) {
      response = "Sorry! Your note could not be saved. Please try again.";
      console.error("Story Memory saving error:", error);
    }
  } else {
    response = generateInkWaveContent(task, genre, prompt);
  }

  addInkWaveMessage(response, "assistant");

  const responseBox = document.getElementById("inkwave-response");

  if (responseBox) {
    responseBox.textContent = response;
  }

  promptElement.value = "";
  promptElement.focus();
}

function clearInkWaveChat() {
  const chat = document.getElementById("inkwave-chat");
  const response = document.getElementById("inkwave-response");

  if (chat) {
    chat.innerHTML = "";

    addInkWaveMessage(
      "Hello, Creator! What shall we imagine today? Choose any of the creative tools and let's get started!",
      "assistant"
    );
  }

  if (response) {
    response.textContent = "Your creative conversation will appear above.";
  }
}

function setupInkWave() {
  const sendButton = document.getElementById("inkwave-create");
  const clearButton = document.getElementById("inkwave-clear");
  const prompt = document.getElementById("inkwave-prompt");

  if (sendButton) {
    sendButton.addEventListener("click", sendInkWaveMessage);
  }

  if (clearButton) {
    clearButton.addEventListener("click", clearInkWaveChat);
  }

  if (prompt) {
    prompt.addEventListener("keydown", function(event) {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        sendInkWaveMessage();
      }
    });
  }
}

// =============================================
// ACCESSIBILITY
// =============================================

let currentTextSize = 16;

function readPage() {
  if (!("speechSynthesis" in window)) {
    alert("Read aloud is not supported in this browser.");
    return;
  }

  stopReading();

  const main = document.querySelector("main");

  if (!main) return;

  const text = main.innerText;

  const speech = new SpeechSynthesisUtterance(text);
  speech.rate = 1;
  speech.pitch = 1;

  window.speechSynthesis.speak(speech);
}

function stopReading() {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
  }
}

function changeTextSize(amount) {
  currentTextSize += amount;

  currentTextSize = Math.max(12, Math.min(30, currentTextSize));

  document.documentElement.style.fontSize = currentTextSize + "px";
}

function toggleGlobalAccessibility(setting) {
  const enabled = document.body.classList.toggle(setting);

  localStorage.setItem("inkverse-" + setting, enabled ? "true" : "false");
}

function loadAccessibilitySettings() {
  const settings = [
    "highContrast",
    "calmMode",
    "dyslexiaMode",
    "largeText"
  ];

  settings.forEach(setting => {
    if (localStorage.getItem("inkverse-" + setting) === "true") {
      document.body.classList.add(setting);
    }
  });
}

// =============================================
// START INKVERSE
// =============================================

document.addEventListener("DOMContentLoaded", function() {
  setupSignup();
  setupInkWave();
  loadAccessibilitySettings();

  const session = localStorage.getItem(SESSION_KEY);
  const savedAccount = localStorage.getItem(ACCOUNT_KEY);

  if (session === "active" && savedAccount) {
    try {
      const user = JSON.parse(savedAccount);
      showPersonalDashboard(user);
    } catch (error) {
      localStorage.removeItem(SESSION_KEY);
      showPublicPage();
    }
  } else {
    showPublicPage();
  }
});
// ==========================================
// INKVERSE - CREATIVE STUDIOS
// ==========================================

const creativeStudioInfo = {
  drawing: {
    title: "✏️ Drawing & Art Studio",
    description: "Draw, paint, sketch and create original artwork."
  },
  manga: {
    title: "📖 Manga Studio",
    description: "Create manga pages, chapters and volumes."
  },
  webtoon: {
    title: "🌸 Manhwa & Webtoon Studio",
    description: "Create colourful vertical-scrolling comics."
  },
  novel: {
    title: "📚 Novel & Book Studio",
    description: "Write novels, books and interactive stories."
  },
  comic: {
    title: "💥 Comic Studio",
    description: "Create comic strips and graphic novels."
  },
  characters: {
    title: "🧑‍🎨 Character Design Studio",
    description: "Design characters, outfits and expressions."
  },
  animation: {
    title: "🎬 Anime & Animation Studio",
    description: "Create animated scenes and episodes."
  },
  video: {
    title: "🎥 Film & Video Studio",
    description: "Create films, videos and productions."
  },
  music: {
    title: "🎵 Music & Sound Studio",
    description: "Create music and sound effects."
  },
  voice: {
    title: "🎙️ Voice Acting Studio",
    description: "Create character dialogue and voice recordings."
  },
  worlds: {
    title: "🌍 World Building Studio",
    description: "Build kingdoms, planets and fictional universes."
  },
  games: {
    title: "🎮 Game Creation Studio",
    description: "Design games, characters and game worlds."
  },
  poetry: {
    title: "📝 Poetry & Writing Studio",
    description: "Write poems and creative pieces."
  },
  storyboard: {
    title: "🎞️ Storyboarding Studio",
    description: "Plan scenes, panels and camera movements."
  },
  "3d": {
    title: "🧊 3D Art Studio",
    description: "Explore 3D characters, objects and environments."
  }
};

function openCreativeStudio(studioName) {
  const studio = creativeStudioInfo[studioName];

  if (!studio) {
    alert("Sorry! This studio could not be found.");
    return;
  }

  let workspace = document.getElementById(
    "creative-studio-workspace"
  );

  if (!workspace) {
    workspace = document.createElement("section");
    workspace.id = "creative-studio-workspace";
    workspace.className = "creative-studio-workspace";

    const studiosPage = document.getElementById(
      "creative-studios"
    );

    if (!studiosPage) return;

    studiosPage.appendChild(workspace);
  }

  workspace.innerHTML = "";

  const heading = document.createElement("h2");
  heading.textContent = studio.title;

  const description = document.createElement("p");
  description.textContent = studio.description;

  const message = document.createElement("p");
  message.textContent =
    "Welcome to your studio! Your creative workspace is being built. More tools will be added here.";

  const backButton = document.createElement("button");
  backButton.textContent = "← Back to Creative Studios";

  backButton.addEventListener("click", () => {
    workspace.remove();
    document.getElementById("creative-studios")
      ?.scrollIntoView({ behavior: "smooth" });
  });

  workspace.appendChild(heading);
  workspace.appendChild(description);
  workspace.appendChild(message);
  workspace.appendChild(backButton);

  workspace.scrollIntoView({ behavior: "smooth" });
}
// INKVERSE - UPLOAD CENTRE
// ==========================================

const UPLOAD_DATABASE = "INKVERSE_Uploads";
const UPLOAD_STORE = "creativeFiles";

// Open the upload database
function openUploadDatabase() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(UPLOAD_DATABASE, 1);

    request.onupgradeneeded = function () {
      const database = request.result;

      if (!database.objectStoreNames.contains(UPLOAD_STORE)) {
        database.createObjectStore(UPLOAD_STORE, {
          keyPath: "id",
          autoIncrement: true
        });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

// Upload selected files
async function uploadCreativeFiles() {
  const input = document.getElementById("creative-file-upload");

  if (!input || input.files.length === 0) {
    alert("Please choose some files first!");
    return;
  }

  try {
    const database = await openUploadDatabase();

    for (const file of input.files) {
      if (file.size > 25 * 1024 * 1024) {
        alert(file.name + " is too large. The limit is 25 MB per file.");
        continue;
      }

      const transaction = database.transaction(
        UPLOAD_STORE,
        "readwrite"
      );

      transaction.objectStore(UPLOAD_STORE).add({
        name: file.name,
        type: file.type,
        size: file.size,
        file: file,
        uploadedAt: new Date().toISOString()
      });

      await new Promise((resolve, reject) => {
        transaction.oncomplete = resolve;
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error);
      });
    }

    database.close();
    input.value = "";

    await displayUploadedCreations();

    alert("Your upload is complete!");

  } catch (error) {
    console.error("Upload error:", error);
    alert("The upload could not be completed. Please try again.");
  }
}

// Display uploaded files
async function displayUploadedCreations() {
  const container = document.getElementById(
    "uploaded-creative-files"
  );

  if (!container) return;

  try {
    const database = await openUploadDatabase();

    const transaction = database.transaction(
      UPLOAD_STORE,
      "readonly"
    );

    const request = transaction.objectStore(
      UPLOAD_STORE
    ).getAll();

    const files = await new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });

    database.close();
    container.innerHTML = "";

    if (files.length === 0) {
      container.textContent =
        "Your uploaded creations will appear here.";
      return;
    }

    files.forEach(item => {
      const card = document.createElement("div");
      card.className = "uploaded-file-card";

      const name = document.createElement("h3");
      name.textContent = item.name;

      const preview = document.createElement("div");

      if (item.type.startsWith("image/")) {
        const image = document.createElement("img");
        image.src = URL.createObjectURL(item.file);
        image.alt = item.name;
        image.style.maxWidth = "220px";
        image.style.maxHeight = "220px";
        image.style.objectFit = "contain";
        preview.appendChild(image);

      } else if (item.type.startsWith("audio/")) {
        const audio = document.createElement("audio");
        audio.controls = true;
        audio.src = URL.createObjectURL(item.file);
        preview.appendChild(audio);

      } else if (item.type.startsWith("video/")) {
        const video = document.createElement("video");
        video.controls = true;
        video.src = URL.createObjectURL(item.file);
        video.style.maxWidth = "240px";
        preview.appendChild(video);

      } else {
        const description = document.createElement("p");
        description.textContent =
          "📁 " + item.type + " file";
        preview.appendChild(description);
      }

      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete Upload";

      deleteButton.addEventListener("click", () => {
        deleteUploadedCreation(item.id);
      });

      card.appendChild(name);
      card.appendChild(preview);
      card.appendChild(deleteButton);

      container.appendChild(card);
    });

  } catch (error) {
    console.error("Could not display uploads:", error);
    container.textContent = "Could not load your uploads.";
  }
}

// Delete an uploaded file
async function deleteUploadedCreation(fileId) {
  if (!confirm("Delete this uploaded file?")) return;

  try {
    const database = await openUploadDatabase();

    const transaction = database.transaction(
      UPLOAD_STORE,
      "readwrite"
    );

    transaction.objectStore(UPLOAD_STORE).delete(fileId);

    await new Promise((resolve, reject) => {
      transaction.oncomplete = resolve;
      transaction.onerror = () => reject(transaction.error);
    });

    database.close();

    await displayUploadedCreations();

  } catch (error) {
    console.error("Could not delete upload:", error);
    alert("Could not delete this file.");
  }
}

// Load saved uploads when INKVERSE opens
document.addEventListener("DOMContentLoaded", () => {
  displayUploadedCreations();
});
// =============================================
// INKVERSE - PAGE NAVIGATION SYSTEM
// =============================================

function showPage(pageId) {
  const allSections = document.querySelectorAll(".page-section");

  allSections.forEach(section => {
    section.style.display = "none";
  });

  const selectedPage = document.getElementById(pageId);

  if (selectedPage) {
    selectedPage.style.display = "block";
    selectedPage.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  } else {
    console.warn("INKVERSE page not found:", pageId);
  }

  // Update active sidebar link
  const allLinks = document.querySelectorAll(
    ".sidebar a, .sidebar-nav a, nav a"
  );

  allLinks.forEach(link => {
    const destination = link.getAttribute("href");

    if (destination === "#" + pageId) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// Connect sidebar links to page navigation
document.addEventListener("DOMContentLoaded", function() {
  const navigationLinks = document.querySelectorAll(
    'a[href^="#"]'
  );

  navigationLinks.forEach(link => {
    link.addEventListener("click", function(event) {
      const pageId = this.getAttribute("href").substring(1);
      const target = document.getElementById(pageId);

      if (target && target.classList.contains("page-section")) {
        event.preventDefault();
        showPage(pageId);
      }
    });
  });
});
// INKVERSE NAVIGATION FIX
function go(pageId) {
    showPage(pageId);
}
