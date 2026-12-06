import {RouterProvider, useRouter} from './lib/router';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {HomePage} from './pages/HomePage';
import {ProjectsPage} from './pages/ProjectsPage';
import {ProjectDetailPage} from './pages/ProjectDetailPage';
import {AboutPage} from './pages/AboutPage';
import {NewsPage} from './pages/NewsPage';
import {ContactPage} from './pages/ContactPage';
import {LegalPage} from './pages/LegalPage';
import {Link} from './lib/router';

function AppRoutes() {
  const {path, segments} = useRouter();

  if (path === '/' || segments.length === 0) {
    return <HomePage />;
  }

  if (segments[0] === 'projects') {
    if (segments.length === 1) {
      return <ProjectsPage />;
    }
    return <ProjectDetailPage slug={segments[1]} />;
  }

  if (segments[0] === 'about') {
    return <AboutPage />;
  }

  if (segments[0] === 'news') {
    return <NewsPage />;
  }

  if (segments[0] === 'contact') {
    return <ContactPage />;
  }

  if (segments[0] === 'legal') {
    return <LegalPage docSlug={segments[1]} />;
  }

  return (
    <section className="bg-[#EAF1F7] text-[#344B62] pt-36 pb-24 min-h-[70vh]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <p className="text-xs tracking-[0.16em] uppercase text-[#527DA8]">
          Page Not Found
        </p>
        <h1 className="font-display text-3xl sm:text-4xl text-[#243B5A]">
          Destination Unavailable
        </h1>
        <p className="text-sm sm:text-base leading-relaxed">
          The page you requested does not exist on the Apexeal Studios website.
        </p>
        <Link
          to="/"
          className="inline-flex items-center px-5 py-2.5 text-sm bg-[#243B5A] text-[#EAF1F7] hover:bg-[#344B62] transition-colors focus-visible-dark"
        >
          Return to Homepage
        </Link>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <div className="min-h-screen flex flex-col bg-[#243B5A]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:px-4 focus:py-2 focus:bg-[#EAF1F7] focus:text-[#243B5A] focus:text-xs"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          <AppRoutes />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
