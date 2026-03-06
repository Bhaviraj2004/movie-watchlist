import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Watchlist from './pages/Watchlist'

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/"          element={<Home />} />
        <Route path="/watchlist" element={<Watchlist />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App