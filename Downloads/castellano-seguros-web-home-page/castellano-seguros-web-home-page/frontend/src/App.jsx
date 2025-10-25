import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './components/Home'
import SobreNosotros from './components/SobreNosotros'
import './App.css'

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre-nosotros" element={<SobreNosotros />} />
          <Route path="/contacto" element={
            <div style={{ padding: '4rem 2rem', textAlign: 'center', minHeight: '60vh' }}>
              <h1>Contacto</h1>
              <p>Esta página está en construcción</p>
            </div>
          } />
          <Route path="/cotiza-tu-seguro" element={
            <div style={{ padding: '4rem 2rem', textAlign: 'center', minHeight: '60vh' }}>
              <h1>Página de Cotización</h1>
              <p>Esta página está en construcción</p>
            </div>
          } />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
