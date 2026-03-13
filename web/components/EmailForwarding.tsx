import { Copy, CheckCircle, Mail, ArrowRight } from 'lucide-react';
import { useState } from 'react';

interface EmailForwardingProps {
  platform: 'notion' | 'trello';
  forwardingEmail: string;
  onComplete: () => void;
}

export default function EmailForwarding({
  platform,
  forwardingEmail,
  onComplete,
}: EmailForwardingProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(forwardingEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Mail className="w-8 h-8 text-primary-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Set Up Email Forwarding
        </h2>
        <p className="text-gray-600">
          Forward emails to this unique address to create tasks in {platform}
        </p>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your AgentFlow email:
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={forwardingEmail}
              className="flex-1 px-4 py-3 bg-gray-50 border rounded-lg font-mono text-lg"
            />
            <button
              onClick={handleCopy}
              className="px-4 py-3 bg-gray-100 hover:bg-gray-200 rounded-lg transition flex items-center gap-2"
            >
              {copied ? (
                <>
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-sm font-medium text-green-600">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5 text-gray-600" />
                  <span className="text-sm font-medium text-gray-600">Copy</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="pt-4 border-t">
          <h3 className="font-semibold text-gray-900 mb-3">How it works:</h3>
          <ol className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-bold">
                1
              </span>
              <p className="text-sm text-gray-600">
                Receive an email from a client with a task request
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-bold">
                2
              </span>
              <p className="text-sm text-gray-600">
                Forward that email to your AgentFlow address
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-bold">
                3
              </span>
              <p className="text-sm text-gray-600">
                AI extracts task details and creates a task in {platform}
              </p>
            </li>
            <li className="flex items-start gap-3">
              <span className="flex-shrink-0 w-6 h-6 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-bold">
                4
              </span>
              <p className="text-sm text-gray-600">
                Client receives automatic confirmation reply
              </p>
            </li>
          </ol>
        </div>
      </div>

      <button
        onClick={onComplete}
        className="w-full px-6 py-4 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium flex items-center justify-center gap-2 text-lg"
      >
        Complete Setup
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
}
