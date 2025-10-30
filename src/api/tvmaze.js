import axios from 'axios';

const BASE_URL = 'https://api.tvmaze.com';

export const searchShows = async (query) => {
  try {
    const response = await axios.get(`${BASE_URL}/search/shows?q=${query}`);
    return response.data.map(item => item.show);
  } catch (error) {
    console.error("Error searching shows:", error);
    throw error;
  }
};

export const getPopularShows = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/shows`);
    return response.data;
  } catch (error) {
    console.error("Error fetching popular shows:", error);
    throw error;
  }
};


export const getShowDetails = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/shows/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching details for show ${id}:`, error);
    throw error;
  }
};

export const getShowEpisodes = async (id) => {
  try {
    const response = await axios.get(`${BASE_URL}/shows/${id}/episodes`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching episodes for show ${id}:`, error);
    throw error;
  }
};