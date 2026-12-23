import { Pages } from "./Pages.jsx";
import { Routes, Route, useLocation } from 'react-router';

import './theme/App.scss'
import './theme/Theme.scss'
import './theme/Font.scss'
import './theme/palettes/Theater.scss'

function App() {
  // Set the theme attribute on the document root
  const root = document.documentElement;
  root.setAttribute('theme', 'theater');

  /*
    Find the current page and assign a CSS-friendly class name
    This lets pages style them if necessary
  */ 
  const location = useLocation();
  const pageClass = location.pathname === '/' ? 'start' : location.pathname.replace(/^\/|\/$/g, '');

  //Construct the routes dynamically using the pages array
  return (
    <div id="page" className={`${pageClass}`}>
      <Routes>
        {Pages.map(page => (
          <Route key={page.path} path={page.path} element={page.element} />
        ))}
      </Routes>
    </div>
  );
}

export default App;