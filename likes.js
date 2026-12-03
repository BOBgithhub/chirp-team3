const STORAGE_KEY = "likedChirps";

function getLikedChirps() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}