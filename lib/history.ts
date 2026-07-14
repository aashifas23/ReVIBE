export const saveHistory = (data: any) => {
  const existing = JSON.parse(
    localStorage.getItem("analysisHistory") || "[]"
  );

  existing.unshift(data);

  localStorage.setItem(
    "analysisHistory",
    JSON.stringify(existing)
  );
};

export const getHistory = () => {
  return JSON.parse(
    localStorage.getItem("analysisHistory") || "[]"
  );
};