'use client';

import { useEffect, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { SESSION_KEY } from '../../lib/constants';

export default function useRequireAuth() {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (window.localStorage.getItem(SESSION_KEY) === 'active') {
      setIsAuthorized(true);
      return;
    }

    router.replace(`/login?next=${encodeURIComponent(pathname)}`);
  }, [pathname, router]);

  return isAuthorized;
}
