self.addEventListener("install", (event) => {
  console.log("Service Worker Installed");
});

self.addEventListener("activate", (event) => {
  console.log("Service Worker Activated");
});

self.addEventListener("push", (event) => {
  const data = event.data?.text() || "New Notification";

  event.waitUntil(
    self.registration.showNotification("Healthcare Alert 🚑", {
      body: data,
      icon: "/vite.svg",
    }),
  );
});
