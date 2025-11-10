import React from 'react';
import { BLOG_POSTS } from '../constants';

interface BlogPageProps {
  onSelectPost: (postId: string) => void;
}

const BlogPage: React.FC<BlogPageProps> = ({ onSelectPost }) => {
  return (
    <div className="container mx-auto px-6 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-extrabold font-display text-dark">Aluxim AI Insights</h1>
        <p className="mt-4 max-w-3xl mx-auto text-lg text-text">
          Exploring the future of safety, technology, and artificial intelligence.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {BLOG_POSTS.map((post) => (
          <div 
            key={post.id}
            role="button"
            tabIndex={0}
            onClick={() => onSelectPost(post.id)}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelectPost(post.id)}
            className="bg-white rounded-lg border border-border shadow-md hover:shadow-xl hover:border-primary/50 transition-all duration-300 transform hover:-translate-y-2 flex flex-col overflow-hidden group cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            <div className="overflow-hidden h-56">
              <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"/>
            </div>
            <div className="p-6 flex flex-col flex-grow">
              <h2 className="text-xl font-bold font-display text-dark group-hover:text-primary transition-colors">{post.title}</h2>
              <p className="text-text text-sm mt-2 flex-grow">{post.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;