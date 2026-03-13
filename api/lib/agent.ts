// Simple AI-powered task extraction using OpenAI API directly
import OpenAI from 'openai';

let openai: OpenAI | null = null;

function getOpenAIClient() {
  if (!openai) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }
  return openai;
}

interface TaskDetails {
  title: string;
  description: string;
  priority: 'low' | 'medium' | 'high';
  dueDate?: string;
  tags?: string[];
}

export async function processEmailWithAI(
  content: string,
  subject: string
): Promise<TaskDetails> {
  const prompt = `You are a task extraction assistant. Analyze this email and extract task details.

Email Subject: ${subject}
Email Content:
${content}

Extract and return ONLY a JSON object with these fields:
- title: Short, clear task title (max 60 chars)
- description: Detailed description from email
- priority: one of "low", "medium", "high" based on urgency
- dueDate: ISO date string if mentioned, otherwise omit
- tags: Array of relevant keywords (max 3)

Return valid JSON only, no extra text.`;

  try {
    const completion = await getOpenAIClient().chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are a task extraction assistant. Return only valid JSON.' },
        { role: 'user', content: prompt }
      ],
      temperature: 0.3,
    });

    const text = completion.choices[0]?.message?.content || '{}';
    const task = JSON.parse(text.trim());

    return {
      title: task.title || subject.substring(0, 60),
      description: task.description || content,
      priority: task.priority || 'medium',
      dueDate: task.dueDate,
      tags: task.tags || []
    };
  } catch (error) {
    console.error('AI extraction error:', error);
    // Fallback if AI fails
    return {
      title: subject.substring(0, 60),
      description: content,
      priority: 'medium'
    };
  }
}
