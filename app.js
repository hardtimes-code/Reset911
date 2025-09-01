import { playBreathingExercise } from "./components/ResetModule.js";
import { loadPrompts, getRandomPrompt, saveEntry } from "./components/JournalModule.js";
import { trackMood, loadDashboard } from "./components/BurnoutTracker.js";

document.addEventListener("DOMContentLoaded", async () => {
  await loadPrompts();
  document.getElementById("prompt").innerText = getRandomPrompt();

  document.getElementById("breathingBtn").addEventListener("click", playBreathingExercise);
  document.getElementById("saveEntryBtn").addEventListener("click", saveEntry);
  document.getElementById("trackMoodBtn").addEventListener("click", trackMood);
  document.getElementById("loadDashboardBtn").addEventListener("click", loadDashboard);
});
