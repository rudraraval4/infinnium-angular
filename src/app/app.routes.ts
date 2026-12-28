import { Route, Routes } from '@angular/router';
import { news, solutions } from '../generated/content';

/** The same addresses as the current website, so saved links and search results keep working. */
export const routes: Routes = [
  { path: '', pathMatch: 'full', loadComponent: () => import('./pages/home.page').then(m => m.HomePage) },
  { path: 'products/4ig', loadComponent: () => import('./pages/four-ig.page').then(m => m.FourIgPage) },
  { path: 'products/breach-profiler', loadComponent: () => import('./pages/breach-profiler.page').then(m => m.BreachProfilerPage) },
  { path: 'products/obscure-pi', loadComponent: () => import('./pages/obscure-pi.page').then(m => m.ObscurePiPage) },
  { path: 'solutions', loadComponent: () => import('./pages/solutions.page').then(m => m.SolutionsPage) },
  ...solutions.map((solution): Route => ({ path: solution.path.slice(1), data: { solution }, loadComponent: () => import('./pages/solution.page').then(m => m.SolutionPage) })),
  { path: 'partner', loadComponent: () => import('./pages/partner.page').then(m => m.PartnerPage) },
  { path: 'resources/news-and-events', loadComponent: () => import('./pages/news.page').then(m => m.NewsPage) },
  ...news.map((article): Route => ({ path: article.path.slice(1), data: { article }, loadComponent: () => import('./pages/article.page').then(m => m.ArticlePage) })),
  { path: 'aboutUs', loadComponent: () => import('./pages/about.page').then(m => m.AboutPage) },
  { path: 'contactUs', loadComponent: () => import('./pages/contact.page').then(m => m.ContactPage) },
  { path: '**', loadComponent: () => import('./pages/not-found.page').then(m => m.NotFoundPage) },
];
