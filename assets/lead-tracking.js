/* Moksh Digital Agency — GA4 lead tracking (whatsapp/call/lead/CTA)
   v2 (2027-01-01): lead forms open WhatsApp from a <button onclick>, not a
   form submit or an <a href>, so v1 missed generate_lead / whatsapp_click
   for those. This version also reads button text + onclick, and sends with
   beacon transport so the event survives leaving the page for WhatsApp. */
(function () {
  function send(name, params) {
    try {
      var p = params || {};
      p.transport_type = "beacon";
      if (typeof window.gtag === "function") {
        window.gtag("event", name, p);
      } else if (window.dataLayer && window.dataLayer.push) {
        window.dataLayer.push(["event", name, p]);
      }
    } catch (e) { /* tracking must never break the page */ }
  }

  document.addEventListener("click", function (e) {
    var el = e.target && e.target.closest
      ? e.target.closest("a, button, [onclick]")
      : null;
    if (!el) return;
    var href = el.getAttribute("href") || "";
    var onclick = el.getAttribute("onclick") || "";
    var label = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80);
    var page = location.pathname;

    var isWhatsApp =
      /wa\.me\/|api\.whatsapp\.com|whatsapp:\/\//i.test(href) ||
      /wa\.me\/|api\.whatsapp\.com/i.test(onclick) ||
      (/whatsapp/i.test(label) && !/whatsapp-marketing/i.test(href));
    /* A lead-form button: opens WhatsApp carrying the visitor's details. */
    var isLeadButton =
      /sendLead|data-audit2/i.test(onclick) ||
      (/wa\.me\//i.test(onclick) && /getElementById|encodeURIComponent/i.test(onclick)) ||
      /send on whatsapp/i.test(label);

    if (isWhatsApp) {
      send("whatsapp_click", { link_url: href || "whatsapp-button", link_text: label, page_path: page });
      if (isLeadButton) {
        send("generate_lead", { form_id: el.id || "whatsapp-lead-form", link_text: label, page_path: page });
      }
    } else if (/^tel:/i.test(href)) {
      send("call_click", { link_url: href, link_text: label, page_path: page });
    } else if (
      /\/free-audit\/?($|[?#])|#contact|\/contact\/?($|[?#])/i.test(href) ||
      /free (instagram )?audit|get (a )?free|book.*call|contact us/i.test(label)
    ) {
      send("cta_click", { link_url: href, link_text: label, page_path: page });
    }
  }, true);

  document.addEventListener("submit", function (e) {
    var form = e.target;
    if (!form || form.tagName !== "FORM") return;
    /* Only lead forms count as generate_lead; free-tool forms are not leads. */
    if (
      form.hasAttribute("data-audit2") ||
      /audit|contact|lead|formBusiness|formInfluencer/i.test(form.id + " " + form.className)
    ) {
      send("generate_lead", { form_id: form.id || "audit-form", page_path: location.pathname });
    }
  }, true);
})();
