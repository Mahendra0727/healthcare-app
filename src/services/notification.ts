export async function showNotification() {
  if (!("Notification" in window)) {
    alert("Browser does not support notifications");
    return;
  }

  let permission = Notification.permission;

  if (permission !== "granted") {
    permission = await Notification.requestPermission();
  }

  if (permission === "granted") {
    new Notification("Healthcare App", {
      body: "New patient added successfully!",
    });
  }
}