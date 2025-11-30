# Generative AI Chat Demo

A beautiful, interactive chat application demonstrating how **generative AI** works using DeepSeek LLM and the AI SDK.

## 🎯 What This Demo Shows

This project demonstrates:

- **Generative AI**: AI that creates new content (text responses) rather than just analyzing data
- **Generative UI**: AI dynamically generates UI components based on tool calls
- **Streaming**: Real-time text generation as the AI thinks and responds
- **Tool Calling**: AI decides when to use tools (weather, stocks, images)
- **AI SDK Integration**: Unified API for working with different LLM providers
- **DeepSeek LLM**: A powerful language model for generating human-like responses

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- A DeepSeek API key ([Get one here](https://platform.deepseek.com/))

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up your API keys:**
   
   Create a `.env.local` file in the root directory:
   ```bash
   DEEPSEEK_API_KEY=your_deepseek_api_key_here
   
   # Optional: For real image search (recommended)
   PEXELS_API_KEY=your_pexels_api_key_here
   # Get free API key at: https://www.pexels.com/api/
   
   # Optional: Alternative image API
   UNSPLASH_ACCESS_KEY=your_unsplash_access_key_here
   # Get free API key at: https://unsplash.com/developers
   ```
   
   **Note**: Image search will work without API keys using a fallback service, but for best results with search-specific images, add a Pexels API key (free).

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 💡 How Generative AI Works

### The Flow:

1. **User Input**: You type a message
2. **API Request**: Your message is sent to the `/api/chat` endpoint
3. **LLM Processing**: DeepSeek processes your message using its neural network
4. **Streaming Response**: The AI generates text token-by-token and streams it back
5. **Real-time Display**: You see the response appear in real-time as it's generated

### Key Concepts:

- **Generative**: Creates new content, not just retrieving existing data
- **Streaming**: Shows progress as the AI generates, not waiting for completion
- **Context-Aware**: Remembers conversation history for coherent responses
- **Probabilistic**: Uses probability distributions to choose the next word

## 🏗️ Project Structure

```
generative_ui_demo/
├── app/
│   ├── api/
│   │   └── chat/
│   │       └── route.ts      # API endpoint for chat
│   ├── page.tsx              # Main chat UI component
│   ├── page.css              # Chat interface styles
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Key Technologies

- **Next.js 14**: React framework with App Router
- **AI SDK**: Unified API for AI model interactions
- **DeepSeek**: Large Language Model provider
- **TypeScript**: Type-safe development
- **React Hooks**: `useChat` for chat state management

## 📝 Example Prompts to Try

**Text Generation:**
- "Explain how generative AI works"
- "Write a short poem about artificial intelligence"
- "What's the difference between generative AI and traditional AI?"

**Generative UI (Tool Calling):**
- "What's the weather in San Francisco?"
- "Get the stock price for AAPL"
- "Search for images of sunset"
- "Show me 3 pictures of mountains"
- "Find images of cute cats"

## 🎨 Features

- ✨ **Beautiful UI**: Modern, gradient-based design
- 🎨 **Generative UI**: Dynamic UI components (weather cards, stock cards, image galleries)
- 🔄 **Real-time Streaming**: See responses as they're generated
- 🛠️ **Tool Calling**: AI uses tools for weather, stocks, and image search
- 💬 **Chat History**: Maintains conversation context
- 📱 **Responsive**: Works on desktop and mobile
- ⚡ **Fast**: Optimized for performance
- 🖼️ **Image Search**: Real image search with Pexels API integration

## 🔐 Environment Variables

**Required:**
- `DEEPSEEK_API_KEY`: Your DeepSeek API key

**Optional (for enhanced features):**
- `PEXELS_API_KEY`: For real image search (recommended, free at https://www.pexels.com/api/)
- `UNSPLASH_ACCESS_KEY`: Alternative image API (free at https://unsplash.com/developers)

**Note**: Image search works without API keys using a fallback service, but adding a Pexels API key provides search-specific real images.

## 📚 Learn More

- [AI SDK Documentation](https://ai-sdk.dev/docs/introduction)
- [DeepSeek Platform](https://platform.deepseek.com/)
- [Next.js Documentation](https://nextjs.org/docs)

## 🤝 Contributing

Feel free to fork this project and experiment with:
- Different AI models
- Additional features (file uploads, code highlighting, etc.)
- Custom UI themes
- Advanced prompt engineering

## 📄 License

MIT License - feel free to use this for learning and experimentation!

---

**Built with ❤️ to demonstrate the power of generative AI**

