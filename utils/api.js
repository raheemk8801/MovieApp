// utils/api.js
import axios from "axios";
import { TMDB_API_KEY, TMDB_BASE } from "../config";

const api = axios.create({
  baseURL: TMDB_BASE,
  params: { api_key: TMDB_API_KEY, language: "en-US" },
});

export default api;
