
import React from 'react';

interface IngredientFormProps {
  ingredients: string;
  setIngredients: (value: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const MagicWandIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M9.528 1.718a.75.75 0 01.162.819A8.97 8.97 0 009 6a9 9 0 009 9 8.97 8.97 0 003.463-.69.75.75 0 01.981.981A10.501 10.501 0 0118 16.5a10.5 10.5 0 11-10.5-10.5c0-1.77.432-3.436 1.175-4.945a.75.75 0 01.853-.162z" clipRule="evenodd" />
    <path fillRule="evenodd" d="M12 2.25a.75.75 0 01.75.75v6a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM16.5 4.5a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V5.25a.75.75 0 01.75-.75zM18.75 9a.75.75 0 01.75.75v.008a.75.75 0 01-1.5 0V9.75a.75.75 0 01.75-.75z" clipRule="evenodd" />
  </svg>
);


export const IngredientForm: React.FC<IngredientFormProps> = ({ ingredients, setIngredients, onSubmit, isLoading }) => {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      if (!isLoading) {
        onSubmit();
      }
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200">
      <label htmlFor="ingredients" className="block text-lg font-medium text-gray-700 mb-2">
        What's in your pantry?
      </label>
      <p className="text-sm text-gray-500 mb-4">
        List your ingredients below, separated by commas or on new lines.
      </p>
      <textarea
        id="ingredients"
        name="ingredients"
        rows={5}
        value={ingredients}
        onChange={(e) => setIngredients(e.target.value)}
        onKeyDown={handleKeyDown}
        className="w-full p-3 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition duration-150 ease-in-out"
        placeholder="e.g., chicken breast, cherry tomatoes, garlic, olive oil, basil"
        disabled={isLoading}
      />
      <div className="mt-4 flex flex-col sm:flex-row justify-between items-center">
        <p className="text-xs text-gray-400 mb-2 sm:mb-0">
          Tip: Press <kbd className="font-sans font-semibold">Ctrl/Cmd + Enter</kbd> to submit.
        </p>
        <button
          type="button"
          onClick={onSubmit}
          disabled={isLoading || !ingredients.trim()}
          className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-orange-500 hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Generating...
            </>
          ) : (
            <>
              <MagicWandIcon className="w-5 h-5 mr-2" />
              Generate Recipe
            </>
          )}
        </button>
      </div>
    </div>
  );
};
