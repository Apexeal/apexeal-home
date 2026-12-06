import React, {createContext, useContext, useEffect, useState, useCallback} from 'react';

export interface RouteMatch {
  path: string;
  segments: string[];
}

function parseHash(): string {
  const raw = window.location.hash;
  if (!raw || raw === '#' || raw === '#/') {
    return '/';
  }
  const normalized = raw.startsWith('#') ? raw.slice(1) : raw;
  const clean = normalized.startsWith('/') ? normalized : `/${normalized}`;
  return clean.length > 1 && clean.endsWith('/') ? clean.slice(0, -1) : clean;
}

interface RouterContextValue {
  path: string;
  segments: string[];
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  segments: [],
  navigate: () => {},
});

export function RouterProvider({children}: {children: React.ReactNode}) {
  const [path, setPath] = useState<string>(() => parseHash());

  useEffect(() => {
    const handleHashChange = () => {
      const nextPath = parseHash();
      setPath(nextPath);
      window.scrollTo({top: 0, behavior: 'auto'});
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((to: string) => {
    const cleanTarget = to.startsWith('/') ? to : `/${to}`;
    const targetHash = `#${cleanTarget}`;
    if (window.location.hash === targetHash) {
      window.scrollTo({top: 0, behavior: 'smooth'});
      return;
    }
    window.location.hash = targetHash;
  }, []);

  const segments = path === '/' ? [] : path.slice(1).split('/');

  return (
    <RouterContext.Provider value={{path, segments, navigate}}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  children: React.ReactNode;
}

export function Link({to, onClick, children, ...rest}: LinkProps) {
  const {navigate} = useRouter();
  const cleanTarget = to.startsWith('/') ? to : `/${to}`;
  const href = `#${cleanTarget}`;

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onClick?.(event);
    navigate(cleanTarget);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
