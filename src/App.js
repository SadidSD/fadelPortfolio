import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/home';
import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Navbar from './components/navbar';
import Extra from './pages/Extra';
import Academics from './pages/Academics';
import Work from './pages/Work'
import Research  from './pages/Research';
import Robiwork from './pages/Robiwork';
import BanglalinkWork from './pages/BanglalinkWork';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/academics" element={<Academics />} />
        <Route path="/work" element={<Work/>} />
        <Route path="/extra" element={<Extra />} />
        <Route path="/research" element={<Research/>} />
        <Route path="/robi" element={<Robiwork/>} />
        <Route path="/banglalink" element={<BanglalinkWork/>} />
      </Routes>
    </Router>
  );
}

export default App;
