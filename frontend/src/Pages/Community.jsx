import React from 'react';

const Community = () => {
  const posts = [
    { id: 1, title: 'Cyberpunk City', author: 'Alex M.', type: 'Image', src: 'https://images.unsplash.com/photo-1515630278258-407f66498911?auto=format&fit=crop&w=400&q=80' },
    { id: 2, title: 'React Best Practices', author: 'Sarah D.', type: 'Article', src: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&w=400&q=80' },
    { id: 3, title: 'Space Exploration', author: 'John K.', type: 'Image', src: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80' },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Community Feed</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <div key={post.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
            <div className="h-48 overflow-hidden">
              <img src={post.src} alt={post.title} className="w-full h-full object-cover" />
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold px-2 py-1 bg-indigo-50 text-indigo-600 rounded-full">{post.type}</span>
                <span className="text-xs text-gray-500">by {post.author}</span>
              </div>
              <h3 className="font-bold text-gray-900">{post.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Community;