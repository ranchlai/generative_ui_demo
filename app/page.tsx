'use client';

import { useChat } from '@ai-sdk/react';
import { DefaultChatTransport } from 'ai';
import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Weather } from '@/components/weather';
import { Stock } from '@/components/stock';
import { ImageGallery } from '@/components/image-gallery';
import { UserForm } from '@/components/user-form';
import './page.css';

export default function ChatPage() {
  const [input, setInput] = useState('');
  const { messages, sendMessage, status } = useChat({
    transport: new DefaultChatTransport({ api: '/api/chat' }),
  });

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isLoading = status === 'streaming' || status === 'submitted';

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    
    const userMessage = input.trim();
    setInput('');
    
    sendMessage({ text: userMessage });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h1>🎨 Generative UI Demo</h1>
        <p className="subtitle">Powered by DeepSeek LLM</p>
        <div className="info-badge">
          <span>✨ Streaming responses • Dynamic UI components • Tool calling</span>
        </div>
      </div>

      <div className="messages-container">
        {messages.length === 0 && (
          <div className="welcome-message">
            <div className="welcome-icon">💬</div>
            <h2>Welcome to the Generative AI Demo!</h2>
            <p>
              This chat demonstrates how generative AI works using:
            </p>
            <ul>
              <li><strong>DeepSeek LLM</strong> - The language model generating responses</li>
              <li><strong>AI SDK</strong> - Unified API for AI interactions</li>
              <li><strong>Generative UI</strong> - AI generates UI components dynamically</li>
              <li><strong>Tool Calling</strong> - AI decides when to use tools</li>
            </ul>
            <p className="try-prompt">
              Try asking: "What's the weather in San Francisco?", "Get the stock price for AAPL", or "Search for images of sunset"
            </p>
          </div>
        )}

        {messages.map((message) => (
          <div
            key={message.id}
            className={`message ${message.role === 'user' ? 'user-message' : 'ai-message'}`}
          >
            <div className="message-avatar">
              {message.role === 'user' ? '👤' : '🤖'}
            </div>
            <div className="message-content">
              {message.parts && message.parts.length > 0 ? (
                message.parts.map((part: any, index: number) => {
                  // Handle text parts
                  if (part.type === 'text') {
                    const textContent = part.text || '';
                    return (
                      <div key={index} className="message-text">
                        <ReactMarkdown>{textContent}</ReactMarkdown>
                      </div>
                    );
                  }

                  // Handle weather tool parts
                  if (part.type === 'tool-displayWeather') {
                    switch (part.state) {
                      case 'input-available':
                        return (
                          <div key={index} className="tool-loading">
                            <div className="loading-spinner"></div>
                            <span>Loading weather for {part.input?.location || '...'}...</span>
                          </div>
                        );
                      case 'output-available':
                        return (
                          <div key={index} className="tool-output">
                            <Weather {...part.output} />
                          </div>
                        );
                      case 'output-error':
                        return (
                          <div key={index} className="tool-error">
                            ❌ Error loading weather: {part.errorText || 'Unknown error'}
                          </div>
                        );
                      default:
                        return null;
                    }
                  }

                  // Handle stock tool parts
                  if (part.type === 'tool-getStockPrice') {
                    switch (part.state) {
                      case 'input-available':
                        return (
                          <div key={index} className="tool-loading">
                            <div className="loading-spinner"></div>
                            <span>Loading stock price for {part.input?.symbol || '...'}...</span>
                          </div>
                        );
                      case 'output-available':
                        return (
                          <div key={index} className="tool-output">
                            <Stock {...part.output} />
                          </div>
                        );
                      case 'output-error':
                        return (
                          <div key={index} className="tool-error">
                            ❌ Error loading stock: {part.errorText || 'Unknown error'}
                          </div>
                        );
                      default:
                        return null;
                    }
                  }

                  // Handle image search tool parts
                  if (part.type === 'tool-searchImages') {
                    switch (part.state) {
                      case 'input-available':
                        return (
                          <div key={index} className="tool-loading">
                            <div className="loading-spinner"></div>
                            <span>Searching for images of "{part.input?.query || '...'}"...</span>
                          </div>
                        );
                      case 'output-available':
                        return (
                          <div key={index} className="tool-output">
                            <ImageGallery {...part.output} />
                          </div>
                        );
                      case 'output-error':
                        return (
                          <div key={index} className="tool-error">
                            ❌ Error searching images: {part.errorText || 'Unknown error'}
                          </div>
                        );
                      default:
                        return null;
                    }
                  }

                  // Handle user info form tool parts
                  if (part.type === 'tool-getUserInfo') {
                    switch (part.state) {
                      case 'input-available':
                        return (
                          <div key={index} className="tool-loading">
                            <div className="loading-spinner"></div>
                            <span>Preparing form...</span>
                          </div>
                        );
                      case 'output-available':
                        return (
                          <div key={index} className="tool-output">
                            <UserForm 
                              {...part.output} 
                              onSubmit={(data) => {
                                // Format the form data as a readable message
                                const nameField = part.output.fields?.find((f: any) => f.name === 'name');
                                const genderField = part.output.fields?.find((f: any) => f.name === 'gender');
                                
                                const nameLabel = nameField?.label || 'Name';
                                const genderLabel = genderField?.label || 'Gender';
                                
                                const genderValue = genderField?.options?.find(
                                  (opt: any) => opt.value === data.gender
                                )?.label || data.gender;
                                
                                const message = `Here's my information:\n- ${nameLabel}: ${data.name}\n- ${genderLabel}: ${genderValue}`;
                                
                                // Send the form data as a user message
                                sendMessage({ text: message });
                              }}
                            />
                          </div>
                        );
                      case 'output-error':
                        return (
                          <div key={index} className="tool-error">
                            ❌ Error loading form: {part.errorText || 'Unknown error'}
                          </div>
                        );
                      default:
                        return null;
                    }
                  }

                  return null;
                })
              ) : (
                <div className="message-text">
                  {message.role === 'user' 
                    ? (message.parts?.[0] && 'text' in message.parts[0] 
                        ? message.parts[0].text || '' 
                        : '') 
                    : 'No content'}
                </div>
              )}
              {message.role === 'assistant' && (
                <div className="message-meta">
                  Generated by DeepSeek • Generative UI enabled
                </div>
              )}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="message ai-message">
            <div className="message-avatar">🤖</div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} className="input-form">
        <input
          value={input || ''}
          onChange={handleInputChange}
          placeholder="Type your message here..."
          disabled={isLoading}
          className="chat-input"
        />
        <button
          type="submit"
          disabled={isLoading || !input?.trim()}
          className="send-button"
        >
          {isLoading ? '⏳' : '📤'}
        </button>
      </form>

      <div className="footer">
        <p>
          This demo showcases <strong>Generative UI</strong> - AI that dynamically generates UI components
          based on tool calls. Try asking about weather, stock prices, or search for images!
        </p>
      </div>
    </div>
  );
}

