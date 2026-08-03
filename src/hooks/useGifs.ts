import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchSearchGifs, fetchTrendingGifs } from '../api/giphyapi';
import { GiphyGif } from '../types/giphy.model';

const PAGE_LIMIT = 25;
const SEARCH_DEBOUNCE_MS = 400;

export function useGifs() {
  const [gifs, setGifs] = useState<GiphyGif[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);
  const [query, setQuery] = useState('');

  const offsetRef = useRef(0);
  const isFetchingRef = useRef(false);
  const queryRef = useRef('');
  const requestIdRef = useRef(0);

  const loadMore = useCallback(async () => {
    if (isFetchingRef.current || !hasMore) {
      return;
    }

    isFetchingRef.current = true;
    const isFirstPage = offsetRef.current === 0;
    isFirstPage ? setLoading(true) : setLoadingMore(true);
    setError(null);

    const requestId = requestIdRef.current;
    const activeQuery = queryRef.current.trim();

    try {
      const newGifs = activeQuery
        ? await fetchSearchGifs(activeQuery, offsetRef.current, PAGE_LIMIT)
        : await fetchTrendingGifs(offsetRef.current, PAGE_LIMIT);

      if (requestId !== requestIdRef.current) {
        return;
      }

      if (newGifs.length === 0) {
        setHasMore(false);
      } else {
        setGifs(prev => [...prev, ...newGifs]);
        offsetRef.current += newGifs.length;
      }
    } catch (err) {
      if (requestId !== requestIdRef.current) {
        return;
      }
      setError(err instanceof Error ? err.message : 'Something went wrong');
    } finally {
      if (requestId === requestIdRef.current) {
        isFetchingRef.current = false;
        setLoading(false);
        setLoadingMore(false);
      }
    }
  }, [hasMore]);

  useEffect(() => {
    loadMore();
    // Run only on mount: loadMore is intentionally excluded to avoid re-fetching
    // the first page whenever hasMore/other deps change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const handle = setTimeout(() => {
      queryRef.current = query;
      requestIdRef.current += 1;
      isFetchingRef.current = false;
      offsetRef.current = 0;
      setGifs([]);
      setHasMore(true);
      loadMore();
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(handle);
    // Run whenever the debounced query settles: loadMore is intentionally
    // excluded since it's re-created on every hasMore change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  return { gifs, loading, loadingMore, error, hasMore, query, setQuery, loadMore };
}
