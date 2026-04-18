export const projects = [
  {
    id: 'gitops-preview',
    title: 'GitOps Preview Environment Simulator',
    year: '2026',
    type: 'DevOps / Platform',
    description:
      'Designed a local GitOps-style system with branch-based Kubernetes namespace isolation for preview environments, automated deployment and smoke testing, JSON report generation, S3-compatible artifact storage, Terraform-based provisioning, and lifecycle management with manual and TTL-based cleanup integrated into CI workflows.',
    tags: ['Kubernetes', 'Terraform', 'CI/CD'],
    stack: ['Docker', 'Kubernetes', 'Terraform', 'FastAPI', 'GitHub Actions', 'S3'],
    live: '',
    github: 'https://github.com/buketcoban/gitops-preview-simulator',
  },
  {
    id: 'scalable-web-hosting',
    title: 'Scalable Web Hosting Architecture (AWS + Terraform)',
    year: '2025',
    type: 'Cloud Architecture',
    description:
      'Designed a cost-aware AWS architecture with Route 53, CloudFront, ALB, multi-AZ VPC, Auto Scaling, RDS, ElastiCache, and EFS; built a working AWS Free Tier demo with Terraform, integrated CloudWatch metrics into Grafana locally, and documented architecture trade-offs and deployment decisions.',
    tags: ['AWS', 'Terraform', 'Architecture'],
    stack: ['AWS', 'Terraform', 'CloudWatch', 'Grafana', 'Route 53', 'CloudFront'],
    live: '',
    github: 'https://github.com/buketcoban/hosting-101-terraform',
  },
  {
    id: 'linux-admin-project',
    title: 'DevOps & Linux System Administration Technical Project',
    year: '2025',
    type: 'Linux / System Administration',
    description:
      'Provisioned minimal web and database VMs with key-based SSH access, deployed NGINX with PHP-FPM, WordPress, and isolated MariaDB, configured UFW-based network restrictions and access hardening, and enabled multi-domain access, SEO-friendly permalinks, and Basic Auth for a static site.',
    tags: ['Linux', 'NGINX', 'MariaDB'],
    stack: ['Linux', 'NGINX', 'PHP-FPM', 'WordPress', 'MariaDB', 'UFW'],
    live: '',
    github: '',
  },
  {
    id: 'opslens',
    title: 'OpsLens - LLM-Powered Incident Triage Copilot',
    year: '2026',
    type: 'AIOps / Incident Analysis',
    description:
      'Built a local-first AIOps system for analyzing synthetic CloudWatch-style incidents, implemented feature extraction with rule-based and LLM-based incident analysis, generated structured reports with severity estimation and root-cause candidates, and exposed the workflow through FastAPI with S3-compatible report storage.',
    tags: ['LLM Ops', 'FastAPI', 'AIOps'],
    stack: ['FastAPI', 'Ollama', 'Python', 'S3', 'CloudWatch-style Data', 'Docker'],
    live: '',
    github: '',
  },
];
