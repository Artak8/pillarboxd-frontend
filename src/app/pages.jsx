import Login from '@/pages/login/Login';
import Start from '@/pages/start/Start';

/*
  Central registry of our application pages
*/
export const pages = [
  {
    path: '/',
    element: <Start />,
    sitemap: true
  },
  {
    path: '/login',
    element: <Login />,
    sitemap: false
  }
];