import { i as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { i as ArrowUpRight, r as Menu, t as X } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay, i as DialogDescription, n as DialogClose, o as DialogPortal, r as DialogContent, s as DialogTitle, t as Dialog } from "../_libs/@radix-ui/react-dialog+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-B3sxNh-7.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var TELEGRAM_URL = "https://t.me";
var TELEGRAM_HANDLE = "@evgeniya_swi";
var nav = [
	{
		href: "#projects",
		id: "projects",
		label: "Проекты"
	},
	{
		href: "#stack",
		id: "stack",
		label: "Стек"
	},
	{
		href: "#approach",
		id: "approach",
		label: "Подход"
	},
	{
		href: "#contact",
		id: "contact",
		label: "Контакты"
	}
];
var projects = [
	{
		id: "lumen",
		title: "Lumen Desk",
		summary: "Агент первой линии: читает тикет, сверяет заказ и готовит ответ, который оператор только подтверждает.",
		tags: [
			"Cursor",
			"Claude",
			"Next.js",
			"Supabase"
		],
		visual: "agent",
		span: "feature",
		task: "Поддержка SaaS тонула в однотипных вопросах. Люди ждали часами, база знаний расходилась с продуктом, а операторы копировали одни и те же ответы.",
		solution: [
			"Агент на Claude с инструментами: поиск по базе, статус заказа, черновик ответа.",
			"Знания лежат в Supabase: фрагменты документов и ссылка на источник, без выдуманных фактов.",
			"Интерфейс оператора на Next.js — человек видит черновик и нажимает «отправить» или правит одну строку."
		],
		result: "Типовые обращения закрывает агент. Оператору остаются спорные кейсы. От первого промпта до рабочего деплоя — шесть дней."
	},
	{
		id: "archive",
		title: "Архив",
		summary: "Поиск по внутренним PDF и переписке: ответ только с цитатой и номером страницы.",
		tags: [
			"Python",
			"OpenAI API",
			"Grok"
		],
		visual: "rag",
		span: "side",
		task: "Юристы и продажи искали формулировки по десяткам файлов. Поиск по имени документа не отвечал на вопрос «что мы обещали клиенту».",
		solution: [
			"Пайплайн на Python: нарезка, эмбеддинги, индекс.",
			"Модель отвечает только из найденных фрагментов и показывает источник.",
			"Короткий eval на реальных вопросах команды — до того, как отдать поиск всем."
		],
		result: "Вместо часа в папках — ответ с цитатой. Пилот на корпусе документов запущен за неделю."
	},
	{
		id: "vitrina",
		title: "Витрина",
		summary: "Лендинг под новый оффер за день: структура, текст и вёрстка из одного брифа.",
		tags: [
			"Grok",
			"Cursor",
			"Next.js"
		],
		visual: "land",
		span: "half",
		task: "Маркетингу нужна была посадочная под каждую гипотезу, а очередь к разработке была на квартал вперёд.",
		solution: [
			"Бриф превращается в структуру оффера и блоки страницы.",
			"Копирайт собирает Grok, вёрстку довожу в Cursor на Next.js.",
			"Превью уезжает на деплой в тот же день — можно лить трафик, а не ждать спринт."
		],
		result: "Новый лендинг под тест — за день. Неудачные гипотезы выкидываются дёшево, удачные остаются в проде."
	},
	{
		id: "signal",
		title: "Сигнал",
		summary: "Понедельничная сводка по сделкам: риски, следующий шаг и аномалии — без ручной сборки из таблиц.",
		tags: [
			"Python",
			"OpenAI API",
			"Supabase"
		],
		visual: "ops",
		span: "half",
		task: "Менеджеры каждое утро собирали отчёт из трёх таблиц и переписки. На цифры уходило полдня, на решения — ничего.",
		solution: [
			"Сделки и заметки живут в Supabase.",
			"Скрипт на Python забирает изменения за неделю, модель собирает сводку: риск, владелец, следующий шаг.",
			"Письмо уходит само. В отчёте только то, что изменилось."
		],
		result: "Команда смотрит исключения, а не копирует ячейки. Ритуал на полдня сжался до короткого разбора."
	}
];
var approach = [
	{
		index: "01",
		title: "Скорость MVP",
		text: "Запуск за дни, а не за месяцы. Сначала ссылка, которую можно открыть и показать, потом полировка."
	},
	{
		index: "02",
		title: "AI-First архитектура",
		text: "LLM, RAG и агенты — из коробки, не «фича на потом». Модель, инструменты и данные проектируются вместе."
	},
	{
		index: "03",
		title: "Фокус на продукте",
		text: "Код ради кода не пишу. Сначала задача, пользователь и что должно измениться в работе — потом стек."
	}
];
var stack = [
	{
		title: "Vibe Coding и IDE",
		note: "где пишется",
		tools: [
			"Cursor",
			"Grok Build",
			"v0",
			"Windsurf"
		]
	},
	{
		title: "LLM и агенты",
		note: "чем думает",
		tools: [
			"GPT",
			"Claude",
			"Grok",
			"LangChain"
		]
	},
	{
		title: "Фронтенд и деплой",
		note: "куда уезжает",
		tools: [
			"React",
			"Tailwind",
			"Vercel",
			"Netlify"
		]
	}
];
var scenes = [
	{
		id: "agent",
		label: "Собери агента",
		lines: [
			"$ vibe agent --role support",
			"  brief        прочитан",
			"  tools        search · crm · draft",
			"  model        claude · grok",
			"  memory       supabase",
			"  guard        только с источником",
			"✓ агент готов к ревью оператора"
		]
	},
	{
		id: "ship",
		label: "Задеплой MVP",
		lines: [
			"$ vibe ship --target vercel",
			"  scaffold     next.js · tailwind",
			"  routes       /  /app  /api/agent",
			"  env          проверен",
			"  build        ok   14.2s",
			"  deploy       https://preview.app",
			"✓ в проде. можно звать пользователя"
		]
	},
	{
		id: "rag",
		label: "Подключи RAG",
		lines: [
			"$ vibe rag --docs ./knowledge",
			"  chunk        842 фрагмента",
			"  embed        text-embedding-3",
			"  index        supabase",
			"  eval         24 вопроса",
			"  cite         страница и файл",
			"✓ ответы с цитатой, не с фантазией"
		]
	}
];
function Terminal() {
	const [scene, setScene] = (0, import_react.useState)(0);
	const [run, setRun] = (0, import_react.useState)(0);
	const [doneCount, setDoneCount] = (0, import_react.useState)(0);
	const [partial, setPartial] = (0, import_react.useState)("");
	const lines = scenes[scene].lines;
	(0, import_react.useEffect)(() => {
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			setDoneCount(lines.length);
			setPartial("");
			return;
		}
		setDoneCount(0);
		setPartial("");
		let line = 0;
		let chars = 0;
		let timer = 0;
		let cancelled = false;
		const step = () => {
			if (cancelled) return;
			if (line >= lines.length) {
				setDoneCount(lines.length);
				setPartial("");
				return;
			}
			const text = lines[line];
			chars += 1;
			if (chars > text.length) {
				line += 1;
				chars = 0;
				setDoneCount(line);
				setPartial("");
				timer = window.setTimeout(step, 140);
				return;
			}
			setDoneCount(line);
			setPartial(text.slice(0, chars));
			timer = window.setTimeout(step, text[chars - 1] === " " ? 12 : 16);
		};
		timer = window.setTimeout(step, 320);
		return () => {
			cancelled = true;
			window.clearTimeout(timer);
		};
	}, [
		scene,
		run,
		lines
	]);
	const finished = doneCount >= lines.length;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "panel overflow-hidden shadow-glow",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-3 border-b border-line px-4 py-3",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "size-2.5 rounded-full bg-faint",
						"aria-hidden": true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "size-2.5 rounded-full bg-violet",
						"aria-hidden": true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "size-2.5 rounded-full bg-emerald",
						"aria-hidden": true
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "ml-2 font-mono text-xs text-faint",
						children: "~/evgeniya.ai — сборка"
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-h-64 px-4 py-4 font-mono text-sm leading-relaxed sm:min-h-72 sm:px-5",
				"aria-live": "polite",
				children: [
					lines.slice(0, doneCount).map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: line.startsWith("✓") ? "text-emerald" : "text-fg",
						children: line.startsWith("$") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-emerald",
							children: "$"
						}), line.slice(1)] }) : line
					}, line)),
					!finished && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: partial.startsWith("✓") ? "text-emerald" : "text-fg",
						children: [partial.startsWith("$") ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-emerald",
							children: "$"
						}), partial.slice(1)] }) : partial, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "caret",
							"aria-hidden": true
						})]
					}),
					finished && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "text-faint",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-emerald",
							children: "$"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "caret",
							"aria-hidden": true
						})]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex flex-wrap gap-2 border-t border-line px-4 py-3",
				children: scenes.map((item, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					onClick: () => {
						setScene(index);
						setRun((n) => n + 1);
					},
					className: index === scene ? "btn-accent tap h-9 px-3 font-mono text-xs" : "btn-ghost tap h-9 px-3 font-mono text-xs text-muted",
					children: item.label
				}, item.id))
			})
		]
	});
}
function TelegramIcon({ className }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
		viewBox: "0 0 24 24",
		className,
		"aria-hidden": true,
		fill: "currentColor",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M21.6 4.3 2.9 11c-1.3.5-1.2 1.2-.2 1.5l4.8 1.5 11.1-7c.5-.3 1-.1.6.3l-9 8.1-.3 4.8c.5 0 .7-.2 1-.5l2.4-2.3 5 3.7c.9.5 1.6.2 1.8-.9l3.2-15c.3-1.3-.5-1.9-1.7-1.4Z" })
	});
}
function Visual({ kind }) {
	if (kind === "agent") return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "viz viz-agent flex flex-col justify-end gap-2 p-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-fg/10 px-3 py-2 font-mono text-xs text-fg",
			children: "где заказ #1842?"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "max-w-[88%] rounded-2xl rounded-bl-sm border border-emerald/30 bg-bg/70 px-3 py-2 font-mono text-xs text-emerald",
			children: "в пути · курьер назначен · окно 14:00–16:00"
		})]
	});
	if (kind === "rag") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "viz viz-rag flex flex-col justify-center gap-2 p-4",
		children: [
			"договор_v3.pdf",
			"оферта_2026.pdf",
			"переписка_март.md"
		].map((name, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: i === 1 ? "flex items-center justify-between rounded-lg border border-violet/40 bg-violet/15 px-3 py-2 font-mono text-xs text-fg" : "flex items-center justify-between rounded-lg border border-line/80 bg-bg/50 px-3 py-2 font-mono text-xs text-muted",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: i === 1 ? "text-violet" : "text-faint",
				children: i === 1 ? "стр. 12" : "—"
			})]
		}, name))
	});
	if (kind === "land") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "viz viz-land grid grid-cols-3 gap-2 p-4",
		children: [
			"Оффер",
			"Доказ.",
			"CTA"
		].map((label, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "rounded-lg border border-line bg-bg/60 p-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: i === 0 ? "mb-2 h-8 rounded bg-gradient-to-br from-emerald/70 to-violet/70" : "mb-2 h-8 rounded bg-fg/10" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-mono text-xs text-muted",
				children: label
			})]
		}, label))
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "viz viz-ops flex items-center gap-2 p-4",
		children: [
			["CRM", "ok"],
			["LLM", "ok"],
			["отчёт", "пн 9:00"]
		].map(([name, state]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex-1 rounded-lg border border-line bg-bg/70 px-2 py-3 text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "font-mono text-xs text-fg",
				children: name
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 font-mono text-xs text-emerald",
				children: state
			})]
		}, name))
	});
}
function spanClass(span) {
	if (span === "feature") return "md:col-span-2 lg:col-span-4";
	if (span === "side") return "lg:col-span-2";
	return "lg:col-span-3";
}
function Portfolio() {
	const [menu, setMenu] = (0, import_react.useState)(false);
	const [active, setActive] = (0, import_react.useState)("");
	const [openId, setOpenId] = (0, import_react.useState)(null);
	const project = projects.find((item) => item.id === openId) ?? null;
	(0, import_react.useEffect)(() => {
		const nodes = nav.map((item) => document.getElementById(item.id)).filter((node) => Boolean(node));
		const observer = new IntersectionObserver((entries) => {
			const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
			if (visible?.target.id) setActive(visible.target.id);
		}, {
			rootMargin: "-45% 0px -45% 0px",
			threshold: [.15, .4]
		});
		nodes.forEach((node) => observer.observe(node));
		return () => observer.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "stage",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "fixed inset-x-0 top-0 z-40 border-b border-line/80 bg-bg/75 backdrop-blur-xl",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex h-16 max-w-6xl items-center gap-3 px-4 sm:px-6",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "#top",
							className: "font-mono text-sm font-medium tracking-tight text-fg sm:text-base",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-emerald",
								children: "~/"
							}), "evgeniya.ai"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("nav", {
							className: "mx-auto hidden items-center gap-7 lg:flex",
							"aria-label": "Разделы",
							children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: item.href,
								"data-active": active === item.id,
								className: "nav-link text-sm",
								children: item.label
							}, item.id))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "ml-auto flex items-center gap-2 sm:gap-3",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "hidden items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted sm:inline-flex",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pulse-dot size-1.5 rounded-full bg-emerald" }), "Open to work"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "#contact",
									className: "btn-accent tap inline-flex h-11 items-center px-4 text-sm",
									children: ["Обсудить", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "hidden sm:inline",
										children: " проект"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									className: "btn-ghost tap inline-flex size-11 items-center justify-center lg:hidden",
									"aria-expanded": menu,
									"aria-label": menu ? "Закрыть меню" : "Открыть меню",
									onClick: () => setMenu((value) => !value),
									children: menu ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-5" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Menu, { className: "size-5" })
								})
							]
						})
					]
				}), menu && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "border-t border-line bg-bg/95 px-4 py-4 lg:hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "pulse-dot size-1.5 rounded-full bg-emerald" }), "Open to work"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex flex-col",
						children: nav.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: item.href,
							className: "flex h-12 items-center border-b border-line text-base text-fg last:border-0",
							onClick: () => setMenu(false),
							children: item.label
						}, item.id))
					})]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				id: "top",
				className: "relative z-10 mx-auto max-w-6xl px-4 pb-20 pt-24 sm:px-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						className: "grid items-center gap-10 py-10 lg:grid-cols-12 lg:py-16",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lg:col-span-7",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "inline-flex items-center rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-emerald",
									children: "AI Engineer & Vibe Coder"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
									className: "mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-fg sm:text-5xl lg:text-6xl lg:leading-[1.05]",
									children: [
										"Превращаю идеи в работающие AI-продукты",
										" ",
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "text-gradient",
											children: "на скорости мысли"
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-5 max-w-xl text-base text-muted sm:text-lg",
									children: "Создаю веб-приложения, AI-агентов и автоматизации с помощью современных LLM и вайбкодинга. От прототипа до деплоя за считанные дни."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-8 flex flex-col gap-3 sm:flex-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
										href: "#projects",
										className: "btn-accent tap inline-flex h-12 items-center justify-center px-5 text-sm",
										children: "Смотреть кейсы"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: TELEGRAM_URL,
										target: "_blank",
										rel: "noreferrer",
										className: "btn-ghost tap inline-flex h-12 items-center justify-center gap-2 px-5 text-sm",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TelegramIcon, { className: "size-4" }),
											"Написать ",
											TELEGRAM_HANDLE
										]
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "lg:col-span-5",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Terminal, {})
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "approach",
						className: "scroll-mt-24 py-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs tracking-widest text-emerald",
								children: "01 / подход"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl",
								children: "Почему вайбкодинг"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-2xl text-muted",
								children: "Не магия и не «нейросеть напишет всё». Короткий цикл: бриф, работающий кусок, деплой, правка по факту."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-8 grid gap-4 md:grid-cols-3",
								children: approach.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "panel panel-hover p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono text-xs text-violet",
											children: item.index
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-3 text-lg font-semibold",
											children: item.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm leading-relaxed text-muted",
											children: item.text
										})
									]
								}, item.index))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "projects",
						className: "scroll-mt-24 py-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs tracking-widest text-emerald",
								children: "02 / проекты"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 text-3xl font-semibold tracking-tight sm:text-4xl",
								children: "Кейсы"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-2xl text-muted",
								children: "Четыре продукта, собранных как вайбкодер: задача, рабочее решение, измеримый сдвиг. Нажмите карточку — внутри разбор."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-6",
								children: projects.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									onClick: () => setOpenId(item.id),
									className: `panel panel-hover tap flex flex-col p-4 text-left ${spanClass(item.span)}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Visual, { kind: item.visual }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "mt-4 flex items-start justify-between gap-3",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
												className: "text-xl font-semibold",
												children: item.title
											}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "mt-1 size-4 shrink-0 text-faint" })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-sm leading-relaxed text-muted",
											children: item.summary
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: "mt-4 flex flex-wrap gap-2",
											children: item.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "rounded-full border border-line px-2.5 py-1 font-mono text-xs text-muted",
												children: tag
											}, tag))
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: "mt-4 font-mono text-xs text-emerald",
											children: "Подробнее / Демо"
										})
									]
								}, item.id))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
						id: "stack",
						className: "scroll-mt-24 py-12",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-mono text-xs tracking-widest text-emerald",
								children: "03 / стек"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-3 text-3xl font-semibold tracking-tight sm:text-4xl",
								children: "Инструменты"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 max-w-2xl text-muted",
								children: "То, чем реально собираю продукты. Модель меняется под задачу, каркас остаётся скучным и надёжным."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-8 grid gap-4 lg:grid-cols-3",
								children: stack.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
									className: "panel panel-hover p-5",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "font-mono text-xs text-faint",
											children: group.note
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
											className: "mt-2 text-lg font-semibold",
											children: group.title
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
											className: "mt-4 grid grid-cols-2 gap-2",
											children: group.tools.map((tool) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
												className: "rounded-xl border border-line bg-bg px-3 py-3 font-mono text-sm text-fg",
												children: tool
											}, tool))
										})
									]
								}, group.title))
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
						id: "contact",
						className: "scroll-mt-24 py-12",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel relative overflow-hidden p-6 sm:p-10",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "font-mono text-xs tracking-widest text-emerald",
									children: "04 / контакт"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl",
									children: "Есть идея? Давай соберём её вместе"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 max-w-xl text-muted",
									children: "Напишите, что болит и к какому сроку нужен первый URL. Отвечу с планом, а не с презентацией на 40 слайдов."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "relative mt-8 grid gap-8 lg:grid-cols-5",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ContactForm, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex flex-col gap-3 lg:col-span-2",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: TELEGRAM_URL,
											target: "_blank",
											rel: "noreferrer",
											className: "btn-accent tap inline-flex h-14 items-center justify-center gap-2 px-5 text-base",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TelegramIcon, { className: "size-5" }), TELEGRAM_HANDLE]
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
											className: "font-mono text-xs leading-relaxed text-faint",
											children: [
												"Евгения Свирина · ",
												TELEGRAM_HANDLE,
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
												"прототип → агент → деплой"
											]
										})]
									})]
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
				className: "relative z-10 border-t border-line",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8 font-mono text-xs text-faint sm:flex-row sm:items-center sm:justify-between sm:px-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-emerald",
						children: "~/"
					}), "evgeniya.ai"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Евгения Свирина · AI Engineer & Vibe Coder · 2026" })]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
				open: project !== null,
				onOpenChange: (open) => !open && setOpenId(null),
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, { className: "fixed inset-0 z-50 bg-bg/75 backdrop-blur-sm" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogContent, {
					className: "dialog-in panel fixed top-1/2 left-1/2 z-50 max-h-[86vh] w-11/12 max-w-2xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto p-5 shadow-glow sm:p-7",
					children: project && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
								className: "font-mono text-xs text-emerald",
								children: "кейс"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
								className: "mt-1 text-2xl font-semibold",
								children: project.title
							})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
								className: "btn-ghost tap inline-flex size-11 items-center justify-center",
								"aria-label": "Закрыть",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-4" })
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-4 flex flex-wrap gap-2",
							children: project.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "rounded-full border border-line px-2.5 py-1 font-mono text-xs text-muted",
								children: tag
							}, tag))
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 space-y-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-mono text-xs text-violet",
									children: "Задача"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-2 text-sm leading-relaxed text-fg",
									children: project.task
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "font-mono text-xs text-violet",
									children: "Решение"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
									className: "mt-2 space-y-2 text-sm leading-relaxed text-muted",
									children: project.solution.map((line) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", {
										className: "border-l-2 border-emerald/60 pl-3 text-fg",
										children: line
									}, line))
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "rounded-2xl border border-line bg-bg p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
										className: "font-mono text-xs text-emerald",
										children: "Результат"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-2 text-sm leading-relaxed",
										children: project.result
									})]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-6 flex flex-col gap-3 sm:flex-row",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "https://t.me",
								target: "_blank",
								rel: "noreferrer",
								className: "btn-accent tap inline-flex h-11 items-center justify-center gap-2 px-4 text-sm",
								children: ["Запросить демо · ", "@evgeniya_swi"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogClose, {
								className: "btn-ghost tap inline-flex h-11 items-center justify-center px-4 text-sm",
								children: "Закрыть"
							})]
						})
					] })
				})] })
			})
		]
	});
}
function ContactForm() {
	const [name, setName] = (0, import_react.useState)("");
	const [contact, setContact] = (0, import_react.useState)("");
	const [brief, setBrief] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)("");
	const [sent, setSent] = (0, import_react.useState)(false);
	const [copied, setCopied] = (0, import_react.useState)(false);
	async function onSubmit(event) {
		event.preventDefault();
		if (name.trim().length < 2) {
			setError("Как к вам обращаться? Хотя бы два символа.");
			return;
		}
		if (contact.trim().length < 3) {
			setError("Оставьте Telegram или почту — иначе некуда ответить.");
			return;
		}
		if (brief.trim().length < 8) {
			setError("Опишите задачу чуть подробнее: что сделать и зачем.");
			return;
		}
		const text = `Привет! Я ${name.trim()}. Связь: ${contact.trim()}.\n\n${brief.trim()}`;
		let didCopy = false;
		try {
			await navigator.clipboard.writeText(text);
			didCopy = true;
		} catch {
			didCopy = false;
		}
		setCopied(didCopy);
		setError("");
		setSent(true);
	}
	if (sent) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-emerald/40 bg-bg p-5 lg:col-span-3",
		role: "status",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "font-mono text-xs text-emerald",
				children: "заявка собрана"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "mt-2 text-xl font-semibold",
				children: "Принято. Отвечу лично."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-muted",
				children: copied ? "Текст скопирован в буфер. Откройте Telegram и вставьте сообщение — так я увижу бриф целиком." : "Буфер обмена недоступен. Скопируйте текст ниже и отправьте его в Telegram."
			}),
			!copied && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", {
				className: "mt-3 overflow-x-auto rounded-xl border border-line bg-surface p-3 font-mono text-xs whitespace-pre-wrap text-fg",
				children: `Привет! Я ${name.trim()}. Связь: ${contact.trim()}.\n\n${brief.trim()}`
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-4 flex flex-col gap-2 sm:flex-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					href: TELEGRAM_URL,
					target: "_blank",
					rel: "noreferrer",
					className: "btn-accent tap inline-flex h-11 items-center justify-center px-4 text-sm",
					children: ["Открыть ", TELEGRAM_HANDLE]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "btn-ghost tap h-11 px-4 text-sm",
					onClick: () => {
						setSent(false);
						setName("");
						setContact("");
						setBrief("");
					},
					children: "Написать ещё"
				})]
			})
		]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit,
		className: "grid gap-4 lg:col-span-3",
		noValidate: true,
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1.5 text-sm text-muted",
				children: ["Имя", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "field",
					name: "name",
					autoComplete: "name",
					value: name,
					onChange: (event) => setName(event.target.value),
					placeholder: "Аня"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1.5 text-sm text-muted",
				children: ["Telegram или Email", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					className: "field",
					name: "contact",
					autoComplete: "email",
					value: contact,
					onChange: (event) => setContact(event.target.value),
					placeholder: "@anya или anya@company.com"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
				className: "grid gap-1.5 text-sm text-muted",
				children: ["Описание задачи", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
					className: "field min-h-32 resize-y",
					name: "brief",
					value: brief,
					onChange: (event) => setBrief(event.target.value),
					placeholder: "Нужен агент, который отвечает клиентам по базе знаний. Первый URL — на следующей неделе."
				})]
			}),
			error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-violet",
				role: "alert",
				children: error
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "submit",
				className: "btn-accent tap h-12 px-5 text-sm",
				children: "Отправить"
			})
		]
	});
}
function Home() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portfolio, {});
}
//#endregion
export { Home as component };
