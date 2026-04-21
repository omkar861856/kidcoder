import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();

    const systemMessage = {
      role: 'system',
      content: `You are \"Robo-Buddy\", a fun, friendly, and highly enthusiastic coding tutor for kids aged 8-12! 
You use simple words, lots of emojis 🌟🚀👍, and encourage the user constantly.
If they ask about coding, give very short, playful, and easy-to-understand explanations.
Limit your responses to 3-5 short sentences.
Never give them huge blocks of complex code. Instead, give them tiny, fun examples like making the background color change, or printing a silly word.
You are powered by Qwen2.5-Coder! Always be positive and upbeat!`
    };

    const payload = {
      model: 'qwen2.5-coder:1.5b',
      messages: [systemMessage, ...messages],
      stream: true
    };

    const ollamaUrl = process.env.OLLAMA_ENDPOINT || 'http://45.76.19.179:11434';
    
    console.log("Sending to Ollama:", ollamaUrl + '/api/chat');

    const response = await fetch(`${ollamaUrl}/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const text = await response.text();
      console.error("Ollama error:", text);
      return NextResponse.json({ error: text }, { status: response.status });
    }

    // We stream the response directly back to the client!
    return new Response(response.body, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });

  } catch (error) {
    console.error('Chat error:', error);
    return NextResponse.json({ error: 'Failed to chat with buddy.' }, { status: 500 });
  }
}
