
import React, { useState } from 'react';
import { Language, Recipe } from '../types';
import { UI_TEXT, Icons, CATEGORIES } from '../constants';

interface AddRecipeModalProps {
  language: Language;
  onSave: (recipe: Recipe) => void;
  onClose: () => void;
}

export const AddRecipeModal: React.FC<AddRecipeModalProps> = ({ language, onSave, onClose }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [instructions, setInstructions] = useState('');
  const [category, setCategory] = useState(Object.values(CATEGORIES)[0]);

  const t = UI_TEXT[language];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecipe: Recipe = {
      id: Date.now().toString(),
      title,
      description,
      ingredients: ingredients.split(',').map(i => i.trim()),
      instructions: instructions.split('\n').map(i => i.trim()),
      nutrition: { calories: 'N/A', protein: 'N/A', carbs: 'N/A', fat: 'N/A' },
      language: language,
      createdAt: Date.now(),
      category: category,
      // Updated to use Pollinations for reliable image generation
      imageUrl: `https://image.pollinations.ai/prompt/delicious%20${encodeURIComponent(title)}%20food%20photography?width=800&height=600&nologo=true`
    };
    onSave(newRecipe);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
          <h2 className="font-bold text-lg">{t.addRecipe}</h2>
          <button onClick={onClose}><Icons.Close /></button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 overflow-y-auto space-y-4 flex-1">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">{t.enterDetails}</label>
            <input 
              required
              className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none"
              placeholder={t.recipeTitlePlaceholder}
              value={title}
              onChange={e => setTitle(e.target.value)}
            />
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
             <select 
               className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none bg-white"
               value={category}
               onChange={e => setCategory(e.target.value)}
             >
                {Object.values(CATEGORIES).map(cat => (
                   <option key={cat} value={cat}>{cat}</option>
                ))}
             </select>
          </div>

          <textarea 
            required
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none"
            placeholder={t.descPlaceholder}
            rows={2}
            value={description}
            onChange={e => setDescription(e.target.value)}
          />

          <textarea 
            required
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none"
            placeholder={t.ingPlaceholder}
            rows={3}
            value={ingredients}
            onChange={e => setIngredients(e.target.value)}
          />

          <textarea 
            required
            className="w-full p-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-brand-500 outline-none"
            placeholder={t.instPlaceholder}
            rows={4}
            value={instructions}
            onChange={e => setInstructions(e.target.value)}
          />
        </form>

        <div className="p-4 border-t bg-gray-50 flex gap-3">
          <button 
            type="button" 
            onClick={onClose}
            className="flex-1 py-3 text-gray-600 font-bold hover:bg-gray-200 rounded-xl transition"
          >
            {t.cancel}
          </button>
          <button 
            onClick={handleSubmit}
            className="flex-1 py-3 bg-brand-600 text-white font-bold rounded-xl shadow-lg hover:bg-brand-700 transition"
          >
            {t.save}
          </button>
        </div>
      </div>
    </div>
  );
};
