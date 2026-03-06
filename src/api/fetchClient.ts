const API_URL = import.meta.env.VITE_API_URL;

const fetchClient = async (url: string, options: any = {}) => {
  const token = localStorage.getItem("token");

  const isFormData = options.body instanceof FormData;

  const headers = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const res = await fetch(API_URL + url, {
    ...options,
    headers,
  });

  return res.json();
};

export default fetchClient;