# Java Full Stack Developer Portfolio

A modern, animated, storytelling portfolio website tailored for a Full Stack Developer. It features a retro-modern hybrid design with a terminal/typewriter feel, neon accents, and a soft bright background, built with React, Tailwind CSS v4, and Framer Motion.

## Features Let’s You Stand Out

- **Scroll-Based Storytelling:** Animated sections reveal your journey as users scroll down.
- **Typewriter Hero:** Dynamic terminal cursor effect for greeting.
- **Micro-Animations & Parallax:** Hover effects, animated timelines, and parallax layers powered by Framer Motion.
- **Retro-Modern Theme:** Distinctive noise texture, custom VT323 typography, and glowing borders.
- **Admin Dashboard & CMS:** Secure login area allowing on-the-fly edits of your portfolio content (Hero, Journey, Education, Projects, Tech Stack).
  - Defaults to local storage caching for immediate demo out-of-the-box.
  - Structure designed to easily plug into Firebase Auth and Firestore.

## Technologies Used

- **Frontend:** React 19, Vite
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Routing:** React Router DOM
- **Backend Auth/DB Structure:** Firebase prepared (falling back to LocalStorage mocking if not configured)

## Getting Started

Follow these steps to run the portfolio locally.

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Navigate to `http://localhost:5173` to see your site.

### 3. Access Admin Panel
- **URL:** Click the Settings icon in the Floating Navbar, or go to `/login`.
- **Demo Credentials:** 
  - **Email:** `admin@admin.com`
  - **Password:** `admin`
- Inside, you can edit text in real-time, which stores in `localStorage` mirroring a database save.

## Setting Up Firebase (Optional)

If you'd like to use a real database to manage your content remotely:
1. Go to your [Firebase Console](https://console.firebase.google.com/).
2. Create a new Web App and get your config object.
3. Open `src/firebase/firebaseConfig.js` and replace the placeholder object with your actual keys.
4. Enable **Email/Password Authentication** in Firebase.
5. In `src/hooks/useData.js`, uncomment the Firestore logic to integrate live remote updates.

## File Structure

- `/src/components/sections/` - Individual portfolio timeline segments (Hero, Journey, etc).
- `/src/hooks/useData.js` - Data orchestration logic (CMS fetching).
- `/src/pages/AdminDashboard.jsx` - The secure dashboard logic for real-time edits.
- `/src/index.css` - Custom retro styling tokens and noise overlays.

## Clean Code & Modularity

The codebase is split into highly modular components, separating design logic (Framer Motion) from data structure, making it easily expandable if you ever transition to a Java/Spring Boot backend API.
