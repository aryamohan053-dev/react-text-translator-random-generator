import { useState } from "react";
import axios from "axios";

function TranslatorPage() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("hi");
  const [translatedText, setTranslatedText] = useState("");
  const API_KEY = import.meta.env.VITE_RAPIDAPI_KEY;

  const handleTranslate = async () => {
    try {
      const response = await axios.post(
        "https://deep-translate1.p.rapidapi.com/language/translate/v2",
        {
          q: text,
          source: "en",
          target: language,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "X-RapidAPI-Key": API_KEY,
            "X-RapidAPI-Host": "deep-translate1.p.rapidapi.com",
          },
        }
      );

      setTranslatedText(
        response.data.data.translations.translatedText
      );
    } catch (error) {
      console.error(error);
      setTranslatedText("Translation failed.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center mb-6">
          Text Translator
        </h1>

        <textarea
          className="w-full border p-3 rounded-lg mb-4"
          rows="5"
          placeholder="Enter English text..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />

        <select
          className="w-full border p-3 rounded-lg mb-4"
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          <option value="hi">Hindi</option>
          <option value="ml">Malayalam</option>
          <option value="ta">Tamil</option>
          <option value="fr">French</option>
          <option value="es">Spanish</option>
        </select>

        <button
          onClick={handleTranslate}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
        >
          Translate
        </button>

        <div className="mt-6 p-4 bg-gray-50 rounded-lg border">
          <h3 className="font-semibold mb-2">
            Translated Text:
          </h3>
          <p>{translatedText}</p>
        </div>
      </div>
    </div>
  );
}

export default TranslatorPage;