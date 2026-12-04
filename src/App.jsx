import { Routes, Route } from 'react-router-dom'
import { Portfolio, Footer, Navigation, WebGames, Contact } from './components'

function App() {
  return (
    <>
      <Navigation />
      <Routes>
        <Route path="/" element={<Portfolio />} />
        <Route path="/unity" element={<WebGames />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
