
import React from 'react';

const ChefHatIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.375 2.25c-1.122 0-2.15.52-2.813 1.346-1.344-1.036-3.268-1.346-4.562-1.346-1.928 0-3.647.79-4.821 2.042a.75.75 0 00.999 1.114A5.968 5.968 0 0111 4.5c1.233 0 2.39.44 3.237 1.168.328-.15.682-.248 1.05-.327.352-.075.713-.11 1.088-.11.828 0 1.5.672 1.5 1.5s-.672 1.5-1.5 1.5c-.375 0-.736-.035-1.088-.11a4.43 4.43 0 00-1.05-.327A5.962 5.962 0 0111 8.25c-1.233 0-2.39-.44-3.237-1.168a.75.75 0 10-.999 1.114c1.175 1.252 2.893 2.04 4.821 2.04 1.294 0 3.218-.31 4.562-1.346.663.826 1.691 1.346 2.813 1.346 1.656 0 3-1.343 3-3V5.25c0-1.657-1.344-3-3-3z" />
    <path fillRule="evenodd" d="M12 12.75a.75.75 0 00-.75.75v6.75a.75.75 0 001.5 0v-6.75a.75.75 0 00-.75-.75z" clipRule="evenodd" />
    <path d="M7.5 15a.75.75 0 01.75-.75h2.25a.75.75 0 010 1.5H8.25A.75.75 0 017.5 15zM4.5 15a.75.75 0 01.75-.75h.75a.75.75 0 010 1.5h-.75A.75.75 0 014.5 15zM15 15.75a.75.75 0 000-1.5h2.25a.75.75 0 000 1.5H15zM18 15.75a.75.75 0 000-1.5h.75a.75.75 0 000 1.5h-.75z" />
  </svg>
);

export const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-center">
        <ChefHatIcon className="w-10 h-10 text-orange-500 mr-3" />
        <div>
            <h1 className="text-3xl font-bold font-serif text-gray-800 tracking-tight">PantryChef AI</h1>
            <p className="text-sm text-gray-500">Your Personal Recipe Generator</p>
        </div>
      </div>
    </header>
  );
};
