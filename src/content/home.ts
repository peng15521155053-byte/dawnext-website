export const homeContent = {
  brand: "旦天科技",
  nav: [
    { label: "合作服务", href: "#services" },
    { label: "课程体系", href: "#services" },
    { label: "服务对象", href: "#audiences" },
    { label: "专业能力", href: "#disciplines" },
    { label: "合作流程", href: "#process" }
  ],
  hero: {
    eyebrow: "AI 课程研发与项目交付服务",
    title: "把 AI 热点\n变成可招生、可交付、\n可复购的课程产品",
    highlight: "面向机构合作的 AI 课程产品化服务。",
    description:
      "旦天科技面向教育机构、培训机构、企业组织与社区学习场景，\n提供课程共建、师资配置、教学实施与运营支持的一体化服务。",
    primaryCta: "获取合作方案",
    secondaryCta: "查看课程体系"
  },
  trust: [
    {
      icon: "handshake",
      title: "研究院合作与资源协同",
      description: "依托研究院、高校、学会及产业专家资源，协同建设 AI 素养与技能课程。"
    },
    {
      icon: "graduation",
      title: "跨学科师资团队",
      description: "覆盖教育、企业管理、技术开发、营销内容、视觉艺术与合规治理等领域。"
    },
    {
      icon: "layers",
      title: "标准化课程与交付",
      description: "围绕课程体系、案例库、模板包、课堂流程与课后机制形成模块化交付能力。"
    }
  ],
  services: [
    {
      icon: "presentation",
      title: "AI 教育培训",
      description:
        "为企业团队、学校教师、机构学员和个人学习者设计 AI 课程与训练营，帮助学习者建立可持续的 AI 应用能力。",
      bullets: ["课程体系设计", "工作坊与训练营", "学习任务与实践反馈"]
    },
    {
      icon: "workflow",
      title: "AI 应用与大模型服务",
      description:
        "围绕办公提效、内容生产、知识管理和业务流程，提供 AI 应用咨询、原型验证与落地陪跑。",
      bullets: ["应用场景梳理", "智能体工作流", "落地陪跑支持"]
    },
    {
      icon: "layers",
      title: "AI 教育解决方案",
      description:
        "为学校、培训机构和合作伙伴提供面向教学、课程和学习管理的 AI 教育方案设计。",
      bullets: ["教学场景方案", "课程共建支持", "学习服务设计"]
    }
  ],
  audiences: [
    {
      id: "enterprise",
      icon: "building",
      label: "企业",
      title: "帮助团队把 AI 变成可复用的工作能力",
      description:
        "适合需要提升组织 AI 认知、办公效率、内容生产和业务流程协作能力的企业团队。",
      points: ["团队培训与能力评估", "部门场景工作坊", "AI 工具与流程共创"]
    },
    {
      id: "school",
      icon: "school",
      label: "学校与机构",
      title: "为教学与培训场景建立稳健的 AI 方案",
      description:
        "适合需要建设 AI 课程、教师培训、学生实践项目或教育合作项目的学校与机构。",
      points: ["课程体系共建", "教师研修支持", "项目式学习设计"]
    },
    {
      id: "partner",
      icon: "handshake",
      label: "合作方",
      title: "共同设计面向市场的 AI 教育服务",
      description:
        "适合拥有渠道、内容或行业资源，希望与旦天科技共同开展 AI 教育服务的合作伙伴。",
      points: ["联合方案设计", "内容与师资协作", "交付流程共建"]
    },
    {
      id: "learner",
      icon: "user",
      label: "个人学习者",
      title: "建立清晰、可实践的 AI 学习路径",
      description:
        "适合希望系统理解 AI、提升工具使用能力、完成个人项目或转向 AI 应用方向的学习者。",
      points: ["基础认知搭建", "工具实操训练", "个人项目辅导"]
    }
  ],
  disciplines: [
    {
      icon: "sparkles",
      title: "大模型应用基础",
      description: "理解大模型能力边界、提示词方法和常见应用场景。"
    },
    {
      icon: "laptop",
      title: "AI 办公与效率",
      description: "面向写作、汇报、资料整理、知识管理和协同工作的效率提升。"
    },
    {
      icon: "book",
      title: "AI 教育场景设计",
      description: "将 AI 融入课程、课堂、训练任务和学习反馈。"
    },
    {
      icon: "workflow",
      title: "智能体与工作流",
      description: "围绕任务拆解、工具调用和流程自动化建立可执行方案。"
    },
    {
      icon: "chart",
      title: "数据分析与可视化",
      description: "用 AI 辅助数据理解、分析表达和业务洞察。"
    },
    {
      icon: "shield",
      title: "AI 伦理与安全基础",
      description: "关注隐私、版权、合规、偏差和负责任使用。"
    }
  ],
  process: [
    {
      step: "01",
      title: "需求沟通",
      description: "明确对象、目标、场景、交付周期和真实限制。"
    },
    {
      step: "02",
      title: "方案设计",
      description: "形成课程结构、服务方式、交付节奏和评估方式。"
    },
    {
      step: "03",
      title: "内容交付",
      description: "按约定开展培训、工作坊、方案共创或陪跑服务。"
    },
    {
      step: "04",
      title: "复盘优化",
      description: "根据反馈调整内容、练习任务和后续支持重点。"
    },
    {
      step: "05",
      title: "长期支持",
      description: "为持续学习、内部推广或后续项目提供延展服务。"
    }
  ],
  cases: [] as Array<{
    label: string;
    title: string;
    description: string;
  }>,
  cta: {
    eyebrow: "开始一次清晰的 AI 教育合作沟通",
    title: "把真实需求讲清楚，再一起设计适合的 AI 教育方案。",
    description:
      "你可以补充合作对象、学习目标、时间安排和已有资源。我们将基于真实信息讨论下一步。",
    primaryCta: "联系咨询",
    secondaryCta: "查看合作流程",
    fields: ["合作对象", "学习或项目目标", "预计时间安排"]
  },
  footer: {
    description: "旦天科技专注 AI 教育科技服务，面向组织与个人提供培训、咨询和解决方案设计。",
    columns: [
      {
        title: "服务",
        links: ["AI 教育培训", "大模型应用服务", "AI 教育解决方案"]
      },
      {
        title: "对象",
        links: ["企业团队", "学校与机构", "合作伙伴", "个人学习者"]
      },
      {
        title: "信息",
        links: ["合作服务", "课程方向", "合作流程"]
      }
    ]
  }
} as const;
