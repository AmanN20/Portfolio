import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../hooks/useData';
import { Save, LogOut, ArrowLeft } from 'lucide-react';
import { auth } from '../firebase/firebaseConfig';
import { signOut } from 'firebase/auth';

/* ─── Inline design tokens (dark theme, admin-only) ─── */
const D = {
  bg: '#1a1c1e',   // page background — very dark
  surface: '#23262b',   // card / section fill
  raised: '#2c3038',   // input / inner element fill
  border: 'rgba(255,255,255,0.1)',
  text: '#e8e6e1',   // primary text
  muted: '#9a9894',   // secondary / label text
  accent: '#c97a56',   // warm orange accent
  accentHov: '#b06746',
};

/* Convenience style helpers */
const inputStyle = {
  background: D.raised,
  border: `1px solid ${D.border}`,
  color: D.text,
  padding: '0.75rem 1rem',
  borderRadius: '0.5rem',
  width: '100%',
  outline: 'none',
  fontSize: '0.95rem',
};
const labelStyle = {
  display: 'block',
  marginBottom: '0.4rem',
  fontSize: '0.8rem',
  fontWeight: 600,
  letterSpacing: '0.06em',
  textTransform: 'uppercase',
  color: D.muted,
};
const sectionStyle = {
  background: D.surface,
  border: `1px solid ${D.border}`,
  borderRadius: '1rem',
  padding: '2rem',
};
const rowStyle = {
  background: D.raised,
  border: `1px solid ${D.border}`,
  borderRadius: '0.75rem',
  padding: '1.5rem',
};

// ─── OWNER EMAIL — only this account can access the admin panel ─────────────
// Set this to YOUR Google/Email account used with Firebase Authentication.
const ADMIN_EMAIL = 'amannadaf887@gmail.com'; // <-- CHANGE THIS TO YOUR EMAIL

const AdminDashboard = () => {
  const { currentUser, setCurrentUser } = useAuth();
  const { data, loading, updateData } = useData();
  const navigate = useNavigate();

  const [editData, setEditData] = useState(null);

  useEffect(() => {
    // Redirect if not logged in at all
    if (!currentUser) { navigate('/login'); return; }
    // Redirect if logged in but NOT the designated admin
    if (currentUser.email !== ADMIN_EMAIL) {
      alert('Access denied. You are not authorised to view this page.');
      navigate('/');
    }
  }, [currentUser, navigate]);

  useEffect(() => {
    if (data) setEditData(JSON.parse(JSON.stringify(data)));
  }, [data]);

  const handleLogout = async () => {
    try { await signOut(auth); } catch (_) { }
    setCurrentUser(null);
    navigate('/');
  };

  const handleChange = (section, key, value) =>
    setEditData(prev => ({ ...prev, [section]: { ...prev[section], [key]: value } }));

  const handleArrayChange = (section, index, key, value) =>
    setEditData(prev => {
      const arr = [...prev[section]];
      arr[index] = { ...arr[index], [key]: value };
      return { ...prev, [section]: arr };
    });

  const handleImageUpload = (e, cb) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { alert('Image too large — max 2 MB.'); return; }
    const reader = new FileReader();
    reader.onloadend = () => cb(reader.result);
    reader.readAsDataURL(file);
  };

  const handleVideoUpload = (e, cb) => {
    const file = e.target.files[0];
    if (!file) return;
    // localStorage quota is very limited (~5MB total for the whole site).
    // Base64 adds 33% overhead, so we limit local files to 3MB to prevent "Save Changes" from crashing.
    if (file.size > 3 * 1024 * 1024) {
      alert('Local file too large for browser storage (Max 3MB). For larger videos, please host on YouTube/Vimeo and paste the direct video URL in the field below instead.');
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => cb(reader.result);
    reader.readAsDataURL(file);
  };

  const saveChanges = async () => {
    try {
      await updateData(editData);
      alert('Changes saved successfully!');
    } catch (err) {
      console.error('Save failed:', err);
      alert('Failed to save. Check your internet connection and try again.');
    }
  };

  // Show loading while waiting for Firestore to return data
  if (loading || !data) return (
    <div style={{ background: D.bg, color: D.text, minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1rem' }}>
      <div style={{ width: 40, height: 40, border: `3px solid ${D.border}`, borderTopColor: D.accent, borderRadius: '50%', animation: 'spin 0.8s linear infinite' }} />
      <span style={{ color: D.muted, fontSize: '0.9rem' }}>Loading your dashboard…</span>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );

  if (!currentUser || !editData) return null;

  return (
    <div style={{ background: D.bg, color: D.text, minHeight: '100vh', fontFamily: 'Inter, sans-serif', paddingBottom: '6rem' }}>

      {/* ── Sticky Header ── */}
      <header style={{
        position: 'sticky', top: 0, zIndex: 40,
        background: D.surface,
        borderBottom: `1px solid ${D.border}`,
        padding: '1rem 2rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <button
            onClick={() => { if (window.history.length > 2) navigate(-1); else navigate('/'); }}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.4rem',
              background: 'transparent', border: `1px solid ${D.border}`,
              color: D.text, padding: '0.5rem 1rem', borderRadius: '0.5rem',
              cursor: 'pointer', fontSize: '0.85rem', fontWeight: 500,
            }}
          >
            <ArrowLeft size={15} /> Back
          </button>
          <h1 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.6rem', color: D.text, margin: 0 }}>
            Dashboard
          </h1>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button
            onClick={saveChanges}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              background: D.accent, color: '#fff',
              border: 'none', padding: '0.6rem 1.4rem',
              borderRadius: '0.5rem', fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem',
            }}
            onMouseOver={e => e.currentTarget.style.background = D.accentHov}
            onMouseOut={e => e.currentTarget.style.background = D.accent}
          >
            <Save size={16} /> Save Changes
          </button>
          <button
            onClick={handleLogout}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              background: 'transparent', color: D.muted,
              border: `1px solid ${D.border}`, padding: '0.6rem 1.2rem',
              borderRadius: '0.5rem', fontWeight: 500, cursor: 'pointer', fontSize: '0.9rem',
            }}
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </header>

      {/* ── Content ── */}
      <main style={{ maxWidth: '900px', margin: '0 auto', padding: '2.5rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>

        {/* HERO */}
        <section style={sectionStyle}>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.4rem', color: D.text, marginBottom: '1.5rem', borderBottom: `1px solid ${D.border}`, paddingBottom: '0.75rem' }}>
            Hero Section
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Profile image */}
            <div>
              <label style={labelStyle}>Profile Image</label>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                {editData.hero.profileImage && (
                  <img src={editData.hero.profileImage} alt="Preview" style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover', border: `2px solid ${D.border}` }} />
                )}
                <input type="file" accept="image/*"
                  onChange={e => handleImageUpload(e, b64 => handleChange('hero', 'profileImage', b64))}
                  style={{ ...inputStyle, padding: '0.5rem' }} />
              </div>
            </div>
            {[['greeting', 'Main Headline'], ['role', 'Sub Headline / Role'], ['subtitle', 'Description Subtitle'], ['linkedin', 'LinkedIn URL'], ['github', 'GitHub URL'], ['resume', 'Resume URL'], ['email', 'Email ID (e.g. mailto:my@email.com)']].map(([key, lbl]) => (
              <div key={key}>
                <label style={labelStyle}>{lbl}</label>
                <input type="text" value={editData.hero[key] || ''}
                  onChange={e => handleChange('hero', key, e.target.value)}
                  style={inputStyle}
                  onFocus={e => e.target.style.borderColor = D.accent}
                  onBlur={e => e.target.style.borderColor = D.border}
                />
              </div>
            ))}
          </div>
        </section>

        {/* JOURNEY */}
        <section style={sectionStyle}>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.4rem', color: D.text, marginBottom: '1.5rem', borderBottom: `1px solid ${D.border}`, paddingBottom: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            My Journey
            <button
              onClick={() => setEditData(prev => ({ ...prev, journey: [...prev.journey, { id: Date.now(), step: 'New Milestone', desc: 'Description.' }] }))}
              style={{ fontSize: '0.8rem', background: 'transparent', border: `1px solid ${D.border}`, color: D.text, padding: '0.4rem 0.9rem', borderRadius: '0.4rem', cursor: 'pointer' }}
            >+ Add Step</button>
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {editData.journey.map((item, idx) => (
              <div key={item.id} style={{ ...rowStyle, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={labelStyle}>Milestone Title</label>
                  <input type="text" value={item.step}
                    onChange={e => handleArrayChange('journey', idx, 'step', e.target.value)}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = D.accent}
                    onBlur={e => e.target.style.borderColor = D.border}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Description</label>
                  <textarea value={item.desc} rows={3}
                    onChange={e => handleArrayChange('journey', idx, 'desc', e.target.value)}
                    style={{ ...inputStyle, resize: 'vertical' }}
                    onFocus={e => e.target.style.borderColor = D.accent}
                    onBlur={e => e.target.style.borderColor = D.border}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section style={sectionStyle}>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.4rem', color: D.text, marginBottom: '1.5rem', borderBottom: `1px solid ${D.border}`, paddingBottom: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            Projects
            <button
              onClick={() => setEditData(prev => ({ ...prev, projects: [...prev.projects, { id: Date.now(), title: 'New Project', desc: 'Details', image: '', video: '', videoUrl: '', stack: [], github: '', live: '' }] }))}
              style={{ fontSize: '0.8rem', background: 'transparent', border: `1px solid ${D.border}`, color: D.text, padding: '0.4rem 0.9rem', borderRadius: '0.4rem', cursor: 'pointer' }}
            >+ Add Project</button>
          </h2>
          <p style={{ color: D.muted, fontSize: '0.82rem', marginBottom: '1rem' }}>
            💡 If no Live Demo URL is provided, the &quot;Live Demo&quot; button will automatically redirect to the GitHub link.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {editData.projects.map((item, idx) => (
              <div key={item.id} style={{ ...rowStyle, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>

                {/* Cover image — full width row */}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={labelStyle}>Project Cover Image (Upload)</label>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    {item.image && <img src={item.image} alt="Preview" style={{ width: 64, height: 64, objectFit: 'cover', borderRadius: '0.5rem', border: `1px solid ${D.border}` }} />}
                    <input type="file" accept="image/*"
                      onChange={e => handleImageUpload(e, b64 => handleArrayChange('projects', idx, 'image', b64))}
                      style={{ ...inputStyle, padding: '0.45rem', flex: 1 }} />
                  </div>
                </div>

                {/* Project Video — full width row */}
                <div style={{ gridColumn: '1 / -1', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>

                  {/* Local Video File */}
                  <div>
                    <label style={labelStyle}>Project Demo Video (Upload Local)</label>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                      <div style={{
                        width: 48, height: 48, background: D.raised, borderRadius: '0.4rem',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        border: `1px solid ${item.video ? D.accent : D.border}`,
                        color: item.video ? D.accent : D.muted, flexShrink: 0
                      }}>
                        <span style={{ fontSize: '0.55rem', textAlign: 'center' }}>{item.video ? 'Ready' : 'No File'}</span>
                      </div>
                      <input type="file" accept="video/*"
                        onChange={e => handleVideoUpload(e, b64 => handleArrayChange('projects', idx, 'video', b64))}
                        style={{ ...inputStyle, padding: '0.4rem', fontSize: '0.8rem' }} />
                      {item.video && (
                        <button
                          onClick={() => handleArrayChange('projects', idx, 'video', '')}
                          style={{ background: 'transparent', border: 'none', color: D.accent, cursor: 'pointer', fontSize: '1.2rem' }}
                          title="Remove Uploaded Video"
                        >×</button>
                      )}
                    </div>
                  </div>

                  {/* External Video URL */}
                  <div>
                    <label style={labelStyle}>External Video Link (YouTube/Vimeo/Cloud)</label>
                    <input
                      type="url"
                      value={item.videoUrl || ''}
                      placeholder="https://..."
                      onChange={e => handleArrayChange('projects', idx, 'videoUrl', e.target.value)}
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = D.accent}
                      onBlur={e => e.target.style.borderColor = D.border}
                    />
                  </div>

                </div>

                {/* Project description — full width */}
                <div style={{ gridColumn: '1 / -1' }}>
                  <label style={labelStyle}>Project Description</label>
                  <textarea value={item.desc || ''} rows={2}
                    onChange={e => handleArrayChange('projects', idx, 'desc', e.target.value)}
                    style={{ ...inputStyle, resize: 'vertical' }}
                    onFocus={e => e.target.style.borderColor = D.accent}
                    onBlur={e => e.target.style.borderColor = D.border}
                  />
                </div>

                {/* Title + Stack */}
                <div>
                  <label style={labelStyle}>Project Title</label>
                  <input type="text" value={item.title}
                    onChange={e => handleArrayChange('projects', idx, 'title', e.target.value)}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = D.accent}
                    onBlur={e => e.target.style.borderColor = D.border}
                  />
                </div>
                <div>
                  <label style={labelStyle}>Tech Stack (comma separated)</label>
                  <input type="text" value={item.stack.join(', ')}
                    onChange={e => handleArrayChange('projects', idx, 'stack', e.target.value.split(',').map(s => s.trim()))}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = D.accent}
                    onBlur={e => e.target.style.borderColor = D.border}
                  />
                </div>

                {/* GitHub URL */}
                <div>
                  <label style={labelStyle}>GitHub URL</label>
                  <input type="url" value={item.github || ''}
                    placeholder="https://github.com/username/repo"
                    onChange={e => handleArrayChange('projects', idx, 'github', e.target.value)}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = D.accent}
                    onBlur={e => e.target.style.borderColor = D.border}
                  />
                </div>

                {/* Live Demo URL */}
                <div>
                  <label style={labelStyle}>
                    Live Demo URL{' '}
                    <span style={{ color: D.muted, fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>
                      (leave blank → falls back to GitHub)
                    </span>
                  </label>
                  <input type="url" value={item.live || ''}
                    placeholder="https://your-live-demo.com"
                    onChange={e => handleArrayChange('projects', idx, 'live', e.target.value)}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = D.accent}
                    onBlur={e => e.target.style.borderColor = D.border}
                  />
                </div>

              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION */}
        <section style={sectionStyle}>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.4rem', color: D.text, marginBottom: '1.5rem', borderBottom: `1px solid ${D.border}`, paddingBottom: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            Education
            <button
              onClick={() => setEditData(prev => ({
                ...prev,
                education: [...prev.education, { id: Date.now(), title: 'Degree / Course', institution: 'Institution Name', year: '20XX – 20XX', desc: 'Brief description.' }]
              }))}
              style={{ fontSize: '0.8rem', background: 'transparent', border: `1px solid ${D.border}`, color: D.text, padding: '0.4rem 0.9rem', borderRadius: '0.4rem', cursor: 'pointer' }}
            >+ Add Entry</button>
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {editData.education.map((item, idx) => (
              <div key={item.id} style={{ ...rowStyle, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>

                {/* Title */}
                <div>
                  <label style={labelStyle}>Degree / Course Title</label>
                  <input type="text" value={item.title || ''}
                    placeholder="e.g. B.Tech in Computer Science"
                    onChange={e => handleArrayChange('education', idx, 'title', e.target.value)}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = D.accent}
                    onBlur={e => e.target.style.borderColor = D.border}
                  />
                </div>

                {/* Year */}
                <div>
                  <label style={labelStyle}>Year / Duration</label>
                  <input type="text" value={item.year || ''}
                    placeholder="e.g. 2020 – 2024"
                    onChange={e => handleArrayChange('education', idx, 'year', e.target.value)}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = D.accent}
                    onBlur={e => e.target.style.borderColor = D.border}
                  />
                </div>

                {/* Institution */}
                <div>
                  <label style={labelStyle}>Institution / School</label>
                  <input type="text" value={item.institution || ''}
                    placeholder="e.g. XYZ University"
                    onChange={e => handleArrayChange('education', idx, 'institution', e.target.value)}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = D.accent}
                    onBlur={e => e.target.style.borderColor = D.border}
                  />
                </div>

                {/* Description */}
                <div>
                  <label style={labelStyle}>Description</label>
                  <textarea value={item.desc || ''} rows={2}
                    placeholder="What you studied or achieved..."
                    onChange={e => handleArrayChange('education', idx, 'desc', e.target.value)}
                    style={{ ...inputStyle, resize: 'vertical' }}
                    onFocus={e => e.target.style.borderColor = D.accent}
                    onBlur={e => e.target.style.borderColor = D.border}
                  />
                </div>

                {/* Remove button */}
                <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => setEditData(prev => ({ ...prev, education: prev.education.filter((_, i) => i !== idx) }))}
                    style={{ fontSize: '0.78rem', background: 'rgba(201,122,86,0.15)', border: `1px solid rgba(201,122,86,0.4)`, color: D.accent, padding: '0.35rem 0.85rem', borderRadius: '0.4rem', cursor: 'pointer' }}
                  >Remove</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* WORK EXPERIENCE */}
        <section style={sectionStyle}>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.4rem', color: D.text, marginBottom: '1.5rem', borderBottom: `1px solid ${D.border}`, paddingBottom: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            Work Experience
            <button
              onClick={() => setEditData(prev => ({
                ...prev,
                experience: [...prev.experience, { id: Date.now(), role: 'Job Title', company: 'Company Name', duration: 'Month YYYY – Month YYYY', desc: 'Brief description of responsibilities.' }]
              }))}
              style={{ fontSize: '0.8rem', background: 'transparent', border: `1px solid ${D.border}`, color: D.text, padding: '0.4rem 0.9rem', borderRadius: '0.4rem', cursor: 'pointer' }}
            >+ Add Entry</button>
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {editData.experience.map((item, idx) => (
              <div key={item.id} style={{ ...rowStyle, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>

                {/* Role */}
                <div>
                  <label style={labelStyle}>Job Title / Role</label>
                  <input type="text" value={item.role || ''}
                    placeholder="e.g. Full Stack Developer Intern"
                    onChange={e => handleArrayChange('experience', idx, 'role', e.target.value)}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = D.accent}
                    onBlur={e => e.target.style.borderColor = D.border}
                  />
                </div>

                {/* Duration */}
                <div>
                  <label style={labelStyle}>Duration</label>
                  <input type="text" value={item.duration || ''}
                    placeholder="e.g. June 2023 – Aug 2023"
                    onChange={e => handleArrayChange('experience', idx, 'duration', e.target.value)}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = D.accent}
                    onBlur={e => e.target.style.borderColor = D.border}
                  />
                </div>

                {/* Company */}
                <div>
                  <label style={labelStyle}>Company / Organisation</label>
                  <input type="text" value={item.company || ''}
                    placeholder="e.g. Tech Solutions Pvt. Ltd."
                    onChange={e => handleArrayChange('experience', idx, 'company', e.target.value)}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = D.accent}
                    onBlur={e => e.target.style.borderColor = D.border}
                  />
                </div>

                {/* Description */}
                <div>
                  <label style={labelStyle}>Description / Responsibilities</label>
                  <textarea value={item.desc || ''} rows={2}
                    placeholder="What you built or contributed..."
                    onChange={e => handleArrayChange('experience', idx, 'desc', e.target.value)}
                    style={{ ...inputStyle, resize: 'vertical' }}
                    onFocus={e => e.target.style.borderColor = D.accent}
                    onBlur={e => e.target.style.borderColor = D.border}
                  />
                </div>

                {/* Remove button */}
                <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    onClick={() => setEditData(prev => ({ ...prev, experience: prev.experience.filter((_, i) => i !== idx) }))}
                    style={{ fontSize: '0.78rem', background: 'rgba(201,122,86,0.15)', border: `1px solid rgba(201,122,86,0.4)`, color: D.accent, padding: '0.35rem 0.85rem', borderRadius: '0.4rem', cursor: 'pointer' }}
                  >Remove</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* TECH STACK — kept as JSON for quick bulk editing */}
        <section style={sectionStyle}>
          <h2 style={{ fontFamily: '"Playfair Display", serif', fontSize: '1.4rem', color: D.text, marginBottom: '0.5rem', borderBottom: `1px solid ${D.border}`, paddingBottom: '0.75rem' }}>
            Tech Stack
          </h2>
          <p style={{ color: D.muted, fontSize: '0.85rem', marginBottom: '1rem' }}>
            Edit the three arrays directly — <code style={{ color: D.accent }}>frontend</code>, <code style={{ color: D.accent }}>backend</code>, <code style={{ color: D.accent }}>database</code>.
          </p>
          <textarea
            style={{ ...inputStyle, height: '12rem', fontFamily: '"Roboto Mono", monospace', fontSize: '0.82rem', lineHeight: 1.7, resize: 'vertical' }}
            value={JSON.stringify(editData.techStack, null, 2)}
            onChange={e => {
              try {
                const parsed = JSON.parse(e.target.value);
                setEditData(prev => ({ ...prev, techStack: parsed }));
              } catch (_) { }
            }}
            onFocus={e => e.target.style.borderColor = D.accent}
            onBlur={e => e.target.style.borderColor = D.border}
          />
        </section>

      </main>
    </div>
  );
};

export default AdminDashboard;
