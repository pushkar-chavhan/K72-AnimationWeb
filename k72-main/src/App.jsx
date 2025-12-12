import { Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Projects from './pages/Projects'
import Contact from './pages/Contact' // <--- 1. Import Contact
import Navbar from './components/Navigation/Navbar'
import FullScreenNav from './components/Navigation/FullScreenNav'
import NavContext from './context/NavContext' // <--- 2. Import Context Provider

const App = () => {
  return (
    <div className='overflow-x-hidden'>
      {/* 3. Wrap everything in NavContext so Navbar and FullScreenNav can talk to each other */}
      <NavContext>
          <Navbar />
          <FullScreenNav />
          
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/agence' element={<Agence />} />
            <Route path='/projects' element={<Projects />} />
            <Route path='/contact' element={<Contact />} /> {/* <--- 4. Add Contact Route */}
          </Routes>
      </NavContext>
    </div>
  )
}

export default App