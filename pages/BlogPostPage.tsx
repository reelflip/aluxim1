import React from 'react';
import type { BlogPost } from '../types';

interface BlogPostPageProps {
  post: BlogPost;
  onBack: () => void;
}

const BlogPostPage: React.FC<BlogPostPageProps> = ({ post, onBack }) => {
  const renderContent = () => {
    return post.content.map((block, index) => {
      if (block.type === 'heading') {
        return <h2 key={index} className="text-2xl md:text-3xl font-bold font-display text-dark mt-8 mb-4">{block.text}</h2>;
      }
      return <p key={index} className="text-lg text-text leading-relaxed mb-4 whitespace-pre-line">{block.text}</p>;
    });
  };

  return (
    <div className="container mx-auto px-6 py-16">
      <div className="max-w-4xl mx-auto">
        <button onClick={onBack} className="text-primary font-semibold mb-8 hover:underline">
          &larr; Back to Blog
        </button>

        <article>
          <h1 className="text-4xl md:text-5xl font-extrabold font-display text-dark leading-tight mb-8">{post.title}</h1>
          
          <img src={post.imageUrl} alt={post.title} className="w-full h-auto max-h-[450px] object-cover rounded-lg shadow-xl mb-12" />

          <div className="prose prose-lg max-w-none">
            {renderContent()}
          </div>
        </article>
      </div>
    </div>
  );
};

export default BlogPostPage;