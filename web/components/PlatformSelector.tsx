import { ArrowRight } from 'lucide-react';

interface PlatformSelectorProps {
  onSelect: (platform: 'notion' | 'trello') => void;
}

export default function PlatformSelector({ onSelect }: PlatformSelectorProps) {
  return (
    <div className="mt-12 grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
      <button
        onClick={() => onSelect('notion')}
        className="group bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition text-left border-2 border-transparent hover:border-primary-200"
      >
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Notion</h3>
            <p className="text-gray-600 text-sm">
              Perfect for knowledge work, documentation, and flexible project
              management
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition" />
        </div>
      </button>

      <button
        onClick={() => onSelect('trello')}
        className="group bg-white rounded-xl p-8 shadow-sm hover:shadow-lg transition text-left border-2 border-transparent hover:border-primary-200"
      >
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Trello</h3>
            <p className="text-gray-600 text-sm">
              Great for Kanban boards, visual task tracking, and team collaboration
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition" />
        </div>
      </button>
    </div>
  );
}
