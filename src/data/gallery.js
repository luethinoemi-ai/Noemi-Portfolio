// Bilder einfach in src/assets/drawings oder src/assets/motorcycle legen.
// Der Dateiname wird zum Titel: "rote-katze.jpg" -> "Rote katze"
const toItems = (files) =>
  Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, src]) => {
      const name = path.split("/").pop().replace(/\.\w+$/, "").replace(/[-_]+/g, " ");
      return { src, title: name.charAt(0).toUpperCase() + name.slice(1) };
    });

export const drawings = toItems(
  import.meta.glob("../assets/drawings/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
);

export const bikePhotos = toItems(
  import.meta.glob("../assets/motorcycle/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}", {
    eager: true,
    query: "?url",
    import: "default",
  }),
);
