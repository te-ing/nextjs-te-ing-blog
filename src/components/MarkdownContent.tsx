import { markdownStyles, type MarkdownStyles } from '@/styles/markdown';
import Link from 'next/link';
import { getPostListHref } from '@/lib/postFilter';

interface MarkdownContentProps {
  content: string | React.ReactElement;
  tags?: string[];
  isMdx?: boolean;
  styles?: MarkdownStyles;
}

export default function MarkdownContent({
  content,
  tags,
  isMdx = false,
  styles = markdownStyles,
}: MarkdownContentProps) {
  return (
    <div>
      {isMdx ? (
        <div className={styles.content}>{content}</div>
      ) : (
        <div
          className={styles.content}
          dangerouslySetInnerHTML={{
            __html: processMarkdownContent(content as string, styles),
          }}
        />
      )}
      {tags && tags.length > 0 && (
        <div className="mt-8 pt-4 border-t">
          <h3 className="text-lg font-semibold mb-2">Tags</h3>
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Link
                key={tag}
                href={getPostListHref({ tag, category: null })}
                className="px-3 py-1 rounded-full text-sm bg-gray-100 text-gray-800 hover:bg-gray-200 transition-colors"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function processMarkdownContent(
  content: string,
  styles: MarkdownStyles
): string {
  // HTML 문자열에서 각 태그에 Tailwind 클래스를 추가
  return content
    .replace(/<h1/g, `<h1 class="${styles.h1}"`)
    .replace(/<h2/g, `<h2 class="${styles.h2}"`)
    .replace(/<h3/g, `<h3 class="${styles.h3}"`)
    .replace(/<h4/g, `<h4 class="${styles.h4}"`)
    .replace(/<p>/g, `<p class="${styles.p}">`)
    .replace(/<ul>/g, `<ul class="${styles.ul}">`)
    .replace(/<ol>/g, `<ol class="${styles.ol}">`)
    .replace(/<li>/g, `<li class="${styles.li}">`)
    .replace(/<a /g, `<a class="${styles.a}" `)
    .replace(/<pre>/g, `<pre class="${styles.pre}">`)
    .replace(/<code>/g, `<code class="${styles.code}">`)
    .replace(/<blockquote>/g, `<blockquote class="${styles.blockquote}">`)
    .replace(/<img /g, `<img class="${styles.img}" `)
    .replace(/<hr>/g, `<hr class="${styles.hr}">`)
    .replace(/<table>/g, `<table class="${styles.table}">`)
    .replace(/<th>/g, `<th class="${styles.th}">`)
    .replace(/<td>/g, `<td class="${styles.td}">`);
}
