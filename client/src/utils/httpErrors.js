export function extractError(err, fallback = "Something went wrong") {
  if (err?.response?.data?.error) return err.response.data.error;
  if (err?.response?.data?.message) return err.response.data.message;
  return fallback;
}

export function extractZodDetails(err) {
  const issues = err?.response?.data?.details;
  if (Array.isArray(issues) && issues.length) {
    return issues.map((i) => i.message).join(", ");
  }
  return "";
}
