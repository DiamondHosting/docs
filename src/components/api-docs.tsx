import Link from 'next/link';
import { isValidElement, type ReactElement, type ReactNode } from 'react';
import { ApiCopyButton } from '@/components/api-copy-button';
import { ApiCodeExamples } from '@/components/api-code-examples';
import { apiSections } from '@/lib/api-sections';
import {
  Archive,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Code2,
  Database,
  ExternalLink,
  FileCode2,
  Gamepad2,
  Globe2,
  type LucideIcon,
  Network,
  Server,
  TerminalSquare,
  Users,
} from 'lucide-react';

type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

const methodStyles: Record<HttpMethod, string> = {
  GET: 'api-method-get',
  POST: 'api-method-post',
  PUT: 'api-method-put',
  PATCH: 'api-method-patch',
  DELETE: 'api-method-delete',
};

function getText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (Array.isArray(node)) return node.map(getText).join('');
  if (isValidElement(node)) {
    return getText((node as ReactElement<{ children?: ReactNode }>).props.children);
  }
  return '';
}

export function ApiEndpoint({
  method,
  path,
  title,
  description,
  children,
  requestBodyType = 'json',
}: {
  method: HttpMethod;
  path: string;
  title: string;
  description?: string;
  children?: ReactNode;
  requestBodyType?: 'json' | 'text';
}) {
  return (
    <section className="api-endpoint" data-method={method.toLowerCase()}>
      <div className="api-endpoint-summary">
        <div className="api-endpoint-route">
          <span className={`api-method ${methodStyles[method]}`}>{method}</span>
          <code>{path}</code>
        </div>
        <div className="api-endpoint-content">
          <h3>{title}</h3>
          {description ? <p>{description}</p> : null}
        </div>
      </div>
      {children ? (
        <div className="api-endpoint-example">
          <span>REQUEST BODY</span>
          {children}
        </div>
      ) : null}
      <ApiCodeExamples
        method={method}
        path={path}
        requestBody={children ? getText(children).trim() : undefined}
        requestBodyType={requestBodyType}
      />
    </section>
  );
}

export function DeveloperPortalHeader() {
  return (
    <header className="developer-portal-header">
      <div className="developer-portal-brand">
        <span className="developer-portal-mark"><Code2 aria-hidden="true" /></span>
        <span>
          <small>DIAMONDHOST</small>
          <strong>Developers</strong>
        </span>
      </div>
      <div className="developer-portal-meta">
        <span className="developer-api-status">
          <CheckCircle2 aria-hidden="true" />
          API v1
        </span>
        <a href="https://dash.diamondhost.tw" target="_blank" rel="noreferrer">
          控制台
          <ExternalLink aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}

const sectionIcons: Record<(typeof apiSections)[number]['href'], LucideIcon> = {
  '/docs/client-api/servers': Server,
  '/docs/client-api/files': FileCode2,
  '/docs/client-api/databases': Database,
  '/docs/client-api/backups': Archive,
  '/docs/client-api/schedules': CalendarClock,
  '/docs/client-api/network': Network,
  '/docs/client-api/users': Users,
  '/docs/client-api/extensions': Globe2,
  '/docs/client-api/minecraft': Gamepad2,
};

export function ApiOverview() {
  return (
    <div className="api-overview-grid">
      {apiSections.map(({ href, title, description }) => {
        const Icon = sectionIcons[href];
        return (
          <Link href={href} className="api-overview-card" key={href}>
            <span className="api-overview-icon"><Icon aria-hidden="true" /></span>
            <span className="api-overview-copy">
              <strong>{title}</strong>
              <span>{description}</span>
            </span>
            <ChevronRight className="api-overview-arrow" aria-hidden="true" />
          </Link>
        );
      })}
    </div>
  );
}

export function ApiBasePath({ children }: { children: ReactNode }) {
  const value = getText(children);

  return (
    <div className="api-base-path">
      <span className="api-base-label">
        <TerminalSquare aria-hidden="true" />
        <span>BASE URL</span>
      </span>
      <code>{children}</code>
      <ApiCopyButton value={value} />
    </div>
  );
}

export { ApiCodeExamples };
