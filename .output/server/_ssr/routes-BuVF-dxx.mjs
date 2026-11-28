import { n as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/@radix-ui/react-compose-refs+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { a as House, c as Check, d as BadgeCheck, f as ArrowUpRight, i as MapPin, l as Camera, n as ShieldCheck, o as Heart, p as ArrowRight, r as SearchCheck, s as Footprints, t as Sparkles, u as BriefcaseBusiness } from "../_libs/lucide-react.mjs";
import { t as Slot } from "../_libs/radix-ui__react-slot.mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-BuVF-dxx.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			hero: "hero-button",
			brand: "brand-button",
			scene: "scene-button",
			space: "space-item",
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var launchDate = "2026-12-31T00:00:00+05:30";
var launchTime = (/* @__PURE__ */ new Date(launchDate)).getTime();
function LaunchCountdown() {
	const [remaining, setRemaining] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		const update = () => {
			const seconds = Math.max(0, Math.ceil((launchTime - Date.now()) / 1e3));
			setRemaining(seconds);
			return seconds;
		};
		if (update() === 0) return;
		const interval = window.setInterval(() => {
			if (update() === 0) window.clearInterval(interval);
		}, 1e3);
		document.addEventListener("visibilitychange", update);
		return () => {
			window.clearInterval(interval);
			document.removeEventListener("visibilitychange", update);
		};
	}, []);
	const units = [
		{
			label: "Days",
			value: remaining === null ? null : Math.floor(remaining / 86400)
		},
		{
			label: "Hours",
			value: remaining === null ? null : Math.floor(remaining % 86400 / 3600)
		},
		{
			label: "Minutes",
			value: remaining === null ? null : Math.floor(remaining % 3600 / 60)
		},
		{
			label: "Seconds",
			value: remaining === null ? null : remaining % 60
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "launch-countdown",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "countdown-heading",
				id: "countdown-heading",
				children: "The countdown is on"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "countdown-units",
				role: "timer",
				"aria-labelledby": "countdown-heading",
				"aria-live": "off",
				"aria-atomic": "true",
				children: units.map(({ label, value }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "countdown-unit",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "countdown-value",
						children: value === null ? "--" : String(value).padStart(2, "0")
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "countdown-label",
						children: label
					})]
				}, label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "countdown-date",
				children: remaining === 0 ? "The countdown is complete. Stay tuned for what's next." : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					"Counting down to",
					" ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
						dateTime: launchDate,
						children: "31 Dec 2026 · 12:00 AM IST"
					})
				] })
			})
		]
	});
}
var ga4MeasurementId = "G-HGQEH44NEZ";
/** Capture a single click, including clicks on icons and portaled dialog buttons. */
function trackPageClick(event) {
	if (typeof window === "undefined" || !(event.target instanceof Element)) return;
	const control = event.target.closest("button, a[href]");
	if (!control || control.matches(":disabled, [aria-disabled='true']")) return;
	const section = control.closest("[data-analytics-section]");
	const label = (control.getAttribute("aria-label") || control.textContent || "").replace(/\s+/g, " ").trim();
	const analyticsWindow = window;
	analyticsWindow.dataLayer = analyticsWindow.dataLayer || [];
	const parameters = {
		button_id: control.dataset["analyticsId"] || label.toLowerCase().replace(/[^a-z0-9]+/g, "_"),
		button_text: label,
		button_location: section?.dataset["analyticsSection"] || "page",
		space_category: control.dataset["spaceCategory"] || null,
		link_url: control.getAttribute("href")
	};
	analyticsWindow.dataLayer.push({
		event: "button_click",
		...parameters
	});
	if (parameters.button_id === "share_space") {
		analyticsWindow.gtag ||= function() {
			analyticsWindow.dataLayer.push(arguments);
		};
		analyticsWindow.gtag("event", "owner_interest_click", {
			...parameters,
			send_to: ga4MeasurementId
		});
	}
}
var rentmyspace_logo_default = "/assets/rentmyspace-logo-BLH95kzt.png";
var spaces = [
	{
		name: "Live",
		icon: House,
		image: "/assets/living-space-C5LvGJiy.jpg",
		title: "Feel right at home.",
		description: "A fresh start. A place that's yours.",
		caption: "Room for your next chapter",
		category: "Living spaces"
	},
	{
		name: "Work",
		icon: BriefcaseBusiness,
		image: "/assets/work-space-CpfrnOvj.jpg",
		title: "Make room for big ideas.",
		description: "Find a space that works for you.",
		caption: "Where your next idea begins",
		category: "Workspaces"
	},
	{
		name: "Celebrate",
		icon: Sparkles,
		image: "/assets/event-space-Qk1wTPl2.jpg",
		title: "Set the scene for memories.",
		description: "Extraordinary places for your moments.",
		caption: "A place to bring people together",
		category: "Event spaces"
	}
];
var checks = [
	{
		icon: Footprints,
		title: "We walk every space",
		description: "Someone from our team visits the property in person before it ever reaches you."
	},
	{
		icon: SearchCheck,
		title: "Every detail confirmed",
		description: "Layout, condition, amenities and access are checked on site, not guessed from a listing."
	},
	{
		icon: BadgeCheck,
		title: "Published only when true",
		description: "A space goes live once it matches what we saw, with photos taken during the visit."
	}
];
function Reveal({ children, delay = 0, className = "" }) {
	const ref = (0, import_react.useRef)(null);
	const [shown, setShown] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const node = ref.current;
		if (!node) return;
		document.documentElement.classList.add("has-js");
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
			setShown(true);
			return;
		}
		const observer = new IntersectionObserver((entries) => {
			if (entries[0]?.isIntersecting) {
				setShown(true);
				observer.disconnect();
			}
		}, {
			threshold: .15,
			rootMargin: "0px 0px -60px 0px"
		});
		observer.observe(node);
		return () => observer.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		className: `scroll-reveal${shown ? " is-visible" : ""}${className ? ` ${className}` : ""}`,
		style: { transitionDelay: `${delay}ms` },
		children
	});
}
function Index() {
	const [active, setActive] = (0, import_react.useState)(0);
	const [paused, setPaused] = (0, import_react.useState)(false);
	const scene = spaces[active] ?? spaces[0];
	(0, import_react.useEffect)(() => {
		if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const timer = window.setInterval(() => setActive((value) => (value + 1) % spaces.length), 8e3);
		return () => window.clearInterval(timer);
	}, [paused]);
	function selectSpace(index, scroll = false) {
		setActive(index);
		setPaused(true);
		if (scroll) document.getElementById("preview")?.scrollIntoView({ behavior: "smooth" });
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "site-header",
			"data-analytics-section": "header",
			onClickCapture: trackPageClick,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#",
				"aria-label": "RentMySpace home",
				"data-analytics-id": "header_home",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					className: "brand-logo",
					src: rentmyspace_logo_default,
					alt: "RentMySpace — List. Rent. Find your space.",
					width: 230,
					height: 77
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "header-right",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "launch-status",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "status-dot" }), " Something good is on its way"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "brand",
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#owner-interest",
						"data-analytics-id": "owner_interest",
						children: ["For property owners ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
					})
				})]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
			onClickCapture: trackPageClick,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "hero",
					id: "preview",
					"aria-label": "RentMySpace coming soon",
					"data-analytics-section": "hero",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							className: "hero-photo",
							src: scene.image,
							alt: scene.caption,
							width: 1920,
							height: 1024
						}, scene.image),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-content",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "hero-intro",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "eyebrow reveal",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 14 }), " A NEW WAY TO FIND YOUR SPACE"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
										className: "reveal",
										children: [
											"Great spaces.",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Coming soon." })
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "hero-description reveal reveal-delay",
										children: [
											"A space to live. A place to work. A reason to celebrate.",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											"Your next chapter starts with RentMySpace."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LaunchCountdown, {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "hero-cta reveal reveal-delay",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "hero",
											asChild: true,
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
												href: "#spaces",
												"data-analytics-id": "explore_spaces",
												children: ["Explore what's coming ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, {})]
											})
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "hero-verified reveal reveal-delay",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 15 }), " Every space physically verified by our team"]
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
								className: "owner-interest",
								id: "owner-interest",
								"aria-labelledby": "owner-interest-title",
								"data-analytics-section": "property_owner",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "owner-icon",
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(House, {
											size: 23,
											"aria-hidden": "true"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "section-label",
										children: "FOR PROPERTY OWNERS"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
										id: "owner-interest-title",
										children: [
											"Your space.",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
											" Our next beginning."
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "owner-interest-copy",
										children: "Have a home, workspace or event venue to rent out? Register your interest so we can contact you when owner listings open."
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "brand",
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
											href: "https://forms.gle/HqGGHxxKUjVxbHjJA",
											target: "_blank",
											rel: "noopener noreferrer",
											"data-analytics-id": "share_space",
											"aria-describedby": "owner-form-note",
											children: [
												"Register your interest as an owner",
												" ",
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { "aria-hidden": "true" }),
												/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
													className: "sr-only",
													children: " (opens in a new tab)"
												})
											]
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "owner-form-note",
										id: "owner-form-note",
										children: "Owner interest form · Opens in a new tab"
									})
								]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-bottom",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "scene-tabs",
								"aria-label": "Preview space categories",
								children: spaces.map((space, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									variant: "scene",
									"aria-pressed": active === index,
									"data-analytics-id": `category_${space.name.toLowerCase()}`,
									"data-space-category": space.category,
									onClick: () => selectSpace(index),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(space.icon, { size: 13 }), space.name]
								}, space.name))
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "scene-caption",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, {
									size: 12,
									className: "inline mr-1"
								}), scene.caption] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [scene.category, " · A glimpse of what's ahead"] })]
							})]
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "intro-strip",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "More than a space." }), " A world of possibilities."] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "strip-tags",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {}), "Thoughtfully connected"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heart, {}), "Made for real life"] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, {}), "Verified in person"] })
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
					className: "trust-section",
					id: "trust",
					"aria-label": "How we verify spaces",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "trust-inner",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "trust-head",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
										className: "section-label trust-label",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 13 }), " VERIFIED IN PERSON"]
									}) }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
										delay: 90,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Every space, checked by a real person." })
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
										delay: 180,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "We physically visit and verify every property before it appears on RentMySpace. What you see is what's really there." })
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "trust-steps",
								children: checks.map((check, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
									delay: index * 130,
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "trust-step",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "step-index",
												children: String(index + 1).padStart(2, "0")
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "step-icon",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(check.icon, { size: 18 })
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: check.title }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: check.description })
										]
									})
								}, check.title))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
								delay: 430,
								className: "trust-bar",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "trust-pill",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BadgeCheck, { size: 14 }),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "100%" }),
											" of spaces verified on site"
										]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "trust-pill",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Camera, { size: 14 }), " Photos taken during the visit"]
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "trust-pill",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 14 }), " Unverified listings never go live"]
									})
								]
							})
						]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
					className: "spaces-section",
					id: "spaces",
					"data-analytics-section": "spaces",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-top",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "section-label",
							children: "ONE PLATFORM. ENDLESS POSSIBILITIES."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Whatever's next, there's a space for it." })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "From everyday beginnings to once-in-a-lifetime moments. Find your kind of space." })]
					}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: 120,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "space-grid",
							children: spaces.map((space, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								variant: "space",
								onClick: () => selectSpace(index, true),
								"aria-label": `Preview ${space.category}`,
								"data-analytics-id": `preview_${space.name.toLowerCase()}`,
								"data-space-category": space.category,
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-image",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
											src: space.image,
											alt: space.category,
											width: 1024,
											height: 768,
											loading: "lazy"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "space-tag",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(space.icon, { size: 12 }), space.category]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: "space-verified",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { size: 11 }), "Verified"]
										})
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-info",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: space.title }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: space.description })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { className: "space-arrow" })]
								})]
							}, space.name))
						})
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
			className: "footer",
			"data-analytics-section": "footer",
			onClickCapture: trackPageClick,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "List. Rent. Find your space." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
				"© ",
				(/* @__PURE__ */ new Date()).getFullYear(),
				" RentMySpace. All rights reserved."
			] })]
		})
	] });
}
//#endregion
export { Index as component };
