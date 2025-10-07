
import { useState, useCallback } from 'react';

type Status = 'idle' | 'loading' | 'success' | 'error';

export const useMockAI = <T,>() => {
  const [status, setStatus] = useState<Status>('idle');
  const [data, setData] = useState<T | null>(null);

  const generate = useCallback(<D extends T,>(mockData: D, delay: number = 1000) => {
    setStatus('loading');
    setData(null);
    
    return new Promise<D>((resolve) => {
        setTimeout(() => {
            setData(mockData);
            setStatus('success');
            resolve(mockData);
        }, delay);
    });
  }, []);
  
  const reset = useCallback(() => {
    setStatus('idle');
    setData(null);
  }, []);

  return { status, data, generate, reset, isLoading: status === 'loading' };
};
