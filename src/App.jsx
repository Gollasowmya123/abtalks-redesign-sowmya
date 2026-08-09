import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './pages/Landing'
import Dashboard from './pages/Dashboard'
import ChallengeDay from './pages/ChallengeDay'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[#0B0F14] text-white">
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/day/12" element={<ChallengeDay />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
export default App