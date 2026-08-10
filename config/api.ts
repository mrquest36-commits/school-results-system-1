export const API = {
  BASE_URL:
    process.env.NEXT_PUBLIC_API_URL ??
    "http://localhost:5000/api",
};

console.log("API BASE URL:", API.BASE_URL);