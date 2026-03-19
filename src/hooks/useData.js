import { useState, useEffect } from 'react';
import { doc, getDoc, setDoc, onSnapshot } from 'firebase/firestore';
import { db } from '../firebase/firebaseConfig';

// ─── Default data used only when Firestore is empty ─────────────────────────
const initialData = {
  hero: {
    greeting: "Crafting Scalable Web Solutions",
    role: "with Java & React",
    subtitle: "A minimal, premium approach to full stack software development.",
    profileImage: "https://images.unsplash.com/photo-1537511446984-935f663eb1f4?auto=format&fit=crop&q=80&w=400&h=400",
    linkedin: "https://linkedin.com",
    github: "https://github.com",
    resume: "",
    email: "mailto:amannadaf887@gmail.com"
  },
  education: [
    { id: 1, title: 'B.Tech in Computer Science', institution: 'XYZ College', year: '2020 - 2024', desc: 'Studied algorithms, data structures, and software engineering.' },
    { id: 2, title: 'High School', institution: 'ABC School', year: '2018 - 2020', desc: 'Focus on Science and Mathematics.' }
  ],
  journey: [
    { id: 1, step: 'Started with C++', desc: 'Learned the basics of programming and logic.' },
    { id: 2, step: 'Learned HTML/CSS', desc: 'Built my first static websites.' },
    { id: 3, step: 'Learned JavaScript & React', desc: 'Added interactivity to my websites.' },
    { id: 4, step: 'Moved to Java Backend', desc: 'Learned Spring Boot and REST APIs.' },
    { id: 5, step: 'Integrated MySQL', desc: 'Connected databases to my applications.' }
  ],
  experience: [
    { id: 1, role: 'Full Stack Intern', company: 'Tech Solutions Inc', duration: 'Summer 2023', desc: 'Developed RESTful services using Spring Boot and integrated them with a React frontend.' }
  ],
  projects: [
    {
      id: 1,
      title: 'E-Commerce Platform',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=800',
      video: '', videoUrl: '',
      desc: 'A full-stack e-commerce solution with cart, checkout, and inventory management.',
      stack: ['React', 'Spring Boot', 'MySQL', 'Tailwind'],
      github: '', live: ''
    },
    {
      id: 2,
      title: 'Task Management App',
      image: 'https://images.unsplash.com/photo-1540350394557-8d14678e7f91?auto=format&fit=crop&q=80&w=800',
      video: '', videoUrl: '',
      desc: 'Real-time task tracker with drag-and-drop functionality and user authentication.',
      stack: ['React', 'Firebase', 'Tailwind'],
      github: '', live: ''
    }
  ],
  techStack: {
    frontend: ['HTML', 'CSS', 'JavaScript', 'React'],
    backend: ['Java', 'Spring Boot'],
    database: ['MySQL', 'Firebase']
  }
};

// ─── Sanitize legacy '#' placeholders ────────────────────────────────────────
const sanitize = (data) => {
  if (!data?.projects) return data;
  return {
    ...data,
    projects: data.projects.map(p => ({
      ...p,
      github:   (p.github   === '#') ? '' : (p.github   || ''),
      live:     (p.live     === '#') ? '' : (p.live     || ''),
      video:    p.video    || '',
      videoUrl: p.videoUrl || '',
    }))
  };
};

// ─── Firestore document reference ────────────────────────────────────────────
const DATA_REF = doc(db, 'portfolio', 'data');

// ─── useData hook ─────────────────────────────────────────────────────────────
export const useData = () => {
  const [data, setData] = useState(null);       // null = still loading
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsubscribe = () => {};

    const bootstrap = async () => {
      try {
        // 1. Try Firestore first
        const snap = await getDoc(DATA_REF);

        if (snap.exists()) {
          // Data is already in Firestore – hydrate and subscribe to changes
          setData(sanitize(snap.data()));
        } else {
          // First run: seed Firestore with initialData AND migrate any localStorage data
          const localRaw = localStorage.getItem('portfolioData');
          const seedData = localRaw ? sanitize(JSON.parse(localRaw)) : initialData;
          await setDoc(DATA_REF, seedData);
          setData(seedData);
          // Clean up legacy localStorage now that it's in Firestore
          localStorage.removeItem('portfolioData');
        }

        // 2. Subscribe to live updates so admin changes reflect instantly for all visitors
        unsubscribe = onSnapshot(DATA_REF, (snapshot) => {
          if (snapshot.exists()) {
            setData(sanitize(snapshot.data()));
          }
        });

      } catch (err) {
        console.warn('Firestore unavailable, falling back to localStorage.', err);
        // Graceful offline fallback
        const localRaw = localStorage.getItem('portfolioData');
        setData(localRaw ? sanitize(JSON.parse(localRaw)) : initialData);
      } finally {
        setLoading(false);
      }
    };

    bootstrap();
    return () => unsubscribe();
  }, []);

  // ── updateData: saves to Firestore (and localStorage as offline backup) ──
  const updateData = async (newData) => {
    setData(newData); // Optimistic UI update
    try {
      await setDoc(DATA_REF, newData);
      localStorage.setItem('portfolioData', JSON.stringify(newData)); // offline backup
    } catch (err) {
      console.error('Failed to save to Firestore:', err);
      // Still save to localStorage so changes aren't lost offline
      localStorage.setItem('portfolioData', JSON.stringify(newData));
      throw err; // Let AdminDashboard catch this and show the user an error
    }
  };

  return { data, loading, updateData };
};
