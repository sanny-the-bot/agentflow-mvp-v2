import { NextRequest, NextResponse } from 'next/server';
import { createTaskInNotion } from '@/lib/notion';
import { createTaskInTrello } from '@/lib/trello';
import { sendEmailReply } from '@/lib/email';
import { processEmailWithAI } from '@/lib/agent';

export const runtime = 'nodejs';
export const maxDuration = 30;

export async function POST(request: NextRequest) {
  try {
    const body: any = await request.json();
    const { from, subject, content, to, platform, config } = body;

    // Validate required fields
    if (!from || !subject || !content || !platform) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Process email with AI to extract task details
    const taskDetails = await processEmailWithAI(content, subject);

    // Create task in the selected platform
    let taskUrl: string | null = null;
    if (platform === 'notion') {
      taskUrl = await createTaskInNotion(config.notion, taskDetails);
    } else if (platform === 'trello') {
      taskUrl = await createTaskInTrello(config.trello, taskDetails);
    }

    // Send confirmation email to client
    await sendEmailReply({
      to: from,
      subject: `Re: ${subject}`,
      text: `Task created in ${platform === 'notion' ? 'Notion' : 'Trello'}!\n\n${taskUrl ? `View task: ${taskUrl}` : ''}\n\nWe'll get back to you soon.`
    });

    return NextResponse.json({
      success: true,
      taskUrl,
      platform
    });
  } catch (error) {
    console.error('Email processing error:', error);
    return NextResponse.json(
      { error: 'Failed to process email' },
      { status: 500 }
    );
  }
}
