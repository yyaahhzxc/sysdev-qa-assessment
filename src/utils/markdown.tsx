import React from 'react';

function renderInline(text: string, keyPrefix: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={`${keyPrefix}-b-${idx}`} className="font-semibold text-inherit">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={`${keyPrefix}-c-${idx}`}
          className="px-1 py-0.5 rounded bg-black/10 dark:bg-white/10 font-mono text-[0.9em]"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    lastIndex = tokenRegex.lastIndex;
    idx += 1;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

interface MarkdownContentProps {
  content: string;
  tone?: 'dark' | 'adaptive';
}

export const MarkdownContent: React.FC<MarkdownContentProps> = ({ content, tone = 'dark' }) => {
  const headingClass =
    tone === 'dark'
      ? 'font-semibold text-zinc-100 mt-3 mb-1 first:mt-0'
      : 'font-semibold text-slate-900 dark:text-zinc-100 mt-3 mb-1 first:mt-0';
  const bodyClass =
    tone === 'dark'
      ? 'text-zinc-300'
      : 'text-slate-700 dark:text-zinc-300';

  const lines = content.split('\n');
  const blocks: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    if (trimmed.startsWith('### ')) {
      blocks.push(
        <h4 key={`h3-${i}`} className={`text-sm ${headingClass}`}>
          {renderInline(trimmed.slice(4), `h3-${i}`)}
        </h4>
      );
      i += 1;
      continue;
    }

    if (trimmed.startsWith('## ')) {
      blocks.push(
        <h3 key={`h2-${i}`} className={`text-base ${headingClass}`}>
          {renderInline(trimmed.slice(3), `h2-${i}`)}
        </h3>
      );
      i += 1;
      continue;
    }

    if (/^[-*]\s+/.test(trimmed)) {
      const items: string[] = [];
      const start = i;
      while (i < lines.length && /^[-*]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^[-*]\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ul key={`ul-${start}`} className={`list-disc pl-5 space-y-1 text-xs leading-relaxed ${bodyClass}`}>
          {items.map((item, itemIdx) => (
            <li key={`ul-${start}-${itemIdx}`}>{renderInline(item, `ul-${start}-${itemIdx}`)}</li>
          ))}
        </ul>
      );
      continue;
    }

    if (/^\d+\.\s+/.test(trimmed)) {
      const items: string[] = [];
      const start = i;
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+\.\s+/, ''));
        i += 1;
      }
      blocks.push(
        <ol key={`ol-${start}`} className={`list-decimal pl-5 space-y-1 text-xs leading-relaxed ${bodyClass}`}>
          {items.map((item, itemIdx) => (
            <li key={`ol-${start}-${itemIdx}`}>{renderInline(item, `ol-${start}-${itemIdx}`)}</li>
          ))}
        </ol>
      );
      continue;
    }

    blocks.push(
      <p key={`p-${i}`} className={`text-xs leading-relaxed whitespace-pre-wrap ${bodyClass}`}>
        {renderInline(line, `p-${i}`)}
      </p>
    );
    i += 1;
  }

  return <div className="space-y-1.5">{blocks}</div>;
};
