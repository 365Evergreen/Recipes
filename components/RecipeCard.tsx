
import React from 'react';
import type { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
}

const ClockIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const UsersIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197" />
    </svg>
);

const LightBulbIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
    </svg>
);

export const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  return (
    <div className="bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden animate-fade-in">
      <div className="p-6 md:p-8">
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-gray-900 mb-2">{recipe.recipeName}</h2>
        <p className="text-gray-600 mb-6">{recipe.description}</p>
        
        <div className="flex flex-wrap gap-4 md:gap-6 text-sm text-gray-700 mb-6 border-t border-b border-gray-200 py-4">
          <div className="flex items-center">
            <ClockIcon />
            <span><strong>Prep:</strong> {recipe.prepTime}</span>
          </div>
          <div className="flex items-center">
            <ClockIcon />
            <span><strong>Cook:</strong> {recipe.cookTime}</span>
          </div>
          <div className="flex items-center">
            <UsersIcon />
            <span><strong>Serves:</strong> {recipe.servings}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold text-gray-800 mb-3 border-b-2 border-orange-400 pb-2">Ingredients</h3>
            <ul className="space-y-2 list-disc list-inside text-gray-700">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-gray-800 mb-3 border-b-2 border-orange-400 pb-2">Instructions</h3>
            <ol className="space-y-4 text-gray-700">
              {recipe.instructions.map((step, index) => (
                <li key={index} className="flex">
                  <span className="flex-shrink-0 bg-orange-500 text-white rounded-full h-6 w-6 text-sm font-bold flex items-center justify-center mr-3">{index + 1}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {recipe.proTip && (
            <div className="mt-8 bg-amber-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                <div className="flex">
                    <div className="flex-shrink-0">
                        <LightBulbIcon />
                    </div>
                    <div className="ml-3">
                        <p className="text-sm font-bold text-yellow-800">Pro Tip</p>
                        <p className="text-sm text-yellow-700 mt-1">{recipe.proTip}</p>
                    </div>
                </div>
            </div>
        )}
      </div>
    </div>
  );
};

// Add fade-in animation to tailwind config or a style tag if needed.
// For simplicity, we can rely on a simple CSS class added to index.html if necessary,
// but for this component, we'll assume it's part of a global stylesheet or configured in tailwind.
// Here is a keyframe for use in index.html <style> tag if needed:
/*
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
.animate-fade-in {
  animation: fadeIn 0.5s ease-out forwards;
}
*/
