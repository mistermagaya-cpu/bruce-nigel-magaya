export type Locale = "en" | "zh";

export type VentureArt = "agro" | "fresh" | "veta" | "navigator";

export type PillarIcon = "globe" | "shield" | "cpu" | "file";

export type Metric = {
  id: string;
  value: string;
  label: string;
};

export type Pillar = {
  id: string;
  n: string;
  title: string;
  body: string;
  icon: PillarIcon;
};

export type Venture = {
  id: string;
  name: string;
  tag: string;
  body: string;
  domain: string;
  href: string;
  art: VentureArt;
  artLabel: string;
  artFoot: string;
  demoVideo?: string;
  cta?: string;
};

export type Channel = {
  id: string;
  label: string;
  value: string;
  href?: string;
};

export type SiteCopy = {
  meta: { title: string; description: string };
  nav: {
    home: string;
    brand: string;
    subtitleLead: string;
    subtitleTail: string;
    focus: string;
    ventures: string;
    governance: string;
    advisory: string;
    cta: string;
    openMenu: string;
    closeMenu: string;
    skip: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    sub: string;
    primary: string;
    secondary: string;
  };
  metrics: Metric[];
  pillars: {
    kicker: string;
    title: string;
    lede: string;
    items: Pillar[];
  };
  ventures: {
    kicker: string;
    title: string;
    lede: string;
    open: string;
    items: Venture[];
  };
  bridge: {
    title: string;
    before: string;
    brand: string;
    after: string;
    cta: string;
  };
  contact: {
    kicker: string;
    title: string;
    channels: Channel[];
  };
  footer: { note: string; top: string };
  map: {
    aria: string;
    topline: string;
    harare: string;
    china: string;
    zim: string;
    partner: string;
    ground: string;
    note: string;
  };
};

export const advisoryUrl = "https://magayaadvisory.co.zw/bruce/";

export const whatsappDirect = "https://wa.me/263712564836";
export const whatsappOffice = "https://wa.me/263777725570";
export const emailAddress = "mistermagaya@gmail.com";
export const emailHref = "mailto:mistermagaya@gmail.com";
export const linkedinUrl = "https://linkedin.com/in/brucenigelmagaya";

const venturesEn: Venture[] = [
  {
    id: "agro",
    name: "AgroMine Drones",
    tag: "AUTONOMOUS SYSTEMS · DPO & IT GOVERNANCE",
    body: "IT Manager & DPO at AgroMine Drones, overseeing the digital infrastructure that supports drone operations. Optimizing hardware and software solutions, architecting data storage solutions, and managing high-performance computing.",
    domain: "agrominedrones.com",
    href: "https://agrominedrones.com",
    art: "agro",
    artLabel: "PRECISION FROM ABOVE",
    artFoot: "",
  },
  {
    id: "navigator",
    name: "Risk Reward Navigator",
    tag: "INTELLIGENT DECISION-MAKING",
    body: "An Intelligent Decision-Making Platform. Think Better. Decide Smarter. Learn Continuously.",
    domain: "riskrewardnavigator.lovable.app",
    href: "https://riskrewardnavigator.lovable.app",
    art: "navigator",
    artLabel: "THINK BETTER",
    artFoot: "DECIDE SMARTER",
    cta: "Use now for free",
  },
  {
    id: "veta",
    name: "VetaCV",
    tag: "APPLIED AI PRODUCT",
    body: "Automated CV screening, candidate evaluation, and application workflow software.",
    domain: "vetacv.com",
    href: "https://vetacv.com",
    art: "veta",
    artLabel: "THE RIGHT PERSON. THE RIGHT ROLE.",
    artFoot: "A clearer way forward.",
    cta: "Use now for free",
  },
  {
    id: "fresh",
    name: "Fresh Petals Contractors",
    tag: "CORPORATE INFRASTRUCTURE",
    body: "Digital identity and web architecture for a civil engineering enterprise.",
    domain: "freshpetals.co.zw",
    href: "https://freshpetals.co.zw",
    art: "fresh",
    artLabel: "BUILT ON SOLID GROUND",
    artFoot: "ENGINEERING A BETTER TOMORROW",
  },
  {
    id: "audio-eclipse",
    name: "Audio Eclipse",
    tag: "AUDIO-REACTIVE WALLPAPER",
    body: "An audio-reactive ferrofluid and orbital track visualizer built for Lively Wallpaper.",
    domain: "github.com/mistermagaya-cpu/Audio-Eclipse",
    href: "https://github.com/mistermagaya-cpu/Audio-Eclipse",
    art: "navigator",
    artLabel: "AUDIO-REACTIVE VISUALIZER",
    artFoot: "",
    demoVideo: "media/audio-eclipse-demo.webm",
  },
];

const venturesZh: Venture[] = [
  {
    id: "agro",
    name: "AgroMine Drones",
    tag: "自主系统 · 数据保护与信息技术治理",
    body: "AgroMine Drones 信息技术经理与数据保护官，统筹支撑无人机作业的数字基础设施。优化软硬件方案，架构数据存储，并管理高性能计算。",
    domain: "agrominedrones.com",
    href: "https://agrominedrones.com",
    art: "agro",
    artLabel: "俯瞰即精准",
    artFoot: "",
  },
  {
    id: "navigator",
    name: "Risk Reward Navigator",
    tag: "智能决策",
    body: "智能决策平台。想得更好。决策更明智。持续学习。",
    domain: "riskrewardnavigator.lovable.app",
    href: "https://riskrewardnavigator.lovable.app",
    art: "navigator",
    artLabel: "想得更好",
    artFoot: "决策更明智",
    cta: "立即免费使用",
  },
  {
    id: "veta",
    name: "VetaCV",
    tag: "应用人工智能产品",
    body: "自动化简历筛选、候选人评估与申请流程软件。",
    domain: "vetacv.com",
    href: "https://vetacv.com",
    art: "veta",
    artLabel: "合适的人，合适的岗位",
    artFoot: "更清晰的下一步。",
    cta: "立即免费使用",
  },
  {
    id: "fresh",
    name: "Fresh Petals Contractors",
    tag: "企业基础设施",
    body: "为一家土木工程企业构建数字身份与网站架构。",
    domain: "freshpetals.co.zw",
    href: "https://freshpetals.co.zw",
    art: "fresh",
    artLabel: "立足实地",
    artFoot: "工程，面向更好的明天",
  },
  {
    id: "audio-eclipse",
    name: "Audio Eclipse",
    tag: "音频响应式壁纸",
    body: "为 Lively Wallpaper 打造的音频响应式铁磁流体与轨道可视化效果。",
    domain: "github.com/mistermagaya-cpu/Audio-Eclipse",
    href: "https://github.com/mistermagaya-cpu/Audio-Eclipse",
    art: "navigator",
    artLabel: "音频响应式可视化",
    artFoot: "",
    demoVideo: "media/audio-eclipse-demo.webm",
  },
];

export const copy: Record<Locale, SiteCopy> = {
  en: {
    meta: {
      title: "Bruce Nigel Magaya | Cross-Border & Ventures",
      description:
        "Bruce Nigel Magaya, IT Advisory Lead at Magaya Advisory and IT Manager at AgroMine Drones. Cross-border market entry, applied AI decision systems, and autonomous-systems governance across Harare, China, and global remote.",
    },
    nav: {
      home: "Bruce Nigel Magaya — home",
      brand: "BRUCE NIGEL MAGAYA",
      subtitleLead: "Cross-Border & Ventures",
      subtitleTail: "Aligned with Magaya Advisory",
      focus: "Focus Areas",
      ventures: "Selected Ventures",
      governance: "Governance & Track Record",
      advisory: "Magaya Advisory ↗",
      cta: "Start a Conversation",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      skip: "Skip to content",
    },
    hero: {
      eyebrow: "HARARE · CHINA · GLOBAL REMOTE | APPLIED AI & CROSS-BORDER INFRASTRUCTURE",
      headline: "Bridging Frontier AI, Autonomous Systems, and Emerging-Market Execution.",
      sub: "I am Bruce Nigel Magaya—IT Advisory Lead at Magaya Advisory and IT Manager at AgroMine Drones. I help international tech firms conduct business within Southern Africa, build applied AI decision systems, and govern dual-use technologies in high-compliance environments.",
      primary: "Explore Cross-Border & AI Ventures",
      secondary: "SME IT, Tax & Legal Services →",
    },
    metrics: [
      {
        id: "revenue",
        value: "$1.7M+",
        label: "Global B2B Revenue & AI Pipeline Ops",
      },
      {
        id: "dpo",
        value: "IT Manager & DPO",
        label: "AgroMine Drones (2027)",
      },
      {
        id: "bilingual",
        value: "EN / 中文",
        label: "China–Zimbabwe Market Entry & Supplier Vetting",
      },
      {
        id: "models",
        value: "70+ Models",
        label: "Applied AI & Decision-Intelligence Systems",
      },
    ],
    pillars: {
      kicker: "01 — WHAT I EXECUTE",
      title: "What I execute.",
      lede: "Market entry, governed autonomy, applied AI, and tender intelligence.",
      items: [
        {
          id: "entry",
          n: "01",
          icon: "globe",
          title: "China–Zimbabwe Market Entry & Supplier Verification",
          body: "On-the-ground factory, hardware, and vendor verification in China paired with local representation, expo follow-up, and commercial rollout in Harare.",
        },
        {
          id: "governance",
          n: "02",
          icon: "shield",
          title: "Autonomous Systems & Regulatory Governance",
          body: "Real-world IT and Data Protection Officer (DPO) leadership for commercial drone operations—covering aerial telemetry security, POTRAZ licensing, Cyber & Data Protection Act compliance, and dual-use hardware/edge-AI risk vetting.",
        },
        {
          id: "ai",
          n: "03",
          icon: "cpu",
          title: "Applied AI & Revenue Systems Architecture",
          body: "Designing proprietary AI scraping workflows, automated lead-enrichment engines, and high-ticket B2B sales infrastructure proven across US and international markets.",
        },
        {
          id: "tenders",
          n: "04",
          icon: "file",
          title: "Tender Intelligence & Strategic Bid Documentation",
          body: "Automated tracking of Zimbabwean government and parastatal tenders, paired with technical proposal engineering for international infrastructure and technology suppliers.",
        },
      ],
    },
    ventures: {
      kicker: "02 — BUILT & DEPLOYED",
      title: "Selected ventures.",
      lede: "Systems and mandates already in market.",
      open: "Opens in a new tab",
      items: venturesEn,
    },
    bridge: {
      title: "Looking for Local SME Packages?",
      before:
        "Need a turnkey Zimbabwean business website, WhatsApp commerce integration, ZIMRA fiscalisation readiness, or bundled accounting and legal advisory? Visit the official corporate portal at ",
      brand: "Magaya Advisory",
      after: " for structured SME packages and rate cards.",
      cta: "Visit Magaya Advisory →",
    },
    contact: {
      kicker: "03 — DIRECT",
      title: "Building across borders or vetting technology for Southern Africa? Let's connect.",
      channels: [
        {
          id: "wa-direct",
          label: "WhatsApp (Cross-Border / Direct)",
          value: "+263 712 564 836",
          href: whatsappDirect,
        },
        {
          id: "wa-office",
          label: "WhatsApp / Office (Magaya Advisory)",
          value: "+263 777 725 570",
          href: whatsappOffice,
        },
        {
          id: "email",
          label: "Email",
          value: emailAddress,
          href: emailHref,
        },
        {
          id: "linkedin",
          label: "LinkedIn",
          value: "linkedin.com/in/brucenigelmagaya",
          href: linkedinUrl,
        },
        {
          id: "base",
          label: "Base",
          value: "Harare, Zimbabwe · Development Partner Network in China",
        },
      ],
    },
    footer: {
      note: "© 2026 Bruce Nigel Magaya · Aligned with Magaya Advisory",
      top: "Back to top",
    },
    map: {
      aria: "Illustration connecting Harare and China for Bruce Nigel Magaya",
      topline: "HARARE ↔ CHINA",
      harare: "Harare",
      china: "China",
      zim: "ZIMBABWE",
      partner: "DEVELOPMENT PARTNER",
      ground: "On the ground in both markets",
      note: "BRUCE NIGEL MAGAYA",
    },
  },
  zh: {
    meta: {
      title: "Bruce Nigel Magaya｜跨境与事业",
      description:
        "Bruce Nigel Magaya，Magaya Advisory 信息技术顾问负责人，兼 AgroMine Drones 信息技术经理。服务于哈拉雷、中国与全球远程之间的跨境市场进入、应用人工智能决策系统，以及自主系统治理。",
    },
    nav: {
      home: "Bruce Nigel Magaya — 首页",
      brand: "BRUCE NIGEL MAGAYA",
      subtitleLead: "跨境与事业",
      subtitleTail: "协同 Magaya Advisory",
      focus: "重点领域",
      ventures: "精选事业",
      governance: "治理与业绩",
      advisory: "Magaya Advisory ↗",
      cta: "开启对话",
      openMenu: "打开菜单",
      closeMenu: "关闭菜单",
      skip: "跳到正文",
    },
    hero: {
      eyebrow: "哈拉雷 · 中国 · 全球远程｜应用人工智能与跨境基础设施",
      headline: "贯通前沿人工智能、自主系统与新兴市场执行。",
      sub: "我是 Bruce Nigel Magaya，Magaya Advisory 信息技术顾问负责人，兼 AgroMine Drones 信息技术经理。我协助国际科技企业在南部非洲开展业务，构建应用型人工智能决策系统，并在高合规环境中治理两用技术。",
      primary: "探索跨境与人工智能事业",
      secondary: "中小企业信息技术、税务与法律服务 →",
    },
    metrics: [
      {
        id: "revenue",
        value: "$1.7M+",
        label: "全球企业间收入与人工智能商机运营",
      },
      {
        id: "dpo",
        value: "信息技术经理与数据保护官",
        label: "AgroMine Drones（2027）",
      },
      {
        id: "bilingual",
        value: "EN / 中文",
        label: "中津市场进入与供应商尽调",
      },
      {
        id: "models",
        value: "70+ 模型",
        label: "应用人工智能与决策情报系统",
      },
    ],
    pillars: {
      kicker: "01 — 我所执行的工作",
      title: "我所执行的工作。",
      lede: "市场进入、受监管的自主系统、应用人工智能，以及招标情报。",
      items: [
        {
          id: "entry",
          n: "01",
          icon: "globe",
          title: "中津市场进入与供应商核验",
          body: "在中国实地核验工厂、硬件与供应商，并在哈拉雷承担本地代表、展会后续跟进与商业落地。",
        },
        {
          id: "governance",
          n: "02",
          icon: "shield",
          title: "自主系统与监管治理",
          body: "为商用无人机运营提供实战中的信息技术与数据保护官领导，覆盖空中遥测安全、POTRAZ 许可、《网络与数据保护法》合规，以及两用硬件与边缘人工智能风险审查。",
        },
        {
          id: "ai",
          n: "03",
          icon: "cpu",
          title: "应用人工智能与收入系统架构",
          body: "设计专有人工智能数据采集工作流、自动化线索充实引擎，以及已在美国与国际市场验证的高客单价企业间销售基础设施。",
        },
        {
          id: "tenders",
          n: "04",
          icon: "file",
          title: "招标情报与战略投标文件",
          body: "自动追踪津巴布韦政府及国有企业招标，并为国际基础设施与技术供应商编制技术建议书。",
        },
      ],
    },
    ventures: {
      kicker: "02 — 已建成并部署",
      title: "精选事业。",
      lede: "已经进入市场的系统与受托职责。",
      open: "在新标签页中打开",
      items: venturesZh,
    },
    bridge: {
      title: "在找本地中小企业套餐？",
      before:
        "若需要一站式津巴布韦企业网站、WhatsApp 商务集成、ZIMRA 财政化准备，或打包的会计与法律顾问，请访问官方企业门户 ",
      brand: "Magaya Advisory",
      after: "，查阅结构化的中小企业套餐与费率。",
      cta: "前往 Magaya Advisory →",
    },
    contact: {
      kicker: "03 — 直接联络",
      title: "正在跨境布局，或为南部非洲审查技术？让我们直接联络。",
      channels: [
        {
          id: "wa-direct",
          label: "WhatsApp（跨境 / 直接）",
          value: "+263 712 564 836",
          href: whatsappDirect,
        },
        {
          id: "wa-office",
          label: "WhatsApp / 办公室（Magaya Advisory）",
          value: "+263 777 725 570",
          href: whatsappOffice,
        },
        {
          id: "email",
          label: "电子邮件",
          value: emailAddress,
          href: emailHref,
        },
        {
          id: "linkedin",
          label: "LinkedIn",
          value: "linkedin.com/in/brucenigelmagaya",
          href: linkedinUrl,
        },
        {
          id: "base",
          label: "驻地",
          value: "津巴布韦哈拉雷 · 中国开发伙伴网络",
        },
      ],
    },
    footer: {
      note: "© 2026 Bruce Nigel Magaya · 协同 Magaya Advisory",
      top: "返回顶部",
    },
    map: {
      aria: "Bruce Nigel Magaya 连接哈拉雷与中国的示意图",
      topline: "哈拉雷 ↔ 中国",
      harare: "哈拉雷",
      china: "中国",
      zim: "津巴布韦",
      partner: "开发伙伴",
      ground: "两地在场，负责落地",
      note: "BRUCE NIGEL MAGAYA",
    },
  },
};

export function isLocale(value: string | null): value is Locale {
  return value === "en" || value === "zh";
}
