import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(request: NextRequest) {
  try {
    const body: any = await request.json();
    const { platform, apiKey, boardId, databaseId, listId } = body;

    // Validate config based on platform
    if (platform === 'notion') {
      if (!apiKey || !databaseId) {
        return NextResponse.json(
          { error: 'Notion requires apiKey and databaseId' },
          { status: 400 }
        );
      }
      // Test Notion connection
      const response = await fetch('https://api.notion.com/v1/databases/' + databaseId, {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Notion-Version': '2022-06-28',
        },
      });
      if (!response.ok) {
        return NextResponse.json(
          { error: 'Invalid Notion credentials' },
          { status: 401 }
        );
      }
    } else if (platform === 'trello') {
      if (!apiKey || !boardId || !listId) {
        return NextResponse.json(
          { error: 'Trello requires apiKey, boardId, and listId' },
          { status: 400 }
        );
      }
      // Test Trello connection
      const response = await fetch(
        `https://api.trello.com/1/boards/${boardId}?key=${apiKey}&token=placeholder`,
        { method: 'GET' }
      );
      if (!response.ok) {
        return NextResponse.json(
          { error: 'Invalid Trello credentials' },
          { status: 401 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: `${platform} configuration validated`
    });
  } catch (error) {
    console.error('Config validation error:', error);
    return NextResponse.json(
      { error: 'Configuration validation failed' },
      { status: 500 }
    );
  }
}
