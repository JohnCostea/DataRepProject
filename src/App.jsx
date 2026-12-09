import { BrowserRouter, Routes, Route } from 'react-router-dom'
import GameNavbar from './components/GameNavbar.jsx'
import Home from './components/Home.jsx'
import GameLibrary from './components/GameLibrary.jsx'
import AddGame from './components/AddGame.jsx'
import EditGame from './components/EditGame.jsx'
import PageNotFound from './components/PageNotFound.jsx'
import PageFooter from './components/PageFooter.jsx'

function App() {
  return (
    <BrowserRouter>
      <GameNavbar />
      <div className="container py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/library" element={<GameLibrary />} />
          <Route path="/add" element={<AddGame />} />
          <Route path="/edit/:id" element={<EditGame />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </div>
      <PageFooter />
    </BrowserRouter>
  )
}

export default App
