import './App.css'
import NavBar from './components/NavBar'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Blog from './pages/Blog'
import PaperShelf from './pages/PaperShelf'
import BookShelf from './pages/BookShelf'

function App() {

  return (
    <div className='w-full'>
      <BrowserRouter>
        <NavBar/>
        <div className='pt-16 w-full flex justify-center'>
          <div className='w-2/3 m-2 p-2'>
          <Routes>
            <Route path='/' element={<Home/>}/>
            <Route path='/blog' element={<Blog/>}/>
            <Route path='/bookshelf' element={<BookShelf/>}/>
            <Route path='/papershelf' element={<PaperShelf/>}/>
          </Routes>
          </div>
        </div>
      </BrowserRouter>
    </div>
  )
}

export default App
