import { Routes, Route } from 'react-router-dom';
import HomeOverview from './pages/HomeOverview';
import JourneyPage from './pages/JourneyPage';
import WorkPage from './pages/WorkPage';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import CustomCursor from './components/CustomCursor';
import FloatingNav from './components/FloatingNav';
import GridBackground from './components/GridBackground';

function App() {
  return (
    <>
      <GridBackground />
      <CustomCursor />
      <FloatingNav />
      {/* Dynamic Route Content */}
      <Routes>
        <Route path="/" element={<HomeOverview />} />
        <Route path="/journey" element={<JourneyPage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/settings" element={<AdminDashboard />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </>
  );
}

export default App;
