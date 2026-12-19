import libraryPlatformImg from "../Assets/Projects/library-platform.jpg";
import portpilotImg from "../Assets/Projects/portpilot.jpg";
import portfoliohubImg from "../Assets/Projects/portfoliohub.jpg";
import kubepulseImg from "../Assets/Projects/kubepulse.jpg";
import resumePdf from "../Assets/Resume/devops_resume.pdf";
import profilePicture from "../Assets/profile_picture.jpeg";

export const PROFILE = {
  name: "Siddharth Ghode",
  initials: "SG",
  badge: "DEVOPS · SWE",
  role: "DevOps & Software Engineer — Cloud, Backend & Systems",
  headline:
    "Shipping resilient systems from Terraform VPCs and Jenkins pipelines down to PostgreSQL row locks and Linux /proc sockets. Building observable AWS platforms with Python, Docker, and Kubernetes.",
  location: "Pune, India",
  availability: "Open to DevOps & SWE roles",
  email: "siddharthghode59911@gmail.com",
  github: "https://github.com/siddharthghode",
  linkedin: "https://www.linkedin.com/in/siddharth-ghode-7641a5272",
  resumePdf,
  resumeFileName: "Siddharth_Ghode_Resume.pdf",
  profilePicture,
};

export const HERO_STATS = [
  {
    value: "4",
    label: "Live AWS EC2 Apps",
    detail: "HTTPS · ap-south-1",
    color: "#0284C7",
    bg: "bg-sky-50",
    border: "border-sky-200/80",
  },
  {
    value: "385+",
    label: "Automated Tests",
    detail: "Pytest & Vitest",
    color: "#059669",
    bg: "bg-emerald-50",
    border: "border-emerald-200/80",
  },
  {
    value: "13+",
    label: "Git Repositories",
    detail: "Cloud, API & Systems",
    color: "#6D28D9",
    bg: "bg-violet-50",
    border: "border-violet-200/80",
  },
  {
    value: "48",
    label: "K8s Manifests",
    detail: "Helm · Kustomize",
    color: "#D97706",
    bg: "bg-amber-50",
    border: "border-amber-200/80",
  },
];

export const ADDITIONAL_REPOS = [
  {
    name: "DevFlow",
    tag: "Event-Driven",
    accent: "#7C3AED",
    softBg: "bg-violet-50",
    softBorder: "border-violet-200",
    softText: "text-violet-700",
    description:
      "Distributed task processing & webhook platform using Apache Kafka (KRaft), Transactional Outbox (FOR UPDATE SKIP LOCKED), DLQ retries, and React.",
    techStack: ["Python", "Django", "Kafka", "PostgreSQL", "Redis", "React"],
    githubUrl: "https://github.com/siddharthghode/devflow",
  },
  {
    name: "DevOpsFlow CI/CD",
    tag: "Jenkins JCasC",
    accent: "#E11D48",
    softBg: "bg-rose-50",
    softBorder: "border-rose-200",
    softText: "text-rose-700",
    description:
      "8-stage declarative Jenkins platform with Configuration-as-Code, Docker-in-Docker TLS isolation, smoke checks, and automated EC2 SSH rollback.",
    techStack: ["Jenkins", "Docker", "Bash", "AWS EC2", "Django", "Nginx"],
    githubUrl: "https://github.com/siddharthghode/devopsflow-cicd",
  },
  {
    name: "Linux System Monitor",
    tag: "C++17 Systems",
    accent: "#D97706",
    softBg: "bg-amber-50",
    softBorder: "border-amber-200",
    softText: "text-amber-700",
    description:
      "Modular C++17 host monitoring & threshold-alerting CLI reading live CPU, memory, disk, network, and process metrics from /proc and POSIX statvfs.",
    techStack: ["C++", "Linux", "CMake", "Bash"],
    githubUrl: "https://github.com/siddharthghode/linux-system-monitor",
  },
  {
    name: "MiniLang Interpreter",
    tag: "Compilers",
    accent: "#0284C7",
    softBg: "bg-sky-50",
    softBorder: "border-sky-200",
    softText: "text-sky-700",
    description:
      "Mini programming language interpreter in C using Flex & Bison with lexical analysis, AST parsing, symbol tables, and semantic validation.",
    techStack: ["C", "Linux", "Flex", "Bison"],
    githubUrl: "https://github.com/siddharthghode/minilang-interpreter",
  },
  {
    name: "Multi-Stack CI/CD",
    tag: "Pipelines",
    accent: "#059669",
    softBg: "bg-emerald-50",
    softBorder: "border-emerald-200",
    softText: "text-emerald-700",
    description:
      "Containerized build and CI/CD reference pipelines spanning Django, Flask, Express, React, and .NET applications.",
    techStack: ["Docker", "CI/CD", "Django", "React", "GitHub Actions"],
    githubUrl: "https://github.com/siddharthghode",
  },
  {
    name: "Jenkins Python CI",
    tag: "Automation",
    accent: "#EA580C",
    softBg: "bg-orange-50",
    softBorder: "border-orange-200",
    softText: "text-orange-700",
    description:
      "Minimal declarative Jenkinsfile pipeline automating Python virtualenv setup, dependency installation, and pytest execution.",
    techStack: ["Jenkins", "Python", "Pytest"],
    githubUrl: "https://github.com/siddharthghode/jenkins-python-ci",
  },
];

export const PROJECTS = [
  {
    slug: "university-library-platform",
    number: "01",
    category: "Backend & Full-Stack",
    indexBadge: "Featured Architecture",
    domainLabel: "Distributed Concurrency",
    indexTag: "Core API",
    indexTitle: "01 / Library Platform Core",
    indexSummary:
      "Distributed book lending, Redis caching, and PostgreSQL transactional row-level isolation.",
    metaRight: "173 tests · 84% cov",
    title: "University Library Management & Recommendation Platform",
    shortTitle: "Library & Recommendation Platform",
    tagline:
      "Multi-tenant library platform with atomic concurrency control, hybrid ML recommendations, and Redis caching.",
    summary:
      "Full-stack platform built with Django REST Framework, React 19, PostgreSQL, and Redis serving 40+ REST endpoints across 5 Django applications and a 6,810-book catalog.",
    techStack: [
      "Python",
      "Django REST Framework",
      "React 19",
      "PostgreSQL",
      "Redis",
      "Docker",
      "Scikit-learn",
      "GitHub Actions",
    ],
    highlights: [
      "40+ REST API endpoints across 5 Django apps",
      "173 pytest tests passing (84% coverage)",
      "Atomic row locking with select_for_update()",
      "Hybrid TF-IDF + collaborative filtering engine",
    ],
    githubUrl: "https://github.com/siddharthghode/Recommondation_system",
    liveUrl: "https://library-recommondation.duckdns.org/",
    secondaryLiveUrls: [
      {
        label: "Django Admin",
        url: "https://library-recommondation.duckdns.org/admin/login/?next=/admin/",
      },
    ],
    demoCredentials: {
      label: "Demo Student Credentials",
      fields: [
        { label: "Username", value: "demo_student" },
        { label: "Password", value: "DemoStudent@123" },
        { label: "Email", value: "demo.student@library.local" },
        { label: "Student ID", value: "STU-DEMO-001" },
        { label: "Department", value: "computer science (Year 2)" },
        { label: "Approval Status", value: "approved" },
      ],
    },
    screenshot: libraryPlatformImg,
    screenshotAlt:
      "Library Management System and Book Recommendation Platform showcase banner",
    overview:
      "A full-stack university library management and book recommendation system built across five modular Django applications (accounts, books, borrows, analytics, and messaging) paired with a React 19 frontend. It enforces strict academic department isolation, multi-stage authentication, concurrency-safe book borrowing, and personalized recommendations across a 6,810-book catalog.",
    problemStatement:
      "Academic libraries handling simultaneous student requests face two core engineering risks: race conditions when multiple users request the last physical copy of a title, and cross-department data leakage when multiple departments share one database. Generic catalog listings also fail to surface relevant technical material for students.",
    goals: [
      "Prevent double borrowing and negative inventory under concurrent checkout requests.",
      "Enforce strict department-scoped RBAC across students, librarians, and administrators.",
      "Provide layered authentication with Argon2 hashing, JWT rotation, Google OAuth 2.0, and single-use email OTPs.",
      "Deliver low-latency book recommendations combining content similarity and interaction history without cold-start failures.",
      "Automate security scanning, test coverage enforcement (>= 80%), container builds, and cloud deployment.",
    ],
    architecture: {
      summary:
        "Three-tier containerized architecture separating the React 19 SPA (served via Nginx), Gunicorn-backed Django REST Framework API, PostgreSQL 16 relational store, and Redis 7 cache pool.",
      nodes: [
        {
          layer: "Client",
          name: "React 19 + Vite SPA",
          detail: "Protected routes, Axios JWT refresh, catalog & analytics views",
        },
        {
          layer: "API & Auth",
          name: "Django 6.0 / DRF (5 Apps)",
          detail: "accounts, books, borrows, analytics, messaging (40+ endpoints)",
        },
        {
          layer: "ML & Cache",
          name: "Hybrid Recommender + Redis 7",
          detail: "TF-IDF cosine similarity, RawSQL collaborative scoring, 50-conn pool",
        },
        {
          layer: "Persistence",
          name: "PostgreSQL 16",
          detail: "13 relational models, CONN_MAX_AGE=60, row-level locks",
        },
      ],
      flows: [
        "Authentication: Credentials (Argon2) or Google OAuth ID token -> HMAC-SHA256 Email OTP verification -> SimpleJWT access/refresh issuance.",
        "Borrowing: BorrowRequestView / ApproveBorrowView opens transaction.atomic() -> locks Book & Borrow rows via select_for_update() -> validates stock & unique constraint -> updates inventory.",
        "Recommendation: Request checks department-scoped Redis cache -> on miss, blends TF-IDF cosine similarity + weighted RawSQL collaborative filtering -> falls back to department-popular titles.",
      ],
    },
    keyFeatures: [
      "40+ REST API endpoints organized across 5 Django applications (accounts, books, borrows, analytics, messaging).",
      "JWT authentication with refresh token rotation alongside Google OAuth 2.0 ID token verification.",
      "Department-based RBAC isolating student, librarian, and admin access to departmental catalogs and borrow workflows.",
      "Argon2 password hashing (Argon2PasswordHasher) and single-use HMAC-SHA256 email OTP verification with cooldowns and attempt lockouts.",
      "Hybrid book recommendation engine combining scikit-learn TF-IDF cosine similarity and interaction-weighted collaborative filtering.",
      "Redis caching via django-redis with department-scoped keys and automated invalidation on catalog imports or interactions.",
      "Database transaction locking with transaction.atomic() and select_for_update() plus database-level UniqueConstraint to eliminate double borrowing.",
      "GitHub Actions CI/CD and Jenkins pipeline running Bandit AST security scans, Django migration checks, pytest with an 80% coverage gate, and Docker GHCR builds for AWS EC2 Docker Compose deployment.",
    ],
    implementation: [
      "Auth & OTP Security: Password storage uses Argon2 via argon2-cffi. Email OTPs in accounts/services/otp.py hash codes using HMAC-SHA256, enforce resend cooldowns and max-attempt lockouts, and issue constant-time single-use verification tokens to prevent account enumeration.",
      "Concurrency-Safe Borrowing: BorrowRequestView, ApproveBorrowView, and ReturnBookView wrap state transitions inside transaction.atomic() and acquire exclusive row locks with Book.objects.select_for_update() and Borrow.objects.select_for_update(). Concurrent checkouts for the last copy serialize cleanly at the database layer, while a conditional UniqueConstraint blocks duplicate active/requested borrows.",
      "Hybrid Recommendation Engine: Implemented in books/services/recommender.py using TfidfVectorizer and cosine_similarity for content matching, paired with database-side RawSQL weighted interaction scoring (weighting borrows, ratings, likes, and dwell duration >= 60s). Unused SVD complexity was intentionally omitted in favor of deterministic department-popular cold-start fallbacks.",
      "Caching & Query Optimization: Configured Redis 7 with a 50-connection pool and CONN_MAX_AGE=60 for PostgreSQL. Querysets use select_related('department') and bulk_create for CSV ingestion of the 6,810-book dataset.",
    ],
    databaseDesign: {
      engine: "PostgreSQL 16 (13 relational models)",
      notes:
        "Schema enforces referential integrity across users, academic departments, books, borrows, reviews, dwell metrics, and notifications.",
      tables: [
        {
          name: "accounts_user / accounts_userprofile",
          columns:
            "role (student|librarian|admin), department_id FK, student_id (unique), approval_status",
          constraints: "Department FK scopes user visibility and RBAC permissions",
        },
        {
          name: "accounts_emailotp",
          columns:
            "email (indexed), otp_hash (HMAC-SHA256), attempts, is_verified, verification_token (unique), expires_at",
          constraints: "Single-use verification token + attempt lockout bounds",
        },
        {
          name: "books_book",
          columns:
            "title, authors, categories, average_rating, ratings_count, quantity (indexed), department_id FK",
          constraints:
            "Composite indexes on (department, quantity) and (-average_rating, -ratings_count); non-negative quantity guard",
        },
        {
          name: "borrows_borrow",
          columns:
            "user_id FK, book_id FK, status (requested|approved|returned|rejected), requested_at, approved_at, due_date, return_date",
          constraints:
            "UniqueConstraint(fields=['user', 'book'], condition=Q(status__in=['requested', 'approved']))",
        },
        {
          name: "books_bookinteraction / books_bookdwelltime / books_bookreview",
          columns:
            "interaction_type (view|like|rate|borrow), session_id UUID, duration_seconds, rating (1-5)",
          constraints:
            "Indexes on (user, session_id, sequence_order) and (book, interaction_type); unique_together (user, book) on reviews",
        },
      ],
    },
    challenges: [
      "Inventory Race Conditions: Concurrent requests for a single remaining copy could both read quantity=1 before decrementing. Solved with transaction.atomic() + select_for_update() row locks and a conditional database UniqueConstraint.",
      "Cold-Start & Sparse Interaction Matrices: Evaluated matrix factorization (Truncated SVD) during prototyping, found it degraded under sparse per-department data, and pruned it in favor of TF-IDF cosine similarity + weighted SQL collaborative scoring with department fallbacks.",
      "Cross-Tenant Isolation: Enforced explicit department scoping via helper resolvers across borrow, analytics, and recommendation endpoints, backed by integration tests verifying HTTP 403 responses on cross-department access.",
    ],
    testingQa: [
      "173 automated unit and integration tests passing in Pytest (32.11s runtime) across accounts, books, borrows, analytics, and messaging.",
      "84% backend statement coverage verified via pytest-cov, exceeding the 80% gate enforced in .github/workflows/ci.yml.",
      "Automated CI pipeline executes Bandit AST security scanning, Django check & makemigrations --check --dry-run, frontend lint/build, and Docker image builds.",
    ],
    terminalDemo: {
      title: "CI Pipeline & Concurrency Test Verification",
      command:
        "pytest --cov=backend/accounts --cov=backend/books --cov=backend/borrows --cov=backend/analytics --cov=backend/messaging --cov-fail-under=80",
      output: [
        "$ bandit -r backend/accounts backend/books backend/borrows backend/analytics backend/messaging -ll",
        "[main] INFO  No high/medium severity issues found.",
        "",
        "$ pytest --cov=backend --cov-fail-under=80",
        "======================== 173 passed in 32.11s ========================",
        "TOTAL                                              84% coverage",
        "Required test coverage of 80% reached. Total coverage: 84.00%",
      ],
    },
  },
  {
    slug: "cloudnotify",
    number: "02",
    category: "Cloud & DevOps",
    indexBadge: "Live on AWS",
    domainLabel: "Async Delivery & IaC",
    indexTag: "AWS Live",
    indexTitle: "02 / CloudNotify (SES + WS)",
    indexSummary:
      "Multi-tenant SES email delivery platform with Celery/Redis, WebSockets, Terraform, Ansible & Jenkins.",
    metaRight: "AWS EC2 · SES · CI/CD",
    title: "CloudNotify — Multi-Tenant Notification Delivery Platform",
    shortTitle: "CloudNotify",
    tagline:
      "Production-oriented multi-tenant email notification platform with Celery/Redis queues, real-time WebSockets, Amazon SESv2, and full Terraform/Ansible/Jenkins automation.",
    summary:
      "Deployed on AWS EC2 (ap-south-1) behind HTTPS with Django 5.2, Daphne ASGI, Celery 5.5, Redis 7, PostgreSQL 16, and React 19. Evolved from the AgencyHub DevOps codebase while reusing its modular Terraform VPC/IAM/security infrastructure, Ansible roles, and 12-stage Jenkins CI/CD pipeline.",
    techStack: [
      "AWS EC2 & SES",
      "Django Channels",
      "Celery",
      "Redis 7",
      "PostgreSQL 16",
      "React 19",
      "Terraform",
      "Ansible",
      "Jenkins",
      "Caddy",
    ],
    highlights: [
      "SHA-256 hashed one-time API keys (cn_live_...) & tenant isolation",
      "Celery + Redis async delivery via Amazon SESv2 (IMDSv2 IAM role)",
      "Live WebSocket status stream (PENDING -> PROCESSING -> SENT/FAILED)",
      "5 Terraform modules, 5 Ansible roles & 12-stage Jenkins pipeline",
    ],
    githubUrl: "https://github.com/siddharthghode/cloudnotify",
    liveUrl: "https://claoudyboom.duckdns.org/dashboard",
    secondaryLiveUrls: [
      {
        label: "API Docs (Swagger)",
        url: "https://claoudyboom.duckdns.org/api/docs/",
      },
      {
        label: "Health Endpoint",
        url: "https://claoudyboom.duckdns.org/api/health/",
      },
    ],
    screenshot: null,
    overview:
      "CloudNotify is a multi-tenant email notification delivery platform built to ingest events from external applications over REST (X-API-Key authentication), persist them in PostgreSQL, queue asynchronous jobs in Redis/Celery, and deliver emails via Amazon SESv2. Originally transformed from the AgencyHub AWS/DevOps codebase, it reuses the custom VPC, Terraform modules, Ansible configuration management, and Jenkins CI/CD pipeline on AWS EC2 (ap-south-1) with HTTPS termination.",
    problemStatement:
      "Sending transactional notifications synchronously inside web request cycles causes latency spikes, lost messages during provider throttling, and poor observability. Multi-tenant notification services must also isolate API keys and event logs per application while eliminating static cloud credentials inside containers.",
    goals: [
      "Decouple event ingestion from email delivery using Celery workers and Redis queues with exponential backoff retries.",
      "Isolate tenants with one-time SHA-256 hashed API keys, idempotency keys, and recipient unsubscribe suppression.",
      "Stream real-time delivery status updates to the developer console over authenticated WebSockets.",
      "Authenticate containerized workers to Amazon SESv2 via EC2 IAM instance role (IMDSv2 hop limit 2) with zero static AWS keys.",
      "Automate provisioning, hardening, and zero-surprise rollouts with Terraform, Ansible, and a gated Jenkins pipeline.",
    ],
    architecture: {
      summary:
        "HTTPS reverse proxy (Caddy/Nginx) routes REST API and WebSocket upgrades to Daphne ASGI (Django 5.2 + DRF + Channels) and static traffic to the React 19 dashboard. PostgreSQL 16 and Redis 7 remain on an internal-only Docker network while Celery workers call Amazon SESv2 via IAM.",
      nodes: [
        {
          layer: "Edge & TLS",
          name: "Caddy / Nginx Reverse Proxy",
          detail: "HTTPS termination, /api/*, /admin/*, /ws/* upgrade & SPA routing",
        },
        {
          layer: "API & ASGI",
          name: "Django 5.2 + Channels (Daphne)",
          detail: "X-API-Key & JWT auth, drf-spectacular OpenAPI, /ws/notifications/",
        },
        {
          layer: "Async Pipeline",
          name: "Celery 5.5 + Redis 7",
          detail: "Broker (db0), results (db1), rate-limit cache (db2), WS Pub/Sub (db3)",
        },
        {
          layer: "AWS Delivery",
          name: "Amazon SESv2 + PostgreSQL 16",
          detail: "IAM role (IMDSv2 hop=2), idempotency keys, suppression lists",
        },
      ],
      flows: [
        "Event Ingestion: External app sends POST /api/events/ with X-API-Key -> hashes key with SHA-256 -> validates idempotency & suppression -> persists Event/Notification in PostgreSQL -> enqueues Celery task.",
        "Async Delivery: Celery worker consumes task from Redis -> calls boto3 sesv2 using EC2 IAM role -> retries transient errors with exponential backoff -> publishes status transitions to Redis channel layer.",
        "Real-Time Console: React 19 dashboard holds WebSocket /ws/notifications/ connection receiving live PENDING -> PROCESSING -> SENT/FAILED events.",
      ],
    },
    keyFeatures: [
      "Multi-tenant application registry issuing one-time cn_live_... API keys, storing only SHA-256 hashes and prefixes.",
      "Tenant-isolated REST API and OpenAPI/Swagger UI (/api/docs/) powered by drf-spectacular.",
      "Asynchronous Amazon SESv2 delivery via Celery 5.5 + Redis 7 with exponential backoff, idempotency keys, and unsubscribe suppression.",
      "Real-time WebSocket status streaming via Django Channels 4.2 + Daphne ASGI + RedisChannelLayer.",
      "React 19 + TypeScript + Vite + Tailwind CSS v4 + TanStack Query + Recharts developer console.",
      "5 modular Terraform modules (compute, iam, networking, security, storage) provisioning custom VPC (10.20.0.0/16), EC2 t3.small, and least-privilege IAM.",
      "5 Ansible roles (common, docker, security, nginx, application) plus hardened unprivileged container deployment.",
      "12-stage Jenkins CI/CD pipeline covering Django checks, Ruff, pytest, Vitest, Docker build/push, manual deployment approval, EC2 rollout, and health verification.",
    ],
    implementation: [
      "API Key Security & Tenant Isolation (apps/applications/): Raw API keys are returned once at registration; PostgreSQL stores only api_key_hash (SHA-256) and api_key_prefix. Every queryset scopes events and logs strictly to the authenticated application tenant.",
      "Containerized IAM via IMDSv2 Hop Limit: Configured EC2 HttpPutResponseHopLimit=2 so the Dockerized celery-worker acquires temporary Amazon SESv2 credentials via the instance role (cloudnotify-dev-ses-send-policy) without storing static AWS keys.",
      "Isolated Redis Topology: Partitioned Redis 7 across four logical databases—Celery broker (db 0), result backend (db 1), API throttling cache (db 2), and Django Channels WebSocket Pub/Sub (db 3).",
      "Infrastructure & CI/CD Pipeline: Consolidated from the AgencyHub AWS stack onto a single custom VPC with EIP, deploying through a 12-stage Jenkinsfile with manual Stage 10 approval and post-deploy WebSocket handshake health probes.",
    ],
    databaseDesign: {
      engine: "PostgreSQL 16 (Internal Docker Network)",
      notes:
        "Normalized multi-tenant schema separating user auth, registered applications, suppression lists, ingested events, and per-recipient delivery records.",
      tables: [
        {
          name: "accounts_user",
          columns: "email, role (UserRole choices), auth permissions, timestamps",
          constraints: "Role-based access for developer console administration",
        },
        {
          name: "applications_application",
          columns: "name, owner FK, api_key_hash (SHA-256), api_key_prefix, is_active",
          constraints: "Raw cn_live_... key never persisted; indexed hash lookup",
        },
        {
          name: "applications_suppressedemail",
          columns: "application FK, email, reason (SuppressionReason), created_at",
          constraints: "Blocks delivery to unsubscribed or bounced recipients per tenant",
        },
        {
          name: "notifications_event / notifications_notification",
          columns: "idempotency key, payload, EventStatus, NotificationStatus, SES message id, retries",
          constraints: "Tenant-scoped FK isolation; status transitions pushed via WS Pub/Sub",
        },
      ],
    },
    challenges: [
      "Containerized IMDSv2 Access: Docker bridge networking adds a network hop, causing default IMDSv2 hop limit 1 to block IAM credentials inside Celery workers. Resolved by increasing HttpPutResponseHopLimit to 2.",
      "Zero-Exposure Evolution from AgencyHub: Migrated the existing AgencyHub EC2 host (replacing legacy IP 15.206.68.162 with Elastic IP 16.4.65.113 and HTTPS domain) while preserving Terraform state, persistent Postgres volumes, and Jenkins automation.",
      "Observing Async Lifecycle Safely: Added WebSocket upgrade handshake verification to post-deploy health checks so CI catches ASGI routing regressions alongside HTTP /api/health/.",
    ],
    testingQa: [
      "16 backend pytest tests passing (80% coverage) against PostgreSQL 16 and Redis 7 with mocked boto3 SESv2 client and RedisChannelLayer WebSocket auth/isolation tests.",
      "Ruff lint and format checks clean across 53 backend files.",
      "6 frontend Vitest tests passing alongside ESLint, TypeScript (tsc -b), and Vite production build.",
      "Full 6-container local Docker Compose E2E verified (rate limiting 429, idempotency, persistence across DB restarts, and live WS status frames).",
    ],
    terminalDemo: {
      title: "12-Stage Jenkins CI/CD & Live Deployment Checks",
      command: "curl -s https://claoudyboom.duckdns.org/api/health/",
      output: [
        "HTTP/2 200 OK  |  https://claoudyboom.duckdns.org/dashboard",
        "HTTP/2 200 OK  |  https://claoudyboom.duckdns.org/api/docs/  (OpenAPI UI)",
        "HTTP/2 200 OK  |  https://claoudyboom.duckdns.org/api/health/",
        "",
        "Jenkinsfile (12 stages): Checkout -> Backend Deps -> Django Check & Ruff",
        "  -> Pytest (16/16, 80% cov) -> Frontend Deps -> Lint & Vitest (6/6)",
        "  -> Vite Build -> Docker Build & Tag -> Registry Push",
        "  -> Manual Approval -> EC2 Rollout & Migrations -> Health & WS Check",
      ],
    },
  },
  {
    slug: "filevault",
    number: "03",
    category: "Backend & Full-Stack",
    indexBadge: "Live on AWS",
    domainLabel: "S3 & Cloud Storage",
    indexTag: "AWS Live",
    indexTitle: "03 / FileVault (AWS S3 + RDS)",
    indexSummary:
      "Personal cloud storage with Google OIDC, private S3 presigned URLs, RDS PostgreSQL & Terraform.",
    metaRight: "EC2 · S3 · RDS · OIDC",
    title: "FileVault — Personal Cloud Storage Platform",
    shortTitle: "FileVault",
    tagline:
      "Secure personal cloud storage backed by private AWS S3, RDS PostgreSQL, Google OIDC authentication, and Terraform-provisioned infrastructure.",
    summary:
      "Full-stack cloud drive built with Django REST Framework, React 18 + TypeScript + shadcn/ui, AWS RDS PostgreSQL, and private AES-256 Amazon S3 storage accessed strictly via EC2 IAM roles and 120-second SigV4 presigned URLs.",
    techStack: [
      "AWS S3 & RDS",
      "Terraform",
      "Python",
      "Django REST Framework",
      "React 18",
      "TypeScript",
      "Google OIDC",
      "SimpleJWT",
      "Docker",
      "Nginx",
    ],
    highlights: [
      "Private AES-256 S3 bucket with 120s SigV4 presigned URLs",
      "EC2 IAM instance profile (zero static AWS keys in production)",
      "Google OIDC + 15m in-memory JWT + rotating httpOnly refresh cookie",
      "Transactional quota locking (select_for_update) & S3 rollback cleanup",
    ],
    githubUrl: "https://github.com/siddharthghode/filevault",
    liveUrl: "https://filevaultec2.duckdns.org/dashboard",
    secondaryLiveUrls: [
      {
        label: "API Docs (Swagger)",
        url: "https://filevaultec2.duckdns.org/api/docs/",
      },
      {
        label: "Health Endpoint",
        url: "https://filevaultec2.duckdns.org/health/",
      },
    ],
    screenshot: null,
    overview:
      "FileVault is a production-oriented personal cloud storage platform combining a React 18 + TypeScript + shadcn/ui file explorer with a modular Django REST Framework backend (common, accounts, folders, files, storage). Infrastructure is provisioned with Terraform in ap-south-1 across EC2, private encrypted RDS PostgreSQL, least-privilege security groups, IAM instance profiles, and a fully private S3 bucket.",
    problemStatement:
      "Cloud file platforms face critical security and consistency traps: public S3 bucket misconfigurations, static IAM key leaks, password-handling attack surfaces, orphaned objects when database writes fail after upload, and race conditions letting concurrent uploads exceed user storage quotas.",
    goals: [
      "Eliminate static AWS keys and public S3 access using EC2 IAM instance profiles and short-lived presigned URLs.",
      "Replace local passwords with server-side Google OIDC ID token verification and rotating httpOnly refresh cookies.",
      "Guarantee strict per-user tenant isolation in both PostgreSQL queries and S3 key prefixes.",
      "Prevent quota bypasses and orphaned S3 objects during concurrent or failing uploads.",
      "Support nested folder hierarchies, rich inline previews (images, PDFs, audio, video, code/text), and storage analytics.",
    ],
    architecture: {
      summary:
        "Nginx reverse proxy serves the compiled React/TypeScript Vite SPA and proxies /api/* and /health/ to Gunicorn-backed Django. Django connects to private encrypted AWS RDS PostgreSQL (SSL required) and streams objects to a private S3 bucket via boto3 using the EC2 IAM role.",
      nodes: [
        {
          layer: "Client SPA",
          name: "React 18 + TS + shadcn/ui",
          detail: "TanStack Query, Recharts analytics, drag-and-drop multi-upload",
        },
        {
          layer: "Edge & Auth",
          name: "Nginx + Google OIDC + JWT",
          detail: "15m in-memory access token, httpOnly rotating refresh cookie",
        },
        {
          layer: "Backend API",
          name: "Django / DRF (5 Modules)",
          detail: "common, accounts, folders, files, storage (boto3 S3StorageService)",
        },
        {
          layer: "AWS Storage",
          name: "Private S3 + RDS PostgreSQL",
          detail: "AES-256 S3 (no public access), encrypted db.t3.micro RDS (SSL)",
        },
      ],
      flows: [
        "Auth: Browser receives Google OIDC ID token -> Django verifies signature, audience, issuer, expiry & email_verified via google-auth -> issues 15m JWT in memory + httpOnly rotating refresh cookie.",
        "Upload: Request sanitizes filename -> validates extension/MIME/Pillow image integrity (50 MB cap) -> locks UserProfile with select_for_update() -> uploads to S3 users/{user_id}/{file_uuid}/{name} -> commits metadata (compensating delete_object on DB error).",
        "Download & Preview: Generates 120s SigV4 presigned GET URLs for native media/PDF viewing; streams text/code safely through Django /content/ without requiring S3 CORS.",
      ],
    },
    keyFeatures: [
      "Server-side Google OIDC authentication (google-auth verify_oauth2_token) with unusable local passwords and rotating blacklisted SimpleJWT refresh tokens.",
      "Private AES-256 Amazon S3 storage with all public access blocked, per-user tenant prefixes, SHA-256 integrity checksums, and 120-second SigV4 presigned URLs.",
      "Hierarchical nested folders with breadcrumbs, duplicate checks per parent, cycle prevention, and transactional recursive deletion.",
      "File explorer with grid/list views, search, sorting, category filters, drag-and-drop uploads, and inline image/PDF/audio/video/code previews.",
      "Storage analytics dashboard showing quota consumption, file-type distribution charts (Recharts), and largest-file cleanup.",
      "Upload hardening blocking executable extensions (.exe, .bat, .ps1, .msi, .dll), preventing path traversal, and validating raster images with Pillow.",
      "Terraform IaC (infra/main.tf) managing EC2 t3.micro, encrypted RDS PostgreSQL (db.t3.micro), S3 encryption & public-access block, IAM role, and VPC SGs.",
      "Zero S3 CORS surface: uploads stream via Django and text previews proxy through /api/files/{id}/content/.",
    ],
    implementation: [
      "IAM-Only S3 Access (storage/): Uses boto3's default credential chain so production containers inherit temporary credentials from project-ec2-profile via IMDSv2, while local Docker Compose switches cleanly to LocalStack S3.",
      "Atomic Quota & Compensating Rollback (files/): Acquires row locks via UserProfile.objects.select_for_update() inside a transaction before updating storage_used_bytes. If PostgreSQL persistence fails after put_object succeeds, a compensating delete_object removes the orphaned S3 blob.",
      "Strict Tenant Isolation: Every FolderViewSet, FileViewSet, and StorageSummaryView filters by owner=request.user and returns 404 on cross-tenant UUIDs to prevent ID enumeration; raw S3 keys are excluded from list serializers.",
      "Infrastructure Isolation (infra/main.tf): RDS security group permits port 5432 solely from the EC2 security group with publicly_accessible = false, storage_encrypted = true, and POSTGRES_SSLMODE=require.",
    ],
    databaseDesign: {
      engine: "AWS RDS PostgreSQL (db.t3.micro, encrypted gp3, SSL required)",
      notes:
        "UUID primary keys across all domain tables prevent sequential ID guessing and decouple S3 object paths from database integer sequences.",
      tables: [
        {
          name: "accounts_user / accounts_userprofile",
          columns: "id UUID PK, email (unique), google_sub (unique), storage_quota_bytes, storage_used_bytes",
          constraints: "Unusable password surface; row-locked during quota updates",
        },
        {
          name: "folders_folder",
          columns: "id UUID PK, owner_id FK, parent_id (nullable self-FK), name, timestamps",
          constraints: "Unique constraint on (owner, parent, name); cycle check on move",
        },
        {
          name: "files_fileitem",
          columns: "id UUID PK, owner_id FK, folder_id FK, original_name, sanitized_name, s3_key (unique), size_bytes, mime_type, checksum_sha256",
          constraints: "Strict owner filter; internal s3_key hidden from list endpoints",
        },
      ],
    },
    challenges: [
      "Private S3 Without CORS Policy: The Terraform S3 bucket blocks all public access and has no CORS rules. Solved by streaming uploads through Django, serving media/PDFs via native presigned GET URLs, and proxying text/code previews server-side.",
      "Preventing Quota Overruns & Orphaned Blobs: Handled concurrent uploads with select_for_update() on UserProfile and compensating S3 delete_object cleanup if DB writes fail after upload.",
      "Token Theft Mitigation: Kept 15-minute access tokens exclusively in JavaScript memory (never localStorage) and stored rotating refresh tokens inside httpOnly, SameSite=Lax cookies.",
    ],
    testingQa: [
      "18 pytest-django tests across test_auth.py, test_files_and_storage.py, and test_folders.py verifying Google OIDC checks, tenant isolation, folder cycle prevention, quota locking, and S3 upload/rollback flows.",
      "TypeScript strict checks (tsc --noEmit), ESLint, and Vite production build configured in frontend/package.json.",
      "Live deployment verified on https://filevaultec2.duckdns.org/dashboard, /api/docs/, and /health/ (all returning HTTP 200).",
    ],
    terminalDemo: {
      title: "Terraform AWS Topology & Live Endpoint Verification",
      command: "curl -s https://filevaultec2.duckdns.org/health/",
      output: [
        "HTTP/2 200 OK  |  https://filevaultec2.duckdns.org/dashboard",
        "HTTP/2 200 OK  |  https://filevaultec2.duckdns.org/api/docs/  (OpenAPI UI)",
        "HTTP/2 200 OK  |  https://filevaultec2.duckdns.org/health/",
        "",
        "Terraform Stack (ap-south-1): infra/main.tf",
        "  • EC2 t3.micro (IAM profile -> project-ec2-s3-role, IMDSv2)",
        "  • S3 private bucket (AES-256, public access blocked, 120s presigned GET)",
        "  • RDS PostgreSQL db.t3.micro (encrypted gp3, private SG, SSL required)",
      ],
    },
  },
  {
    slug: "infrawatch",
    number: "04",
    category: "Infrastructure",
    indexBadge: "Live on AWS",
    domainLabel: "Observability & CI/CD",
    indexTag: "AWS Live",
    indexTitle: "04 / InfraWatch (URL Shortener)",
    indexSummary:
      "FastAPI URL shortener on AWS EC2 with Prometheus, Grafana, Terraform, Ansible & Jenkins.",
    metaRight: "FastAPI · Prom · Grafana",
    title: "InfraWatch — URL Shortener & Monitoring Platform",
    shortTitle: "InfraWatch",
    tagline:
      "Automated AWS deployment and observability platform wrapping a FastAPI + PostgreSQL URL shortener with Prometheus metrics, Grafana dashboards, Terraform, Ansible, and Jenkins.",
    summary:
      "End-to-end DevOps and backend project deployed on AWS EC2 (t3.small, ap-south-1) combining a FastAPI + SQLAlchemy 2.x + PostgreSQL URL shortener with atomic click updates, low-cardinality Prometheus metrics, 3 Grafana dashboards, 6 alert rules, Terraform IaC, Ansible roles, and a 6-stage Jenkins CI/CD pipeline.",
    techStack: [
      "FastAPI",
      "PostgreSQL",
      "Prometheus",
      "Grafana",
      "Terraform",
      "Ansible",
      "Jenkins",
      "Docker",
      "SQLAlchemy 2.x",
      "pytest",
    ],
    highlights: [
      "Atomic SQL UPDATE ... RETURNING click counter (race-condition free)",
      "Low-cardinality Prometheus /metrics with 6 alert rules & Node Exporter",
      "3 provisioned Grafana dashboards (kept private via localhost binding)",
      "Terraform VPC/EC2/IAM + 3 Ansible roles + 6-stage Jenkins pipeline",
    ],
    githubUrl: "https://github.com/siddharthghode/infrawatch-monitoring",
    liveUrl: "https://urlshortnerec2.duckdns.org/",
    secondaryLiveUrls: [
      {
        label: "FastAPI Docs",
        url: "https://urlshortnerec2.duckdns.org/docs",
      },
      {
        label: "Health Endpoint",
        url: "https://urlshortnerec2.duckdns.org/health",
      },
    ],
    screenshot: null,
    overview:
      "InfraWatch pairs a lightweight, production-minded FastAPI URL shortener (REST API + built-in web UI) with a full AWS deployment and monitoring lifecycle. Infrastructure is provisioned via Terraform inside a custom VPC (10.0.0.0/16), configured via Ansible roles, deployed through a 6-stage Jenkins CI/CD pipeline, and monitored using Prometheus, Node Exporter, and 3 provisioned Grafana dashboards.",
    problemStatement:
      "Toy URL shorteners break under concurrency (lost click increments), risk short-code collisions, and ship without observability or repeatable infrastructure. Naively labeling Prometheus metrics with raw URLs or short codes also causes high-cardinality time-series explosions.",
    goals: [
      "Guarantee race-condition-free click tracking and collision-safe short-code generation in PostgreSQL.",
      "Expose clean low-cardinality Prometheus metrics without leaking raw short codes or target URLs.",
      "Keep monitoring consoles (Grafana) off the public internet using localhost-only binding.",
      "Automate infrastructure provisioning (Terraform), server setup (Ansible), and container delivery (Jenkins).",
      "Verify health, DB failure handling, redirects, UI, and metric hygiene via automated pytest suites.",
    ],
    architecture: {
      summary:
        "FastAPI + Uvicorn serves the web UI, REST API, /health DB probe, and /metrics exposition endpoint over SQLAlchemy 2.x and PostgreSQL. Prometheus scrapes both the app and Node Exporter, evaluating 6 alert rules visualized in 3 private Grafana dashboards.",
      nodes: [
        {
          layer: "API & UI",
          name: "FastAPI + Uvicorn",
          detail: "HTTP middleware, Pydantic v2 validation, /health & /metrics",
        },
        {
          layer: "Persistence",
          name: "SQLAlchemy 2.x + PostgreSQL",
          detail: "Atomic UPDATE ... RETURNING clicks, unique short_code constraint",
        },
        {
          layer: "Observability",
          name: "Prometheus + Grafana + Node Exp.",
          detail: "3 dashboards, 6 alert rules, low-cardinality route templates",
        },
        {
          layer: "IaC & CI/CD",
          name: "Terraform + Ansible + Jenkins",
          detail: "Custom VPC (10.0.0.0/16), 3 Ansible roles, 6-stage pipeline",
        },
      ],
      flows: [
        "Shorten Flow: POST /api/v1/urls validates HTTP/HTTPS URL -> generates cryptographic alphanumeric code (secrets.choice) -> retries on IntegrityError -> increments URLS_SHORTENED_TOTAL.",
        "Redirect Flow: GET /{short_code} executes single atomic UPDATE shortened_urls SET click_count = click_count + 1 ... RETURNING original_url -> returns HTTP 307 redirect.",
        "Monitoring & Alerts: Prometheus scrapes /metrics using route-template labels (/{short_code}) and Node Exporter host telemetry -> triggers 6 alert rules (ApplicationDown, HighCPUUsage, HighHTTP5xxRate, etc.).",
      ],
    },
    keyFeatures: [
      "URL shortening web UI and REST API (POST /api/v1/urls, paginated GET /api/v1/urls, HTTP 307 GET /{short_code}).",
      "Atomic click counter updates via single SQL UPDATE ... RETURNING preventing concurrent lost updates.",
      "Collision-safe short codes generated with secrets.choice inside an IntegrityError retry loop.",
      "Route-ordering hygiene registering /health, /metrics, /favicon.ico (204), and /api/v1/urls ahead of /{short_code}.",
      "Low-cardinality Prometheus metrics tracking request counts, latency histograms, URL creations, and redirect statuses.",
      "3 provisioned Grafana dashboards (infrastructure.json, application.json, prometheus.json) bound strictly to localhost for SSH-tunneled operator access.",
      "6 Prometheus alert rules: ApplicationDown, NodeExporterDown, HighCPUUsage, HighMemoryUsage, HighDiskUsage, HighHTTP5xxRate.",
      "Terraform VPC/EC2/IAM stack, 3 Ansible roles (common, deployment, docker), and 6-stage Jenkins CI/CD pipeline with health checks.",
    ],
    implementation: [
      "Concurrency & Error Hygiene (app/services/url_service.py): Eliminated read-modify-write click races by combining click increment and URL lookup into a single PostgreSQL UPDATE ... RETURNING statement. Startup validates config fail-fast via pydantic-settings.",
      "Prometheus Cardinality Protection (app/core/metrics.py): HTTP middleware maps matched requests to FastAPI route templates (/{short_code}) rather than raw request paths so user-generated codes never blow up metric cardinality.",
      "Automated Provisioning & Delivery: Terraform creates VPC 10.0.0.0/16, security group, IAM profile, and EC2 t3.small host; Ansible installs Docker and deploys services via 3 roles; Jenkins executes Checkout -> Test -> Docker Build -> Docker Push -> Deploy -> Health Check.",
    ],
    databaseDesign: {
      engine: "PostgreSQL (SQLAlchemy 2.x ORM + psycopg 3)",
      notes:
        "Minimal single-table relational schema tuned for fast indexed short-code lookups, atomic updates, and paginated analytics listing.",
      tables: [
        {
          name: "shortened_urls",
          columns: "id PK, short_code (unique, indexed), original_url, click_count, created_at, updated_at",
          constraints: "Unique constraint on short_code backs collision retry loop; atomic click_count increment",
        },
      ],
    },
    challenges: [
      "Concurrent Click Tracking: Separate SELECT + UPDATE statements lose clicks under parallel redirects. Replaced with atomic UPDATE ... RETURNING.",
      "Metric Cardinality Risk: Raw path labels in HTTP middleware create unbounded Prometheus series. Normalized to route templates.",
      "Hardening Monitoring Access: Kept Grafana bound exclusively to loopback (127.0.0.1) so dashboards remain accessible only to authorized operators via private tunneling rather than exposing port 3000 publicly.",
    ],
    testingQa: [
      "15 pytest tests across test_health.py, test_metrics.py, test_ui.py, and test_urls.py using httpx and isolated PostgreSQL fixtures.",
      "Verifies fail-fast config validation, /health 200/503 DB probes, Prometheus label hygiene, collision handling, atomic click increments, and pagination.",
      "Live deployment verified at https://urlshortnerec2.duckdns.org/, /docs, and /health (all returning HTTP 200).",
    ],
    terminalDemo: {
      title: "6-Stage Jenkins Pipeline & Observability Checks",
      command: "curl -s https://urlshortnerec2.duckdns.org/health",
      output: [
        "HTTP/2 200 OK  |  https://urlshortnerec2.duckdns.org/       (Web UI)",
        "HTTP/2 200 OK  |  https://urlshortnerec2.duckdns.org/docs   (FastAPI Docs)",
        "HTTP/2 200 OK  |  https://urlshortnerec2.duckdns.org/health",
        '{"status":"healthy","database":"connected"}',
        "",
        "Prometheus Alerts (6): ApplicationDown | NodeExporterDown | HighCPUUsage",
        "                       HighMemoryUsage | HighDiskUsage | HighHTTP5xxRate",
        "Grafana Dashboards (3): infrastructure | application | prometheus (private)",
      ],
    },
  },
  {
    slug: "portpilot",
    number: "05",
    category: "Systems & CLI",
    indexBadge: "CLI & Daemon",
    domainLabel: "Linux Systems",
    indexTag: "Daemon",
    indexTitle: "05 / PortPilot",
    indexSummary:
      "Linux kernel socket inspector & /proc process daemon for safe port conflict resolution.",
    metaRight: "POSIX Compliant",
    title: "PortPilot — Linux Port and Process Management CLI",
    shortTitle: "PortPilot CLI",
    tagline:
      "Linux developer utility for kernel socket inspection, /proc metadata resolution, fail-safe process termination, and Docker Compose preflight checks.",
    summary:
      "4,347-line Python 3.12+ Linux systems CLI engineered to detect port collisions via psutil and /proc/net/*, inspect cgroup/systemd ownership, and safely terminate processes with UID and PID-reuse guards.",
    techStack: [
      "Python",
      "Linux",
      "psutil",
      "pytest",
      "/proc filesystem",
      "PyYAML",
      "POSIX Signals",
      "Ruff",
    ],
    highlights: [
      "102 pytest tests passing in 0.42s (86.95% coverage)",
      "Direct /proc/net/tcp, /proc/net/udp & cgroup parsing",
      "UID ownership checks + SIGTERM -> SIGKILL escalation",
      "Docker Compose preflight port conflict detector",
    ],
    githubUrl: "https://github.com/siddharthghode/PortPilot",
    liveUrl: null,
    screenshot: portpilotImg,
    screenshotAlt: "PortPilot Linux CLI inspection and port check output",
    overview:
      "PortPilot consolidates fragmented Linux socket and process troubleshooting (ss, lsof, ps, kill) into a single fail-safe CLI workflow: Detect -> Inspect -> Resolve -> Verify -> Launch. Built in modular Python across 14 modules with zero invasive connect-bind probing.",
    problemStatement:
      "Local development and container workflows frequently fail with 'Address already in use' or Docker port allocation errors. Diagnosing which process, systemd unit, or container holds a socket—and terminating it without accidentally killing a critical daemon or orphaned child tree—requires careful OS-level checks.",
    goals: [
      "Inspect TCP LISTEN and UDP sockets non-invasively across IPv4/IPv6 wildcard and loopback bindings.",
      "Degrade gracefully when non-root permissions block psutil.net_connections() by parsing Linux /proc tables and ss output.",
      "Enforce strict termination safety: protect PID 1/systemd/sshd/dockerd, validate UID ownership, and guard against PID reuse.",
      "Detect host port conflicts in docker-compose.yml before containers start.",
      "Support both human-readable ANSI tables and --json automation output.",
    ],
    architecture: {
      summary:
        "Decoupled CLI pipeline routing subcommands (check, services, inspect, stop, preflight, compose) through single-pass socket scanning, /proc inspection, and guarded POSIX signal escalation.",
      nodes: [
        {
          layer: "Interface",
          name: "CLI Router (portpilot.cli)",
          detail: "argparse subcommands, --json, --no-color, TOML/JSON config",
        },
        {
          layer: "Inspection",
          name: "Scanner & Process Inspector",
          detail: "psutil.net_connections(), ss fallback, /proc/<pid>/cgroup",
        },
        {
          layer: "Safety Engine",
          name: "Process Manager",
          detail: "Protected PID/daemon list, UID check, create_time validation",
        },
        {
          layer: "Container Guard",
          name: "Compose Preflight & Runner",
          detail: "yaml.safe_load(), range/IP expansion, docker compose wrapper",
        },
      ],
      flows: [
        "Socket Scan: Single-pass O(N) hash map over psutil.net_connections() -> on AccessDenied, falls back to Linux ss -tlnp/-ulnp & /proc/net/tcp|udp parsing.",
        "Process Context: Reads executable, PPID, user, create_time, and /proc/<pid>/cgroup to detect systemd units (e.g. postgresql.service) or Docker containers.",
        "Termination: Rejects PID 0/1/self/protected daemons -> verifies UID & create_time -> traverses recursive children -> sends SIGTERM + polls grace window -> escalates to SIGKILL only on explicit confirmation.",
      ],
    },
    keyFeatures: [
      "Non-invasive port ownership detection across TCP and UDP sockets, distinguishing 0.0.0.0, ::, 127.0.0.1, and ::1.",
      "Linux /proc filesystem parsing (/proc/net/tcp, /proc/net/udp, and /proc/<pid>/cgroup) for restricted environments and systemd/Docker detection.",
      "Fail-safe process termination rejecting PID 0, PID 1, current process, and protected system daemons (systemd, sshd, dockerd).",
      "UID ownership validation against os.getuid() and PID-reuse mitigation via create_time comparison before signal dispatch.",
      "Two-stage POSIX signal workflow sending SIGTERM, polling for port release, and escalating to SIGKILL only when unresponsive.",
      "Recursive child process traversal via psutil.Process(pid).children(recursive=True) to avoid orphaned workers.",
      "Docker Compose port conflict detection supporting short syntax, long object syntax, port ranges, and environment variable default substitution.",
      "102 pytest unit and integration tests passing in 0.42s with 86.95% branch and statement coverage.",
    ],
    implementation: [
      "Two-Tier Socket Scanner (portpilot/scanner.py): Indexes listening sockets in a single O(N) pass using psutil.net_connections(). When run unprivileged and AccessDenied is raised, falls back to parsing raw /proc/net/tcp and /proc/net/udp hex socket tables and Linux ss output.",
      "Kernel cgroup & Process Inspection (portpilot/inspector.py): Parses /proc/<pid>/cgroup to identify whether a socket belongs to a systemd slice unit or a Docker container bridge, alongside command line, parent PID, and start timestamp.",
      "Guarded Signal Escalation (portpilot/process_manager.py): Executes all subprocess calls with shell=False and never invokes sudo automatically. Verifies process create_time right before dispatching SIGTERM to prevent killing a recycled PID, then verifies port release before offering SIGKILL.",
      "Compose Preflight Validator (portpilot/docker_check.py): Parses YAML safely with yaml.safe_load, expands range mappings (e.g. 8000-8005:8000-8005), ignores ephemeral host port 0 mappings, and checks host bindings against live listening sockets.",
    ],
    databaseDesign: {
      engine: "Stateless OS / Kernel State (No SQL/NoSQL database)",
      notes:
        "Reads live kernel state directly from Linux procfs and Netlink socket tables, backed by an extensible JSON/TOML service convention registry.",
      tables: [
        {
          name: "/proc/net/tcp & /proc/net/udp",
          columns: "local_address (hex IP:port), st (socket state), uid, inode",
          constraints: "Matched against /proc/<pid>/fd/* symlinks for owned PIDs",
        },
        {
          name: "/proc/<pid>/cgroup",
          columns: "hierarchy-ID, controller-list, cgroup-path",
          constraints: "Identifies system.slice/*.service units and container IDs",
        },
        {
          name: "portpilot/data/services.json",
          columns: "port, protocol, service_names, category",
          constraints: "Extensible developer port registry (Postgres 5432, Redis 6379, etc.)",
        },
      ],
    },
    challenges: [
      "Unprivileged Kernel Access: Standard users receive AccessDenied on sockets owned by root or service users. Handled gracefully via /proc fallback and clear restricted-ownership labeling instead of crashing.",
      "PID Reuse Race Conditions: Between inspecting a port and sending a signal, an OS can recycle a PID. Mitigated by recording psutil create_time at inspection and re-verifying immediately prior to SIGTERM.",
      "Compose Port Syntax Complexity: Docker Compose mixes short strings (IP:HOST:CONTAINER/udp), port ranges, env defaults, and long-form dicts. Built a dedicated normalizer with explicit warnings for unresolved env vars.",
    ],
    testingQa: [
      "102 pytest tests executing in 0.42 seconds with 86.95% statement and branch coverage (exceeding the 85% threshold in pyproject.toml).",
      "Tested across mocked /proc tables, POSIX signal escalation sequences, PID-reuse guards, and Docker Compose YAML edge cases.",
      "Formatted and linted with Ruff under strict PEP 8 and typed model conventions.",
    ],
    terminalDemo: {
      title: "PortPilot CLI Session (check & inspect)",
      command: "portpilot check --ports 5432,6379,8000 && portpilot inspect 5432",
      output: [
        "STATUS   PORT    PROTO  SERVICE          PID      PROCESS            ADDRESS",
        "-----------------------------------------------------------------------------------",
        "[PASS]   5432    TCP    PostgreSQL       -        -                  -",
        "[FAIL]   6379    TCP    Redis            1420     redis-server       127.0.0.1:6379",
        "[PASS]   8000    TCP    Django, FastAPI  -        -                  -",
        "-----------------------------------------------------------------------------------",
        "Found 1 occupied port out of 3 checked.",
        "",
        "PORT INSPECTION: 5432/TCP",
        "  Status:        OCCUPIED | 127.0.0.1:5432 | PID 1420 (postgres)",
        "  Systemd Unit:  YES (postgresql.service) | Docker Managed: No",
      ],
    },
  },
  {
    slug: "portfoliohub",
    number: "06",
    category: "Backend & Full-Stack",
    indexBadge: "Service API",
    domainLabel: "Auth & Sessions",
    indexTag: "Service",
    indexTitle: "06 / PortfolioHub API",
    indexSummary:
      "13 DRF endpoints with SHA-256 stateful JWT sessions, device tracking, and audit logs.",
    metaRight: "REST & JWT",
    title: "PortfolioHub — Full-Stack Portfolio Management Platform",
    shortTitle: "PortfolioHub",
    tagline:
      "Full-stack portfolio management platform with 13 DRF endpoints, stateful SHA-256 JWT sessions, per-device tracking, and security event auditing.",
    summary:
      "Django REST Framework and React 19 platform featuring 13 REST endpoints for portfolio/project CRUD, media uploads, pagination, search, and ordering, paired with stateful JWT session revocation and 8-event audit logging.",
    techStack: [
      "Python",
      "Django REST Framework",
      "React 19",
      "SQLite",
      "JWT",
      "Axios",
      "Tailwind CSS",
    ],
    highlights: [
      "13 DRF endpoints (CRUD, uploads, search, pagination)",
      "SHA-256 hashed session keys & instant token revocation",
      "Per-device session tracking & 8-event security audit log",
      "React 19 protected routes & Axios token-refresh interceptors",
    ],
    githubUrl: "https://github.com/siddharthghode/portfolio_management",
    liveUrl: null,
    screenshot: portfoliohubImg,
    screenshotAlt:
      "PortfolioHub active device sessions, security audit log, and DRF architecture banner",
    overview:
      "PortfolioHub (portfolio_management) is a full-stack portfolio management platform built with Django 5.1 / DRF and React 19. Beyond portfolio and project CRUD with media uploads, it implements a stateful session management layer on top of stateless JWTs so users can inspect active devices, detect new logins, audit security events, and revoke sessions immediately.",
    problemStatement:
      "Standard stateless JWT access tokens cannot be revoked prior to expiry if a device is lost or compromised. A user-facing platform managing personal profiles, resumes, and project media needs instant session revocation and device visibility without abandoning JWT ergonomics on the frontend.",
    goals: [
      "Expose clean DRF endpoints for single-user portfolio management and multi-project CRUD with FileField/ImageField uploads.",
      "Support pagination, search, filtering, and ordering across project listings.",
      "Couple JWTs with server-side session records using SHA-256 hashed session keys so tokens can be revoked instantaneously.",
      "Track per-device metadata (device type, browser, OS, IP) and record security audit events across authentication flows.",
      "Automate frontend JWT refresh and protected/guest route guards in React 19.",
    ],
    architecture: {
      summary:
        "React 19 SPA (React Router v7, Axios refresh interceptors, Tailwind CSS 4) communicating with a Django REST Framework API secured by custom SessionJWTAuthentication and IsOwner permissions over SQLite.",
      nodes: [
        {
          layer: "Client SPA",
          name: "React 19 + Vite + Tailwind 4",
          detail: "ProtectedRoute/GuestRoute layout tree, Axios 401 refresh queue",
        },
        {
          layer: "Auth Layer",
          name: "SessionJWTAuthentication",
          detail: "Validates JWT sid claim against active UserSession in DB",
        },
        {
          layer: "API Layer",
          name: "Django 5.1 / DRF (13 Endpoints)",
          detail: "Portfolio, Project, UserSession, SecurityEvent ViewSets + Auth",
        },
        {
          layer: "Persistence",
          name: "SQLite (UUID + Indexed Sessions)",
          detail: "SHA-256 session_key_hash, UserSession, SecurityEvent audit table",
        },
      ],
      flows: [
        "Login & Session Creation: Generates 32-byte random session key -> stores SHA-256 hash in UserSession -> embeds hash in JWT sid claim -> logs NEW_DEVICE_OBSERVED / LOGIN_SUCCESS.",
        "Per-Request Verification: SessionJWTAuthentication extracts sid -> verifies UserSession.is_active (unrevoked and unexpired) -> throttles last_seen_at writes (60s window).",
        "Instant Revocation: POST /api/sessions/<uuid>/revoke/ or /revoke-others/ sets revoked_at inside transaction.atomic() -> subsequent requests or token refreshes fail immediately with HTTP 401.",
      ],
    },
    keyFeatures: [
      "13 DRF endpoints covering registration, login, token refresh, logout, profile, portfolio CRUD, project CRUD, active sessions, and security event logs.",
      "Portfolio and Project ViewSets supporting media uploads (FileField for resumes, ImageField for profile and project screenshots), page-number pagination, search, filtering, and ordering.",
      "Object-level ownership enforcement via custom IsOwner permission preventing cross-user access.",
      "Stateful JWT session management storing SHA-256 hashed session keys (session_key_hash) so raw session identifiers are never persisted.",
      "Per-device session tracking parsing User-Agent into device type, browser, OS, and client IP, with single-session and 'revoke all other sessions' controls.",
      "Security audit logging recording 8 event types (LOGIN_SUCCESS, LOGIN_FAILED, LOGOUT, SESSION_REVOKED, SESSION_REVOKE_OTHERS, NEW_DEVICE_OBSERVED, TOKEN_REFRESH, REFRESH_REJECTED).",
      "React 19 frontend with React Router layout routes (ProtectedRoute / GuestRoute), active sessions console, and Axios interceptors with queued single-flight token refresh.",
      "Linux dual-process bash supervisor script (./start) managing concurrent Django and Vite processes with POSIX signal trapping.",
    ],
    implementation: [
      "Stateful JWT Validation (accounts/authentication.py & tokens.py): Custom SessionAccessToken and SessionRefreshToken embed the hashed session key as a sid claim. On every request, SessionJWTAuthentication validates the JWT signature and checks UserSession.is_active in the database, throttling last_seen_at updates to once per 60 seconds.",
      "Cryptographic Session Keys & UA Parsing (accounts/session_utils.py): Uses secrets.token_hex(32) for session keys, stores only hashlib.sha256(...).hexdigest() in UserSession.session_key_hash, and parses device fingerprints while detecting Brave via X-Client-Browser.",
      "Atomic Multi-Device Revocation (accounts/views.py): UserSessionViewSet.revoke_others wraps bulk revocation in transaction.atomic() and logs SESSION_REVOKE_OTHERS, while TokenRefreshView rejects refreshes for revoked sessions and logs REFRESH_REJECTED.",
      "Frontend Refresh Queue (frontend/src/api/axiosInstance.js): Proactive expiry check (30s window) and reactive 401 response interceptor share a single in-flight refreshPromise to prevent concurrent refresh storms.",
    ],
    databaseDesign: {
      engine: "SQLite (Indexed UUIDs & Relational FKs)",
      notes:
        "Models separate user portfolio content from security-critical session state and immutable audit events.",
      tables: [
        {
          name: "accounts_portfolio / accounts_project",
          columns:
            "user OneToOne, full_name, headline, bio, skills, resume FileField, profile_image / image ImageField, tech_stack",
          constraints: "OneToOne user->portfolio; cascade delete; IsOwner permission checks",
        },
        {
          name: "accounts_usersession",
          columns:
            "id UUID PK, user FK, session_key_hash (unique, indexed), device_type, browser, operating_system, ip_address, expires_at, revoked_at",
          constraints:
            "Composite index on (user, revoked_at, expires_at); raw session key never persisted",
        },
        {
          name: "accounts_securityevent",
          columns:
            "id UUID PK, user FK (nullable), event_type (8 choices), session FK, ip_address, user_agent, detail, created_at",
          constraints: "Indexed on event_type and created_at; ordered newest-first",
        },
      ],
    },
    challenges: [
      "Revoking Stateless JWTs Immediately: Pure JWTs remain valid until expiry. Solved by binding each token's sid claim to a database-backed UserSession row checked on every API request and refresh call.",
      "Preventing DB Write Amplification: Updating last_seen_at on every authenticated request hurts write throughput. Mitigated via a configurable 60-second activity throttle in SessionJWTAuthentication.",
      "Concurrent Token Refresh Races: Multiple simultaneous expired-token requests from a React SPA can trigger redundant refresh calls. Handled in axiosInstance.js via a shared refreshPromise singleton.",
    ],
    testingQa: [
      "55 automated unit and integration tests authored in backend/accounts/tests.py covering authentication, session tracking, device parsing, revocation, and IsOwner permissions.",
      "Note: Local execution in the repository venv requires installing Pillow to satisfy Django's ImageField system check.",
    ],
    terminalDemo: {
      title: "Session Security & DRF API Surface",
      command: "# Verified endpoints & security audit event types in backend/accounts/",
      output: [
        "AUTH & SESSIONS (SessionJWTAuthentication + SHA-256 sid)",
        "  POST /api/register/                 POST /api/login/",
        "  POST /api/token/refresh/            POST /api/logout/",
        "  GET  /api/sessions/                 POST /api/sessions/<uuid>/revoke/",
        "  POST /api/sessions/revoke-others/   GET  /api/security-events/",
        "",
        "PORTFOLIO & PROJECTS (IsOwner RBAC + Search/Filter/Pagination)",
        "  CRUD /api/portfolio/                CRUD /api/projects/",
        "",
        "AUDIT EVENTS (8): LOGIN_SUCCESS | LOGIN_FAILED | LOGOUT | SESSION_REVOKED",
        "                  SESSION_REVOKE_OTHERS | NEW_DEVICE_OBSERVED | TOKEN_REFRESH | REFRESH_REJECTED",
      ],
    },
  },
  {
    slug: "kubepulse",
    number: "07",
    category: "Infrastructure",
    indexBadge: "Infrastructure",
    domainLabel: "Orchestration & Hardening",
    indexTag: "K8s Suite",
    indexTitle: "07 / KubePulse",
    indexSummary:
      "48 Kubernetes manifests, Helm charts, Kustomize overlays, and zero-trust pod security.",
    metaRight: "48 K8s Manifests",
    title: "Kubepulse — Kubernetes Infrastructure & Hardened Deployment Suite",
    shortTitle: "Kubepulse (K8s)",
    tagline:
      "Production-style Kubernetes orchestration suite with 48 manifests, Helm charts, Kustomize overlays, HPA, and zero-trust pod security.",
    summary:
      "Infrastructure engineering suite (kublet) featuring 48 Kubernetes YAML manifests across 14 architectural layers, a 9-template Helm chart, Kustomize dev/prod overlays, Nginx multi-stage Docker packaging, and 438 lines of Bash automation.",
    techStack: [
      "Kubernetes",
      "Helm",
      "Kustomize",
      "Docker",
      "Nginx",
      "Bash",
      "React",
    ],
    highlights: [
      "48 Kubernetes YAML manifests across 14 layers",
      "9-template Helm chart + Kustomize dev/prod overlays",
      "Non-root, read-only FS & zero-trust NetworkPolicies",
      "HPA, PodDisruptionBudget & rolling zero-downtime updates",
    ],
    githubUrl: "https://github.com/siddharthghode/kublet",
    liveUrl: null,
    screenshot: kubepulseImg,
    screenshotAlt:
      "Kubepulse Kubernetes deployment suite, security hardening, and telemetry dashboard banner",
    overview:
      "Kubepulse pairs a stateless React 18 cluster telemetry dashboard served by a hardened Nginx container with a comprehensive Kubernetes infrastructure suite: 48 raw manifests across 14 architectural categories, a modular Helm chart, Kustomize multi-environment overlays, and Bash cluster lifecycle scripts.",
    problemStatement:
      "Moving an application from a local container to production-grade Kubernetes requires more than a single Deployment YAML. It demands zero-downtime rolling updates, autoscaling, multi-environment configuration isolation, least-privilege RBAC, network segmentation, and locked-down container security contexts.",
    goals: [
      "Provide a clean, reproducible Kubernetes infrastructure blueprint across workloads, networking, storage, and security.",
      "Support both imperative/raw manifests, declarative Kustomize dev/prod overlays, and parameterized Helm charts.",
      "Harden container runtime security with non-root execution, dropped Linux capabilities, and read-only root filesystems.",
      "Enforce zero-trust default-deny NetworkPolicies and least-privilege RBAC.",
      "Automate cluster setup, deployment, load simulation, and teardown with Bash scripts.",
    ],
    architecture: {
      summary:
        "Ingress/LoadBalancer traffic routes through hardened Nginx pods (non-root UID 10001, read-only FS) governed by HPA, PodDisruptionBudgets, RBAC, and zero-trust NetworkPolicies.",
      nodes: [
        {
          layer: "Edge & Routing",
          name: "Ingress TLS + LoadBalancer + Nginx",
          detail: "SPA routing fallback, /health probe, immutable asset cache",
        },
        {
          layer: "Orchestration",
          name: "48 K8s Manifests & CronJobs",
          detail: "RollingUpdate (maxUnavailable: 0, maxSurge: 1), HPA, PDB",
        },
        {
          layer: "Packaging",
          name: "Helm (9 Templates) & Kustomize",
          detail: "Dev & Prod overlays with replica and resource patches",
        },
        {
          layer: "Security",
          name: "RBAC, NetworkPolicy & SecurityContext",
          detail: "Default-deny NetworkPolicy, runAsNonRoot, readOnlyRootFilesystem",
        },
      ],
      flows: [
        "Zero-Downtime Rollout: Deployment uses maxUnavailable: 0 and maxSurge: 1 gated by readiness probes on /health, while PodDisruptionBudget enforces minAvailable: 1.",
        "Container Hardening: Multi-stage Dockerfile builds React static files with Node 20 Alpine, serves via Nginx Alpine under unprivileged user 10001 with readOnlyRootFilesystem: true and capabilities drop ALL.",
        "Environment Promotion: Kustomize overlays (overlays/dev, overlays/prod) and Helm values.yaml parameterize replicas, resource limits, and ConfigMap environment metadata.",
      ],
    },
    keyFeatures: [
      "48 Kubernetes manifests (1,710 lines of YAML) organized across 14 architectural categories.",
      "9-template Helm chart (helm/kubepulse/) covering Deployment, Service, ConfigMap, Secret, Ingress, ServiceAccount, and HorizontalPodAutoscaler.",
      "Kustomize base and dev/prod overlays (manifests/13-kustomize/overlays/dev and prod) for replica and resource patching.",
      "Horizontal Pod Autoscaling (HPA) and PodDisruptionBudget (minAvailable: 1) for availability during node drains.",
      "TLS Ingress, LoadBalancer services, and Nginx reverse proxy with /health liveness/readiness probes.",
      "Hardened SecurityContext enforcing runAsNonRoot: true, runAsUser: 10001, readOnlyRootFilesystem: true, and dropping all Linux capabilities.",
      "Zero-trust NetworkPolicy implementing default-deny ingress/egress with explicit pod and CIDR selectors plus full RBAC.",
      "438 lines of Bash automation scripts (setup.sh, k8s-deploy.sh, k8s-teardown.sh, traffic-generator.sh).",
    ],
    implementation: [
      "Container & Nginx Hardening: The multi-stage Dockerfile compiles the React 18 Vite bundle in Node 20 Alpine and copies only static assets to Nginx Alpine. The Kubernetes SecurityContext drops all Linux capabilities, enforces non-root execution (UID 10001), and mounts the root filesystem read-only.",
      "Helm & Kustomize Abstraction: Parameterized recurring manifests into a 9-template Helm chart while keeping Kustomize overlays for environment-specific patches (replica counts, CPU/memory limits) without duplicating base definitions.",
      "Traffic & Lifecycle Automation: Bash scripts orchestrate cluster bootstrap (setup.sh), ordered manifest application (k8s-deploy.sh), HPA stress testing (traffic-generator.sh), and clean teardown.",
    ],
    databaseDesign: {
      engine: "Stateless Cluster Workload & K8s Resource Topology",
      notes:
        "Intentionally stateless (zero-backend) so infrastructure mechanics—probes, scaling, RBAC, ConfigMaps, and network policies—can be verified deterministically.",
      tables: [
        {
          name: "ConfigMap & Secret Injection",
          columns: "VITE_APP_NAME, VITE_APP_VERSION, VITE_ENVIRONMENT, VITE_REGION",
          constraints: "Injected cleanly across dev and prod Kustomize overlays",
        },
        {
          name: "RBAC & NetworkPolicy Objects",
          columns: "ServiceAccount, Role, RoleBinding, ClusterRole, NetworkPolicy",
          constraints: "Default-deny network baseline + least-privilege API permissions",
        },
      ],
    },
    challenges: [
      "Zero-Downtime Rolling Updates: Default rolling settings can terminate pods prematurely. Configured maxUnavailable: 0, maxSurge: 1, readiness probes on /health, and PodDisruptionBudget minAvailable: 1.",
      "Read-Only Root Filesystem with Nginx: Running Nginx with readOnlyRootFilesystem: true and non-root UID requires isolating writable cache/PID paths via ephemeral emptyDir volume mounts.",
      "Environment Drift: Prevented copy-paste drift between dev and prod manifests using Kustomize strategic merge patches and Helm values.",
    ],
    testingQa: [
      "Verified via multi-stage Docker build, Nginx /health endpoint probes, and Kubernetes manifest structure across 48 YAML definitions and Helm chart templates.",
      "No automated unit test suite is configured in the kublet repository (explicitly noted rather than fabricated).",
    ],
    terminalDemo: {
      title: "Kubernetes SecurityContext & Deployment Configuration",
      command: "kubectl apply -k manifests/13-kustomize/overlays/prod",
      output: [
        "securityContext:",
        "  runAsNonRoot: true",
        "  runAsUser: 10001",
        "  readOnlyRootFilesystem: true",
        "  allowPrivilegeEscalation: false",
        "  capabilities:",
        "    drop: [\"ALL\"]",
        "",
        "strategy:",
        "  type: RollingUpdate",
        "  rollingUpdate: { maxUnavailable: 0, maxSurge: 1 }",
      ],
    },
  },
];

export const ENGINEERING_PILLARS = [
  {
    id: "cicd-automation",
    index: "01",
    icon: "rocket_launch",
    hex: "#E11D48",
    softBg: "bg-rose-50",
    softBorder: "border-rose-200",
    softText: "text-rose-700",
    bar: "from-rose-500 to-orange-400",
    title: "CI/CD & Release Automation",
    summary:
      "Declarative Jenkins pipelines (up to 12 stages with JCasC & DinD TLS) and GitHub Actions with Bandit scans, coverage gates, manual approvals, and automated rollback.",
    details: [
      "Automate lint, SAST, migration checks, test gates, Docker image builds, registry pushes, and post-deploy health probes across CloudNotify, InfraWatch, DevOpsFlow, and Library Platform.",
      "Isolate production releases behind manual approval gates and rollback scripts backed by strict SSH host verification.",
    ],
  },
  {
    id: "cloud-iac",
    index: "02",
    icon: "cloud",
    hex: "#0284C7",
    softBg: "bg-sky-50",
    softBorder: "border-sky-200",
    softText: "text-sky-700",
    bar: "from-sky-500 to-cyan-400",
    title: "Cloud & Infrastructure as Code",
    summary:
      "Modular Terraform stacks on AWS (ap-south-1) provisioning custom VPCs, least-privilege IAM roles, encrypted RDS PostgreSQL, private S3, SESv2, and Ansible-hardened EC2.",
    details: [
      "Eliminate static AWS keys inside containers using EC2 IAM instance profiles and IMDSv2 (hop limit 2 for Dockerized workers).",
      "Standardize host configuration with reusable Ansible roles for Docker, Nginx/Caddy TLS edge proxies, and security hardening.",
    ],
  },
  {
    id: "observability-sre",
    index: "03",
    icon: "monitoring",
    hex: "#059669",
    softBg: "bg-emerald-50",
    softBorder: "border-emerald-200",
    softText: "text-emerald-700",
    bar: "from-emerald-500 to-teal-400",
    title: "Observability & Reliability",
    summary:
      "Low-cardinality Prometheus instrumentation, Node Exporter host telemetry, 6 alert rules, and 3 provisioned Grafana dashboards bound strictly to private operator access.",
    details: [
      "Normalize HTTP metric labels to FastAPI route templates (/{short_code}) to avoid time-series cardinality explosions.",
      "Verify DB readiness (/health), WebSocket upgrade handshakes, and container liveness continuously during deploys.",
    ],
  },
  {
    id: "backend-architecture",
    index: "04",
    icon: "api",
    hex: "#6D28D9",
    softBg: "bg-violet-50",
    softBorder: "border-violet-200",
    softText: "text-violet-700",
    bar: "from-violet-600 to-indigo-500",
    title: "Backend Architecture & Auth",
    summary:
      "Modular Django/DRF, Channels ASGI, and FastAPI services implementing Argon2, Google OIDC, rotating httpOnly JWTs, SHA-256 API keys, and stateful session revocation.",
    details: [
      "Separate HTTP routing from domain services (recommenders, OTP, SES delivery, S3 storage, URL service) for deterministic testing.",
      "Enforce strict tenant and department RBAC returning 404/403 on cross-tenant access to prevent ID enumeration.",
    ],
  },
  {
    id: "database-engineering",
    index: "05",
    icon: "database",
    hex: "#4F46E5",
    softBg: "bg-indigo-50",
    softBorder: "border-indigo-200",
    softText: "text-indigo-700",
    bar: "from-indigo-500 to-blue-500",
    title: "Databases & Concurrency",
    summary:
      "PostgreSQL transactional safety with row-level locking, conditional UniqueConstraints, atomic UPDATE ... RETURNING, Transactional Outbox with Kafka, and Redis caching.",
    details: [
      "Eliminate double-booking, quota overruns, and lost click increments using transaction.atomic() and select_for_update().",
      "Pair PostgreSQL with multi-DB Redis 7 (broker, results, rate-limit cache, Channels Pub/Sub) for decoupled async flows.",
    ],
  },
  {
    id: "linux-containers",
    index: "06",
    icon: "terminal",
    hex: "#D97706",
    softBg: "bg-amber-50",
    softBorder: "border-amber-200",
    softText: "text-amber-700",
    bar: "from-amber-500 to-orange-500",
    title: "Linux Internals & Containers",
    summary:
      "Systems tooling in Python & C++17 parsing /proc, cgroups, and statvfs, paired with multi-stage non-root Docker images and 48 hardened Kubernetes manifests.",
    details: [
      "Apply read-only root filesystems, dropped Linux capabilities, non-root UIDs, zero-trust NetworkPolicies, HPA, and PDBs.",
      "Guard signal escalation with UID checks, protected daemon lists, and create_time PID-reuse validation.",
    ],
  },
];

export const ENGINEERING_DIAGRAMS = [
  {
    id: "cloudnotify-ses-ws",
    group: "Cloud & DevOps",
    color: "#0284C7",
    title: "Async SES Delivery & Live WebSocket Stream",
    source: "CloudNotify · Celery + Redis + Channels",
    steps: [
      {
        label: "API Ingest",
        detail: "POST /api/events/ with SHA-256 X-API-Key & idempotency check",
        tone: "default",
      },
      {
        label: "Redis / Celery",
        detail: "Persist Event in Postgres -> enqueue task on Redis db0",
        tone: "primary",
      },
      {
        label: "Amazon SESv2",
        detail: "Worker calls boto3 SES via IAM role (IMDSv2 hop=2) w/ retries",
        tone: "warning",
      },
      {
        label: "WS Broadcast",
        detail: "Push PENDING -> PROCESSING -> SENT/FAILED via Channels db3",
        tone: "success",
      },
    ],
  },
  {
    id: "infrawatch-obs",
    group: "Cloud & DevOps",
    color: "#059669",
    title: "Terraform -> Ansible -> Jenkins -> Observability",
    source: "InfraWatch · FastAPI + Prom + Grafana",
    steps: [
      {
        label: "Terraform IaC",
        detail: "Provision custom VPC (10.0.0.0/16), EC2 t3.small, SG & IAM",
        tone: "default",
      },
      {
        label: "Ansible & CI",
        detail: "3 Ansible roles + 6-stage Jenkins pipeline & pytest gate",
        tone: "primary",
      },
      {
        label: "FastAPI + PG",
        detail: "Atomic UPDATE ... RETURNING click counter + /metrics",
        tone: "warning",
      },
      {
        label: "Prom + Grafana",
        detail: "Low-cardinality scrape, 6 alerts & 3 private dashboards",
        tone: "success",
      },
    ],
  },
  {
    id: "k8s-hardening",
    group: "Cloud & DevOps",
    color: "#10B981",
    title: "Hardened K8s & Multi-Stage Delivery",
    source: "Kubepulse · Dockerfile & manifests/12-security-network",
    steps: [
      {
        label: "Multi-Stage Build",
        detail: "Node 20 Alpine build -> copy dist to Nginx Alpine (<30MB runtime)",
        tone: "default",
      },
      {
        label: "NetworkPolicy",
        detail: "Default-deny baseline allowing only explicit Ingress/pod selectors",
        tone: "primary",
      },
      {
        label: "SecurityContext",
        detail: "runAsNonRoot: true (UID 10001), readOnlyRootFilesystem, drop ALL caps",
        tone: "danger",
      },
      {
        label: "Zero-Downtime",
        detail: "Readiness probe /health + maxUnavailable: 0 + PodDisruptionBudget",
        tone: "success",
      },
    ],
  },
  {
    id: "atomic-borrow",
    group: "Backend & Data",
    color: "#6D28D9",
    title: "Atomic Borrow Concurrency Control",
    source: "Recommondation_system · backend/borrows/views.py",
    steps: [
      {
        label: "HTTP Request",
        detail: "POST /borrows/request/ (Concurrent requests for last copy)",
        tone: "default",
      },
      {
        label: "transaction.atomic()",
        detail: "Open PostgreSQL transaction boundary",
        tone: "primary",
      },
      {
        label: "select_for_update()",
        detail: "Acquire exclusive row lock on Book & Borrow; T2 blocks until T1 commits",
        tone: "warning",
      },
      {
        label: "Guard & Commit",
        detail: "Verify quantity > 0 & UniqueConstraint -> decrement stock -> HTTP 201 / 400",
        tone: "success",
      },
    ],
  },
  {
    id: "filevault-s3-quota",
    group: "Backend & Data",
    color: "#4F46E5",
    title: "Atomic Quota Lock & Private S3 Upload",
    source: "FileVault · files/ & infra/main.tf",
    steps: [
      {
        label: "OIDC Auth",
        detail: "Google ID token verified -> 15m in-memory JWT + httpOnly cookie",
        tone: "default",
      },
      {
        label: "Quota Lock",
        detail: "select_for_update() on UserProfile + Pillow & MIME checks",
        tone: "primary",
      },
      {
        label: "Private S3",
        detail: "AES-256 put_object via IAM role; rollback delete on DB error",
        tone: "danger",
      },
      {
        label: "Presigned URL",
        detail: "Serve media/PDFs via 120s SigV4 GET URL (zero S3 CORS)",
        tone: "success",
      },
    ],
  },
  {
    id: "devflow-outbox-kafka",
    group: "Backend & Data",
    color: "#7C3AED",
    title: "Transactional Outbox & Kafka DLQ Pipeline",
    source: "DevFlow · PostgreSQL + Kafka KRaft",
    steps: [
      {
        label: "ACID Commit",
        detail: "Write Job, Event, OutboxEvent & AuditLog in one transaction",
        tone: "default",
      },
      {
        label: "SKIP LOCKED",
        detail: "Outbox Relay polls safely without duplicate dispatch",
        tone: "primary",
      },
      {
        label: "Kafka Workers",
        detail: "At-least-once consumption with manual offset commits & idempotency",
        tone: "warning",
      },
      {
        label: "Retry / DLQ",
        detail: "Exponential backoff w/ jitter -> events.dead-letter on exhaustion",
        tone: "success",
      },
    ],
  },
  {
    id: "session-jwt-revocation",
    group: "Backend & Data",
    color: "#9333EA",
    title: "Stateful JWT Session & Instant Revocation",
    source: "PortfolioHub · authentication.py & session_utils.py",
    steps: [
      {
        label: "Key & Hash",
        detail: "Generate 32-byte key -> store SHA-256 hash in UserSession -> embed sid in JWT",
        tone: "default",
      },
      {
        label: "Auth Check",
        detail: "SessionJWTAuthentication verifies JWT signature + UserSession.is_active",
        tone: "primary",
      },
      {
        label: "Audit Trail",
        detail: "Record SecurityEvent (8 types) with client IP, browser, OS & device type",
        tone: "warning",
      },
      {
        label: "Instant Revoke",
        detail: "Revoke single or other sessions atomically -> immediate HTTP 401 on reuse",
        tone: "success",
      },
    ],
  },
  {
    id: "portpilot-signal",
    group: "Systems & Linux",
    color: "#D97706",
    title: "Port Inspection & Safe Signal Escalation",
    source: "PortPilot · scanner.py & process_manager.py",
    steps: [
      {
        label: "Socket Scan",
        detail: "psutil.net_connections() -> fallback to ss & /proc/net/tcp|udp",
        tone: "default",
      },
      {
        label: "cgroup Inspect",
        detail: "Read /proc/<pid>/cgroup for systemd unit or Docker container",
        tone: "primary",
      },
      {
        label: "Safety Checks",
        detail: "Block PID 0/1/daemons, verify UID === os.getuid() & create_time",
        tone: "danger",
      },
      {
        label: "Graceful Stop",
        detail: "SIGTERM to process tree -> poll port release -> optional SIGKILL",
        tone: "success",
      },
    ],
  },
];

export const SECURITY_PROFILE = {
  summary:
    "Focused on practical defense-in-depth across AWS, Linux, Docker, CI/CD, and Django/FastAPI apps — separating verified hands-on controls from researched DevSecOps tooling.",
  domains: [
    {
      id: "aws-cloud-sec",
      title: "AWS Cloud Security",
      status: "Hands-On + Researched",
      hex: "#FF9900",
      softBg: "bg-amber-50",
      softBorder: "border-amber-200",
      softText: "text-amber-800",
      bar: "from-amber-500 to-orange-500",
      points: [
        "IAM least-privilege roles & EC2 instance profiles (IMDSv2, zero static AWS keys)",
        "Security Groups restricting SSH to operator IP, private RDS SG (5432), VPC segmentation",
        "Private AES-256 S3 (all public access blocked) & encrypted RDS/EBS gp3 volumes",
      ],
    },
    {
      id: "linux-sec",
      title: "Linux Host & SSH Hardening",
      status: "Hands-On + Researched",
      hex: "#0F172A",
      softBg: "bg-slate-100",
      softBorder: "border-slate-300",
      softText: "text-slate-800",
      bar: "from-slate-700 to-slate-500",
      points: [
        "Key-based SSH authentication, chmod/chown/umask permissions, sudo least-privilege",
        "UFW firewall rules, systemd service isolation, journalctl & ss -tulnp port audits",
        "Fail-safe /proc process inspection with UID ownership & PID-reuse guards",
      ],
    },
    {
      id: "app-sec",
      title: "Application & Auth Security",
      status: "Hands-On + Researched",
      hex: "#6D28D9",
      softBg: "bg-violet-50",
      softBorder: "border-violet-200",
      softText: "text-violet-700",
      bar: "from-violet-600 to-indigo-500",
      points: [
        "Argon2 password hashing, Google OIDC verification, HMAC-SHA256 email OTPs",
        "15m in-memory JWT + rotating httpOnly cookies, SHA-256 API keys & stateful revocation",
        "CORS/CSRF protections, rate limiting, SQLi-safe ORMs, tenant RBAC (403/404 isolation)",
      ],
    },
    {
      id: "container-k8s-sec",
      title: "Docker & Kubernetes Security",
      status: "Hands-On + Researched",
      hex: "#0284C7",
      softBg: "bg-sky-50",
      softBorder: "border-sky-200",
      softText: "text-sky-700",
      bar: "from-sky-500 to-cyan-400",
      points: [
        "Multi-stage minimal images, internal-only DB/Redis Docker networks, non-root users",
        "K8s manifests with runAsNonRoot, readOnlyRootFilesystem, drop ALL Linux capabilities",
        "Default-deny NetworkPolicies, least-privilege RBAC & ServiceAccounts (Kubepulse)",
      ],
    },
    {
      id: "network-edge-sec",
      title: "Network & Edge Security",
      status: "Hands-On + Researched",
      hex: "#059669",
      softBg: "bg-emerald-50",
      softBorder: "border-emerald-200",
      softText: "text-emerald-700",
      bar: "from-emerald-500 to-teal-400",
      points: [
        "HTTPS/TLS termination via Caddy & Certbot behind Nginx reverse proxies",
        "Custom VPC public/private subnet design, IGW, Security Groups & NACL concepts",
        "Grafana & monitoring consoles kept strictly loopback-bound (never exposed publicly)",
      ],
    },
    {
      id: "devsecops-cicd",
      title: "DevSecOps & CI/CD Gates",
      status: "Hands-On + Researched",
      hex: "#E11D48",
      softBg: "bg-rose-50",
      softBorder: "border-rose-200",
      softText: "text-rose-700",
      bar: "from-rose-500 to-pink-500",
      points: [
        "Bandit Python SAST & npm audit dependency checks running inside CI workflows",
        "Coverage gates (>=80%), Django migration dry-runs & Ruff lint enforcement",
        "Manual Jenkins Stage 10 deployment approval & post-deploy health/WS probes",
      ],
    },
  ],
  handsOnTools: [
    "AWS IAM",
    "Security Groups",
    "Bandit",
    "npm audit",
    "UFW",
    "SSH",
    "Certbot",
    "Caddy",
    "Cloudflare",
    "Argon2",
    "JWT",
    "CORS / CSRF",
    "HTTPS / TLS",
    "Docker",
    "Kubernetes RBAC",
    "Prometheus",
    "Grafana",
  ],
  researchedGroups: [
    {
      label: "SAST & SCA",
      color: "#7C3AED",
      softBg: "bg-violet-50",
      softBorder: "border-violet-200",
      tools: ["SonarQube", "Semgrep", "Snyk", "Dependabot", "OWASP Dependency-Check"],
    },
    {
      label: "Container & K8s",
      color: "#0284C7",
      softBg: "bg-sky-50",
      softBorder: "border-sky-200",
      tools: ["Trivy", "Docker Scout", "Grype", "Falco", "Kubescape", "kube-bench"],
    },
    {
      label: "IaC & Secret Scan",
      color: "#E11D48",
      softBg: "bg-rose-50",
      softBorder: "border-rose-200",
      tools: ["Checkov", "tfsec", "Prowler", "Gitleaks", "TruffleHog", "OWASP ZAP"],
    },
    {
      label: "CloudSec & SIEM",
      color: "#059669",
      softBg: "bg-emerald-50",
      softBorder: "border-emerald-200",
      tools: ["AWS CloudTrail", "AWS GuardDuty", "AWS Security Hub", "AWS Config", "AWS Inspector", "AWS KMS", "Secrets Manager", "CloudWatch", "Wazuh"],
    },
  ],
  awsSecurityLayers: [
    {
      stage: "Edge & TLS",
      detail: "HTTPS / TLS · Caddy / Certbot · Cloudflare DNS",
      tone: "sky",
    },
    {
      stage: "VPC Perimeter",
      detail: "Public/Private Subnets · IGW · Security Groups · NACL",
      tone: "violet",
    },
    {
      stage: "Hardened EC2",
      detail: "Ubuntu · SSH Keys · UFW · Non-root Docker",
      tone: "amber",
    },
    {
      stage: "Protected Data",
      detail: "IAM Role (IMDSv2) · Private RDS · AES-256 S3/EBS",
      tone: "emerald",
    },
    {
      stage: "Audit & Alerts",
      detail: "Prometheus · Grafana (private) · CloudTrail · GuardDuty",
      tone: "rose",
    },
  ],
  targetPipeline: [
    "Gitleaks",
    "Bandit / Semgrep",
    "npm audit",
    "Trivy",
    "Checkov",
    "EC2 Deploy",
  ],
};

export const TECHNICAL_SKILLS = [
  {
    category: "DevOps & Deployment",
    icon: "cloud",
    hex: "#0284C7",
    bar: "from-sky-500 to-cyan-400",
    softBg: "bg-sky-50",
    softText: "text-sky-700",
    softBorder: "border-sky-200",
    items: [
      "AWS (EC2, RDS, S3, SES, IAM, VPC)",
      "Terraform",
      "Ansible",
      "Jenkins",
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "Helm",
      "Kustomize",
      "Prometheus",
      "Grafana",
      "Caddy",
      "Nginx",
      "Gunicorn",
      "GitHub Actions",
      "CI/CD Pipelines",
    ],
  },
  {
    category: "Backend Engineering",
    icon: "dns",
    hex: "#6D28D9",
    bar: "from-violet-600 to-indigo-500",
    softBg: "bg-violet-50",
    softText: "text-violet-700",
    softBorder: "border-violet-200",
    items: [
      "Django",
      "Django REST Framework",
      "Django Channels",
      "FastAPI",
      "Celery",
      "SQLAlchemy",
      "Spring Boot",
      "Apache Kafka",
      "REST API Design",
      "OpenAPI / Swagger",
      "JWT / OIDC / OAuth 2.0",
      "RBAC & Argon2",
    ],
  },
  {
    category: "Databases, Storage & Caching",
    icon: "database",
    hex: "#059669",
    bar: "from-emerald-500 to-teal-400",
    softBg: "bg-emerald-50",
    softText: "text-emerald-700",
    softBorder: "border-emerald-200",
    items: [
      "PostgreSQL",
      "AWS RDS",
      "AWS S3",
      "Redis",
      "MySQL",
      "SQLite",
      "MongoDB",
      "Supabase",
      "Row-level Locking",
      "Transactional Outbox",
      "Query Optimization",
      "Cache-Aside",
    ],
  },
  {
    category: "Programming Languages",
    icon: "code",
    hex: "#D97706",
    bar: "from-amber-500 to-orange-500",
    softBg: "bg-amber-50",
    softText: "text-amber-700",
    softBorder: "border-amber-200",
    items: [
      "Python",
      "Java",
      "TypeScript",
      "JavaScript (ES6+)",
      "C++",
      "C",
      "SQL",
      "Bash",
      "x86 Assembly",
    ],
  },
  {
    category: "Systems & Linux Utilities",
    icon: "terminal",
    hex: "#E11D48",
    bar: "from-rose-500 to-pink-500",
    softBg: "bg-rose-50",
    softText: "text-rose-700",
    softBorder: "border-rose-200",
    items: [
      "Linux (Ubuntu/Debian)",
      "/proc & cgroups",
      "POSIX Signals & statvfs",
      "Git & GitHub",
      "SSH / CLI Workflows",
      "CMake",
      "Flex & Bison",
      "psutil",
      "i3wm",
      "Alacritty",
    ],
  },
  {
    category: "Testing & API Tooling",
    icon: "check_circle",
    hex: "#0D9488",
    bar: "from-teal-500 to-emerald-400",
    softBg: "bg-teal-50",
    softText: "text-teal-700",
    softBorder: "border-teal-200",
    items: [
      "Pytest",
      "pytest-django",
      "Vitest",
      "Bandit SAST",
      "Ruff",
      "Postman",
      "cURL",
      "DRF APIClient",
    ],
  },
  {
    category: "Frontend Development",
    icon: "web",
    hex: "#0EA5E9",
    bar: "from-cyan-500 to-blue-500",
    softBg: "bg-cyan-50",
    softText: "text-cyan-700",
    softBorder: "border-cyan-200",
    items: [
      "React",
      "React 19",
      "Vite",
      "Tailwind CSS",
      "React Router",
      "Axios",
      "TanStack Query",
      "Recharts",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "ML & Data Engineering",
    icon: "query_stats",
    hex: "#9333EA",
    bar: "from-purple-500 to-fuchsia-500",
    softBg: "bg-purple-50",
    softText: "text-purple-700",
    softBorder: "border-purple-200",
    items: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "TF-IDF",
      "Cosine Similarity",
      "Collaborative Filtering",
      "Recommendation Systems",
    ],
  },
  {
    category: "Security & DevSecOps",
    icon: "security",
    hex: "#E11D48",
    bar: "from-rose-500 to-orange-500",
    softBg: "bg-rose-50",
    softText: "text-rose-700",
    softBorder: "border-rose-200",
    items: [
      "AWS IAM",
      "Security Groups",
      "UFW Firewall",
      "SSH Hardening",
      "HTTPS / TLS",
      "Certbot",
      "Argon2",
      "JWT / OIDC",
      "CORS / CSRF",
      "Bandit SAST",
      "npm audit",
      "OWASP Top 10",
      "Trivy",
      "Gitleaks",
      "Checkov",
      "SonarQube",
    ],
  },
  {
    category: "Core Engineering Concepts",
    icon: "schema",
    hex: "#4F46E5",
    bar: "from-indigo-500 to-violet-500",
    softBg: "bg-indigo-50",
    softText: "text-indigo-700",
    softBorder: "border-indigo-200",
    items: [
      "ACID & Concurrency",
      "Event-Driven Architecture",
      "Zero-Trust Security",
      "REST Architecture",
      "OOP & DSA",
      "Idempotency & Retries",
      "API Hardening",
    ],
  },
];

export const ABOUT_DATA = {
  heading:
    "Building cloud-native AWS systems, CI/CD pipelines, and resilient backend services end-to-end.",
  paragraphs: [
    "I am a DevOps & Software Engineer based in Pune, India, focused on taking applications cleanly from source code to observable, hardened production infrastructure. Across 4 live AWS EC2 deployments and 13+ Git repositories, I own the full engineering loop — backend APIs, database concurrency, containerization, Terraform provisioning, Ansible hardening, Jenkins CI/CD, and Prometheus/Grafana monitoring.",
    "On the backend side, I build modular services in Python (Django/DRF, FastAPI, Celery, Channels) and Java (Spring Boot), engineered around PostgreSQL transactional integrity, Redis caching, Kafka event-driven patterns, and defense-in-depth auth (Argon2, Google OIDC, rotating httpOnly JWTs, SHA-256 API keys).",
    "On the infrastructure and systems side, I automate AWS environments with Terraform and Ansible, orchestrate workloads with Docker and Kubernetes (48 manifests, Helm, Kustomize), and write low-level Linux tooling in Python and C++17 that reads /proc, cgroups, and POSIX sockets directly. I value reproducible deployments, strict test gates, and clear operational visibility.",
  ],
  facts: [
    { label: "Location", value: "Pune, India (Open to Relocation & Remote)" },
    { label: "DevOps & Cloud", value: "AWS, Terraform, Ansible, Jenkins, Docker, K8s" },
    { label: "Security & DevSecOps", value: "IAM, Least Privilege, UFW, SSH, TLS, Argon2, Bandit" },
    { label: "Backend & Data", value: "Python, Django, FastAPI, PostgreSQL, Redis, Kafka" },
    { label: "Education", value: "M.Sc. Computer Science · Savitribai Phule Pune University" },
  ],
};
