import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: (to, _from, saved) => {
    if (!saved) return { top: 0 }
    // Search is kept alive: wait one frame so its page is back in place before scrolling.
    if (to.name !== 'search') return saved
    return new Promise((resolve) => requestAnimationFrame(() => resolve(saved)))
  },
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { title: 'Up next' } },
    {
      path: '/me',
      name: 'me',
      component: () => import('../views/MeView.vue'),
      meta: { requiresAuth: true, title: 'Me' },
    },
    {
      path: '/library/:type?/:bucket?',
      name: 'library',
      component: () => import('../views/LibraryView.vue'),
      meta: { requiresAuth: true, title: 'Library' },
    },
    {
      path: '/:type(movie|tv|anime)/:id(\\d+)',
      name: 'title',
      component: () => import('../views/TitleView.vue'),
      meta: { requiresAuth: true, perPath: true },
    },
    {
      path: '/search',
      name: 'search',
      component: () => import('../views/SearchView.vue'),
      meta: { requiresAuth: true, title: 'Search' },
    },
    {
      path: '/person/:id(\\d+)',
      name: 'person',
      component: () => import('../views/PersonView.vue'),
      meta: { requiresAuth: true, perPath: true },
    },
    {
      path: '/staff/:id(\\d+)',
      name: 'staff',
      component: () => import('../views/StaffView.vue'),
      meta: { requiresAuth: true, perPath: true },
    },
    {
      path: '/find/:source(tmdb-movie|tmdb-tv|anilist)/:id(\\d+)',
      name: 'find',
      component: () => import('../views/FindView.vue'),
      meta: { requiresAuth: true, perPath: true },
    },
    {
      path: '/:path(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
      meta: { title: 'Page not found' },
    },
    { path: '/callback', name: 'callback', component: () => import('../views/CallbackView.vue') },
  ],
})

router.afterEach((to) => {
  document.title = to.meta.title ? `${String(to.meta.title)} · Bingit` : 'Bingit'
})

export default router
