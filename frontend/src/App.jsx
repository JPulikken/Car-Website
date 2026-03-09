import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Home from './pages/Home'
import Cars from './pages/Cars'
import CarDetails from './pages/CarDetails'
import BuildPrice from './pages/BuildPrice'
import CompareCars from './pages/CompareCars'
import BookTestDrive from './pages/BookTestDrive'
import Dealers from './pages/Dealers'
import About from './pages/About'
import Contact from './pages/Contact'
import Admin from './pages/Admin'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Home />} />
          <Route path="cars" element={<Cars />} />
          <Route path="cars/:id" element={<CarDetails />} />
          <Route path="build-price" element={<BuildPrice />} />
          <Route path="build-price/:carId" element={<BuildPrice />} />
          <Route path="compare" element={<CompareCars />} />
          <Route path="test-drive" element={<BookTestDrive />} />
          <Route path="dealers" element={<Dealers />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
        </Route>
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </Router>
  )
}

export default App

