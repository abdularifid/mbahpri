import React from 'react';
import type { Message } from '../types';
import { Role } from '../types';

interface ChatMessageProps {
  message: Message;
}

const UserIcon: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-black font-bold text-lg font-merriweather flex-shrink-0 shadow-md">
        P
    </div>
);

const ModelIcon: React.FC = () => (
    <div className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-amber-400 flex-shrink-0 shadow-md border border-amber-500/50">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1.335A7.01 7.01 0 0117.335 11H18a1 1 0 110 2h-1.335a7.01 7.01 0 01-6.335 6.335V20a1 1 0 11-2 0v-1.335A7.01 7.01 0 012.665 13H2a1 1 0 110-2h.665A7.01 7.01 0 019 4.335V3a1 1 0 011-1zm0 2.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" clipRule="evenodd" />
        </svg>
    </div>
);


const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isUser = message.role === Role.User;

  if (message.role === Role.Model && !message.content.trim()) {
    return null;
  }

  const bubbleClasses = isUser
    ? 'bg-amber-500 text-black'
    : 'bg-gray-800 text-gray-200';
    
  const containerClasses = isUser
    ? 'justify-end'
    : 'justify-start';

  return (
    <div className={`flex items-start gap-3 max-w-2xl ${containerClasses} ${isUser ? 'ml-auto' : 'mr-auto'}`}>
      {!isUser && <ModelIcon />}
      <div className={`rounded-xl px-4 py-3 text-base shadow-md ${bubbleClasses}`}>
        <p className="whitespace-pre-wrap">{message.content}</p>
      </div>
       {isUser && <UserIcon />}
    </div>
  );
};

export default ChatMessage;