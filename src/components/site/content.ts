export const nav = [
  { href: "#approach", id: "approach", label: "Что делаю" },
  { href: "#audience", id: "audience", label: "Для кого" },
  { href: "#projects", id: "projects", label: "Проекты" },
  { href: "#stack", id: "stack", label: "Стек" },
  { href: "#contact", id: "contact", label: "Контакты" },
] as const;

export type Visual = "agent" | "rag" | "land" | "ops";

export type Project = {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  visual: Visual;
  span: "feature" | "side" | "half";
  status: "live" | "wip";
  task: string;
  solution: string[];
  result: string;
  demo?: string;
  demoFallback?: string;
  eyebrow?: string;
};

export const abilities = [
  {
    index: "01",
    title: "От идеи к приложению",
    text: "Превращаю формулировку задачи в веб-приложение, которое можно открыть и проверить.",
  },
  {
    index: "02",
    title: "Интерфейсы и сайты",
    text: "Собираю интерфейсы и адаптивные сайты: структура, текст и нормальный вид на телефоне.",
  },
  {
    index: "03",
    title: "Прототипы продуктов",
    text: "Делаю первые версии цифровых продуктов, чтобы показать сценарий, а не только описание.",
  },
  {
    index: "04",
    title: "AI-инструменты",
    text: "Ускоряю разработку современными AI-инструментами: от постановки задачи до черновика и правок.",
  },
  {
    index: "05",
    title: "Логика и сценарии",
    text: "Продумываю шаги пользователя и собираю под них логику приложения.",
  },
  {
    index: "06",
    title: "Проверка и правки",
    text: "Тестирую собранное и улучшаю то, что мешает пользоваться: тексты, шаги, ошибки.",
  },
] as const;

export const audience = [
  {
    title: "Для бизнеса",
    items: [
      "Сайты и лендинги",
      "Небольшие веб-приложения",
      "CRM и панели управления",
      "AI-прототипы и автоматизация простых процессов",
    ],
  },
  {
    title: "Для работодателей",
    items: [
      "Разработка интерфейсов",
      "Создание MVP",
      "Работа с AI-инструментами",
      "Тестирование и улучшение веб-продуктов",
    ],
  },
] as const;

export const projects: Project[] = [
  {
    id: "lumen",
    title: "Lumen Desk",
    summary:
      "Опубликованный прототип поддержки: очередь тикетов, черновик ответа и решение оператора — отправить или поправить.",
    tags: ["Grok Build", "Grok API", "Next.js", "Supabase"],
    visual: "agent",
    span: "feature",
    status: "live",
    demo: "https://lumen-desk.layero.app/",
    demoFallback: "https://lumen-desk.layero.dev/",
    task: "Показать сценарий первой линии: человек пишет в поддержку, ассистент готовит ответ, оператор решает, отправлять ли его.",
    solution: [
      "Агент на Grok API.",
      "Поиск по базе знаний в Supabase — только найденные фрагменты, без выдуманных фактов.",
      "Проверка статуса заказа.",
      "Генерация черновика ответа, который оператор подтверждает.",
    ],
    result:
      "Прототип опубликован и открывается по ссылке. Это демонстрация сценария: без заказчика, внедрения и коммерческих метрик.",
  },
  {
    id: "archive",
    title: "Архив — AI Document Assistant",
    summary:
      "Интеллектуальный помощник для поиска и анализа информации в документах. Загружайте файлы, задавайте вопросы на естественном языке и получайте ответы с указанием источников.",
    tags: ["React", "Vite", "Tailwind CSS", "Grok API", "pdf.js", "mammoth"],
    visual: "rag",
    span: "side",
    status: "live",
    demo: "https://ai-document-assistant.layero.app/",
    demoFallback: "https://ai-document-assistant.layero.dev/",
    task: "Создать веб-приложение, помогающее быстро найти ответ на вопрос в своей документации.",
    solution: [
      "Загрузка PDF, DOCX и TXT: текст извлекается и режется на фрагменты.",
      "Поиск по содержимому — по отдельным документам или по всему корпусу.",
      "Ответ на вопрос и источники: файл, место и сходство.",
      "История запросов: можно открыть снова или удалить.",
      "Демо без ключа собирает ответ только из найденных фрагментов.",
      "Свой ключ Grok API: формулировку пишет Grok и не выходит за эти фрагменты.",
    ],
    result:
      "Опубликованный AI-assisted прототип. Можно загрузить файл, задать вопрос и увидеть цитату. Это демонстрация сценария, не внедрение.",
  },
  {
    id: "vitrina",
    title: "Витрина — Showcase Landing Page",
    summary:
      "Коммерческий лендинг для студии интерьерного дизайна FORMA. Разработка структуры, маркетинговых текстов, визуальной концепции, адаптивного интерфейса и формы заявки.",
    tags: ["Grok Build", "React", "Tailwind CSS"],
    visual: "land",
    span: "half",
    status: "live",
    demo: "https://forma-interior-design.layero.app/",
    demoFallback: "https://forma-interior-design.layero.dev/",
    task: "Собрать коммерческий лендинг для студии интерьерного дизайна: структура, тексты, визуал и форма заявки.",
    solution: [
      "Структура посадочной страницы под оффер студии FORMA.",
      "Маркетинговые тексты и визуальная концепция в спокойной эстетике.",
      "Адаптивный интерфейс и форма заявки.",
      "Опубликованный демо-лендинг.",
    ],
    result:
      "Опубликованный лендинг открывается по ссылке. Демонстрация структуры и визуала для студии интерьерного дизайна.",
  },
  {
    id: "kontrol",
    title: "Контроль — Task Management System",
    eyebrow: "04 / бизнес-приложение",
    summary:
      "Демонстрационная система управления рабочими задачами. Создание и редактирование поручений, назначение ответственных, контроль сроков, отслеживание статусов, аналитика выполнения и экспорт отчётов.",
    tags: ["Grok Build", "React", "Tailwind CSS", "Vite"],
    visual: "ops",
    span: "half",
    status: "live",
    demo: "https://kontrol-task-manager.layero.app/",
    demoFallback: "https://kontrol-task-manager.layero.dev/",
    task: "Создать бизнес-приложение для управления рабочими поручениями: назначение ответственных, контроль сроков и отслеживание выполнения.",
    solution: [
      "Панель обзора с показателями и аналитикой по задачам.",
      "Реестр задач с поиском, фильтрами и управлением статусами.",
      "Контроль сроков и просроченных поручений.",
      "Отчёты, история изменений и экспорт данных.",
    ],
    result: "Опубликованное демо-приложение для управления задачами и контроля исполнения поручений.",
  },
];

export const stackGroups = [
  {
    title: "AI & Development Tools",
    tools: ["Grok Build", "Cursor", "GitHub Copilot", "OpenAI Codex", "Lovable", "ChatGPT"],
  },
  {
    title: "AI Integration & Automation",
    tools: ["Grok API", "LangChain", "n8n", "REST API integration", "AI workflows", "RAG"],
  },
  {
    title: "Frontend",
    tools: ["React", "Next.js", "Tailwind CSS", "HTML5", "CSS3", "Vite"],
  },
  {
    title: "Backend & Data",
    tools: ["Supabase", "Node.js", "Express.js", "PostgreSQL", "REST API", "JSON", "pdf.js", "mammoth"],
  },
  {
    title: "Programming Languages",
    tools: ["JavaScript", "Python"],
  },
  {
    title: "Development Workflow",
    tools: [
      "AI-assisted coding",
      "Prompt engineering",
      "Debugging & troubleshooting",
      "UI/UX improvements",
      "Responsive design",
      "Testing & deployment",
      "Version control (Git/GitHub)",
    ],
  },
] as const;

export const scenes = [
  {
    id: "page",
    label: "Собери страницу",
    lines: [
      "$ vibe page --brief landing",
      "  задача       сайт под оффер",
      "  блоки        герой · польза · контакт",
      "  вид          телефон и десктоп",
      "✓ черновик можно открыть",
    ],
  },
  {
    id: "ship",
    label: "Опубликуй прототип",
    lines: [
      "$ vibe ship --target preview",
      "  сборка       ok",
      "  ссылка       живая",
      "  проверка     сценарий пройден",
      "✓ можно отправить на ревью",
    ],
  },
  {
    id: "draft",
    label: "Черновик ответа",
    lines: [
      "$ vibe draft --ticket payment",
      "  модель       grok api",
      "  источник     база знаний",
      "  человек      подтверждает отправку",
      "✓ это прототип, не внедрение",
    ],
  },
] as const;
