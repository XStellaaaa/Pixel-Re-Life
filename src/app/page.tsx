'use client';

import dynamic from 'next/dynamic';
import { useState, useEffect } from 'react';

// Lazy load the game component
const GameMap = dynamic(() => import('@/components/map/GameMap'), {
  ssr: false,
  loading: () => (
    <div className="h-screen w-full bg-paper flex items-center justify-center">
      <div className="text-center">
        <div className="pixel-card p-8 mb-4">
          <h1 className="font-pixel text-2xl text-grass mb-4">Loading...</h1>
          <p className="font-dot text-dark">Preparing your pixel world</p>
        </div>
      </div>
    </div>
  ),
});

export default function Home() {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [started, setStarted] = useState(false);

  const handleStart = () => {
    setShowOnboarding(false);
    setStarted(true);
  };

  return (
    <main className="h-screen w-full overflow-hidden bg-paper">
      {showOnboarding ? (
        <OnboardingScreen onStart={handleStart} />
      ) : (
        <>
          {started && <GameMap />}
        </>
      )}
    </main>
  );
}

function OnboardingScreen({ onStart }: { onStart: () => void }) {
  const [text, setText] = useState('');
  const fullText = '欢迎来到 SUAT，年轻的探索者。我是这里的记录员。这片土地目前被迷雾笼罩，你需要用你的脚步点亮它。';

  useEffect(() => {
    let index = 0;
    const timer = setInterval(() => {
      if (index < fullText.length) {
        setText(fullText.slice(0, index + 1));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="h-screen w-full bg-paper flex items-center justify-center p-4">
      <div className="pixel-dialog p-8 max-w-2xl fade-in">
        <div className="mb-6">
          <h1 className="font-pixel text-xl text-grass mb-4">
            Pixel Re-Life
          </h1>
          <div className="min-h-[100px]">
            <p className="font-dot text-lg leading-relaxed">{text}</p>
            {text.length === fullText.length && (
              <span className="inline-block w-2 h-5 bg-paper ml-1 animate-pulse" />
            )}
          </div>
        </div>

        {text.length === fullText.length && (
          <div className="text-center fade-in">
            <button
              onClick={onStart}
              className="pixel-btn-primary text-base px-8 py-4"
            >
              开始探索
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
