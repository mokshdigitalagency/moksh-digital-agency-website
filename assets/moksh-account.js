/* Moksh Account + Inbox.
   Two modes:
   1) Firebase mode — when window.MOKSH_FIREBASE_CONFIG is set in
      assets/moksh-config.js (separate Moksh Firebase project). Real
      accounts, real chat between devices, protected by firestore.rules.
   2) Preview mode — no config yet. Everything runs in this browser's
      localStorage so the full flow can be tested on one device.
      Preview accounts/messages do NOT reach other people's phones.
   Privacy: mobile, email, address, Instagram link and business name are
   private profile fields. Other users only ever see first name + last
   initial, role, city/state and deal details (category, followers, rate
   or budget).
   Email verification (Firebase mode): registering sends a verification
   link to the email address. Until the email is verified the inbox and
   discovery stay closed and no profile/chat can be created (also gated
   in firestore.rules). The profile typed at registration is kept in this
   browser and saved automatically once the email is verified; on another
   device the user simply completes the profile form after verifying. */
(function () {
  "use strict";
  var CFG = window.MOKSH_FIREBASE_CONFIG || null;
  var MODE = CFG ? "firebase" : "preview";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function initials(name) {
    return String(name || "?").trim().split(/\s+/).slice(0, 2).map(function (w) { return w[0]; }).join("").toUpperCase();
  }
  function fmtTime(ts) {
    if (!ts) return "";
    var d = new Date(ts), now = new Date();
    var sameDay = d.toDateString() === now.toDateString();
    return sameDay
      ? d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" })
      : d.toLocaleDateString("en-IN", { day: "numeric", month: "short" }) + ", " +
        d.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
  }
  function publicOf(p) {
    var pub = {
      displayName: p.firstName + (p.lastName ? " " + p.lastName[0].toUpperCase() + "." : ""),
      role: p.role, city: p.city, state: p.state
    };
    if (p.role === "influencer") {
      pub.category = p.category; pub.followers = p.followers; pub.rate = p.rate;
    } else {
      pub.businessType = p.businessType; pub.budget = p.budget;
      pub.videoLength = p.videoLength; pub.followersNeeded = p.followersNeeded;
    }
    return pub;
  }
  function validateProfile(p) {
    var req = ["firstName", "lastName", "email", "mobile", "address", "state", "city"];
    if (p.role === "influencer") req = req.concat(["instagram", "followers", "category", "rate"]);
    else req = req.concat(["businessName", "businessType", "budget", "videoLength", "followersNeeded"]);
    for (var i = 0; i < req.length; i++) {
      if (!String(p[req[i]] == null ? "" : p[req[i]]).trim()) return "Please fill every required field.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(p.email)) return "Please enter a correct email address.";
    if (!/^[6-9]\d{9}$/.test(String(p.mobile).replace(/\D/g, "").slice(-10)) ||
        String(p.mobile).replace(/\D/g, "").length < 10) return "Please enter a correct 10-digit mobile number.";
    return "";
  }
  // No admin bypass: the admin account must verify its email like
  // everyone else, so admin access proves mailbox ownership, not just
  // knowing the admin email address.
  function userVerified(user) {
    return !!(user && user.emailVerified);
  }
  function stashPendingProfile(profile) {
    try { localStorage.setItem("moksh_pending_profile", JSON.stringify(profile)); } catch (e) {}
  }
  function readPendingProfile(email) {
    try {
      var p = JSON.parse(localStorage.getItem("moksh_pending_profile") || "null");
      if (p && email && (p.email || "").toLowerCase() === email.toLowerCase()) return p;
    } catch (e) {}
    return null;
  }
  function clearPendingProfile() {
    try { localStorage.removeItem("moksh_pending_profile"); } catch (e) {}
  }
  function setSession(uid, unread) {
    try {
      if (uid) localStorage.setItem("moksh_session_uid", uid);
      else localStorage.removeItem("moksh_session_uid");
      if (typeof unread === "number") localStorage.setItem("moksh_unread", String(unread));
    } catch (e) {}
    document.body.classList.toggle("moksh-logged-in", !!uid);
  }

  /* ---------------- Preview (localStorage) backend ---------------- */
  var Preview = {
    load: function () {
      try { return JSON.parse(localStorage.getItem("moksh_preview_db") || '{"users":[],"conversations":[],"messages":[]}'); }
      catch (e) { return { users: [], conversations: [], messages: [] }; }
    },
    save: function (db) { localStorage.setItem("moksh_preview_db", JSON.stringify(db)); },
    hash: function (salt, pw) {
      var s = salt + ":" + pw;
      if (window.crypto && crypto.subtle) {
        return crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)).then(function (buf) {
          return Array.prototype.map.call(new Uint8Array(buf), function (b) {
            return b.toString(16).padStart(2, "0");
          }).join("");
        });
      }
      var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
      return Promise.resolve("h" + h);
    },
    uid: function () { return "u" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  };

  /* ---------------- Firebase backend ---------------- */
  var FB = { app: null, auth: null, db: null, user: null };
  function loadScript(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script"); s.src = src; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
  }
  function initFirebase() {
    if (FB.app) return Promise.resolve();
    var base = "https://www.gstatic.com/firebasejs/10.12.2/";
    return loadScript(base + "firebase-app-compat.js")
      .then(function () { return loadScript(base + "firebase-auth-compat.js"); })
      .then(function () { return loadScript(base + "firebase-firestore-compat.js"); })
      .then(function () {
        FB.app = firebase.initializeApp(CFG);
        FB.auth = firebase.auth();
        FB.db = firebase.firestore();
      });
  }

  /* ---------------- Unified API ---------------- */
  var API = {
    mode: MODE,
    me: null, // {uid, email, emailVerified, profile, public}
    ready: function () {
      if (MODE === "preview") {
        var uid = null;
        try { uid = localStorage.getItem("moksh_session_uid"); } catch (e) {}
        if (uid) {
          var u = Preview.load().users.filter(function (x) { return x.uid === uid; })[0];
          if (u) API.me = { uid: u.uid, email: u.profile.email, emailVerified: true, profile: u.profile, public: publicOf(u.profile) };
          else setSession(null, 0);
        }
        return Promise.resolve(API.me);
      }
      return initFirebase().then(function () {
        return new Promise(function (resolve) {
          var done = false;
          FB.auth.onAuthStateChanged(function (user) {
            FB.user = user;
            if (!user) { API.me = null; setSession(null, 0); if (!done) { done = true; resolve(null); } return; }
            var verified = userVerified(user);
            FB.db.collection("users").doc(user.uid).get().then(function (doc) {
              if (doc.exists) {
                var p = doc.data();
                API.me = { uid: user.uid, email: user.email, emailVerified: verified, profile: p, public: publicOf(p) };
                setSession(user.uid);
                if (!done) { done = true; resolve(API.me); }
                return null;
              }
              API.me = { uid: user.uid, email: user.email, emailVerified: verified, profile: null, public: null }; // signed in, profile pending
              setSession(user.uid);
              // Verified after registering on this browser: save the profile
              // that was typed at registration, no re-typing needed.
              var pendingProfile = verified ? readPendingProfile(user.email) : null;
              if (pendingProfile) {
                return API.saveProfile(pendingProfile, user.uid).then(function () {
                  clearPendingProfile();
                  if (!done) { done = true; resolve(API.me); }
                }).catch(function () { if (!done) { done = true; resolve(API.me); } });
              }
              if (!done) { done = true; resolve(API.me); }
              return null;
            }).catch(function () {
              // Reading the profile can fail while unverified (rules gate);
              // still surface the signed-in state so the verify screen shows.
              API.me = { uid: user.uid, email: user.email, emailVerified: verified, profile: null, public: null };
              setSession(user.uid);
              if (!done) { done = true; resolve(API.me); }
            });
          });
        });
      });
    },
    register: function (profile, password) {
      var err = validateProfile(profile);
      if (err) return Promise.reject(new Error(err));
      if (!password || password.length < 8) return Promise.reject(new Error("Password must be at least 8 characters."));
      profile.mobile = String(profile.mobile).replace(/\D/g, "").slice(-10);
      profile.email = profile.email.trim().toLowerCase();
      if (MODE === "preview") {
        var db = Preview.load();
        if (db.users.some(function (u) { return u.profile.email === profile.email; }))
          return Promise.reject(new Error("An account with this email already exists. Please login."));
        if (db.users.some(function (u) { return u.profile.mobile === profile.mobile; }))
          return Promise.reject(new Error("An account with this mobile number already exists. Please login."));
        var salt = Math.random().toString(36).slice(2);
        return Preview.hash(salt, password).then(function (hash) {
          var uid = Preview.uid();
          db.users.push({ uid: uid, salt: salt, passwordHash: hash, profile: profile });
          Preview.save(db);
          API.me = { uid: uid, email: profile.email, emailVerified: true, profile: profile, public: publicOf(profile) };
          setSession(uid, 0);
          return API.me;
        });
      }
      return initFirebase().then(function () {
        return FB.auth.createUserWithEmailAndPassword(profile.email, password);
      }).then(function (cred) {
        FB.user = cred.user;
        // Keep the typed profile on this browser; it is saved only after
        // the email is verified (unverified users cannot create profiles).
        stashPendingProfile(profile);
        API.me = { uid: cred.user.uid, email: cred.user.email, emailVerified: userVerified(cred.user), profile: null, public: null };
        setSession(cred.user.uid, 0);
        return API.sendVerificationEmail().then(function () {
          API.me.verificationEmailSent = true;
          return API.me;
        }).catch(function (ex) {
          // Account exists but the mail could not be sent right now
          // (e.g. too many requests). Keep the real reason so the
          // screen can show it; the verify screen has Resend.
          API.me.verificationEmailSent = false;
          API.me.verificationEmailError =
            /too-many-requests/i.test((ex && (ex.code || ex.message)) || "")
              ? "too many emails sent, please wait a few minutes"
              : ((ex && ex.message) || "unknown error");
          return API.me;
        });
      });
    },
    saveProfile: function (profile, uidOverride) {
      var err = validateProfile(profile);
      if (err) return Promise.reject(new Error(err));
      profile.mobile = String(profile.mobile).replace(/\D/g, "").slice(-10);
      profile.email = profile.email.trim().toLowerCase();
      var uid = uidOverride || (API.me && API.me.uid);
      if (!uid) return Promise.reject(new Error("Please login first."));
      if (MODE === "firebase" && FB.user && !userVerified(FB.user))
        return Promise.reject(new Error("Please verify your email first. Open the verification link we sent to your email, then tap \u201CI have verified\u201D."));
      if (MODE === "preview") {
        var db = Preview.load();
        var u = db.users.filter(function (x) { return x.uid === uid; })[0];
        if (!u) return Promise.reject(new Error("Account not found."));
        u.profile = profile; Preview.save(db);
        API.me = { uid: uid, email: profile.email, emailVerified: true, profile: profile, public: publicOf(profile) };
        return Promise.resolve(API.me);
      }
      var pub = publicOf(profile); pub.updatedAt = Date.now();
      var priv = Object.assign({}, profile, { updatedAt: Date.now() });
      return FB.db.collection("users").doc(uid).set(priv)
        .then(function () { return FB.db.collection("publicProfiles").doc(uid).set(pub); })
        .then(function () {
          API.me = { uid: uid, email: (FB.user && FB.user.email) || profile.email,
            emailVerified: FB.user ? userVerified(FB.user) : true, profile: profile, public: pub };
          setSession(uid);
          return API.me;
        });
    },
    login: function (identifier, password) {
      identifier = String(identifier || "").trim();
      if (!identifier || !password) return Promise.reject(new Error("Enter your email address and password."));
      if (MODE === "preview") {
        var db = Preview.load();
        var u = db.users.filter(function (x) {
          return x.profile.email === identifier.toLowerCase();
        })[0];
        if (!u) return Promise.reject(new Error("No account found with this email address."));
        return Preview.hash(u.salt, password).then(function (hash) {
          if (hash !== u.passwordHash) throw new Error("Wrong password. Please try again.");
          API.me = { uid: u.uid, email: u.profile.email, emailVerified: true, profile: u.profile, public: publicOf(u.profile) };
          setSession(u.uid);
          return API.me;
        });
      }
      if (!/@/.test(identifier))
        return Promise.reject(new Error("Please login with your email address and password."));
      return initFirebase().then(function () {
        return FB.auth.signInWithEmailAndPassword(identifier.toLowerCase(), password);
      }).then(function (cred) {
        FB.user = cred.user;
        return API.ready();
      }).then(function (me) {
        if (!me) throw new Error("Could not load your account. Please try again.");
        // Unverified users and verified users with a pending profile are
        // handled by the account/inbox screens (verify / complete profile).
        return me;
      });
    },
    sendVerificationEmail: function () {
      if (MODE !== "firebase")
        return Promise.reject(new Error("Email verification starts after Firebase is connected."));
      return initFirebase().then(function () {
        if (!FB.user) throw new Error("Please login first.");
        if (FB.user.emailVerified) throw new Error("Your email is already verified.");
        return FB.user.sendEmailVerification({
          url: "https://mokshagency.in/account/",
          handleCodeInApp: false
        });
      });
    },
    refreshVerification: function () {
      if (MODE !== "firebase") return Promise.resolve(true);
      return initFirebase().then(function () {
        if (!FB.user) throw new Error("Please login first.");
        return FB.user.reload();
      }).then(function () {
        // Force a fresh ID token so Firestore rules see email_verified.
        return FB.user.getIdToken(true);
      }).then(function () {
        var verified = userVerified(FB.user);
        if (API.me) API.me.emailVerified = verified;
        if (!verified) return false;
        return API.ready().then(function () { return true; });
      });
    },
    forgotPassword: function (email) {
      if (MODE === "preview")
        return Promise.reject(new Error("Password reset by email starts after Firebase is connected. For preview, create a new test account."));
      if (!/@/.test(email || "")) return Promise.reject(new Error("Enter your email address first, then tap Forgot password."));
      return initFirebase().then(function () { return FB.auth.sendPasswordResetEmail(email.trim().toLowerCase()); });
    },
    logout: function () {
      API.me = null; setSession(null, 0);
      if (MODE === "firebase" && FB.auth) return FB.auth.signOut();
      return Promise.resolve();
    },
    listPeople: function () {
      if (!API.me || !API.me.profile) return Promise.reject(new Error("Please login first."));
      if (API.me.emailVerified === false)
        return Promise.reject(new Error("Please verify your email first to find people."));
      var want = API.me.profile.role === "influencer" ? "business" : "influencer";
      if (MODE === "preview") {
        var db = Preview.load();
        return Promise.resolve(db.users
          .filter(function (u) { return u.uid !== API.me.uid && u.profile.role === want; })
          .map(function (u) { return Object.assign({ uid: u.uid }, publicOf(u.profile)); }));
      }
      return FB.db.collection("publicProfiles").where("role", "==", want).limit(60).get()
        .then(function (snap) {
          var out = [];
          snap.forEach(function (d) { if (d.id !== API.me.uid) out.push(Object.assign({ uid: d.id }, d.data())); });
          return out;
        });
    },
    convId: function (otherUid) { return [API.me.uid, otherUid].sort().join("__"); },
    ensureConversation: function (other) {
      if (API.me && API.me.emailVerified === false)
        return Promise.reject(new Error("Please verify your email first to start a chat."));
      var id = API.convId(other.uid);
      if (MODE === "preview") {
        var db = Preview.load();
        var c = db.conversations.filter(function (x) { return x.id === id; })[0];
        if (!c) {
          c = {
            id: id, participants: [API.me.uid, other.uid],
            names: {}, roles: {}, lastMessage: "", lastAt: Date.now(),
            unread: {}, blockedBy: []
          };
          c.names[API.me.uid] = API.me.public.displayName;
          c.names[other.uid] = other.displayName;
          c.roles[API.me.uid] = API.me.profile.role;
          c.roles[other.uid] = other.role;
          c.unread[API.me.uid] = 0; c.unread[other.uid] = 0;
          db.conversations.push(c); Preview.save(db);
        }
        return Promise.resolve(c);
      }
      var ref = FB.db.collection("conversations").doc(id);
      return ref.get().then(function (doc) {
        if (doc.exists) return Object.assign({ id: id }, doc.data());
        var c = {
          participants: [API.me.uid, other.uid], names: {}, roles: {},
          lastMessage: "", lastAt: Date.now(), unread: {}, blockedBy: []
        };
        c.names[API.me.uid] = API.me.public.displayName;
        c.names[other.uid] = other.displayName;
        c.roles[API.me.uid] = API.me.profile.role;
        c.roles[other.uid] = other.role;
        c.unread[API.me.uid] = 0; c.unread[other.uid] = 0;
        return ref.set(c).then(function () { return Object.assign({ id: id }, c); });
      });
    },
    listenConversations: function (cb) {
      if (MODE === "preview") {
        var emit = function () {
          var db = Preview.load();
          var mine = db.conversations
            .filter(function (c) { return c.participants.indexOf(API.me.uid) >= 0; })
            .sort(function (a, b) { return (b.lastAt || 0) - (a.lastAt || 0); });
          var unread = mine.reduce(function (s, c) { return s + ((c.unread || {})[API.me.uid] || 0); }, 0);
          setSession(API.me.uid, unread);
          cb(mine);
        };
        emit();
        var onStorage = function (e) { if (e.key === "moksh_preview_db") emit(); };
        window.addEventListener("storage", onStorage);
        var timer = setInterval(emit, 4000);
        return function () { window.removeEventListener("storage", onStorage); clearInterval(timer); };
      }
      return FB.db.collection("conversations")
        .where("participants", "array-contains", API.me.uid)
        .onSnapshot(function (snap) {
          var mine = [];
          snap.forEach(function (d) { mine.push(Object.assign({ id: d.id }, d.data())); });
          mine.sort(function (a, b) { return (b.lastAt || 0) - (a.lastAt || 0); });
          var unread = mine.reduce(function (s, c) { return s + ((c.unread || {})[API.me.uid] || 0); }, 0);
          setSession(API.me.uid, unread);
          cb(mine);
        });
    },
    listenMessages: function (convId, cb) {
      if (MODE === "preview") {
        var emit = function () {
          var db = Preview.load();
          cb(db.messages.filter(function (m) { return m.convId === convId; })
            .sort(function (a, b) { return a.at - b.at; }));
        };
        emit();
        var onStorage = function (e) { if (e.key === "moksh_preview_db") emit(); };
        window.addEventListener("storage", onStorage);
        var timer = setInterval(emit, 3000);
        return function () { window.removeEventListener("storage", onStorage); clearInterval(timer); };
      }
      return FB.db.collection("conversations").doc(convId).collection("messages")
        .orderBy("at", "asc").limit(300)
        .onSnapshot(function (snap) {
          var out = [];
          snap.forEach(function (d) { out.push(Object.assign({ id: d.id }, d.data())); });
          cb(out);
        });
    },
    sendMessage: function (conv, text) {
      if (API.me && API.me.emailVerified === false)
        return Promise.reject(new Error("Please verify your email first to send messages."));
      text = String(text || "").trim();
      if (!text) return Promise.reject(new Error("Type a message first."));
      if (text.length > 2000) return Promise.reject(new Error("Message is too long."));
      var otherUid = conv.participants.filter(function (u) { return u !== API.me.uid; })[0];
      if ((conv.blockedBy || []).length) return Promise.reject(new Error("This chat is blocked."));
      var msg = { senderId: API.me.uid, text: text, at: Date.now() };
      if (MODE === "preview") {
        var db = Preview.load();
        var c = db.conversations.filter(function (x) { return x.id === conv.id; })[0];
        if (!c) return Promise.reject(new Error("Conversation not found."));
        if ((c.blockedBy || []).length) return Promise.reject(new Error("This chat is blocked."));
        db.messages.push(Object.assign({ id: "m" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7), convId: conv.id }, msg));
        c.lastMessage = text; c.lastAt = msg.at;
        c.unread = c.unread || {}; c.unread[otherUid] = (c.unread[otherUid] || 0) + 1;
        Preview.save(db);
        return Promise.resolve();
      }
      var ref = FB.db.collection("conversations").doc(conv.id);
      var upd = { lastMessage: text, lastAt: msg.at };
      upd["unread." + otherUid] = firebase.firestore.FieldValue.increment(1);
      return ref.collection("messages").add(msg).then(function () { return ref.update(upd); });
    },
    markRead: function (convId) {
      if (MODE === "preview") {
        var db = Preview.load();
        var c = db.conversations.filter(function (x) { return x.id === convId; })[0];
        if (c) { c.unread = c.unread || {}; c.unread[API.me.uid] = 0; Preview.save(db); }
        return Promise.resolve();
      }
      var upd = {}; upd["unread." + API.me.uid] = 0;
      return FB.db.collection("conversations").doc(convId).update(upd).catch(function () {});
    },
    setBlocked: function (conv, block) {
      if (MODE === "preview") {
        var db = Preview.load();
        var c = db.conversations.filter(function (x) { return x.id === conv.id; })[0];
        if (c) {
          c.blockedBy = c.blockedBy || [];
          if (block && c.blockedBy.indexOf(API.me.uid) < 0) c.blockedBy.push(API.me.uid);
          if (!block) c.blockedBy = c.blockedBy.filter(function (u) { return u !== API.me.uid; });
          Preview.save(db);
        }
        return Promise.resolve();
      }
      var val = block
        ? firebase.firestore.FieldValue.arrayUnion(API.me.uid)
        : firebase.firestore.FieldValue.arrayRemove(API.me.uid);
      return FB.db.collection("conversations").doc(conv.id).update({ blockedBy: val });
    }
  };
  window.MokshAccount = API;

  /* ---------------- Shared UI helpers ---------------- */
  function showPreviewBanner() {
    if (MODE !== "preview") return;
    $$(".mk-preview").forEach(function (el) {
      el.classList.add("show");
      el.innerHTML = "<b>Preview mode:</b> accounts and chat are working on this device only, " +
        "so you can test the full flow. To make it live for everyone, connect the separate " +
        "Moksh Firebase project (see setup notes). Please use a test password in preview.";
    });
  }
  function dealLine(pub) {
    if (!pub) return "";
    if (pub.role === "influencer")
      return [pub.category, pub.followers ? Number(pub.followers).toLocaleString("en-IN") + " followers" : "",
        pub.rate ? "₹" + Number(pub.rate).toLocaleString("en-IN") + " / video" : ""].filter(Boolean).join(" · ");
    return [pub.businessType, pub.budget ? "Budget ₹" + Number(pub.budget).toLocaleString("en-IN") : "",
      pub.videoLength || ""].filter(Boolean).join(" · ");
  }

  /* ---------------- Account page ---------------- */
  function initAccountPage() {
    var root = $("#mk-account");
    if (!root) return;
    showPreviewBanner();
    var role = "business";
    function err(msg) { var e = $("#mk-err"); e.textContent = msg || ""; e.classList.toggle("show", !!msg); }
    function ok(msg) { var e = $("#mk-ok"); e.textContent = msg || ""; e.classList.toggle("show", !!msg); }
    function busy(btn, on, label) {
      if (!btn) return;
      btn.disabled = on;
      if (on) { btn.dataset.label = btn.textContent; btn.textContent = label || "Please wait…"; }
      else if (btn.dataset.label) btn.textContent = btn.dataset.label;
    }
    function setRole(r) {
      role = r;
      $$("[data-role]").forEach(function (b) { b.classList.toggle("on", b.dataset.role === r); });
      $$("[data-fields]").forEach(function (el) {
        el.style.display = el.dataset.fields === r ? "" : "none";
      });
    }
    $$("[data-role]").forEach(function (b) { b.addEventListener("click", function () { setRole(b.dataset.role); }); });
    function setTab(tab) {
      $$("[data-tab]").forEach(function (b) { b.classList.toggle("on", b.dataset.tab === tab); });
      $("#mk-login").style.display = tab === "login" ? "" : "none";
      $("#mk-register").style.display = tab === "register" ? "" : "none";
      err(""); ok("");
    }
    $$("[data-tab]").forEach(function (b) { b.addEventListener("click", function () { setTab(b.dataset.tab); }); });

    function readProfile(form) {
      var v = function (name) { var el = form.elements[name]; return el ? el.value.trim() : ""; };
      var p = {
        role: role, firstName: v("firstName"), lastName: v("lastName"),
        email: v("email"), mobile: v("mobile"), address: v("address"),
        state: v("state"), city: v("city")
      };
      if (role === "business") {
        p.businessName = v("businessName"); p.businessType = v("businessType");
        p.budget = Number(v("budget")) || ""; p.videoLength = v("videoLength");
        p.followersNeeded = v("followersNeeded");
      } else {
        p.instagram = v("instagram"); p.followers = Number(v("followers")) || "";
        p.category = v("category"); p.rate = Number(v("rate")) || "";
      }
      return p;
    }
    function fillProfile(p) {
      setRole(p.role || "business");
      var form = $("#mk-profile-form");
      Object.keys(p).forEach(function (k) {
        if (form.elements[k]) form.elements[k].value = p[k];
      });
    }
    function render() {
      var unverified = !!(API.me && API.me.emailVerified === false);
      var logged = !!(API.me && API.me.profile && !unverified);
      var pending = !!(API.me && !API.me.profile && !unverified);
      $("#mk-auth").style.display = (logged || unverified) ? "none" : "";
      $("#mk-profile").style.display = logged ? "" : "none";
      var verifyCard = $("#mk-verify");
      if (verifyCard) {
        verifyCard.style.display = unverified ? "" : "none";
        if (unverified) $("#mk-verify-email").textContent = API.me.email || "";
      }
      if (pending) {
        setTab("register");
        ok("You are signed in. Please complete your profile below to use your inbox.");
        $("#mk-password-row").style.display = "none";
        $("#mk-register-btn").textContent = "Save Profile";
      }
      if (logged) {
        var p = API.me.profile, pub = API.me.public;
        $("#mk-profile-summary").innerHTML =
          '<div class="mk-avatar">' + esc(initials(pub.displayName)) + "</div>" +
          "<div><h2>" + esc(p.firstName + " " + p.lastName) + '</h2><span class="mk-chip">' +
          (p.role === "influencer" ? "Influencer" : "Business Owner") + "</span> " +
          '<span class="mk-chip">' + esc(p.city) + ", " + esc(p.state) + "</span>" +
          '<p class="mk-note" style="margin-top:7px">Others see you as <b>' + esc(pub.displayName) +
          "</b> · " + esc(dealLine(pub)) + ". Your mobile, email, address" +
          (p.role === "influencer" ? " and Instagram link" : " and business name") +
          " stay private.</p></div>";
        fillProfile(p);
      }
    }
    $("#mk-register-form").addEventListener("submit", function (e) {
      e.preventDefault(); err(""); ok("");
      var form = e.target, btn = $("#mk-register-btn");
      var profile = readProfile(form);
      busy(btn, true, "Creating account…");
      var job = (API.me && !API.me.profile)
        ? API.saveProfile(profile)
        : API.register(profile, form.elements.password.value);
      job.then(function (me) {
        if (me && me.emailVerified === false) {
          ok(me.verificationEmailSent === false
            ? "Account created, but the verification email could not be sent (" +
              (me.verificationEmailError || "unknown error") +
              "). Please tap Resend email below."
            : "Account created. We have sent a verification link to " + profile.email +
              " — please open it to verify your email, then tap \u201CI have verified\u201D.");
        } else {
          ok("Welcome to Moksh. Your account is ready — open your inbox to find " +
             (profile.role === "influencer" ? "brand deals." : "influencers."));
        }
        render();
      }).catch(function (ex) { err(ex.message); }).then(function () { busy(btn, false); });
    });
    $("#mk-login-form").addEventListener("submit", function (e) {
      e.preventDefault(); err(""); ok("");
      var form = e.target, btn = $("#mk-login-btn");
      busy(btn, true, "Logging in…");
      API.login(form.elements.identifier.value, form.elements.password.value)
        .then(function () {
          var next = new URLSearchParams(location.search).get("next");
          if (next && next.charAt(0) === "/") { location.href = next; return; }
          ok("Welcome back."); render();
        })
        .catch(function (ex) { err(ex.message); })
        .then(function () { busy(btn, false); });
    });
    var forgot = $("#mk-forgot");
    if (forgot) forgot.addEventListener("click", function () {
      err(""); ok("");
      API.forgotPassword($("#mk-login-form").elements.identifier.value)
        .then(function () { ok("Password reset link sent to your email."); })
        .catch(function (ex) { err(ex.message); });
    });
    $("#mk-profile-form").addEventListener("submit", function (e) {
      e.preventDefault(); err(""); ok("");
      var btn = $("#mk-save-btn"); busy(btn, true, "Saving…");
      API.saveProfile(readProfile(e.target))
        .then(function () { ok("Profile saved."); render(); })
        .catch(function (ex) { err(ex.message); })
        .then(function () { busy(btn, false); });
    });
    $("#mk-logout").addEventListener("click", function () {
      API.logout().then(function () { ok("Logged out."); render(); });
    });
    var resendBtn = $("#mk-resend-btn");
    if (resendBtn) resendBtn.addEventListener("click", function () {
      err(""); ok(""); busy(resendBtn, true, "Sending…");
      API.sendVerificationEmail()
        .then(function () { ok("Verification email sent again. Please check your inbox and spam folder."); })
        .catch(function (ex) {
          err(/too-many-requests/i.test(ex.code || ex.message || "")
            ? "Too many emails sent. Please wait a few minutes and try again."
            : (ex.message || "Could not send the verification email. Please try again."));
        })
        .then(function () { busy(resendBtn, false); });
    });
    var verifiedBtn = $("#mk-verified-btn");
    if (verifiedBtn) verifiedBtn.addEventListener("click", function () {
      err(""); ok(""); busy(verifiedBtn, true, "Checking…");
      API.refreshVerification().then(function (verified) {
        if (verified) {
          ok(API.me && API.me.profile
            ? "Email verified. Welcome to Moksh — your inbox is open."
            : "Email verified. Please complete your profile below to use your inbox.");
          render();
        } else {
          err("Your email is not verified yet. Please open the verification link in your email (check the spam folder too), then tap this button again.");
        }
      }).catch(function (ex) { err(ex.message); })
        .then(function () { busy(verifiedBtn, false); });
    });
    var verifyLogout = $("#mk-verify-logout");
    if (verifyLogout) verifyLogout.addEventListener("click", function () {
      API.logout().then(function () { ok("Logged out."); render(); });
    });
    setRole("business"); setTab("login");
    API.ready().then(render).catch(function (ex) { err(ex.message || "Could not load your account."); });
  }

  /* ---------------- Inbox page ---------------- */
  function initInboxPage() {
    var root = $("#mk-inbox");
    if (!root) return;
    showPreviewBanner();
    var conversations = [], activeId = null, stopMsgs = null, people = [];
    function err(msg) { var e = $("#mk-err"); e.textContent = msg || ""; e.classList.toggle("show", !!msg); }
    function otherOf(c) {
      var uid = c.participants.filter(function (u) { return u !== API.me.uid; })[0];
      return { uid: uid, displayName: (c.names || {})[uid] || "Moksh user", role: (c.roles || {})[uid] || "" };
    }
    function setTab(tab) {
      $$("[data-itab]").forEach(function (b) { b.classList.toggle("on", b.dataset.itab === tab); });
      $("#mk-tab-inbox").style.display = tab === "inbox" ? "" : "none";
      $("#mk-tab-find").style.display = tab === "find" ? "" : "none";
      if (tab === "find") loadPeople();
    }
    $$("[data-itab]").forEach(function (b) { b.addEventListener("click", function () { setTab(b.dataset.itab); }); });
    function renderList() {
      var box = $("#mk-conv-list");
      if (!conversations.length) {
        box.innerHTML = '<div class="mk-card mk-empty">No messages yet.<br>Open the <b>' +
          esc($("#mk-find-label").textContent) + "</b> tab and message someone to start a deal chat.</div>";
        return;
      }
      box.innerHTML = conversations.map(function (c) {
        var o = otherOf(c), unread = (c.unread || {})[API.me.uid] || 0;
        return '<button type="button" class="mk-conv' + (c.id === activeId ? " on" : "") +
          '" data-conv="' + esc(c.id) + '"><span class="mk-avatar">' + esc(initials(o.displayName)) +
          '</span><span class="mk-conv-main"><b>' + esc(o.displayName) + " · " +
          (o.role === "influencer" ? "Influencer" : "Business") + "</b><span>" +
          esc(c.lastMessage || "Say hello to start the deal chat") + "</span></span>" +
          (unread ? '<span class="mk-unread">' + unread + "</span>" : "") + "</button>";
      }).join("");
      $$("[data-conv]", box).forEach(function (b) {
        b.addEventListener("click", function () { openChat(b.dataset.conv); });
      });
    }
    function activeConv() {
      return conversations.filter(function (c) { return c.id === activeId; })[0] || null;
    }
    function renderChatHead() {
      var c = activeConv();
      if (!c) return;
      var o = otherOf(c);
      $("#mk-chat-name").textContent = o.displayName;
      $("#mk-chat-sub").textContent =
        (o.role === "influencer" ? "Influencer" : "Business Owner") +
        " · Mobile, email and Instagram link stay private";
      var blocked = (c.blockedBy || []).indexOf(API.me.uid) >= 0;
      var anyBlock = (c.blockedBy || []).length > 0;
      $("#mk-block-btn").textContent = blocked ? "Unblock" : "Block";
      $("#mk-send-input").disabled = anyBlock;
      $("#mk-send-btn").disabled = anyBlock;
      $("#mk-send-input").placeholder = anyBlock ? "This chat is blocked" : "Type your message…";
    }
    function openChat(id) {
      activeId = id;
      root.classList.add("chat-open");
      renderList(); renderChatHead();
      API.markRead(id);
      if (stopMsgs) stopMsgs();
      var box = $("#mk-msgs");
      box.innerHTML = '<div class="mk-empty">Loading messages…</div>';
      stopMsgs = API.listenMessages(id, function (msgs) {
        if (activeId !== id) return;
        box.innerHTML = msgs.length ? msgs.map(function (m) {
          return '<div class="mk-msg ' + (m.senderId === API.me.uid ? "me" : "them") + '">' +
            esc(m.text) + "<small>" + esc(fmtTime(m.at)) + "</small></div>";
        }).join("") : '<div class="mk-empty">No messages yet. Say hello and share your deal details.</div>';
        box.scrollTop = box.scrollHeight;
        API.markRead(id);
      });
    }
    $("#mk-back").addEventListener("click", function () {
      root.classList.remove("chat-open"); activeId = null; renderList();
    });
    $("#mk-send-form").addEventListener("submit", function (e) {
      e.preventDefault(); err("");
      var c = activeConv(), input = $("#mk-send-input");
      if (!c) return;
      var text = input.value; input.value = "";
      API.sendMessage(c, text).catch(function (ex) { err(ex.message); input.value = text; });
    });
    $("#mk-block-btn").addEventListener("click", function () {
      var c = activeConv(); if (!c) return;
      var blocked = (c.blockedBy || []).indexOf(API.me.uid) >= 0;
      API.setBlocked(c, !blocked).then(function () {
        c.blockedBy = c.blockedBy || [];
        if (!blocked) c.blockedBy.push(API.me.uid);
        else c.blockedBy = c.blockedBy.filter(function (u) { return u !== API.me.uid; });
        renderChatHead();
      }).catch(function (ex) { err(ex.message); });
    });
    function loadPeople() {
      var box = $("#mk-people");
      box.innerHTML = '<div class="mk-empty">Loading…</div>';
      API.listPeople().then(function (list) {
        people = list;
        if (!list.length) {
          box.innerHTML = '<div class="mk-card mk-empty">No ' +
            (API.me.profile.role === "influencer" ? "businesses" : "influencers") +
            " have joined yet. New profiles will appear here as people register." +
            (MODE === "preview" ? "<br><br>Preview test: logout, register a second account with the opposite role on this device, then come back here." : "") +
            "</div>";
          return;
        }
        box.innerHTML = list.map(function (p, i) {
          return '<div class="mk-person"><span class="mk-avatar">' + esc(initials(p.displayName)) +
            "</span><h3>" + esc(p.displayName) + '</h3><span class="mk-chip">' +
            (p.role === "influencer" ? "Influencer" : "Business Owner") + "</span> " +
            '<span class="mk-chip">' + esc(p.city) + ", " + esc(p.state) + "</span><p>" +
            esc(dealLine(p)) + '</p><div class="mk-actions"><button type="button" class="btn btn-gold" data-msg="' +
            i + '">Message</button></div></div>';
        }).join("");
        $$("[data-msg]", box).forEach(function (b) {
          b.addEventListener("click", function () {
            var person = people[Number(b.dataset.msg)];
            API.ensureConversation(person).then(function (c) {
              if (!conversations.some(function (x) { return x.id === c.id; })) conversations.unshift(c);
              setTab("inbox"); openChat(c.id);
            }).catch(function (ex) { err(ex.message); });
          });
        });
      }).catch(function (ex) { err(ex.message); });
    }
    API.ready().then(function (me) {
      if (me && me.emailVerified === false) {
        // Inbox and discovery stay closed until the email is verified.
        $("#mk-login-needed").style.display = "none";
        $("#mk-inbox-main").style.display = "none";
        var verifyCard = $("#mk-verify");
        if (verifyCard) {
          verifyCard.style.display = "";
          $("#mk-verify-email").textContent = me.email || "";
        }
        var resendBtn = $("#mk-resend-btn");
        if (resendBtn) resendBtn.addEventListener("click", function () {
          err("");
          resendBtn.disabled = true;
          API.sendVerificationEmail().then(function () {
            var okEl = $("#mk-ok");
            if (okEl) { okEl.textContent = "Verification email sent again. Please check your inbox and spam folder."; okEl.classList.add("show"); }
          }).catch(function (ex) {
            err(/too-many-requests/i.test(ex.code || ex.message || "")
              ? "Too many emails sent. Please wait a few minutes and try again."
              : (ex.message || "Could not send the verification email. Please try again."));
          }).then(function () { resendBtn.disabled = false; });
        });
        var verifiedBtn = $("#mk-verified-btn");
        if (verifiedBtn) verifiedBtn.addEventListener("click", function () {
          err("");
          verifiedBtn.disabled = true;
          API.refreshVerification().then(function (verified) {
            if (verified) { location.reload(); return; }
            err("Your email is not verified yet. Please open the verification link in your email (check the spam folder too), then tap this button again.");
            verifiedBtn.disabled = false;
          }).catch(function (ex) { err(ex.message); verifiedBtn.disabled = false; });
        });
        var verifyLogout = $("#mk-verify-logout");
        if (verifyLogout) verifyLogout.addEventListener("click", function () {
          API.logout().then(function () { location.href = "/account/"; });
        });
        return;
      }
      if (!me || !me.profile) {
        if (me && !me.profile) { location.href = "/account/?next=/inbox/"; return; }
        $("#mk-login-needed").style.display = "";
        $("#mk-inbox-main").style.display = "none";
        return;
      }
      $("#mk-find-label").textContent =
        me.profile.role === "influencer" ? "Find Brand Deals" : "Find Influencers";
      API.listenConversations(function (list) {
        conversations = list;
        renderList();
        if (activeId) renderChatHead();
      });
      var want = new URLSearchParams(location.search).get("tab");
      setTab(want === "find" ? "find" : "inbox");
    }).catch(function (ex) { err(ex.message || "Could not load your inbox."); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initAccountPage();
    initInboxPage();
  });
})();
