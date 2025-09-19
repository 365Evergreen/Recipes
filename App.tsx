
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { IngredientForm } from './components/IngredientForm';
import { Loader } from './components/Loader';
import { ErrorMessage } from './components/ErrorMessage';
import { RecipeCard } from './components/RecipeCard';
import { generateRecipe } from './services/geminiService';
import type { Recipe } from './types';
import { InitialState } from './components/InitialState';

const App: React.FC = () => {
  const [ingredients, setIngredients] = useState<string>('');
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateRecipe = useCallback(async () => {
    if (!ingredients.trim()) {
      setError('Please enter some ingredients.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setRecipe(null);

    try {
      const generatedRecipe = await generateRecipe(ingredients);
      setRecipe(generatedRecipe);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, [ingredients]);

  const renderContent = () => {
    if (isLoading) {
      return <Loader />;
    }
    if (error) {
      return <ErrorMessage message={error} />;
    }
    if (recipe) {
      return <RecipeCard recipe={recipe} />;
    }
    return <InitialState />;
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-800">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="max-w-3xl mx-auto">
          <IngredientForm
            ingredients={ingredients}
            setIngredients={setIngredients}
            onSubmit={handleGenerateRecipe}
            isLoading={isLoading}
          />
          <div className="mt-8 md:mt-12">
            {renderContent()}
          </div>
        </div>
      </main>
      <footer className="text-center py-4 text-sm text-gray-500">
        <p>Powered by Google Gemini API</p>
      </footer>
    </div>
  );
};

export default App;
