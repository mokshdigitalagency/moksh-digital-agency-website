/* Moksh share bar — Social Updates article page aur Blog (/tips/) page par.
   Order (Sagar, 2027-01-01): article/blog khatm hote hi compact share row,
   uske neeche Previous/Next buttons parallel, uske BAAD FAQ aata hai.
   Share + Previous/Next FAQ se upar hone chahiye, FAQ ke baad nahi.
   Listing page/cards par share row nahi hai (Sagar, 2027-01-01).
   Instagram par web se seedha share nahi hota, isliye Copy Link diya hai. */
(function () {
  var ICONS = {
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.9-1.2-4.7-4.1-4.9-4.3-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.3 1.5 2.6 1.6.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2.1 1c.3.2.5.3.6.4 0 .1 0 .7-.2 1.1z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13.5 21v-7h2.4l.4-3h-2.8V9.1c0-.9.3-1.5 1.6-1.5H16V4.9c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4V11H7.5v3h2.3v7h3.7z"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.8 3h3l-6.7 7.7L22 21h-6.2l-4.8-6.3L5.4 21h-3l7.2-8.2L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.1h1.7L7.4 4.8H5.6l11.1 14.3z"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.4 19 19.1c-.2 1-.8 1.2-1.7.8l-4.6-3.4-2.2 2.1c-.3.3-.5.5-1 .5l.4-5.1L19 5.6c.4-.4-.1-.6-.6-.2L7 12.6 2.1 11.1c-1.1-.3-1.1-1.1.2-1.6l19.1-7.4c.9-.3 1.7.2 1.5 1.5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21H9z"/></svg>',
    link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7.1 0l2.8-2.8a5 5 0 0 0-7.1-7.1L11.4 5.5"/><path d="M14 10a5 5 0 0 0-7.1 0L4.1 12.8a5 5 0 0 0 7.1 7.1l1.4-1.4"/></svg>'
  };

  function shareLinks(title, url) {
    var t = encodeURIComponent(title), u = encodeURIComponent(url);
    return [
      ['whatsapp', 'WhatsApp', 'https://wa.me/?text=' + t + '%0A' + u],
      ['facebook', 'Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + u],
      ['x', 'X', 'https://twitter.com/intent/tweet?text=' + t + '&url=' + u],
      ['telegram', 'Telegram', 'https://t.me/share/url?url=' + u + '&text=' + t],
      ['linkedin', 'LinkedIn', 'https://www.linkedin.com/sharing/share-offsite/?url=' + u]
    ];
  }

  function buildBar(title, url, small) {
    var bar = document.createElement('div');
    bar.className = 'moksh-share' + (small ? ' moksh-share-sm' : '');
    var label = document.createElement('span');
    label.className = 'moksh-share-label';
    label.textContent = 'Share';
    bar.appendChild(label);
    shareLinks(title, url).forEach(function (item) {
      var a = document.createElement('a');
      a.className = 'moksh-share-btn ms-' + item[0];
      a.href = item[2];
      a.target = '_blank';
      a.rel = 'noopener';
      a.title = 'Share on ' + item[1];
      a.setAttribute('aria-label', 'Share on ' + item[1]);
      a.innerHTML = ICONS[item[0]];
      bar.appendChild(a);
    });
    var copy = document.createElement('button');
    copy.type = 'button';
    copy.className = 'moksh-share-btn ms-copy';
    copy.title = 'Copy link (Instagram par paste karne ke liye)';
    copy.setAttribute('aria-label', 'Copy link');
    copy.innerHTML = ICONS.link;
    copy.addEventListener('click', function () {
      function done() {
        copy.classList.add('ms-copied');
        label.textContent = 'Link copied';
        setTimeout(function () {
          copy.classList.remove('ms-copied');
          label.textContent = 'Share';
        }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(done, function () { window.prompt('Copy this link:', url); });
      } else {
        window.prompt('Copy this link:', url);
      }
    });
    bar.appendChild(copy);
    return bar;
  }

  function init() {
    var path = window.location.pathname;
    var isNews = path.indexOf('/social-updates/') === 0 && path !== '/social-updates/' && path !== '/social-updates';
    var isBlog = path.indexOf('/tips/') === 0 && path !== '/tips/' && path !== '/tips';
    if (!isNews && !isBlog) return;
    {
      /* Article/blog ke neeche: share, phir Previous/Next, phir FAQ */
      if (document.querySelector('.moksh-share')) return;
      var og = document.querySelector('meta[property="og:title"]');
      var title = og ? og.getAttribute('content').replace(/\s*\|\s*Moksh.*$/, '') : document.title;
      var can = document.querySelector('link[rel="canonical"]');
      var url = can ? can.href : window.location.href;
      var bar = buildBar(title, url, false);
      var nav = document.querySelector('.su-prevnext, .blog-prevnext');
      if (!nav) {
        /* Future blog template mein class bhool jaye to Previous/Next wala nav dhoondho */
        var navs = document.querySelectorAll('nav');
        for (var i = 0; i < navs.length; i++) {
          if (/Previous:|Next:/.test(navs[i].textContent)) { nav = navs[i]; break; }
        }
        if (nav) nav.classList.add('su-prevnext', 'blog-prevnext');
      }
      if (nav && nav.parentNode) {
        /* Order pakka karo: share + Previous/Next FAQ se upar, FAQ uske baad.
           Agar template FAQ ko nav se pehle rakh de, to FAQ ko nav ke baad
           aur author box ko FAQ ke baad le jao. */
        var faq = document.querySelector('section.art-sec[aria-label="Frequently asked questions"]');
        if (faq && (faq.compareDocumentPosition(nav) & Node.DOCUMENT_POSITION_FOLLOWING)) {
          nav.parentNode.insertBefore(faq, nav.nextSibling);
          var authorBox = document.querySelector('.author-box');
          if (authorBox && (authorBox.compareDocumentPosition(faq) & Node.DOCUMENT_POSITION_FOLLOWING)) {
            faq.parentNode.insertBefore(authorBox, faq.nextSibling);
          }
        }
        nav.parentNode.insertBefore(bar, nav);
      } else if (document.querySelector('.author-box')) {
        var author = document.querySelector('.author-box');
        author.parentNode.insertBefore(bar, author);
      } else {
        var article = document.querySelector('article');
        if (article && article.parentNode) article.parentNode.insertBefore(bar, article.nextSibling);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
