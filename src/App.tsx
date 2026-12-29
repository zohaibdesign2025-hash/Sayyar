import { useEffect, useState } from 'react';
import { Option1Wellington } from './components/Option1Wellington';
import { Option2Key } from './components/Option2Key';
import { Option3Lar42 } from './components/Option3Lar42';

type DesignOption = 'option1' | 'option2' | 'option3';

export default function App() {
  const [option, setOption] = useState<DesignOption>('option3');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [option]);

  return (
    <div className="relative min-h-screen w-full">
      <div key={option} className="animate-option-in">
        {option === 'option1' ? (
          <Option1Wellington />
        ) : option === 'option2' ? (
          <Option2Key />
        ) : (
          <Option3Lar42 />
        )}
      </div>

      {/* Discrete live design switcher — centered on mobile, bottom-right on desktop */}
      <div
        className="fixed bottom-3 left-1/2 z-40 flex -translate-x-1/2 items-center gap-1 border border-white/20 bg-[#061a33]/92 p-1 text-[11px] font-medium tracking-[0.06em] text-white shadow-xl backdrop-blur-md sm:bottom-4 sm:left-auto sm:right-4 sm:translate-x-0 sm:tracking-[0.08em]"
        role="group"
        aria-label="Homepage design options"
      >
        {(
          [
            { id: 'option1', label: 'Option 1' },
            { id: 'option2', label: 'Option 2' },
            { id: 'option3', label: 'Option 3' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setOption(item.id)}
            className={`cursor-pointer whitespace-nowrap px-3 py-1.5 transition-colors sm:px-3.5 ${
              option === item.id
                ? 'bg-white text-[#002a5c]'
                : 'text-white/80 hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
