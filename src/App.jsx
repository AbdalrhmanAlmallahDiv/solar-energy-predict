import './App.css'

import { Route, Routes } from 'react-router-dom';
import Home from './Pages/Home';
import About from './Pages/About';
import Project from './Pages/Project';
import Login from './Pages/Login';
import Register from './Pages/Register';
import Root from './Pages/Root';

function App() {
 

  return (
    <>
     
    <Routes>
      <Route path='/'  element={<Root />}>
      <Route path='' element={<Home />} />
      <Route path='about' element={<About/>} />
      <Route path='project' element={<Project/>} />
      </Route>
      <Route path='/login' element={<Login/>} />
      <Route path='/register' element={<Register/>} />
    </Routes>
    </>
  )
}

export default App
