
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Welcome from './pages/Welcome'
import Portfolio from './pages/Portfolio'

function App() {

  return (
    <>
      
        <Routes>
          <Route  path='' element={<Welcome />}/>
          <Route  path='/portfolio' element={<Portfolio />}/>
        </Routes>
    </>
  )
}

export default App
