import { useEffect, useState } from 'react';
import { AdminPortal } from './components/admin/AdminPortal';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { PublicSite } from './components/public/PublicSite';
import { DEFAULT_SCHOOL_DATA } from './data/seedData';
import { loadSchoolData } from './lib/schoolService';
import { SchoolDataState } from './types/school';

function isAdminPath(pathname: string): boolean {
  const clean = pathname.replace(/\/+$/, '');
  return clean === '/su' || clean.startsWith('/su/');
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [schoolData, setSchoolData] = useState<SchoolDataState>(DEFAULT_SCHOOL_DATA);
  const [dataSource, setDataSource] = useState<'firestore' | 'seed' | 'local-preview'>(
    'seed'
  );
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const onPopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    let mounted = true;
    loadSchoolData()
      .then((res) => {
        if (!mounted) return;
        setSchoolData(res.data);
        setDataSource(res.source);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const navigateTo = (targetPath: string) => {
    if (typeof window !== 'undefined' && window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
      setPathname(targetPath);
      window.scrollTo({ top: 0 });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F5F0] text-stone-800">
        <p className="text-sm font-medium">Memuat portal sekolah...</p>
      </div>
    );
  }

  return (
    <ErrorBoundary>
      {isAdminPath(pathname) ? (
        <AdminPortal
          data={schoolData}
          dataSource={dataSource}
          onUpdateData={(next, src) => {
            setSchoolData(next);
            setDataSource(src);
          }}
          onNavigatePublic={() => navigateTo('/')}
        />
      ) : (
        <PublicSite data={schoolData} />
      )}
    </ErrorBoundary>
  );
}
