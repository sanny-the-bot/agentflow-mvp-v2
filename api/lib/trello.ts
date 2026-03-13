interface TrelloConfig {
  apiKey: string;
  apiToken: string;
  boardId: string;
  listId: string;
}

interface TaskDetails {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  tags?: string[];
}

export async function createTaskInTrello(
  config: TrelloConfig,
  task: TaskDetails
): Promise<string> {
  // Map priority to Trello labels (colors)
  const priorityLabels: Record<string, string> = {
    low: 'green',
    medium: 'yellow',
    high: 'red'
  };

  // Create card
  const cardResponse = await fetch(
    `https://api.trello.com/1/cards?key=${config.apiKey}&token=${config.apiToken}&idList=${config.listId}`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: task.title,
        desc: task.description,
        idLabels: priorityLabels[task.priority],
      }),
    }
  );

  if (!cardResponse.ok) {
    throw new Error('Failed to create Trello card');
  }

  const card: any = await cardResponse.json();

  // Add due date if present
  if (task.dueDate) {
    await fetch(
      `https://api.trello.com/1/cards/${card.id}?key=${config.apiKey}&token=${config.apiToken}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          due: task.dueDate,
        }),
      }
    );
  }

  // Add tags as labels if present
  if (task.tags && task.tags.length > 0) {
    for (const tag of task.tags) {
      await fetch(
        `https://api.trello.com/1/cards/${card.id}/labels?key=${config.apiKey}&token=${config.apiToken}`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            name: tag,
            color: 'blue',
          }),
        }
      );
    }
  }

  return card.url || '';
}
