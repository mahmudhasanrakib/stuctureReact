
import { Route, Routes } from 'react-router-dom'
import './App.css'
import RootLayout from './components/layouts/RootLayout'
import Home from './components/pages/Home'
import About from './components/pages/About'
import Service from './components/pages/Service'

function App() {


  return (
    <>
     <Routes>
      <Route path='/' element={<RootLayout/>}>
        <Route index element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/service' element={<Service/>}/>
      </Route>
     </Routes>
    </>
  )
}

export default App
