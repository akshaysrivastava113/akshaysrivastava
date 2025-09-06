import './App.css'
import NavBar from './components/NavBar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Blog from './pages/Blog'
import PaperShelf from './pages/PaperShelf'

function App() {

  return (
    <div className='w-full bg-amber-100'>
      <BrowserRouter>
        <NavBar/>
        <div className='pt-16 w-full flex justify-center'>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/blog' element={<Blog/>}/>
            <Route path='/papershelf' element={<PaperShelf/>}/>
          </Routes>
          </div>
      </BrowserRouter>
    </div>
  )
}

export default App
