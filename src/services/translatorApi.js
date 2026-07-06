import axios from "axios";

const API_KEY = "YOUR_RAPID_API_KEY";
const API_HOST = "YOUR_RAPID_API_HOST";

export const translateText = async (text, targetLang) => {
  try {
    const response = await axios.post(
      "YOUR_API_ENDPOINT",
      {
        text: text,
        target: targetLang,
      },
      {
        headers: {
          "Content-Type": "application/json",
          "X-RapidAPI-Key": API_KEY,
          "X-RapidAPI-Host": API_HOST,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error(error);
  }
};