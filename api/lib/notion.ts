import { Client } from '@notionhq/client';

interface NotionConfig {
  apiKey: string;
  databaseId: string;
}

interface TaskDetails {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  tags?: string[];
}

export async function createTaskInNotion(
  config: NotionConfig,
  task: TaskDetails
): Promise<string> {
  const notion = new Client({
    auth: config.apiKey,
  });

  // Map priority to Notion select values
  const priorityMap: Record<string, string> = {
    low: 'Low',
    medium: 'Medium',
    high: 'High'
  };

  const pageData: any = {
    parent: {
      database_id: config.databaseId,
    },
    properties: {
      Name: {
        title: [
          {
            text: {
              content: task.title,
            },
          },
        ],
      },
      Description: {
        rich_text: [
          {
            text: {
              content: task.description,
            },
          },
        ],
      },
      Priority: {
        select: {
          name: priorityMap[task.priority],
        },
      },
    },
  };

  // Add due date if present
  if (task.dueDate) {
    pageData.properties['Due Date'] = {
      date: {
        start: task.dueDate,
      },
    };
  }

  // Add tags if present
  if (task.tags && task.tags.length > 0) {
    pageData.properties['Tags'] = {
      multi_select: task.tags.map(tag => ({ name: tag })),
    };
  }

  const response = await notion.pages.create(pageData);
  // @ts-ignore - url property exists but not in types
  return response.url || '';
}
