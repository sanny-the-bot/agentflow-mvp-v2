import { useState } from 'react';
import { Loader2, Eye, EyeOff } from 'lucide-react';

interface ConfigFormProps {
  platform: 'notion' | 'trello';
  onSubmit: (values: Record<string, string>) => void;
  isLoading: boolean;
}

export default function ConfigForm({
  platform,
  onSubmit,
  isLoading,
}: ConfigFormProps) {
  const [showToken, setShowToken] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});

  const handleChange = (field: string, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(values);
  };

  if (platform === 'notion') {
    return (
      <form onSubmit={handleSubmit} className="space-y-4 bg-white rounded-xl p-6 shadow-sm">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Notion API Key
          </label>
          <div className="relative">
            <input
              type={showToken ? 'text' : 'password'}
              value={values.apiKey || ''}
              onChange={(e) => handleChange('apiKey', e.target.value)}
              placeholder="secret_..."
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              required
            />
            <button
              type="button"
              onClick={() => setShowToken(!showToken)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showToken ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Get it from{' '}
            <a
              href="https://www.notion.so/my-integrations"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-600 hover:underline"
            >
              Notion Integrations → Create integration
            </a>
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Database ID
          </label>
          <input
            type="text"
            value={values.databaseId || ''}
            onChange={(e) => handleChange('databaseId', e.target.value)}
            placeholder="32-character ID from URL"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            required
          />
          <p className="text-xs text-gray-500 mt-1">
            From your database URL: notion.so/workspace/{'<database_id>'}
          </p>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Validating...
            </>
          ) : (
            'Connect Notion'
          )}
        </button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 bg-white rounded-xl p-6 shadow-sm">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          API Key
        </label>
        <input
          type="text"
          value={values.apiKey || ''}
          onChange={(e) => handleChange('apiKey', e.target.value)}
          placeholder="Your Trello API key"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          Get it from{' '}
          <a
            href="https://trello.com/1/appKey/generate"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline"
          >
            trello.com/appKey/generate
          </a>
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          API Token
        </label>
        <div className="relative">
          <input
            type={showToken ? 'text' : 'password'}
            value={values.apiToken || ''}
            onChange={(e) => handleChange('apiToken', e.target.value)}
            placeholder="Your Trello API token"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            required
          />
          <button
            type="button"
            onClick={() => setShowToken(!showToken)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {showToken ? (
              <EyeOff className="w-4 h-4" />
            ) : (
              <Eye className="w-4 h-4" />
            )}
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          Get token at{' '}
          <a
            href="https://trello.com/1/authorize?expiration=never&name=AgentFlow&scope=read,write&response_type=token&key="
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline"
          >
            trello.com/authorize
          </a>
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Board ID
        </label>
        <input
          type="text"
          value={values.boardId || ''}
          onChange={(e) => handleChange('boardId', e.target.value)}
          placeholder="Board ID (e.g., abc123def456)"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          From board URL: trello.com/b/{'<board_id>'}/board-name
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          List ID (Target List)
        </label>
        <input
          type="text"
          value={values.listId || ''}
          onChange={(e) => handleChange('listId', e.target.value)}
          placeholder="List ID for new tasks"
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          Get list IDs from{' '}
          <a
            href={`https://api.trello.com/1/boards/${values.boardId || 'BOARD_ID'}/lists?key=${values.apiKey || 'API_KEY'}&token=${values.apiToken || 'TOKEN'}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary-600 hover:underline"
          >
            Trello API
          </a>
        </p>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="w-full px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            Validating...
          </>
        ) : (
          'Connect Trello'
        )}
      </button>
    </form>
  );
}
