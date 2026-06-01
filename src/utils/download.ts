export const downloadImage = async (url: string, filename: string) => {
  try {
    const response = await fetch(url);
    const blob = await response.blob();
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement('a');

    link.href = objectUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(objectUrl);
  } catch {
    const fallback = document.createElement('a');
    fallback.href = url;
    fallback.download = filename;
    fallback.target = '_blank';
    document.body.appendChild(fallback);
    fallback.click();
    fallback.remove();
  }
};
