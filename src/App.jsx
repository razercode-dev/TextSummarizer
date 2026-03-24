import { useState, useEffect } from 'react'
import './App.css'

const getPuter = () => {
  if (typeof window !== "undefined" && window.puter) {
    return window.puter
  }
  return null
}

function App() {

  const [text, setText] = useState("")
  const [summary, setSummary] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [aiReady, setAiReady] = useState(false)

  useEffect(() => {
    const checkReady = setInterval(() => {
      const puter = getPuter()
      if (puter?.ai?.chat) {
        setAiReady(true)
        clearInterval(checkReady)
      }
    }, 500)

    return () => clearInterval(checkReady)
  }, [])

  const summarizeText = async () => {
    const puter = getPuter()

    if (!puter?.ai?.chat) {
      setError("AI not ready yet")
      return
    }

    setLoading(true)
    setSummary("")
    setError("")

    try {
     const response = await window.puter.ai.chat(
  `Summarize this text:\n${text}`
);

let result = "";

if (typeof response === "string") {
  result = response;
} else if (response?.message?.content) {
  result = response.message.content;
} else if (response?.message) {
  result = response.message;
} else {
  result = JSON.stringify(response, null, 2);
}

setSummary(result);

    } catch (err) {
      setError(err.message || "Something went wrong!")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 to-gray-900 flex flex-col items-center justify-center p-3 gap-6">

      <h1 className="text-6xl sm:text-8xl bg-gradient-to-r from-white via-gray-500 to-gray-700 bg-clip-text text-transparent text-center">
        Text Summarizer
      </h1>

      <div className={`px-4 py-2 rounded-full text-sm ${aiReady ? "bg-gray-500/20 text-gray-300 border border-gray-500/30" : "bg-gray-500/20 text-gray-300 border border-gray-500/30"}`}>
        {aiReady ? "AI Loaded" : "Initialize AI..."}
      </div>

      <div className="w-full max-w-2xl p-5 bg-gradient-to-r from-gray-800/90 to-gray-700/90 backdrop-blur-md border border-gray-600 rounded-3xl shadow-2xl">

        <textarea
          className="w-full h-40 p-4 bg-gray-700/80 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-400 transition duration-300 disabled:opacity-50 resize-none shadow-xl focus:shadow-white-700/70"
          placeholder="Paste your text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={!aiReady}
        />

        <button
          onClick={summarizeText}
          className="mt-4 px-6 py-3 bg-gradient-to-r from-gray-500 to-gray-900 text-white hover:opacity-50 font-semibold rounded-2xl transition disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!aiReady || loading || !text.trim()}
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="animate-spin w-4 h-4 border-2 border-white/30 border-t-white rounded-full"></div>
              <span>Summarizing...</span>
            </div>
          ) : (
            <span>Summarize</span>
          )}
        </button>

        <div className="mt-6 space-y-6 text-white">

          {summary && (
            <div className="p-4 bg-gray-700/60 border border-gray-500 rounded-xl whitespace-pre-wrap">
              {summary}
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-100 text-red-700 border border-red-300 rounded-xl">
              {error}
            </div>
          )}

        </div>

      </div>
    </div>
  )
}

export default App