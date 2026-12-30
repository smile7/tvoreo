import Link from "next/link";
import type { ReactNode } from "react";

function parseInline(text: string, key: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)]+)\))/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index));
    if (match[2]) nodes.push(<strong key={`${key}-b${i++}`}>{match[2]}</strong>);
    else if (match[3] && match[4]) {
      const href = match[4];
      const label = match[3];
      if (href.startsWith("/"))
        nodes.push(
          <Link key={`${key}-l${i++}`} href={href}>
            {label}
          </Link>,
        );
      else
        nodes.push(
          <a key={`${key}-a${i++}`} href={href} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
            {label}
          </a>,
        );
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) nodes.push(text.slice(lastIndex));
  return nodes;
}

export function LegalMarkdown({ source }: { source: string }) {
  const lines = source.split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let blockKey = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    if (line.startsWith("# ")) {
      blocks.push(<h1 key={blockKey++}>{parseInline(line.slice(2), `h1-${blockKey}`)}</h1>);
      i++;
      continue;
    }
    if (line.startsWith("## ")) {
      blocks.push(<h2 key={blockKey++}>{parseInline(line.slice(3), `h2-${blockKey}`)}</h2>);
      i++;
      continue;
    }
    if (line.startsWith("### ")) {
      blocks.push(<h3 key={blockKey++}>{parseInline(line.slice(4), `h3-${blockKey}`)}</h3>);
      i++;
      continue;
    }
    if (line.startsWith("> ")) {
      blocks.push(
        <blockquote key={blockKey++}>
          <p>{parseInline(line.slice(2), `q-${blockKey}`)}</p>
        </blockquote>,
      );
      i++;
      continue;
    }
    if (line.startsWith("- ")) {
      const items: ReactNode[] = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(<li key={items.length}>{parseInline(lines[i].slice(2), `li-${blockKey}-${items.length}`)}</li>);
        i++;
      }
      blocks.push(<ul key={blockKey++}>{items}</ul>);
      continue;
    }
    const para = [line];
    i++;
    while (i < lines.length && lines[i].trim() && !/^(#|> |-)/.test(lines[i])) {
      para.push(lines[i]);
      i++;
    }
    blocks.push(<p key={blockKey++}>{parseInline(para.join(" "), `p-${blockKey}`)}</p>);
  }

  return <article className="legal-doc">{blocks}</article>;
}