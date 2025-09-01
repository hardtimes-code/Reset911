export function trackMood() {
  const mood = document.getElementById("mood").value;
  if (!mood || mood.trim() === "") {
    alert("Please enter a valid mood.");
    return;
  }
  const timestamp = new Date().toISOString();
  localStorage.setItem(`mood-${timestamp}`, mood);
  alert("Mood tracked.");
}

export function loadDashboard() {
  const entriesDiv = document.getElementById("entries");
  const moodsDiv = document.getElementById("moods");
  const filterDate = document.getElementById("filterDate").value;

  entriesDiv.innerHTML = "<h3>Journal Entries</h3>";
  moodsDiv.innerHTML = "<h3>Mood Logs</h3>";

  for (let key in localStorage) {
    if (key.startsWith("journal-")) {
      const { entry, timestamp } = JSON.parse(localStorage.getItem(key));
      const entryDate = new Date(timestamp).toISOString().split("T")[0];

      if (!filterDate || entryDate === filterDate) {
        const p = document.createElement("p");
        p.innerHTML = `<strong>${new Date(timestamp).toLocaleString()}:</strong> ${entry}`;
        entriesDiv.appendChild(p);
      }
    }

    if (key.startsWith("mood-")) {
      const mood = localStorage.getItem(key);
      const moodTimestamp = key.split("mood-")[1];
      const moodDate = moodTimestamp.split("T")[0];

      if (!filterDate || moodDate === filterDate) {
        const p = document.createElement("p");
        p.innerHTML = `<strong>${new Date(moodTimestamp).toLocaleString()}:</strong> ${mood}`;
        moodsDiv.appendChild(p);
      }
    }
  }
}

