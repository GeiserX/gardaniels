const ids = {
  "gardaniels3.geiser.cloud": "8c333749-6db5-419a-a2c6-f25e8cc5d0e0",
  "geiserx.github.io": "a8721a86-d29b-42ca-b38e-fb0d7c158dc6",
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
