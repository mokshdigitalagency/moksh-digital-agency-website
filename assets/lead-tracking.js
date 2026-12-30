/* Moksh Digital Agency — GA4 lead tracking (whatsapp/call/lead/CTA) */
(function () {
  function send(name, params) {
    try {
      if (typeof window.gtag === "function") {
        window.gtag("event", name, params || {});
      }
    } catch (e) { /* tracking must never break the page */ }
  }
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var label = (a.textContent || "").trim().slice(0, 80);
    if (/wa\.me\/|api\.whatsapp\.com|whatsapp:\/\//i.test(href)) {
      send("whatsapp_click", { link_url: href, link_text: label, page_path: location.pathname });
    } else if (/^tel:/i.test(href)) {
      send("call_click", { link_url: href, link_text: label, page_path: location.pathname });
    } else if (/free-audit|#contact|contact/i.test(href) || /free (instagram )?audit|get (a )?free|book.*call|contact us/i.test(label)) {
      send("cta_click", { link_url: href, link_text: label, page_path: location.pathname });
    }
  }, true);
  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form || form.tagName !== "FORM") return;
    /* Only lead forms count as generate_lead; free-tool forms are not leads. */
    if (form.hasAttribute("data-audit2") || /audit|contact|lead/i.test(form.id + " " + form.className)) {
      send("generate_lead", { form_id: form.id || "audit-form", page_path: location.pathname });
    }
  }, true);
})();
