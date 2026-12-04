import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages project sites live under /<repository-name>/.
// The workflow exposes GITHUB_REPOSITORY=owner/repository, so the base path
// can be inferred automatically without hard-coding the repository name.
const repositoryName = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isUserOrOrganizationSite = repositoryName?.endsWith('.github.io');
const isGitHubActionsBuild = process.env.GITHUB_ACTIONS === 'true';

const base = isGitHubActionsBuild && repositoryName && !isUserOrOrganizationSite
  ? `/${repositoryName}/`
  : '/';

export default defineConfig({
  base,
  plugins: [react()],
});
