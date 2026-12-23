const form = document.querySelector("#feedback-form");
const message = document.querySelector("#message");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const data = new FormData(form);
  const button = form.querySelector("button");
  button.disabled = true;
  try {
    const response = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: data.get("name"),
        eventName: data.get("eventName"),
        rating: Number(data.get("rating")),
        comment: data.get("comment")
      })
    });
    if (!response.ok) throw new Error((await response.json()).message);
    form.reset();
    message.textContent = "Terima kasih! Feedback berhasil dikirim.";
    message.className = "message success";
  } catch (error) {
    message.textContent = error.message || "Gagal mengirim feedback.";
    message.className = "message error";
  } finally {
    message.hidden = false;
    button.disabled = false;
  }
});
