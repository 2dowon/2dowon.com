export function formatYYMMDD(dateString: string) {
  const date = new Date(dateString);
  const year = String(date.getFullYear()).slice(2);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}.${month}.${day}`;
}

/** "2025-03-17" → "March 17, 2025" */
export function formatDate(dateString: string) {
  return new Date(`${dateString}T00:00:00`).toLocaleString("en-us", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
