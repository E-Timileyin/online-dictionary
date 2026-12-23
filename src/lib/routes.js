/*
 * Routes — hash addresses for each page, so back, reload and shared links work.
 */

/** Address builders. */
export const paths = {
  home: "#/",
  favourites: "#/favourites",
  history: "#/history",
  collection: (id) => `#/collections/${id}`,
  word: (word) => `#/word/${encodeURIComponent(word)}`,
};

/** Turn a location hash into { page, param }; anything unknown is home. */
export function parseRoute(hash) {
  const [page, param = ""] = hash.replace(/^#\/?/, "").split("/");

  try {
    const value = decodeURIComponent(param).trim();
    if (page === "favourites" || page === "history") return { page, param: "" };
    if ((page === "collections" || page === "word") && value) return { page, param: value };
  } catch {
    // A malformed escape such as "%" falls through to home
  }
  return { page: "home", param: "" };
}
