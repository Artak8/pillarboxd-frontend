import { Pages } from "@/routes/Pages";
import { Routes, Route, useLocation } from 'react-router';

import '@/styles/App.scss'
import '@/styles/Theme.scss'
import '@/styles/Font.scss'
import '@/styles/palettes/Theater.scss'

function App() {
  // Set the theme attribute on the document root
  const root = document.documentElement;
  root.setAttribute('theme', 'theater');

  /*
    Find the current page and assign a CSS-friendly class name
    This lets pages style them if necessary
  */ 
  const location = useLocation();
  const pageClass = location.pathname === '/' ? 'start' : location.pathname.replace(/^\/|\/$/g, '').replace(/\//g, '-');

  // Construct the routes dynamically using the pages array
  return (
    <div id="page" className={`${pageClass}`}>
      <Routes>
        {Pages.map(page => (
          <Route key={page.path} path={page.path} element={
              <>
                {page.sitemap === false && <meta name="robots" content="noindex" />}
                {page.element}
              </>
            }
          />
        ))}
      </Routes>
    </div>
  );
}

export default App;