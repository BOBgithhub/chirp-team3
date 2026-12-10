const STORAGE_KEY = "likedChirps";

function getLikedChirps() {
  const saved = localStorage.getItem(STORAGE_KEY);
  return saved ? JSON.parse(saved) : [];
}

function saveLikedChirp(id) {
  const likedChirps = getLikedChirps();
  const chirpId = String(id);

  if (!likedChirps.includes(chirpId)) {
    likedChirps.push(chirpId);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(likedChirps));
  }
}

export function hasLikedChirp(id) {
  return getLikedChirps().includes(String(id));
}

export async function handleLikeClick(btn, apiBaseUrl) {
  const chirpId = btn.dataset.id;
  if (!chirpId || hasLikedChirp(chirpId)) return;

  btn.disabled = true;

  try {
    const response = await fetch(`${apiBaseUrl}/chirps/${chirpId}/like`, {
      method: "POST",
    });

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const updatedChirp = await response.json();
    saveLikedChirp(chirpId);
    btn.classList.add("liked");
    btn.querySelector(".like-count").textContent = updatedChirp.likes;
    return updatedChirp.likes;
  } catch (error) {
    console.error("Could not like chirp:", error);
    btn.disabled = false;
  }
}
