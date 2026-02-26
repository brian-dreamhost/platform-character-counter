export const PLATFORMS = [
  {
    id: 'twitter',
    name: 'X / Twitter',
    limit: 280,
    seeMoreAt: null,
    urlLength: 23, // any URL counts as 23 chars on X
    color: '#1DA1F2',
    tip: 'Any URL (short or long) counts as exactly 23 characters.',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    limit: 3000,
    seeMoreAt: 210,
    color: '#0A66C2',
    tip: '"See more" truncates at ~210 characters in the feed.',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    limit: 2200,
    seeMoreAt: 125,
    color: '#E1306C',
    tip: 'Only the first 125 characters show before "more" in the feed.',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    limit: 63206,
    seeMoreAt: 477,
    color: '#1877F2',
    tip: 'Engagement drops sharply after ~80 characters. Optimal posts are under 80 chars.',
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    limit: 2200,
    seeMoreAt: 100,
    color: '#010101',
    tip: 'Caption truncates at ~100 characters on video page.',
  },
  {
    id: 'threads',
    name: 'Threads',
    limit: 500,
    seeMoreAt: null,
    color: '#000000',
    tip: 'No truncation, but keep under 150 for best engagement.',
  },
  {
    id: 'pinterest',
    name: 'Pinterest',
    limit: 500,
    seeMoreAt: 50,
    color: '#E60023',
    tip: 'Pin descriptions truncate at ~50 characters in grids.',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    limit: 5000,
    seeMoreAt: 157,
    color: '#FF0000',
    tip: '"Show more" appears after ~157 characters in description.',
  },
];

export function countChars(text, platformId, options = {}) {
  if (!text) return 0;
  let processed = text;
  // X/Twitter URL normalization
  if (platformId === 'twitter' && options.normalizeUrls) {
    processed = processed.replace(/https?:\/\/\S+/g, 'x'.repeat(23));
  }
  return [...processed].length; // Unicode-aware
}

export function countEmojis(text) {
  const emojiRegex = /\p{Emoji_Presentation}|\p{Emoji}\uFE0F/gu;
  return (text.match(emojiRegex) || []).length;
}

export function countHashtags(text) {
  return (text.match(/#\w+/g) || []).length;
}

export function countWords(text) {
  return text.trim() ? text.trim().split(/\s+/).length : 0;
}
