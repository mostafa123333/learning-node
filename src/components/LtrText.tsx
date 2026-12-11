import type { ReactNode } from 'react';

interface FormattedArabicTextProps {
  text: string;
}

/**
 * Isolates English/technical runs (Latin words, URLs, symbols like .env or /health)
 * inside RTL Arabic sentences so parentheses and punctuation never flip.
 */
export function FormattedArabicText({ text }: FormattedArabicTextProps) {
  const segments = text.split(/([A-Za-z0-9_./:+&@#=-]+(?:\s+[A-Za-z0-9_./:+&@#=-]+)*)/g);

  return (
    <>
      {segments.map((part, idx) => {
        if (!part) return null;
        const hasLatin = /[A-Za-z]/.test(part);
        if (hasLatin) {
          return (
            <span key={idx} className="ltr-isolate" dir="ltr">
              {part}
            </span>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </>
  );
}

export function LtrSpan({ children }: { children: ReactNode }) {
  return (
    <span className="ltr-isolate" dir="ltr">
      {children}
    </span>
  );
}
