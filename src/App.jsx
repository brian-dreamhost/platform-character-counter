import { useState } from 'react'
import PlatformBar from './components/PlatformBar.jsx'
import { PLATFORMS, countWords, countEmojis, countHashtags } from './utils/platforms.js'

const EXAMPLE = `Just launched our new web hosting plan — starting at $2.59/month with a 97-day money-back guarantee. 🚀 If you've been thinking about moving your site to a faster host, now's the time. Link in bio. #webhosting #smallbusiness #dreamhost`

export default function App() {
  const [text, setText] = useState('')
  const [normalizeUrls, setNormalizeUrls] = useState(true)

  const fillTestData = () => {
    setText('Excited to announce our new website redesign is live! 🎉 We focused on faster load times, better mobile UX, and cleaner navigation. Check it out at https://example.com and let us know what you think. #webdesign #UX #smallbusiness #launch')
    setNormalizeUrls(true)
  }

  const words = countWords(text)
  const emojis = countEmojis(text)
  const hashtags = countHashtags(text)

  return (
    <div className="bg-glow bg-grid min-h-screen">
      <div className="relative z-10 max-w-[1600px] mx-auto px-4 py-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 text-sm text-galactic">
          <a href="https://seo-tools-tau.vercel.app/" className="text-azure hover:text-white transition-colors">Free Tools</a>
          <span className="mx-2 text-metal" aria-hidden="true">/</span>
          <a href="https://seo-tools-tau.vercel.app/social-media/" className="text-azure hover:text-white transition-colors">Social Media Tools</a>
          <span className="mx-2 text-metal" aria-hidden="true">/</span>
          <span className="text-cloudy" aria-current="page">Platform Character Counter</span>
        </nav>

        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center border border-turtle text-turtle rounded-full px-4 py-2 text-sm font-medium mb-4">
            Free Social Media Tool
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Platform Character Counter</h1>
          <p className="text-cloudy text-lg max-w-2xl mx-auto">
            Type or paste your post and see instantly how it fits every platform — with live truncation previews so you know exactly what your audience sees before you hit publish.
          </p>
        </div>

        <div className="flex justify-end mb-4">
          <button
            type="button"
            onClick={fillTestData}
            className="px-3 py-1.5 text-xs font-mono bg-prince/20 text-prince border border-prince/30 rounded hover:bg-prince/30 transition-colors focus:outline-none focus:ring-2 focus:ring-prince focus:ring-offset-2 focus:ring-offset-abyss"
          >
            Fill Test Data
          </button>
        </div>

        {/* Input area */}
        <div className="card-gradient border border-metal/20 rounded-2xl p-6 mb-6">
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-semibold text-cloudy">Your Post</label>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setText(EXAMPLE)}
                className="text-xs px-3 py-2 min-h-[44px] rounded-lg border border-metal/40 text-galactic hover:text-white hover:border-azure transition-colors focus:outline-none focus:ring-2 focus:ring-azure focus:ring-offset-2 focus:ring-offset-abyss"
              >
                Fill Example
              </button>
              <button
                onClick={() => setText('')}
                className="text-xs px-3 py-2 min-h-[44px] rounded-lg border border-metal/40 text-galactic hover:text-white hover:border-coral transition-colors focus:outline-none focus:ring-2 focus:ring-coral focus:ring-offset-2 focus:ring-offset-abyss"
              >
                Clear
              </button>
            </div>
          </div>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            rows={5}
            placeholder="Type or paste your social media post here..."
            aria-label="Your social media post"
            className="w-full bg-midnight border border-metal/30 rounded-lg p-3 text-sm text-white placeholder:text-galactic resize-y focus:outline-none focus:ring-2 focus:ring-azure focus:ring-offset-2 focus:ring-offset-abyss"
          />

          {/* Stats row */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2 sm:gap-4 mt-3 text-xs text-galactic">
            <div className="flex flex-wrap gap-4">
              <span>{words} word{words !== 1 ? 's' : ''}</span>
              <span>{emojis} emoji{emojis !== 1 ? 's' : ''}</span>
              <span>{hashtags} hashtag{hashtags !== 1 ? 's' : ''}</span>
            </div>
            <label className="flex items-center gap-1.5 cursor-pointer sm:ml-auto min-h-[44px] sm:min-h-0">
              <input
                type="checkbox"
                checked={normalizeUrls}
                onChange={e => setNormalizeUrls(e.target.checked)}
                className="rounded w-4 h-4 flex-shrink-0"
              />
              <span>X/Twitter URL normalization (URLs = 23 chars)</span>
            </label>
          </div>
        </div>

        {/* Platform bars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PLATFORMS.map((platform, index) => (
            <PlatformBar
              key={platform.id}
              platform={platform}
              text={text}
              normalizeUrls={normalizeUrls}
              index={index}
            />
          ))}
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-metal/30 text-center text-sm text-galactic">
          Free marketing tools by{' '}
          <a href="https://www.dreamhost.com" target="_blank" rel="noopener" className="text-azure hover:text-white transition-colors">
            DreamHost
          </a>
        </footer>
      </div>
    </div>
  )
}
