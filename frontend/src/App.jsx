import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from './components/Home';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import DashboardLayout from './components/DashboardLayout';
import Dashboard from './Pages/Dashboard';
import WriteArticle from './Pages/WriteArticle'; 
import GenerateImages from './Pages/GenerateImage'; 
import ResumeAnalyzer from './Pages/ResumeAnalyzer'; 
import Community from './Pages/Community'; 

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Dashboard Routes */}
      <Route path="/dashboard" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="write-article" element={<WriteArticle />} />
        <Route path="generate-images" element={<GenerateImages />} />
        <Route path="resume-analyzer" element={<ResumeAnalyzer />} />
        <Route path="community" element={<Community />} />
      </Route>
    </Routes>
  );
}

export default App;