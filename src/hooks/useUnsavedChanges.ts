import { useEffect } from 'react';

export const useUnsavedChanges = (hasChanges: boolean) => {
  useEffect(() => {
    const handler = (event: BeforeUnloadEvent) => {
      if (!hasChanges) return;

      event.preventDefault();

      event.returnValue = '';
    };

    window.addEventListener('beforeunload', handler);

    return () => {
      window.removeEventListener('beforeunload', handler);
    };
  }, [hasChanges]);
};
