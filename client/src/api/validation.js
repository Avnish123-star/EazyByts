export const isNonEmpty = (s) => typeof s === "string" && s.trim().length > 0;
export const isURL = (s) => {
  if (!s) return true;
  try {
    const u = new URL(s);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
};

export function validateProject(p) {
  const e = {};
  if (!isNonEmpty(p.title)) e.title = "Title is required";
  if (!isNonEmpty(p.description)) e.description = "Description is required";
  if (p.link && !isURL(p.link)) e.link = "Enter a valid URL";
  return e;
}

export function validateBlog(b) {
  const e = {};
  if (!isNonEmpty(b.title)) e.title = "Title is required";
  if (!isNonEmpty(b.content)) e.content = "Content is required";
  if (b.link && !isURL(b.link)) e.link = "Enter a valid URL";
  return e;
}
