import { GIPHY_API_KEY } from '@env';
import { GiphyGif } from '../types/giphy.model';

interface GiphyTrendingResponse {
  data: GiphyGif[];
}

const GIPHY_BASE_URL = 'https://api.giphy.com/v1/gifs';

export async function fetchTrendingGifs(
  offset: number,
  limit: number,
): Promise<GiphyGif[]> {
  const url = `${GIPHY_BASE_URL}/trending?api_key=${GIPHY_API_KEY}&offset=${offset}&limit=${limit}`;

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Giphy request failed with status ${response.status}`);
  }

  const json: GiphyTrendingResponse = await response.json();
  return json.data;
}
