import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Chat } from '@google/genai';
import { initChat } from './services/geminiService';
import type { Message } from './types';
import { Role } from './types';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import TypingIndicator from './components/TypingIndicator';

const App: React.FC = () => {
  const [chat, setChat] = useState<Chat | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const chatInstance = initChat();
    setChat(chatInstance);
    setMessages([
      {
        role: Role.Model,
        content: "Sugeng rawuh. Kula Mbah Pri, ahli Primbon Jawa digital. Mangga, aturaken pitakèn panjenengan.",
      },
    ]);
  }, []);

  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = useCallback(async (text: string) => {
    if (!chat || isLoading || !text.trim()) return;

    setIsLoading(true);
    const userMessage: Message = { role: Role.User, content: text };
    
    setMessages(prev => [...prev, userMessage, { role: Role.Model, content: '' }]);

    try {
      const stream = await chat.sendMessageStream({ message: text });
      let fullResponse = '';
      for await (const chunk of stream) {
        fullResponse += chunk.text;
        setMessages(prev => {
          const newMessages = [...prev];
          newMessages[newMessages.length - 1] = { role: Role.Model, content: fullResponse };
          return newMessages;
        });
      }
    } catch (error) {
      console.error("Error sending message:", error);
      const errorMessage: Message = {
        role: Role.Model,
        content: "Nyuwun pangapunten, wonten alangan teknis. Mangga dipun cobi malih mangké.",
      };
      setMessages(prev => [...prev.slice(0, -1), errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [chat, isLoading]);


  return (
    <div className="flex flex-col h-screen bg-black font-merriweather text-gray-200">
        <header className="bg-gray-950 shadow-lg p-4 flex items-center justify-center border-b-2 border-amber-500">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-amber-400 mr-4" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1.335A7.01 7.01 0 0117.335 11H18a1 1 0 110 2h-1.335a7.01 7.01 0 01-6.335 6.335V20a1 1 0 11-2 0v-1.335A7.01 7.01 0 012.665 13H2a1 1 0 110-2h.665A7.01 7.01 0 019 4.335V3a1 1 0 011-1zm0 2.5a4.5 4.5 0 100 9 4.5 4.5 0 000-9z" clipRule="evenodd" />
             </svg>
            <h1 className="text-2xl md:text-3xl font-bold text-amber-400 font-cinzel tracking-wider">Mbah Pri</h1>
        </header>
      <main ref={chatContainerRef} className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}
        {isLoading && <TypingIndicator />}
      </main>
      <footer className="p-4 bg-gray-950/80 border-t border-amber-500/30 backdrop-blur-sm">
        <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      </footer>
    </div>
  );
};

export default App;