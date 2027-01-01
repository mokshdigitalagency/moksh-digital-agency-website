/* Moksh naya menu system (Sagar final, 1 Jan 2027).
   Phone/tablet: neeche bottom bar + Menu sheet (group mein, kuch miss nahi).
   Desktop par ye kuch nahi dikhata — upar wala menu waisa hi rehta hai. */
(function () {
  "use strict";
  var WA = "https://wa.me/917027690991?text=Hi%20Moksh%20Digital%20Agency%2C%20I%20want%20to%20grow%20my%20business.%20Please%20share%20details.";
  var GROUPS = [
    { name: "Services", sections: [
      { head: "Main Services", links: [
        ["All Services", "/#services"],
        ["Social Media Marketing", "/services/social-media-marketing/"],
        ["Meta Ads", "/services/meta-ads/"],
        ["Premium Posters & Creatives", "/#services"],
        ["Instagram Reels & Content Creation", "/services/instagram-reels-content-creation/"],
        ["Clinic & Hospital Marketing", "/services/clinic-hospital-marketing/"],
        ["Google Business Profile & Local SEO", "/services/google-business-profile-local-seo/"],
        ["WhatsApp Marketing", "/services/whatsapp-marketing/"],
        ["Influencer & UGC Marketing", "/services/influencer-ugc-marketing/"],
        ["Free Instagram Audit", "/free-audit/"]
      ]},
      { head: "Landing Pages", links: [
        ["Social Media Marketing", "/social-media-marketing-landing/"],
        ["Meta Ads", "/meta-ads-landing/"],
        ["Clinic & Hospital Marketing", "/clinic-hospital-marketing-landing/"],
        ["Clinic Marketing", "/clinic-marketing-landing/"],
        ["Hospital Marketing", "/hospital-marketing-landing/"],
        ["Dental Clinic Marketing", "/dental-clinic-marketing-landing/"],
        ["Instagram Reels", "/instagram-reels-landing/"],
        ["WhatsApp Marketing", "/whatsapp-marketing-landing/"],
        ["Google Business Profile", "/google-business-profile-landing/"],
        ["Influencer & UGC", "/influencer-ugc-landing/"],
        ["Restaurant Marketing", "/restaurant-marketing-landing/"],
        ["Salon Marketing", "/salon-marketing-landing/"],
        ["Real Estate Marketing", "/real-estate-marketing-landing/"],
        ["Coaching Marketing", "/coaching-marketing-landing/"]
      ]},
      { head: "Industries", links: [
        ["Clinic & Hospital Marketing", "/industries/clinic-hospital-marketing-industry/"],
        ["Restaurant Marketing", "/industries/restaurant-marketing/"],
        ["Salon & Beauty Marketing", "/industries/salon-beauty-marketing/"],
        ["Real Estate Marketing", "/industries/real-estate-marketing/"],
        ["Coaching & Education Marketing", "/industries/coaching-education-marketing/"]
      ]}
    ]},
    { name: "Work", sections: [
      { head: "", links: [
        ["Our Work", "/#work"],
        ["Results", "/#results"],
        ["Pricing", "/#pricing"]
      ]},
      { head: "Case Studies", links: [
        ["Mangla Cosmo Gynae", "/case-studies/mangla-cosmo-gynae/"],
        ["Vardaan Hospital", "/case-studies/vardaan-hospital/"],
        ["Dr. Nidhi Path Lab", "/case-studies/dr-nidhi-path-lab/"]
      ]}
    ]},
    { name: "Learn", sections: [
      { head: "", links: [
        ["Marketing Tips", "/#tips"],
        ["Social Updates", "/social-updates/"],
        ["Free Tools", "/tools/"]
      ]},
      { head: "Free Tools", links: [
        ["Instagram Bio Generator", "/tools/instagram-bio-generator/"],
        ["Caption Generator", "/tools/caption-generator/"],
        ["Reel Hook Generator", "/tools/reel-hook-generator/"],
        ["Hashtag Generator", "/tools/hashtag-generator/"],
        ["WhatsApp Link Generator", "/tools/whatsapp-link-generator/"],
        ["QR Code Generator", "/tools/qr-code-generator/"],
        ["Google Review Link Generator", "/tools/google-review-link-generator/"],
        ["Ad Budget Calculator", "/tools/ad-budget-calculator/"],
        ["Poster Maker", "/tools/poster-maker/"]
      ]}
    ]},
    { name: "Shop", sections: [
      { head: "", links: [
        ["Store", "/store/"],
        ["Influencer Deals", "/influencer-deals/"]
      ]}
    ]}
  ];
  function icon(path) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + "</svg>";
  }
  var ICONS = {
    home: icon('<path d="m3 10.5 9-7.5 9 7.5"/><path d="M5 9.5V21h14V9.5M9.5 21v-6h5v6"/>'),
    services: icon('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a3 3 0 0 1 6 0v2M3 13h18"/>'),
    store: icon('<path d="M5 8h14l-1.2 12a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z"/><path d="M8.5 10V6.5a3.5 3.5 0 0 1 7 0V10"/>'),
    chat: icon('<path d="M21 11.5a8.5 8.5 0 0 1-12.4 7.5L3 21l2-5.6A8.5 8.5 0 1 1 21 11.5z"/>'),
    menu: icon('<path d="M4 6h16M4 12h16M4 18h16"/>')
  };
  var path = location.pathname;
  function isOn(key) {
    if (key === "home") return path === "/" && (!location.hash || location.hash === "#home");
    if (key === "services") return path.indexOf("/services/") === 0 || location.hash === "#services";
    if (key === "store") return path.indexOf("/store/") === 0;
    return false;
  }
  var bar = document.createElement("nav");
  bar.className = "mnav-bar";
  bar.setAttribute("aria-label", "Quick navigation");
  bar.innerHTML =
    '<a href="/" data-mnav="home"' + (isOn("home") ? ' class="on"' : "") + ">" + ICONS.home + "Home</a>" +
    '<a href="/#services" data-mnav="services"' + (isOn("services") ? ' class="on"' : "") + ">" + ICONS.services + "Services</a>" +
    '<a href="/store/" data-mnav="store"' + (isOn("store") ? ' class="on"' : "") + ">" + ICONS.store + "Store</a>" +
    '<a href="' + WA + '" target="_blank" rel="noopener" data-mnav="chat">' + ICONS.chat + "Chat</a>" +
    '<button type="button" data-mnav="menu" aria-haspopup="dialog" aria-expanded="false">' + ICONS.menu + "Menu</button>";

  var backdrop = document.createElement("div");
  backdrop.className = "mnav-backdrop";

  var sheet = document.createElement("div");
  sheet.className = "mnav-sheet";
  sheet.setAttribute("role", "dialog");
  sheet.setAttribute("aria-modal", "true");
  sheet.setAttribute("aria-label", "Menu");
  var html = '<div class="mnav-grab" aria-hidden="true"></div>' +
    '<div class="mnav-head"><b>MOKSH<i>.</i> Menu</b>' +
    '<button type="button" class="mnav-close" aria-label="Close menu">✕</button></div>' +
    '<div class="mnav-scroll">';
  GROUPS.forEach(function (g) {
    html += '<div class="mnav-group"><button type="button" class="mnav-gbtn" aria-expanded="false">' +
      g.name + '<span class="chev" aria-hidden="true">⌄</span></button><div class="mnav-links">';
    g.sections.forEach(function (s) {
      if (s.head) html += "<h4>" + s.head + "</h4>";
      s.links.forEach(function (l) {
        html += '<a href="' + l[1] + '">' + l[0] + '<span class="arr" aria-hidden="true">→</span></a>';
      });
    });
    html += "</div></div>";
  });
  html += '<div class="mnav-direct">' +
    '<a class="about" href="/#about">About Us</a>' +
    '<a class="contact" href="/#contact">Contact Us</a></div>' +
    '<div class="mnav-social">' +
    '<a href="' + WA + '" target="_blank" rel="noopener">WhatsApp</a>' +
    '<a href="https://www.instagram.com/mokshdigitalagency/" target="_blank" rel="noopener">Instagram</a>' +
    '<a href="https://www.facebook.com/61576725343064" target="_blank" rel="noopener">Facebook</a></div>' +
    '<div class="mnav-social">' +
    '<a href="/account/">Profile</a>' +
    '<a href="/inbox/">Inbox</a>' +
    '<a href="tel:+917027690991">Call Us</a>' +
    '<a href="mailto:mokshdigitalagency@gmail.com">Email</a></div>' +
    "</div>";
  sheet.innerHTML = html;

  document.body.appendChild(backdrop);
  document.body.appendChild(sheet);
  document.body.appendChild(bar);

  var menuBtn = bar.querySelector('[data-mnav="menu"]');
  function openSheet() {
    sheet.classList.add("open");
    backdrop.classList.add("open");
    document.body.classList.add("mnav-open");
    menuBtn.setAttribute("aria-expanded", "true");
    menuBtn.classList.add("on");
  }
  function closeSheet() {
    sheet.classList.remove("open");
    backdrop.classList.remove("open");
    document.body.classList.remove("mnav-open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.classList.remove("on");
  }
  menuBtn.addEventListener("click", function () {
    sheet.classList.contains("open") ? closeSheet() : openSheet();
  });
  backdrop.addEventListener("click", closeSheet);
  sheet.querySelector(".mnav-close").addEventListener("click", closeSheet);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeSheet();
  });
  sheet.querySelectorAll(".mnav-gbtn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var group = btn.parentElement;
      var willOpen = !group.classList.contains("open");
      sheet.querySelectorAll(".mnav-group.open").forEach(function (g) {
        g.classList.remove("open");
        g.querySelector(".mnav-gbtn").setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        group.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });
  sheet.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", closeSheet);
  });
})();
