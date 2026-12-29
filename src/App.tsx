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

      {/* Discrete live design switcher so Option 1, Option 2, and Option 3 can be compared seamlessly */}
      <div
        className="fixed bottom-4 right-4 z-40 flex items-center gap-1 border border-white/20 bg-[#061a33]/92 p-1 text-[11px] font-medium tracking-[0.08em] text-white shadow-xl backdrop-blur-md"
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
            className={`cursor-pointer whitespace-nowrap px-3.5 py-1.5 transition-colors ${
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
