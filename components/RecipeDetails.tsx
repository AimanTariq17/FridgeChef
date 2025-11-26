import React, { useState, useEffect } from 'react';
import { Recipe, Language, RestaurantResult } from '../types';
import { UI_TEXT, Icons } from '../constants';
import { findNearbyRestaurants } from '../services/geminiService';

interface RecipeDetailsProps {
  recipe: Recipe;
  language: Language;
  onBack: () => void;
}

export const RecipeDetails: React.FC<RecipeDetailsProps> = ({ recipe, language, onBack }) => {
  const [restaurants, setRestaurants] = useState<RestaurantResult[]>([]);
  const [loadingRestaurants, setLoadingRestaurants] = useState(false);
  const [showRestaurants, setShowRestaurants] = useState(false);

  const t = UI_TEXT[language];

  const handleOrderClick = async () => {
    if (showRestaurants) {
        setShowRestaurants(false);
        return;
    }

    setLoadingRestaurants(true);
    setShowRestaurants(true);

    try {
      if ("geolocation" in navigator) {
        navigator.geolocation.getCurrentPosition(async (position) => {
          const results = await findNearbyRestaurants(recipe.title, position.coords);
          setRestaurants(results);
          setLoadingRestaurants(false);
        }, (err) => {
            console.error(err);
            setLoadingRestaurants(false);
            // Fallback if no location, maybe show empty state
        });
      } else {
         setLoadingRestaurants(false);
         alert("Geolocation not supported");
      }
    } catch (e) {
      console.error(e);
      setLoadingRestaurants(false);
    }
  };

  return (
    <div className="pb-24 animate-fade-in">
      {/* Header Image */}
      <div className="relative h-72 w-full">
        <img 
          src={recipe.imageUrl} 
          alt={recipe.title} 
          className="w-full h-full object-cover"
        />
        <button 
          onClick={onBack}
          className="absolute top-4 left-4 bg-white/90 p-2 rounded-full shadow-lg hover:bg-white text-gray-800"
        >
          <Icons.ArrowLeft />
        </button>
      </div>

      <div className="px-5 py-6 max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{recipe.title}</h1>
        <p className="text-gray-600 leading-relaxed mb-6">{recipe.description}</p>

        {/* Nutrition Cards */}
        <div className="grid grid-cols-4 gap-2 mb-8">
            {[
                { label: t.calories, value: recipe.nutrition.calories },
                { label: t.protein, value: recipe.nutrition.protein },
                { label: t.carbs, value: recipe.nutrition.carbs },
                { label: t.fat, value: recipe.nutrition.fat },
            ].map((nut, idx) => (
                <div key={idx} className="bg-brand-50 p-2 rounded-xl text-center border border-brand-100">
                    <span className="block text-xs text-brand-900 uppercase font-bold tracking-wider">{nut.label}</span>
                    <span className="block text-sm font-bold text-brand-600 mt-1">{nut.value}</span>
                </div>
            ))}
        </div>

        {/* Ingredients */}
        <div className="mb-8">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-brand-500 rounded-full block"></span>
                {t.ingredients}
            </h2>
            <ul className="space-y-2">
                {recipe.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-start gap-3 p-3 bg-white rounded-lg shadow-sm border border-gray-100">
                        <div className="w-1.5 h-1.5 rounded-full bg-brand-400 mt-2 shrink-0" />
                        <span className="text-gray-700">{ing}</span>
                    </li>
                ))}
            </ul>
        </div>

        {/* Instructions */}
        <div className="mb-10">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-brand-500 rounded-full block"></span>
                {t.instructions}
            </h2>
            <div className="space-y-6">
                {recipe.instructions.map((step, i) => (
                    <div key={i} className="flex gap-4">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-brand-100 text-brand-600 flex items-center justify-center font-bold text-sm">
                            {i + 1}
                        </div>
                        <p className="text-gray-700 mt-1 leading-relaxed">{step}</p>
                    </div>
                ))}
            </div>
        </div>

        {/* Order Nearby */}
        <div className="bg-gray-900 rounded-2xl p-6 text-white shadow-xl">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold">{t.findNearby}</h2>
                <Icons.Map />
            </div>
            <p className="text-gray-400 text-sm mb-4">
                Don't feel like cooking? Find {recipe.title} near you.
            </p>
            
            {!showRestaurants && (
                <button 
                    onClick={handleOrderClick}
                    className="w-full py-3 bg-brand-500 hover:bg-brand-600 rounded-xl font-bold transition-colors"
                >
                    {t.findNearby}
                </button>
            )}

            {showRestaurants && (
                <div className="space-y-3">
                    {loadingRestaurants ? (
                        <div className="text-center py-4 text-gray-400 animate-pulse">
                            {t.findingRestaurants}
                        </div>
                    ) : restaurants.length > 0 ? (
                        restaurants.map((r, i) => (
                            <a 
                                key={i} 
                                href={r.uri} 
                                target="_blank" 
                                rel="noreferrer"
                                className="block bg-gray-800 p-3 rounded-lg hover:bg-gray-700 transition flex justify-between items-center"
                            >
                                <div>
                                    <div className="font-bold text-brand-100">{r.name}</div>
                                    <div className="text-xs text-gray-400">{r.address}</div>
                                </div>
                                <span className="text-gray-400">↗</span>
                            </a>
                        ))
                    ) : (
                        <div className="text-center py-4 text-gray-500 text-sm">
                            {t.noRestaurants}
                        </div>
                    )}
                </div>
            )}
        </div>

      </div>
    </div>
  );
};