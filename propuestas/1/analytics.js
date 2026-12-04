const ids = {
  "gardaniels1.geiser.cloud": "b63826e5-a16b-4a1d-92bf-2015ab973837",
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
