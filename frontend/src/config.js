export const API_URL =
  import.meta.env.VITE_API_URL ||
  (import.meta.env.DEV
    ? "http://localhost:4001"
    : "https://blogsphere-a780.onrender.com");
