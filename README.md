# 🎬 MovieTracker

MovieTracker is a premium, feature-rich React web application built with Vite and TMDB (The Movie Database) API. It offers a sleek, glassmorphic dark theme designed to help users search, discover, track, and manage their favorite movies and TV series all in one place.

---

## ✨ Features

- **🔍 Intelligent Multi-Search**: Search for movies and TV series simultaneously. Standardized data schemas translate movie titles/dates and TV show names/air-dates seamlessly into a unified grid.
- **📊 Unified Library Dashboard**: A dedicated space (`My Library`) with tabbed sections for:
  - 🌟 **Favorites**: Quick access to your top picks.
  - 📺 **Watching**: Tracks shows or movies you're currently viewing.
  - 📅 **Plan to Watch**: A clean queue for titles you want to watch later.
  - ✅ **Completed**: History log of finished movies and series.
- **🏷️ Quick Watchlist Controls**: Modify watchlist states (Watching, Planned, Completed) or toggle Favorites directly inside the movie card hover overlay. Card controls prevent event propagation, keeping navigation clean.
- **📋 Single Watchlist Residency**: Enforces tracking hygiene—a title can only reside in *one* watchlist at a time (adding to "Watching" automatically clears it from "Plan to Watch" or "Completed").
- **📈 TV Series Episode Tracker**: Interactive panel on series detail pages that lets you increment/decrement watched episodes (`-1`, `+1`, `+5`) and tracks progress with a dynamic gradient-fill progress bar.
- **⛓️ Chronological franchise Timelines**: View prequel and sequel timelines for movies belonging to a collection (e.g., Avatar, Harry Potter) in release order, with a highlight indicator for the currently active film.
- **💾 Synchronous Local Storage Persistence**: Avoids initial load flash/reset by utilizing synchronous React lazy state initializers to load lists directly on page mounting.
- **💅 Premium Aesthetics**: Pure modern CSS stylesheet styling featuring dark slate layouts, deep crimson highlights, soft shadows, custom-styled scrollbars, and responsiveness for all viewport sizes.

---

## 🛠️ Technology Stack

- **Frontend Core**: React 19 + Vite 8
- **Routing**: React Router DOM v7
- **Styling**: Vanilla CSS (CSS Variables, Flexbox, CSS Grids, Glassmorphism, animations)
- **API Feed**: TMDB API integration

---

## 📂 Project Structure

```text
frontend/
├── src/
│   ├── Component/
│   │   ├── MovieCard.jsx     # Card rendering, hover dropdown, status badges
│   │   └── NavBar.jsx        # Glassmorphic top navigation bar
│   ├── Pages/
│   │   ├── Home.jsx          # Search and trending landing dashboard
│   │   ├── MyLibrary.jsx     # Tabbed library dashboard
│   │   └── Details.jsx       # Media details, TV tracker, sequel collections
│   ├── contexts/
│   │   └── MovieContext.jsx  # Watchlist states and local storage persistence
│   ├── css/
│   │   ├── App.css           # Global shell sizing
│   │   ├── index.css         # Styling system theme tokens and variables
│   │   ├── Navbar.css        # Header styles
│   │   ├── MovieCard.css     # Hover controls and badges
│   │   ├── Home.css          # Search input and dashboard headings
│   │   ├── MyLibrary.css     # Tab elements and empty states
│   │   └── Details.css       # Details layout, timeline, and TV progress panel
│   ├── services/
│   │   └── api.js            # TMDB fetch wrappers (credits, collections, tv details)
│   ├── App.jsx               # Routes configuration
│   └── main.jsx              # App entry point
├── package.json              # Script runners and dependencies
└── vite.config.js            # Vite configuration
```

---

## 🚀 Getting Started

### 📋 Prerequisites
Make sure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### ⚙️ Installation
1. Clone or copy the repository files.
2. Navigate to the `frontend` folder:
   ```bash
   cd frontend
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### 💻 Running the App
Start the local development server:
```bash
npm run dev
```
Open your browser and navigate to the address shown in the terminal (usually `http://localhost:5173`).

### 📦 Building for Production
To build the application for deployment:
```bash
npm run build
```
This compiles assets into a optimized, production-ready `dist` folder.

---

## 🔑 TMDB API Configuration
The application calls the TMDB API to populate media data. The developer API key is configured inside [api.js](file:///f:/NewStart/MOVIE-list/frontend/src/services/api.js):
```javascript
const API_KEY = '9d6c3c40556ea409238ae03e5b78eb52';
const BASE_URL = 'https://api.themoviedb.org/3';
```
If you wish to use a different key, simply update the `API_KEY` constant in that file.

---

## 🛡️ License
This project is licensed under the MIT License.
