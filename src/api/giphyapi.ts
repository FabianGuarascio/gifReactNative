import { GiphyGif } from '../types/giphy.model';

interface GiphyTrendingResponse {
  data: GiphyGif[];
}

const GIPHY_BASE_URL = 'https://api.giphy.com/v1/gifs';
// Public demo key so the app runs with zero setup after cloning. Swap for
// your own free key from https://developers.giphy.com/dashboard/ if you hit
// rate limits or plan to ship this beyond a demo.
const GIPHY_API_KEY = 'ruY1mGXBF899IB33ZU3BCgI37ov19bhW';

async function fetchGifs(
  endpoint: string,
  params: Record<string, string | number>,
): Promise<GiphyGif[]> {
  const query = new URLSearchParams({
    api_key: GIPHY_API_KEY,
    ...Object.fromEntries(
      Object.entries(params).map(([key, value]) => [key, String(value)]),
    ),
  });
  const url = `${GIPHY_BASE_URL}/${endpoint}?${query.toString()}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Giphy request failed with status ${response.status}`);
  }

  const json: GiphyTrendingResponse = await response.json();
  return json.data;
}

export function fetchTrendingGifs(
  offset: number,
  limit: number,
): Promise<GiphyGif[]> {
  return fetchGifs('trending', { offset, limit });
}

export function fetchSearchGifs(
  query: string,
  offset: number,
  limit: number,
): Promise<GiphyGif[]> {
  return fetchGifs('search', { q: query, offset, limit });
}
