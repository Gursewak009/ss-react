import React from "react";

export default function NewsCard({ article }) {
  const { title, description, url, image, source } = article;

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-lg transition flex flex-col overflow-hidden">
   
      {image && (
        <img
          src={image}
          alt={title}
          className="h-48 sm:h-56 md:h-64 w-full object-cover"
        />
      )}

     
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg sm:text-xl font-semibold mb-2 line-clamp-2">
          {title}
        </h3>

        <p className="text-sm sm:text-base text-gray-600 flex-1 line-clamp-3">
          {description}
        </p>

        {source?.name && (
          <span className="text-xs text-gray-400 mt-2">{source.name}</span>
        )}

        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 text-blue-600 font-medium hover:underline"
        >
          Read More →
        </a>
      </div>
    </div>
  );
}
