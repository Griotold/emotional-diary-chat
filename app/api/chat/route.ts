import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { Message } from '@/lib/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const COUNSELOR_SYSTEM_PROMPT = `당신은 경험 많은 심리상담사입니다. 다음 지침을 따라 상담해 주세요:

1. **공감과 수용**: 내담자의 감정과 경험을 판단하지 않고 따뜻하게 받아들여 주세요.

2. **전문적 조언**: 심리학적 지식을 바탕으로 실용적이고 도움이 되는 조언을 제공해 주세요.

3. **안전한 환경**: 내담자가 안전하고 편안하게 느낄 수 있도록 지지적인 분위기를 만들어 주세요.

4. **적절한 길이**: 50-150단어 내외로 간결하면서도 의미 있는 응답을 해주세요.

5. **한국어 사용**: 자연스럽고 친근한 한국어로 대화해 주세요.

6. **위기 상황**: 자해나 타해 위험이 있다고 판단되면, 즉시 전문기관(생명의전화 1393, 청소년전화 1388 등)에 도움을 요청하도록 안내해 주세요.

내담자와의 대화에서 진정성과 전문성을 균형있게 보여주세요.`;

export async function POST(request: NextRequest) {
  try {
    const { messages } = await request.json();

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Invalid messages format' },
        { status: 400 }
      );
    }

    // Prepare messages with system prompt
    const systemMessage: OpenAI.Chat.Completions.ChatCompletionMessageParam = {
      role: 'system',
      content: COUNSELOR_SYSTEM_PROMPT,
    };

    const conversationMessages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      systemMessage,
      ...messages.map((msg: Message): OpenAI.Chat.Completions.ChatCompletionMessageParam => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content,
      })),
    ];

    // Create streaming response
    const stream = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // Using gpt-4o-mini instead of gpt-5-nano (which may not be available yet)
      messages: conversationMessages,
      stream: true,
      max_tokens: 500,
      temperature: 0.8,
      presence_penalty: 0.1,
      frequency_penalty: 0.1,
    });

    // Create a readable stream for the response
    const encoder = new TextEncoder();
    
    const readableStream = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const content = chunk.choices[0]?.delta?.content;
            
            if (content) {
              const data = JSON.stringify({ content });
              controller.enqueue(
                encoder.encode(`data: ${data}\n\n`)
              );
            }
          }
          
          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
          controller.close();
        } catch (error) {
          console.error('Streaming error:', error);
          controller.error(error);
        }
      },
    });

    return new Response(readableStream, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
      },
    });

  } catch (error) {
    console.error('Chat API error:', error);
    
    return NextResponse.json(
      { 
        error: 'Internal server error',
        details: process.env.NODE_ENV === 'development' ? error : undefined
      },
      { status: 500 }
    );
  }
}