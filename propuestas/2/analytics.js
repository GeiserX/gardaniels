const ids = {
  "gardaniels2.geiser.cloud": "243e50e2-dd7b-42d0-969e-3909903c64e6",
  "geiserx.github.io": "57b46f63-b44d-4953-ab62-b0fbdaf87066",
};
const host = window.location.hostname;
const id = Object.hasOwn(ids, host) ? ids[host] : undefined;
if (id) {
  const script = document.createElement("script");
  script.src = "https://umami.geiser.cloud/script.js";
  script.dataset.websiteId = id;
  script.dataset.excludeSearch = "true";
  script.dataset.excludeHash = "true";
  document.head.append(script);
}
