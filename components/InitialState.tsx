
import React from 'react';

const PlateIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.82m5.84-2.56a14.953 14.953 0 00-5.84-2.56m0 0a14.953 14.953 0 01-5.84 2.56m5.84-2.56v-4.82a9 9 0 005.84-7.38h-4.82m-5.84 7.38v5.18a9 9 0 005.84-7.38h-4.82m-5.84-2.56a14.953 14.953 0 00-5.84 2.56m5.84-2.56v-4.82a9 9 0 015.84-7.38h-4.82m-5.84 7.38h5.18M3.44 9.38A9 9 0 0115.59 2.25v2.13m-12.15 5a9 9 0 012.13-5.18m10.02 5.18v5.18a9 9 0 01-5.18-10.02h5.18M12 12a3 3 0 100-6 3 3 0 000 6z" />
  </svg>
);


export const InitialState: React.FC = () => {
  return (
    <div className="text-center p-8 bg-white/50 rounded-lg border-2 border-dashed border-gray-300">
      <PlateIcon className="w-16 h-16 mx-auto text-gray-400" />
      <h3 className="mt-4 text-xl font-semibold text-gray-700">Ready to Cook?</h3>
      <p className="mt-1 text-gray-500">
        Enter your ingredients above and let our AI chef whip up a custom recipe just for you!
      </p>
    </div>
  );
};
