import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Home from './pages/Home'
import {BrowserRouter as Router,Route,Routes} from 'react-router-dom'
import AddStudent from './pages/AddStudent'
import Update from './pages/Update'
import Delete from './pages/Delete'
import Search from './pages/Search'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Routes>
          <Route path="/home" element = {<Home />}></Route>
          <Route path="/add" element = {<AddStudent />}></Route>
          <Route path="/update" element = {<Update />}></Route>
          <Route path="/delete" element = {<Delete />}></Route>
          <Route path="/search" element = {<Search />}></Route>
        </Routes>
    </>
  )
}

export default App
