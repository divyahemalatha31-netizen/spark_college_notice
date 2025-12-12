import axios from 'axios';

const API_URL = '/api/notices';

export const getAllNotices = async (filters = {}) => {
  const { category, search, priority } = filters;
  const params = new URLSearchParams();
  
  if (category && category !== 'All') params.append('category', category);
  if (priority && priority !== 'All') params.append('priority', priority);
  if (search) params.append('search', search);
  
  const response = await axios.get(`${API_URL}?${params.toString()}`);
  return response.data;
};

export const getNoticeById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const createNotice = async (formData) => {
  const response = await axios.post(API_URL, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const updateNotice = async (id, formData) => {
  const response = await axios.put(`${API_URL}/${id}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const deleteNotice = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
