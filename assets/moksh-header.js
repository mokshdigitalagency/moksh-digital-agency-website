/* Header Profile/Inbox state: logged-in dot + unread badge.
   Values are cached by the account/inbox pages in localStorage, so this
   stays tiny and needs no network call on normal pages. */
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
