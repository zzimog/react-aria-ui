import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import tsx from 'react-syntax-highlighter/dist/esm/languages/prism/tsx';
import {
  oneDark,
  oneLight,
} from 'react-syntax-highlighter/dist/esm/styles/prism';

SyntaxHighlighter.registerLanguage('tsx', tsx);

const Style = {
  light: oneLight,
  dark: oneDark,
};

type CodeBlockProps = {
  code?: string;
  theme?: 'light' | 'dark';
};

export const CodeBlock = (inProps: CodeBlockProps) => {
  const { code = '', theme = 'light' } = inProps;
  return (
    <div data-codeblock="" className="mt-4 mb-12">
      <SyntaxHighlighter
        language="tsx"
        style={Style[theme]}
        className="p-2 text-sm rounded shadow"
      >
        {formatCode(code)}
      </SyntaxHighlighter>
    </div>
  );
};

function formatCode(input: string) {
  const lines = input.split(/\r?\n/);

  while (lines.length > 0 && lines[0]!.trim() === '') {
    lines.shift();
  }
  while (lines.length > 0 && lines[lines.length - 1]!.trim() === '') {
    lines.pop();
  }

  if (lines.length === 0) {
    return '';
  }

  let minIndent: number | null = null;
  for (const line of lines) {
    if (line.trim() === '') continue;
    const match = line.match(/^[ \t]*/);
    const indentLength = match ? match[0].length : 0;
    if (minIndent === null || indentLength < minIndent) {
      minIndent = indentLength;
    }
  }

  const indentToRemove = minIndent ?? 0;
  return lines
    .map((l) => (l.trim() === '' ? '' : l.slice(indentToRemove)))
    .join('\n');
}
