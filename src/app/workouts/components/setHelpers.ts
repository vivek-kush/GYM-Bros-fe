// Helper to format duration as mm:ss
export function formatDuration(duration?: string) {
  if (!duration) return "00:00";
  // Try to parse as seconds or mm:ss
  if (/^\d+$/.test(duration)) {
    // Only seconds
    const sec = parseInt(duration, 10);
    const mm = Math.floor(sec / 60)
      .toString()
      .padStart(2, "0");
    const ss = (sec % 60).toString().padStart(2, "0");
    return `${mm}:${ss}`;
  }
  // Already mm:ss or hh:mm:ss
  if (/^\d{1,2}:\d{2}$/.test(duration)) return duration;
  if (/^\d{1,2}:\d{2}:\d{2}$/.test(duration)) {
    // hh:mm:ss → mm:ss
    const parts = duration.split(":");
    return `${parts[1]}:${parts[2]}`;
  }
  return duration;
}
