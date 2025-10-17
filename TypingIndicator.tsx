import React from 'react';

const ModelIcon: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-amber-400 flex-shrink-0 shadow-md border border-amber-500/50">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1.335A7.01 7.01 0 0117.335 11H18a1 1 0 110 2h-1.335a7.01 7.01 0 01-6.335 6.335V20a1 1 0 11-2 0v-1.335A7.01 7.01 0 012.665 13H2a1 1 0 110-2h.665A7.01 7.01 0 019 4.335V3a1 1 0 011-1zm0 2.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" clipRule="evenodd" />
        </svg>
    </div>
);

const TypingIndicator: React.FC = () => {
  return (
    <div className="flex items-start gap-3 justify-start max-w-2xl mr-auto">
        <ModelIcon />
      <div className="bg-gray-800 rounded-xl px-4 py-3 shadow-md flex items-center space-x-1.5">
        <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
        <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
        <div className="w-2 h-2 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
      </div>
    </div>
  );
};

export default TypingIndicator;