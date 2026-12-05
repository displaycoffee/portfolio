export const resume = {
	technical: {
		skills: [
			{
				id: 8,
				name: 'HTML5',
				value: 9,
			},
			{
				id: 7,
				name: 'CSS',
				value: 9,
			},
			{
				id: 6,
				name: 'Sass',
				value: 9,
			},
			{
				id: 5,
				name: 'JavaScript',
				value: 9,
			},
			{
				id: 3,
				name: 'TypeScript',
				value: 8,
			},
			{
				id: 1,
				name: 'PHP',
				value: 7,
			},
		],
		magic: [
			{
				id: 4,
				name: 'React',
				value: 9,
			},
			{
				id: 2,
				name: 'Next.js',
				value: 6,
			},
			{
				id: 0,
				name: 'Astro',
				value: 6,
			},
		],
		languages: 'CSS Modules, CSS-in-JS (Emotion)',
		frameworks: 'Tailwind CSS, Express, MobX, Framer Motion',
		tools: 'Design tokens, Storybook, Figma, WCAG, semantic HTML, View Transitions API, CSS animations and transitions, Vite, Webpack, esbuild, TanStack Query, TanStack Router, GraphQL, REST APIs, Node.js, Docker, GitHub Actions, Cypress, Lighthouse, ESLint, Vercel, Cloudflare, AI-assisted development (Claude Code with CLAUDE.md project context and custom skills, Gemini), Performance optimization, code-splitting, Core Web Vitals, state management, error handling, A/B testing, code review and mentoring',
		cms: 'eCommerce platforms (Shopify, BigCommerce, Magento 2, etc.), WordPress (including headless)',
	},
	history: [
		{
			id: 4,
			name: 'Searchspring (now Athos Commerce)',
			role: 'Senior Frontend Engineer and Team Lead',
			date: 'November 2014 to March 2026',
			description: [
				`Helped build Snap Templates, Searchspring's React, TypeScript, and Emotion design system: designed its themes, improved the component code, expanded the Storybook docs, and introduced shared global variables and functions`,
				`Built internal scaffolds and component libraries that cut typical project implementation time by about 50% (roughly 5 days down to 2 - 3)`,
				`Engineered real-time search and merchandising interfaces with Searchspring's SDKs and APIs for major retail clients`,
				`Defined standards for code quality, WCAG accessibility, and performance as team lead on a 9-person frontend team, and mentored and cross-trained 20+ engineers and Support staff`,
				`Set up Cypress tests that ran in CI (GitHub Actions) on every push and production merge, plus Lighthouse checks and a manual QA checklist, and joined on-call rotations backing up the Support team, especially through Black Friday / Cyber Monday`,
				`Led technical scoping for high-revenue custom requirements, turning client needs into engineering plans`,
				`React, TypeScript, MobX, Sass, CSS-in-JS, HTML5, GraphQL, REST APIs, Cypress, Lighthouse, Storybook`,
			],
		},
		{
			id: 3,
			name: 'Power Plant Media',
			role: 'Frontend Web Developer',
			date: 'October 2013 to September 2014',
			description: [
				`Built custom mobile-first WordPress themes and plugins for clients, moving from monolithic setups to modular, maintainable code`,
				`Built WooCommerce and WHMCS themes and integrated third-party services (Mailchimp, Yoast SEO)`,
				`HTML5, CSS, Sass, Compass, PHP, JavaScript, jQuery, Photoshop`,
			],
		},
		{
			id: 2,
			name: 'Decentrix Inc.',
			role: 'Frontend Web Developer and Graphic Designer',
			date: 'April 2013 to September 2013',
			description: [
				`Designed and built frontend components for DISH authorized retailers, modernizing legacy code for cross-browser compatibility`,
				`Optimized web assets and delivery to reduce page load times`,
				`JavaScript, jQuery, HTML5, CSS, Photoshop`,
			],
		},
		{
			id: 1,
			name: 'AT&T',
			role: 'Implementation Specialist',
			date: 'April 2010 to April 2013',
			description: [
				`Built JavaScript and HTML tools to automate character translation and data validation`,
				`Led technical QA and code reviews for large-scale content deployments on att.com, ensuring production code quality and cross-browser consistency`,
				`Took part in site-wide legacy code clean-ups in TeamSite to improve maintainability and remove technical debt`,
				`JavaScript, HTML5, CSS, TeamSite`,
			],
		},
		{
			id: 0,
			name: 'Hilton Worldwide',
			role: 'Web Analyst',
			date: 'November 2007 to April 2010',
			description: [
				`Deployed global frontend updates and optimized digital assets across the Hilton Worldwide brand portfolio, keeping the experience consistent for millions of users`,
				`HTML, CSS, JavaScript, Photoshop, TeamSite, MediaBin`,
			],
		},
	],
	volunteer: [
		{
			id: 2,
			name: 'FF7 for St. Jude',
			date: 'December 2020 to Current',
			description: [
				`Built a real-time React and TypeScript dashboard on the Tiltify API, plus OBS overlays the event's streamers used on their own broadcasts, both updating live as donations come in`,
				`Built the site's Node, Express, and TypeScript API (Docker): proxies the Tiltify API with cached OAuth2 client-credentials tokens, verifies Tiltify webhooks (HMAC-SHA256 signatures, replay protection), and pushes live donation updates over Server-Sent Events`,
				`Co-organized technical execution, broadcast production, and global schedules for a recurring charity initiative, raising over $59,000 to date for St. Jude Children's Research Hospital`,
			],
		},
		{
			id: 1,
			name: 'Girls in Tech - Colorado Springs',
			date: 'November 2019 to November 2020',
			description: [`Co-founded the Colorado Springs chapter and managed web updates to drive community engagement`],
		},
		{
			id: 0,
			name: 'BarkaBull Dog Rescue',
			date: 'October 2018 to March 2019',
			description: [`Fostered and cared for dogs through to permanent adoption`],
		},
	],
};
