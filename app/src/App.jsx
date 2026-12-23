import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import EditorPage from './components/EditorPage';
import AboutPage from './components/AboutPage';
import BriefHome from './components/brief/BriefHome';
import BriefForm from './components/brief/BriefForm';
import { isBriefHost } from './lib/briefLinks';

function App() {
  // En brief.marlocomunica.com.ar solo se sirven los formularios de brief.
  if (isBriefHost()) {
    return (
      <Router>
        <Routes>
          <Route path="/" element={<BriefHome />} />
          <Route path="/:slug" element={<BriefForm />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    );
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/editor" element={<EditorPage />} />
        <Route path="/brief" element={<BriefHome />} />
        <Route path="/brief/:slug" element={<BriefForm />} />
      </Routes>
    </Router>
  );
}

export default App;
