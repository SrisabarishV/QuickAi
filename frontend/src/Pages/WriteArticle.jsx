import React, { useState, useEffect } from 'react';
import { GoogleGenerativeAI } from "@google/generative-ai";


const API_KEY = import.meta.env.VITE_GEMINI_API_KEY; 

const WriteArticle = () => {
  const [topic, setTopic] = useState('');
  const [length, setLength] = useState('Short');
  const [isGenerating, setIsGenerating] = useState(false);
  
  // New States
  const [generatedContent, setGeneratedContent] = useState('');
  const [usageCount, setUsageCount] = useState(0);
  
  const MAX_LIMIT = 5; // User can generate 5 articles max

  // 1. Load usage count from Local Storage on mount
  useEffect(() => {
    const storedCount = localStorage.getItem('articleUsageCount');
    if (storedCount) {
      setUsageCount(parseInt(storedCount, 10));
    }
  }, []);

  console.log("Current API Key:", API_KEY);

  const handleGenerate = async () => {
    // 2. Check Limit
    if (usageCount >= MAX_LIMIT) {
      alert("You have reached your daily limit of 5 articles!");
      return;
    }

    if (!topic) {
        alert("Please enter a topic first.");
        return;
    }

    setIsGenerating(true);
    setGeneratedContent(''); // Clear previous results

    try {
      // 3. Initialize API
      const genAI = new GoogleGenerativeAI(API_KEY);
      const model = genAI.getGenerativeModel({ model: "gemini-pro" });

      // 4. Construct Prompt
      const prompt = `Write a ${length} article about "${topic}". 
      Format it nicely with headings. Do not include markdown code blocks like \`\`\`.`;

      // 5. Call API
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      setGeneratedContent(text);

      // 6. Update Usage Limit
      const newCount = usageCount + 1;
      setUsageCount(newCount);
      localStorage.setItem('articleUsageCount', newCount.toString());

    } catch (error) {
      console.error("Error generating content:", error);
      setGeneratedContent("Error: Failed to generate content. Please check your API key or try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-4rem)]">
      
      {/* Left Panel - Configuration */}
      <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <span className="text-indigo-500">✨</span> Article Configuration
            </h2>
            {/* Limit Badge */}
            <span className={`text-xs font-semibold px-2 py-1 rounded-full ${usageCount >= MAX_LIMIT ? 'bg-red-100 text-red-600' : 'bg-green-100 text-green-600'}`}>
                Credits: {usageCount}/{MAX_LIMIT}
            </span>
        </div>

        <div className="space-y-6 grow">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Article Topic</label>
            <input 
              type="text" 
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="The future of artificial intelligence is..." 
              className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Article Length</label>
            <div className="flex flex-wrap gap-3">
              {['Short (500-800 word)', 'Medium (800-1200 word)', 'Long (1200+ word)'].map((opt) => (
                <button
                  key={opt}
                  onClick={() => setLength(opt.split(' ')[0])}
                  className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                    length === opt.split(' ')[0]
                      ? 'bg-indigo-50 border-indigo-200 text-indigo-700'
                      : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        <button 
          onClick={handleGenerate}
          disabled={isGenerating || usageCount >= MAX_LIMIT}
          className={`w-full mt-6 text-white font-medium py-3 rounded-xl transition-colors flex items-center justify-center gap-2
            ${isGenerating || usageCount >= MAX_LIMIT ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-500 hover:bg-blue-600'}
          `}
        >
          {isGenerating ? 'Generating...' : (
            <>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
              {usageCount >= MAX_LIMIT ? 'Limit Reached' : 'Generate article'}
            </>
          )}
        </button>
      </div>

      {/* Right Panel - Result */}
      <div className="w-full lg:w-1/2 bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col">
        <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2 mb-6 w-full border-b pb-4">
           📝 Generated Content
        </h2>
        
        <div className="grow overflow-y-auto">
          {generatedContent ? (
            <div className="prose prose-sm max-w-none text-gray-700 whitespace-pre-wrap leading-relaxed">
                {/* Simply displaying text. For styling bold/headers, you might want a Markdown renderer later */}
                {generatedContent}
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-gray-400">
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mb-4">
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                </div>
                <p>Enter a topic and click "Generate article" to get started</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WriteArticle;