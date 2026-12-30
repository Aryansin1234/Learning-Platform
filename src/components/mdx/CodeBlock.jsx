import { Children, isValidElement, useState } from 'react';
import hljs from 'highlight.js/lib/core';
import javascript from 'highlight.js/lib/languages/javascript';
import typescript from 'highlight.js/lib/languages/typescript';
import python from 'highlight.js/lib/languages/python';
import java from 'highlight.js/lib/languages/java';
import go from 'highlight.js/lib/languages/go';
import sql from 'highlight.js/lib/languages/sql';
import bash from 'highlight.js/lib/languages/bash';
import json from 'highlight.js/lib/languages/json';
import yaml from 'highlight.js/lib/languages/yaml';
import http from 'highlight.js/lib/languages/http';
import nginx from 'highlight.js/lib/languages/nginx';
import lua from 'highlight.js/lib/languages/lua';
import protobuf from 'highlight.js/lib/languages/protobuf';
import dockerfile from 'highlight.js/lib/languages/dockerfile';
import graphql from 'highlight.js/lib/languages/graphql';
import ini from 'highlight.js/lib/languages/ini';
import Mermaid from './Mermaid.jsx';

hljs.registerLanguage('lua', lua);
hljs.registerLanguage('protobuf', protobuf);
hljs.registerLanguage('dockerfile', dockerfile);
hljs.registerLanguage('graphql', graphql);
// HCL/Rego have no bundled grammar; INI tokenises them reasonably.
hljs.registerLanguage('hcl', ini);
hljs.registerLanguage('rego', ini);

hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('js', javascript);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('ts', typescript);
hljs.registerLanguage('python', python);
hljs.registerLanguage('java', java);
hljs.registerLanguage('go', go);
hljs.registerLanguage('sql', sql);
hljs.registerLanguage('bash', bash);
hljs.registerLanguage('sh', bash);
hljs.registerLanguage('json', json);
hljs.registerLanguage('yaml', yaml);
hljs.registerLanguage('http', http);
hljs.registerLanguage('nginx', nginx);

function textOf(node) {
  if (typeof node === 'string') return node;
  if (Array.isArray(node)) return node.map(textOf).join('');
  if (isValidElement(node)) return textOf(node.props.children);
  return '';
}

// Overrides <pre> so ```mermaid fences become diagrams and other fences get highlighting.
export default function CodeBlock({ children }) {
  const child = Children.only(children);
  const className = child?.props?.className || '';
  const lang = (className.match(/language-([\w-]+)/) || [])[1] || '';
  const code = textOf(child?.props?.children).replace(/\n$/, '');

  if (lang === 'mermaid') {
    const first = code.split('\n')[0];
    const caption = first.startsWith('%%') ? first.replace(/^%%\s*/, '') : undefined;
    return <Mermaid chart={code} caption={caption} />;
  }

  return <HighlightedCode code={code} lang={lang} />;
}

function HighlightedCode({ code, lang }) {
  const [copied, setCopied] = useState(false);
  const html = lang && hljs.getLanguage(lang) ? hljs.highlight(code, { language: lang }).value : null;

  const copy = () => {
    navigator.clipboard?.writeText(code).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    });
  };

  return (
    <div className="code">
      <div className="code-head">
        <span>{lang || 'text'}</span>
        <button onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
      </div>
      <pre>
        {html ? <code className="hljs" dangerouslySetInnerHTML={{ __html: html }} /> : <code>{code}</code>}
      </pre>
    </div>
  );
}
