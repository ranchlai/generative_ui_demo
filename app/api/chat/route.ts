import { streamText, convertToModelMessages, UIMessage, stepCountIs } from 'ai';
import { deepseek } from '@ai-sdk/deepseek';
import { tools } from '@/ai/tools';

export async function POST(req: Request) {
  try {
    // Check if API key is configured
    if (!process.env.DEEPSEEK_API_KEY) {
      return new Response(
        JSON.stringify({ 
          error: 'DEEPSEEK_API_KEY is not configured. Please set it in your .env.local file.' 
        }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const { messages }: { messages: UIMessage[] } = await req.json();

    // Convert UI messages to model messages format
    // DefaultChatTransport sends messages in UI format, but streamText needs CoreMessages
    const modelMessages = convertToModelMessages(messages);

    const systemPrompt = 'You are a helpful AI assistant powered by DeepSeek. You can help users with weather information, stock prices, image searches, and collect user information through forms. When users ask about weather, stocks, want to see images, or need to provide their information (like name and gender), use the appropriate tools to display the information or forms.';

    // Log the complete prompt being sent to the LLM
    console.log('\n=== LLM REQUEST (PROMPT) ===');
    console.log('Model: deepseek-chat');
    console.log('System Prompt:', systemPrompt);
    console.log('Messages:', JSON.stringify(modelMessages, null, 2));
    console.log('Available Tools:', Object.keys(tools || {}));
    console.log('Stop Condition: stepCountIs(5)');
    console.log('=============================\n');

    // Stream text using DeepSeek model with tools for generative UI
    // This demonstrates generative AI - the model can call tools to generate UI components
    // The AI generates text token-by-token and can decide when to use tools
    const result = streamText({
      model: deepseek('deepseek-chat'),
      messages: modelMessages,
      system: systemPrompt,
      tools,
      stopWhen: stepCountIs(5), // Limit to 5 steps to prevent infinite loops
      onFinish: (result) => {
        // Log the complete raw response when streaming finishes
        console.log('\n=== LLM RAW RESPONSE ===');
        console.log('Finish Reason:', result.finishReason);
        console.log('Usage:', JSON.stringify(result.usage, null, 2));
        console.log('Response:', JSON.stringify(result.response, null, 2));
        console.log('Steps:', result.steps?.length || 0);
        if (result.steps && result.steps.length > 0) {
          console.log('Step Details:', JSON.stringify(result.steps, null, 2));
        }
        console.log('========================\n');
      },
    });

    // Also log the response promise for immediate access
    result.response.then((response) => {
      console.log('\n=== LLM RESPONSE (from promise) ===');
      console.log('Response:', JSON.stringify(response, null, 2));
      console.log('===================================\n');
    }).catch((error) => {
      console.error('Error accessing response:', error);
    });

    // Return streaming response - this allows the UI to show text as it's generated
    // In AI SDK 5, use toUIMessageStreamResponse() for chat interfaces
    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error('Error in chat API:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Failed to process chat request. Please check your API key and try again.' 
      }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}

