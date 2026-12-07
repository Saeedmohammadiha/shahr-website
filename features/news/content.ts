const archiveRow = [
  "studio",
  "city",
  "podcast",
  "studio",
] as const;

// The Figma frame uses sample articles and repeats the thumbnail sequence after the first row.
export const newsThumbnails = [
  "studio",
  "newspaper",
  "city",
  "podcast",
  ...archiveRow,
  ...archiveRow,
  ...archiveRow,
  ...archiveRow,
] as const;
