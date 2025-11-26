
import React, { useState, useEffect } from 'react';
import { Language, Recipe, ViewState } from './types';
import { UI_TEXT, Icons, STATIC_RECIPES, CATEGORIES } from './constants';
import { analyzeFridgeAndSuggestRecipe, generateRecipeImage } from './services/geminiService';
import { RecipeCard } from './components/RecipeCard';
import { RecipeDetails } from './components/RecipeDetails';
import { AddRecipeModal } from './components/AddRecipeModal';

const App = () => {
  const [language, setLanguage] = useState<Language>(Language.ENGLISH);
  const [view, setView] = useState<ViewState>('HOME');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusText, setStatusText] = useState("");
  const [libraryTab, setLibraryTab] = useState<'SAVED' | 'EXPLORE'>('SAVED');
  const [showAddModal, setShowAddModal] = useState(false);
  
  // Explore Tab Filters
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const t = UI_TEXT[language];

  useEffect(() => {
    const saved = localStorage.getItem('fridgechef_recipes');
    if (saved) {
      setRecipes(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('fridgechef_recipes', JSON.stringify(recipes));
  }, [recipes]);

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    setStatusText(t.analyzing);

    const reader = new FileReader();
    reader.onloadend = async () => {
      try {
        const base64String = reader.result as string;
        const recipeData = await analyzeFridgeAndSuggestRecipe(base64String, language);
        setStatusText(t.generating);
        const imageUrl = await generateRecipeImage(recipeData.title, recipeData.description);
        
        const newRecipe: Recipe = {
          id: Date.now().toString(),
          ...recipeData,
          imageUrl,
          language,
          createdAt: Date.now()
        };

        setRecipes(prev => [newRecipe, ...prev]);
        setSelectedRecipe(newRecipe);
        setView('DETAILS');
      } catch (error) {
        alert("Something went wrong. Please try again.");
        console.error(error);
      } finally {
        setIsProcessing(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === Language.ENGLISH ? Language.URDU : Language.ENGLISH);
  };

  const handleManualSave = (newRecipe: Recipe) => {
     setRecipes(prev => [newRecipe, ...prev]);
     setLibraryTab('SAVED');
  };

  const renderContent = () => {
    if (isProcessing) {
      return (
        <div className="flex flex-col items-center justify-center h-screen bg-white">
          <div className="w-16 h-16 border-4 border-brand-200 border-t-brand-500 rounded-full animate-spin mb-6"></div>
          <h2 className="text-xl font-bold text-gray-800 animate-pulse">{statusText}</h2>
          <p className="text-gray-500 mt-2">Gemini 2.5 is working its magic...</p>
        </div>
      );
    }

    if (view === 'DETAILS' && selectedRecipe) {
      return (
        <RecipeDetails 
          recipe={selectedRecipe} 
          language={language} 
          onBack={() => setView('LIBRARY')} 
        />
      );
    }

    if (view === 'LIBRARY') {
      let displayRecipes = libraryTab === 'SAVED' ? recipes : STATIC_RECIPES[language];

      // Filter logic for Explore tab
      if (libraryTab === 'EXPLORE' && selectedCategory !== "All") {
         displayRecipes = displayRecipes.filter(r => r.category === selectedCategory);
      }

      return (
        <div className="pb-24 px-4 pt-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-900">{t.libraryTitle}</h2>
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-brand-100 text-brand-600 p-2 rounded-full hover:bg-brand-200 transition"
            >
              <Icons.Plus />
            </button>
          </div>

          {/* Library Tabs */}
          <div className="bg-gray-100 p-1 rounded-xl flex gap-1 mb-6">
            <button 
              onClick={() => setLibraryTab('SAVED')}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all duration-200 ${libraryTab === 'SAVED' ? 'bg-white text-brand-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {t.myScans}
            </button>
            <button 
              onClick={() => setLibraryTab('EXPLORE')}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all duration-200 flex items-center justify-center gap-1 ${libraryTab === 'EXPLORE' ? 'bg-white text-brand-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <span className="w-4 h-4"><Icons.Globe /></span>
              {t.explore}
            </button>
          </div>

          {/* Categories for Explore */}
          {libraryTab === 'EXPLORE' && (
            <div className="mb-6 overflow-x-auto no-scrollbar flex gap-2 pb-2">
                <button 
                  onClick={() => setSelectedCategory("All")}
                  className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${selectedCategory === "All" ? 'bg-brand-600 text-white' : 'bg-white border border-gray-200 text-gray-600'}`}
                >
                  {t.allRegions}
                </button>
                {Object.values(CATEGORIES).map(cat => (
                  <button 
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${selectedCategory === cat ? 'bg-brand-600 text-white' : 'bg-white border border-gray-200 text-gray-600'}`}
                  >
                    {cat}
                  </button>
                ))}
            </div>
          )}

          {displayRecipes.length === 0 ? (
            <div className="text-center mt-20 text-gray-400">
               <Icons.Book />
               <p className="mt-4">{t.emptyLibrary}</p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {displayRecipes.map(recipe => (
                <RecipeCard 
                  key={recipe.id} 
                  recipe={recipe} 
                  language={language}
                  onClick={(r) => { setSelectedRecipe(r); setView('DETAILS'); }}
                />
              ))}
            </div>
          )}
        </div>
      );
    }

    // HOME VIEW
    return (
      <div className="flex flex-col h-full bg-brand-50 relative pb-24">
        <div className="flex-1 flex flex-col items-center justify-center px-6 text-center z-10">
          <div className="mb-8 p-6 bg-white rounded-full shadow-xl shadow-brand-100">
            <span className="text-6xl">🥗</span>
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-2">{t.homeWelcome}</h1>
          <p className="text-lg text-gray-600 mb-8 max-w-xs mx-auto">{t.homeSubtitle}</p>
          
          <label className="group relative inline-flex items-center justify-center cursor-pointer">
             <input 
                type="file" 
                accept="image/*" 
                className="hidden" 
                onChange={handleFileUpload}
             />
             <div className="absolute -inset-1 bg-gradient-to-r from-brand-600 to-orange-400 rounded-full blur opacity-30 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
             <div className="relative bg-brand-600 text-white font-bold text-lg py-4 px-8 rounded-full shadow-lg flex items-center gap-3 hover:bg-brand-500 transition-all active:scale-95">
                <Icons.Camera />
                <span>{t.uploadBtn}</span>
             </div>
          </label>
        </div>
        
        {/* Decorative blobs */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans max-w-md mx-auto shadow-2xl overflow-hidden relative border-x border-gray-100">
      
      {showAddModal && (
        <AddRecipeModal 
          language={language}
          onClose={() => setShowAddModal(false)}
          onSave={handleManualSave}
        />
      )}

      {/* Top Bar */}
      {!isProcessing && view !== 'DETAILS' && (
        <header className="px-6 py-4 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-20">
            <span className="font-black text-xl text-brand-600 tracking-tight">FridgeChef</span>
            <button 
                onClick={toggleLanguage} 
                className="text-xs font-bold bg-gray-100 px-3 py-1.5 rounded-full hover:bg-gray-200 transition text-gray-600 uppercase tracking-wider"
            >
                {language === Language.ENGLISH ? '🇬🇧 EN' : '🇵🇰 UR'}
            </button>
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto no-scrollbar scroll-smooth">
        {renderContent()}
      </main>

      {/* Bottom Nav */}
      {!isProcessing && view !== 'DETAILS' && (
        <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-8 py-4 flex justify-around items-center z-30 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
           <button 
             onClick={() => setView('HOME')}
             className={`flex flex-col items-center gap-1 transition-colors ${view === 'HOME' ? 'text-brand-600' : 'text-gray-400 hover:text-gray-600'}`}
           >
             <Icons.Camera />
             <span className="text-[10px] font-bold uppercase tracking-wider">{t.scanTitle}</span>
           </button>
           
           <button 
             onClick={() => setView('LIBRARY')}
             className={`flex flex-col items-center gap-1 transition-colors ${view === 'LIBRARY' ? 'text-brand-600' : 'text-gray-400 hover:text-gray-600'}`}
           >
             <Icons.Book />
             <span className="text-[10px] font-bold uppercase tracking-wider">{t.libraryTitle}</span>
           </button>
        </nav>
      )}
    </div>
  );
};

export default App;
