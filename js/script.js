/* ========================================================================
   1. PORTFOLIO DATA MODELS
   ======================================================================== */
const STACK_NODES = [
    { id: 'html', name: 'HTML', cat: 'FRONTEND & MOBILE', exp: '8 YRS', pct: 99, usage: 'Semantic WCAG AAA & SEO Markup', icon: '<polygon points="4,3 20,3 18.5,19 12,21 5.5,19"/><path d="M8.5 8h7l-.3 3.5H9.2l.3 3.5L12 16l2.5-1 .3-2"/>' },
    { id: 'css', name: 'CSS', cat: 'FRONTEND & MOBILE', exp: '8 YRS', pct: 98, usage: 'Fluid Grid, Tokens & Keyframes', icon: '<polygon points="4,3 20,3 18.5,19 12,21 5.5,19"/><path d="M8 8h8l-.4 3.5H9.5m6 0L15 15.5 12 16.5l-3-1-.2-2"/>' },
    { id: 'javascript', name: 'JavaScript', cat: 'FRONTEND & MOBILE', exp: '8 YRS', pct: 98, usage: 'ES2026 Async, Canvas & DOM', icon: '<rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M10 9v5.5a1.5 1.5 0 0 1-3 0M13.5 14.8c.5.7 1.3 1 2.1.9.9-.1 1.4-.7 1.3-1.4-.1-.8-.9-1-1.9-1.3-.9-.3-1.5-.7-1.4-1.5.1-.8.8-1.3 1.7-1.3.7 0 1.3.3 1.7.8"/>' },
    { id: 'react', name: 'React', cat: 'FRONTEND & MOBILE', exp: '8 YRS', pct: 98, usage: 'Used in Kinetic OS, Trace & 18 apps', icon: '<circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(-30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(90 12 12)"/>' },
    { id: 'nextjs', name: 'Next.js', cat: 'FRONTEND & MOBILE', exp: '6 YRS', pct: 96, usage: 'Hybrid SSR & Edge App Router', icon: '<circle cx="12" cy="12" r="9"/><path d="M9 15V9l6.5 8M15 9v5"/>' },
    { id: 'flutter', name: 'Flutter', cat: 'FRONTEND & MOBILE', exp: '4 YRS', pct: 92, usage: 'Cross-Platform 60fps Mobile Apps', icon: '<polygon points="14,3 5,12 7.8,14.8 19.6,3"/><polygon points="14,11.5 9.2,16.3 14,21 19.6,21 14.8,16.3 19.6,11.5"/>' },
    { id: 'swiftui', name: 'SwiftUI', cat: 'FRONTEND & MOBILE', exp: '4 YRS', pct: 90, usage: 'Declarative iOS & macOS Interfaces', icon: '<path d="M19.5 16.5c-2.2 2.5-6 3.5-9.8 2-3.4-1.3-5.7-4.4-6.2-7.8 2.2 2 5.2 3.1 8 2.8-2.8-2.3-4.6-5.4-5-8.5 2.6 2.8 5.8 4.8 9.2 5.6-.4-2.1-1.3-4-2.6-5.6 3.6 2 6.2 5.6 6.4 9.8.1.6 0 1.2 0 1.7z"/>' },

    { id: 'nodejs', name: 'Node.js', cat: 'BACKEND & DATA', exp: '8 YRS', pct: 95, usage: 'Low-Latency Event Pipelines', icon: '<polygon points="12,2.8 20,7.4 20,16.6 12,21.2 4,16.6 4,7.4"/><path d="M9.5 14.5v-5l5 5v-5"/>' },
    { id: 'python', name: 'Python', cat: 'BACKEND & DATA', exp: '7 YRS', pct: 94, usage: 'FastAPI Services & Automation', icon: '<path d="M12 3c-3 0-3 1.4-3 3v2h6v1H7c-2 0-3 1.3-3 3.5S5 16 7 16h1.5v-2.2c0-1.6 1.3-2.8 3-2.8h4c1.4 0 2.5-1.1 2.5-2.5V6c0-1.6-1.2-3-3-3h-3z"/><circle cx="10.2" cy="5.5" r="0.7"/><path d="M12 21c3 0 3-1.4 3-3v-2H9v-1h8c2 0 3-1.3 3-3.5S19 8 17 8h-1.5v2.2c0-1.6-1.3 2.8-3 2.8h-4C7.1 13 6 14.1 6 15.5V18c0 1.6 1.2 3 3 3h3z"/><circle cx="13.8" cy="18.5" r="0.7"/>' },
    { id: 'php', name: 'PHP', cat: 'BACKEND & DATA', exp: '7 YRS', pct: 93, usage: 'Laravel REST APIs & Web Backends', icon: '<ellipse cx="12" cy="12" rx="9.5" ry="5.5"/><path d="M6.2 14V9.8h1.9a1.3 1.3 0 0 1 0 2.6H6.2M10.8 14V8.5M10.8 11.2h1.6c.7 0 1.2.5 1.2 1.2V14M15.4 14V9.8h1.9a1.3 1.3 0 0 1 0 2.6h-1.9"/>' },
    { id: 'postgres', name: 'PostgreSQL', cat: 'BACKEND & DATA', exp: '7 YRS', pct: 93, usage: 'Partitioned Time-Series & CRDTs', icon: '<ellipse cx="12" cy="6" rx="7" ry="2.8"/><path d="M5 6v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6M5 12v6c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-6"/>' },
    { id: 'mysql', name: 'MySQL', cat: 'BACKEND & DATA', exp: '7 YRS', pct: 94, usage: 'Relational Schemas & Query Tuning', icon: '<ellipse cx="12" cy="5.5" rx="6.5" ry="2.5"/><path d="M5.5 5.5v13c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5v-13M5.5 10c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5M5.5 14.5c0 1.4 2.9 2.5 6.5 2.5s6.5-1.1 6.5-2.5"/>' },
    { id: 'sqlserver', name: 'SQL Server', cat: 'BACKEND & DATA', exp: '6 YRS', pct: 91, usage: 'Enterprise T-SQL & Stored Procs', icon: '<rect x="4" y="4" width="16" height="4.5" rx="1.2"/><rect x="4" y="10" width="16" height="4.5" rx="1.2"/><rect x="4" y="16" width="16" height="4.5" rx="1.2"/><circle cx="7.5" cy="6.25" r="0.8"/><circle cx="7.5" cy="12.25" r="0.8"/><circle cx="7.5" cy="18.25" r="0.8"/>' },
    { id: 'firebase', name: 'Firebase', cat: 'BACKEND & DATA', exp: '6 YRS', pct: 95, usage: 'Realtime Firestore, Auth & Hosting', icon: '<path d="M6.5 17.5L9 4.5l3.2 5.8L15.8 6l2.2 11.5L12 20.8l-5.5-3.3z"/><path d="M6.5 17.5L15.8 6"/>' },
    { id: 'vercel', name: 'Vercel', cat: 'BACKEND & DATA', exp: '6 YRS', pct: 95, usage: 'Global Edge Compute & Telemetry', icon: '<polygon points="12,4 21,19.5 3,19.5"/>' },

    { id: 'figma', name: 'Figma', cat: 'DESIGN & INFRA', exp: '7 YRS', pct: 95, usage: 'Token Compilers & UI Kits', icon: '<path d="M9.5 3.5h2.5v5H9.5a2.5 2.5 0 0 1 0-5zM12 3.5h2.5a2.5 2.5 0 0 1 0 5H12v-5zM9.5 8.5H12v5H9.5a2.5 2.5 0 0 1 0-5zM14.5 8.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM9.5 13.5H12V16a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1 2.5-2.5z"/>' },
    { id: 'canva', name: 'Canva', cat: 'DESIGN & INFRA', exp: '6 YRS', pct: 94, usage: 'Brand Decks & Rapid Visual Assets', icon: '<circle cx="12" cy="12" r="9"/><path d="M14.8 9.2a3.8 3.8 0 1 0 0 5.6"/>' },
    { id: 'photoshop', name: 'Adobe Photoshop', cat: 'DESIGN & INFRA', exp: '8 YRS', pct: 95, usage: 'Photo Compositing & Retouching', icon: '<rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M7.5 15V9h2.2a1.8 1.8 0 0 1 0 3.6H7.5M16.2 11.4c-.4-.5-1-.7-1.6-.6-.7.1-1.1.5-1 1 .1.6.7.8 1.5 1 .8.2 1.3.6 1.2 1.3-.1.7-.7 1.1-1.5 1.1-.7 0-1.2-.2-1.6-.7"/>' },
    { id: 'git', name: 'Git', cat: 'DESIGN & INFRA', exp: '8 YRS', pct: 98, usage: 'Monorepo Governance & Release CI', icon: '<circle cx="6.5" cy="6.5" r="2"/><circle cx="17.5" cy="6.5" r="2"/><circle cx="6.5" cy="17.5" r="2"/><path d="M6.5 8.5v7M8.5 6.5h4.5c1.5 0 2.5 1 2.5 2.5v1.5"/>' },
    { id: 'vscode', name: 'VS Code', cat: 'DESIGN & INFRA', exp: '8 YRS', pct: 97, usage: 'Custom AST & LSP Extensions', icon: '<path d="M16.5 3.5L7.5 12l9 8.5 3.5-1.8V5.3L16.5 3.5zM4 8.2l3.5 3.8L4 15.8"/>' }
];

const PROJECTS = [
    {
        code: '01',
        title: 'KAPEHUB',
        cat: 'SPATIAL / WEBGL',
        year: '',
        subtitle: 'UI/UX — Mobile Application',
        thumb: 'assets/project/kapehub/kapehub.png',
        fallbackThumb: 'https://placehold.co/800x500/0d0d10/fafafa?text=01+%2F%2F+KINETIC+OS',
        screenshots: [
            {
                src: 'assets/project/kapehub/kapehub.png',
                fallback: 'https://placehold.co/800x500/0d0d10/fafafa?text=01+%2F%2F+SPATIAL+CANVAS+ENGINE',
                label: 'Spatial Canvas Engine'
            },
            {
                src: 'assets/project/kapehub/kapehub1.jpg',
                fallback: 'https://placehold.co/800x500/141418/fafafa?text=02+%2F%2F+CRDT+MULTIPLAYER+SYNC',
                label: 'CRDT Multiplayer Sync'
            },
            {
                src: 'assets/project/kapehub/kapehub2.png',
                fallback: 'https://placehold.co/800x500/09090b/fafafa?text=03+%2F%2F+120FPS+WEBGL2+PIPELINE',
                label: '120fps WebGL2 Pipeline'
            }
        ],
        metrics: [
            { label: 'FRAME TIME', value: '3.6 ms' },
            { label: 'LIVE OBJECTS', value: '75,000+' },
            { label: 'SYNC LATENCY', value: '12 ms' }
        ],
        breakdown: '— is a full-featured coffee ordering mobile app built with UI/UX from Figma and converted into SwiftUI. The goal was to design an end-to-end experience from browsing a curated menu to seamlessly placing an order while keeping the interface minimal and elegant. Features include a dashboard menu, a favourites system, cart management, and a smooth animated checkout flow. The design system was built in Figma first, then implemented natively in SwiftUI.',
        stack: ['SwiftUI', 'UI/UX Design', 'Mobile'],
        live: 'https://example.com',
        repo: 'https://github.com'
    },
    {
        code: '02',
        title: 'SLEEPWISE MONITORING',
        cat: 'DESIGN INFRA',
        year: '',
        subtitle: 'Web & Mobile — Sleep Monitoring System',
        thumb: 'assets/project/sleepwise/Sleepwise1.png',
        fallbackThumb: 'https://placehold.co/800x500/0d0d10/fafafa?text=02+%2F%2F+MONOLITH+STUDIO',
        screenshots: [
            {
                src: 'assets/project/sleepwise/Sleepwise1.png',
                fallback: 'https://placehold.co/800x500/0d0d10/fafafa?text=01+%2F%2F+COMPONENT+TOKENS',
                label: 'Component Tokens'
            },
            {
                src: 'assets/project/sleepwise/Sleepwise2.png',
                fallback: 'https://placehold.co/800x500/141418/fafafa?text=02+%2F%2F+DARK+MODE+MATRIX',
                label: 'Dark Mode Matrix'
            },
            {
                src: 'assets/project/sleepwise/Sleepwise3.jpg',
                fallback: 'https://placehold.co/800x500/09090b/fafafa?text=03+%2F%2F+ACCESSIBILITY+AUDIT',
                label: 'Accessibility Audit'
            },
            {
                src: 'assets/project/sleepwise/Sleepwise4.jpg',
                fallback: 'https://placehold.co/800x500/0d0d10/fafafa?text=04+%2F%2F+DEVICE+ENCLOSURE+DESIGN',
                label: 'Device Enclosure Design'
            },
            {
                src: 'assets/project/sleepwise/Sleepwise5.jpg',
                fallback: 'https://placehold.co/800x500/141418/fafafa?text=05+%2F%2F+COMPONENT+LAYOUT',
                label: 'Component Layout'
            },
            {
                src: 'assets/project/sleepwise/Sleepwise6.jpg',
                fallback: 'https://placehold.co/800x500/09090b/fafafa?text=06+%2F%2F+MONITORING+PROTOTYPE',
                label: 'Monitoring Prototype'
            }
        ],
        metrics: [
            { label: 'COMPONENTS', value: '68 CORE' },
            { label: 'A11Y AUDIT', value: 'WCAG AAA' },
            { label: 'CORE BUNDLE', value: '8.9 KB' }
        ],
        breakdown: '— is a smart sleep tracking system that monitors sleep patterns, heart rate, body movement, and snoring to identify potential sleep irregularities. It provides useful insights into sleeping behavior through a user-friendly interface, helping users better understand their sleep quality and develop healthier sleeping habits.',
        stack: ['Python', 'Raspberry Pico', 'Javascript', 'CSS'],
        live: 'https://example.com',
        repo: 'https://github.com'
    },
    {
        code: '03',
        title: 'SECURITY AWARENESS',
        cat: 'SYSTEMS / OS',
        year: '',
        subtitle: 'ISMS AWARENESS CAMPAIGN POSTERS',
        thumb: 'assets/project/poster/Poster1.png',
        fallbackThumb: 'https://placehold.co/800x500/0d0d10/fafafa?text=03+%2F%2F+AETHER+ENGINE',
        screenshots: [
            {
                src: 'assets/project/poster/Poster1.png',
                fallback: 'https://placehold.co/800x500/0d0d10/fafafa?text=01+%2F%2F+FLAMEGRAPH+SCRUBBER',
                label: 'Flamegraph Scrubber'
            },
            {
                src: 'assets/project/poster/Poster2.png',
                fallback: 'https://placehold.co/800x500/141418/fafafa?text=02+%2F%2F+DISTRIBUTED+TRACE+LOG',
                label: 'Distributed Trace Log'
            },
            {
                src: 'assets/project/poster/Poster3.jpg',
                fallback: 'https://placehold.co/800x500/09090b/fafafa?text=03+%2F%2F+P99+LATENCY+HEATMAP',
                label: 'P99 Latency Heatmap'
            },
            {
                src: 'assets/project/poster/Poster4.png',
                fallback: 'https://placehold.co/800x500/09090b/fafafa?text=03+%2F%2F+P99+LATENCY+HEATMAP',
                label: 'P99 Latency Heatmap'
            }
        ],
        metrics: [
            { label: 'THROUGHPUT', value: '1.6M/s' },
            { label: 'P99 QUERY', value: '24 ms' },
            { label: 'LIGHTHOUSE', value: '100 / 100' }
        ],
        breakdown: '— A visual communication campaign designed to raise awareness of common cybersecurity threats in an approachable, non-technical way. The work included poster design, social media assets, and informational infographics.',
        stack: ['Graphics Design', 'Campaign Poster', 'Cybersecurity Awareness'],
        live: 'https://example.com',
        repo: 'https://github.com'
    },
    {
        code: '04',
        title: 'LIBRARY PORTAL',
        cat: 'UI/UX / MOBILE APPLICATION',
        year: '',
        subtitle: 'UI/UX — Mobile Application',
        thumb: 'assets/project/library/Library.png',
        fallbackThumb: 'https://placehold.co/800x500/0d0d10/fafafa?text=04+%2F%2F+NULL+PROTOCOL',
        screenshots: [
            {
                src: 'assets/project/library/Library.png',
                fallback: 'https://placehold.co/800x500/0d0d10/fafafa?text=01+%2F%2F+COMMAND+PALETTE+UI',
                label: 'Command Palette UI'
            },
            {
                src: 'assets/project/library/Library1.png',
                fallback: 'https://placehold.co/800x500/141418/fafafa?text=02+%2F%2F+SHA-256+KEY+VAULT',
                label: 'SHA-256 Key Vault'
            },
            {
                src: 'assets/thumbnail-proj/project4-shot3.jpg',
                fallback: 'https://placehold.co/800x500/09090b/fafafa?text=03+%2F%2F+EDGE+NODE+TOPOLOGY',
                label: 'Edge Node Topology'
            }
        ],
        metrics: [
            { label: 'EDGE TTFB', value: '16 ms' },
            { label: 'VERIFY OPS', value: '45k/sec' },
            { label: 'UPTIME SLA', value: '99.99%' }
        ],
        breakdown: '— is a digital library management system that enables users to browse book collections, check availability and reservation status, and request book loans with specified borrowing and return dates. It also provides user and admin interfaces to streamline book reservations, borrowing records, and library transactions.',
        stack: ['Figma', 'UI/UX Design', 'Mobile'],
        live: 'https://example.com',
        repo: 'https://github.com'
    },
    {
        code: '05',
        title: 'VECTRA CAD',
        cat: 'SPATIAL / WEBGL',
        year: '',
        subtitle: 'Browser-Native Parametric Industrial Geometry Modeler',
        thumb: 'assets/thumbnail-proj/project5-thumb.jpg',
        fallbackThumb: 'https://placehold.co/800x500/0d0d10/fafafa?text=05+%2F%2F+VECTRA+CAD',
        screenshots: [
            {
                src: 'assets/thumbnail-proj/project5-shot1.jpg',
                fallback: 'https://placehold.co/800x500/0d0d10/fafafa?text=01+%2F%2F+PARAMETRIC+MESH+VIEW',
                label: 'Parametric Mesh View'
            },
            {
                src: 'assets/thumbnail-proj/project5-shot2.jpg',
                fallback: 'https://placehold.co/800x500/141418/fafafa?text=02+%2F%2F+GLSL+WIREFRAME+SHADER',
                label: 'GLSL Wireframe Shader'
            },
            {
                src: 'assets/thumbnail-proj/project5-shot3.jpg',
                fallback: 'https://placehold.co/800x500/09090b/fafafa?text=03+%2F%2F+WASM+BOOLEAN+KERNEL',
                label: 'WASM Boolean Kernel'
            }
        ],
        metrics: [
            { label: 'POLYGON CAP', value: '2.4M TRI' },
            { label: 'EXPORT FORMAT', value: 'STEP / GLTF' },
            { label: 'COLD START', value: '410 ms' }
        ],
        breakdown: 'Combined WebAssembly boolean mesh operations with custom GLSL wireframe/studio shaders to bring desktop-grade parametric CAD precision directly into the browser.',
        stack: ['Figma', 'UI/UX Design', 'Mobile'],
        live: 'https://example.com',
        repo: 'https://github.com'
    }
];

const CAREER_LEDGER = [
    {
        period: '2026 · 520 HRS INTERNSHIP',
        role: 'IT/Web Developer',
        org: 'MISD DEPT.',
        location: 'PASAY · F2F',
        metric: 'Philippines Economic Zone Authority (PEZA)',
        summary: 'Building digital tools, supporting technology initiatives, and creating clean user-focused digital experiences across the organisation.',
        logs: [
            'Creating and designing a sets of visual graphic poster about ISMS Awareness Campaign.',
            'Troubleshooting, fixing pc’s, restore point, checking for updates, clearing files, etc.',
            'Migration, Enhancing and Designing a Website.'
        ],
        photos: [
            {
                src: 'assets/intern/peza1.jpg',
                fallback: 'https://placehold.co/900x560/0d0d10/fafafa?text=01+%2F%2F+DEVELOPMENT+WORKSTATION',
                title: 'Philippines Economic Zone Authority (PEZA)',
                desc: 'Building modular frontend components and testing responsive layouts during sprint week.',
                date: 'PASAY'
            },
            {
                src: 'assets/intern/peza2.jpg',
                fallback: 'https://placehold.co/900x560/141418/fafafa?text=02+%2F%2F+DESIGN+SYSTEM+REVIEW',
                title: 'Design System & Code Review Session',
                desc: 'Walkthrough of Figma-to-code component architecture with senior mentors.',
                date: 'WEEK 08 · HYBRID'
            },
            {
                src: 'assets/intern/peza3.jpg',
                fallback: 'https://placehold.co/900x560/09090b/fafafa?text=03+%2F%2F+FINAL+CAPSTONE+DEMO',
                title: 'Final Internship Demo & Presentation',
                desc: 'Presenting shipped production modules and performance benchmarks to the engineering team.',
                date: 'WEEK 12 · COMPLETION'
            }
        ]
    }
];

const EDUCATION_JOURNEY = [
    {
        period: '2022 — 2026',
        degree: 'B.S. in Information Technology',
        institution: 'Our Lady of Fatima University',
        location: 'SINGAPORE · SG',
        badge: 'Valenzuela City',
        summary: 'Specialized in Human-Computer Interaction, Distributed Systems, and Real-Time Computer Graphics.',
        highlights: [
            'Undergraduate Thesis: "Zero-Latency Spatial Graph Rendering via Instanced WebGL2 Shaders" — Awarded Best Computing Thesis.',
            'Lead Frontend Architect for the University Systems & Software Engineering Guild (2016–2018).',
            'Dean’s Honor List across 8 consecutive semesters.'
        ]
    },
    {
        period: '2021-2022',
        degree: 'BS in Architecture',
        institution: 'Technological Institute of the Philippines',
        location: 'SINGAPORE · SG',
        badge: 'Quezon City',
        summary: 'Researched tangible interfaces, algorithmic Swiss typography grids, and low-latency collaborative canvases.',
        highlights: [
            'Co-authored a workshop paper on deterministic UI state machines and micro-interaction physics.',
            'Prototyped tactile multi-touch CAD wireframing tools with sub-16ms frame execution.'
        ]
    },
    {
        period: '2019 — 2021',
        degree: 'ABM',
        institution: 'Lawang Bato Senior High School',
        location: 'QUEZON CITY · PH',
        badge: 'Valenzuela City',
        summary: 'Foundational training in discrete mathematics, algorithmic problem-solving, and C/C++ systems programming.',
        highlights: [
            'National Olympiad in Informatics finalist and regional collegiate programming competitor.',
            'Chief Layout & Systems Editor for the student science publication.'
        ]
    },
    {
        period: '2015 — 2019',
        degree: 'Junior High School',
        institution: 'Lawang Bato High School',
        location: 'QUEZON CITY · PH',
        badge: 'Valenzuela City',
        summary: 'Foundational training in discrete mathematics, algorithmic problem-solving, and C/C++ systems programming.',
        highlights: [
            'National Olympiad in Informatics finalist and regional collegiate programming competitor.',
            'Chief Layout & Systems Editor for the student science publication.'
        ]
    },
    {
        period: '2009 — 2015',
        degree: 'Elementary School',
        institution: 'Lawang Bato Elemntary School',
        location: 'QUEZON CITY · PH',
        badge: 'Valenzuela City',
        summary: 'Foundational training in discrete mathematics, algorithmic problem-solving, and C/C++ systems programming.',
        highlights: [
            'National Olympiad in Informatics finalist and regional collegiate programming competitor.',
            'Chief Layout & Systems Editor for the student science publication.'
        ]
    }
];

const COLLEGE_CERT_ICON = '<path d="m2 9 10-5 10 5-10 5-10-5z"/><path d="M6 11v5c3.5 2.5 8.5 2.5 12 0v-5"/><path d="M22 9v6"/>';

const CERT_VAULT = [
    {
        id: 'CISCO-CCNA-2025-9104',
        issuer: 'CISCO',
        title: 'Cisco Certified Support Technician Cybersecurity (CCST)',
        date: 'DEC 2025',
        featured: true,
        icon: '<path d="M4 15v-2M7.2 15v-4.5M10.4 15V8M13.6 15V8M16.8 15v-4.5M20 15v-2"/><path d="M5.5 18.5c4.2 1.8 8.8 1.8 13 0"/>',
        sha: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        summary: 'Validates foundational enterprise routing, switching, IP connectivity, network security fundamentals, and automated network programmability.'
    },
    {
        id: 'LSS-BB-2025-5521',
        issuer: 'LEAN SIX SIGMA INSTITUTE',
        title: 'Lean Six Sigma Green Belt Certification',
        date: 'NOV 2025',
        featured: true,
        icon: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5a4.5 4.5 0 1 0 4.5 4.5H20"/><path d="M9.5 12h5"/>',
        sha: '4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a',
        summary: 'Certifies advanced DMAIC methodology mastery, statistical process control, root-cause elimination, and cross-functional workflow optimization.'
    },
    {
        id: 'PY-PCPP-2025-3089',
        issuer: 'CERTIPORT',
        title: 'Information Technology Specialist - Python (ITS-P)',
        date: 'SEP 2025',
        featured: true,
        icon: '<path d="M12 3c-3 0-3 1.4-3 3v2h6v1H7c-2 0-3 1.3-3 3.5S5 16 7 16h1.5v-2.2c0-1.6 1.3-2.8 3-2.8h4c1.4 0 2.5-1.1 2.5-2.5V6c0-1.6-1.2-3-3-3h-3z"/><circle cx="10.2" cy="5.5" r="0.7"/><path d="M12 21c3 0 3-1.4 3-3v-2H9v-1h8c2 0 3-1.3 3-3.5S19 8 17 8h-1.5v2.2c0-1.6-1.3 2.8-3 2.8h-4C7.1 13 6 14.1 6 15.5V18c0 1.6 1.2 3 3 3h3z"/><circle cx="13.8" cy="18.5" r="0.7"/>',
        sha: 'ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d',
        summary: 'Validates object-oriented Python architecture, asynchronous concurrency, data structures, and automated testing pipelines.'
    },
    {
        id: 'CISCO-CYBER-2025-7412',
        issuer: 'CISCO',
        title: 'Cisco: Introduction to Cybersecurity',
        date: 'AUG 2025',
        featured: true,
        icon: '<path d="M4 15v-2M7.2 15v-4.5M10.4 15V8M13.6 15V8M16.8 15v-4.5M20 15v-2"/><path d="M5.5 18.5c4.2 1.8 8.8 1.8 13 0"/>',
        sha: '7902699be42c8a8e46fbbb4501726517e86b22c56a189f7625a6da49081b2451',
        summary: 'Certifies security operations center (SOC) monitoring, threat telemetry analysis, incident response, and network intrusion defense.'
    },
    {
        id: 'LSS-GB-2025-1108',
        issuer: 'LEAN SIX SIGMA INSTITUTE',
        title: 'Lean Six Sigma Yellow Belt Certification',
        date: 'JUN 2025',
        featured: true,
        icon: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5a4.5 4.5 0 1 0 4.5 4.5H20"/><path d="M9.5 12h5"/>',
        sha: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
        summary: 'Demonstrates applied Lean waste reduction, value-stream mapping, Kaizen continuous improvement, and data-driven quality assurance.'
    },
    {
        id: 'NET-ENG-2025-4490',
        issuer: 'CERTIPORT',
        title: 'IT Information Technology Specialist: Networking',
        date: 'MAY 2025',
        featured: true,
        icon: '<circle cx="12" cy="5.5" r="2.2"/><circle cx="5.5" cy="18" r="2.2"/><circle cx="18.5" cy="18" r="2.2"/><path d="M12 7.7v4.3M12 12l-5.2 4.3M12 12l5.2 4.3"/>',
        sha: '2c26b46b68ffc68ff99b453c1d30413413422d706483bfa0f98a5e886266e7ae',
        summary: 'Validates multi-subnet topology design, VLAN segmentation, DNS/BGP routing protocols, and high-availability network troubleshooting.'
    },
    {
        id: 'CISCO-DEVNET-2024-8823',
        issuer: 'CISCO',
        title: 'Cisco: Networking Devices and Initial Configuration',
        date: 'OCT 2024',
        featured: true,
        icon: '<path d="M4 15v-2M7.2 15v-4.5M10.4 15V8M13.6 15V8M16.8 15v-4.5M20 15v-2"/><path d="M5.5 18.5c4.2 1.8 8.8 1.8 13 0"/>',
        sha: '4e07408562bedb8b60ce05c1decfe3ad16b72230967de01f640b7e4729b49fce',
        summary: 'Certifies software-defined networking, REST API automation, infrastructure-as-code workflows, and Cisco platform programmability.'
    },
    {
        id: 'LSS-YB-2024-6172',
        issuer: 'LEAN SIX SIGMA INSTITUTE',
        title: 'Lean Six Sigma White Belt Certification',
        date: 'AUG 2024',
        featured: true,
        icon: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5a4.5 4.5 0 1 0 4.5 4.5H20"/><path d="M9.5 12h5"/>',
        sha: '6b86b273ff34fce19d6b804eff5a3f5747ada4eaa22f1d49c01e52ddb7875b4b',
        summary: 'Validates core Lean principles, SIPOC process mapping, defect prevention, and structured problem-solving across delivery teams.'
    },
    {
        id: 'CISCO-NETACAD-2024-3319',
        issuer: 'CISCO',
        title: 'Cisco: Networking Devices and Basic Configuration',
        date: 'JUL 2024',
        featured: false,
        icon: '<path d="M4 15v-2M7.2 15v-4.5M10.4 15V8M13.6 15V8M16.8 15v-4.5M20 15v-2"/><path d="M5.5 18.5c4.2 1.8 8.8 1.8 13 0"/>',
        sha: '8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4',
        summary: 'Certifies hands-on configuration of enterprise VLANs, inter-VLAN routing, STP redundancy, and secure wireless LAN controllers.'
    },
    {
        id: 'GOOG-GENAI-2025-1108',
        issuer: 'OLFU-CCS',
        title: 'Al Imperatives and Risk, Quantum Computing, and Automated Business and Multimedia Augmentation',
        date: 'APR 2025',
        featured: false,
        icon: '<path d="M19.5 12.2c0-.6-.1-1.1-.2-1.7H12v3.3h4.2c-.2 1-.8 1.9-1.7 2.5v2.1h2.7c1.6-1.5 2.3-3.6 2.3-6.2z"/><path d="M12 20c2.3 0 4.2-.8 5.6-2.1l-2.7-2.1c-.8.5-1.7.8-2.9.8-2.2 0-4.1-1.5-4.8-3.5H4.4v2.2C5.8 18.1 8.7 20 12 20z"/><path d="M7.2 13.1c-.2-.5-.3-1.1-.3-1.6s.1-1.1.3-1.6V7.7H4.4C3.8 8.9 3.5 10.4 3.5 12s.3 3.1.9 4.3l2.8-2.2z"/><path d="M12 6.8c1.2 0 2.4.4 3.2 1.3l2.4-2.4C16.2 4.3 14.3 3.5 12 3.5c-3.3 0-6.2 1.9-7.6 4.7l2.8 2.2c.7-2 2.6-3.6 4.8-3.6z"/>',
        sha: '315f5bdb76d078c43b8ac0064e4a0164612b1fce77c869345bfc94c75894edd3',
        summary: 'Demonstrates strategic and architectural command of enterprise generative AI workflows, foundation model grounding, and safe deployment.'
    },
    {
        id: 'AWS-SAP-2024-7745',
        issuer: 'OLFU-CCS',
        title: 'Al Trust, Risk and Security Management and Sustainable Technology',
        date: 'AUG 2024',
        featured: false,
        icon: '<path d="M4 15.5c4.5 3 11.5 3 16 0"/><path d="M18.5 13.5l2 1.8-1.5 2.2"/><path d="M7.5 11V7.5l4.5-2.5 4.5 2.5V11"/>',
        sha: '2c624232cdd221771294dfbb310aca000a0df6ac8b66b696d90ef06fdefb64a3',
        summary: 'Validates principal-level architectural proficiency in fault-tolerant, multi-region distributed cloud infrastructure and zero-trust security.'
    },
    {
        id: 'FIGMA-DS-2024-5109',
        issuer: 'OLFU-CCS',
        title: 'Improving Communication Skills and Learning Artificial Intelligence',
        date: 'JUN 2024',
        featured: false,
        icon: '<path d="M9.5 3.5h2.5v5H9.5a2.5 2.5 0 0 1 0-5zM12 3.5h2.5a2.5 2.5 0 0 1 0 5H12v-5zM9.5 8.5H12v5H9.5a2.5 2.5 0 0 1 0-5zM14.5 8.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM9.5 13.5H12V16a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1 2.5-2.5z"/>',
        sha: '19581e27de7ced00ff1ce50b2047e7a567c76b1cbaebabe5ef03f7c3017bb5b7',
        summary: 'Certifies multi-mode token governance, automated Figma REST API pipelines, and cross-platform UI parity.'
    },
    {
        id: 'MS-DP900-2024-9930',
        issuer: 'OLFU-CCS',
        title: 'Unlocking Potential: AI Risk Management and Cloud Platforms',
        date: 'MAR 2024',
        featured: false,
        icon: '<rect x="4" y="4" width="7" height="7"/><rect x="13" y="4" width="7" height="7"/><rect x="4" y="13" width="7" height="7"/><rect x="13" y="13" width="7" height="7"/>',
        sha: '4a44dc15364204a80fe80e9039455cc1608281820fe2b24f1e5233ade6af1dd5',
        summary: 'Validates relational data modeling, high-availability SQL Server indexing, and cloud analytical storage pipelines.'
    },
    {
        id: 'APPLE-SWIFT-2023-6204',
        issuer: 'OLFU-CCS',
        title: 'Empowering Industries: Sustainable And Industry Cloud Platforms',
        date: 'DEC 2023',
        featured: false,
        icon: '<rect x="5" y="3.5" width="14" height="17" rx="3"/><path d="M10 17.5h4"/>',
        sha: '4fc82b26aecb47d2868c4efbe3581732a3e7cbcc6c2efb32062c08170a05eeb8',
        summary: 'Certifies declarative SwiftUI view lifecycles, fluid gesture physics, and native iOS/macOS interface craft.'
    },
    {
        id: 'GOOGLE-UX-2023-4187',
        issuer: 'OLFU-CCS',
        title: 'Empowering Industries: Sustainable And Industry Cloud Platforms',
        date: 'AUG 2023',
        featured: false,
        icon: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M8.5 9.5v10"/>',
        sha: '6b51d431df5d7f141cbececcf79edf3dd861c3b4069f0b11661a3eefacbba918',
        summary: 'Recognizes end-to-end user research, wireframing, usability testing, and Swiss typographic grid systems.'
    }
];

/* ========================================================================
   5. SECTION 01: TWO-PICTURE DELAYED PIECE-BY-PIECE MOSAIC DISSOLVE
   ======================================================================== */
// Preview URLs active so you can visualize the transition immediately.
// Replace these two paths with your own files (e.g. 'assets/profile/front-picture.jpg' & 'assets/profile/my-picture.jpg'):
const ABOUT_FIRST_PICTURE_PATH = 'assets/profile/yuta1.jpg';
const ABOUT_MY_PICTURE_PATH = 'assets/profile/profile.jpg';

const aboutPortraitStage = document.getElementById('about-portrait-stage');
const aboutPortraitImg = document.getElementById('about-portrait-img');
const aboutFrontImg = document.getElementById('about-front-img');
const loupeCanvas = document.getElementById('xray-loupe-canvas');

let showingSecondPortrait = false;
let portraitDelayTimer = null;
let mosaicTiles = [];
let mosaicTransitionStart = 0;
let mosaicAnimating = false;
let frontCoverBuffer = null;

if (aboutFrontImg && ABOUT_FIRST_PICTURE_PATH) {
    aboutFrontImg.src = ABOUT_FIRST_PICTURE_PATH;
}
if (aboutPortraitImg && ABOUT_MY_PICTURE_PATH) {
    aboutPortraitImg.src = ABOUT_MY_PICTURE_PATH;
}

function buildFrontCoverBuffer() {
    if (!loupeCanvas || !aboutFrontImg || !aboutFrontImg.complete || !aboutFrontImg.naturalWidth) return false;
    const w = loupeCanvas.width;
    const h = loupeCanvas.height;
    const off = document.createElement('canvas');
    off.width = w;
    off.height = h;
    const octx = off.getContext('2d');

    // Cover-fit crop matching CSS object-fit: cover
    const iw = aboutFrontImg.naturalWidth;
    const ih = aboutFrontImg.naturalHeight;
    const scale = Math.max(w / iw, h / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (w - dw) * 0.5;
    const dy = (h - dh) * 0.5;

    try {
        octx.drawImage(aboutFrontImg, dx, dy, dw, dh);
        frontCoverBuffer = off;
        return true;
    } catch (err) {
        frontCoverBuffer = null;
        return false;
    }
}

function initMosaicTiles() {
    if (!loupeCanvas) return;
    const w = loupeCanvas.width;
    const h = loupeCanvas.height;
    const renderScale = Math.min(window.devicePixelRatio || 1, 2);
    const cols = 12;
    const rows = 14;
    const tw = w / cols;
    const th = h / rows;

    mosaicTiles = [];
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            // Diagonal cascade + organic jitter so pieces dissolve one by one
            const diagOrder = (c / cols) * 0.55 + (r / rows) * 0.45;
            const jitter = (Math.random() - 0.5) * 0.24;
            const delayNorm = Math.max(0, Math.min(0.82, diagOrder + jitter));

            mosaicTiles.push({
                x: c * tw,
                y: r * th,
                w: tw,
                h: th,
                delay: delayNorm * 1350,
                duration: 520 + Math.random() * 260,
                driftX: (Math.random() - 0.35) * 14 * renderScale,
                driftY: (-6 - Math.random() * 12) * renderScale,
                rot: (Math.random() - 0.5) * 0.28
            });
        }
    }
}

function resizePortraitCanvas() {
    if (!loupeCanvas || !aboutPortraitStage) return;
    const rect = aboutPortraitStage.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.round(rect.width * pixelRatio);
    const height = Math.round(rect.height * pixelRatio);
    if (!width || !height) return;

    if (loupeCanvas.width !== width || loupeCanvas.height !== height) {
        loupeCanvas.width = width;
        loupeCanvas.height = height;
    }

    if (aboutFrontImg && aboutFrontImg.complete && aboutFrontImg.naturalWidth) {
        buildFrontCoverBuffer();
        initMosaicTiles();
    }
}

if (aboutFrontImg) {
    aboutFrontImg.addEventListener('load', () => {
        resizePortraitCanvas();
    });
}
resizePortraitCanvas();
window.addEventListener('resize', resizePortraitCanvas);

function togglePortraitTransition() {
    clearTimeout(portraitDelayTimer);
    const statusLabel = document.getElementById('loupe-biometric');
    if (statusLabel) {
        statusLabel.textContent = 'HOLD // 0.95S';
    }

    // Longer deliberate delay before piece-by-piece tile dissolve begins
    portraitDelayTimer = setTimeout(() => {
        showingSecondPortrait = !showingSecondPortrait;
        const hasBuffer = frontCoverBuffer || buildFrontCoverBuffer();
        initMosaicTiles();

        if (hasBuffer && aboutFrontImg) {
            aboutFrontImg.style.opacity = '0';
        }

        mosaicTransitionStart = performance.now();
        mosaicAnimating = true;

        if (showingSecondPortrait) {
            if (!hasBuffer && aboutFrontImg) {
                aboutFrontImg.style.opacity = '0';
            }
            if (aboutPortraitImg) {
                aboutPortraitImg.style.transform = 'scale(1)';
                aboutPortraitImg.style.filter = 'blur(0px) contrast(102%)';
            }
            if (statusLabel) statusLabel.textContent = 'FRAME 02';
        } else {
            if (!hasBuffer && aboutFrontImg) {
                aboutFrontImg.style.opacity = '1';
            }
            if (aboutPortraitImg) {
                aboutPortraitImg.style.transform = 'scale(1.03)';
                aboutPortraitImg.style.filter = 'blur(3px) contrast(96%)';
            }
            if (statusLabel) statusLabel.textContent = 'FRAME 01';
        }
    }, 950);
}

function renderXrayLoupePortrait(elapsedSec) {
    if (!loupeCanvas) return;
    const ctx = loupeCanvas.getContext('2d');
    const w = loupeCanvas.width;
    const h = loupeCanvas.height;
    const isNoir = document.documentElement.classList.contains('noir');

    ctx.clearRect(0, 0, w, h);

    if (!frontCoverBuffer || !mosaicTiles.length || !mosaicAnimating) return;

    const nowMs = (elapsedSec || performance.now() / 1000) * 1000;
    const dtSinceStart = mosaicTransitionStart ? Math.max(0, nowMs - mosaicTransitionStart) : 99999;
    let anyStillMoving = false;

    for (let i = 0; i < mosaicTiles.length; i++) {
        const tile = mosaicTiles[i];
        let rawT = 1;
        if (mosaicAnimating) {
            rawT = Math.max(0, Math.min(1, (dtSinceStart - tile.delay) / tile.duration));
            if (rawT < 1) anyStillMoving = true;
        }

        // Cubic ease-out per piece
        const eased = 1 - Math.pow(1 - rawT, 3);
        // When showingSecondPortrait is true, pieces dissolve away (1 -> 0); when false, pieces reassemble (0 -> 1)
        const progress = showingSecondPortrait ? eased : (1 - eased);
        const alpha = 1 - progress;

        if (alpha <= 0.01) continue;

        const scale = 1 - progress * 0.28;
        const ox = tile.driftX * progress;
        const oy = tile.driftY * progress;
        const angle = tile.rot * progress;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(tile.x + tile.w * 0.5 + ox, tile.y + tile.h * 0.5 + oy);
        ctx.rotate(angle);
        ctx.scale(scale, scale);

        ctx.drawImage(
            frontCoverBuffer,
            tile.x, tile.y, tile.w, tile.h,
            -tile.w * 0.5, -tile.h * 0.5, tile.w + 0.4, tile.h + 0.4
        );

        // Subtle architectural hairline border as each piece detaches
        if (progress > 0.03 && progress < 0.95) {
            ctx.strokeStyle = isNoir
                ? `rgba(249, 249, 248, ${(0.28 * alpha).toFixed(3)})`
                : `rgba(9, 9, 11, ${(0.28 * alpha).toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.strokeRect(-tile.w * 0.5, -tile.h * 0.5, tile.w, tile.h);
        }

        ctx.restore();
    }

    if (mosaicAnimating && !anyStillMoving) {
        mosaicAnimating = false;
        if (!showingSecondPortrait && aboutFrontImg) {
            aboutFrontImg.style.opacity = '1';
        }
    }
}

let revealObserver = null;
function observeScrollReveals() {
    const targets = document.querySelectorAll('.arch-section .rail-sticky, .about-split, .stack-bento-card, .project-row, .career-item, .edu-node-card, .cv-pdf-wrapper');
    if (!('IntersectionObserver' in window)) {
        targets.forEach(el => el.classList.add('is-revealed'));
        return;
    }
    if (!revealObserver) {
        revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-revealed');
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08 });
    }
    targets.forEach((el, idx) => {
        if (!el.hasAttribute('data-scroll-reveal')) {
            el.setAttribute('data-scroll-reveal', '');
            el.style.transitionDelay = `${(idx % 4) * 0.05}s`;
        }
        revealObserver.observe(el);
    });
}

function refreshTelemetryClock() {
    const el = document.getElementById('telemetry-clock');
    if (!el) return;
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const mnl = new Date(utc + 8 * 3600000);
    const hh = String(mnl.getHours()).padStart(2, '0');
    const mm = String(mnl.getMinutes()).padStart(2, '0');
    const ss = String(mnl.getSeconds()).padStart(2, '0');
    el.textContent = `PH / UTC+8 ${hh}:${mm}:${ss}`;
}

function syncDockActiveState() {
    const sections = ['about', 'stack', 'work', 'resume', 'contact'];
    const scrollMid = window.scrollY + window.innerHeight * 0.42;
    let currentId = '';
    for (const id of sections) {
        const sec = document.getElementById(id);
        if (sec && scrollMid >= sec.offsetTop) {
            currentId = id;
        }
    }
    document.querySelectorAll('.dock-item[data-section-link]').forEach(link => {
        link.classList.toggle('is-active', link.getAttribute('data-section-link') === currentId);
    });
}

function updateScrollEffects() {
    const fill = document.getElementById('scroll-progress-fill');
    if (!fill) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    fill.style.transform = `scaleX(${progress.toFixed(4)})`;
}

let toastHideTimer = null;
function triggerToast(message) {
    const pill = document.getElementById('toast-pill');
    if (!pill) return;
    pill.textContent = message;
    pill.classList.add('is-show');
    clearTimeout(toastHideTimer);
    toastHideTimer = setTimeout(() => {
        pill.classList.remove('is-show');
    }, 2200);
}

function copyEmailAddress() {
    const email = 'hello@alexvance.dev';
    const temp = document.createElement('textarea');
    temp.value = email;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
        document.execCommand('copy');
    } catch (err) {}
    document.body.removeChild(temp);

    const copyPill = document.getElementById('email-copy-pill');
    if (copyPill) {
        copyPill.textContent = 'COPIED TO CLIPBOARD ✓';
        setTimeout(() => {
            copyPill.textContent = 'COPY ADDRESS ⎘';
        }, 2000);
    }
    triggerToast('COPIED HELLO@ALEXVANCE.DEV');
}

/* ========================================================================
   3. HERO BACKGROUND: ELASTIC SPRING DOT & HAIRLINE GRID WARP CANVAS
   ======================================================================== */
const heroSection = document.getElementById('hero-section');
const warpCanvas = document.getElementById('hero-warp-canvas');
let warpDots = [];
let warpCols = 0;
let warpRows = 0;
let warpShockwaves = [];
let heroMouse = { x: -9999, y: -9999, active: false };

function resizeWarpGrid() {
    if (!warpCanvas || !heroSection) return;
    const rect = heroSection.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    warpCanvas.width = rect.width * dpr;
    warpCanvas.height = rect.height * dpr;

    const ctx = warpCanvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const spacing = 38;
    warpCols = Math.ceil(rect.width / spacing) + 1;
    warpRows = Math.ceil(rect.height / spacing) + 1;
    warpDots = [];

    for (let r = 0; r < warpRows; r++) {
        for (let c = 0; c < warpCols; c++) {
            const ox = c * spacing;
            const oy = r * spacing;
            warpDots.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0 });
        }
    }
}

function updateAndDrawWarpGrid() {
    if (!warpCanvas || !warpDots.length) return;
    const rect = heroSection.getBoundingClientRect();
    const ctx = warpCanvas.getContext('2d');
    const isNoir = document.documentElement.classList.contains('noir');

    ctx.clearRect(0, 0, rect.width, rect.height);

    for (let i = warpShockwaves.length - 1; i >= 0; i--) {
        warpShockwaves[i].radius += 11;
        warpShockwaves[i].strength *= 0.94;
        if (warpShockwaves[i].radius > 750 || warpShockwaves[i].strength < 0.05) {
            warpShockwaves.splice(i, 1);
        }
    }

    const stiffness = 0.085;
    const damping = 0.80;

    for (let i = 0; i < warpDots.length; i++) {
        const d = warpDots[i];
        let fx = (d.ox - d.x) * stiffness;
        let fy = (d.oy - d.y) * stiffness;

        if (heroMouse.active) {
            const dx = d.x - heroMouse.x;
            const dy = d.y - heroMouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 145 && dist > 0.1) {
                const force = (1 - dist / 145) * 4.2;
                fx += (dx / dist) * force;
                fy += (dy / dist) * force;
            }
        }

        for (let s = 0; s < warpShockwaves.length; s++) {
            const sw = warpShockwaves[s];
            const dx = d.x - sw.x;
            const dy = d.y - sw.y;
            const dist = Math.hypot(dx, dy);
            const band = Math.abs(dist - sw.radius);
            if (band < 48 && dist > 0.1) {
                const waveForce = (1 - band / 48) * sw.strength * 5.5;
                fx += (dx / dist) * waveForce;
                fy += (dy / dist) * waveForce;
            }
        }

        d.vx = (d.vx + fx) * damping;
        d.vy = (d.vy + fy) * damping;
        d.x += d.vx;
        d.y += d.vy;
    }

    ctx.strokeStyle = isNoir ? 'rgba(249,249,248,0.055)' : 'rgba(9,9,11,0.055)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let r = 0; r < warpRows; r++) {
        for (let c = 0; c < warpCols; c++) {
            const idx = r * warpCols + c;
            const d = warpDots[idx];
            if (c + 1 < warpCols) {
                const right = warpDots[idx + 1];
                ctx.moveTo(d.x, d.y);
                ctx.lineTo(right.x, right.y);
            }
            if (r + 1 < warpRows) {
                const down = warpDots[idx + warpCols];
                ctx.moveTo(d.x, d.y);
                ctx.lineTo(down.x, down.y);
            }
        }
    }
    ctx.stroke();

    for (let i = 0; i < warpDots.length; i++) {
        const d = warpDots[i];
        const disp = Math.hypot(d.x - d.ox, d.y - d.oy);
        const alpha = Math.min(0.75, 0.14 + disp * 0.045);
        ctx.fillStyle = isNoir
            ? `rgba(249, 249, 248, ${alpha.toFixed(3)})`
            : `rgba(9, 9, 11, ${alpha.toFixed(3)})`;
        ctx.fillRect(d.x - 1, d.y - 1, disp > 2 ? 2.5 : 1.8, disp > 2 ? 2.5 : 1.8);
    }
}

/* ========================================================================
   4. SCATTERED PLANETARY & CONSTELLATION FLOATING APP ICONS (BOX-FREE)
   ======================================================================== */
const cascadeField = document.getElementById('cascade-field');
let floatingApps = [];

function initFloatingAppConstellation() {
    if (!cascadeField) return;
    cascadeField.innerHTML = '';

    const scatteredAnchors = [
        { ax: 0.78, ay: 0.16, rx: 46, ry: 26, speed: 0.55 },
        { ax: 0.92, ay: 0.25, rx: 32, ry: 44, speed: -0.42 },
        { ax: 0.65, ay: 0.22, rx: 50, ry: 30, speed: 0.38 },
        { ax: 0.86, ay: 0.44, rx: 44, ry: 36, speed: -0.61 },
        { ax: 0.73, ay: 0.54, rx: 52, ry: 28, speed: 0.47 },
        { ax: 0.93, ay: 0.62, rx: 34, ry: 42, speed: -0.35 },
        { ax: 0.66, ay: 0.73, rx: 48, ry: 28, speed: -0.52 },
        { ax: 0.84, ay: 0.81, rx: 42, ry: 26, speed: 0.44 },
        { ax: 0.53, ay: 0.14, rx: 40, ry: 22, speed: 0.49 },
        { ax: 0.36, ay: 0.12, rx: 42, ry: 20, speed: -0.41 },
        { ax: 0.14, ay: 0.15, rx: 38, ry: 22, speed: -0.58 },
        { ax: 0.08, ay: 0.38, rx: 28, ry: 38, speed: 0.36 },
        { ax: 0.09, ay: 0.64, rx: 30, ry: 36, speed: -0.46 },
        { ax: 0.16, ay: 0.85, rx: 40, ry: 22, speed: 0.51 },
        { ax: 0.35, ay: 0.87, rx: 44, ry: 20, speed: -0.39 },
        { ax: 0.54, ay: 0.84, rx: 46, ry: 24, speed: 0.43 },
        { ax: 0.72, ay: 0.88, rx: 38, ry: 20, speed: -0.54 },
        { ax: 0.93, ay: 0.86, rx: 30, ry: 24, speed: 0.37 },
        { ax: 0.59, ay: 0.38, rx: 42, ry: 30, speed: -0.48 },
        { ax: 0.77, ay: 0.35, rx: 44, ry: 32, speed: 0.53 }
    ];

    floatingApps = STACK_NODES.map((node, idx) => {
        const anchor = scatteredAnchors[idx % scatteredAnchors.length];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'floating-app-icon';
        btn.setAttribute('aria-label', `${node.name} (${node.pct}%)`);

        const flipClass = anchor.ax > 0.76 ? 'flip-left' : '';
        btn.innerHTML = `
            <svg viewBox="0 0 24 24" aria-hidden="true">${node.icon}</svg>
            <span class="icon-tooltip-pill ${flipClass}">${node.name} · ${node.pct}%</span>
        `;

        btn.addEventListener('click', () => {
            setStackFilter(node.cat);
            const card = document.getElementById(`bento-card-${node.id}`);
            if (card) {
                card.scrollIntoView({ behavior: 'smooth', block: 'center' });
                card.classList.remove('is-flash');
                void card.offsetWidth;
                card.classList.add('is-flash');
                triggerToast(`LOCATED ${node.name.toUpperCase()} IN STACK`);
            }
        });

        cascadeField.appendChild(btn);

        return {
            node,
            el: btn,
            tooltip: btn.querySelector('.icon-tooltip-pill'),
            ...anchor,
            angle: (idx * 1.37) % (Math.PI * 2),
            wobbleFreq: 0.6 + (idx % 5) * 0.23,
            wobblePhase: idx * 1.15,
            burstVx: 0,
            burstVy: 0,
            x: 0,
            y: 0,
            initialized: false
        };
    });
}

function triggerFloatingAppsWave(scrollToHero = true) {
    if (scrollToHero) {
        heroSection.scrollIntoView({ behavior: 'smooth' });
    }
    const hRect = heroSection.getBoundingClientRect();
    warpShockwaves.push({
        x: hRect.width * 0.62,
        y: hRect.height * 0.48,
        radius: 12,
        strength: 1.25
    });

    floatingApps.forEach((obj, idx) => {
        const randAngle = Math.random() * Math.PI * 2;
        const force = 5 + Math.random() * 6;
        obj.burstVx = Math.cos(randAngle) * force;
        obj.burstVy = Math.sin(randAngle) * force;
        obj.speed = (0.35 + Math.random() * 0.45) * (Math.random() > 0.5 ? 1 : -1);

        setTimeout(() => {
            obj.el.classList.add('wave-active');
            setTimeout(() => obj.el.classList.remove('wave-active'), 950);
        }, idx * 45);
    });
}

function updateFloatingApps(dt, elapsed) {
    if (!cascadeField || !floatingApps.length) return;
    const w = cascadeField.offsetWidth;
    const h = cascadeField.offsetHeight;

    floatingApps.forEach((obj) => {
        obj.angle += obj.speed * dt;

        const orbitX = Math.cos(obj.angle) * obj.rx + Math.sin(elapsed * obj.wobbleFreq + obj.wobblePhase) * 14;
        const orbitY = Math.sin(obj.angle * 1.15) * obj.ry + Math.cos(elapsed * (obj.wobbleFreq * 0.8) + obj.wobblePhase) * 14;

        let targetX = obj.ax * w + orbitX + obj.burstVx * 14;
        let targetY = obj.ay * h + orbitY + obj.burstVy * 14;

        obj.burstVx *= 0.94;
        obj.burstVy *= 0.94;

        if (heroMouse.active) {
            const dx = targetX - heroMouse.x;
            const dy = targetY - heroMouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 135 && dist > 0.1) {
                const push = (1 - dist / 135) * 36;
                targetX += (dx / dist) * push;
                targetY += (dy / dist) * push;
            }
        }

        targetX = Math.max(42, Math.min(w - 42, targetX));
        targetY = Math.max(46, Math.min(h - 46, targetY));

        if (!obj.initialized) {
            obj.x = targetX;
            obj.y = targetY;
            obj.initialized = true;
        } else {
            obj.x += (targetX - obj.x) * 0.085;
            obj.y += (targetY - obj.y) * 0.085;
        }

        const tilt = Math.sin(obj.angle) * 8;
        obj.el.style.left = `${obj.x.toFixed(1)}px`;
        obj.el.style.top = `${obj.y.toFixed(1)}px`;
        obj.el.style.transform = `translate(-50%, -50%) rotate(${tilt.toFixed(1)}deg)`;

        if (obj.tooltip) {
            obj.tooltip.classList.toggle('flip-left', obj.x > w - 165);
        }
    });
}

/* ========================================================================
   6. SECTION 02: SKILLS & STACK BENTO MATRIX
   ======================================================================== */
let activeStackFilter = 'FRONTEND & MOBILE';

function setStackFilter(cat) {
    activeStackFilter = cat;
    document.querySelectorAll('[data-stack-filter]').forEach(btn => {
        btn.classList.toggle('is-active', btn.getAttribute('data-stack-filter') === cat);
    });
    renderStackBento();
}

function renderStackBento() {
    const grid = document.getElementById('stack-bento-grid');
    if (!grid) return;

    const filtered = activeStackFilter === 'ALL'
        ? STACK_NODES
        : STACK_NODES.filter(n => n.cat === activeStackFilter);

    grid.innerHTML = filtered.map(node => {
        const filledCount = Math.round(node.pct / 10);
        const segments = Array.from({ length: 10 }, (_, idx) =>
            `<span class="${idx < filledCount ? 'is-filled' : ''}"></span>`
        ).join('');

        return `
            <article id="bento-card-${node.id}" class="stack-bento-card" style="cursor: pointer;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 0.75rem;">
                    <div style="display: flex; align-items: center; gap: 0.75rem;">
                        <div style="width: 38px; height: 38px; border-radius: 0.65rem; border: 1px solid var(--hairline); display: flex; align-items: center; justify-content: center;">
                            <svg viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" fill="none" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${node.icon}</svg>
                        </div>
                        <div>
                            <h3 style="font-size: 1.05rem; font-weight: 700;">${node.name}</h3>
                            <div class="font-mono" style="font-size: 0.63rem; color: var(--ink-tertiary);">${node.cat}</div>
                        </div>
                    </div>
                    <span class="font-mono" style="font-size: 0.68rem; font-weight: 600;">${node.exp} · ${node.pct}%</span>
                </div>

                <div class="seg-bar">${segments}</div>

                <div style="display: flex; justify-content: space-between; align-items: center; gap: 0.5rem; padding-top: 0.45rem; border-top: 1px solid var(--hairline);" class="font-mono">
                    <span style="font-size: 0.64rem; color: var(--ink-secondary);">${node.usage}</span>
                    <button type="button" class="filter-work-btn font-mono" data-tech="${node.name}" style="background: none; border: none; font-size: 0.65rem; font-weight: 600; color: var(--ink-primary); cursor: pointer; white-space: nowrap;">
                        FILTER WORK ↗
                    </button>
                </div>
            </article>
        `;
    }).join('');

    grid.querySelectorAll('.filter-work-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const tech = btn.getAttribute('data-tech');
            filterWorkByTech(tech);
            document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
        });
    });

    grid.querySelectorAll('.stack-bento-card').forEach(card => {
        card.addEventListener('click', () => {
            heroSection.scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => {
                triggerFloatingAppsWave(false);
            }, 450);
        });
    });

    observeScrollReveals();
}

/* ========================================================================
   7. SECTION 03: SELECTED WORK, SCREENSHOT HOVER PREVIEW & CASE DRAWER
   ======================================================================== */
let activeWorkCat = 'ALL';
let activeWorkTech = null;
let isDrawerOpen = false;

function setImageWithFallback(imgEl, primarySrc, fallbackSrc, altText) {
    imgEl.onerror = null;
    imgEl.alt = altText || 'Project Preview';
    imgEl.onerror = () => {
        imgEl.onerror = null;
        imgEl.src = fallbackSrc;
    };
    imgEl.src = primarySrc;
}

function renderProjectsIndex() {
    const listEl = document.getElementById('projects-index-list');
    const captionEl = document.getElementById('work-filter-caption');
    const bpImg = document.getElementById('bp-card-img');

    let items = PROJECTS;
    if (activeWorkTech) {
        items = items.filter(p => p.stack.includes(activeWorkTech));
        captionEl.textContent = `STACK FILTER: ${activeWorkTech.toUpperCase()} (${items.length})`;
    } else if (activeWorkCat !== 'ALL') {
        items = items.filter(p => p.cat === activeWorkCat);
        captionEl.textContent = `CATEGORY: ${activeWorkCat} (${items.length})`;
    } else {
        captionEl.textContent = `PROJECT I'VE BUILT`;
    }

    listEl.innerHTML = '';
    items.forEach(proj => {
        const row = document.createElement('article');
        row.className = 'project-row';
        row.innerHTML = `
            <div class="font-mono" style="font-size: 0.74rem; color: var(--ink-tertiary);">${proj.code} // ${proj.year}</div>
            <div>
                <h3 style="font-size: clamp(1.32rem, 2.3vw, 1.9rem); font-weight: 800; letter-spacing: -0.025em;">
                    ${proj.title}
                </h3>
            </div>
            <div style="font-size: 0.9rem; color: var(--ink-secondary);">${proj.subtitle}</div>
            <div class="font-mono" style="font-size: 0.7rem; color: var(--ink-tertiary); display: flex; justify-content: space-between; align-items: center;">
                <span>${proj.stack.slice(0, 2).join(' · ')}</span>
                <span style="color: var(--ink-primary); font-size: 0.95rem;">↗</span>
            </div>
        `;

        row.addEventListener('mouseenter', () => {
            document.getElementById('bp-card-code').textContent = `ARCHIVE // ${proj.code}`;
            setImageWithFallback(bpImg, proj.thumb, proj.fallbackThumb, proj.title);
            document.getElementById('cursor-blueprint-card').classList.add('is-visible');
        });

        row.addEventListener('mouseleave', () => {
            document.getElementById('cursor-blueprint-card').classList.remove('is-visible');
        });

        row.addEventListener('click', () => openProjectDrawer(proj));
        listEl.appendChild(row);
    });

    observeScrollReveals();
}

function filterWorkByTech(tech) {
    activeWorkTech = tech;
    activeWorkCat = 'ALL';
    document.querySelectorAll('[data-work-filter]').forEach(b => b.classList.remove('is-active'));
    renderProjectsIndex();
    triggerToast(`FILTERED ARCHIVE BY ${tech.toUpperCase()}`);
}

let activeDrawerProj = null;
let activeDrawerShotIdx = 0;
let drawerShotAutoTimer = null;
let drawerShotHoverPaused = false;

function stopDrawerShotAutoCycle() {
    if (drawerShotAutoTimer) {
        clearInterval(drawerShotAutoTimer);
        drawerShotAutoTimer = null;
    }
}

function setDrawerScreenshot(idx) {
    if (!activeDrawerProj || !activeDrawerProj.screenshots || !activeDrawerProj.screenshots.length) return;
    const shots = activeDrawerProj.screenshots;
    activeDrawerShotIdx = (idx + shots.length) % shots.length;
    const chosen = shots[activeDrawerShotIdx];

    const previewImg = document.getElementById('drawer-preview-img');
    const shotCaption = document.getElementById('drawer-shot-caption');
    const shotStrip = document.getElementById('drawer-shot-strip');

    if (previewImg) {
        previewImg.classList.add('is-switching');
        setTimeout(() => {
            setImageWithFallback(previewImg, chosen.src, chosen.fallback, chosen.label);
            requestAnimationFrame(() => previewImg.classList.remove('is-switching'));
        }, 140);
    }

    if (shotCaption) {
        shotCaption.textContent = `0${activeDrawerShotIdx + 1} / 0${shots.length} · ${chosen.label.toUpperCase()}`;
    }

    if (shotStrip) {
        shotStrip.querySelectorAll('.drawer-shot-thumb').forEach((b, bIdx) => {
            b.classList.toggle('is-active', bIdx === activeDrawerShotIdx);
        });
    }
}

function startDrawerShotAutoCycle() {
    stopDrawerShotAutoCycle();
    drawerShotAutoTimer = setInterval(() => {
        if (!isDrawerOpen || drawerShotHoverPaused) return;
        setDrawerScreenshot(activeDrawerShotIdx + 1);
    }, 3400);
}

function openProjectDrawer(proj) {
    isDrawerOpen = true;
    activeDrawerProj = proj;
    activeDrawerShotIdx = 0;
    drawerShotHoverPaused = false;

    document.getElementById('drawer-code').textContent = `CASE STUDY // ${proj.code} (${proj.year})`;
    document.getElementById('drawer-title').textContent = proj.title;
    document.getElementById('drawer-subtitle').textContent = proj.subtitle;
    document.getElementById('drawer-breakdown').textContent = proj.breakdown;

    const previewImg = document.getElementById('drawer-preview-img');
    const shotCaption = document.getElementById('drawer-shot-caption');
    const firstShot = proj.screenshots[0];
    previewImg.classList.remove('is-switching');
    setImageWithFallback(previewImg, firstShot.src, firstShot.fallback, firstShot.label);
    shotCaption.textContent = `01 / 0${proj.screenshots.length} · ${firstShot.label.toUpperCase()}`;

    const shotStrip = document.getElementById('drawer-shot-strip');
    shotStrip.innerHTML = proj.screenshots.map((shot, idx) => `
        <button type="button"
                class="drawer-shot-thumb ${idx === 0 ? 'is-active' : ''}"
                data-shot-idx="${idx}"
                aria-label="Preview ${shot.label}">
            <img src="${shot.src}"
                 alt="${shot.label}"
                 onerror="this.onerror=null; this.src='${shot.fallback}';">
        </button>
    `).join('');

    shotStrip.querySelectorAll('.drawer-shot-thumb').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-shot-idx'));
            setDrawerScreenshot(idx);
            startDrawerShotAutoCycle();
        });
    });

    const drawerMetricsEl = document.getElementById('drawer-metrics');
    if (drawerMetricsEl) {
        drawerMetricsEl.innerHTML = proj.metrics.map(m => `
            <div>
                <div class="font-mono" style="font-size: 0.63rem; color: var(--ink-tertiary);">${m.label}</div>
                <strong style="font-size: 1.32rem; font-weight: 800;">${m.value}</strong>
            </div>
        `).join('');
    }

    document.getElementById('drawer-tags').innerHTML = proj.stack.map(s => `
        <span class="font-mono" style="font-size: 0.68rem; padding: 0.34rem 0.72rem; border-radius: 9999px; border: 1px solid var(--hairline); background: var(--bg-canvas);">${s}</span>
    `).join('');

    document.getElementById('case-drawer-layer').classList.add('is-open');
    document.body.style.overflow = 'hidden';
    startDrawerShotAutoCycle();
}

function closeProjectDrawer() {
    isDrawerOpen = false;
    stopDrawerShotAutoCycle();
    document.getElementById('case-drawer-layer').classList.remove('is-open');
    document.body.style.overflow = '';
}

/* ========================================================================
   8. SECTION 04 (CAREER LEDGER & EDUCATION JOURNEY) & SECTION 05 (VAULT)
   ======================================================================== */
let activeTrajectoryTab = 'WORK';
let activeInternPhotoIdx = 0;
let internAutoCycleTimer = null;
let internHoverPaused = false;

function stopInternAutoCycle() {
    if (internAutoCycleTimer) {
        clearInterval(internAutoCycleTimer);
        internAutoCycleTimer = null;
    }
}

function setInternShowcaseFrame(idx) {
    const photos = CAREER_LEDGER[0].photos || [];
    if (!photos.length) return;
    activeInternPhotoIdx = (idx + photos.length) % photos.length;

    document.querySelectorAll('[data-intern-photo]').forEach(btn => {
        const bIdx = Number(btn.getAttribute('data-intern-photo'));
        btn.classList.toggle('is-active-frame', bIdx === activeInternPhotoIdx);
    });
}

function startInternAutoCycle() {
    stopInternAutoCycle();
    internAutoCycleTimer = setInterval(() => {
        if (activeTrajectoryTab !== 'WORK' || internHoverPaused) return;
        const lbLayer = document.getElementById('intern-lightbox-layer');
        if (lbLayer && lbLayer.classList.contains('is-open')) return;
        setInternShowcaseFrame(activeInternPhotoIdx + 1);
    }, 3200);
}

function openInternLightbox(idx) {
    const photos = CAREER_LEDGER[0].photos || [];
    if (!photos.length) return;
    activeInternPhotoIdx = (idx + photos.length) % photos.length;
    const item = photos[activeInternPhotoIdx];

    const lbImg = document.getElementById('intern-lb-img');
    setImageWithFallback(lbImg, item.src, item.fallback, item.title);
    document.getElementById('intern-lb-counter').textContent = `FIELD LOG // 0${activeInternPhotoIdx + 1} OF 0${photos.length}`;
    document.getElementById('intern-lb-title').textContent = item.title;
    document.getElementById('intern-lb-desc').textContent = item.desc;
    document.getElementById('intern-lb-date').textContent = item.date;

    document.getElementById('intern-lightbox-layer').classList.add('is-open');
    document.body.style.overflow = 'hidden';
}

function closeInternLightbox() {
    document.getElementById('intern-lightbox-layer').classList.remove('is-open');
    document.body.style.overflow = '';
}

function setTrajectoryTab(tab) {
    activeTrajectoryTab = tab;
    document.querySelectorAll('[data-trajectory-tab]').forEach(btn => {
        btn.classList.toggle('is-active', btn.getAttribute('data-trajectory-tab') === tab);
    });

    const heading = document.getElementById('trajectory-heading');
    const sub = document.getElementById('trajectory-sub');
    if (tab === 'EDUCATION') {
        stopInternAutoCycle();
        heading.textContent = 'Education';
        sub.innerHTML = '2010 — 2018<br>ACADEMIC &amp; RESEARCH MILESTONES';
    } else {
        heading.textContent = 'Experience';
        sub.innerHTML = 'INTERNSHIP EXPERIENCE<br>FIELD LOGS &amp; DOCUMENTATION';
    }
    renderCareerLedger();
}

function renderCareerLedger() {
    const container = document.getElementById('career-ledger-list');

    if (activeTrajectoryTab === 'EDUCATION') {
        container.innerHTML = `
            <div class="edu-timeline ledger-animate-in">
                ${EDUCATION_JOURNEY.map((edu, idx) => {
                    const open = idx === 0;
                    return `
                        <article class="edu-node-card ${open ? 'is-expanded' : ''}">
                            <span class="edu-node-dot" aria-hidden="true"></span>
                            <button type="button" class="career-trigger" aria-expanded="${open}">
                                <div>
                                    <div class="font-mono" style="font-size: 0.68rem; color: var(--ink-tertiary);">${edu.period} · ${edu.location}</div>
                                    <h3 style="font-size: 1.22rem; font-weight: 700; margin-top: 0.2rem;">
                                        ${edu.degree} — <span style="color: var(--ink-secondary);">${edu.institution}</span>
                                    </h3>
                                </div>
                                <div style="display: flex; align-items: center; gap: 0.85rem;">
                                    <span class="font-mono" style="font-size: 0.66rem; padding: 0.3rem 0.68rem; border-radius: 9999px; border: 1px solid var(--hairline); background: var(--bg-canvas);">
                                        ${edu.badge}
                                    </span>
                                    <span class="career-sign font-mono" style="font-size: 1.05rem; font-weight: 600;">${open ? '−' : '+'}</span>
                                </div>
                            </button>
                            <div class="career-panel" style="display: ${open ? 'block' : 'none'};">
                                <p style="font-size: 0.9rem; color: var(--ink-secondary); margin-bottom: 0.85rem;">${edu.summary}</p>
                                <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.45rem;">
                                    ${edu.highlights.map(h => `
                                        <li style="display: flex; gap: 0.6rem; font-size: 0.85rem; color: var(--ink-secondary);">
                                            <span class="font-mono" style="color: var(--ink-primary);">—</span>
                                            <span>${h}</span>
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                        </article>
                    `;
                }).join('')}
            </div>
        `;
    } else {
        container.innerHTML = `<div class="ledger-animate-in">${CAREER_LEDGER.map((item, idx) => {
            const open = idx === 0;
            const galleryHtml = item.photos && item.photos.length ? `
                <div style="margin-top: 1.15rem; padding-top: 0.95rem; border-top: 1px solid var(--hairline);">
                    <div style="display: flex; justify-content: space-between; align-items: center;" class="font-mono">
                        <span style="font-size: 0.63rem; color: var(--ink-tertiary);">DOCUMENTATION </span>
                        <span style="font-size: 0.61rem; color: var(--ink-tertiary);">CLICK TO VIEW ⤢</span>
                    </div>

                    <div id="intern-gallery-strip" class="intern-gallery-strip">
                        ${item.photos.map((photo, pIdx) => `
                            <button type="button" class="intern-photo-card ${pIdx === 0 ? 'is-active-frame' : ''}" data-intern-photo="${pIdx}" aria-label="View ${photo.title}">
                                <img src="${photo.src}" alt="${photo.title}" onerror="this.onerror=null; this.src='${photo.fallback}';">
                                <div class="intern-photo-caption">
                                    <span>0${pIdx + 1} // ${photo.title.toUpperCase()}</span>
                                    <span>⤢</span>
                                </div>
                            </button>
                        `).join('')}
                    </div>
                </div>
            ` : '';

            return `
                <article class="career-item">
                    <button type="button" class="career-trigger" aria-expanded="${open}">
                        <div>
                            <div class="font-mono" style="font-size: 0.68rem; color: var(--ink-tertiary);">${item.period} · ${item.location}</div>
                            <h3 style="font-size: 1.22rem; font-weight: 700; margin-top: 0.2rem;">
                                ${item.role} — <span style="color: var(--ink-secondary);">${item.org}</span>
                            </h3>
                        </div>
                        <div style="display: flex; align-items: center; gap: 0.85rem;">
                            <span class="font-mono" style="font-size: 0.66rem; padding: 0.3rem 0.68rem; border-radius: 9999px; border: 1px solid var(--hairline); background: var(--bg-canvas);">
                                ${item.metric}
                            </span>
                            <span class="career-sign font-mono" style="font-size: 1.05rem; font-weight: 600;">${open ? '−' : '+'}</span>
                        </div>
                    </button>
                    <div class="career-panel" style="display: ${open ? 'block' : 'none'};">
                        <p style="font-size: 0.9rem; color: var(--ink-secondary); margin-bottom: 0.85rem;">${item.summary}</p>
                        <ul style="list-style: none; display: flex; flex-direction: column; gap: 0.45rem;">
                            ${item.logs.map(l => `
                                <li style="display: flex; gap: 0.6rem; font-size: 0.85rem; color: var(--ink-secondary);">
                                    <span class="font-mono" style="color: var(--ink-primary);">—</span>
                                    <span>${l}</span>
                                </li>
                            `).join('')}
                        </ul>
                        ${galleryHtml}
                    </div>
                </article>
            `;
        }).join('')}</div>`;
    }

    container.querySelectorAll('.career-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const card = trigger.closest('.career-item, .edu-node-card');
            const panel = card.querySelector('.career-panel');
            const sign = trigger.querySelector('.career-sign');
            const isOpen = panel.style.display === 'block';
            panel.style.display = isOpen ? 'none' : 'block';
            trigger.setAttribute('aria-expanded', String(!isOpen));
            if (sign) sign.textContent = isOpen ? '+' : '−';
            card.classList.toggle('is-expanded', !isOpen);
        });
    });

    container.querySelectorAll('[data-intern-photo]').forEach(btn => {
        btn.addEventListener('click', () => {
            const idx = Number(btn.getAttribute('data-intern-photo'));
            openInternLightbox(idx);
        });
    });

    const galleryStrip = document.getElementById('intern-gallery-strip');
    if (galleryStrip) {
        galleryStrip.addEventListener('mouseenter', () => { internHoverPaused = true; });
        galleryStrip.addEventListener('mouseleave', () => { internHoverPaused = false; });
        startInternAutoCycle();
    }

    observeScrollReveals();
}

function openCertVerifyModal(cert) {
    if (!cert) return;
    document.getElementById('vault-modal-issuer').textContent = cert.issuer;
    document.getElementById('vault-modal-title').textContent = cert.title;
    document.getElementById('vault-modal-id').textContent = cert.id;
    document.getElementById('vault-modal-date').textContent = cert.date;
    document.getElementById('vault-modal-sha').textContent = cert.sha;
    document.getElementById('vault-modal-summary').textContent = cert.summary;
    document.getElementById('vault-modal-layer').classList.add('is-open');
}

function openCertArchiveDrawer() {
    const drawerLayer = document.getElementById('cert-archive-drawer-layer');
    const listEl = document.getElementById('cert-archive-drawer-list');
    if (!drawerLayer || !listEl) return;

    listEl.innerHTML = CERT_VAULT.map((cert, idx) => `
        <article class="vault-card" data-cert-archive-idx="${idx}">
            <div class="vault-badge-box">
                <svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" fill="none" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${cert.featured || cert.id === 'CISCO-NETACAD-2024-3319' ? cert.icon : COLLEGE_CERT_ICON}</svg>
            </div>
            <div>
                <h3 style="font-size: 1.08rem; font-weight: 700; line-height: 1.32;">${cert.title}</h3>
                <div class="font-mono" style="font-size: 0.64rem; color: var(--ink-tertiary); letter-spacing: 0.08em; margin-top: 0.35rem;">${cert.issuer}</div>
            </div>
            <div class="vault-verify-link">
                <span>‹</span>
                <span>VERIFY</span>
                <span>›</span>
            </div>
        </article>
    `).join('');

    listEl.querySelectorAll('.vault-card').forEach(card => {
        card.addEventListener('click', () => {
            const idx = Number(card.getAttribute('data-cert-archive-idx'));
            openCertVerifyModal(CERT_VAULT[idx]);
        });
    });

    drawerLayer.classList.add('is-open');
    document.body.style.overflow = 'hidden';
}

function closeCertArchiveDrawer() {
    const drawerLayer = document.getElementById('cert-archive-drawer-layer');
    if (!drawerLayer) return;
    drawerLayer.classList.remove('is-open');
    document.body.style.overflow = '';
}

function renderVaultCards() {
    const grid = document.getElementById('vault-cards-grid');
    if (!grid) return;

    const featuredCerts = CERT_VAULT.filter(c => c.featured);
    const captionEl = document.getElementById('cert-vault-caption');
    const viewMoreBtn = document.getElementById('view-more-certs-btn');
    const formattedFeatured = String(featuredCerts.length).padStart(2, '0');
    const formattedTotal = String(CERT_VAULT.length).padStart(2, '0');
    if (captionEl) {
        captionEl.textContent = `MY CERTIFICATES...`;
    }
    if (viewMoreBtn) {
        const labelSpan = viewMoreBtn.querySelector('span');
        if (labelSpan) labelSpan.textContent = `VIEW MORE`;
    }

    grid.innerHTML = featuredCerts.map((cert) => {
        const vaultIdx = CERT_VAULT.indexOf(cert);
        return `
            <article class="vault-card" data-vault-idx="${vaultIdx}">
                <div class="vault-badge-box">
                    <svg viewBox="0 0 24 24" width="21" height="21" stroke="currentColor" fill="none" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">${cert.icon}</svg>
                </div>
                <div>
                    <h3 style="font-size: 1.08rem; font-weight: 700; line-height: 1.32;">${cert.title}</h3>
                    <div class="font-mono" style="font-size: 0.64rem; color: var(--ink-tertiary); letter-spacing: 0.08em; margin-top: 0.35rem;">${cert.issuer}</div>
                </div>
                <div class="vault-verify-link">
                    <span>‹</span>
                    <span>VERIFY</span>
                    <span>›</span>
                </div>
            </article>
        `;
    }).join('');

    grid.querySelectorAll('.vault-card').forEach(card => {
        card.addEventListener('click', () => {
            const c = CERT_VAULT[Number(card.getAttribute('data-vault-idx'))];
            openCertVerifyModal(c);
        });
    });

    observeScrollReveals();
}

/* ========================================================================
   9. SPLIT-MASK CHARACTER REVEAL & MAGNETIC SPLIT-TEXT HOVER
   ======================================================================== */
function initHeroTypographyEffects() {
    document.querySelectorAll('[data-split-line]').forEach((lineEl, lineIdx) => {
        const text = lineEl.textContent;
        lineEl.textContent = '';
        [...text].forEach((ch, charIdx) => {
            const span = document.createElement('span');
            span.className = 'split-char';
            span.textContent = ch === ' ' ? '\u00A0' : ch;
            span.style.transitionDelay = `${lineIdx * 0.09 + charIdx * 0.022}s`;
            lineEl.appendChild(span);
        });
    });

    requestAnimationFrame(() => {
        document.querySelectorAll('.split-char').forEach(s => s.classList.add('is-in'));
    });

    document.querySelectorAll('.magnetic-word').forEach(word => {
        word.addEventListener('mousemove', (e) => {
            const r = word.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width * 0.5)) * 0.06;
            const dy = (e.clientY - (r.top + r.height * 0.5)) * 0.12;
            word.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
        });
        word.addEventListener('mouseleave', () => {
            word.style.transform = 'translate3d(0, 0, 0)';
        });
    });

    const roleEl = document.getElementById('hero-dynamic-role');
    if (roleEl) {
        const roles = [
            'Web Developer',
            'Front-End Developer',
            'Software Engineer',
            'UI/UX Designer',
            'Tech Support'
        ];
        let roleIndex = 0;
        let charIndex = roles[0].length;
        let isDeleting = true;

        function tickRoleTypewriter() {
            const currentRole = roles[roleIndex];
            if (isDeleting) {
                charIndex--;
                roleEl.textContent = currentRole.substring(0, charIndex);
                if (charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    setTimeout(tickRoleTypewriter, 320);
                    return;
                }
                setTimeout(tickRoleTypewriter, 42);
            } else {
                charIndex++;
                roleEl.textContent = currentRole.substring(0, charIndex);
                if (charIndex === currentRole.length) {
                    isDeleting = true;
                    setTimeout(tickRoleTypewriter, 1800);
                    return;
                }
                setTimeout(tickRoleTypewriter, 75);
            }
        }

        setTimeout(tickRoleTypewriter, 1800);
    }
}

/* ========================================================================
   10. MASTER 60FPS ANIMATION LOOP & DOM EVENT INITIALIZATION
   ======================================================================== */
window.addEventListener('DOMContentLoaded', () => {
    initHeroTypographyEffects();
    refreshTelemetryClock();
    setInterval(refreshTelemetryClock, 1000);

    syncDockActiveState();
    updateScrollEffects();
    window.addEventListener('scroll', () => {
        syncDockActiveState();
        updateScrollEffects();
    }, { passive: true });

    resizeWarpGrid();
    window.addEventListener('resize', resizeWarpGrid);

    initFloatingAppConstellation();
    renderStackBento();
    renderProjectsIndex();
    renderCareerLedger();
    renderVaultCards();
    observeScrollReveals();

    // Pointer telemetry & hero warp interaction
    const coordsEl = document.getElementById('telemetry-coords');
    const bpCard = document.getElementById('cursor-blueprint-card');

    let pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
    let bpPos = { x: pointer.x, y: pointer.y };

    window.addEventListener('mousemove', (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        if (coordsEl) {
            coordsEl.textContent = `X: ${String(Math.round(pointer.x)).padStart(4, '0')} Y: ${String(Math.round(pointer.y)).padStart(4, '0')}`;
        }

        const hRect = heroSection.getBoundingClientRect();
        if (e.clientY >= hRect.top && e.clientY <= hRect.bottom) {
            heroMouse.x = e.clientX - hRect.left;
            heroMouse.y = e.clientY - hRect.top;
            heroMouse.active = true;
        } else {
            heroMouse.active = false;
        }
    }, { passive: true });

    heroSection.addEventListener('click', (e) => {
        if (e.target.closest('button, a')) return;
        const hRect = heroSection.getBoundingClientRect();
        warpShockwaves.push({
            x: e.clientX - hRect.left,
            y: e.clientY - hRect.top,
            radius: 8,
            strength: 1.0
        });
    });

    // Portrait cursor hover -> minimalist slant dissolve toggle between 1st and 2nd picture
    if (aboutPortraitStage) {
        aboutPortraitStage.addEventListener('mouseenter', () => {
            togglePortraitTransition();
        });
    }

    let lastFrameTime = performance.now();
    function animateAll(now) {
        const dt = Math.min(0.05, (now - lastFrameTime) / 1000);
        lastFrameTime = now;
        const elapsed = now / 1000;

        updateAndDrawWarpGrid();
        updateFloatingApps(dt, elapsed);
        renderXrayLoupePortrait(elapsed);

        if (bpCard && bpCard.classList.contains('is-visible')) {
            bpPos.x += (pointer.x - bpPos.x) * 0.16;
            bpPos.y += (pointer.y - bpPos.y) * 0.16;
            bpCard.style.left = `${(bpPos.x + 185).toFixed(1)}px`;
            bpCard.style.top = `${bpPos.y.toFixed(1)}px`;
        } else {
            bpPos.x = pointer.x;
            bpPos.y = pointer.y;
        }

        requestAnimationFrame(animateAll);
    }
    requestAnimationFrame(animateAll);

    // Top bar Light / Dark monochrome theme toggle
    document.getElementById('noir-invert-btn').addEventListener('click', () => {
        const isNoir = document.documentElement.classList.toggle('noir');
        document.getElementById('noir-invert-label').textContent = isNoir ? 'LIGHT' : 'DARK';
    });

    // Bottom dock APPS [20] -> Scroll to hero & scatter/pulse floating apps
    document.getElementById('dock-apps-trigger').addEventListener('click', () => {
        triggerFloatingAppsWave(true);
    });

    // Stack filter tabs
    document.querySelectorAll('[data-stack-filter]').forEach(btn => {
        btn.addEventListener('click', () => setStackFilter(btn.getAttribute('data-stack-filter')));
    });

    // Trajectory (Work Experience / Education Journey) switcher tabs
    document.querySelectorAll('[data-trajectory-tab]').forEach(btn => {
        btn.addEventListener('click', () => setTrajectoryTab(btn.getAttribute('data-trajectory-tab')));
    });

    // Work filter tabs
    document.querySelectorAll('[data-work-filter]').forEach(btn => {
        btn.addEventListener('click', () => {
            activeWorkTech = null;
            activeWorkCat = btn.getAttribute('data-work-filter');
            document.querySelectorAll('[data-work-filter]').forEach(b => b.classList.remove('is-active'));
            btn.classList.add('is-active');
            renderProjectsIndex();
        });
    });

    // Full-Screen Resume PDF Modal
    const cvFullModalLayer = document.getElementById('cv-full-modal-layer');
    function openFullResumeModal() {
        if (!cvFullModalLayer) return;
        cvFullModalLayer.classList.add('is-open');
        document.body.style.overflow = 'hidden';
    }
    function closeFullResumeModal() {
        if (!cvFullModalLayer) return;
        cvFullModalLayer.classList.remove('is-open');
        document.body.style.overflow = '';
    }
    const cvOpenBtn = document.getElementById('cv-open-full-modal-btn');
    const cvOpenTopBtn = document.getElementById('cv-open-full-modal-top');
    const cvCloseBtn = document.getElementById('cv-full-modal-close');
    if (cvOpenBtn) cvOpenBtn.addEventListener('click', openFullResumeModal);
    if (cvOpenTopBtn) cvOpenTopBtn.addEventListener('click', openFullResumeModal);
    if (cvCloseBtn) cvCloseBtn.addEventListener('click', closeFullResumeModal);
    if (cvFullModalLayer) {
        cvFullModalLayer.addEventListener('click', (e) => {
            if (e.target.id === 'cv-full-modal-layer') closeFullResumeModal();
        });
    }

    // Email Copy Triggers
    const heroCopyEmailBtn = document.getElementById('hero-copy-email-btn');
    if (heroCopyEmailBtn) heroCopyEmailBtn.addEventListener('click', copyEmailAddress);
    document.getElementById('contact-email-banner').addEventListener('click', copyEmailAddress);

    // Dispatch Form
    document.getElementById('dispatch-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const statusEl = document.getElementById('dispatch-status');
        statusEl.textContent = 'SIGNAL: TRANSMITTING...';
        setTimeout(() => {
            statusEl.textContent = 'SIGNAL: DELIVERED — REPLY WITHIN 24H.';
            triggerToast('DISPATCH TRANSMITTED');
            e.target.reset();
        }, 500);
    });

    // Drawer & Modal Closers
    const drawerCloseBtn = document.getElementById('drawer-close');
    const caseDrawerLayer = document.getElementById('case-drawer-layer');
    if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeProjectDrawer);
    if (caseDrawerLayer) {
        caseDrawerLayer.addEventListener('click', (e) => {
            if (e.target.id === 'case-drawer-layer') closeProjectDrawer();
        });
    }
    const drawerSheetEl = document.querySelector('#case-drawer-layer .drawer-sheet');
    if (drawerSheetEl) {
        drawerSheetEl.addEventListener('mouseenter', () => { drawerShotHoverPaused = true; });
        drawerSheetEl.addEventListener('mouseleave', () => { drawerShotHoverPaused = false; });
    }

    const vaultLayer = document.getElementById('vault-modal-layer');
    document.getElementById('vault-modal-close').addEventListener('click', () => vaultLayer.classList.remove('is-open'));
    vaultLayer.addEventListener('click', (e) => {
        if (e.target.id === 'vault-modal-layer') vaultLayer.classList.remove('is-open');
    });

    const certArchiveLayer = document.getElementById('cert-archive-drawer-layer');
    const viewMoreCertsBtn = document.getElementById('view-more-certs-btn');
    const certDrawerCloseBtn = document.getElementById('cert-drawer-close');
    if (viewMoreCertsBtn) viewMoreCertsBtn.addEventListener('click', openCertArchiveDrawer);
    if (certDrawerCloseBtn) certDrawerCloseBtn.addEventListener('click', closeCertArchiveDrawer);
    if (certArchiveLayer) {
        certArchiveLayer.addEventListener('click', (e) => {
            if (e.target.id === 'cert-archive-drawer-layer') closeCertArchiveDrawer();
        });
    }

    const internLbLayer = document.getElementById('intern-lightbox-layer');
    document.getElementById('intern-lb-close').addEventListener('click', closeInternLightbox);
    document.getElementById('intern-lb-prev').addEventListener('click', () => openInternLightbox(activeInternPhotoIdx - 1));
    document.getElementById('intern-lb-next').addEventListener('click', () => openInternLightbox(activeInternPhotoIdx + 1));
    internLbLayer.addEventListener('click', (e) => {
        if (e.target.id === 'intern-lightbox-layer') closeInternLightbox();
    });

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (vaultLayer.classList.contains('is-open')) {
                vaultLayer.classList.remove('is-open');
                return;
            }
            if (certArchiveLayer && certArchiveLayer.classList.contains('is-open')) {
                closeCertArchiveDrawer();
                return;
            }
            if (isDrawerOpen) closeProjectDrawer();
            if (cvFullModalLayer.classList.contains('is-open')) closeFullResumeModal();
            if (internLbLayer.classList.contains('is-open')) closeInternLightbox();
        } else if (isDrawerOpen) {
            if (e.key === 'ArrowLeft') {
                setDrawerScreenshot(activeDrawerShotIdx - 1);
                startDrawerShotAutoCycle();
            }
            if (e.key === 'ArrowRight') {
                setDrawerScreenshot(activeDrawerShotIdx + 1);
                startDrawerShotAutoCycle();
            }
        } else if (internLbLayer.classList.contains('is-open')) {
            if (e.key === 'ArrowLeft') openInternLightbox(activeInternPhotoIdx - 1);
            if (e.key === 'ArrowRight') openInternLightbox(activeInternPhotoIdx + 1);
        }
    });

    // Cursor-tracked radial sheen & subtle magnetic pull on all interactive buttons
    const interactiveBtnSelector = '.invert-btn, .dock-apps-pill, .btn-solid-ink, .btn-outline-ink, .pill-tab';
    document.addEventListener('mousemove', (e) => {
        const btn = e.target.closest(interactiveBtnSelector);
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        btn.style.setProperty('--btn-mx', `${relX.toFixed(1)}px`);
        btn.style.setProperty('--btn-my', `${relY.toFixed(1)}px`);

        const pullX = ((relX / rect.width) - 0.5) * 5;
        const pullY = ((relY / rect.height) - 0.5) * 4;
        btn.style.transform = `translate3d(${pullX.toFixed(2)}px, ${(pullY - 1).toFixed(2)}px, 0)`;
    }, { passive: true });

    document.addEventListener('mouseout', (e) => {
        const btn = e.target.closest(interactiveBtnSelector);
        if (!btn) return;
        if (e.relatedTarget && btn.contains(e.relatedTarget)) return;
        btn.style.transform = '';
    }, { passive: true });

    // ==================================================================
    // ONE-TIME GUIDED CURSOR TOUR ("EDRICK" EXPLAINER ON LOAD / REFRESH)
    // ==================================================================
    const guideCursor = document.getElementById('edrick-guide-cursor');
    const guideTextEl = document.getElementById('edrick-guide-text');

    if (guideCursor && guideTextEl) {
        const oneTimeStops = [
            {
                selector: '#hero-section .font-editorial-italic',
                text: "Hi! I'm Edrick — welcome to my portfolio.",
                offsetX: 0.65,
                offsetY: 0.78,
                scroll: false
            },
            {
                selector: '#hero-section .btn-solid-ink',
                text: 'Explore Archive — browse my selected engineering works.',
                offsetX: 0.55,
                offsetY: 0.85,
                scroll: false
            },
            {
                selector: '#hero-section .btn-outline-ink',
                text: "Let's Talk — jump directly to my contact dispatch.",
                offsetX: 0.55,
                offsetY: 0.85,
                scroll: false
            },
            {
                selector: '#about h3',
                text: 'Bridging structural rigor with tactile visual craft.',
                offsetX: 0.45,
                offsetY: 0.78,
                scroll: true
            },
            {
                selector: '#metric-experience',
                text: '08+ years building production web & spatial interfaces.',
                offsetX: 0.5,
                offsetY: 0.78,
                scroll: true
            },
            {
                selector: '#metric-systems',
                text: '42+ shipped design systems, platforms & tools.',
                offsetX: 0.5,
                offsetY: 0.78,
                scroll: false
            },
            {
                selector: '#metric-a11y',
                text: '99.9% accessibility & sub-16ms performance standard.',
                offsetX: 0.5,
                offsetY: 0.78,
                scroll: false
            },
            {
                selector: '#about-hobbies-copy',
                text: 'Outside of engineering: 35mm film, pour-over & keyboards.',
                offsetX: 0.48,
                offsetY: 0.72,
                scroll: true
            },
            {
                selector: '.bottom-pill-dock .dock-av',
                text: 'AV — click anytime to return to the top.',
                offsetX: 0.5,
                offsetY: 0.25,
                placeAbove: true,
                scroll: false
            },
            {
                selector: '.bottom-pill-dock [data-section-link="about"]',
                text: 'About — my background, portrait & story.',
                offsetX: 0.5,
                offsetY: 0.25,
                placeAbove: true,
                scroll: false
            },
            {
                selector: '.bottom-pill-dock [data-section-link="stack"]',
                text: 'Stack — explore my 20 core technologies.',
                offsetX: 0.5,
                offsetY: 0.25,
                placeAbove: true,
                scroll: false
            },
            {
                selector: '.bottom-pill-dock [data-section-link="work"]',
                text: 'Work — interactive case studies & previews.',
                offsetX: 0.5,
                offsetY: 0.25,
                placeAbove: true,
                scroll: false
            },
            {
                selector: '.bottom-pill-dock [data-section-link="resume"]',
                text: 'CV — view or download my full curriculum vitae.',
                offsetX: 0.5,
                offsetY: 0.25,
                placeAbove: true,
                scroll: false
            },
            {
                selector: '#dock-apps-trigger',
                text: 'Apps [20] — scatter & pulse the floating tech nodes!',
                offsetX: 0.45,
                offsetY: 0.25,
                placeAbove: true,
                scroll: false
            }
        ];

        let activeTourStop = null;
        let tourActive = false;

        function syncGuidePosition(instant = false) {
            if (!tourActive || !activeTourStop) return;
            const el = document.querySelector(activeTourStop.selector);
            if (!el) return;
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 && rect.height === 0) return;

            const bubbleWidth = 255;
            const isPointingDown = Boolean(activeTourStop.placeAbove);
            guideCursor.classList.toggle('is-pointing-down', isPointingDown);

            let targetX = rect.left + rect.width * (activeTourStop.offsetX ?? 0.5);
            let targetY = isPointingDown
                ? rect.top - 10
                : rect.top + rect.height * (activeTourStop.offsetY ?? 0.75);

            targetX = Math.max(20, Math.min(window.innerWidth - bubbleWidth - 24, targetX));

            if (instant) {
                guideCursor.style.transition = 'opacity 0.35s var(--ease-out)';
            } else {
                guideCursor.style.transition = '';
            }

            guideCursor.style.transform = `translate3d(${targetX.toFixed(1)}px, ${targetY.toFixed(1)}px, 0)`;
        }

        window.addEventListener('scroll', () => {
            if (tourActive) syncGuidePosition(true);
        }, { passive: true });

        window.addEventListener('resize', () => {
            if (tourActive) syncGuidePosition(true);
        }, { passive: true });

        function moveGuideToStop(stop) {
            activeTourStop = stop;
            guideTextEl.textContent = stop.text;
            syncGuidePosition(false);
            guideCursor.classList.add('is-visible');
        }

        let stepIdx = 0;
        const stepIntervalMs = 2300;

        function runOneTimeTourStep() {
            if (stepIdx >= oneTimeStops.length) {
                tourActive = false;
                activeTourStop = null;
                guideCursor.style.transition = '';
                guideCursor.classList.remove('is-visible');
                return;
            }

            tourActive = true;
            const currentStop = oneTimeStops[stepIdx];
            moveGuideToStop(currentStop);

            stepIdx++;
            setTimeout(runOneTimeTourStep, stepIntervalMs);
        }

        // Start the single playthrough shortly after initial load/refresh
        setTimeout(runOneTimeTourStep, 800);
    }
});
