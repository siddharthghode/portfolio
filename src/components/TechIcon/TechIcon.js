import React from "react";
import {
  SiPython,
  SiDjango,
  SiFastapi,
  SiReact,
  SiTypescript,
  SiJavascript,
  SiPostgresql,
  SiRedis,
  SiMysql,
  SiMongodb,
  SiSqlite,
  SiDocker,
  SiKubernetes,
  SiHelm,
  SiTerraform,
  SiAnsible,
  SiJenkins,
  SiGithubactions,
  SiAmazonaws,
  SiAmazons3,
  SiAmazonec2,
  SiPrometheus,
  SiGrafana,
  SiNginx,
  SiCaddy,
  SiLinux,
  SiGnubash,
  SiGit,
  SiGithub,
  SiTailwindcss,
  SiVite,
  SiAxios,
  SiPytest,
  SiScikitlearn,
  SiPandas,
  SiNumpy,
  SiSpringboot,
  SiCplusplus,
  SiC,
  SiCelery,
  SiSupabase,
  SiPostman,
  SiCmake,
  SiSwagger,
  SiGunicorn,
  SiSqlalchemy,
  SiSonarqube,
  SiSnyk,
  SiDependabot,
  SiOwasp,
  SiCloudflare,
  SiLetsencrypt,
  SiJsonwebtokens,
  SiTrivy,
  SiFalco,
  SiVault,
  SiOpenssl,
  SiAmazoncloudwatch,
  SiApachekafka,
} from "react-icons/si";
import {
  FaJava,
  FaDatabase,
  FaServer,
  FaShieldAlt,
  FaCloud,
  FaTerminal,
  FaCode,
  FaLock,
  FaCheckCircle,
  FaCogs,
  FaBug,
  FaKey,
  FaEye,
  FaSearch,
  FaUserShield,
} from "react-icons/fa";

const TECH_MAP = [
  // Cloud & AWS
  { match: ["aws ec2", "ec2"], Icon: SiAmazonec2, color: "#FF9900" },
  { match: ["aws s3", "s3"], Icon: SiAmazons3, color: "#569A31" },
  { match: ["cloudwatch"], Icon: SiAmazoncloudwatch, color: "#FF4F8B" },
  { match: ["aws", "amazon", "ses", "iam", "vpc", "rds", "cloudtrail", "guardduty", "config", "inspector", "kms", "security hub"], Icon: SiAmazonaws, color: "#FF9900" },
  // DevSecOps & Security Tools
  { match: ["sonarqube"], Icon: SiSonarqube, color: "#4E9BCD" },
  { match: ["semgrep"], Icon: FaBug, color: "#22C55E" },
  { match: ["snyk"], Icon: SiSnyk, color: "#4C4A73" },
  { match: ["dependabot"], Icon: SiDependabot, color: "#025E8C" },
  { match: ["owasp"], Icon: SiOwasp, color: "#000000" },
  { match: ["trivy"], Icon: SiTrivy, color: "#1904DA" },
  { match: ["falco"], Icon: SiFalco, color: "#00AEC7" },
  { match: ["cloudflare"], Icon: SiCloudflare, color: "#F38020" },
  { match: ["certbot", "let's encrypt", "letsencrypt", "tls", "https"], Icon: SiLetsencrypt, color: "#003A70" },
  { match: ["secrets manager", "vault"], Icon: SiVault, color: "#0F172A" },
  { match: ["openssl", "ssl"], Icon: SiOpenssl, color: "#721412" },
  { match: ["gitleaks", "trufflehog", "secret"], Icon: FaKey, color: "#E11D48" },
  { match: ["checkov", "tfsec", "prowler", "kubescape", "kube-bench"], Icon: FaUserShield, color: "#0284C7" },
  { match: ["wazuh"], Icon: FaEye, color: "#00A9E0" },
  { match: ["grype", "docker scout"], Icon: FaSearch, color: "#6366F1" },
  { match: ["npm audit"], Icon: SiOwasp, color: "#CB3837" },
  { match: ["bandit"], Icon: FaBug, color: "#D97706" },
  { match: ["ufw", "firewall", "cors", "csrf"], Icon: FaShieldAlt, color: "#059669" },
  { match: ["jwt"], Icon: SiJsonwebtokens, color: "#000000" },
  // IaC & CI/CD
  { match: ["terraform"], Icon: SiTerraform, color: "#7B42BC" },
  { match: ["ansible"], Icon: SiAnsible, color: "#EE0000" },
  { match: ["jenkins"], Icon: SiJenkins, color: "#D24939" },
  { match: ["github actions", "gh actions"], Icon: SiGithubactions, color: "#2088FF" },
  { match: ["ci/cd"], Icon: FaCogs, color: "#0284C7" },
  // Containers & Orchestration
  { match: ["kubernetes", "k8s"], Icon: SiKubernetes, color: "#326CE5" },
  { match: ["helm"], Icon: SiHelm, color: "#0F1689" },
  { match: ["kustomize"], Icon: SiKubernetes, color: "#0EA5E9" },
  { match: ["docker"], Icon: SiDocker, color: "#2496ED" },
  // Observability & Edge
  { match: ["prometheus"], Icon: SiPrometheus, color: "#E6522C" },
  { match: ["grafana"], Icon: SiGrafana, color: "#F46800" },
  { match: ["nginx"], Icon: SiNginx, color: "#009639" },
  { match: ["caddy"], Icon: SiCaddy, color: "#1F88C0" },
  { match: ["gunicorn"], Icon: SiGunicorn, color: "#499848" },
  // Backend & Messaging
  { match: ["fastapi"], Icon: SiFastapi, color: "#009688" },
  { match: ["django", "drf"], Icon: SiDjango, color: "#0C4B33" },
  { match: ["celery"], Icon: SiCelery, color: "#37814A" },
  { match: ["sqlalchemy"], Icon: SiSqlalchemy, color: "#D71F00" },
  { match: ["spring"], Icon: SiSpringboot, color: "#6DB33F" },
  { match: ["kafka"], Icon: SiApachekafka, color: "#231F20" },
  { match: ["openapi", "swagger"], Icon: SiSwagger, color: "#85EA2D" },
  { match: ["rest", "api"], Icon: FaServer, color: "#6366F1" },
  { match: ["oidc", "oauth", "jwt", "auth", "rbac", "argon2"], Icon: FaLock, color: "#7C3AED" },
  // Languages
  { match: ["python"], Icon: SiPython, color: "#3776AB" },
  { match: ["typescript"], Icon: SiTypescript, color: "#3178C6" },
  { match: ["javascript", "es6"], Icon: SiJavascript, color: "#D97706" },
  { match: ["c++"], Icon: SiCplusplus, color: "#00599C" },
  { match: ["java"], Icon: FaJava, color: "#E76F00" },
  { match: ["bash", "shell", "posix"], Icon: SiGnubash, color: "#4EAA25" },
  { match: ["cmake"], Icon: SiCmake, color: "#064F8C" },
  { match: ["assembly", "x86"], Icon: FaTerminal, color: "#475569" },
  // Databases & Storage
  { match: ["postgresql", "postgres"], Icon: SiPostgresql, color: "#336791" },
  { match: ["redis"], Icon: SiRedis, color: "#DC382D" },
  { match: ["mysql"], Icon: SiMysql, color: "#4479A1" },
  { match: ["mongodb", "mongo"], Icon: SiMongodb, color: "#47A248" },
  { match: ["sqlite"], Icon: SiSqlite, color: "#003B57" },
  { match: ["supabase"], Icon: SiSupabase, color: "#3ECF8E" },
  { match: ["sql"], Icon: FaDatabase, color: "#0369A1" },
  // Frontend
  { match: ["react"], Icon: SiReact, color: "#0EA5E9" },
  { match: ["tailwind"], Icon: SiTailwindcss, color: "#06B6D4" },
  { match: ["vite"], Icon: SiVite, color: "#646CFF" },
  { match: ["axios"], Icon: SiAxios, color: "#5A29E4" },
  // Testing & Tools
  { match: ["pytest"], Icon: SiPytest, color: "#0A9EDC" },
  { match: ["postman"], Icon: SiPostman, color: "#FF6C37" },
  { match: ["github"], Icon: SiGithub, color: "#181717" },
  { match: ["git"], Icon: SiGit, color: "#F05032" },
  // Systems
  { match: ["linux", "ubuntu", "procfs", "/proc", "psutil", "debian"], Icon: SiLinux, color: "#0F172A" },
  // ML
  { match: ["scikit"], Icon: SiScikitlearn, color: "#F7931E" },
  { match: ["pandas"], Icon: SiPandas, color: "#150458" },
  { match: ["numpy"], Icon: SiNumpy, color: "#013243" },
  // Concepts
  { match: ["security", "bandit", "hardening", "tls", "ssl"], Icon: FaShieldAlt, color: "#059669" },
  { match: ["cloud"], Icon: FaCloud, color: "#0284C7" },
  { match: ["test", "ruff", "lint"], Icon: FaCheckCircle, color: "#10B981" },
  { match: ["flex", "bison", "c"], Icon: SiC, color: "#A8B9CC" },
];

export function getTechMeta(label = "") {
  const lower = String(label).toLowerCase();
  // Exact short-token guards for "C" vs words containing "c"
  if (lower.trim() === "c") {
    return { Icon: SiC, color: "#03599C" };
  }
  for (const entry of TECH_MAP) {
    if (entry.match.some((m) => (m === "c" ? lower.trim() === "c" : lower.includes(m)))) {
      return { Icon: entry.Icon, color: entry.color };
    }
  }
  return { Icon: FaCode, color: "#64748B" };
}

export function TechBadge({ label, size = "sm", className = "" }) {
  const { Icon, color } = getTechMeta(label);
  const pad =
    size === "md"
      ? "px-2.5 py-1.5 text-xs gap-1.5 rounded-lg"
      : "px-2 py-1 text-[11px] gap-1.5 rounded-md";
  const iconSize = size === "md" ? 14 : 12;

  return (
    <span
      className={`inline-flex items-center border border-slate-200/90 bg-white/90 font-mono font-medium text-slate-800 shadow-[0_1px_1px_rgba(15,23,42,0.03)] hover:border-slate-300 hover:-translate-y-[1px] transition-all ${pad} ${className}`}
    >
      <Icon size={iconSize} style={{ color, flexShrink: 0 }} aria-hidden="true" />
      <span className="leading-none">{label}</span>
    </span>
  );
}

export const CATEGORY_THEMES = {
  "Cloud & DevOps": {
    color: "#0284C7",
    accent: "from-sky-500 via-cyan-500 to-blue-600",
    softBg: "bg-sky-50",
    softText: "text-sky-700",
    softBorder: "border-sky-200",
    dot: "bg-sky-500",
    ring: "hover:border-sky-300",
    bar: "bg-gradient-to-r from-sky-500 to-cyan-400",
  },
  "Backend & Full-Stack": {
    color: "#6D28D9",
    accent: "from-violet-600 via-purple-500 to-indigo-600",
    softBg: "bg-violet-50",
    softText: "text-violet-700",
    softBorder: "border-violet-200",
    dot: "bg-violet-500",
    ring: "hover:border-violet-300",
    bar: "bg-gradient-to-r from-violet-600 to-indigo-500",
  },
  Infrastructure: {
    color: "#059669",
    accent: "from-emerald-500 via-teal-500 to-cyan-600",
    softBg: "bg-emerald-50",
    softText: "text-emerald-700",
    softBorder: "border-emerald-200",
    dot: "bg-emerald-500",
    ring: "hover:border-emerald-300",
    bar: "bg-gradient-to-r from-emerald-500 to-teal-400",
  },
  "Systems & CLI": {
    color: "#D97706",
    accent: "from-amber-500 via-orange-500 to-rose-500",
    softBg: "bg-amber-50",
    softText: "text-amber-700",
    softBorder: "border-amber-200",
    dot: "bg-amber-500",
    ring: "hover:border-amber-300",
    bar: "bg-gradient-to-r from-amber-500 to-orange-500",
  },
  default: {
    color: "#5B3BBE",
    accent: "from-violet-600 to-sky-500",
    softBg: "bg-slate-50",
    softText: "text-slate-700",
    softBorder: "border-slate-200",
    dot: "bg-violet-500",
    ring: "hover:border-violet-300",
    bar: "bg-gradient-to-r from-violet-600 to-sky-500",
  },
};

export function getCategoryTheme(category) {
  return CATEGORY_THEMES[category] || CATEGORY_THEMES.default;
}

export const MARQUEE_TECHS = [
  { label: "AWS", Icon: SiAmazonaws, color: "#FF9900" },
  { label: "Terraform", Icon: SiTerraform, color: "#7B42BC" },
  { label: "Ansible", Icon: SiAnsible, color: "#EE0000" },
  { label: "Jenkins", Icon: SiJenkins, color: "#D24939" },
  { label: "Docker", Icon: SiDocker, color: "#2496ED" },
  { label: "Kubernetes", Icon: SiKubernetes, color: "#326CE5" },
  { label: "Helm", Icon: SiHelm, color: "#0F1689" },
  { label: "Prometheus", Icon: SiPrometheus, color: "#E6522C" },
  { label: "Grafana", Icon: SiGrafana, color: "#F46800" },
  { label: "Python", Icon: SiPython, color: "#3776AB" },
  { label: "Django", Icon: SiDjango, color: "#0C4B33" },
  { label: "FastAPI", Icon: SiFastapi, color: "#009688" },
  { label: "PostgreSQL", Icon: SiPostgresql, color: "#336791" },
  { label: "Redis", Icon: SiRedis, color: "#DC382D" },
  { label: "Celery", Icon: SiCelery, color: "#37814A" },
  { label: "Nginx", Icon: SiNginx, color: "#009639" },
  { label: "Caddy", Icon: SiCaddy, color: "#1F88C0" },
  { label: "React", Icon: SiReact, color: "#0EA5E9" },
  { label: "TypeScript", Icon: SiTypescript, color: "#3178C6" },
  { label: "Linux", Icon: SiLinux, color: "#0F172A" },
  { label: "Bash", Icon: SiGnubash, color: "#4EAA25" },
  { label: "GitHub Actions", Icon: SiGithubactions, color: "#2088FF" },
];
