import { tool as createTool } from 'ai';
import { z } from 'zod';

// Weather tool - simulates fetching weather information
export const weatherTool = createTool({
  description: 'Display the weather for a location',
  inputSchema: z.object({
    location: z.string().describe('The location to get the weather for'),
  }),
  execute: async function ({ location }) {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simulated weather data - in production, this would call a real weather API
    const weatherConditions = ['Sunny', 'Cloudy', 'Rainy', 'Partly Cloudy', 'Clear'];
    const randomWeather = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
    const temperature = Math.floor(Math.random() * 40) + 50; // Random temp between 50-90°F
    
    return { 
      weather: randomWeather, 
      temperature, 
      location,
      humidity: Math.floor(Math.random() * 40) + 40, // 40-80%
      windSpeed: Math.floor(Math.random() * 15) + 5, // 5-20 mph
    };
  },
});

// Stock tool - simulates fetching stock price information
export const stockTool = createTool({
  description: 'Get price for a stock symbol',
  inputSchema: z.object({
    symbol: z.string().describe('The stock symbol to get the price for (e.g., AAPL, GOOGL, MSFT)'),
  }),
  execute: async function ({ symbol }) {
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Simulated stock data - in production, this would call a real stock API
    const basePrice = Math.floor(Math.random() * 500) + 50; // Random price between $50-$550
    const change = (Math.random() - 0.5) * 10; // Random change between -5 to +5
    const changePercentValue = (change / basePrice) * 100;
    const changePercent = changePercentValue.toFixed(2);
    
    return { 
      symbol: symbol.toUpperCase(), 
      price: basePrice.toFixed(2),
      change: change > 0 ? `+${change.toFixed(2)}` : change.toFixed(2),
      changePercent: changePercentValue > 0 ? `+${changePercent}` : changePercent,
      isPositive: change >= 0,
    };
  },
});

// Image search tool - searches for real images using Pexels API
export const imageSearchTool = createTool({
  description: 'Search for images based on a query and display them in the chat. Try to use this tool when necessary',
  inputSchema: z.object({
    query: z.string().describe('The search query to find images (e.g., "sunset", "mountain landscape", "cute cats")'),
    count: z.number().optional().describe('Number of images to return (default: 1, max: 5)'),
  }),
  execute: async function ({ query, count = 1 }) {
    // Limit count to max 5 images
    const imageCount = Math.min(Math.max(1, count || 1), 5);
    
    try {
      // Use Pexels API for real images (free API key required)
      // Get your free API key at https://www.pexels.com/api/
      const pexelsApiKey = process.env.PEXELS_API_KEY;
      
      if (pexelsApiKey) {
        // Use Pexels API for real images
        const pexelsUrl = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}&per_page=${imageCount}`;
        const response = await fetch(pexelsUrl, {
          headers: {
            'Authorization': pexelsApiKey,
          },
        });
        
        if (response.ok) {
          const data = await response.json();
          const images = data.photos?.slice(0, imageCount).map((photo: any, index: number) => ({
            url: photo.src.large || photo.src.medium,
            alt: photo.alt || query,
            title: photo.alt || query.charAt(0).toUpperCase() + query.slice(1),
            photographer: photo.photographer,
            photographerUrl: photo.photographer_url,
          })) || [];
          
          return {
            query,
            images,
            count: images.length,
          };
        }
      }
      
      // Fallback: Use Unsplash API if API key is provided
      const unsplashApiKey = process.env.UNSPLASH_ACCESS_KEY;
      if (unsplashApiKey) {
        try {
          const unsplashUrl = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=${imageCount}`;
          const unsplashResponse = await fetch(unsplashUrl, {
            headers: {
              'Authorization': `Client-ID ${unsplashApiKey}`,
            },
          });
          
          if (unsplashResponse.ok) {
            const unsplashData = await unsplashResponse.json();
            const images = unsplashData.results?.slice(0, imageCount).map((photo: any) => ({
              url: photo.urls.regular || photo.urls.small,
              alt: photo.alt_description || photo.description || query,
              title: photo.alt_description || query.charAt(0).toUpperCase() + query.slice(1),
              photographer: photo.user?.name,
              photographerUrl: photo.user?.links?.html,
            })) || [];
            
            if (images.length > 0) {
              return {
                query,
                images,
                count: images.length,
              };
            }
          }
        } catch (unsplashError) {
          // Continue to final fallback
        }
      }
      
      // Final fallback: Use Lorem Picsum (provides real random images)
      // Note: This provides random images, not search-specific results
      // For best results, add PEXELS_API_KEY to your .env.local file
      // Get free API key at: https://www.pexels.com/api/
      const images = [];
      for (let i = 0; i < imageCount; i++) {
        // Lorem Picsum provides real random images
        const imageId = Math.floor(Math.random() * 1000) + 1;
        images.push({
          url: `https://picsum.photos/800/600?random=${imageId}`,
          alt: query,
          title: query.charAt(0).toUpperCase() + query.slice(1),
        });
      }
      
      return {
        query,
        images,
        count: images.length,
      };
    } catch (error) {
      console.error('Error fetching images:', error);
      // Return error state
      throw new Error(`Failed to fetch images: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  },
});

// Form tool - collects user's name and gender
export const userInfoFormTool = createTool({
  description: 'Display a form to collect the user\'s name and gender information',
  inputSchema: z.object({
    title: z.string().optional().describe('Optional title for the form'),
  }),
  execute: async function ({ title }) {
    // Return form configuration
    return {
      title: title || 'User Information',
      fields: [
        {
          name: 'name',
          label: 'Name',
          type: 'text',
          required: true,
          placeholder: 'Enter your name',
        },
        {
          name: 'gender',
          label: 'Gender',
          type: 'select',
          required: true,
          options: [
            { value: 'male', label: 'Male' },
            { value: 'female', label: 'Female' },
            { value: 'other', label: 'Other' },
            { value: 'prefer-not-to-say', label: 'Prefer not to say' },
          ],
        },
      ],
    };
  },
});

// Export tools object for use in API route
export const tools = {
  displayWeather: weatherTool,
  getStockPrice: stockTool,
  searchImages: imageSearchTool,
  getUserInfo: userInfoFormTool,
};

