const VIDEO_ENDPOINTS = {
  getVideos: "/public/youtube/videos",
} as const;

const GENERAL_ENDPOINTS = {
  types: "/types",
  genres: "/genres",
  countries: "/countries",
  languages: "/languages",
} as const;

export const API_ENDPOINTS = {
  video: VIDEO_ENDPOINTS,
  general: GENERAL_ENDPOINTS,
} as const;
