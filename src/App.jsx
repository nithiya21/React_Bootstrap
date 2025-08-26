import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import DoToList from './components/dotolist'
import Posts from './components/postpage'
import UserInfo from './components/userpage'
import Albums from './albumspage'
import Comment from './components/commentpage'

function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<UserInfo />}></Route>
          <Route path='/dotolist/:clientId' element={<DoToList />}></Route>
          <Route path='/postpage/:clientid' element={<Posts />}></Route>
          <Route path='/commentpage/:postId' element={<Comment />}></Route>
          <Route path='/albumspage/:clientId' element={<Albums />}></Route>
        </Routes>
      </Router>

    </>
  )
}

export default App
