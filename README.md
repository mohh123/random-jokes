# Random Jokes App

A simple full-stack web app built with **Node.js**, **Express**, and **SQLite**.  
It imports jokes from the [Official Joke API](https://github.com/15Dkatz/official_joke_api) JSON file and displays them one at a time in a clean UI.

---

##  Features
- Imports 300+ jokes from the official API’s JSON file
- Displays one random joke at a time
- Click to reveal the punchline
- Click again to show another random joke
- Lightweight, local SQLite database
- Works locally or on Replit

---

##  Setup (Local or Replit)

### Install dependencies
```bash
npm install
npm run seed
npm start
---

##  Reseed (Optional)
If you want to refresh the jokes database:

```bash
npm run reset

random-jokes/
├─ package.json
├─ server.js
├─ seed.js
├─ db.js
├─ jokes.db
├─ .replit
├─ README.md
└─ public/
   ├─ index.html
   ├─ app.js
   └─ styles.css
##  Bonus Features

###  Next Joke Button
A **Next Joke** button allows you to skip straight to another random joke without clicking the card again.

###  Smooth Animations
Each setup and punchline fades in and out smoothly, adding polish to the user experience.

###  Dark / Light Mode Toggle
A simple toggle lets you switch between **dark** and **light** themes.  
Your preference is saved in your browser using `localStorage`.

---

##  Accessibility
- Fully keyboard-accessible (press **Enter** or **Space** to reveal)
- ARIA labels for screen readers
- High-contrast, responsive design

---

##  Troubleshooting

| Problem | Solution |
|----------|-----------|
| `EADDRINUSE: address already in use` | Stop the previous process (`Ctrl+C` or click Stop in Replit) or change the port in `server.js`. |
| `Error: No jokes found` | Run `npm run seed` again to import data. |
| `Error: fetch is not defined` | Run `npm install node-fetch`. |

---

##  Technologies
- **Backend:** Node.js, Express  
- **Database:** SQLite (`better-sqlite3`)  
- **Frontend:** HTML, CSS, JavaScript  
- **Deployment:** Replit / Localhost  

---

##  Data Source
All jokes are imported from the open-source  
[Official Joke API](https://github.com/15Dkatz/official_joke_api/blob/master/jokes/index.json).

---

##  Author
**Mohh123**  
Built as part of a Full Stack Developer coding challenge.

---

##  License
MIT License © 2025 Mohh123
