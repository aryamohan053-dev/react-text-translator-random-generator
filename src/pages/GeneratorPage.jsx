import { useState, useCallback, useEffect } from "react";

function GeneratorPage() {
  const [length, setLength] = useState(8);
  const [randomString, setRandomString] = useState("");
  const [copied, setCopied] = useState(false);

  const generateString = useCallback(() => {
    const chars =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    let result = "";

    for (let i = 0; i < length; i++) {
      result += chars.charAt(
        Math.floor(Math.random() * chars.length)
      );
    }

    setRandomString(result);
  }, [length]);

  useEffect(() => {
    generateString();
  }, [generateString]);

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-3xl font-bold text-center mb-6">
          Random String Generator
        </h1>

        <label className="block mb-2 font-medium">
          String Length
        </label>

        <input
          type="number"
          min="1"
          max="50"
          value={length}
          onChange={(e) => {
            const value = Number(e.target.value);

            if (value >= 1 && value <= 50) {
              setLength(value);
            }
          }}
          className="w-full border p-3 rounded-lg mb-4"
        />

        <button
          onClick={generateString}
          className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
        >
          Generate String
        </button>

        <div className="mt-6 p-4 border rounded-lg bg-gray-50">
          <h3 className="font-semibold mb-2">
            Generated String:
          </h3>

          <p className="break-all mb-4">
            {randomString}
          </p>

          <button
            onClick={() => {
              navigator.clipboard.writeText(randomString);

              setCopied(true);

              setTimeout(() => {
                setCopied(false);
              }, 2000);
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Copy String
          </button>

          {copied && (
            <p className="text-green-600 mt-2">
              Copied Successfully!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default GeneratorPage;