import Login from '../pages/login/Login.jsx';
import Start from '../pages/start/Start.jsx';

/*
    Define an array of all the pages in the website
    This can later be split into multiple files, if necessary, to avoid having one monolithic array
*/
export const Pages = [
    { path: "/", element: <Start /> },
    { path: "/login", element: <Login /> }
];