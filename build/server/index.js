import { Link, Links, Meta, NavLink, Outlet, Scripts, ScrollRestoration, ServerRouter, UNSAFE_withComponentProps, UNSAFE_withErrorBoundaryProps, isRouteErrorResponse, useLocation, useNavigate, useParams, useSearchParams } from "react-router";
import { isbot } from "isbot";
import { renderToReadableStream } from "react-dom/server";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Component, Suspense, createContext, createElement, lazy, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { n as detectSmartSuggestion, r as useSmartPayload, t as SmartPayloadProvider } from "./assets/useSmartPayload-Cve4fJAI.js";
import { ArrowLeft, ArrowRight, Bookmark, Home, Menu, Moon, Search, ShieldCheck, Sparkles, Sun, X } from "lucide-react";
import { a as getRelatedTools, c as categories, i as activeTools, l as categoryById, o as getToolsByCategory, r as searchTools, s as toolById, t as ToolIcon } from "./assets/icons-BcKQjfXI.js";
import { t as useHydrated } from "./assets/useHydrated-DoEHI4Dk.js";
import { t as useLocalStorage } from "./assets/useLocalStorage-H3W9A2Z2.js";
// \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
// node_modules/@react-router/dev/dist/config/defaults/entry.server.web.tsx
var entry_server_web_exports = /* @__PURE__ */ __exportAll({
	default: () => handleRequest,
	streamTimeout: () => streamTimeout
});
var streamTimeout = 5e3;
async function handleRequest(request, responseStatusCode, responseHeaders, routerContext, _loadContext) {
	if (request.method.toUpperCase() === "HEAD") return new Response(null, {
		status: responseStatusCode,
		headers: responseHeaders
	});
	let shellRendered = false;
	let userAgent = request.headers.get("user-agent");
	const body = await renderToReadableStream(/* @__PURE__ */ jsx(ServerRouter, {
		context: routerContext,
		url: request.url
	}), {
		signal: AbortSignal.timeout(6e3),
		onError(error) {
			responseStatusCode = 500;
			if (shellRendered) console.error(error);
		}
	});
	shellRendered = true;
	if (userAgent && isbot(userAgent) || routerContext.isSpaMode) await body.allReady;
	responseHeaders.set("Content-Type", "text/html");
	return new Response(body, {
		headers: responseHeaders,
		status: responseStatusCode
	});
}
var siteConfig = {
	brandName: "ToolsRoom",
	tagline: "Useful tools that stay on your device.",
	description: "A free, privacy-first workbench of browser-based calculators, text utilities, developer tools, and everyday helpers. No accounts, no uploads, no tracking.",
	baseUrl: (typeof process !== "undefined" && process.env?.VITE_SITE_URL || "http://localhost:5173").replace(/\/+$/, ""),
	contactEmail: "",
	repositoryUrl: "https://github.com/bhush/tools",
	ogImage: "/og-default.svg"
};
// src/hooks/useNavigationHistory.js
var inAppNavCount = 0;
var lastNavKey = "";
var NavHistoryContext = createContext({ getHasInAppHistory: () => false });
function NavigationHistoryProvider({ children }) {
	const location = useLocation();
	useEffect(() => {
		const key = `${location.pathname}${location.search}`;
		if (lastNavKey && lastNavKey !== key) inAppNavCount += 1;
		lastNavKey = key;
	}, [location.pathname, location.search]);
	const getHasInAppHistory = useCallback(() => inAppNavCount > 0, []);
	const value = useMemo(() => ({ getHasInAppHistory }), [getHasInAppHistory]);
	return createElement(NavHistoryContext.Provider, { value }, children);
}
function useNavigationHistory() {
	return useContext(NavHistoryContext);
}
// src/root.jsx
var root_exports = /* @__PURE__ */ __exportAll({
	ErrorBoundary: () => ErrorBoundary,
	Layout: () => Layout,
	default: () => root_default
});
var THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('th:v1:theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}else if(window.matchMedia&&window.matchMedia('(prefers-color-scheme: dark)').matches){document.documentElement.setAttribute('data-theme','dark');}}catch(e){}})();`;
function Layout({ children }) {
	return /* @__PURE__ */ jsxs("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ jsxs("head", { children: [
			/* @__PURE__ */ jsx("meta", { charSet: "utf-8" }),
			/* @__PURE__ */ jsx("meta", {
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			}),
			/* @__PURE__ */ jsx("meta", {
				name: "theme-color",
				content: "#0D362F"
			}),
			/* @__PURE__ */ jsx("link", {
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			}),
			/* @__PURE__ */ jsx("link", {
				rel: "icon",
				type: "image/png",
				sizes: "32x32",
				href: "/favicon-32x32.png"
			}),
			/* @__PURE__ */ jsx("link", {
				rel: "icon",
				type: "image/png",
				sizes: "16x16",
				href: "/favicon-16x16.png"
			}),
			/* @__PURE__ */ jsx("link", {
				rel: "shortcut icon",
				href: "/favicon.ico"
			}),
			/* @__PURE__ */ jsx("link", {
				rel: "apple-touch-icon",
				sizes: "180x180",
				href: "/apple-touch-icon.png"
			}),
			/* @__PURE__ */ jsx("link", {
				rel: "manifest",
				href: "/site.webmanifest"
			}),
			/* @__PURE__ */ jsx(Meta, {}),
			/* @__PURE__ */ jsx(Links, {}),
			/* @__PURE__ */ jsx("script", { dangerouslySetInnerHTML: { __html: THEME_INIT_SCRIPT } })
		] }), /* @__PURE__ */ jsxs("body", {
			className: "min-h-screen bg-bg text-ink antialiased",
			children: [
				/* @__PURE__ */ jsx("a", {
					href: "#main-content",
					className: "sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-[10px] focus:border focus:border-line focus:bg-surface focus:px-4 focus:py-2 focus:font-semibold focus:text-ink",
					children: "Skip to main content"
				}),
				children,
				/* @__PURE__ */ jsx(ScrollRestoration, {}),
				/* @__PURE__ */ jsx(Scripts, {})
			]
		})]
	});
}
var root_default = UNSAFE_withComponentProps(function Root() {
	return /* @__PURE__ */ jsx(NavigationHistoryProvider, { children: /* @__PURE__ */ jsx(SmartPayloadProvider, { children: /* @__PURE__ */ jsx(Outlet, {}) }) });
});
var ErrorBoundary = UNSAFE_withErrorBoundaryProps(function ErrorBoundary({ error }) {
	let title = "Something went wrong";
	let message = "An unexpected error occurred in the browser.";
	if (isRouteErrorResponse(error)) {
		title = error.status === 404 ? "Page not found" : `Error ${error.status}`;
		message = error.statusText || message;
	}
	return /* @__PURE__ */ jsx("main", {
		id: "main-content",
		className: "mx-auto max-w-[1200px] px-4 py-16 sm:px-6",
		children: /* @__PURE__ */ jsxs("div", {
			className: "rounded-[20px] border-[1.5px] border-line bg-surface p-8",
			children: [
				/* @__PURE__ */ jsx("p", {
					className: "font-display text-sm font-bold text-muted",
					children: siteConfig.brandName
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "mt-2 font-display text-3xl font-bold",
					children: title
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-3 text-muted",
					children: message
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-6 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ jsx(Link, {
						to: "/",
						className: "inline-flex min-h-[44px] items-center rounded-[10px] bg-ink px-5 py-2.5 font-medium text-surface",
						children: "Back to home"
					}), /* @__PURE__ */ jsx(Link, {
						to: "/tools",
						className: "inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-line bg-bg px-5 py-2.5 font-semibold text-ink",
						children: "Browse all tools"
					})]
				})
			]
		})
	});
});
// src/components/common/BrandLogo.jsx
/**
* Renders the ToolsRoom brand lockup using the official transparent logo assets.
* Uses CSS dark-mode classes to avoid hydration mismatches on theme-aware surfaces.
*/
function BrandLogo({ variant = "auto", className = "h-7 w-auto" }) {
	if (variant === "light") return /* @__PURE__ */ jsx("img", {
		src: "/logo-toolsroom-light.png",
		alt: siteConfig.brandName,
		width: 1482,
		height: 400,
		className: `block object-contain ${className}`
	});
	if (variant === "dark") return /* @__PURE__ */ jsx("img", {
		src: "/logo-toolsroom.png",
		alt: siteConfig.brandName,
		width: 1482,
		height: 400,
		className: `block object-contain ${className}`
	});
	return /* @__PURE__ */ jsxs(Fragment, { children: [/* @__PURE__ */ jsx("img", {
		src: "/logo-toolsroom.png",
		alt: siteConfig.brandName,
		width: 1482,
		height: 400,
		className: `block object-contain dark:hidden ${className}`
	}), /* @__PURE__ */ jsx("img", {
		src: "/logo-toolsroom-light.png",
		alt: siteConfig.brandName,
		width: 1482,
		height: 400,
		className: `hidden object-contain dark:block ${className}`
	})] });
}
// src/hooks/useTheme.js
var THEME_KEY = "th:v1:theme";
var THEME_EVENT = "th-theme-change";
function getResolvedTheme() {
	if (typeof window === "undefined") return "light";
	try {
		const stored = window.localStorage.getItem(THEME_KEY);
		if (stored === "dark" || stored === "light") return stored;
		if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) return "dark";
	} catch {}
	return "light";
}
function subscribe(onStoreChange) {
	if (typeof window === "undefined") return () => {};
	const mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
	window.addEventListener(THEME_EVENT, onStoreChange);
	window.addEventListener("storage", onStoreChange);
	mq?.addEventListener?.("change", onStoreChange);
	return () => {
		window.removeEventListener(THEME_EVENT, onStoreChange);
		window.removeEventListener("storage", onStoreChange);
		mq?.removeEventListener?.("change", onStoreChange);
	};
}
function useTheme() {
	const theme = useSyncExternalStore(subscribe, getResolvedTheme, () => "light");
	const setTheme = useCallback((next) => {
		if (typeof window === "undefined") return;
		const resolved = next === "dark" ? "dark" : "light";
		try {
			window.localStorage.setItem(THEME_KEY, resolved);
		} catch {}
		document.documentElement.setAttribute("data-theme", resolved);
		window.dispatchEvent(new Event(THEME_EVENT));
	}, []);
	return {
		theme,
		setTheme,
		toggleTheme: useCallback(() => {
			setTheme(theme === "dark" ? "light" : "dark");
		}, [theme, setTheme])
	};
}
// src/components/layout/SiteHeader.jsx
function SiteHeader({ onOpenSearch }) {
	const [mobileOpen, setMobileOpen] = useState(false);
	const { theme, toggleTheme } = useTheme();
	const isDark = useHydrated() && theme === "dark";
	return /* @__PURE__ */ jsxs("header", {
		className: "sticky top-0 z-40 border-b border-line bg-bg/95",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-3 sm:px-6",
			children: [
				/* @__PURE__ */ jsx(Link, {
					to: "/",
					className: "inline-flex min-h-[40px] items-center no-underline",
					"aria-label": "ToolsRoom home",
					children: /* @__PURE__ */ jsx(BrandLogo, { className: "h-7 w-auto sm:h-8" })
				}),
				/* @__PURE__ */ jsxs("nav", {
					"aria-label": "Primary navigation",
					className: "hidden items-center gap-1 lg:flex",
					children: [
						/* @__PURE__ */ jsx(NavLink, {
							to: "/",
							end: true,
							className: ({ isActive }) => `inline-flex min-h-[38px] items-center rounded-[8px] px-3 py-1.5 text-sm font-medium no-underline transition-colors ${isActive ? "bg-surface-muted text-ink font-semibold" : "text-muted hover:text-ink"}`,
							children: "Home"
						}),
						/* @__PURE__ */ jsx(NavLink, {
							to: "/tools",
							className: ({ isActive }) => `inline-flex min-h-[38px] items-center rounded-[8px] px-3 py-1.5 text-sm font-medium no-underline transition-colors ${isActive ? "bg-[#191A1C] text-[#F4F0E7]" : "text-muted hover:text-ink"}`,
							children: "Explore Tools"
						}),
						categories.map((cat) => /* @__PURE__ */ jsxs(NavLink, {
							to: `/category/${cat.id}`,
							className: ({ isActive }) => `inline-flex min-h-[38px] items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-sm font-medium no-underline transition-colors ${isActive ? "bg-surface-muted text-ink font-semibold" : "text-muted hover:text-ink"}`,
							children: [/* @__PURE__ */ jsx("span", {
								className: "h-2 w-2 rounded-full border border-ink/40",
								style: { backgroundColor: cat.fill },
								"aria-hidden": "true"
							}), cat.name]
						}, cat.id)),
						/* @__PURE__ */ jsx(NavLink, {
							to: "/about",
							className: ({ isActive }) => `inline-flex min-h-[38px] items-center rounded-[8px] px-3 py-1.5 text-sm font-medium no-underline transition-colors ${isActive ? "bg-surface-muted text-ink font-semibold" : "text-muted hover:text-ink"}`,
							children: "About"
						})
					]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2",
					children: [
						/* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: onOpenSearch,
							className: "inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-ink bg-surface px-3 py-1.5 text-sm font-medium text-ink transition-colors hover:bg-surface-muted",
							children: [
								/* @__PURE__ */ jsx(Search, {
									className: "h-4 w-4",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ jsx("span", {
									className: "sr-only sm:not-sr-only",
									children: "Search"
								}),
								/* @__PURE__ */ jsx("kbd", {
									"aria-hidden": "true",
									className: "hidden rounded border border-line bg-surface-muted px-1.5 py-0.5 font-mono text-[11px] text-muted md:inline",
									children: "Ctrl+K"
								})
							]
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: toggleTheme,
							"aria-label": isDark ? "Switch to light mode" : "Switch to dark mode",
							className: "inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-[10px] border border-line bg-surface text-ink transition-colors hover:border-ink",
							children: isDark ? /* @__PURE__ */ jsx(Sun, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ jsx(Moon, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							})
						}),
						/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: () => setMobileOpen((v) => !v),
							"aria-expanded": mobileOpen,
							"aria-label": mobileOpen ? "Close menu" : "Open menu",
							className: "inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-[10px] border border-line bg-surface text-ink lg:hidden",
							children: mobileOpen ? /* @__PURE__ */ jsx(X, {
								className: "h-5 w-5",
								"aria-hidden": "true"
							}) : /* @__PURE__ */ jsx(Menu, {
								className: "h-5 w-5",
								"aria-hidden": "true"
							})
						})
					]
				})
			]
		}), mobileOpen && /* @__PURE__ */ jsx("div", {
			className: "border-t border-line bg-surface px-4 py-3 lg:hidden",
			children: /* @__PURE__ */ jsxs("nav", {
				"aria-label": "Mobile navigation",
				className: "grid gap-1",
				children: [
					/* @__PURE__ */ jsx(Link, {
						to: "/",
						onClick: () => setMobileOpen(false),
						className: "flex min-h-[44px] items-center rounded-[8px] px-3 text-sm font-medium text-ink no-underline hover:bg-surface-muted",
						children: "Home"
					}),
					/* @__PURE__ */ jsx(Link, {
						to: "/tools",
						onClick: () => setMobileOpen(false),
						className: "flex min-h-[44px] items-center rounded-[8px] px-3 text-sm font-medium text-ink no-underline hover:bg-surface-muted",
						children: "Explore Tools"
					}),
					categories.map((cat) => /* @__PURE__ */ jsxs(Link, {
						to: `/category/${cat.id}`,
						onClick: () => setMobileOpen(false),
						className: "flex min-h-[44px] items-center gap-2 rounded-[8px] px-3 text-sm font-medium text-ink no-underline hover:bg-surface-muted",
						children: [/* @__PURE__ */ jsx("span", {
							className: "h-2.5 w-2.5 rounded-full border border-ink/40",
							style: { backgroundColor: cat.fill },
							"aria-hidden": "true"
						}), cat.name]
					}, cat.id)),
					/* @__PURE__ */ jsx(Link, {
						to: "/about",
						onClick: () => setMobileOpen(false),
						className: "flex min-h-[44px] items-center rounded-[8px] px-3 text-sm font-medium text-ink no-underline hover:bg-surface-muted",
						children: "About"
					})
				]
			})
		})]
	});
}
// src/components/layout/SiteFooter.jsx
function SiteFooter() {
	return /* @__PURE__ */ jsx("footer", {
		className: "mt-20 border-t border-ink bg-[#191A1C] text-[#F4F0E7]",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-[1200px] px-4 py-14 sm:px-6",
			children: [
				/* @__PURE__ */ jsx("div", {
					className: "mb-12 border-b border-[#2F3136] pb-10",
					children: /* @__PURE__ */ jsxs("p", {
						className: "font-display text-3xl font-bold tracking-tight text-[#F4F0E7] sm:text-5xl",
						children: [
							"Built for the ",
							/* @__PURE__ */ jsx("span", {
								className: "font-editorial font-normal text-[#F3CF4D]",
								children: "things"
							}),
							" you do every day."
						]
					})
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "grid gap-10 sm:grid-cols-2 lg:grid-cols-5",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "sm:col-span-2 lg:col-span-1",
						children: [
							/* @__PURE__ */ jsx(Link, {
								to: "/",
								className: "inline-flex items-center no-underline",
								"aria-label": "ToolsRoom home",
								children: /* @__PURE__ */ jsx(BrandLogo, {
									variant: "light",
									className: "h-7 w-auto"
								})
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-2.5 text-sm leading-relaxed text-[#A7A39A]",
								children: siteConfig.tagline
							}),
							/* @__PURE__ */ jsxs("ul", {
								className: "mt-4 flex flex-wrap gap-4 text-sm font-medium lg:flex-col lg:gap-2",
								children: [
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/about",
										className: "text-[#F4F0E7] no-underline hover:text-[#F3CF4D]",
										children: "About"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/privacy",
										className: "text-[#F4F0E7] no-underline hover:text-[#F3CF4D]",
										children: "Privacy"
									}) }),
									/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
										to: "/contact",
										className: "text-[#F4F0E7] no-underline hover:text-[#F3CF4D]",
										children: "Contact"
									}) })
								]
							})
						]
					}), categories.map((cat) => {
						const list = getToolsByCategory(cat.id);
						if (list.length === 0) return null;
						return /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
							className: "font-mono text-xs font-semibold uppercase tracking-wider text-[#F3CF4D]",
							children: /* @__PURE__ */ jsxs(Link, {
								to: `/category/${cat.id}`,
								className: "no-underline hover:underline",
								children: [
									cat.number,
									" · ",
									cat.name
								]
							})
						}), /* @__PURE__ */ jsx("ul", {
							className: "mt-3 space-y-2 text-sm",
							children: list.map((tool) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
								to: tool.route,
								className: "text-[#E5E0D5] no-underline transition-colors hover:text-[#A9D2BD]",
								children: tool.name
							}) }, tool.id))
						})] }, cat.id);
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#2F3136] pt-6 text-xs text-[#A7A39A]",
					children: [/* @__PURE__ */ jsxs("p", { children: [
						"© ",
						(/* @__PURE__ */ new Date()).getFullYear(),
						" ",
						siteConfig.brandName,
						". All tools run locally in your browser."
					] }), /* @__PURE__ */ jsx("p", {
						className: "font-mono",
						children: "No ads · No trackers · No uploads"
					})]
				})
			]
		})
	});
}
// src/components/layout/MobileBottomBar.jsx
function MobileBottomBar({ onOpenSearch, favoriteCount = 0 }) {
	const location = useLocation();
	const isHome = location.pathname === "/";
	const isFavorites = location.pathname === "/tools" && location.search.includes("favorites=1");
	return /* @__PURE__ */ jsx("nav", {
		"aria-label": "Mobile quick actions",
		className: "fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface/95 px-4 py-1.5 md:hidden",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto flex max-w-md items-center justify-around gap-2",
			children: [
				/* @__PURE__ */ jsxs(Link, {
					to: "/",
					className: `flex min-h-[44px] flex-1 flex-col items-center justify-center rounded-[10px] px-3 py-1 text-xs font-medium no-underline ${isHome ? "bg-[#191A1C] text-[#F4F0E7]" : "text-muted hover:text-ink"}`,
					children: [/* @__PURE__ */ jsx(Home, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), /* @__PURE__ */ jsx("span", { children: "Home" })]
				}),
				/* @__PURE__ */ jsxs("button", {
					type: "button",
					onClick: onOpenSearch,
					className: "flex min-h-[44px] flex-1 flex-col items-center justify-center rounded-[10px] px-3 py-1 text-xs font-medium text-muted hover:text-ink",
					children: [/* @__PURE__ */ jsx(Search, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), /* @__PURE__ */ jsx("span", { children: "Search" })]
				}),
				/* @__PURE__ */ jsxs(Link, {
					to: "/tools?favorites=1",
					className: `flex min-h-[44px] flex-1 flex-col items-center justify-center rounded-[10px] px-3 py-1 text-xs font-medium no-underline ${isFavorites ? "bg-[#191A1C] text-[#F4F0E7]" : "text-muted hover:text-ink"}`,
					children: [/* @__PURE__ */ jsx(Bookmark, {
						className: "h-4 w-4",
						"aria-hidden": "true"
					}), /* @__PURE__ */ jsxs("span", { children: ["Saved", favoriteCount > 0 ? ` (${favoriteCount})` : ""] })]
				})
			]
		})
	});
}
// src/hooks/useFavorites.js
var EMPTY$1 = [];
function useFavorites() {
	const [rawFavorites, setRawFavorites] = useLocalStorage("favorites", EMPTY$1);
	const favorites = useMemo(() => {
		if (!Array.isArray(rawFavorites)) return EMPTY$1;
		return rawFavorites.filter((id) => typeof id === "string" && Boolean(toolById[id]));
	}, [rawFavorites]);
	return {
		favorites,
		isFavorite: useCallback((id) => favorites.includes(id), [favorites]),
		toggleFavorite: useCallback((id) => {
			if (!toolById[id]) return;
			setRawFavorites((prev) => {
				const list = Array.isArray(prev) ? prev.filter((item) => Boolean(toolById[item])) : [];
				return list.includes(id) ? list.filter((item) => item !== id) : [...list, id];
			});
		}, [setRawFavorites])
	};
}
// src/components/layout/PageShell.jsx
var CommandPalette = lazy(() => import("./assets/CommandPalette-m2cooSU9.js").then((m) => ({ default: m.CommandPalette })));
function PageShell({ children }) {
	const [searchOpen, setSearchOpen] = useState(false);
	const { favorites } = useFavorites();
	const hydrated = useHydrated();
	useEffect(() => {
		const onKeyDown = (e) => {
			if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
				e.preventDefault();
				setSearchOpen((prev) => !prev);
				return;
			}
			if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey && !/^(INPUT|TEXTAREA|SELECT)$/i.test(document.activeElement?.tagName || "") && !document.activeElement?.isContentEditable) {
				e.preventDefault();
				setSearchOpen(true);
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, []);
	return /* @__PURE__ */ jsxs("div", {
		className: "flex min-h-screen flex-col",
		children: [
			/* @__PURE__ */ jsx(SiteHeader, { onOpenSearch: () => setSearchOpen(true) }),
			/* @__PURE__ */ jsx("main", {
				id: "main-content",
				className: "flex-1 pb-20 md:pb-0",
				children
			}),
			/* @__PURE__ */ jsx(SiteFooter, {}),
			/* @__PURE__ */ jsx(MobileBottomBar, {
				onOpenSearch: () => setSearchOpen(true),
				favoriteCount: hydrated ? favorites.length : 0
			}),
			searchOpen && /* @__PURE__ */ jsx(Suspense, {
				fallback: null,
				children: /* @__PURE__ */ jsx(CommandPalette, {
					open: searchOpen,
					onClose: () => setSearchOpen(false)
				})
			})
		]
	});
}
// src/components/home/HeroWorkbench.jsx
function HeroWorkbench() {
	const [query, setQuery] = useState("");
	const [suggestion, setSuggestion] = useState(null);
	const [dragging, setDragging] = useState(false);
	const [parallax, setParallax] = useState({
		x: 0,
		y: 0
	});
	const heroRef = useRef(null);
	const navigate = useNavigate();
	const { setSmartPayload } = useSmartPayload();
	const liveMatches = useMemo(() => {
		if (!query.trim() || suggestion) return [];
		return searchTools(activeTools, query).slice(0, 5);
	}, [query, suggestion]);
	const handleMouseMove = (e) => {
		if (!heroRef.current) return;
		if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
		const rect = heroRef.current.getBoundingClientRect();
		const x = ((e.clientX - rect.left) / rect.width - .5) * 12;
		const y = ((e.clientY - rect.top) / rect.height - .5) * 10;
		setParallax({
			x,
			y
		});
	};
	const handleQueryChange = (val) => {
		setQuery(val);
		setSuggestion(detectSmartSuggestion(val, null));
	};
	const handleDrop = (e) => {
		e.preventDefault();
		setDragging(false);
		const files = e.dataTransfer?.files;
		const droppedText = e.dataTransfer?.getData("text/plain");
		const detected = detectSmartSuggestion(droppedText || query, files);
		if (detected) setSuggestion(detected);
	};
	const handleApplySuggestion = () => {
		if (!suggestion) return;
		const targetTool = toolById[suggestion.toolId];
		if (!targetTool) return;
		setSmartPayload({
			toolId: suggestion.toolId,
			type: suggestion.type,
			value: suggestion.value,
			file: suggestion.file
		});
		navigate(targetTool.route);
	};
	const handleSearchSubmit = (e) => {
		e.preventDefault();
		if (suggestion && suggestion.type === "text" && query.trim().length >= 20) {
			handleApplySuggestion();
			return;
		}
		const q = query.trim();
		navigate(q ? `/tools?q=${encodeURIComponent(q)}` : "/tools");
	};
	return /* @__PURE__ */ jsx("section", {
		ref: heroRef,
		onMouseMove: handleMouseMove,
		onMouseLeave: () => setParallax({
			x: 0,
			y: 0
		}),
		onDragOver: (e) => {
			e.preventDefault();
			setDragging(true);
		},
		onDragLeave: () => setDragging(false),
		onDrop: handleDrop,
		className: "bg-bg py-10 sm:py-14 lg:py-16",
		children: /* @__PURE__ */ jsxs("div", {
			className: "mx-auto grid max-w-[1200px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "lg:col-span-6",
				children: [
					/* @__PURE__ */ jsx("div", {
						className: "inline-flex items-center gap-2 rounded-full border border-ink bg-[#F3CF4D] px-3 py-1 font-mono text-xs font-semibold text-[#191A1C]",
						children: /* @__PURE__ */ jsx("span", { children: "THE UTILITY PLAYGROUND" })
					}),
					/* @__PURE__ */ jsxs("h1", {
						className: "mt-4 font-display font-bold leading-[1.02] tracking-tight text-ink",
						style: { fontSize: "clamp(2.5rem, 5.2vw, 4.25rem)" },
						children: [
							"Small tools.",
							/* @__PURE__ */ jsx("br", {}),
							/* @__PURE__ */ jsx("span", {
								className: "font-editorial font-normal",
								children: "Big time"
							}),
							" saved."
						]
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 max-w-lg text-base leading-relaxed text-muted sm:text-lg",
						children: "Useful little utilities for the things you do every day. Everything runs locally in your browser."
					}),
					/* @__PURE__ */ jsxs("form", {
						onSubmit: handleSearchSubmit,
						className: `studio-shadow mt-6 flex flex-col gap-2 rounded-[12px] border border-ink bg-surface p-1.5 sm:flex-row sm:items-center ${dragging ? "ring-2 ring-[#365DCE]" : ""}`,
						children: [/* @__PURE__ */ jsxs("div", {
							className: "flex flex-1 items-center gap-2.5 px-2.5",
							children: [
								/* @__PURE__ */ jsx(Search, {
									className: "h-4 w-4 shrink-0 text-muted",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ jsx("label", {
									htmlFor: "hero-search",
									className: "sr-only",
									children: "Search tools or paste content"
								}),
								/* @__PURE__ */ jsx("input", {
									id: "hero-search",
									type: "search",
									value: query,
									onChange: (e) => handleQueryChange(e.target.value),
									placeholder: dragging ? "Drop an image or text here…" : "Search tools (gst, json, word counter, qr, timer)…",
									className: "min-h-[44px] w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none sm:text-base"
								})
							]
						}), /* @__PURE__ */ jsx("button", {
							type: "submit",
							className: "inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[9px] bg-[#191A1C] px-5 py-2 font-display text-sm font-bold text-[#F4F0E7] transition-opacity hover:opacity-90",
							children: "Find tool"
						})]
					}),
					suggestion && /* @__PURE__ */ jsx("div", {
						className: "mt-3",
						children: /* @__PURE__ */ jsxs("button", {
							type: "button",
							onClick: handleApplySuggestion,
							className: "studio-shadow inline-flex min-h-[40px] items-center gap-2 rounded-[10px] border border-ink bg-[#A9D2BD] px-4 py-1.5 text-sm font-bold text-[#191A1C]",
							children: [/* @__PURE__ */ jsx(Sparkles, {
								className: "h-4 w-4",
								"aria-hidden": "true"
							}), /* @__PURE__ */ jsx("span", { children: suggestion.label })]
						})
					}),
					liveMatches.length > 0 && /* @__PURE__ */ jsx("div", {
						className: "studio-shadow mt-2 rounded-[12px] border border-ink bg-surface p-1.5",
						children: /* @__PURE__ */ jsx("ul", {
							className: "space-y-0.5",
							children: liveMatches.map((tool) => {
								const cat = categoryById[tool.category];
								return /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsxs(Link, {
									to: tool.route,
									className: "flex items-center justify-between gap-3 rounded-[8px] px-3 py-2 text-sm text-ink no-underline transition-colors hover:bg-surface-muted",
									children: [/* @__PURE__ */ jsxs("span", {
										className: "flex items-center gap-2.5",
										children: [
											/* @__PURE__ */ jsx("span", {
												className: "h-2.5 w-2.5 rounded-full border border-ink/40",
												style: { backgroundColor: cat?.fill },
												"aria-hidden": "true"
											}),
											/* @__PURE__ */ jsx("span", {
												className: "font-semibold",
												children: tool.name
											}),
											/* @__PURE__ */ jsxs("span", {
												className: "hidden text-xs text-muted sm:inline",
												children: ["— ", tool.description]
											})
										]
									}), /* @__PURE__ */ jsx(ArrowRight, {
										className: "h-3.5 w-3.5 shrink-0 text-muted",
										"aria-hidden": "true"
									})]
								}) }, tool.id);
							})
						})
					})
				]
			}), /* @__PURE__ */ jsx("div", {
				className: "relative lg:col-span-6",
				children: /* @__PURE__ */ jsxs("div", {
					className: "grid gap-3.5 sm:grid-cols-2",
					children: [
						/* @__PURE__ */ jsxs(Link, {
							to: "/tools/gst-calculator",
							style: { transform: `translate3d(${parallax.x * .4}px, ${parallax.y * .4}px, 0)` },
							className: "th-float-gentle studio-shadow group rounded-[14px] border border-ink bg-[#F05B3F] p-4 text-[#191A1C] no-underline transition-transform duration-150 hover:-translate-y-1",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between font-mono text-xs font-bold",
									children: [/* @__PURE__ */ jsx("span", { children: "01 · GST" }), /* @__PURE__ */ jsx("span", { children: "18%" })]
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2 font-display text-2xl font-bold",
									children: "₹1,180.00"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1 text-xs font-medium text-[#191A1C]",
									children: "₹1,000 base + ₹180 tax"
								})
							]
						}),
						/* @__PURE__ */ jsxs(Link, {
							to: "/tools/json-formatter",
							style: { transform: `translate3d(${parallax.x * -.4}px, ${parallax.y * .3}px, 0)` },
							className: "th-float-gentle-alt studio-shadow group rounded-[14px] border border-ink bg-[#191A1C] p-4 text-[#F4F0E7] no-underline transition-transform duration-150 hover:-translate-y-1",
							children: [/* @__PURE__ */ jsxs("div", {
								className: "flex items-center justify-between font-mono text-xs text-[#A9D2BD]",
								children: [/* @__PURE__ */ jsx("span", { children: "02 · JSON" }), /* @__PURE__ */ jsx("span", { children: "strict" })]
							}), /* @__PURE__ */ jsx("pre", {
								className: "mt-2 font-mono text-xs leading-relaxed text-[#F4F0E7]",
								children: `{\n  "ok": true,\n  "local": 100\n}`
							})]
						}),
						/* @__PURE__ */ jsxs(Link, {
							to: "/tools/word-counter",
							style: { transform: `translate3d(${parallax.x * .3}px, ${parallax.y * -.4}px, 0)` },
							className: "studio-shadow group rounded-[14px] border border-ink bg-[#F3CF4D] p-4 text-[#191A1C] no-underline transition-transform duration-150 hover:-translate-y-1",
							children: [
								/* @__PURE__ */ jsxs("div", {
									className: "flex items-center justify-between font-mono text-xs font-bold",
									children: [/* @__PURE__ */ jsx("span", { children: "03 · TEXT" }), /* @__PURE__ */ jsx("span", { children: "WORDS" })]
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-2 font-editorial text-2xl leading-none",
									children: "“Hello, world!”"
								}),
								/* @__PURE__ */ jsx("p", {
									className: "mt-1.5 font-mono text-xs font-bold",
									children: "2 words · 13 chars"
								})
							]
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "grid grid-cols-2 gap-3.5",
							children: [/* @__PURE__ */ jsxs(Link, {
								to: "/tools/pomodoro-timer",
								className: "studio-shadow group flex flex-col justify-between rounded-[14px] border border-ink bg-[#A9D2BD] p-3.5 text-[#191A1C] no-underline transition-transform duration-150 hover:-translate-y-1",
								children: [/* @__PURE__ */ jsx("span", {
									className: "font-mono text-[11px] font-bold",
									children: "TIMER"
								}), /* @__PURE__ */ jsx("span", {
									className: "mt-2 font-mono text-xl font-bold",
									children: "25:00"
								})]
							}), /* @__PURE__ */ jsxs(Link, {
								to: "/tools/qr-generator",
								className: "studio-shadow group flex flex-col justify-between rounded-[14px] border border-ink bg-surface p-3.5 text-ink no-underline transition-transform duration-150 hover:-translate-y-1",
								children: [/* @__PURE__ */ jsx("span", {
									className: "font-mono text-[11px] font-bold text-muted",
									children: "QR"
								}), /* @__PURE__ */ jsx("div", {
									className: "mt-1 grid w-8 grid-cols-3 gap-0.5 rounded border border-ink bg-white p-1",
									children: [
										1,
										1,
										1,
										1,
										0,
										1,
										1,
										0,
										1
									].map((on, i) => /* @__PURE__ */ jsx("span", {
										className: "h-1.5 w-1.5",
										style: { backgroundColor: on ? "#191A1C" : "transparent" }
									}, i))
								})]
							})]
						})
					]
				})
			})]
		})
	});
}
// src/components/home/EditorialMarquee.jsx
var ITEMS = [
	"CALCULATE",
	"CONVERT",
	"CREATE",
	"CODE",
	"FOCUS",
	"REPEAT"
];
function EditorialMarquee() {
	return /* @__PURE__ */ jsx("div", {
		"aria-label": "Utility actions",
		className: "th-marquee-wrap overflow-hidden border-y border-ink bg-[#191A1C] py-3 text-[#F4F0E7]",
		children: /* @__PURE__ */ jsx("div", {
			className: "th-marquee-track font-display text-sm font-bold tracking-widest uppercase",
			children: [0, 1].map((dup) => /* @__PURE__ */ jsx("div", {
				"aria-hidden": dup === 1 ? "true" : void 0,
				className: "flex shrink-0 items-center gap-6 px-3",
				children: ITEMS.map((word) => /* @__PURE__ */ jsxs("span", {
					className: "inline-flex items-center gap-6",
					children: [/* @__PURE__ */ jsx("span", { children: word }), /* @__PURE__ */ jsx("span", {
						className: "text-[#F3CF4D]",
						"aria-hidden": "true",
						children: "✳"
					})]
				}, `${dup}-${word}`))
			}, dup))
		})
	});
}
// src/components/common/FavoriteButton.jsx
function FavoriteButton({ active, onToggle, toolName, className = "" }) {
	return /* @__PURE__ */ jsx("button", {
		type: "button",
		onClick: (e) => {
			e.preventDefault();
			e.stopPropagation();
			onToggle();
		},
		"aria-pressed": active,
		"aria-label": active ? `Remove ${toolName} from favorites` : `Save ${toolName} to favorites`,
		className: `inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-[8px] border transition-colors ${active ? "border-ink bg-[#F3CF4D] text-[#191A1C]" : "border-line bg-surface text-muted hover:border-ink hover:text-ink"} ${className}`,
		children: /* @__PURE__ */ jsx(Bookmark, {
			className: "h-4 w-4",
			fill: active ? "currentColor" : "none",
			"aria-hidden": "true"
		})
	});
}
// src/components/cards/ToolPreview.jsx
function ToolPreview({ toolId }) {
	switch (toolId) {
		case "gst-calculator": return /* @__PURE__ */ jsxs("div", {
			"aria-hidden": "true",
			className: "mt-4 rounded-[10px] border border-line bg-surface-muted p-3 font-mono text-xs text-ink",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "flex items-center justify-between text-muted",
				children: [/* @__PURE__ */ jsx("span", { children: "₹1,000 + 18%" }), /* @__PURE__ */ jsx("span", {
					className: "rounded bg-[#F05B3F] px-1.5 py-0.5 text-[10px] font-bold text-[#191A1C]",
					children: "CGST+SGST"
				})]
			}), /* @__PURE__ */ jsxs("div", {
				className: "mt-1.5 flex items-baseline justify-between border-t border-dashed border-line pt-1.5 font-bold",
				children: [/* @__PURE__ */ jsx("span", { children: "Total" }), /* @__PURE__ */ jsx("span", {
					className: "text-sm",
					children: "₹1,180.00"
				})]
			})]
		});
		case "percentage-calculator": return /* @__PURE__ */ jsxs("div", {
			"aria-hidden": "true",
			className: "mt-4 flex items-center justify-between rounded-[10px] border border-line bg-surface-muted p-3",
			children: [/* @__PURE__ */ jsx("span", {
				className: "font-mono text-xs font-semibold text-ink",
				children: "20% of 150 = 30"
			}), /* @__PURE__ */ jsx("span", {
				className: "font-display text-xl font-bold text-[#9E2A14]",
				children: "%"
			})]
		});
		case "age-calculator": return /* @__PURE__ */ jsxs("div", {
			"aria-hidden": "true",
			className: "mt-4 flex items-center justify-between rounded-[10px] border border-line bg-surface-muted p-3 text-xs",
			children: [/* @__PURE__ */ jsx("span", {
				className: "font-mono text-muted",
				children: "14 Mar 2000"
			}), /* @__PURE__ */ jsx("span", {
				className: "rounded bg-[#F05B3F] px-2 py-0.5 font-mono font-bold text-[#191A1C]",
				children: "26y 9m 12d"
			})]
		});
		case "json-formatter": return /* @__PURE__ */ jsxs("div", {
			"aria-hidden": "true",
			className: "mt-4 rounded-[10px] border border-[#2F323A] bg-[#191A1C] p-3 font-mono text-xs text-[#F4F0E7]",
			children: [
				/* @__PURE__ */ jsx("div", { children: "{" }),
				/* @__PURE__ */ jsx("div", {
					className: "pl-3 text-[#A9D2BD]",
					children: `"status": "valid",`
				}),
				/* @__PURE__ */ jsx("div", {
					className: "pl-3 text-[#F3CF4D]",
					children: `"indent": 2`
				}),
				/* @__PURE__ */ jsx("div", { children: "}" })
			]
		});
		case "uuid-generator": return /* @__PURE__ */ jsxs("div", {
			"aria-hidden": "true",
			className: "mt-4 flex items-center justify-between rounded-[10px] border border-[#2F323A] bg-[#191A1C] p-3 font-mono text-xs text-[#F4F0E7]",
			children: [/* @__PURE__ */ jsx("span", { children: "3f2a8c1e-4b9d…" }), /* @__PURE__ */ jsx("span", {
				className: "rounded bg-[#365DCE] px-1.5 py-0.5 text-[10px] font-bold text-white",
				children: "v4"
			})]
		});
		case "word-counter": return /* @__PURE__ */ jsxs("div", {
			"aria-hidden": "true",
			className: "mt-4 flex items-baseline justify-between rounded-[10px] border border-line bg-surface-muted p-3",
			children: [/* @__PURE__ */ jsx("span", {
				className: "font-editorial text-xl text-ink",
				children: "“Hello, world!”"
			}), /* @__PURE__ */ jsx("span", {
				className: "rounded bg-[#F3CF4D] px-2 py-0.5 font-mono text-xs font-bold text-[#191A1C]",
				children: "2 words"
			})]
		});
		case "case-converter": return /* @__PURE__ */ jsxs("div", {
			"aria-hidden": "true",
			className: "mt-4 flex items-center justify-between rounded-[10px] border border-line bg-surface-muted p-3 font-mono text-xs",
			children: [
				/* @__PURE__ */ jsx("span", {
					className: "text-muted",
					children: "helloWorld"
				}),
				/* @__PURE__ */ jsx("span", {
					"aria-hidden": "true",
					children: "→"
				}),
				/* @__PURE__ */ jsx("span", {
					className: "rounded bg-[#F3CF4D] px-2 py-0.5 font-bold text-[#191A1C]",
					children: "HELLO_WORLD"
				})
			]
		});
		case "qr-generator": return /* @__PURE__ */ jsxs("div", {
			"aria-hidden": "true",
			className: "mt-4 flex items-center justify-between rounded-[10px] border border-line bg-surface-muted p-3",
			children: [/* @__PURE__ */ jsx("span", {
				className: "font-mono text-xs text-muted",
				children: "https://…"
			}), /* @__PURE__ */ jsx("div", {
				className: "grid grid-cols-3 gap-0.5 rounded border border-ink bg-white p-1",
				children: [
					1,
					1,
					1,
					1,
					0,
					1,
					1,
					0,
					1
				].map((on, i) => /* @__PURE__ */ jsx("span", {
					className: "h-2 w-2",
					style: { backgroundColor: on ? "#191A1C" : "transparent" }
				}, i))
			})]
		});
		case "image-compressor": return /* @__PURE__ */ jsxs("div", {
			"aria-hidden": "true",
			className: "mt-4 flex items-center justify-between rounded-[10px] border border-line bg-surface-muted p-3 text-xs",
			children: [/* @__PURE__ */ jsx("span", {
				className: "font-mono text-muted line-through",
				children: "4.0 MB"
			}), /* @__PURE__ */ jsx("span", {
				className: "rounded bg-[#A9D2BD] px-2 py-0.5 font-mono font-bold text-[#191A1C]",
				children: "600 KB (-85%)"
			})]
		});
		case "pomodoro-timer": return /* @__PURE__ */ jsxs("div", {
			"aria-hidden": "true",
			className: "mt-4 flex items-center justify-between rounded-[10px] border border-line bg-surface-muted p-3",
			children: [/* @__PURE__ */ jsx("span", {
				className: "font-mono text-lg font-bold text-ink",
				children: "25:00"
			}), /* @__PURE__ */ jsx("span", {
				className: "rounded bg-[#A9D2BD] px-2 py-0.5 text-xs font-bold text-[#191A1C]",
				children: "Focus"
			})]
		});
		default: return null;
	}
}
// src/components/cards/ToolCard.jsx
function ToolCard({ tool, isFavorite = false, onToggleFavorite, variant = "standard", className = "" }) {
	const cat = categoryById[tool.category];
	const isCompact = variant === "compact";
	return /* @__PURE__ */ jsxs("article", {
		className: `th-card group flex flex-col justify-between rounded-[12px] border border-ink/80 bg-surface ${isCompact ? "p-4" : "p-5"} ${className}`,
		children: [/* @__PURE__ */ jsxs("div", { children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ jsx("span", {
					className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-ink",
					style: {
						backgroundColor: cat?.fill || "#F3CF4D",
						color: cat?.textOnFill || "#191A1C"
					},
					children: /* @__PURE__ */ jsx(ToolIcon, {
						name: tool.icon,
						className: "h-5 w-5"
					})
				}), onToggleFavorite && /* @__PURE__ */ jsx("div", {
					className: "relative z-10",
					children: /* @__PURE__ */ jsx(FavoriteButton, {
						active: isFavorite,
						onToggle: () => onToggleFavorite(tool.id),
						toolName: tool.name
					})
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-4",
				children: [/* @__PURE__ */ jsx("h3", {
					className: "font-display text-lg font-bold tracking-tight text-ink",
					children: /* @__PURE__ */ jsx(Link, {
						to: tool.route,
						className: "th-card-link text-ink",
						children: tool.name
					})
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-1 text-sm leading-relaxed text-muted",
					children: tool.description
				})]
			}),
			!isCompact && /* @__PURE__ */ jsx(ToolPreview, { toolId: tool.id })
		] }), /* @__PURE__ */ jsxs("div", {
			className: "mt-4 flex items-center justify-between border-t border-line pt-3 text-xs font-semibold",
			children: [/* @__PURE__ */ jsxs("span", {
				className: "inline-flex items-center gap-1.5 font-mono uppercase tracking-wide text-muted",
				children: [/* @__PURE__ */ jsx("span", {
					className: "h-2 w-2 rounded-full border border-ink/40",
					style: { backgroundColor: cat?.fill || "#F3CF4D" },
					"aria-hidden": "true"
				}), cat?.name]
			}), /* @__PURE__ */ jsx(ArrowRight, {
				className: "h-4 w-4 text-ink transition-transform duration-150 group-hover:translate-x-0.5",
				"aria-hidden": "true"
			})]
		})]
	});
}
// src/components/home/CategoryStations.jsx
function CategoryGraphic({ categoryId }) {
	if (categoryId === "calculators") return /* @__PURE__ */ jsx("span", {
		className: "font-display text-4xl font-bold leading-none opacity-80 sm:text-5xl",
		"aria-hidden": "true",
		children: "% ÷ ×"
	});
	if (categoryId === "developer") return /* @__PURE__ */ jsx("span", {
		className: "font-mono text-4xl font-bold leading-none opacity-80 sm:text-5xl",
		"aria-hidden": "true",
		children: "{ }"
	});
	if (categoryId === "text") return /* @__PURE__ */ jsx("span", {
		className: "font-editorial text-5xl leading-none opacity-80 sm:text-6xl",
		"aria-hidden": "true",
		children: "Aa"
	});
	return /* @__PURE__ */ jsx("span", {
		className: "font-mono text-4xl font-bold leading-none opacity-80 sm:text-5xl",
		"aria-hidden": "true",
		children: "▣ ◷"
	});
}
function CategoryStations({ isFavorite, onToggleFavorite }) {
	return /* @__PURE__ */ jsxs("section", {
		"aria-labelledby": "categories-heading",
		className: "mx-auto max-w-[1200px] space-y-10 px-4 py-12 sm:px-6",
		children: [/* @__PURE__ */ jsxs("div", {
			className: "flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-4",
			children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
				id: "categories-heading",
				className: "font-display text-2xl font-bold tracking-tight sm:text-3xl",
				children: "Four workshops"
			}), /* @__PURE__ */ jsx("p", {
				className: "mt-1 text-sm text-muted",
				children: "Each category has its own craft and visual rhythm."
			})] }), /* @__PURE__ */ jsxs(Link, {
				to: "/tools",
				className: "inline-flex items-center gap-1 text-sm font-semibold text-ink no-underline hover:opacity-75",
				children: ["Explore all tools", /* @__PURE__ */ jsx(ArrowRight, {
					className: "h-4 w-4",
					"aria-hidden": "true"
				})]
			})]
		}), categories.map((cat) => {
			const tools = getToolsByCategory(cat.id);
			if (tools.length === 0) return null;
			return /* @__PURE__ */ jsxs("div", {
				className: "studio-shadow overflow-hidden rounded-[14px] border border-ink bg-surface",
				children: [/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center justify-between gap-4 border-b border-ink px-5 py-5 sm:px-6",
					style: {
						backgroundColor: cat.fill,
						color: cat.textOnFill
					},
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-3.5",
						children: [/* @__PURE__ */ jsx("span", {
							className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-ink bg-white text-[#191A1C]",
							children: /* @__PURE__ */ jsx(ToolIcon, {
								name: cat.icon,
								className: "h-5 w-5"
							})
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
							className: "flex items-center gap-2.5",
							children: [/* @__PURE__ */ jsxs("span", {
								className: "font-mono text-xs font-bold",
								children: [
									cat.number,
									" · ",
									cat.verb
								]
							}), /* @__PURE__ */ jsxs("span", {
								className: "rounded-full border border-current/25 px-2 py-0.5 font-mono text-[11px] font-semibold",
								children: [
									tools.length,
									" ",
									tools.length === 1 ? "tool" : "tools"
								]
							})]
						}), /* @__PURE__ */ jsx("h3", {
							className: "font-display text-2xl font-bold tracking-tight",
							children: cat.name
						})] })]
					}), /* @__PURE__ */ jsxs("div", {
						className: "flex items-center gap-6",
						children: [/* @__PURE__ */ jsx("div", {
							className: "hidden sm:block",
							children: /* @__PURE__ */ jsx(CategoryGraphic, { categoryId: cat.id })
						}), /* @__PURE__ */ jsxs(Link, {
							to: `/category/${cat.id}`,
							className: "inline-flex min-h-[40px] items-center gap-1.5 rounded-[10px] border border-ink bg-white px-3.5 py-1.5 text-sm font-bold text-[#191A1C] no-underline transition-transform hover:-translate-y-0.5",
							children: ["View all", /* @__PURE__ */ jsx(ArrowRight, {
								className: "h-3.5 w-3.5",
								"aria-hidden": "true"
							})]
						})]
					})]
				}), /* @__PURE__ */ jsxs("div", {
					className: "p-5 sm:p-6",
					children: [/* @__PURE__ */ jsx("p", {
						className: "mb-4 text-sm text-muted",
						children: cat.description
					}), /* @__PURE__ */ jsx("div", {
						className: `grid gap-4 ${tools.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`,
						children: tools.map((tool) => /* @__PURE__ */ jsx(ToolCard, {
							tool,
							isFavorite: isFavorite(tool.id),
							onToggleFavorite
						}, tool.id))
					})]
				})]
			}, cat.id);
		})]
	});
}
// src/hooks/useRecentTools.js
var EMPTY = [];
var MAX_RECENT = 6;
function useRecentTools() {
	const [rawRecent, setRawRecent] = useLocalStorage("recent", EMPTY);
	const recentIds = useMemo(() => {
		if (!Array.isArray(rawRecent)) return EMPTY;
		return rawRecent.filter((id) => typeof id === "string" && Boolean(toolById[id])).slice(0, MAX_RECENT);
	}, [rawRecent]);
	return {
		recentIds,
		recentTools: useMemo(() => recentIds.map((id) => toolById[id]).filter(Boolean), [recentIds]),
		recordToolVisit: useCallback((id) => {
			if (!toolById[id]) return;
			setRawRecent((prev) => {
				return [id, ...(Array.isArray(prev) ? prev.filter((item) => Boolean(toolById[item])) : []).filter((item) => item !== id)].slice(0, MAX_RECENT);
			});
		}, [setRawRecent])
	};
}
// src/routes/home.jsx
var home_exports = /* @__PURE__ */ __exportAll({
	default: () => home_default,
	meta: () => meta$7
});
function meta$7() {
	return [
		{ title: `${siteConfig.brandName} — Small tools. Big time saved.` },
		{
			name: "description",
			content: siteConfig.description
		},
		{
			tagName: "link",
			rel: "canonical",
			href: `${siteConfig.baseUrl}/`
		},
		{
			property: "og:title",
			content: `${siteConfig.brandName} — Small tools. Big time saved.`
		},
		{
			property: "og:description",
			content: siteConfig.description
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: `${siteConfig.baseUrl}/`
		},
		{
			property: "og:image",
			content: `${siteConfig.baseUrl}${siteConfig.ogImage}`
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	];
}
var home_default = UNSAFE_withComponentProps(function Home() {
	const hydrated = useHydrated();
	const { favorites, isFavorite, toggleFavorite } = useFavorites();
	const { recentTools } = useRecentTools();
	const featuredTools = useMemo(() => activeTools.filter((t) => t.featured).slice(0, 4), []);
	const favoriteTools = useMemo(() => favorites.map((id) => toolById[id]).filter(Boolean), [favorites]);
	const recentlyAdded = useMemo(() => [...activeTools].sort((a, b) => b.dateAdded.localeCompare(a.dateAdded)).slice(0, 3), []);
	return /* @__PURE__ */ jsxs(PageShell, { children: [
		/* @__PURE__ */ jsx(HeroWorkbench, {}),
		/* @__PURE__ */ jsx(EditorialMarquee, {}),
		featuredTools.length > 0 && /* @__PURE__ */ jsxs("section", {
			"aria-labelledby": "featured-heading",
			className: "mx-auto max-w-[1200px] px-4 pt-12 sm:px-6",
			children: [/* @__PURE__ */ jsxs("div", {
				className: "mb-5 flex items-baseline justify-between gap-4",
				children: [/* @__PURE__ */ jsx("h2", {
					id: "featured-heading",
					className: "font-display text-2xl font-bold tracking-tight sm:text-3xl",
					children: "Featured utilities"
				}), /* @__PURE__ */ jsxs(Link, {
					to: "/tools",
					className: "inline-flex items-center gap-1 text-sm font-semibold text-ink no-underline hover:opacity-75",
					children: [
						"All ",
						activeTools.length,
						" tools",
						/* @__PURE__ */ jsx(ArrowRight, {
							className: "h-4 w-4",
							"aria-hidden": "true"
						})
					]
				})]
			}), /* @__PURE__ */ jsx("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-12",
				children: featuredTools.map((tool, i) => /* @__PURE__ */ jsx("div", {
					className: i === 0 || i === 3 ? "lg:col-span-7" : "lg:col-span-5",
					children: /* @__PURE__ */ jsx(ToolCard, {
						tool,
						isFavorite: hydrated && isFavorite(tool.id),
						onToggleFavorite: toggleFavorite,
						className: "h-full"
					})
				}, tool.id))
			})]
		}),
		hydrated && (recentTools.length > 0 || favoriteTools.length > 0) && /* @__PURE__ */ jsxs("section", {
			"aria-labelledby": "returning-heading",
			className: "mx-auto max-w-[1200px] space-y-6 px-4 pt-12 sm:px-6",
			children: [
				/* @__PURE__ */ jsx("h2", {
					id: "returning-heading",
					className: "font-display text-2xl font-bold tracking-tight sm:text-3xl",
					children: "Pick up where you left off"
				}),
				recentTools.length > 0 && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
					className: "mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-muted",
					children: "Recently used"
				}), /* @__PURE__ */ jsx("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: recentTools.slice(0, 3).map((tool) => /* @__PURE__ */ jsx(ToolCard, {
						tool,
						variant: "compact",
						isFavorite: isFavorite(tool.id),
						onToggleFavorite: toggleFavorite
					}, tool.id))
				})] }),
				favoriteTools.length > 0 && /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h3", {
					className: "mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-muted",
					children: "Saved favorites"
				}), /* @__PURE__ */ jsx("div", {
					className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
					children: favoriteTools.map((tool) => /* @__PURE__ */ jsx(ToolCard, {
						tool,
						variant: "compact",
						isFavorite: true,
						onToggleFavorite: toggleFavorite
					}, tool.id))
				})] })
			]
		}),
		/* @__PURE__ */ jsx(CategoryStations, {
			isFavorite: (id) => hydrated && isFavorite(id),
			onToggleFavorite: toggleFavorite
		}),
		recentlyAdded.length > 0 && /* @__PURE__ */ jsxs("section", {
			"aria-labelledby": "recent-added-heading",
			className: "mx-auto max-w-[1200px] px-4 pb-6 pt-2 sm:px-6",
			children: [/* @__PURE__ */ jsx("h2", {
				id: "recent-added-heading",
				className: "mb-4 font-display text-2xl font-bold tracking-tight sm:text-3xl",
				children: "Recently added"
			}), /* @__PURE__ */ jsx("div", {
				className: "grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: recentlyAdded.map((tool) => /* @__PURE__ */ jsx(ToolCard, {
					tool,
					variant: "compact",
					isFavorite: hydrated && isFavorite(tool.id),
					onToggleFavorite: toggleFavorite
				}, tool.id))
			})]
		})
	] });
});
// src/components/layout/BackButton.jsx
function BackButton({ fallbackTo = "/", fallbackLabel = "Back" }) {
	const navigate = useNavigate();
	const { getHasInAppHistory } = useNavigationHistory();
	const handleBack = () => {
		if (getHasInAppHistory()) navigate(-1);
		else navigate(fallbackTo);
	};
	return /* @__PURE__ */ jsxs("button", {
		type: "button",
		onClick: handleBack,
		className: "inline-flex min-h-[44px] items-center gap-2 rounded-[12px] border-[1.5px] border-line bg-surface px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:border-ink",
		children: [/* @__PURE__ */ jsx(ArrowLeft, {
			className: "h-4 w-4",
			"aria-hidden": "true"
		}), /* @__PURE__ */ jsx("span", { children: fallbackLabel })]
	});
}
// src/routes/tools.jsx
var tools_exports = /* @__PURE__ */ __exportAll({
	default: () => tools_default,
	meta: () => meta$6
});
function meta$6() {
	return [
		{ title: `Explore Tools — ${siteConfig.brandName}` },
		{
			name: "description",
			content: `Search and filter all browser-based utilities on ${siteConfig.brandName}.`
		},
		{
			tagName: "link",
			rel: "canonical",
			href: `${siteConfig.baseUrl}/tools`
		},
		{
			property: "og:title",
			content: `Explore Tools — ${siteConfig.brandName}`
		},
		{
			property: "og:type",
			content: "website"
		}
	];
}
var tools_default = UNSAFE_withComponentProps(function ToolsRoute() {
	const [searchParams, setSearchParams] = useSearchParams();
	const query = searchParams.get("q") || "";
	const category = searchParams.get("category") || "";
	const favoritesOnly = searchParams.get("favorites") === "1";
	const hydrated = useHydrated();
	const { favorites, isFavorite, toggleFavorite } = useFavorites();
	const baseList = useMemo(() => {
		if (!favoritesOnly) return activeTools;
		return activeTools.filter((t) => favorites.includes(t.id));
	}, [favoritesOnly, favorites]);
	const results = useMemo(() => searchTools(baseList, query, category), [
		baseList,
		query,
		category
	]);
	const updateParams = (nextQ, nextCat, nextFav = favoritesOnly) => {
		const next = new URLSearchParams();
		if (nextQ) next.set("q", nextQ);
		if (nextCat) next.set("category", nextCat);
		if (nextFav) next.set("favorites", "1");
		setSearchParams(next, { replace: true });
	};
	return /* @__PURE__ */ jsx(PageShell, { children: /* @__PURE__ */ jsxs("div", {
		className: "mx-auto max-w-[1200px] px-4 py-8 sm:px-6",
		children: [
			/* @__PURE__ */ jsx(BackButton, {
				fallbackTo: "/",
				fallbackLabel: "Back to home"
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-4 flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-5",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
					className: "font-display text-3xl font-bold tracking-tight",
					children: favoritesOnly ? "Saved favorites" : "Explore tools"
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-1 text-sm text-muted",
					children: "Browse the full directory or filter by category. Everything runs locally."
				})] }), /* @__PURE__ */ jsxs("p", {
					className: "font-mono text-sm font-medium text-muted",
					"aria-live": "polite",
					children: [
						results.length,
						" ",
						results.length === 1 ? "tool" : "tools"
					]
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-6 grid gap-8 lg:grid-cols-[220px_1fr]",
				children: [/* @__PURE__ */ jsx("aside", {
					"aria-label": "Category filters",
					className: "hidden lg:block",
					children: /* @__PURE__ */ jsxs("nav", {
						className: "sticky top-20 space-y-1",
						children: [
							/* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: () => updateParams(query, "", false),
								"aria-pressed": !category && !favoritesOnly,
								className: `flex min-h-[40px] w-full items-center justify-between rounded-[8px] px-3 text-left text-sm font-medium transition-colors ${!category && !favoritesOnly ? "bg-[#191A1C] font-semibold text-[#F4F0E7]" : "text-muted hover:bg-surface-muted hover:text-ink"}`,
								children: [/* @__PURE__ */ jsx("span", { children: "All tools" }), /* @__PURE__ */ jsx("span", {
									className: "font-mono text-xs",
									children: activeTools.length
								})]
							}),
							/* @__PURE__ */ jsxs("button", {
								type: "button",
								onClick: () => updateParams(query, "", true),
								"aria-pressed": favoritesOnly,
								className: `flex min-h-[40px] w-full items-center justify-between rounded-[8px] px-3 text-left text-sm font-medium transition-colors ${favoritesOnly ? "bg-[#F3CF4D] font-semibold text-[#191A1C]" : "text-muted hover:bg-surface-muted hover:text-ink"}`,
								children: [/* @__PURE__ */ jsx("span", { children: "Saved" }), /* @__PURE__ */ jsx("span", {
									className: "font-mono text-xs",
									children: hydrated ? favorites.length : 0
								})]
							}),
							/* @__PURE__ */ jsx("div", { className: "my-2 border-t border-line" }),
							categories.map((cat) => {
								const selected = category === cat.id && !favoritesOnly;
								const count = activeTools.filter((t) => t.category === cat.id).length;
								return /* @__PURE__ */ jsxs("button", {
									type: "button",
									onClick: () => updateParams(query, selected ? "" : cat.id, false),
									"aria-pressed": selected,
									className: `flex min-h-[40px] w-full items-center justify-between rounded-[8px] px-3 text-left text-sm font-medium transition-colors ${selected ? "bg-[#191A1C] font-semibold text-[#F4F0E7]" : "text-muted hover:bg-surface-muted hover:text-ink"}`,
									children: [/* @__PURE__ */ jsxs("span", {
										className: "flex items-center gap-2",
										children: [/* @__PURE__ */ jsx("span", {
											className: "h-2.5 w-2.5 rounded-full border border-ink/40",
											style: { backgroundColor: cat.fill },
											"aria-hidden": "true"
										}), cat.name]
									}), /* @__PURE__ */ jsx("span", {
										className: "font-mono text-xs",
										children: count
									})]
								}, cat.id);
							})
						]
					})
				}), /* @__PURE__ */ jsxs("div", {
					className: "min-w-0 space-y-5",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex flex-col gap-3 sm:flex-row sm:items-center",
						children: [/* @__PURE__ */ jsxs("div", {
							className: "relative flex-1",
							children: [
								/* @__PURE__ */ jsx(Search, {
									className: "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ jsx("label", {
									htmlFor: "tools-filter-search",
									className: "sr-only",
									children: "Filter tools"
								}),
								/* @__PURE__ */ jsx("input", {
									id: "tools-filter-search",
									type: "search",
									value: query,
									onChange: (e) => updateParams(e.target.value, category),
									placeholder: "Filter by name, keyword, or task…",
									className: "min-h-[44px] w-full rounded-[10px] border border-ink/70 bg-surface pl-10 pr-4 text-sm text-ink placeholder:text-muted focus:border-ink focus:outline-none"
								})
							]
						}), /* @__PURE__ */ jsxs("div", {
							className: "lg:hidden",
							children: [/* @__PURE__ */ jsx("label", {
								htmlFor: "mobile-category-select",
								className: "sr-only",
								children: "Category"
							}), /* @__PURE__ */ jsxs("select", {
								id: "mobile-category-select",
								value: favoritesOnly ? "__favorites__" : category,
								onChange: (e) => {
									const val = e.target.value;
									if (val === "__favorites__") updateParams(query, "", true);
									else updateParams(query, val, false);
								},
								className: "min-h-[44px] w-full rounded-[10px] border border-ink/70 bg-surface px-3 text-sm font-medium text-ink",
								children: [
									/* @__PURE__ */ jsxs("option", {
										value: "",
										children: [
											"All categories (",
											activeTools.length,
											")"
										]
									}),
									/* @__PURE__ */ jsxs("option", {
										value: "__favorites__",
										children: [
											"Saved (",
											hydrated ? favorites.length : 0,
											")"
										]
									}),
									categories.map((cat) => /* @__PURE__ */ jsx("option", {
										value: cat.id,
										children: cat.name
									}, cat.id))
								]
							})]
						})]
					}), results.length === 0 ? /* @__PURE__ */ jsxs("div", {
						className: "rounded-[12px] border border-ink bg-surface p-8 text-center",
						children: [
							/* @__PURE__ */ jsx("p", {
								className: "font-display text-base font-bold text-ink",
								children: favoritesOnly ? "No saved tools yet" : "No matching tools"
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-1 text-sm text-muted",
								children: favoritesOnly ? "Use the bookmark button on any tool card to save it here." : "Clear the search or switch category to see all available utilities."
							}),
							/* @__PURE__ */ jsx("button", {
								type: "button",
								onClick: () => updateParams("", "", false),
								className: "mt-4 inline-flex min-h-[40px] items-center rounded-[10px] border border-ink bg-[#F3CF4D] px-4 py-2 text-sm font-bold text-[#191A1C]",
								children: "Show all tools"
							})
						]
					}) : /* @__PURE__ */ jsx("div", {
						className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-3",
						children: results.map((tool) => /* @__PURE__ */ jsx(ToolCard, {
							tool,
							isFavorite: hydrated && isFavorite(tool.id),
							onToggleFavorite: toggleFavorite
						}, tool.id))
					})]
				})]
			})
		]
	}) });
});
// src/routes/not-found.jsx
var not_found_exports = /* @__PURE__ */ __exportAll({
	default: () => not_found_default,
	meta: () => meta$5
});
function meta$5() {
	return [{ title: `Page Not Found — ${siteConfig.brandName}` }, {
		name: "robots",
		content: "noindex"
	}];
}
var not_found_default = UNSAFE_withComponentProps(function NotFound() {
	return /* @__PURE__ */ jsx(PageShell, { children: /* @__PURE__ */ jsxs("div", {
		className: "mx-auto max-w-[1200px] px-4 py-8 sm:px-6",
		children: [/* @__PURE__ */ jsx(BackButton, {
			fallbackTo: "/",
			fallbackLabel: "Back to home"
		}), /* @__PURE__ */ jsxs("div", {
			className: "mt-6 rounded-[20px] border-[1.5px] border-line bg-surface p-8",
			children: [
				/* @__PURE__ */ jsx("p", {
					className: "font-mono text-sm font-semibold text-muted",
					children: "404"
				}),
				/* @__PURE__ */ jsx("h1", {
					className: "mt-2 font-display text-3xl font-extrabold",
					children: "Page not found"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "mt-2 text-muted",
					children: "The page or tool you requested does not exist or is currently inactive."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-6 flex flex-wrap gap-3",
					children: [/* @__PURE__ */ jsx(Link, {
						to: "/",
						className: "inline-flex min-h-[44px] items-center rounded-[10px] bg-ink px-5 py-2.5 text-sm font-medium text-surface no-underline hover:opacity-90",
						children: "Back to home"
					}), /* @__PURE__ */ jsx(Link, {
						to: "/tools",
						className: "inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-line bg-bg px-5 py-2.5 font-semibold text-ink",
						children: "All tools"
					})]
				})
			]
		})]
	}) });
});
// src/routes/category.jsx
var category_exports = /* @__PURE__ */ __exportAll({
	default: () => category_default,
	meta: () => meta$4
});
function meta$4({ params }) {
	const cat = categoryById[params.id];
	if (!cat) return [{ title: `Not Found — ${siteConfig.brandName}` }, {
		name: "robots",
		content: "noindex"
	}];
	return [
		{ title: `${cat.name} Tools — ${siteConfig.brandName}` },
		{
			name: "description",
			content: cat.description
		},
		{
			tagName: "link",
			rel: "canonical",
			href: `${siteConfig.baseUrl}/category/${cat.id}`
		},
		{
			property: "og:title",
			content: `${cat.name} Tools — ${siteConfig.brandName}`
		},
		{
			property: "og:description",
			content: cat.description
		}
	];
}
var category_default = UNSAFE_withComponentProps(function CategoryRoute() {
	const { id } = useParams();
	const cat = categoryById[id];
	const hydrated = useHydrated();
	const { isFavorite, toggleFavorite } = useFavorites();
	if (!cat) return /* @__PURE__ */ jsx(not_found_default, {});
	const items = getToolsByCategory(id);
	return /* @__PURE__ */ jsx(PageShell, { children: /* @__PURE__ */ jsxs("div", {
		className: "mx-auto max-w-[1200px] px-4 py-8 sm:px-6",
		children: [
			/* @__PURE__ */ jsxs("div", {
				className: "flex flex-wrap items-center gap-3",
				children: [/* @__PURE__ */ jsx(BackButton, {
					fallbackTo: "/",
					fallbackLabel: "Back to home"
				}), /* @__PURE__ */ jsx("nav", {
					"aria-label": "Breadcrumb",
					className: "text-sm text-muted",
					children: /* @__PURE__ */ jsxs("ol", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
								to: "/",
								className: "no-underline hover:text-ink",
								children: "Home"
							}) }),
							/* @__PURE__ */ jsx("li", {
								"aria-hidden": "true",
								children: "/"
							}),
							/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
								to: "/tools",
								className: "no-underline hover:text-ink",
								children: "Explore Tools"
							}) }),
							/* @__PURE__ */ jsx("li", {
								"aria-hidden": "true",
								children: "/"
							}),
							/* @__PURE__ */ jsx("li", {
								className: "font-medium text-ink",
								children: cat.name
							})
						]
					})
				})]
			}),
			/* @__PURE__ */ jsxs("div", {
				className: "mt-6 flex items-center gap-3.5 border-b border-line pb-5",
				children: [/* @__PURE__ */ jsx("span", {
					className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-ink",
					style: {
						backgroundColor: cat.fill,
						color: cat.textOnFill
					},
					children: /* @__PURE__ */ jsx(ToolIcon, {
						name: cat.icon,
						className: "h-5 w-5"
					})
				}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsxs("div", {
					className: "flex items-center gap-2.5",
					children: [
						/* @__PURE__ */ jsx("span", {
							className: "font-mono text-xs font-bold text-muted",
							children: cat.number
						}),
						/* @__PURE__ */ jsx("h1", {
							className: "font-display text-3xl font-bold tracking-tight",
							children: cat.name
						}),
						/* @__PURE__ */ jsxs("span", {
							className: "rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-xs font-medium text-muted",
							children: [
								items.length,
								" ",
								items.length === 1 ? "tool" : "tools"
							]
						})
					]
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-1 text-sm text-muted",
					children: cat.description
				})] })]
			}),
			/* @__PURE__ */ jsx("div", {
				className: "mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
				children: items.map((tool) => /* @__PURE__ */ jsx(ToolCard, {
					tool,
					isFavorite: hydrated && isFavorite(tool.id),
					onToggleFavorite: toggleFavorite
				}, tool.id))
			})
		]
	}) });
});
// src/registry/loaders.js
var modules = /* #__PURE__ */ Object.assign({
	"../tools/calculators/age-calculator/index.jsx": () => import("./assets/age-calculator-DQ3rfcpw.js"),
	"../tools/calculators/gst-calculator/index.jsx": () => import("./assets/gst-calculator-DgC9MTjU.js"),
	"../tools/calculators/percentage-calculator/index.jsx": () => import("./assets/percentage-calculator-BnJWxH7J.js"),
	"../tools/developer/json-formatter/index.jsx": () => import("./assets/json-formatter--adx07Jb.js"),
	"../tools/developer/uuid-generator/index.jsx": () => import("./assets/uuid-generator-D3DVQlfo.js"),
	"../tools/everyday/image-compressor/index.jsx": () => import("./assets/image-compressor-5BrWhxVE.js"),
	"../tools/everyday/pomodoro-timer/index.jsx": () => import("./assets/pomodoro-timer-noTKCcIk.js"),
	"../tools/everyday/qr-generator/index.jsx": () => import("./assets/qr-generator-wRCCA0PB.js"),
	"../tools/text/case-converter/index.jsx": () => import("./assets/case-converter-BoQ0Kotf.js"),
	"../tools/text/word-counter/index.jsx": () => import("./assets/word-counter-Cn3N3YFF.js")
});
var lazyComponents = /* @__PURE__ */ new Map();
for (const tool of activeTools) {
	const loader = modules[`../tools/${tool.component}/index.jsx`];
	if (loader) lazyComponents.set(tool.id, lazy(loader));
}
function getToolComponent(toolId) {
	return lazyComponents.get(toolId) || null;
}
// src/components/common/ErrorBoundary.jsx
var ToolErrorBoundary = class extends Component {
	constructor(props) {
		super(props);
		this.state = {
			hasError: false,
			error: null
		};
	}
	static getDerivedStateFromError(error) {
		return {
			hasError: true,
			error
		};
	}
	handleReload = () => {
		this.setState({
			hasError: false,
			error: null
		});
		if (typeof window !== "undefined") window.location.reload();
	};
	render() {
		if (this.state.hasError) {
			const msg = this.state.error?.message || "";
			const isChunkError = /failed to fetch dynamically imported module|loading chunk|importing a module script failed/i.test(msg);
			return /* @__PURE__ */ jsxs("div", {
				role: "alert",
				className: "rounded-[20px] border-[1.5px] border-error bg-surface p-6 sm:p-8",
				children: [
					/* @__PURE__ */ jsx("h2", {
						className: "font-display text-xl font-bold text-error",
						children: isChunkError ? "Failed to load tool module" : "This tool ran into an error"
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-2 text-sm text-muted",
						children: isChunkError ? "The browser could not load this tool's script bundle. Reload the page to fetch the latest version." : "Something unexpected happened inside this tool workspace. Your data stays on this device."
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-5 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ jsx("button", {
							type: "button",
							onClick: this.handleReload,
							className: "inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-ink bg-primary px-5 py-2 font-semibold text-white",
							children: "Reload"
						}), /* @__PURE__ */ jsx(Link, {
							to: "/tools",
							className: "inline-flex min-h-[44px] items-center rounded-[12px] border-[1.5px] border-line bg-bg px-5 py-2 font-semibold text-ink",
							children: "Back to all tools"
						})]
					})
				]
			});
		}
		return this.props.children;
	}
};
// src/routes/tool.jsx
var tool_exports = /* @__PURE__ */ __exportAll({
	default: () => tool_default,
	meta: () => meta$3
});
function meta$3({ params }) {
	const tool = toolById[params.id];
	if (!tool) return [{ title: `Not Found — ${siteConfig.brandName}` }, {
		name: "robots",
		content: "noindex"
	}];
	const url = `${siteConfig.baseUrl}${tool.route}`;
	return [
		{ title: `${tool.seo.title} | ${siteConfig.brandName}` },
		{
			name: "description",
			content: tool.seo.description
		},
		{
			tagName: "link",
			rel: "canonical",
			href: url
		},
		{
			property: "og:title",
			content: `${tool.seo.title} | ${siteConfig.brandName}`
		},
		{
			property: "og:description",
			content: tool.seo.description
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			property: "og:url",
			content: url
		},
		{
			property: "og:image",
			content: `${siteConfig.baseUrl}${siteConfig.ogImage}`
		},
		{
			name: "twitter:card",
			content: "summary_large_image"
		}
	];
}
var tool_default = UNSAFE_withComponentProps(function ToolRoute() {
	const { id } = useParams();
	const tool = toolById[id];
	const hydrated = useHydrated();
	const { isFavorite, toggleFavorite } = useFavorites();
	const { recordToolVisit } = useRecentTools();
	useEffect(() => {
		if (tool?.id) recordToolVisit(tool.id);
	}, [tool?.id, recordToolVisit]);
	if (!tool) return /* @__PURE__ */ jsx(not_found_default, {});
	const cat = categoryById[tool.category];
	const ToolComponent = getToolComponent(tool.id);
	const related = getRelatedTools(tool, 3);
	const webAppJsonLd = {
		"@context": "https://schema.org",
		"@type": "WebApplication",
		name: tool.name,
		description: tool.seo.description,
		url: `${siteConfig.baseUrl}${tool.route}`,
		applicationCategory: "UtilitiesApplication",
		operatingSystem: "Any",
		isAccessibleForFree: true,
		offers: {
			"@type": "Offer",
			price: "0",
			priceCurrency: "USD"
		}
	};
	const breadcrumbJsonLd = {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: [
			{
				"@type": "ListItem",
				position: 1,
				name: "Home",
				item: `${siteConfig.baseUrl}/`
			},
			{
				"@type": "ListItem",
				position: 2,
				name: cat?.name || tool.category,
				item: `${siteConfig.baseUrl}/category/${tool.category}`
			},
			{
				"@type": "ListItem",
				position: 3,
				name: tool.name,
				item: `${siteConfig.baseUrl}${tool.route}`
			}
		]
	};
	return /* @__PURE__ */ jsxs(PageShell, { children: [
		/* @__PURE__ */ jsx("script", {
			type: "application/ld+json",
			dangerouslySetInnerHTML: { __html: JSON.stringify(webAppJsonLd) }
		}),
		/* @__PURE__ */ jsx("script", {
			type: "application/ld+json",
			dangerouslySetInnerHTML: { __html: JSON.stringify(breadcrumbJsonLd) }
		}),
		/* @__PURE__ */ jsxs("div", {
			className: "mx-auto max-w-[1200px] px-4 py-6 sm:px-6",
			children: [
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ jsx(BackButton, {
						fallbackTo: `/category/${tool.category}`,
						fallbackLabel: `Back to ${cat?.name || "tools"}`
					}), /* @__PURE__ */ jsx("nav", {
						"aria-label": "Breadcrumb",
						className: "text-sm text-muted",
						children: /* @__PURE__ */ jsxs("ol", {
							className: "flex flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
									to: "/",
									className: "no-underline hover:text-ink",
									children: "Home"
								}) }),
								/* @__PURE__ */ jsx("li", {
									"aria-hidden": "true",
									children: "/"
								}),
								/* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, {
									to: `/category/${tool.category}`,
									className: "no-underline hover:text-ink",
									children: cat?.name
								}) }),
								/* @__PURE__ */ jsx("li", {
									"aria-hidden": "true",
									children: "/"
								}),
								/* @__PURE__ */ jsx("li", {
									className: "font-medium text-ink",
									children: tool.name
								})
							]
						})
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-5 flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5",
					children: [/* @__PURE__ */ jsxs("div", {
						className: "flex items-start gap-3.5",
						children: [/* @__PURE__ */ jsx("span", {
							className: "mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-ink",
							style: {
								backgroundColor: cat?.fill || "#F3CF4D",
								color: cat?.textOnFill || "#191A1C"
							},
							children: /* @__PURE__ */ jsx(ToolIcon, {
								name: tool.icon,
								className: "h-5 w-5"
							})
						}), /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h1", {
							className: "font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl",
							children: tool.name
						}), /* @__PURE__ */ jsx("p", {
							className: "mt-1 max-w-2xl text-sm text-muted sm:text-base",
							children: tool.description
						})] })]
					}), /* @__PURE__ */ jsx(FavoriteButton, {
						active: hydrated && isFavorite(tool.id),
						onToggle: () => toggleFavorite(tool.id),
						toolName: tool.name
					})]
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "mt-6 grid gap-8 lg:grid-cols-12",
					children: [/* @__PURE__ */ jsx("div", {
						className: "lg:col-span-8",
						children: /* @__PURE__ */ jsx(ToolErrorBoundary, { children: hydrated && ToolComponent ? /* @__PURE__ */ jsx(Suspense, {
							fallback: /* @__PURE__ */ jsx("div", {
								"aria-busy": "true",
								className: "h-64 animate-pulse rounded-[12px] border border-line bg-surface"
							}),
							children: createElement(ToolComponent)
						}) : /* @__PURE__ */ jsx("div", {
							className: "h-64 rounded-[12px] border border-line bg-surface p-6 text-sm text-muted",
							children: "Preparing workspace…"
						}) }, tool.id)
					}), /* @__PURE__ */ jsxs("aside", {
						className: "space-y-5 lg:col-span-4",
						children: [
							/* @__PURE__ */ jsxs("div", {
								className: "studio-shadow rounded-[12px] border border-ink bg-[#A9D2BD] p-4 text-[#191A1C]",
								children: [/* @__PURE__ */ jsxs("div", {
									className: "flex items-center gap-2 font-display text-sm font-bold",
									children: [/* @__PURE__ */ jsx(ShieldCheck, {
										className: "h-4 w-4",
										"aria-hidden": "true"
									}), /* @__PURE__ */ jsx("span", { children: "Your input stays in this browser" })]
								}), /* @__PURE__ */ jsx("p", {
									className: "mt-1.5 text-xs leading-relaxed text-[#191A1C]/85",
									children: "All calculations and file processing run locally on your device. Nothing is uploaded or stored on a server."
								})]
							}),
							/* @__PURE__ */ jsxs("section", {
								className: "rounded-[12px] border border-line bg-surface p-5",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "text-base font-semibold text-ink",
									children: "How it works"
								}), /* @__PURE__ */ jsx("p", {
									className: "mt-2 text-sm leading-relaxed text-muted",
									children: tool.content.howItWorks
								})]
							}),
							tool.content.faq.length > 0 && /* @__PURE__ */ jsxs("section", {
								className: "rounded-[12px] border border-line bg-surface p-5",
								children: [/* @__PURE__ */ jsx("h2", {
									className: "text-base font-semibold text-ink",
									children: "FAQ"
								}), /* @__PURE__ */ jsx("dl", {
									className: "mt-3 space-y-4",
									children: tool.content.faq.map((item, idx) => /* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("dt", {
										className: "text-sm font-medium text-ink",
										children: item.q
									}), /* @__PURE__ */ jsx("dd", {
										className: "mt-1 text-sm text-muted",
										children: item.a
									})] }, idx))
								})]
							})
						]
					})]
				}),
				related.length > 0 && /* @__PURE__ */ jsxs("section", {
					"aria-labelledby": "related-heading",
					className: "mt-12 border-t border-line pt-8",
					children: [/* @__PURE__ */ jsxs("h2", {
						id: "related-heading",
						className: "text-xl font-semibold tracking-tight",
						children: ["More in ", cat?.name]
					}), /* @__PURE__ */ jsx("div", {
						className: "mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
						children: related.map((rel) => /* @__PURE__ */ jsx(ToolCard, {
							tool: rel,
							isFavorite: hydrated && isFavorite(rel.id),
							onToggleFavorite: toggleFavorite
						}, rel.id))
					})]
				})
			]
		})
	] });
});
// src/routes/about.jsx
var about_exports = /* @__PURE__ */ __exportAll({
	default: () => about_default,
	meta: () => meta$2
});
function meta$2() {
	return [
		{ title: `About — ${siteConfig.brandName}` },
		{
			name: "description",
			content: `Learn how ${siteConfig.brandName} works locally in your browser.`
		},
		{
			tagName: "link",
			rel: "canonical",
			href: `${siteConfig.baseUrl}/about`
		}
	];
}
var about_default = UNSAFE_withComponentProps(function AboutRoute() {
	return /* @__PURE__ */ jsx(PageShell, { children: /* @__PURE__ */ jsxs("div", {
		className: "mx-auto max-w-[1200px] px-4 py-8 sm:px-6",
		children: [/* @__PURE__ */ jsx(BackButton, {
			fallbackTo: "/",
			fallbackLabel: "Back to home"
		}), /* @__PURE__ */ jsxs("div", {
			className: "mt-6 max-w-2xl space-y-6",
			children: [
				/* @__PURE__ */ jsxs("h1", {
					className: "font-display text-4xl font-extrabold",
					children: ["About ", siteConfig.brandName]
				}),
				/* @__PURE__ */ jsxs("p", {
					className: "text-base leading-relaxed text-muted",
					children: [siteConfig.brandName, " is a focused workbench of everyday calculators, text utilities, developer helpers, and media tools. Every utility is engineered to run directly inside your browser using standard Web APIs—without logins, subscriptions, or server round-trips."]
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-base leading-relaxed text-muted",
					children: "Each tool is isolated in its own module and loaded only when you open it, keeping the homepage fast and lightweight."
				}),
				/* @__PURE__ */ jsx(Link, {
					to: "/tools",
					className: "inline-flex min-h-[44px] items-center rounded-[10px] bg-ink px-5 py-2 text-sm font-medium text-surface no-underline hover:opacity-90",
					children: "Browse all tools"
				})
			]
		})]
	}) });
});
// src/routes/privacy.jsx
var privacy_exports = /* @__PURE__ */ __exportAll({
	default: () => privacy_default,
	meta: () => meta$1
});
function meta$1() {
	return [
		{ title: `Privacy — ${siteConfig.brandName}` },
		{
			name: "description",
			content: `Privacy commitments and local storage details for ${siteConfig.brandName}.`
		},
		{
			tagName: "link",
			rel: "canonical",
			href: `${siteConfig.baseUrl}/privacy`
		}
	];
}
var privacy_default = UNSAFE_withComponentProps(function PrivacyRoute() {
	return /* @__PURE__ */ jsx(PageShell, { children: /* @__PURE__ */ jsxs("div", {
		className: "mx-auto max-w-[1200px] px-4 py-8 sm:px-6",
		children: [/* @__PURE__ */ jsx(BackButton, {
			fallbackTo: "/",
			fallbackLabel: "Back to home"
		}), /* @__PURE__ */ jsxs("div", {
			className: "mt-6 max-w-2xl space-y-6",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "font-display text-4xl font-extrabold",
					children: "Privacy"
				}),
				/* @__PURE__ */ jsxs("p", {
					className: "text-base leading-relaxed text-muted",
					children: [siteConfig.brandName, " is built to process everything locally on your device. There are no analytics scripts, no third-party trackers, no ads, and no file or text uploads."]
				}),
				/* @__PURE__ */ jsxs("section", {
					className: "rounded-[20px] border-[1.5px] border-line bg-surface p-6",
					children: [
						/* @__PURE__ */ jsx("h2", {
							className: "font-display text-xl font-bold",
							children: "What is stored in your browser"
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "mt-2 text-sm leading-relaxed text-muted",
							children: [
								"Only lightweight preferences are saved in ",
								/* @__PURE__ */ jsx("code", {
									className: "font-mono text-ink",
									children: "localStorage"
								}),
								" under the ",
								/* @__PURE__ */ jsx("code", {
									className: "font-mono text-ink",
									children: "th:v1:"
								}),
								" prefix:"
							]
						}),
						/* @__PURE__ */ jsxs("ul", {
							className: "mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted",
							children: [
								/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("code", {
									className: "font-mono text-ink",
									children: "th:v1:theme"
								}), " — your light or dark theme preference."] }),
								/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("code", {
									className: "font-mono text-ink",
									children: "th:v1:favorites"
								}), " — IDs of tools you bookmarked."] }),
								/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("code", {
									className: "font-mono text-ink",
									children: "th:v1:recent"
								}), " — up to 6 recently opened tool IDs."] }),
								/* @__PURE__ */ jsxs("li", { children: [/* @__PURE__ */ jsx("code", {
									className: "font-mono text-ink",
									children: "th:v1:pomodoro"
								}), " — Pomodoro timer duration settings and active countdown phase/end timestamp for refresh recovery."] })
							]
						}),
						/* @__PURE__ */ jsxs("p", {
							className: "mt-3 text-sm text-muted",
							children: [
								"Tool inputs and outputs (such as text, JSON, images, or tax amounts) are never persisted to ",
								/* @__PURE__ */ jsx("code", {
									className: "font-mono text-ink",
									children: "localStorage"
								}),
								" or sent over the network."
							]
						})
					]
				}),
				/* @__PURE__ */ jsxs("section", {
					className: "rounded-[20px] border-[1.5px] border-line bg-surface p-6",
					children: [/* @__PURE__ */ jsx("h2", {
						className: "font-display text-xl font-bold",
						children: "Hosting & server logs"
					}), /* @__PURE__ */ jsx("p", {
						className: "mt-2 text-sm leading-relaxed text-muted",
						children: "This site is served as static files. Your hosting provider (such as Vercel) may keep standard HTTP access logs (IP address, user agent, and requested path) as part of normal infrastructure operations."
					})]
				})
			]
		})]
	}) });
});
// src/routes/contact.jsx
var contact_exports = /* @__PURE__ */ __exportAll({
	default: () => contact_default,
	meta: () => meta
});
function meta() {
	return [
		{ title: `Contact — ${siteConfig.brandName}` },
		{
			name: "description",
			content: `How to report bugs or reach ${siteConfig.brandName}.`
		},
		{
			tagName: "link",
			rel: "canonical",
			href: `${siteConfig.baseUrl}/contact`
		}
	];
}
var contact_default = UNSAFE_withComponentProps(function ContactRoute() {
	return /* @__PURE__ */ jsx(PageShell, { children: /* @__PURE__ */ jsxs("div", {
		className: "mx-auto max-w-[1200px] px-4 py-8 sm:px-6",
		children: [/* @__PURE__ */ jsx(BackButton, {
			fallbackTo: "/",
			fallbackLabel: "Back to home"
		}), /* @__PURE__ */ jsxs("div", {
			className: "mt-6 max-w-2xl space-y-6",
			children: [
				/* @__PURE__ */ jsx("h1", {
					className: "font-display text-4xl font-extrabold",
					children: "Contact"
				}),
				/* @__PURE__ */ jsx("p", {
					className: "text-base leading-relaxed text-muted",
					children: "Found a bug, edge case, or accessibility issue? Please open an issue on the project repository so it can be tracked and fixed."
				}),
				/* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap gap-3",
					children: [siteConfig.repositoryUrl && /* @__PURE__ */ jsx("a", {
						href: siteConfig.repositoryUrl,
						target: "_blank",
						rel: "noreferrer",
						className: "inline-flex min-h-[44px] items-center rounded-[10px] border border-line bg-surface px-5 py-2 text-sm font-medium text-ink no-underline hover:border-ink/30",
						children: "Open GitHub Repository"
					}), siteConfig.contactEmail && /* @__PURE__ */ jsxs("a", {
						href: `mailto:${siteConfig.contactEmail}`,
						className: "inline-flex min-h-[44px] items-center rounded-[10px] bg-ink px-5 py-2 text-sm font-medium text-surface no-underline hover:opacity-90",
						children: ["Email ", siteConfig.contactEmail]
					})]
				})
			]
		})]
	}) });
});
// \0virtual:react-router/server-manifest
var server_manifest_default = {
	"entry": {
		"module": "/assets/entry.client-BsmrZuG7.js",
		"imports": ["/assets/jsx-runtime-DhGugp3a.js"],
		"css": []
	},
	"routes": {
		"root": {
			"id": "root",
			"parentId": void 0,
			"path": "",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": true,
			"module": "/assets/root-BoK4waUJ.js",
			"imports": [
				"/assets/jsx-runtime-DhGugp3a.js",
				"/assets/site.config-Q_tvIvbf.js",
				"/assets/useNavigationHistory-6zPERaar.js",
				"/assets/useSmartPayload-CEniTO-l.js"
			],
			"css": ["/assets/root-fthVS5yR.css"],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/home": {
			"id": "routes/home",
			"parentId": "root",
			"path": void 0,
			"index": true,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/home-BXf0ni_W.js",
			"imports": [
				"/assets/jsx-runtime-DhGugp3a.js",
				"/assets/site.config-Q_tvIvbf.js",
				"/assets/icons-DS29NCLc.js",
				"/assets/PageShell-I5LF7MX9.js",
				"/assets/useSmartPayload-CEniTO-l.js",
				"/assets/search-B4ne0WsW.js",
				"/assets/ToolCard-D2Mlr952.js",
				"/assets/useRecentTools-BOahyBaS.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/tools": {
			"id": "routes/tools",
			"parentId": "root",
			"path": "tools",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/tools-DTPhHCYP.js",
			"imports": [
				"/assets/jsx-runtime-DhGugp3a.js",
				"/assets/site.config-Q_tvIvbf.js",
				"/assets/PageShell-I5LF7MX9.js",
				"/assets/BackButton-DqM1ml9F.js",
				"/assets/ToolCard-D2Mlr952.js",
				"/assets/search-B4ne0WsW.js",
				"/assets/useNavigationHistory-6zPERaar.js",
				"/assets/icons-DS29NCLc.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/category": {
			"id": "routes/category",
			"parentId": "root",
			"path": "category/:id",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/category-BFyDkwSl.js",
			"imports": [
				"/assets/jsx-runtime-DhGugp3a.js",
				"/assets/site.config-Q_tvIvbf.js",
				"/assets/PageShell-I5LF7MX9.js",
				"/assets/icons-DS29NCLc.js",
				"/assets/BackButton-DqM1ml9F.js",
				"/assets/ToolCard-D2Mlr952.js",
				"/assets/not-found-BwBR8i59.js",
				"/assets/useNavigationHistory-6zPERaar.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/tool": {
			"id": "routes/tool",
			"parentId": "root",
			"path": "tools/:id",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/tool-B5g3RTx-.js",
			"imports": [
				"/assets/jsx-runtime-DhGugp3a.js",
				"/assets/site.config-Q_tvIvbf.js",
				"/assets/PageShell-I5LF7MX9.js",
				"/assets/icons-DS29NCLc.js",
				"/assets/BackButton-DqM1ml9F.js",
				"/assets/ToolCard-D2Mlr952.js",
				"/assets/useRecentTools-BOahyBaS.js",
				"/assets/not-found-BwBR8i59.js",
				"/assets/useNavigationHistory-6zPERaar.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/about": {
			"id": "routes/about",
			"parentId": "root",
			"path": "about",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/about-ClykGqHq.js",
			"imports": [
				"/assets/jsx-runtime-DhGugp3a.js",
				"/assets/site.config-Q_tvIvbf.js",
				"/assets/PageShell-I5LF7MX9.js",
				"/assets/BackButton-DqM1ml9F.js",
				"/assets/useNavigationHistory-6zPERaar.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/privacy": {
			"id": "routes/privacy",
			"parentId": "root",
			"path": "privacy",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/privacy-BwBshv7X.js",
			"imports": [
				"/assets/jsx-runtime-DhGugp3a.js",
				"/assets/site.config-Q_tvIvbf.js",
				"/assets/PageShell-I5LF7MX9.js",
				"/assets/BackButton-DqM1ml9F.js",
				"/assets/useNavigationHistory-6zPERaar.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/contact": {
			"id": "routes/contact",
			"parentId": "root",
			"path": "contact",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/contact-BA2grB7C.js",
			"imports": [
				"/assets/jsx-runtime-DhGugp3a.js",
				"/assets/site.config-Q_tvIvbf.js",
				"/assets/PageShell-I5LF7MX9.js",
				"/assets/BackButton-DqM1ml9F.js",
				"/assets/useNavigationHistory-6zPERaar.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/not-found": {
			"id": "routes/not-found",
			"parentId": "root",
			"path": "404",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/not-found-C3zRf8dr.js",
			"imports": [
				"/assets/not-found-BwBR8i59.js",
				"/assets/jsx-runtime-DhGugp3a.js",
				"/assets/site.config-Q_tvIvbf.js",
				"/assets/PageShell-I5LF7MX9.js",
				"/assets/BackButton-DqM1ml9F.js",
				"/assets/useNavigationHistory-6zPERaar.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		},
		"routes/catch-all": {
			"id": "routes/catch-all",
			"parentId": "root",
			"path": "*",
			"index": void 0,
			"caseSensitive": void 0,
			"hasAction": false,
			"hasLoader": false,
			"hasClientAction": false,
			"hasClientLoader": false,
			"hasClientMiddleware": false,
			"hasDefaultExport": true,
			"hasErrorBoundary": false,
			"module": "/assets/not-found-C3zRf8dr.js",
			"imports": [
				"/assets/not-found-BwBR8i59.js",
				"/assets/jsx-runtime-DhGugp3a.js",
				"/assets/site.config-Q_tvIvbf.js",
				"/assets/PageShell-I5LF7MX9.js",
				"/assets/BackButton-DqM1ml9F.js",
				"/assets/useNavigationHistory-6zPERaar.js"
			],
			"css": [],
			"clientActionModule": void 0,
			"clientLoaderModule": void 0,
			"clientMiddlewareModule": void 0,
			"hydrateFallbackModule": void 0
		}
	},
	"url": "/assets/manifest-6b6a55d4.js",
	"version": "6b6a55d4",
	"sri": void 0
};
// \0virtual:react-router/server-build
var assetsBuildDirectory = "build\\client";
var basename = "/";
var future = {
	"unstable_customRouteDiscovery": false,
	"unstable_enableNodeReadableStream": false,
	"unstable_optimizeDeps": false
};
var ssr = false;
var unstable_apiOnly = false;
var unstable_apiServerOrigin = void 0;
var isSpaMode = false;
var prerender = [
	"/",
	"/tools",
	"/about",
	"/privacy",
	"/contact",
	"/404",
	"/category/calculators",
	"/category/developer",
	"/category/text",
	"/category/everyday",
	"/tools/gst-calculator",
	"/tools/percentage-calculator",
	"/tools/age-calculator",
	"/tools/word-counter",
	"/tools/case-converter",
	"/tools/json-formatter",
	"/tools/uuid-generator",
	"/tools/qr-generator",
	"/tools/image-compressor",
	"/tools/pomodoro-timer"
];
var routeDiscovery = { "mode": "initial" };
var publicPath = "/";
var entry = { module: entry_server_web_exports };
var routes = {
	"root": {
		id: "root",
		parentId: void 0,
		path: "",
		index: void 0,
		caseSensitive: void 0,
		module: root_exports
	},
	"routes/home": {
		id: "routes/home",
		parentId: "root",
		path: void 0,
		index: true,
		caseSensitive: void 0,
		module: home_exports
	},
	"routes/tools": {
		id: "routes/tools",
		parentId: "root",
		path: "tools",
		index: void 0,
		caseSensitive: void 0,
		module: tools_exports
	},
	"routes/category": {
		id: "routes/category",
		parentId: "root",
		path: "category/:id",
		index: void 0,
		caseSensitive: void 0,
		module: category_exports
	},
	"routes/tool": {
		id: "routes/tool",
		parentId: "root",
		path: "tools/:id",
		index: void 0,
		caseSensitive: void 0,
		module: tool_exports
	},
	"routes/about": {
		id: "routes/about",
		parentId: "root",
		path: "about",
		index: void 0,
		caseSensitive: void 0,
		module: about_exports
	},
	"routes/privacy": {
		id: "routes/privacy",
		parentId: "root",
		path: "privacy",
		index: void 0,
		caseSensitive: void 0,
		module: privacy_exports
	},
	"routes/contact": {
		id: "routes/contact",
		parentId: "root",
		path: "contact",
		index: void 0,
		caseSensitive: void 0,
		module: contact_exports
	},
	"routes/not-found": {
		id: "routes/not-found",
		parentId: "root",
		path: "404",
		index: void 0,
		caseSensitive: void 0,
		module: not_found_exports
	},
	"routes/catch-all": {
		id: "routes/catch-all",
		parentId: "root",
		path: "*",
		index: void 0,
		caseSensitive: void 0,
		module: not_found_exports
	}
};
var allowedActionOrigins = false;
export { allowedActionOrigins, server_manifest_default as assets, assetsBuildDirectory, basename, entry, future, isSpaMode, prerender, publicPath, routeDiscovery, routes, ssr, unstable_apiOnly, unstable_apiServerOrigin };
