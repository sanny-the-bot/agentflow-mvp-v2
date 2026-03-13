'use client';

import { useState } from 'react';
import { Mail, Zap, ArrowRight, CheckCircle, Loader2 } from 'lucide-react';
import PlatformSelector from '@/components/PlatformSelector';
import ConfigForm from '@/components/ConfigForm';
import EmailForwarding from '@/components/EmailForwarding';

export default function Home() {
  const [step, setStep] = useState(1);
  const [platform, setPlatform] = useState<'notion' | 'trello'>('notion');
  const [config, setConfig] = useState<Record<string, string>>({});
  const [isValidating, setIsValidating] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [forwardingEmail, setForwardingEmail] = useState('');

  const handlePlatformSelect = (selected: 'notion' | 'trello') => {
    setPlatform(selected);
    setStep(2);
  };

  const handleConfigSubmit = async (values: Record<string, string>) => {
    setIsValidating(true);
    try {
      const response = await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform,
          ...values,
        }),
      });

      if (response.ok) {
        setConfig(values);
        // Generate forwarding email based on platform and config
        const uniqueId = btoa(`${platform}-${Date.now()}`).substring(0, 12);
        setForwardingEmail(`task-${uniqueId}@agentflow.app`);
        setStep(3);
      } else {
        const error = await response.json();
        alert(error.error || 'Configuration failed');
      }
    } catch (error) {
      alert('Failed to validate configuration');
    } finally {
      setIsValidating(false);
    }
  };

  const handleComplete = () => {
    setIsComplete(true);
    setStep(4);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <nav className="border-b bg-white/50 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-8 h-8 text-primary-600" />
            <span className="text-xl font-bold text-gray-900">AgentFlow</span>
          </div>
          <a
            href="https://buy.stripe.com/test_5kA7wU5Qz2vR9aQ144"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium"
          >
            Upgrade - $29/mo
          </a>
        </div>
      </nav>

      <main className="max-w-4xl mx-auto px-6 py-12">
        {step === 1 && (
          <div className="text-center space-y-8">
            <div>
              <h1 className="text-5xl font-bold text-gray-900 mb-4">
                Turn Emails into Tasks
              </h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Forward client emails to AgentFlow and watch them automatically
                appear in Notion or Trello
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <FeatureCard
                icon={<Mail className="w-8 h-8" />}
                title="Forward Email"
                description="Just forward client emails to your AgentFlow address"
              />
              <FeatureCard
                icon={<Zap className="w-8 h-8" />}
                title="AI Processing"
                description="Our AI extracts tasks, deadlines, and priority"
              />
              <FeatureCard
                icon={<CheckCircle className="w-8 h-8" />}
                title="Auto-Response"
                description="Client receives confirmation email"
              />
            </div>

            <PlatformSelector onSelect={handlePlatformSelect} />
          </div>
        )}

        {step === 2 && (
          <div className="max-w-xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Connect {platform === 'notion' ? 'Notion' : 'Trello'}
              </h2>
              <p className="text-gray-600">
                Enter your {platform} credentials to set up the integration
              </p>
            </div>

            <ConfigForm
              platform={platform}
              onSubmit={handleConfigSubmit}
              isLoading={isValidating}
            />

            <button
              onClick={() => setStep(1)}
              className="mt-6 w-full text-center text-gray-600 hover:text-gray-900"
            >
              ← Back to platform selection
            </button>
          </div>
        )}

        {step === 3 && (
          <div className="max-w-xl mx-auto">
            <EmailForwarding
              platform={platform}
              forwardingEmail={forwardingEmail}
              onComplete={handleComplete}
            />

            <button
              onClick={() => setStep(2)}
              className="mt-6 w-full text-center text-gray-600 hover:text-gray-900"
            >
              ← Back to configuration
            </button>
          </div>
        )}

        {step === 4 && (
          <div className="max-w-xl mx-auto text-center space-y-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Setup Complete!
              </h2>
              <p className="text-gray-600">
                AgentFlow is now connected to your {platform} workspace
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-lg space-y-4">
              <div>
                <label className="text-sm font-medium text-gray-700">
                  Your forwarding address:
                </label>
                <div className="mt-1 flex items-center gap-2">
                  <input
                    type="text"
                    readOnly
                    value={forwardingEmail}
                    className="flex-1 px-4 py-2 bg-gray-50 border rounded-lg font-mono text-sm"
                  />
                  <button
                    onClick={() => navigator.clipboard.writeText(forwardingEmail)}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition text-sm font-medium"
                  >
                    Copy
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm text-gray-600 mb-4">
                  Forward emails from clients to this address and they'll appear
                  as tasks in {platform} automatically.
                </p>

                <a
                  href="https://buy.stripe.com/test_5kA7wU5Qz2vR9aQ144"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition font-medium"
                >
                  <Zap className="w-5 h-5" />
                  Subscribe - $29/month
                  <ArrowRight className="w-5 h-5" />
                </a>
              </div>
            </div>

            <p className="text-sm text-gray-500">
              Need help? Check our{' '}
              <a href="/docs" className="text-primary-600 hover:underline">
                documentation
              </a>
            </p>
          </div>
        )}
      </main>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition">
      <div className="text-primary-600 mb-4">{icon}</div>
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}
