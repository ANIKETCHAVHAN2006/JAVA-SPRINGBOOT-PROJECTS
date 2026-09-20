import axios from 'axios';

// Default backend URL (fallbacks to window origin proxy if needed)
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Fetch all job listings
 */
export const getAllPosts = async () => {
  try {
    const response = await api.get('/posts');
    return response.data;
  } catch (error) {
    console.error('Error fetching job posts:', error);
    throw error;
  }
};

/**
 * Search job listings by keyword/text
 * @param {string} text
 */
export const searchPosts = async (text) => {
  try {
    if (!text || text.trim() === '') {
      return await getAllPosts();
    }
    const response = await api.get(`/posts/${encodeURIComponent(text.trim())}`);
    return response.data;
  } catch (error) {
    console.error(`Error searching posts for query "${text}":`, error);
    throw error;
  }
};

/**
 * Create a new job post
 * @param {Object} postData - { profile, desc, exp, techs }
 */
export const createPost = async (postData) => {
  try {
    const response = await api.post('/post', postData);
    return response.data;
  } catch (error) {
    console.error('Error creating job post:', error);
    throw error;
  }
};

export default api;
