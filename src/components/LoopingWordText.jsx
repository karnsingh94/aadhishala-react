import { useEffect, useState } from 'react';

export default function LoopingWordText({
  text = 'One Intelligent Platform',
  className = '',
}) {
  const words = text.split(' ');
  const totalLetters = words.reduce((sum, w) => sum + w.length, 0);
  const [visibleLetters, setVisibleLetters] = useState(0);

  useEffect(() => {
    let timeoutId;

    if (visibleLetters < totalLetters) {
      timeoutId = setTimeout(() => {
        setVisibleLetters((prev) => prev + 1);
      }, visibleLetters === 0 ? 220 : 65);
    } else {
      timeoutId = setTimeout(() => {
        setVisibleLetters(0);
      }, 1800);
    }

    return () => clearTimeout(timeoutId);
  }, [visibleLetters, totalLetters]);

  let runningIndex = 0;

  return (
    <span className={`inline-flex flex-wrap gap-x-3 ${className}`}>
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-flex whitespace-nowrap">
          {word.split('').map((char, cIdx) => {
            const charIndex = runningIndex++;
            const isShown = charIndex < visibleLetters;
            return (
              <span
                key={`${char}-${cIdx}`}
                className={`inline-block transition-all duration-300 ease-out text-brand-700 ${
                  isShown
                    ? 'opacity-100 translate-y-0 scale-100'
                    : 'opacity-0 translate-y-2 scale-90'
                }`}
              >
                {char}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
