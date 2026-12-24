import type { LLMsOptions } from 'fumadocs-core/mdx-plugins/remark-llms';
import { apiSections } from './api-sections';

type Handlers = NonNullable<LLMsOptions['handlers']>;
type Handler = Handlers['paragraph'];

interface JsxNode {
  type: string;
  name?: string | null;
  value?: string;
  attributes?: { name: string; value: string }[];
  children?: JsxNode[];
}

const text = (value: string) => ({ type: 'text', value });
const inlineCode = (value: string) => ({ type: 'inlineCode', value });
const paragraph = (...children: object[]) => ({ type: 'paragraph', children });
const strong = (value: string) => paragraph({ type: 'strong', children: [text(value)] });
const link = (url: string, ...children: object[]) => ({ type: 'link', url, children });

const attribute = (node: JsxNode | undefined, name: string) =>
  node?.attributes?.find((item) => item.name === name)?.value ?? '';

/** 把頁面元件改寫成一般 Markdown 節點；沒有列出的元件只保留內容。 */
function toMarkdownNodes(node: JsxNode): object[] {
  const children = node.children ?? [];
  const title = attribute(node, 'title');

  switch (node.name) {
    case 'svg':
      return [];
    case 'br':
      return [{ type: 'html', value: '<br>' }];
    case 'a':
      return [link(attribute(node, 'href'), ...children)];
    case 'img':
      return [{ type: 'image', url: attribute(node, 'src'), alt: attribute(node, 'alt') }];
    case 'video':
      return [
        paragraph(
          link(attribute(children.find((child) => child.name === 'source'), 'src'), text('示範影片')),
        ),
      ];
    case 'Callout':
      return [{ type: 'blockquote', children: title ? [strong(title), ...children] : children }];
    case 'Card':
      return [paragraph(link(attribute(node, 'href'), text(title))), ...children];
    case 'Accordion':
      return [strong(title), ...children];
    case 'Tab':
      return [strong(attribute(node, 'value')), ...children];
    case 'ApiBasePath':
      return [paragraph(text('Base URL：'), inlineCode(plainText(node)))];
    case 'ApiEndpoint':
      return [
        { type: 'heading', depth: 3, children: [text(title)] },
        paragraph(inlineCode(`${attribute(node, 'method')} ${attribute(node, 'path')}`)),
        ...(attribute(node, 'description') ? [paragraph(text(attribute(node, 'description')))] : []),
        ...(children.length ? [paragraph(text('請求內容：')), ...children] : []),
      ];
    case 'ApiCodeExamples':
      return [
        {
          type: 'code',
          lang: 'bash',
          value: `curl -X ${attribute(node, 'method')} "\${BASE_URL}${attribute(node, 'path')}" \\
  -H "Authorization: Bearer \${API_KEY}" \\
  -H "Accept: application/json"`,
        },
      ];
    case 'ApiOverview':
      return [
        {
          type: 'list',
          spread: false,
          children: apiSections.map((section) => ({
            type: 'listItem',
            spread: false,
            children: [
              paragraph(link(section.href, text(section.title)), text(`：${section.description}`)),
            ],
          })),
        },
      ];
    default:
      return children;
  }
}

function plainText(node: JsxNode): string {
  if (node.type === 'mdxTextExpression') return `{${node.value ?? ''}}`;
  return node.value ?? (node.children ?? []).map(plainText).join('');
}

const jsxElement: Handler = (node: JsxNode, parent, state, info) =>
  state.handle({ type: 'root', children: toMarkdownNodes(node) }, parent, state, info);

/** `/llms-full.txt` 的輸出設定：頁面元件轉成一般 Markdown，不留下元件標記。 */
export const llmMarkdownOptions: LLMsOptions = {
  // 序列化器會先試算下一個節點的第一個字（前後文為空字串）。粗體與斜體在這時只回傳標記，
  // 否則會留下狀態，讓前後的 `*`、`)` 被改成字元編碼。
  stringify: (node, _parent, _state, info) =>
    (node.type === 'strong' || node.type === 'emphasis') && !info.before && !info.after
      ? '*'
      : undefined,
  handlers: {
    mdxJsxFlowElement: jsxElement,
    mdxJsxTextElement: jsxElement,
  },
};
