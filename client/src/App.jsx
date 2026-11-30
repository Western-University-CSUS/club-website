import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/club/Home'
import Projects from './pages/projects/Projects'
import Pinpoint from './pages/projects/Pinpoint'

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        {' | '}
        <Link to="/projects">Projects</Link>
        {' | '}
        <Link to="/projects/pinpoint">Pinpoint</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/pinpoint" element={<Pinpoint />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App