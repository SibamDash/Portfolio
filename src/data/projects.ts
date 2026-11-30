import type { Capability, Project } from '@/types'

/**
 * The eight builds. Public repositories are linked exactly; projects whose
 * source is not public simply omit `repo` and the dialog hides that button.
 */
export const projects: Project[] = [
  {
    slug: 'enterprise-iam',
    image: '/projects/enterprise-iam.jpg',
    title: 'Enterprise IAM',
    year: 2026,
    category: 'Security',
    tagline: 'Authentication, RBAC, OAuth 2.0, OIDC and SSO as one platform.',
    summary:
      'A multi-tenant identity and access management platform built with Spring Boot and React: password authentication, MFA, a policy engine, an OAuth 2.0 / OpenID Connect authorization server, SSO and audit logging — verified end to end across sixteen build phases.',
    highlights: [
      'Sixteen phases delivered, from tenant and user management to release verification',
      'OAuth 2.0 + OpenID Connect authorization server with SSO and client credentials',
      'RBAC on an ABAC policy-engine foundation, with MFA layered in',
      'Every privileged action recorded in the audit log',
    ],
    tech: ['Spring Boot', 'React', 'PostgreSQL', 'Redis', 'OAuth 2.0', 'Docker'],
    status: 'Shipped',
    repo: 'https://github.com/SibamDash/Enterprise_IAM',
  },
  {
    slug: 'sentinel',
    image: '/projects/sentinel.jpg',
    title: 'Sentinel',
    year: 2026,
    category: 'Security',
    tagline: 'A Selenium runner rebuilt into an operations monitoring console.',
    summary:
      'Spring Boot 3 and React operations console for automated test runs. JWT access and refresh tokens with rotation and revocation, three-tier RBAC, Redis sessions and a PostgreSQL schema turn raw test output into live security telemetry.',
    highlights: [
      'JWT access and refresh tokens with rotation, revocation and session tracking',
      'Method-level RBAC for ADMIN / ANALYST / VIEWER, with BCrypt and account lockout',
      'A pipeline that turns Selenium results into telemetry a team can read',
    ],
    tech: ['Spring Boot', 'React', 'PostgreSQL', 'Redis', 'Selenium'],
    status: 'Shipped',
    repo: 'https://github.com/SibamDash/Project-Sentinel',
  },
  {
    slug: 'drmed',
    image: '/projects/drmed.jpg',
    title: 'Dr.MeD',
    year: 2026,
    category: 'Applied AI',
    tagline: 'Medical report intelligence that explains findings in plain language.',
    summary:
      'A Flask and RAG pipeline that extracts structure from medical reports, classifies findings and generates patient-friendly explanations while flagging hallucination and uncertainty. A doctor verification step keeps a human in the loop.',
    highlights: [
      'Retrieval-augmented explanations grounded in the source report',
      'Hallucination and uncertainty detection before anything reaches a patient',
      'Doctor sign-off workflow on every generated summary',
    ],
    tech: ['Python', 'Flask', 'RAG', 'LLM', 'Firebase'],
    status: 'Shipped',
    repo: 'https://github.com/SibamDash/Dr.MeD',
  },
  {
    slug: 'job-hunt-os',
    image: '/projects/job-hunt-os.jpg',
    title: 'Job Hunt OS',
    year: 2025,
    category: 'Full-stack',
    tagline: 'Application, interview and recruiter tracking that replaces the spreadsheet.',
    summary:
      'A full-stack workspace for a job search: applications, interviews, recruiters, tasks and versioned documents. Analytics are computed from tracked data — offer rate, source effectiveness, salary distribution — behind JWT auth with per-user isolation.',
    highlights: [
      'Funnel, offer-rate and source-effectiveness analytics computed from raw data',
      'A document vault for versioned resumes and cover letters',
      'Stateless JWT auth with strict per-user isolation and Redis rate limiting',
    ],
    tech: ['React', 'Express', 'PostgreSQL', 'Redis', 'JWT', 'Docker'],
    status: 'Shipped',
    repo: 'https://github.com/SibamDash/Job-Hunt-Os',
  },
  {
    slug: 'glausco-crm',
    image: '/projects/glausco-crm.jpg',
    title: 'GLAUSCO CRM',
    year: 2025,
    category: 'Full-stack',
    tagline: 'Leads, sales and finance in one system, modelled on a real workflow.',
    summary:
      'A custom CRM covering lead capture, client records, a sales pipeline and finance entities, with email parsing and webhook integrations so nobody re-types data. Dockerised backend, PostgreSQL schema and a React front end.',
    highlights: [
      'Sales, finance and client entities modelled around an agency workflow',
      'Email parsing and webhook integrations instead of manual data entry',
      'Docker Compose stack for repeatable local and deployed environments',
    ],
    tech: ['React', 'Spring Boot', 'PostgreSQL', 'Docker', 'Webhooks'],
    status: 'Shipped',
  },
  {
    slug: 'edutrack',
    image: '/projects/edutrack.jpg',
    title: 'EduTrack',
    year: 2024,
    category: 'Full-stack',
    tagline: 'Attendance, marks and student records without the paperwork.',
    summary:
      'A Flask and SQLAlchemy application for students, attendance and academic records, with role-based logins for staff and students. Runs on SQLite out of the box and on PostgreSQL when deployed.',
    highlights: [
      'Role-based staff and student accounts with hashed credentials',
      'One codebase: SQLite locally, PostgreSQL in production',
      'Server-rendered views that stay usable on low-end hardware',
    ],
    tech: ['Python', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'Jinja'],
    status: 'Shipped',
  },
  {
    slug: 'mad-money',
    image: '/projects/mad-money.jpg',
    title: 'Mad Money',
    year: 2025,
    category: 'Mobile',
    tagline: 'A personal finance tracker that lives in your pocket.',
    summary:
      'An Android expense tracker in Kotlin with a companion web build: quick entry, category budgets and a clear picture of where the money goes, stored locally.',
    highlights: [
      'Native Kotlin Android client plus a matching lightweight web version',
      'Entry flow designed for one-handed use in a shop queue',
      'Local-first storage — no account, no sync, no surprises',
    ],
    tech: ['Kotlin', 'Android', 'Gradle', 'JavaScript'],
    status: 'Shipped',
    repo: 'https://github.com/SibamDash/MadMoney',
  },
  {
    slug: 'event-notifier',
    image: '/projects/event-notifier.jpg',
    title: 'Event Notifier',
    year: 2025,
    category: 'Systems',
    tagline: 'High-throughput event consumption with real-time fan-out.',
    summary:
      'A Go service that consumes queue events and dispatches notifications over WebSockets, built around bounded concurrency, back-pressure and at-least-once delivery with idempotent handlers.',
    highlights: [
      'Queue consumers with bounded concurrency and back-pressure',
      'WebSocket fan-out for live delivery to connected clients',
      'At-least-once delivery with idempotent handlers',
    ],
    tech: ['Go', 'RabbitMQ', 'WebSockets'],
    status: 'In development',
  },
]

export const capabilities: Capability[] = [
  {
    title: 'Identity & access',
    body: 'Authorization servers, token lifecycles and permission models — the parts of a product where being wrong is expensive.',
    proof: ['enterprise-iam', 'sentinel'],
    stack: ['OAuth 2.0 / OIDC', 'JWT rotation', 'RBAC + ABAC', 'MFA', 'Audit logging'],
  },
  {
    title: 'Backend systems',
    body: 'Spring Boot, Express and Go services with real schemas, sessions, rate limits and queue consumers that survive retries.',
    proof: ['enterprise-iam', 'job-hunt-os', 'event-notifier'],
    stack: ['Spring Boot', 'Go', 'PostgreSQL', 'Redis', 'RabbitMQ'],
  },
  {
    title: 'Interfaces',
    body: 'React and TypeScript dashboards that stay legible under real data: filters, empty states, keyboard paths and accessible dialogs.',
    proof: ['job-hunt-os', 'glausco-crm'],
    stack: ['React', 'TypeScript', 'Tailwind', 'Accessibility'],
  },
  {
    title: 'Applied AI',
    body: 'Retrieval-grounded generation with uncertainty flags and a human sign-off step, rather than a chat box bolted onto a form.',
    proof: ['drmed'],
    stack: ['Python', 'RAG', 'LLM evaluation', 'Flask'],
  },
]

export const allTech = [...new Set(projects.flatMap((project) => project.tech))].sort((a, b) =>
  a.localeCompare(b),
)

export const categories = [
  'All',
  ...Array.from(new Set(projects.map((project) => project.category))),
] as const
