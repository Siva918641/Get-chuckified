import { useState } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [joke, setJoke] = useState("")
  const [category, setCategory] = useState("")

  function handleChangeCategory(e) {
    setCategory(e.target.value)
  }

  function fetchJoke() {
    axios
      .get(`https://api.chucknorris.io/jokes/random?category=${category}`)
      .then((result) => {
        setJoke(result.data.value)
      })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800 text-white px-4">
      
      <div className="w-full max-w-xl bg-slate-900/70 backdrop-blur-md rounded-2xl shadow-2xl p-8 text-center">

        <h1 className="text-4xl font-extrabold tracking-wide mb-2">
          🥋 Chuckify
        </h1>

        <p className="text-slate-400 mb-6">
          Get Chuckified - one roundhouse joke at a time
        </p>

        <input
          placeholder="Enter category (dev, animal, food...)"
          onChange={handleChangeCategory}
          className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 focus:outline-none focus:ring-2 focus:ring-yellow-400 mb-4 text-white placeholder-slate-500"
        />

        <button
          onClick={fetchJoke}
          className="w-full bg-yellow-400 text-slate-900 font-bold py-3 rounded-xl hover:bg-yellow-300 transition-all duration-200 active:scale-95 cursor-pointer"
        >
          Get Joke 🥊
        </button>

        {joke && (
          <div className="mt-6 p-4 bg-slate-800 rounded-xl border border-slate-700 text-lg leading-relaxed">
            {joke}
          </div>
        )}

        <p className="mt-6 text-sm text-slate-500">
  Developed by <span className="text-yellow-400 font-semibold">Sivasankaran</span>
</p>

      </div>
    </div>
  )
}

export default App
