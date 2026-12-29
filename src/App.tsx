import { useEffect } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';

import { WeatherProvider } from './context/WeatherContext';
import { CookiesBanner } from './cookies';
import Details from './pages/Details';
import Home from './pages/Home';
import Search from './pages/Search';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <WeatherProvider>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/details" element={<Details />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </WeatherProvider>
      <CookiesBanner surface="devtempo-web" />
    </BrowserRouter>
  );
}
