
import Header from '../components/layout/Header'
import NewsPages from '../pages/NewsPages'
import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

const Routing = () => {
  return (
    <BrowserRouter>
        <Header/>
        <Routes>
            <Route path='/' element={<NewsPages/>}/>
        </Routes>
    </BrowserRouter>
  )
}

export default Routing