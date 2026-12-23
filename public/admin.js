const list = document.querySelector("#feedback-list");
const filter = document.querySelector("#filter");
const empty = document.querySelector("#empty");
const message = document.querySelector("#message");
let feedback = [];

function showMessage(text, success = true) {
  message.textContent = text;
  message.className = "message " + (success ? "success" : "error");
  message.hidden = false;
}

function cell(row, value) {
  const td = document.createElement("td");
  td.textContent = value;
  row.appendChild(td);
  return td;
}

function render() {
  document.querySelector("#total").textContent = feedback.length;
  document.querySelector("#open-count").textContent = feedback.filter(item => item.status === "open").length;
  document.querySelector("#resolved-count").textContent = feedback.filter(item => item.status === "resolved").length;
  const filtered = feedback.filter(item => filter.value === "all" || item.status === filter.value);
  list.replaceChildren();
  empty.hidden = filtered.length !== 0;

  for (const item of filtered) {
    const row = document.createElement("tr");
    cell(row, item.name);
    cell(row, item.eventName);
    cell(row, item.rating + "/5");
    cell(row, item.comment || "—");
    const badge = document.createElement("span");
    badge.textContent = item.status;
    badge.className = "status " + item.status;
    row.insertCell().appendChild(badge);

    const actions = row.insertCell();
    actions.className = "actions";
    const update = document.createElement("button");
    update.textContent = item.status === "open" ? "Resolve" : "Reopen";
    update.addEventListener("click", () => mutate(item.id, "PUT", { status: item.status === "open" ? "resolved" : "open" }));
    const remove = document.createElement("button");
    remove.textContent = "Hapus";
    remove.className = "danger";
    remove.addEventListener("click", () => {
      if (confirm("Hapus feedback ini?")) mutate(item.id, "DELETE");
    });
    actions.append(update, remove);
    list.appendChild(row);
  }
}

async function load() {
  const response = await fetch("/api/feedback");
  if (!response.ok) throw new Error("Gagal memuat feedback.");
  feedback = await response.json();
  render();
}

async function mutate(id, method, body) {
  try {
    const options = { method };
    if (body) {
      options.headers = { "Content-Type": "application/json" };
      options.body = JSON.stringify(body);
    }
    const response = await fetch("/api/feedback/" + encodeURIComponent(id), options);
    if (!response.ok) throw new Error((await response.json()).message);
    await load();
    showMessage(method === "DELETE" ? "Feedback berhasil dihapus." : "Status berhasil diperbarui.");
  } catch (error) {
    showMessage(error.message, false);
  }
}

filter.addEventListener("change", render);
load().catch(error => showMessage(error.message, false));
