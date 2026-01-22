import React from 'react';
import { Link, useNavigate } from 'react-router-dom'

const Home = () => {
  const navigate = useNavigate();

  return (
<div className="min-h-screen bg-linear-to-b from-white via-purple-50 to-white font-sans text-gray-900 flex flex-col">      
      {/* --- NAVBAR (Absolute Position) --- */}
    {/* --- NAVBAR --- */}
      <nav className="absolute top-0 left-0 w-full flex items-center justify-between px-6 py-6 z-10">
        <div className="flex items-center gap-2 cursor-pointer">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-sm">
            Q
          </div>
          <span className="text-xl font-bold tracking-tight">Quick.ai</span>
        </div>

        <div className="flex items-center gap-6">
          {/* REPLACE <a> WITH <Link> */}
          <Link to="/login" className="text-gray-600 font-medium hover:text-indigo-600 transition">
            Log in
          </Link>
          
          <Link to="/signup" className="bg-indigo-600 text-white px-6 py-2.5 rounded-full font-medium shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition transform hover:-translate-y-0.5">
            Sign up
          </Link>
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="grow flex flex-col items-center pt-32 pb-20 px-4">
        
        {/* HERO TEXT SECTION */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center">
          <h1 className="text-5xl md:text-5xl font-bold tracking-tight text-gray-900 mb-6 leading-tight">
            Create amazing content <br />
            <span className="text-indigo-600">with AI tools</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-500 mb-10 max-w-2xl leading-relaxed">
            Transform your content creation with our suite of premium AI tools. 
            Write articles, generate images, and enhance your workflow.
          </p>

          <button onClick={() => navigate('/login')} className="bg-indigo-600 text-white text-lg font-medium px-8 py-4 rounded-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 transition transform hover:-translate-y-1 mb-12">
            Start creating now
          </button>
           <button onClick={() => navigate('/dashboard')} className="px-8 py-4 rounded-full bg-white text-gray-700 font-medium border border-gray-200 hover:bg-gray-50 transition shadow-sm flex items-center justify-center gap-2">
             Demo
          </button>

          <p className="text-sm text-gray-400 font-medium mb-16">
        Enjoyed by creators worldwide
          </p>
        </div>

        {/* --- CARDS SECTION --- */}
        <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-3 gap-8 px-4">
          
          {/* Card 1: AI Writer */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group cursor-pointer hover:shadow-2xl transition-all duration-300">
            <div className="h-48 overflow-hidden">
               <img 
                 src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                 alt="AI Writing" 
                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
               />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-xl mb-2 text-gray-900">AI Writer</h3>
              <p className="text-gray-500 leading-relaxed">
                Generate high-quality blog posts, captions, and articles in seconds.
              </p>
            </div> 
          </div>

          {/* Card 2: Coding */}
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group cursor-pointer hover:shadow-2xl transition-all duration-300">
             <div className="h-48 overflow-hidden bg-gray-900 flex items-center justify-center">
               <img 
                 src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                 alt="Code" 
                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
               />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-xl mb-2 text-gray-900">Code Assistant</h3>
              <p className="text-gray-500 leading-relaxed">
                Write clean, bug-free code with our advanced intelligent pair programmer.
              </p>
            </div>
          </div>

           {/* Card 3: Dashboard/Laptop */}
           <div className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100 group cursor-pointer hover:shadow-2xl transition-all duration-300">
             <div className="h-48 overflow-hidden">
               <img 
                 src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                 alt="Analytics" 
                 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
               />
            </div>
            <div className="p-6">
              <h3 className="font-bold text-xl mb-2 text-gray-900">Smart Analytics</h3>
              <p className="text-gray-500 leading-relaxed">
                Track your growth and engagement with real-time AI-powered insights.
              </p>
            </div>
          </div>

        </div>
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-gray-900 text-gray-300 py-12 border-t border-gray-800">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-4 text-white">
              <div className="w-6 h-6 bg-indigo-500 rounded flex items-center justify-center font-bold text-xs">Q</div>
              <span className="text-lg font-bold">Quick.ai</span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Empowering creators with the next generation of artificial intelligence tools.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Product</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Features</a></li>
              <li><a href="#" className="hover:text-white transition">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">About Us</a></li>
              <li><a href="#" className="hover:text-white transition">Blog</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto px-6 mt-12 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} Quick.ai. All rights reserved.
        </div>
      </footer>
    </div>
  )
}

export default Home;