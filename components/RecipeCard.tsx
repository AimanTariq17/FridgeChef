
import React, { useState } from 'react';
import { Recipe, Language } from '../types';
import { UI_TEXT, Icons } from '../constants';

interface RecipeCardProps {
  recipe: Recipe;
  language: Language;
  onClick: (recipe: Recipe) => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe, language, onClick }) => {
  const [imgSrc, setImgSrc] = useState(recipe.imageUrl || "https://picsum.photos/400/300");

  return (
    <div 
      onClick={() => onClick(recipe)}
      className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transform transition hover:scale-[1.02] active:scale-95 border border-gray-100"
    >
      <div className="h-48 w-full relative bg-gray-200">
        <img 
          src={imgSrc} 
          alt={recipe.title} 
          loading="lazy"
          onError={() => setImgSrc(`https://placehold.co/600x400?text=${encodeURIComponent(recipe.title)}`)}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
           <Icons.Fire />
           {recipe.nutrition.calories}
        </div>
      </div>
      <div className="p-4">
        <h3 className="font-bold text-lg text-gray-800 mb-1 line-clamp-1">{recipe.title}</h3>
        <p className="text-gray-500 text-sm line-clamp-2">{recipe.description}</p>
        <div className="mt-3 flex justify-between items-center">
            <span className="text-xs text-brand-500 font-medium bg-brand-50 px-2 py-1 rounded">
                {recipe.ingredients.length} {UI_TEXT[language].ingredients}
            </span>
            <span className="text-brand-600 font-semibold text-sm hover:underline">
                {UI_TEXT[language].viewRecipe} &rarr;
            </span>
        </div>
      </div>
    </div>
  );
};
