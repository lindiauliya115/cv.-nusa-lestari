import React from 'react';

interface MarkdownViewProps {
  content: string;
}

export const MarkdownView: React.FC<MarkdownViewProps> = ({ content }) => {
  // Split into lines to parse markdown elements cleanly
  const lines = content.split('\n');
  const elements: React.ReactNode[] = [];
  let inList = false;
  let listItems: React.ReactNode[] = [];
  let inNumberedList = false;
  let numberedListItems: React.ReactNode[] = [];

  const flushList = () => {
    if (inList && listItems.length > 0) {
      elements.push(
        <ul key={`ul-${elements.length}`} className="my-2 space-y-1.5 list-disc pl-5 text-[#2C3E35]">
          {listItems}
        </ul>
      );
      listItems = [];
      inList = false;
    }
    if (inNumberedList && numberedListItems.length > 0) {
      elements.push(
        <ol key={`ol-${elements.length}`} className="my-2 space-y-1.5 list-decimal pl-5 text-[#2C3E35]">
          {numberedListItems}
        </ol>
      );
      numberedListItems = [];
      inNumberedList = false;
    }
  };

  const formatInline = (text: string): React.ReactNode[] => {
    // Process **bold**, *italic*, and `code`
    const parts: React.ReactNode[] = [];
    const regex = /(\*\*.*?\*\*|\*.*?\*|`.*?`)/g;
    const tokens = text.split(regex);

    tokens.forEach((token, index) => {
      if (!token) return;
      if (token.startsWith('**') && token.endsWith('**')) {
        parts.push(
          <strong key={index} className="font-bold text-[#143525]">
            {token.slice(2, -2)}
          </strong>
        );
      } else if (token.startsWith('*') && token.endsWith('*')) {
        parts.push(
          <em key={index} className="italic text-[#38483F]">
            {token.slice(1, -1)}
          </em>
        );
      } else if (token.startsWith('`') && token.endsWith('`')) {
        parts.push(
          <code
            key={index}
            className="px-1.5 py-0.5 rounded bg-[#1B4332]/10 text-[#143525] font-mono text-xs"
          >
            {token.slice(1, -1)}
          </code>
        );
      } else {
        parts.push(token);
      }
    });

    return parts;
  };

  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();

    // Check for headings
    if (line.startsWith('### ')) {
      flushList();
      elements.push(
        <h4 key={index} className="text-sm font-bold text-[#143525] mt-3 mb-1">
          {formatInline(line.replace('### ', ''))}
        </h4>
      );
    } else if (line.startsWith('## ')) {
      flushList();
      elements.push(
        <h3 key={index} className="text-base font-bold text-[#143525] mt-3.5 mb-1.5">
          {formatInline(line.replace('## ', ''))}
        </h3>
      );
    } else if (line.startsWith('# ')) {
      flushList();
      elements.push(
        <h2 key={index} className="text-lg font-bold text-[#143525] mt-4 mb-2">
          {formatInline(line.replace('# ', ''))}
        </h2>
      );
    }
    // Check for bullet list items
    else if (line.startsWith('- ') || line.startsWith('* ')) {
      if (inNumberedList) flushList();
      inList = true;
      const text = line.substring(2);
      listItems.push(
        <li key={`li-${index}`} className="leading-relaxed">
          {formatInline(text)}
        </li>
      );
    }
    // Check for numbered list items (e.g. "1. ")
    else if (/^\d+\.\s/.test(line)) {
      if (inList) flushList();
      inNumberedList = true;
      const text = line.replace(/^\d+\.\s/, '');
      numberedListItems.push(
        <li key={`nli-${index}`} className="leading-relaxed">
          {formatInline(text)}
        </li>
      );
    }
    // Check for blockquote or highlight note
    else if (line.startsWith('> ')) {
      flushList();
      elements.push(
        <div
          key={index}
          className="my-2.5 pl-3.5 py-1.5 border-l-3 border-[#2D6A4F] bg-[#EBF4EE]/60 rounded-r-lg text-xs leading-relaxed text-[#143525]"
        >
          {formatInline(line.replace('> ', ''))}
        </div>
      );
    }
    // Blank line
    else if (line === '') {
      flushList();
    }
    // Regular paragraph
    else {
      flushList();
      elements.push(
        <p key={index} className="my-1.5 leading-relaxed text-sm text-[#2C3E35]">
          {formatInline(rawLine)}
        </p>
      );
    }
  });

  flushList();

  return <div className="space-y-1">{elements}</div>;
};
