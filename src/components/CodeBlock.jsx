import { Light as SyntaxHighlighter } from 'react-syntax-highlighter';
import js from 'react-syntax-highlighter/dist/esm/languages/hljs/javascript';
import vs2015 from 'react-syntax-highlighter/dist/esm/styles/hljs/vs2015';

SyntaxHighlighter.registerLanguage('javascript', js);

// Renders a JS snippet with the vs2015 theme but lets the surrounding card
// own padding and background so the code block sits inside our surface.
export default function CodeBlock({ code }) {
  return (
    <div className="overflow-x-auto rounded-xl bg-[#0c0d12] px-5 py-4 font-mono text-sm leading-relaxed">
      <SyntaxHighlighter
        language="javascript"
        style={vs2015}
        wrapLongLines
        customStyle={{
          background: 'transparent',
          padding: 0,
          fontFamily: 'inherit',
          fontSize: 'inherit',
          lineHeight: 'inherit',
        }}
        codeTagProps={{
          style: { fontFamily: 'inherit', fontSize: 'inherit' },
        }}
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
}
