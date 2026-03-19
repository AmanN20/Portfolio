import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, Play, X, Video } from 'lucide-react';

// Returns a proper absolute URL, or null if the value is empty / a placeholder
const resolveUrl = (url) => {
  if (!url || url.trim() === '' || url.trim() === '#') return null;
  const trimmed = url.trim();
  if (!/^https?:\/\//i.test(trimmed)) return `https://${trimmed}`;
  return trimmed;
};

// Simple YouTube Link → Embed converter
const getYoutubeEmbed = (url) => {
  if (!url) return null;
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}?autoplay=1` : null;
};

/* ── Video Modal ── */
const VideoModal = ({ project, onClose }) => {
  // Close on Escape key
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  const localVideo  = project.video?.startsWith('data:') ? project.video : null;
  const externalUrl = resolveUrl(project.videoUrl);
  const youtubeUrl  = getYoutubeEmbed(externalUrl);

  return (
    <AnimatePresence>
      <motion.div
        key="backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 1000,
          background: 'rgba(0,0,0,0.85)', backdropFilter: 'blur(6px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          padding: '1.5rem',
        }}
      >
        <motion.div
          key="modal"
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          style={{
            background: '#1a1c1e', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '1.25rem',
            width: '100%', maxWidth: '900px', boxShadow: '0 40px 80px rgba(0,0,0,0.6)', overflow: 'hidden',
          }}
        >
          {/* Header */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '1.25rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.08)', background: '#23262b',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <Video size={18} style={{ color: '#c97a56' }} />
              <h3 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.15rem', color: '#e8e6e1', margin: 0 }}>
                Demo: {project.title}
              </h3>
            </div>
            <button onClick={onClose} style={{
              background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.1)',
              color: '#e8e6e1', borderRadius: '50%', width: 36, height: 36,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer',
            }}><X size={16} /></button>
          </div>

          {/* Player Container */}
          <div style={{ background: '#000', position: 'relative', minHeight: '300px', aspectRatio: youtubeUrl ? '16/9' : 'auto' }}>
            {localVideo ? (
              <video src={localVideo} controls autoPlay style={{ width: '100%', maxHeight: '70vh', display: 'block' }} />
            ) : youtubeUrl ? (
              <iframe 
                src={youtubeUrl} 
                style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              />
            ) : externalUrl ? (
              <video src={externalUrl} controls autoPlay style={{ width: '100%', maxHeight: '70vh', display: 'block' }} />
            ) : (
              <div style={{ height: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem', color: 'rgba(255,255,255,0.4)' }}>
                <Video size={40} />
                <span>No video source provided.</span>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

/* ── Projects Section ── */
const ProjectsSection = ({ projectsData }) => {
  const [activeVideo, setActiveVideo] = useState(null); // project object

  return (
    <section id="projects" className="relative py-20">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-5xl lg:text-6xl mb-20 font-serif tracking-tight pb-6 inline-block"
        style={{ color: '#3b3a34', borderBottom: '1px solid rgba(0,0,0,0.15)' }}
      >
        Selected Works
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
        {projectsData.map((project, index) => {
          const githubUrl = resolveUrl(project.github);
          const hasVideo  = (project.video && project.video.trim() !== '') || (project.videoUrl && project.videoUrl.trim() !== '');

          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
              className="group flex flex-col premium-glass-card"
            >
              {/* Project image */}
              <div className="h-72 overflow-hidden relative rounded-t-2xl"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <img
                  src={project.image || 'https://images.unsplash.com/photo-1542382109-7d88b488cb6b?auto=format&fit=crop&q=80'}
                  alt={project.title}
                  className="w-full h-full object-cover opacity-75 group-hover:opacity-100 transition-all duration-700 scale-100 group-hover:scale-105"
                  onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1542382109-7d88b488cb6b?auto=format&fit=crop&q=80'; }}
                />
                {/* Video badge indicator */}
                {hasVideo && (
                  <div style={{
                    position: 'absolute', top: '0.75rem', right: '0.75rem',
                    background: 'rgba(201,122,86,0.9)', borderRadius: '999px',
                    padding: '0.25rem 0.7rem',
                    display: 'flex', alignItems: 'center', gap: '0.3rem',
                    fontSize: '0.7rem', fontWeight: 600, color: '#fff',
                    letterSpacing: '0.05em', textTransform: 'uppercase',
                  }}>
                    <Play size={10} fill="white" /> Demo
                  </div>
                )}
              </div>

              {/* Card body */}
              <div className="p-10 flex flex-col flex-grow">
                <h3 className="text-3xl font-serif text-offwhite mb-4 tracking-wide">{project.title}</h3>
                <p className="leading-relaxed font-light mb-8 flex-grow" style={{ color: 'rgba(245,242,232,0.8)' }}>{project.desc}</p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.stack.map(tech => (
                    <span key={tech} className="text-xs tracking-wider uppercase font-medium px-4 py-2 rounded-full"
                      style={{ background: 'rgba(255,255,255,0.12)', color: 'rgba(245,242,232,0.9)', border: '1px solid rgba(255,255,255,0.2)' }}>
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex gap-5 items-center flex-wrap pt-5"
                  style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>

                  {/* Source → GitHub */}
                  {githubUrl && (
                    <a href={githubUrl} target="_blank" rel="noopener noreferrer"
                       className="flex items-center gap-2 transition-colors hover:text-accent"
                       style={{ color: 'rgba(245,242,232,0.65)' }}>
                      <Github size={17} />
                      <span className="text-sm uppercase tracking-widest font-medium">Source</span>
                    </a>
                  )}

                  {/* Live Demo → opens video modal */}
                  <button
                    onClick={() => setActiveVideo(project)}
                    className="flex items-center gap-2 transition-all hover:text-accent"
                    style={{
                      background: hasVideo ? 'rgba(201,122,86,0.15)' : 'rgba(255,255,255,0.06)',
                      border: hasVideo ? '1px solid rgba(201,122,86,0.4)' : '1px solid rgba(255,255,255,0.12)',
                      color: hasVideo ? '#c97a56' : 'rgba(245,242,232,0.5)',
                      padding: '0.45rem 1.1rem',
                      borderRadius: '999px',
                      fontSize: '0.78rem', fontWeight: 600,
                      letterSpacing: '0.08em', textTransform: 'uppercase',
                      cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.45rem',
                      transition: 'all 0.25s',
                    }}
                    title={hasVideo ? 'Watch demo video' : 'No demo video uploaded yet'}
                  >
                    <Play size={14} fill={hasVideo ? '#c97a56' : 'rgba(245,242,232,0.4)'}/>
                    Live Demo
                  </button>

                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Video Modal */}
      {activeVideo && (
        <VideoModal project={activeVideo} onClose={() => setActiveVideo(null)} />
      )}
    </section>
  );
};

export default ProjectsSection;
