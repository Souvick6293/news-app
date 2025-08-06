import axios from "axios";

const apiKey = "44bb525bb098477a959bd66680927c82";
const baseUrl = "https://newsapi.org/v2/top-headlines";


export const fetchNews = async (category: string) => {
  const res = await axios.get(baseUrl, {
    params: {
      country: "us",
      category: category || "general",
      apiKey,
    },
  });
  console.log(res)
  return res.data.articles;
};
