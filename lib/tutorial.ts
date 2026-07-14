export function getTutorialSearch(detected: string, category: string) {

  const query = `${detected} ${category} recycling DIY tutorial`;

  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

}