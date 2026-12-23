import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router';

import { pages } from '@/app/pages';

function App() {
  // Find our current location in the app
  const location = useLocation();

  // Apply the application theme 'theater'
  useEffect(() => {
    document.documentElement.dataset.theme = 'theater';
  }, []);

  // Generate a CSS-friendly page class
  const pageClass = location.pathname === '/' ? 'start' : location.pathname.split('/').filter(Boolean).join('-');

  // Render the page, apply a noindex tag if excluded from our sitemap
  return (
    <div id="page" className={`${pageClass}`}>
      <Routes>
        {pages.map(page => (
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