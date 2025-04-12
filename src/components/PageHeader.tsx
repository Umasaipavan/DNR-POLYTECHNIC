
import React from 'react';

interface PageHeaderProps {
  title: string;
  description?: string;
  image?: string;
}

const PageHeader = ({ title, description, image }: PageHeaderProps) => {
  return (
    <div className={`py-8 px-4 sm:px-6 lg:px-8 ${image ? 'relative text-white' : 'bg-white border-b'}`}>
      {image && (
        <div className="absolute inset-0 z-0">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black opacity-50"></div>
        </div>
      )}
      
      <div className="max-w-7xl mx-auto relative z-10">
        <h1 className="text-3xl font-bold text-primary">{title}</h1>
        {description && (
          <p className="mt-2 text-lg text-gray-600">{description}</p>
        )}
      </div>
    </div>
  );
};

export default PageHeader;
