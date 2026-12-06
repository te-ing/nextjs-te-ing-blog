export const markdownStyles = {
  content: 'text-gray-800 leading-relaxed',

  // 제목 스타일
  h1: 'text-4xl font-bold mt-24 mb-4 text-gray-900',
  h2: 'text-3xl font-bold mt-16 mb-4 text-gray-900',
  h3: 'text-2xl font-bold mt-12 mb-3 text-gray-900',
  h4: 'text-xl font-bold mt-8 mb-2 text-gray-900',

  // 단락 스타일
  p: 'mb-4 text-lg',

  // 리스트 스타일
  ul: 'list-disc list-inside mb-4 pl-4',
  ol: 'list-decimal list-inside mb-4 pl-4',
  li: 'mb-2',

  // 링크 스타일
  a: 'text-gray-800 underline decoration-gray-800 hover:decoration-gray-800',

  // 코드 블록 스타일
  pre: 'bg-gray-100 rounded-lg p-4 mb-4 overflow-x-auto',
  code: 'font-mono text-sm',
  'inline-code': 'bg-gray-100 rounded px-1 py-0.5 text-sm font-mono',

  // 인용구 스타일
  blockquote:
    'bg-gray-50 border-l-4 border-gray-800 pl-6 py-4 my-6 text-gray-700',

  // 이미지 스타일
  img: 'max-w-full h-auto rounded-lg my-4',

  // 구분선 스타일
  hr: 'my-8 border-t border-gray-300',

  // 테이블 스타일
  table: 'w-full border-collapse mb-4',
  th: 'bg-gray-100 border border-gray-300 px-4 py-2 text-left',
  td: 'border border-gray-300 px-4 py-2',
};

export type MarkdownStyles = typeof markdownStyles;

// 로그는 짧은 메모라 포스트보다 한 단계 작은 글자와 좁은 여백을 쓴다.
export const logMarkdownStyles: MarkdownStyles = {
  ...markdownStyles,
  content: 'text-gray-700 leading-relaxed [&>*:last-child]:mb-0',
  h1: 'text-xl font-bold mt-6 mb-2 text-gray-900',
  h2: 'text-lg font-bold mt-6 mb-2 text-gray-900',
  h3: 'text-base font-bold mt-4 mb-2 text-gray-900',
  h4: 'text-base font-bold mt-4 mb-2 text-gray-900',
  p: 'mb-3 text-[15px]',
  ul: 'list-disc list-inside mb-3 pl-2 text-[15px]',
  ol: 'list-decimal list-inside mb-3 pl-2 text-[15px]',
  li: 'mb-1',
  pre: 'rounded-lg mb-3 overflow-x-auto',
  blockquote:
    'bg-gray-50 border-l-4 border-gray-800 pl-4 py-2 my-3 text-gray-700',
  // GitHub가 붙이는 width 속성 때문에 높이 제한 시 비율이 깨지지 않도록 w-auto를 함께 쓴다.
  img: 'max-w-full w-auto h-auto max-h-[300px] rounded-lg my-4',
};
