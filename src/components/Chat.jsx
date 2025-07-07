'use client'
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import axios from 'axios';

const Chat = () => {
    const [isChatOpen, setIsChatOpen] = useState(false);
    const [messages, setMessages] = useState([]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const messagesEndRef = useRef(null);
    const chatContainerRef = useRef(null);

    const handleChatToggle = () => {
        setIsChatOpen(!isChatOpen);
    };

    const sendMessageToBackend = async (message) => {
        setIsLoading(true);
        setMessages((prevMessages) => [...prevMessages, { text: message, sender: 'user' }]);
        setInputMessage('');

        try {
            const response = await axios.post('/api/chat', {
                messages: [...messages, { text: message, sender: 'user' }],
            });

            const aiResponse = response.data.text;
            setMessages((prevMessages) => [...prevMessages, { text: aiResponse, sender: 'gemini' }]);

        } catch (error) {
            console.error('Error communicating with backend:', error);
            const errorMessage = error.response?.data?.error || "Oops! Something went wrong. Please try again.";
            setMessages((prevMessages) => [...prevMessages, { text: errorMessage, sender: 'gemini' }]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSendMessage = (e) => {
        e.preventDefault();
        if (inputMessage.trim()) {
            sendMessageToBackend(inputMessage);
        }
    };

    useEffect(() => {
        if (isChatOpen && messages.length === 0) {
            setMessages([
                {
                    text: "Hi there! I'm Pranav. Welcome to my portfolio! I'm happy to chat about my projects, my skills, or anything else you'd like to know about me. What can I tell you?",
                    sender: 'gemini',
                },
            ]);
        }
    }, [isChatOpen, messages.length]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isLoading]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (isChatOpen && chatContainerRef.current && !chatContainerRef.current.contains(event.target)) {
                const isToggleButton = event.target instanceof Node && event.target.closest('.chat-toggle-button');
                if (!isToggleButton) {
                    setIsChatOpen(false);
                }
            }
        };

        if (isChatOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isChatOpen]);

    return (
        <div className='fixed bottom-4 right-4 z-50'>
            {isChatOpen && (
                <div
                    ref={chatContainerRef}
                    className='
                        absolute bottom-16 right-0
                        bg-[var(--color-skill-card-bg)] rounded-md shadow-lg border-[var(--color-skill-card-border)] border
                        w-80 h-[420px] flex flex-col
                        transform transition-all duration-300 ease-in-out scale-100 opacity-100
                        overflow-hidden
                    '
                >
                    <div className='
                        p-3 border-b border-[var(--color-skill-card-border)]
                        flex justify-between items-center
                    '>
                        <h2 className='text-lg font-semibold text-[var(--color-skill-card-heading)]'>Chat with Pranav</h2>
                        <button
                            onClick={handleChatToggle}
                            className='text-[var(--color-skill-tag-text)] hover:text-[var(--color-skill-card-heading)] focus:outline-none text-xl'
                            aria-label="Close chat"
                        >
                            &times;
                        </button>
                    </div>

                    <div
                        id='chat-messages-container'
                        className='flex-1 p-3 overflow-y-auto space-y-2 scrollbar-hide'
                    >
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`
                                        px-3 py-2 rounded-lg max-w-[85%] text-sm break-words
                                        ${msg.sender === 'user'
                                            ? 'bg-[var(--color-skill-tag-bg)] text-[var(--color-skill-tag-text)] rounded-br-none ml-auto'
                                            : 'bg-[var(--color-skill-card-bg)] text-[var(--color-skill-card-heading)] rounded-bl-none mr-auto'
                                        }
                                    `}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        {isLoading && (
                            <div className="flex justify-start">
                                <div className="px-3 py-2 rounded-lg bg-[var(--color-skill-card-bg)] text-[var(--color-skill-card-heading)] max-w-[85%]">
                                    Typing...
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <form onSubmit={handleSendMessage} className='p-2 border-t border-[var(--color-skill-card-border)] flex items-center bg-[var(--color-skill-card-bg)]'>
                        <input
                            type='text'
                            value={inputMessage}
                            onChange={(e) => setInputMessage(e.target.value)}
                            placeholder='Type your message...'
                            className='
                                flex-1 p-2 rounded-md border border-[var(--color-skill-card-border)]
                                focus:outline-none focus:ring-1 focus:ring-[var(--primary-color)]
                                bg-[var(--color-skill-tag-bg)] text-[var(--color-skill-tag-text)] text-sm
                            '
                            disabled={isLoading}
                        />
                        <button
                            type='submit'
                            className='
                                bg-[var(--color-button-secondary-bg-light)] text-[var(--color-button-secondary-text-light)] font-semibold p-2 ml-2 rounded-md
                                hover:bg-[color:var(--color-blog-button-hover-bg)] focus:outline-none focus:ring-2 focus:ring-[var(--color-blog-button-border)]
                                disabled:opacity-50 disabled:cursor-not-allowed text-sm
                            '
                            disabled={isLoading || !inputMessage.trim()}
                        >
                            Send
                        </button>
                    </form>
                </div>
            )}

            <div
                onClick={handleChatToggle}
                className={`
                    absolute right-0 bottom-0
                    bg-[var(--color-button-primary-bg-light)] text-[var(--color-button-primary-text-light)] p-3 rounded-full shadow-md cursor-pointer
                    flex justify-center items-center chat-toggle-button
                    transform transition-all duration-300 ease-in-out
                    hover:bg-[color:var(--color-blog-button-hover-bg)] active:scale-95
                `}
                aria-label={isChatOpen ? "Close chat" : "Open chat"}
            >
                <button className="focus:outline-none h-6 w-6">
                    <Image src='/images/message.svg' className='invert' alt='message svg' width={40} height={40} />
                </button>
            </div>
        </div>
    );
};

export default Chat;