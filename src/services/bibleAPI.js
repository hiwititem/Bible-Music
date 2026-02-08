import axios from 'axios';

const BIBLE_API_KEY = 'your_api_key_here';
const BASE_URL = 'https://api.scripture.api.bible/v1';

export const getDailyVerse = async () => {
  try {
    const response = await axios.get(
      `${BASE_URL}/verses/NIV/John.3.16`,
      {
        headers: { 'api-key': BIBLE_API_KEY }
      }
    );
    return response.data.data;
  } catch (error) {
    console.error('Error fetching verse:', error);
    return null;
  }
};

export const searchVerses = async (query) => {
  // Implementation for searching verses
};