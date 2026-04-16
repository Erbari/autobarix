import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ContactPage from './pages/ContactPage'
import CarPage from './pages/CarPage'
import CarDetail from './components/CarDetail'

export default function App() {
  return (
    <div>
        <> 
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/contact' element={<ContactPage />} />
          <Route path='/cars' element={<CarPage />} />
          <Route path="/cars/:id" element={<CarDetail />} /> 
        </Routes>
         </>
    </div>
  )
}


