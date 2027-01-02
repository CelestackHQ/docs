// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://docs.celestack.app',
	integrations: [
		starlight({
			title: 'Celestack Docs',
			description: 'Deploy websites and server apps from GitHub. Guides for Celestack: deployments, environment variables, live logs, the CLI and Tailscale.',
			logo: { dark: './src/assets/logo-dark.svg', light: './src/assets/logo-light.svg' },
			favicon: '/favicon.svg',
			customCss: ['@fontsource-variable/geist/index.css', '@fontsource-variable/geist-mono/index.css', './src/styles/theme.css'],
			components: { Hero: './src/components/Hero.astro', ThemeProvider: './src/components/ThemeProvider.astro', ThemeSelect: './src/components/ThemeSelect.astro' },
			expressiveCode: { styleOverrides: { borderRadius: '4px' } },
			head: [
				{ tag: 'meta', attrs: { property: 'og:image', content: 'https://docs.celestack.app/og.png' } },
				{ tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
				{ tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
				{ tag: 'meta', attrs: { property: 'og:image:alt', content: 'Celestack: push your code, we run the rest' } },
			],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/CelestackHQ/docs' }],
			editLink: { baseUrl: 'https://github.com/CelestackHQ/docs/edit/main/' },
			lastUpdated: true,
			sidebar: [
				{
					label: 'Start here',
					items: [
						{ label: 'What is Celestack?', slug: 'start/introduction' },
						{ label: 'Deploy your first project', slug: 'start/first-deploy' },
						{ label: 'Deploy from the CLI', slug: 'guides/deploy-from-cli' },
					],
				},
				{
					label: 'Guides',
					items: [
						{ label: 'Deployments and previews', slug: 'guides/deployments' },
						{ label: 'Release commands', slug: 'guides/release-commands' },
						{ label: 'Scheduled jobs', slug: 'guides/scheduled-jobs' },
						{ label: 'Private previews', slug: 'guides/private-previews' },
						{ label: 'Polaris, Pulsar and Sirius', slug: 'guides/how-projects-run' },
						{ label: 'Frameworks and settings', slug: 'guides/frameworks' },
						{ label: 'Your own domain', slug: 'guides/domains' },
						{ label: 'Environment variables', slug: 'guides/environment-variables' },
						{ label: 'Traffic protection', slug: 'guides/protection' },
						{ label: 'Teams', slug: 'guides/teams' },
						{ label: 'Scaling and spending', slug: 'guides/scaling' },
						{ label: 'Sirius (always on)', slug: 'guides/always-on' },
						{ label: 'Logs and search', slug: 'guides/logs' },
						{ label: 'Errors', slug: 'guides/errors' },
						{ label: 'Health', slug: 'guides/health' },
						{ label: 'Alerts', slug: 'guides/alerts' },
						{ label: 'Analytics', slug: 'guides/analytics' },
						{ label: 'Connect to Tailscale', slug: 'guides/tailscale' },
					],
				},
				{
					label: 'Command line',
					items: [
						{ label: 'Install and sign in', slug: 'cli/install' },
						{ label: 'Commands', slug: 'cli/commands' },
						{ label: 'Tokens and CI', slug: 'cli/tokens' },
					],
				},
				{
					label: 'Reference',
					items: [
						{ label: 'Status', link: 'https://status.celestack.app' },
						{ label: 'Limits', slug: 'reference/limits' },
						{ label: 'Response headers', slug: 'reference/headers' },
					],
				},
				{
					label: 'Celestack',
					items: [
						{ label: 'Website', link: 'https://www.celestack.app' },
						{ label: 'Pricing', link: 'https://www.celestack.app/pricing' },
						{ label: 'What’s next', link: 'https://www.celestack.app/roadmap' },
						{ label: 'Dashboard', link: 'https://app.celestack.app' },
					],
				},
			],
		}),
	],
});
