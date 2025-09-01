# Reset911

**Reset911** is a mental health support app designed for 911 dispatchers. It provides quick reset tools, trauma-informed journaling prompts, and burnout tracking—all in a privacy-first, modular web app.

---

## 🚨 Why It Matters

911 dispatchers face intense emotional stress daily. Reset911 helps them:
- Reset quickly after high-stress calls
- Reflect through guided journaling
- Track burnout symptoms over time
- Maintain privacy with local data storage

---

## 🛠️ Tech Stack

- **HTML/CSS/JavaScript** (Vanilla)
- **Modular JS** via ES6 `import/export`
- **LocalStorage** for journaling and mood tracking
- **JSON** for dynamic prompt loading

---

## 📁 File Structure
Reset911/
|-index.html
|-style.css
|-app.js
|-components/
  |-ResetModule.js
  |-JournalModule.js
  |-BurnoutTracker.js
|-data/
  |-prompts.json

## 🚀 How to Run Locally

1. Clone the repo:
   ```bash
   git clone https://github.com/hardtimes-code/Reset911.git
   cd Reset911
2. Open index.html in your browser

📊 Features
🧘 Breathing Reset: Guided breathing prompt

📓 Journaling: Trauma-informed prompts + local save

📈 Burnout Tracker: Mood logging with timestamp

📁 Dashboard: View entries and filter by date

🧠 Future Enhancements
Mood trend visualization (charts)

Prompt categories (burnout, resilience, shift reflection)

Secure cloud sync (opt-in)

Mobile-first UI and accessibility upgrades

🔒 Privacy First
All data is stored locally in the browser. No accounts, no tracking, no external sync unless explicitly added.

🤝 Contributing
Pull requests are welcome. For major changes, please open an issue first to discuss what you’d like to change.

📄 License
MIT License. See LICENSE file for details.
