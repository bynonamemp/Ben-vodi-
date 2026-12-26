const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./20200508_142901.jpg"
].map(path => new URL(path, self.registration.scope).href);
