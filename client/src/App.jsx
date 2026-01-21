import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Layout from './pages/Layout'
import BlogTitle from './pages/BlogTitle'
import Writearticle from './pages/Writearticle'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import GenerateImages from './pages/GenerateImages'
import ReviewResume from './pages/ReviewResume'

const App = () => {
  return (
    <div>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/ai' element={<Layout/>} >
          <Route index element={<Dashboard/>} />
          <Route path='write-article' element={<Writearticle/>} />
          <Route path='blog-titles' element={<BlogTitle/>} />
          <Route path='generate-images' element={<GenerateImages/>} />
          <Route path='review-resume' element={<ReviewResume/>} />
          <Route path='community' element={<Community/>} />


        </Route>
      </Routes>
    </div>
  )
}

export default App