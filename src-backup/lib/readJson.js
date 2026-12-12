// src/lib/readJson.js
// Safely reads a fetch Response as JSON with clear error messages.
export async function readJson(response) {
  const text = await response.text();
  if (!text.trim()) {
    throw Error(
      `Server returned an empty response (HTTP ${response.status}). Check that this deployment includes its API functions.`,
    );
  }
  try {
    return JSON.parse(text);
  } catch {
    throw Error(
      `Server returned an unreadable response (HTTP ${response.status}). Check the deployment's API functions and try again.`,
    );
  }
}
