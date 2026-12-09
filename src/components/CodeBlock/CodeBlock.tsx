import { Copy } from 'kivex-levelo';
import { copyText } from '../../service/appService';
import './CodeBlock.css';

interface CodeToken {
  type: 'plain' | 'kw' | 'fn' | 'str' | 'num' | 'tag' | 'attr' | 'cmt';
  value: string;
}

type CodeLang = 'shell' | 'dart' | 'html' | 'js';

function detectLang(code: string): CodeLang {
  if (/^(npm|pnpm|yarn|bun|flutter)/.test(code)) return 'shell';
  if (/package:/.test(code)) return 'dart';
  if (/^</.test(code)) return 'html';
  return 'js';
}

function tokenizeCode(code: string, lang: CodeLang): CodeToken[] {
  const tokens: CodeToken[] = [];
  const rules: { type: CodeToken['type']; regex: RegExp }[] =
    lang === 'shell'
      ? [
          { type: 'cmt', regex: /^#.*/ },
          { type: 'kw', regex: /^(?:npm|pnpm|yarn|bun|flutter)(?=\b)/ },
          { type: 'fn', regex: /^(?:install|add|pub)(?=\b)/ },
          { type: 'str', regex: /^(['"`])(?:\\.|(?!\1).)*\1/ },
          { type: 'attr', regex: /^--?[a-zA-Z0-9-]+/ },
        ]
      : lang === 'html'
        ? [
            { type: 'cmt', regex: /^<!--[\s\S]*?-->/ },
            { type: 'str', regex: /^(['"`])(?:\\.|(?!\1).)*\1/ },
            { type: 'tag', regex: /^<\/?[a-zA-Z0-9:-]+/ },
            { type: 'attr', regex: /\b[a-zA-Z0-9:-]+(?=\s*=)/ },
          ]
        : [
            { type: 'cmt', regex: /^\/\/.*/ },
            { type: 'str', regex: /^(['"`])(?:\\.|(?!\1).)*\1/ },
            {
              type: 'kw',
              regex:
                /^(?:import|from|export|default|const|let|var|function|return|new|async|await|if|else)(?=\b)/,
            },
            { type: 'num', regex: /^\b\d+(?:\.\d+)?\b/ },
            { type: 'fn', regex: /\b[a-zA-Z_$][a-zA-Z0-9_$]*(?=\s*\()/ },
          ];

  let rest = code;
  let plainBuffer = '';

  const flushPlain = () => {
    if (plainBuffer) {
      tokens.push({ type: 'plain', value: plainBuffer });
      plainBuffer = '';
    }
  };

  while (rest.length > 0) {
    let matched = false;

    for (const rule of rules) {
      const match = rest.match(rule.regex);
      if (match && match.index !== undefined && match[0].length > 0) {
        if (match.index > 0) {
          flushPlain();
          tokens.push({ type: 'plain', value: rest.slice(0, match.index) });
        }
        flushPlain();
        tokens.push({ type: rule.type, value: match[0] });
        rest = rest.slice(match.index + match[0].length);
        matched = true;
        break;
      }
    }

    if (!matched) {
      plainBuffer += rest[0];
      rest = rest.slice(1);
    }
  }

  flushPlain();
  return tokens;
}

export function CodeBlock(props: { code: (() => string) | string }) {
  const getCode = () => (typeof props.code === 'function' ? props.code() : props.code);

  return (
    <div class="kv-code">
      <div class="kv-codebar">
        <span>{detectLang(getCode())}</span>
        <button
          type="button"
          aria-label="Copy code"
          onClick={() => copyText(getCode())}
        >
          <Copy size={16} strokeWidth={2} />
        </button>
      </div>
      <pre>
        <code>
          {tokenizeCode(getCode(), detectLang(getCode())).map((tok) =>
            tok.type === 'plain' ? (
              tok.value
            ) : (
              <span class={`kv-tok-${tok.type}`}>{tok.value}</span>
            )
          )}
        </code>
      </pre>
    </div>
  );
}