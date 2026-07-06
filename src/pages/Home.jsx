import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-blue-100">

      <h1 className="text-5xl font-bold text-blue-700 mb-4">
        Slab 1 Project
      </h1>

      <p className="text-lg text-gray-700 mb-10">
        React + Tailwind CSS
      </p>

      <div className="flex gap-6">

        <button
          onClick={() => navigate("/translator")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
        >
          Text Translator
        </button>

        <button
          onClick={() => navigate("/generator")}
          className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
        >
          Random Generator
        </button>

      </div>

    </div>
  );
}

export default Home;