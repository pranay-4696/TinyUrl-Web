import axios from 'axios';

const BASE_URL = "http://localhost:8080"; // Spring Boot backend

export const shortenUrl = async (longUrl) => {
  const res = await axios.post(`${BASE_URL}/shorten`, { longUrl });
  return {
    ...res.data,
    shortUrl: `${BASE_URL}/${res.data.shortCode}`
  }
};

export const getLongUrl = async (shortCode) => {
  const res = await axios.get(`${BASE_URL}/${shortCode}`);
  return res.data; // { longUrl: "https://..." }
};
