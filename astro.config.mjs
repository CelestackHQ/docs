// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
	site: 'https://docs.celestack.app',
	integrations: [
		starlight({
			title: 'Celestack Docs',
			description: 'Deploy websites and server apps from GitHub. Guides for Celestack: deployments, environment variables, live logs, the CLI and Tailscale.',
			logo: { src: './src/assets/logo.svg', replacesTitle: false },
			favicon: '/favicon.svg',
			customCss: ['./src/styles/theme.css'],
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
						{ label: 'Frameworks and settings', slug: 'guides/frameworks' },
						{ label: 'Environment variables', slug: 'guides/environment-variables' },
						{ label: 'Always on', slug: 'guides/always-on' },
						{ label: 'Live logs', slug: 'guides/logs' },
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
					items: [{ label: 'Limits', slug: 'reference/limits' }],
				},
			],
		}),
	],
});
