import Login from '@/pages/login/Login';
import Start from '@/pages/start/Start';

/*
  Define an array of all the pages we have in our website
*/
export const Pages = [
    { path: "/", element: <Start />, sitemap: true },
    { path: "/login", element: <Login />, sitemap: false }
];