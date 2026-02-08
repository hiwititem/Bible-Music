// Using YouTube Data API for gospel songs
const YOUTUBE_API_KEY = 'your_youtube_api_key';

export const searchGospelSongs = async (query) => {
  const response = await fetch(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${query}+gospel+music&type=video&key=${YOUTUBE_API_KEY}`
  );
  return response.json();
};