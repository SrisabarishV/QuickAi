import React, { useState } from 'react';

const ResumeAnalyzer = () => {
  const [file, setFile] = useState(null);

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-4rem)]">
      {/* Left Panel */}
      <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6">
          <span className="text-teal-500">✨</span> Resume Review
        </h2>

        <div className="space-y-6 grow">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Upload Resume</label>
            <div className="relative">
               <input 
                 type="file" 
                 className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                 onChange={(e) => setFile(e.target.files[0])}
               />
               <div className="w-full p-3 rounded-xl border border-gray-200 bg-white text-gray-500 flex items-center">
                 {file ? file.name : "Choose File sample-corporate-resume.pdf"}
               </div>
            </div>
            <p className="text-xs text-gray-400 mt-2">Supports PDF resume only.</p>
          </div>
        </div>

        <button className="w-full mt-6 bg-teal-600 hover:bg-teal-700 text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
          Review Resume
        </button>
      </div>

      {/* Right Panel */}
      <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col items-center justify-center text-center">
        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6 self-start w-full">
           📄 Analysis Results
        </h2>
        <div className="grow flex flex-col items-center justify-center text-gray-400">
           <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4">
             <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
           </div>
           <p>Upload a resume and click "Review Resume" to get started</p>
        </div>
      </div>
    </div>
  );
};

export default ResumeAnalyzer;