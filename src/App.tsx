import { MemoryRouter, Routes, Route } from "react-router-dom"
import Home from "@/pages/Home"
import Settings from "@/pages/Settings"

function App() {
  return (
    <MemoryRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </MemoryRouter>
  )
}

export default App
