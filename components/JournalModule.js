let prompts = [];

export async function loadPrompts() {
  try {
    const response = await fetch("./data/prompts.json");
    prompts = await response.json();
  } catch (error) {
    console.error("Failed to load prompts:", error);
    prompts = ["Describe your day.", "What’s on your mind?"];
  }
}

export function getRandomPrompt() {
  if (prompts.length === 0) return "Loading prompts...";
  return prompts[Math.floor(Math.random() * prompts.length)];
}

export function saveEntry() {
  const entry = document.getElementById("entry").value;
  if (!entry || entry.trim() === "") {
    alert("Please enter a valid journal entry.");
    return;
  }
  const timestamp = new Date().toISOString();
  const saved = { entry, timestamp };
  localStorage.setItem(`journal-${timestamp}`, JSON.stringify(saved));
  alert("Entry saved.");
  document.getElementById("entry").value = "";
}

