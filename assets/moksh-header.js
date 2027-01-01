(function () {
try {
if (localStorage.getItem("moksh_session_uid")) {
document.body.classList.add("moksh-logged-in");
}
var unread = parseInt(localStorage.getItem("moksh_unread") || "0", 10);
if (unread > 0) {
document.querySelectorAll('[data-head="inbox"] .head-badge').forEach(function (b) {
b.textContent = unread > 99 ? "99+" : String(unread);
b.style.display = "block";
});
}
} catch (e) { /* private mode etc. — icons still work as links */ }
})();
(function () {
var menu = document.getElementById("mobileMenu");
if (!menu) return;
menu.querySelectorAll(".mm-group-btn").forEach(function (btn) {
btn.addEventListener("click", function () {
var group = btn.parentElement;
var willOpen = !group.classList.contains("open");
menu.querySelectorAll(".mm-group.open").forEach(function (g) {
g.classList.remove("open");
var b = g.querySelector(".mm-group-btn");
if (b) b.setAttribute("aria-expanded", "false");
});
if (willOpen) {
group.classList.add("open");
btn.setAttribute("aria-expanded", "true");
}
});
});
})();
