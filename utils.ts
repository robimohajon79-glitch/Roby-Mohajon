
/**
 * Converts a Google Drive share link into a direct image URL.
 * Also handles standard URLs.
 * @param url The image URL or Google Drive link
 * @returns A direct image URL or the original URL
 */
export const getDirectImageUrl = (url: string | null | undefined): string => {
  if (!url) return '';
  
  if (url.includes('drive.google.com')) {
    // Extract file ID from standard drive links or ID parameters
    const match = url.match(/\/d\/([^/]+)/) || url.match(/id=([^&]+)/);
    if (match && match[1]) {
      const fileId = match[1];
      // Use the thumbnail API which is more reliable for direct display
      // sz=w1200 specifies the width
      return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1200`;
    }
  }
  
  return url;
};
