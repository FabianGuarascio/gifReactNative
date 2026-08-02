import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchTrendingGifs } from '../api/giphyapi';
import { GiphyGif } from '../types/giphy.model';

const PAGE_LIMIT = 25;

export function useGifs() {
  const [gifs, setGifs] = useState<GiphyGif[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const offsetRef = useRef(0);
  const isFetchingRef = useRef(false);

  const loadMore = useCallback(async () => {
    if (isFetchingRef.current || !hasMore) {
      return;
    }

    isFetchingRef.current = true;
    const isFirstPage = offsetRef.current === 0;
    isFirstPage ? setLoading(true) : setLoadingMore(true);
    setError(null);

    try {
      const newGifs = await fetchTrendingGifs(offsetRef.current, PAGE_LIMIT);

      if (newGifs.length === 0) {
        setHasMore(false);
      } else {
        setGifs(prev => [...prev, ...newGifs]);
        offsetRef.current += newGifs.length;
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      isFetchingRef.current = false;
      setLoading(false);
      setLoadingMore(false);
    }
  }, [hasMore]);

  useEffect(() => {
    loadMore();
    // Run only on mount: loadMore is intentionally excluded to avoid re-fetching
    // the first page whenever hasMore/other deps change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { gifs, loading, loadingMore, error, hasMore, loadMore };
}
