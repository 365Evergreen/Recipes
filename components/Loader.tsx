
import React from 'react';

const loadingMessages = [
  "Stirring up some ideas...",
  "Preheating the creative oven...",
  "Slicing and dicing the data...",
  "Simmering the perfect recipe...",
  "Consulting the master chefs...",
];

export const Loader: React.FC = () => {
    const [message, setMessage] = React.useState(loadingMessages[0]);

    React.useEffect(() => {
        const interval = setInterval(() => {
            setMessage(prevMessage => {
                const currentIndex = loadingMessages.indexOf(prevMessage);
                const nextIndex = (currentIndex + 1) % loadingMessages.length;
                return loadingMessages[nextIndex];
            });
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="text-center p-8 bg-white rounded-lg shadow-md border border-gray-100">
            <div className="w-16 h-16 border-4 border-orange-500 border-dashed rounded-full animate-spin mx-auto"></div>
            <p className="mt-4 text-lg font-semibold text-gray-700 transition-opacity duration-500">{message}</p>
        </div>
    );
};
