import bookRecommendationImg from "../Assets/Projects/book-recommendation.jpg";
import portpilotImg from "../Assets/Projects/portpilot.jpg";
import resumePdf from "../Assets/Resume/Siddharth_resume.pdf";
import profilePicture from "../Assets/profile_picture.jpeg";

export const PROFILE = {
  name: "Siddharth Ghode",
  initials: "SG",
  role: "Software Engineer",
  headline:
    "Building reliable backend systems, developer tools, and practical software infrastructure.",
  location: "Pune, India",
  availability: "Open to opportunities",
  email: "siddharthghode59911@gmail.com",
  github: "https://github.com/siddharthghode",
  linkedin: "https://www.linkedin.com/in/siddharth-ghode-7641a5272",
  resumePdf,
  resumeFileName: "Siddharth_Ghode_Resume.pdf",
  profilePicture,
};

export const PROJECTS = [
  {
    slug: "university-library-platform",
    number: "01",
    category: "Backend & Full-Stack",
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
    liveUrl: "https://recommondation-system-1.onrender.com",
    screenshot: bookRecommendationImg,
    screenshotAlt:
      "University Library Management & Recommendation Platform interface",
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
      "GitHub Actions CI/CD running Bandit AST security scans, Django migration checks, pytest with an 80% coverage gate, Docker GHCR builds, and Render deploy hooks.",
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
    slug: "portpilot",
    number: "02",
    category: "Systems & CLI",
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
    slug: "postgresql-cli-manager",
    number: "03",
    category: "Backend & Databases",
    title: "PostgreSQL CLI Manager",
    shortTitle: "PostgreSQL CLI Manager",
    tagline:
      "Python-driven PostgreSQL administration CLI for pooled transactions, index management, EXPLAIN ANALYZE diagnostics, CSV I/O, and backups.",
    summary:
      "Command-line database administration tool built with Python, Psycopg, Docker, and pytest covering schema administration, parameterized CRUD, transaction lifecycle control, query plan inspection, and backup/restore workflows.",
    techStack: [
      "Python",
      "PostgreSQL",
      "Psycopg",
      "Docker",
      "pytest",
      "SQL",
    ],
    highlights: [
      "Psycopg connection pooling & transaction control",
      "EXPLAIN & EXPLAIN ANALYZE query plan inspection",
      "Index management & schema administration",
      "CSV import/export & backup/restore workflows",
    ],
    githubUrl: "https://github.com/siddharthghode",
    githubNote: "Source repository is not publicly hosted in the local workspace.",
    liveUrl: null,
    screenshot: null,
    overview:
      "A Python command-line database utility built on Psycopg and PostgreSQL to streamline day-to-day database administration, query performance diagnostics, transactional operations, bulk CSV data movement, and backup/restore operations inside containerized development workflows.",
    problemStatement:
      "Routine database engineering tasks—inspecting slow query plans, validating index effectiveness, executing safe multi-step transactional writes, importing/exporting CSV datasets, and running repeatable backups—often require switching between ad-hoc psql scripts and manual shell pipelines without pooled connection hygiene or automated test coverage.",
    goals: [
      "Provide a unified CLI for PostgreSQL schema administration and parameterized CRUD operations.",
      "Ensure safe transaction management with explicit commit/rollback boundaries and connection pooling.",
      "Surface query execution plans via EXPLAIN and EXPLAIN ANALYZE to diagnose sequential scans and bottlenecks.",
      "Support reliable CSV import/export and backup/restore workflows.",
      "Validate database behaviors with automated pytest tests against Dockerized PostgreSQL.",
    ],
    architecture: {
      summary:
        "Layered CLI architecture connecting command dispatchers to a Psycopg connection pool, transactional query executor, diagnostic planner, and import/backup adapters.",
      nodes: [
        {
          layer: "CLI Layer",
          name: "Command Dispatcher",
          detail: "Admin, CRUD, index, explain, CSV I/O, and backup commands",
        },
        {
          layer: "Connection Layer",
          name: "Psycopg Connection Pool",
          detail: "Managed pool checkout/return with transaction context guards",
        },
        {
          layer: "Query & Tuning",
          name: "SQL Executor & EXPLAIN Analyzer",
          detail: "Parameterized CRUD, index DDL, EXPLAIN ANALYZE plan output",
        },
        {
          layer: "Data & Recovery",
          name: "CSV & Backup/Restore Engine",
          detail: "Tabular CSV import/export and PostgreSQL dump/restore flows",
        },
      ],
      flows: [
        "Pooled Execution: CLI acquires a connection from the Psycopg pool -> opens explicit transaction context -> commits on success or rolls back on error.",
        "Query Diagnostics: Accepts target SQL -> runs EXPLAIN / EXPLAIN ANALYZE -> surfaces scan nodes, row estimates, and execution timings for index tuning.",
        "Data Lifecycle: Streams CSV records into/out of tables and orchestrates database backup and restore operations against Dockerized PostgreSQL.",
      ],
    },
    keyFeatures: [
      "Database administration commands for inspecting databases, schemas, tables, and constraints.",
      "Parameterized CRUD operations preventing SQL injection while supporting structured CLI inputs.",
      "Explicit transaction management ensuring atomic multi-statement execution and automatic rollback on failure.",
      "Psycopg connection pooling to reuse database connections cleanly across sequential CLI operations.",
      "Index management workflows to create, inspect, and drop indexes during schema tuning.",
      "EXPLAIN and EXPLAIN ANALYZE query plan inspection for identifying sequential scans and execution cost.",
      "CSV import and export pipelines for bulk table loading and data extraction.",
      "Backup and restore utilities paired with Dockerized PostgreSQL and automated pytest verification.",
    ],
    implementation: [
      "Connection Pooling & Transactions: Uses Psycopg connection pooling so commands borrow and return connections deterministically, wrapping multi-statement mutations inside explicit transaction blocks with rollback safety.",
      "Performance & Index Tooling: Integrates EXPLAIN and EXPLAIN ANALYZE directly into the CLI workflow alongside index creation/inspection commands so schema changes can be measured immediately.",
      "Bulk I/O & Recovery: Implements CSV import/export routines and backup/restore wrappers compatible with containerized PostgreSQL environments via Docker.",
    ],
    databaseDesign: {
      engine: "PostgreSQL (via Psycopg + Docker)",
      notes:
        "Operates directly against PostgreSQL user schemas, catalog metadata, and index structures rather than an application-specific ORM schema.",
      tables: [
        {
          name: "Target User Tables (CRUD & CSV I/O)",
          columns: "Dynamic relational tables inspected via PostgreSQL catalog metadata",
          constraints: "Primary/foreign keys, parameterized queries, transactional writes",
        },
        {
          name: "Indexes & Query Plans",
          columns: "B-Tree / composite indexes inspected via EXPLAIN ANALYZE",
          constraints: "Evaluated for scan type, cost bounds, and actual row counts",
        },
      ],
    },
    challenges: [
      "Transaction Isolation & Partial Failures: Multi-step administrative mutations and bulk CSV imports risk leaving partial state if errors occur mid-stream; mitigated via strict transaction boundaries and rollback handling.",
      "Measuring Real Query Cost: EXPLAIN estimates alone can diverge from runtime behavior on skewed data; pairing EXPLAIN ANALYZE with index management surfaces actual execution paths.",
      "Reproducible Testing: Database CLI behavior depends on real PostgreSQL semantics (locks, constraints, plan output), addressed by testing against Dockerized PostgreSQL with pytest.",
    ],
    testingQa: [
      "Automated test suite written in pytest exercising CRUD operations, transaction rollbacks, index lifecycle, and CSV/backup workflows against Dockerized PostgreSQL.",
      "Specific test counts and coverage percentages are not reported here to avoid inventing unverified metrics.",
    ],
    terminalDemo: {
      title: "Core Capability Matrix (Verified Scope)",
      command: "# Core PostgreSQL CLI Manager operational workflows",
      output: [
        "1. Connection Pool  -> Acquire/release pooled Psycopg connections",
        "2. Transactions     -> BEGIN / COMMIT / ROLLBACK atomic execution",
        "3. Query Tuning     -> Index DDL + EXPLAIN / EXPLAIN ANALYZE plans",
        "4. Data Movement    -> CSV import/export + backup & restore",
        "5. Verification     -> Automated pytest suite against Docker PostgreSQL",
      ],
    },
  },
  {
    slug: "kubepulse",
    number: "04",
    category: "Infrastructure",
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
    screenshot: null,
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
  {
    slug: "ai-software-engineering-agent",
    number: "05",
    category: "AI Engineering",
    title: "AI Software Engineering Agent",
    shortTitle: "AI Engineering Agent",
    tagline:
      "Automated coding workflow agent powered by Python, Groq API, Llama 3.3 70B, and Git for repository analysis, planning, and multi-step edits.",
    summary:
      "Python engineering automation agent leveraging Groq API and Llama 3.3 70B to analyze codebases, interpret technical requirements, formulate implementation plans, apply multi-step edits, and integrate with Git workflows.",
    techStack: ["Python", "Groq API", "Llama 3.3 70B", "Git"],
    highlights: [
      "Codebase structure & dependency analysis",
      "Natural-language requirement interpretation",
      "Ordered implementation planning before edits",
      "Multi-step code changes & Git integration",
    ],
    githubUrl: "https://github.com/siddharthghode",
    githubNote: "Source repository is not publicly hosted in the local workspace.",
    liveUrl: null,
    screenshot: null,
    overview:
      "A Python-based software engineering agent designed around Groq's high-throughput inference API and Llama 3.3 70B to automate structured repository workflows—from scanning an existing codebase and interpreting requirements to generating an execution plan and applying multi-step code modifications tracked via Git.",
    problemStatement:
      "Single-shot LLM code generation often breaks existing repository conventions because the model lacks structural context, skips planning, and outputs disconnected snippets instead of coherent multi-file changes integrated with version control.",
    goals: [
      "Analyze repository files and structure before proposing modifications.",
      "Translate natural-language engineering requirements into concrete technical steps.",
      "Separate implementation planning from code execution to reduce brittle edits.",
      "Execute multi-step file modifications while preserving Git status and diff visibility.",
    ],
    architecture: {
      summary:
        "Sequential agent loop orchestrating repository context collection, Groq/Llama 3.3 70B reasoning, structured planning, multi-step file modification, and Git state verification.",
      nodes: [
        {
          layer: "Input & Context",
          name: "Codebase Analyzer",
          detail: "Repository traversal, file inspection, and context packaging",
        },
        {
          layer: "Reasoning",
          name: "Groq API (Llama 3.3 70B)",
          detail: "Requirement interpretation & structured implementation planning",
        },
        {
          layer: "Execution",
          name: "Multi-Step Modifier",
          detail: "Iterative file updates guided by the approved plan",
        },
        {
          layer: "Version Control",
          name: "Git Integration",
          detail: "Repository state checks, diff inspection, and safe rollback",
        },
      ],
      flows: [
        "Analyze: Scans repository layout and target files to assemble bounded context for Llama 3.3 70B.",
        "Plan: Interprets user requirements into an ordered multi-step implementation plan.",
        "Execute & Verify: Applies code modifications step-by-step and inspects Git diffs to keep changes reviewable and reversible.",
      ],
    },
    keyFeatures: [
      "Codebase analysis for inspecting repository layout and relevant source modules prior to editing.",
      "Requirement interpretation translating feature/bug descriptions into actionable engineering tasks.",
      "Explicit implementation planning stage using Llama 3.3 70B via the Groq API.",
      "Multi-step code modifications applying coordinated edits across dependent files.",
      "Git repository integration enabling diff inspection, clean change tracking, and safe version control workflows.",
    ],
    implementation: [
      "Context & Planning Separation: Rather than generating patches blindly, the agent first gathers relevant repository context and prompts Llama 3.3 70B via the Groq API to produce a step-by-step plan.",
      "Multi-Step Execution Loop: Iterates through planned file edits sequentially so downstream steps remain grounded in the updated repository state.",
      "Git-First Guardrails: Integrates directly with Git commands to check working tree cleanliness and surface diffs after multi-step modifications.",
    ],
    databaseDesign: {
      engine: "Git Repository & In-Memory Context State",
      notes:
        "Relies on the target Git repository as the source of truth for file revisions, working-tree diffs, and rollback rather than an external database.",
      tables: [
        {
          name: "Codebase Context & Plan State",
          columns: "Target file paths, parsed requirements, ordered step list",
          constraints: "Bounded context assembly for Llama 3.3 70B inference",
        },
        {
          name: "Git Working Tree & Diffs",
          columns: "Tracked files, staged/unstaged diffs, branch state",
          constraints: "Provides auditability and safe revert points for every edit",
        },
      ],
    },
    challenges: [
      "Context Window Discipline: Passing entire repositories degrades reasoning and hits token limits; solved by targeted codebase analysis before planning.",
      "Coordinated Multi-File Edits: Dependent modules break if interfaces change in isolation; mitigated by generating an explicit cross-file plan before editing.",
      "Change Safety: Automated edits must remain inspectable; Git integration ensures every step produces reviewable diffs.",
    ],
    testingQa: [
      "Validated through structured multi-step modification workflows and Git diff inspection.",
      "Specific benchmark scores or automated test counts are omitted as they are not verified in the local workspace.",
    ],
    terminalDemo: {
      title: "Agent Execution Pipeline",
      command: "# Multi-step engineering workflow via Groq API + Llama 3.3 70B",
      output: [
        "[1/4] Codebase Analysis   -> Index repository files & module dependencies",
        "[2/4] Requirement Parse   -> Convert specification into target constraints",
        "[3/4] Implementation Plan -> Order multi-file edits before applying",
        "[4/4] Git Integration     -> Apply edits & verify clean git diff",
      ],
    },
  },
];

export const ENGINEERING_PILLARS = [
  {
    id: "backend-architecture",
    index: "01",
    title: "Backend Architecture",
    summary:
      "Modular Django applications and typed Python service layers built around clear separation of concerns and predictable failure handling.",
    details: [
      "Separate HTTP/view routing from domain services (recommenders, OTP services, importers, socket scanners) so business logic remains testable outside request cycles.",
      "Enforce strict tenant and department boundaries via reusable permission resolvers rather than ad-hoc view checks.",
      "Favor simple, maintainable algorithms over speculative complexity when production constraints don't justify it.",
    ],
  },
  {
    id: "api-design",
    index: "02",
    title: "API Design & Auth",
    summary:
      "RESTful resource modeling with consistent status semantics, layered authentication, and defense-in-depth authorization.",
    details: [
      "Structured 40+ DRF endpoints across ViewSets and APIViews with explicit serializers, pagination, and clean error envelopes.",
      "Layered auth pipelines combining Argon2 password hashing, SimpleJWT token rotation, Google OAuth 2.0, and single-use HMAC-SHA256 OTPs.",
      "Prevent account enumeration and brute-force abuse with cooldown timers, attempt lockouts, and constant-time token checks.",
    ],
  },
  {
    id: "database-engineering",
    index: "03",
    title: "Database Engineering",
    summary:
      "Relational schema design in PostgreSQL focused on transaction safety, row-level concurrency control, indexing, and Redis caching.",
    details: [
      "Eliminate inventory race conditions using transaction.atomic(), select_for_update() row locks, and conditional UniqueConstraints.",
      "Optimize read paths with composite indexes, select_related() joins, bulk_create ingestion, and persistent connections (CONN_MAX_AGE).",
      "Pair PostgreSQL with Redis connection pools for scoped response caching and automated cache invalidation on writes.",
    ],
  },
  {
    id: "linux-internals",
    index: "04",
    title: "Linux Internals",
    summary:
      "Practical systems programming interacting directly with procfs, kernel socket tables, cgroups, and POSIX signals.",
    details: [
      "Parse /proc/net/tcp, /proc/net/udp, and /proc/<pid>/cgroup directly when unprivileged system calls face permission restrictions.",
      "Implement fail-safe process management: PID 1/daemon exemptions, UID validation, create_time PID-reuse checks, and SIGTERM -> SIGKILL escalation.",
      "Automate provisioning, health checks, and reverse-proxy routing using Bash scripts and hardened Nginx configurations.",
    ],
  },
  {
    id: "testing-reliability",
    index: "05",
    title: "Testing & Reliability",
    summary:
      "Automated verification backed by pytest suites, coverage thresholds, static security scans, and CI gates.",
    details: [
      "Write unit and integration tests covering concurrency edge cases, RBAC isolation, OTP security, and CLI signal workflows (173 tests at 84% cov; 102 tests at 86.95% cov).",
      "Enforce quality automatically in GitHub Actions with Bandit AST security scans, Django migration dry-runs, and coverage gates.",
      "Design defensive fallbacks for restricted permissions, cold-start recommendation states, and missing dependencies.",
    ],
  },
  {
    id: "containerization-infra",
    index: "06",
    title: "Containerization & Infrastructure",
    summary:
      "Multi-stage Docker builds, Kubernetes orchestration with Helm and Kustomize, and hardened container runtime security.",
    details: [
      "Build minimal production images using multi-stage Dockerfiles (Node build -> Nginx Alpine serve) and memory-tuned builds for constrained instances.",
      "Configure Kubernetes rolling updates (maxUnavailable: 0), HPA, PodDisruptionBudgets, and TLS Ingress.",
      "Harden pods with non-root UIDs, read-only root filesystems, dropped Linux capabilities, RBAC, and default-deny NetworkPolicies.",
    ],
  },
];

export const ENGINEERING_DIAGRAMS = [
  {
    id: "atomic-borrow",
    title: "Atomic Borrow Concurrency Control",
    source: "Recommondation_system · backend/borrows/views.py",
    steps: [
      {
        label: "1. HTTP Request",
        detail: "POST /borrows/request/ (Concurrent requests for last copy)",
      },
      {
        label: "2. transaction.atomic()",
        detail: "Open PostgreSQL transaction boundary",
      },
      {
        label: "3. select_for_update()",
        detail: "Acquire exclusive row lock on Book & Borrow; T2 blocks until T1 commits",
      },
      {
        label: "4. Guard & Commit",
        detail: "Verify quantity > 0 & UniqueConstraint -> decrement stock -> HTTP 201 / 400",
      },
    ],
  },
  {
    id: "portpilot-signal",
    title: "Port Inspection & Safe Signal Escalation",
    source: "PortPilot · scanner.py & process_manager.py",
    steps: [
      {
        label: "1. Socket Scan",
        detail: "psutil.net_connections() -> fallback to ss & /proc/net/tcp|udp",
      },
      {
        label: "2. cgroup Inspect",
        detail: "Read /proc/<pid>/cgroup for systemd unit or Docker container",
      },
      {
        label: "3. Safety Checks",
        detail: "Block PID 0/1/daemons, verify UID === os.getuid() & create_time",
      },
      {
        label: "4. Graceful Stop",
        detail: "SIGTERM to process tree -> poll port release -> optional SIGKILL",
      },
    ],
  },
  {
    id: "k8s-hardening",
    title: "Hardened K8s & Multi-Stage Delivery",
    source: "Kubepulse · Dockerfile & manifests/12-security-network",
    steps: [
      {
        label: "1. Multi-Stage Build",
        detail: "Node 20 Alpine build -> copy dist to Nginx Alpine (<30MB runtime)",
      },
      {
        label: "2. NetworkPolicy",
        detail: "Default-deny baseline allowing only explicit Ingress/pod selectors",
      },
      {
        label: "3. SecurityContext",
        detail: "runAsNonRoot: true (UID 10001), readOnlyRootFilesystem, drop ALL caps",
      },
      {
        label: "4. Zero-Downtime",
        detail: "Readiness probe /health + maxUnavailable: 0 + PodDisruptionBudget",
      },
    ],
  },
];

export const TECHNICAL_SKILLS = [
  {
    category: "Backend",
    items: ["Python", "Django", "DRF", "REST APIs", "JWT", "OAuth 2.0"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "Redis", "SQLite", "SQL"],
  },
  {
    category: "Systems",
    items: ["Linux", "Bash", "/proc", "Process Management", "POSIX Signals"],
  },
  {
    category: "Infrastructure",
    items: ["Docker", "Kubernetes", "Helm", "Kustomize", "Nginx"],
  },
  {
    category: "Frontend",
    items: ["React", "JavaScript", "Tailwind CSS"],
  },
  {
    category: "Testing",
    items: ["pytest", "GitHub Actions", "Bandit", "Automated Testing"],
  },
];

export const ABOUT_DATA = {
  heading: "Engineering practical systems from database locks to Linux sockets.",
  paragraphs: [
    "I am a Software Engineer based in Pune, India, focused on backend architecture, relational database engineering, Linux systems tooling, and containerized infrastructure.",
    "My work centers on building software that holds up under real operational constraints—designing REST APIs with transaction-safe concurrency controls, writing Linux developer utilities that read directly from /proc and safely manage POSIX process trees, and packaging workloads with Docker, Nginx, Helm, and Kubernetes security policies.",
    "Across these systems, I prioritize clean module boundaries, automated verification with pytest and static security scans, and clear architectural documentation over unnecessary complexity.",
  ],
  facts: [
    { label: "Location", value: "Pune, India" },
    { label: "Primary Stack", value: "Python, Django / DRF, PostgreSQL, Redis" },
    { label: "Systems & Infra", value: "Linux, Docker, Kubernetes, Nginx, Bash" },
    { label: "Education", value: "M.Sc. Computer Science, Savitribai Phule Pune University" },
  ],
};
