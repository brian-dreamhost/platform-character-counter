import { countChars } from '../utils/platforms.js';

export default function PlatformBar({ platform, text, normalizeUrls }) {
  const count = countChars(text, platform.id, { normalizeUrls });
  const limit = platform.limit;
  const pct = Math.min((count / limit) * 100, 100);
  const over = count > limit;
  const atSeeMore = platform.seeMoreAt && count > platform.seeMoreAt;

  // Status color
  const barColor = over
    ? 'bg-coral'
    : pct > 90
    ? 'bg-tangerine'
    : pct > 70
    ? 'bg-sunflower'
    : 'bg-turtle';

  const textColor = over ? 'text-coral' : atSeeMore ? 'text-tangerine' : 'text-cloudy';

  // Truncated preview
  const preview = platform.seeMoreAt && text.length > platform.seeMoreAt
    ? text.slice(0, platform.seeMoreAt) + '\u2026'
    : null;

  return (
    <div className="card-gradient border border-metal/20 rounded-2xl p-4 flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-white">{platform.name}</span>
          {over && (
            <span className="text-xs bg-coral/20 text-coral border border-coral/30 rounded-full px-2 py-0.5">Over limit</span>
          )}
          {!over && atSeeMore && (
            <span className="text-xs bg-tangerine/20 text-tangerine border border-tangerine/30 rounded-full px-2 py-0.5">Truncated in feed</span>
          )}
        </div>
        <span className={`text-sm font-mono font-semibold ${textColor}`}>
          {over ? `-${count - limit}` : `${count} / ${limit}`}
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 bg-metal/20 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-150 ${barColor}`}
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* See more preview */}
      {preview && (
        <div className="mt-1 text-xs text-galactic bg-midnight/50 rounded-lg p-2">
          <span className="text-turtle font-medium">Feed preview: </span>
          <span className="italic">&ldquo;{preview}&rdquo;</span>
        </div>
      )}

      {/* Tip */}
      <p className="text-xs text-galactic">{platform.tip}</p>
    </div>
  );
}
