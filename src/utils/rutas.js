export const link = (p = "") =>
  `${import.meta.env.BASE_URL}/${p}`.replace(/\/+/g, "/");