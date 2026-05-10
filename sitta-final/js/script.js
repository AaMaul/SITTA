// ============================================================
// script.js — Fungsi bersama semua halaman SITTA UT
// ============================================================

/* ---------- MODAL ---------- */
function bukaModal(id) {
  var el = document.getElementById(id);
  if (el) el.classList.add("aktif");
}
function tutupModal(id) {
  var el = document.getElementById(id);
  if (el) el.classList.remove("aktif");
}
// Klik di luar modal → tutup
document.addEventListener("click", function(e) {
  if (e.target.classList.contains("modal-overlay")) e.target.classList.remove("aktif");
});
// Tekan Escape → tutup semua modal
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal-overlay.aktif").forEach(function(m) { m.classList.remove("aktif"); });
  }
});

/* ---------- DROPDOWN NAVBAR ---------- */
function toggleDropdown(btn) {
  var li = btn.parentElement;
  document.querySelectorAll(".dropdown").forEach(function(d) { if (d !== li) d.classList.remove("buka"); });
  li.classList.toggle("buka");
}
document.addEventListener("click", function(e) {
  if (!e.target.closest(".dropdown")) {
    document.querySelectorAll(".dropdown.buka").forEach(function(d) { d.classList.remove("buka"); });
  }
});

/* ---------- GREETING ---------- */
function getGreeting() {
  var h = new Date().getHours();
  if (h >= 5  && h < 12) return { teks: "Selamat Pagi",  ikon: "🌤️" };
  if (h >= 12 && h < 15) return { teks: "Selamat Siang", ikon: "☀️" };
  if (h >= 15 && h < 19) return { teks: "Selamat Sore",  ikon: "🌇" };
  return                         { teks: "Selamat Malam", ikon: "🌙" };
}

/* ---------- LOGOUT ---------- */
function logout() {
  sessionStorage.removeItem("userLogin");
  window.location.href = "index.html";
}

/* ---------- ALERT SEMENTARA ---------- */
function tampilAlert(parentId, pesan, tipe) {
  var wrap = document.getElementById(parentId);
  if (!wrap) return;
  var lama = wrap.querySelector(".alert");
  if (lama) lama.remove();
  var div = document.createElement("div");
  div.className = "alert alert-" + tipe;
  var ico = { error: "❌", sukses: "✅", info: "ℹ️" }[tipe] || "•";
  div.textContent = ico + " " + pesan;
  wrap.prepend(div);
  setTimeout(function() { if (div.parentElement) div.remove(); }, 4500);
}
