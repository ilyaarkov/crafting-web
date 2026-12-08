import { index, route, type RouteConfig } from '@react-router/dev/routes';
import { businessWebsiteArticle } from '../data/businessWebsiteArticleMeta';

export default [
  index('routes/home.tsx'),
  route(businessWebsiteArticle.path, 'routes/article.tsx'),
  route('techstack', 'routes/techstack.tsx'),
  route('tech-stack', 'routes/techstack.tsx', { id: 'tech-stack' }),
  route('portfolio', 'routes/portfolio.tsx'),
  route('portfolio/:project', 'routes/project.tsx'),
  route('project/:project', 'routes/project.tsx', { id: 'project-alias' }),
  route('policy', 'routes/policy.tsx'),
  route('consent', 'routes/consent.tsx'),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
