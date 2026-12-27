// ==========================================
// INKVERSE — STORY MEMORY MANAGER
// ==========================================

const MEMORY_ACCOUNT_KEY = "inkverseDemoAccount";

const MEMORY_CATEGORIES = [
  "General",
  "Characters",
  "Worlds",
  "Plot",
  "Relationships",
  "Chapters",
  "Dialogue",
  "Ideas",
  "Manga",
  "Anime",
  "Webtoons",
  "Comics",
  "Backstories",
  "Locations",
  "Powers and Abilities",
  "Important Events"
];

// ==========================================
// ACCOUNT STORAGE
// ==========================================

function getMemoryStorageKey() {
  try {
    const account = JSON.parse(
      localStorage.getItem(MEMORY_ACCOUNT_KEY)
    );

    if (account && account.username) {
      return "inkverseStoryMemory_" +
        account.username.toLowerCase();
    }
  } catch (error) {
    console.log("Could not read account.");
  }

  return "inkverseStoryMemory_guest";
}

// ==========================================
// LOAD MEMORY NOTES
// ==========================================

function getAllMemoryNotes() {
  const key = getMemoryStorageKey();

  try {
    const notes = JSON.parse(
      localStorage.getItem(key) || "[]"
    );

    if (!Array.isArray(notes)) return [];

    let changed = false;

    notes.forEach(note => {
      if (!note.id) {
        note.id = Date.now() + Math.random();
        changed = true;
      }

      if (!note.category ||
          !MEMORY_CATEGORIES.includes(note.category)) {
        note.category = "General";
        changed = true;
      }

      if (!note.savedAt) {
        note.savedAt = new Date().toISOString();
        changed = true;
      }
    });

    if (changed) {
      localStorage.setItem(key, JSON.stringify(notes));
    }

    return notes;
  } catch (error) {
    return [];
  }
}

// ==========================================
// SAVE MEMORY NOTES
// ==========================================

function saveMemoryNote(note, category = "General") {
  if (typeof note !== "string" || !note.trim()) {
    return false;
  }

  const notes = getAllMemoryNotes();

  const newNote = {
    id: Date.now() + Math.random(),
    note: note.trim(),
    category: MEMORY_CATEGORIES.includes(category)
      ? category
      : "General",
    savedAt: new Date().toISOString(),
    updatedAt: null
  };

  notes.push(newNote);

  localStorage.setItem(
    getMemoryStorageKey(),
    JSON.stringify(notes)
  );

  refreshMemorySystem();

  return newNote;
}

// ==========================================
// REFRESH MEMORY SYSTEM
// ==========================================

function refreshMemorySystem() {
  showMemoryNotes();
  renderMemoryInCreations();
}

// ==========================================
// DISPLAY STORY MEMORY
// ==========================================

function showMemoryNotes() {
  const container = document.getElementById("memory-notes");
  const categorySelect = document.getElementById("memory-category");
  const searchInput = document.getElementById("memory-search");

  if (!container) return;

  const selectedCategory = categorySelect
    ? categorySelect.value
    : "All";

  const searchText = searchInput
    ? searchInput.value.toLowerCase().trim()
    : "";

  let notes = getAllMemoryNotes();

  if (selectedCategory !== "All") {
    notes = notes.filter(
      note => note.category === selectedCategory
    );
  }

  if (searchText) {
    notes = notes.filter(note =>
      note.note.toLowerCase().includes(searchText) ||
      note.category.toLowerCase().includes(searchText)
    );
  }

  container.innerHTML = "";

  if (notes.length === 0) {
    const empty = document.createElement("p");

    empty.textContent = searchText
      ? "No memories match your search."
      : "No saved notes in this category yet.";

    container.appendChild(empty);
    return;
  }

  notes.slice().reverse().forEach(note => {
    const card = document.createElement("div");
    card.className = "memory-note-card";

    const heading = document.createElement("h3");
    heading.textContent = "✨ " + note.category;

    const content = document.createElement("p");
    content.textContent = note.note;

    const date = document.createElement("small");
    date.textContent = "Saved: " +
      new Date(note.savedAt).toLocaleString();

    const categoryLabel = document.createElement("label");
    categoryLabel.textContent = "Move to category:";

    const categoryPicker = document.createElement("select");

    MEMORY_CATEGORIES.forEach(category => {
      const option = document.createElement("option");

      option.value = category;
      option.textContent = category;
      option.selected = category === note.category;

      categoryPicker.appendChild(option);
    });

    categoryPicker.addEventListener("change", () => {
      changeMemoryCategory(note.id, categoryPicker.value);
    });

    const editButton = document.createElement("button");
    editButton.textContent = "✏️ Edit";

    editButton.addEventListener("click", () => {
      editMemoryNote(note.id);
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "🗑️ Delete";

    deleteButton.addEventListener("click", () => {
      deleteMemoryNote(note.id);
    });

    card.appendChild(heading);
    card.appendChild(content);
    card.appendChild(date);
    card.appendChild(categoryLabel);
    card.appendChild(categoryPicker);
    card.appendChild(editButton);
    card.appendChild(deleteButton);

    container.appendChild(card);
  });
}

// ==========================================
// EDIT MEMORY NOTE
// ==========================================

function editMemoryNote(noteId) {
  const notes = getAllMemoryNotes();

  const note = notes.find(
    item => String(item.id) === String(noteId)
  );

  if (!note) return;

  const updatedText = prompt(
    "Edit your saved story memory:",
    note.note
  );

  if (updatedText === null) return;

  if (!updatedText.trim()) {
    alert("Your memory cannot be empty.");
    return;
  }

  note.note = updatedText.trim();
  note.updatedAt = new Date().toISOString();

  localStorage.setItem(
    getMemoryStorageKey(),
    JSON.stringify(notes)
  );

  refreshMemorySystem();
}

// ==========================================
// CHANGE NOTE CATEGORY
// ==========================================

function changeMemoryCategory(noteId, newCategory) {
  if (!MEMORY_CATEGORIES.includes(newCategory)) return;

  const notes = getAllMemoryNotes();

  const note = notes.find(
    item => String(item.id) === String(noteId)
  );

  if (!note) return;

  note.category = newCategory;
  note.updatedAt = new Date().toISOString();

  localStorage.setItem(
    getMemoryStorageKey(),
    JSON.stringify(notes)
  );

  refreshMemorySystem();
}

// ==========================================
// ORGANISE NOTES
// ==========================================

function organiseMemoryNotes(category) {
  return getAllMemoryNotes().filter(
    note => note.category === category
  );
}

// ==========================================
// SEARCH MEMORY
// ==========================================

function searchMemoryNotes(searchText) {
  const query = String(searchText || "")
    .toLowerCase()
    .trim();

  if (!query) return getAllMemoryNotes();

  return getAllMemoryNotes().filter(note =>
    note.note.toLowerCase().includes(query) ||
    note.category.toLowerCase().includes(query)
  );
}

// ==========================================
// DELETE ONE NOTE
// ==========================================

function deleteMemoryNote(noteId) {
  const confirmed = confirm(
    "Delete this saved story memory?"
  );

  if (!confirmed) return;

  const notes = getAllMemoryNotes().filter(
    item => String(item.id) !== String(noteId)
  );

  localStorage.setItem(
    getMemoryStorageKey(),
    JSON.stringify(notes)
  );

  refreshMemorySystem();
}

// ==========================================
// DELETE ALL NOTES
// ==========================================

function deleteAllMemoryNotes() {
  const confirmed = confirm(
    "Are you sure you want to delete all your saved story memories?"
  );

  if (!confirmed) return;

  localStorage.setItem(
    getMemoryStorageKey(),
    JSON.stringify([])
  );

  refreshMemorySystem();
}

// ==========================================
// MY CREATIONS — MEMORY CONNECTION
// ==========================================

function renderMemoryInCreations() {
  const creationsPage = document.getElementById("my-creations");

  if (!creationsPage) return;

  let preview = document.getElementById(
    "my-creations-memory-preview"
  );

  if (!preview) {
    preview = document.createElement("div");

    preview.id = "my-creations-memory-preview";
    preview.className = "memory-preview";

    creationsPage.appendChild(preview);
  }

  preview.innerHTML = "";

  const heading = document.createElement("h2");
  heading.textContent = "📚 Your Saved Story Memory";

  const description = document.createElement("p");

  description.textContent =
    "Your saved characters, worlds, plots, ideas and chapters.";

  const notes = getAllMemoryNotes();

  const count = document.createElement("p");

  count.textContent = "✨ Saved memories: " + notes.length;

  preview.appendChild(heading);
  preview.appendChild(description);
  preview.appendChild(count);

  if (notes.length === 0) {
    const empty = document.createElement("p");

    empty.textContent =
      "Your saved story memories will appear here.";

    preview.appendChild(empty);
    return;
  }

  notes.slice().reverse().forEach(note => {
    const card = document.createElement("div");
    card.className = "memory-preview-card";

    const category = document.createElement("h3");

    category.textContent =
      "✨ " + note.category;

    const content = document.createElement("p");
    content.textContent = note.note;

    card.appendChild(category);
    card.appendChild(content);

    preview.appendChild(card);
  });
}

// ==========================================
// INKWAVE MEMORY CONNECTION
// ==========================================

window.INKVERSE_MEMORY = {

  save: saveMemoryNote,

  getAll: getAllMemoryNotes,

  getByCategory: organiseMemoryNotes,

  search: searchMemoryNotes,

  edit: editMemoryNote,

  refresh: refreshMemorySystem,

  getLatest: function(limit = 10) {
    return getAllMemoryNotes()
      .slice()
      .reverse()
      .slice(0, limit);
  },

  getCount: function() {
    return getAllMemoryNotes().length;
  }
};

// ==========================================
// START STORY MEMORY
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

  const categorySelect = document.getElementById(
    "memory-category"
  );

  const searchInput = document.getElementById(
    "memory-search"
  );

  if (categorySelect) {
    categorySelect.addEventListener(
      "change",
      showMemoryNotes
    );
  }

  if (searchInput) {
    searchInput.addEventListener(
      "input",
      showMemoryNotes
    );
  }

  showMemoryNotes();
  renderMemoryInCreations();

});