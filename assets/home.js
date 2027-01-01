(function(){
"use strict";
/* ---------- image assets (single source) ----------
   Every image path appears exactly once in this file: here in IMG,
   or as the src of the hero / header-logo <img loading="lazy" decoding="async" alt="Moksh Digital Agency creative work" data-key="...">.
   Everywhere else (static data-a img tags, SERVICES / FEED
   arrays, author box) references the key, and the two loops below
   fill in the src. Keep it that way: repeating an asset path makes
   single-file exports embed that image again for each repeat.
   To add an image: put the file in assets/, add one line here,
   then use data-a in HTML or the IMG map in JS. */
var IMG={workInfluencerDeals:"/assets/img/f0adf111b4df2a55.svg",work2027Growth:"/assets/img/b83c9c41ef1a24fc.svg",work203Chats:"/assets/img/01c3e36041cbd027.svg",workPostEngageGrow:"/assets/img/5af5da47a7ceca77.svg",workOneGoal:"/assets/img/7cb2db678d87e7e5.svg",
 founder:"/assets/img/ee59ad1ecca3927e.svg",
 founderArt:"/assets/img/f535686c09d1a9f5.svg",
 svcSocial:"/assets/img/b0edae8a95c47961.svg",
 svcAds:"/assets/img/84b09ae6b9d8593b.svg",
 svcContent:"/assets/img/77fb1e42863684ed.svg",
 svcReels:"/assets/img/4e2b925148afd545.svg",
 svcGoogle:"/assets/img/3a4a15b8ba66ab93.svg",
 svcStrategy:"/assets/img/8657501bb5e4148c.svg",
 workFreeTools:"/assets/img/7336d47b0ecaee2b.svg",
 workInsOuts:"/assets/img/473d19c6e362f0d8.svg",
 workYearRecap:"/assets/img/061bdce800c975fb.svg",
workChristmas:"/assets/img/27571dcfcb365418.svg",
 workRetargeting:"/assets/img/20589d805e3de9b2.svg",
 workWhatsapp:"/assets/img/9376ff69fe5d02c9.svg",
 workBoost:"/assets/img/154c39fe0ba2e5fc.svg",
 workProfile:"/assets/img/4fbb7c5cfaab8083.svg",
 feedReelhook:"/assets/img/f5efc60c787e4fbd.svg",
 coverAgencyWork:"/assets/img/28fdc527686e76e7.svg",
 coverCustomer:"/assets/img/333ef933dc722751.svg",
 coverFees:"/assets/img/c5d5b4ab02670623.svg",
 coverIntro:"/assets/img/e6c9e5e91213f328.svg",
 certAI:"/assets/img/74dd2104c24d31a6.svg",
 certConv:"/assets/img/ee2a513a30a8f03b.svg",
 reachProof:"/assets/img/61192bd557070c94.svg",
 resultsProof:"/assets/img/a5e8344a046d1622.svg",
 result166:"/assets/img/a2b5228209aca804.svg",
 result87:"/assets/img/472afbe21ccaa13b.svg",
 blogClinics:"/assets/img/37316110d644e126.svg",
 blogLeadVsWa:"/assets/img/d6053405f9ce3d01.svg"
};
document.querySelectorAll("img[data-key]").forEach(function(im){IMG[im.getAttribute("data-key")]=im.getAttribute("src")});
IMG.hero=IMG.svcStrategy;document.querySelectorAll("img[data-a]").forEach(function(im){im.onerror=function(){im.style.display="none"};var s=IMG[im.getAttribute("data-a")];if(s)im.src=s});
var SERVICES=[
 {icon:"social",page:"social-media-marketing",img:IMG.svcSocial,alt:"Social media marketing for small business in India — owner and marketer planning Instagram content together",tag:"Social Media",t:"Social Media Management",d:"Complete responsibility for your Instagram and Facebook — daily premium content, without you having to think about it.",pts:["Daily informative posters","Reels that stop the scroll","Captions that start conversations","Every post after your approval"]},
 {icon:"ads",page:"meta-ads",img:IMG.svcAds,alt:"Meta ads lead generation in India — shop owner checking ad results and customer WhatsApp messages",tag:"Meta Ads",t:"Meta Ads & Lead Generation",d:"Facebook and Instagram ads that bring the customer straight to your phone — conversations, not likes.",pts:["Messaging & leads campaigns","Precise audience targeting","Real results at ₹2.94–₹4.16 per conversation","Reporting with screenshots"]},
 {icon:"posters",page:"instagram-reels-content-creation",img:IMG.svcContent,alt:"Premium poster design and creative content service — designer creating business posters in studio",tag:"Design",t:"Premium Posters & Creatives",d:"Light, rich, professional design — every poster different, but your brand identity always one.",pts:["Topic-based informative design","Big reference visuals, minimal text","Consistent brand colours and fonts","A fresh layout every day"]},
 {icon:"reels",page:"instagram-reels-content-creation",img:IMG.svcReels,alt:"Instagram reels content creation in India — creator filming a reel with ring light in a shop",tag:"Video",t:"Reels & Video Content",d:"A hook in the first 2 seconds, animated captions, and a question at the end that gets people commenting.",pts:["Animated bold captions","Reference visuals synced with speech","Background music, smooth transitions","On both Instagram and Facebook"]},
 {icon:"google",page:"google-business-profile-local-seo",img:IMG.svcGoogle,alt:"Google Business Profile optimisation in India — customer finding a local shop on Google Maps",tag:"Google",t:"Google Business Profile",d:"When someone searches for your service on Google, you show up first — with the right information.",pts:["Profile setup & optimization","Regular updates and posts","Location, timings, services — always updated","Rank higher in local search"]},
 {icon:"strategy",page:"services",img:IMG.svcStrategy,alt:"Digital marketing growth strategy and reporting — marketers analysing campaign growth charts",tag:"Strategy",t:"Growth Strategy & Reporting",d:"No shots in the dark. A clear report every month — what worked, what didn't, and what's next.",pts:["Monthly performance reports","Keeping an eye on competitors","Content calendar planning","Clear numbers, no beating around the bush"]}
];
var RESULTS=[
 {n:203,cost:"₹4.16",spend:"₹844.18",label:"Latest Campaign",
  ch:"Our newest high-performing leads campaign — real customer conversations landing straight on the phone.",
  did:"Our approach: conversation-first Meta leads campaigns, targeted to the city area a business actually serves."},
 {n:194,cost:"₹4.00",spend:"₹775.89",label:"High-Performing Campaign",
  ch:"Our newest high-performing leads campaign — real customer conversations landing straight on the phone.",
  did:"Our approach: conversation-first Meta leads campaigns, targeted to the city area a business actually serves."},
 {n:166,cost:"₹3.37",spend:"₹558.85",label:"High-Performing Campaign",
  ch:"Turning ad spend into real customer conversations — people messaging the business, not just seeing the ad.",
  did:"Our approach: conversation-first Meta leads campaigns, targeted to the city area a business actually serves."},
 {n:87,cost:"₹3.04",spend:"₹264.21",label:"Messaging Campaign",
  ch:"Getting nearby customers to message first, instead of scrolling past.",
  did:"Our approach: messaging campaigns with one clear goal — start a conversation on the customer's phone."},
 {n:65,cost:"₹2.94",spend:"₹191.37",label:"Lowest Cost / Conversation",
  ch:"Keeping the cost of every conversation low, so even a small budget brings enquiries.",
  did:"Our approach: tight city-level targeting, so budget is spent only on people who can actually visit."},
 {n:44,cost:"₹3.18",spend:"₹139.87",label:"Small Budget, Big Result",
  ch:"Proving ads can bring customers before scaling — starting with a small spend.",
  did:"Our approach: start small, measure with real screenshots, and scale only what the numbers prove."}
];
var CLIENTS=[
 {ic:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/></svg>',name:"Dr. Nidhi Path Lab",sector:"Pathology Lab",d:"Daily informative health posters and speaking reels — so people trust the lab before they book a test."},
 {ic:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><rect x="4" y="4" width="16" height="17" rx="2"/><path d="M12 8v6M9 11h6M10 21v-3h4v3"/></svg>',name:"Vardaan Hospital",sector:"Hospital",d:"Disease-awareness posters and doctor-led reels on both Facebook and Instagram — information before treatment."},
 {ic:'<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><circle cx="12" cy="12" r="2.2"/><path d="M12 3a3 3 0 0 1 3 3c0 2-3 3.5-3 3.5S9 8 9 6a3 3 0 0 1 3-3zM12 21a3 3 0 0 1-3-3c0-2 3-3.5 3-3.5s3 1.5 3 3.5a3 3 0 0 1-3 3zM3 12a3 3 0 0 1 3-3c2 0 3.5 3 3.5 3S8 15 6 15a3 3 0 0 1-3-3zM21 12a3 3 0 0 1-3 3c-2 0-3.5-3-3.5-3s1.5-3 3.5-3a3 3 0 0 1 3 3z"/></svg>',name:"Mangla Cosmo Gynae",sector:"Gynecology & Fertility Clinic",d:"Gentle, trustworthy content on sensitive topics, plus leads campaigns that bring real enquiries."}
];
var FAQS=[
 {q:"Where is Moksh Digital Agency located?",a:"Our office is in Model Town, Yamuna Nagar, Haryana 135001, and we work with businesses across India and worldwide, fully online. You can message us anytime by email (mokshdigitalagency@gmail.com) or on Instagram (@mokshdigitalagency)."},
 {q:"Do you guarantee results?",a:"No — and be careful of any agency that does. We show you our real numbers: 203 messaging conversations at ₹4.16 per conversation, on a campaign spend of ₹844.18. Your results will depend on your business, budget and market, but reporting will always come with screenshots."},
 {q:"What will you do for my business?",a:"Daily premium posters and reels, customer conversations through Meta ads, and Google Business Profile updates. Every post is shown to you first — nothing goes live without your approval."},
 {q:"How do I get started?",a:"Send a message from the Contact page for a free audit, or DM us 'GROWTH' on Instagram. We will review your current online presence and clearly tell you what can improve, and how."},
 {q:"What are your pricing plans?",a:"Plans start at ₹9,999/month (Starter), ₹19,999/month (Growth, with Meta ads management) and ₹34,999/month (Premium, daily content). These are starting prices — your final quote depends on your business and is confirmed before we start. Ad spend is paid directly to Meta from your own account, separate from the plan fee. See the Pricing page for full details."},
 {q:"Do you only work with hospitals?",a:"Healthcare is our specialty — a pathology lab, a hospital and a gynecology clinic are our clients — but we work with every business that wants to grow online."},
{q:"What services does Moksh Digital Agency offer?",a:"Social media marketing and management, Meta (Facebook and Instagram) ads for customer conversations, premium posters and reels, WhatsApp marketing, Google Business Profile management and influencer/UGC marketing — for businesses across India and worldwide."},
{q:"Can I hire Moksh Digital Agency if my business is outside Yamuna Nagar?",a:"Yes. Our office is in Model Town, Yamuna Nagar, Haryana, but we work fully online with businesses across India and worldwide. Content, approvals and reporting all happen on WhatsApp and email."},
{q:"How much does social media marketing cost in India?",a:"At Moksh Digital Agency, plans start at ₹9,999/month (Starter), ₹19,999/month (Growth, with Meta ads management) and ₹34,999/month (Premium, daily content). Ad spend is separate and paid by you directly to Meta from your own ad account."},
{q:"What free tools does Moksh Digital Agency offer?",a:"Free, no-signup tools at mokshagency.in/tools — a Poster Maker that designs a fresh poster from your details, a WhatsApp Link Generator with QR code, an Instagram Bio Generator, a Caption Generator and a Reel Hook Generator. They are also open source on GitHub."},
{q:"How do I contact Moksh Digital Agency?",a:"WhatsApp or call +91 7027690991, email mokshdigitalagency@gmail.com, DM @mokshdigitalagency on Instagram, or request a free audit at mokshagency.in/free-audit."}
];
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
var HS_ICONS={
 social:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.6"/><path d="M12 16.9s-2.7-1.8-2.7-3.6c0-1 .8-1.8 1.7-1.8.45 0 .8.2 1 .6.2-.4.55-.6 1-.6.9 0 1.7.8 1.7 1.8 0 1.8-2.7 3.6-2.7 3.6z"/></svg>',
 ads:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="13" r="7.5"/><circle cx="11" cy="13" r="4"/><circle cx="11" cy="13" r="1.1" fill="currentColor" stroke="none"/><path d="M11 13L19.5 4.5"/><path d="M15.8 4.3h3.9v3.9"/></svg>',
 posters:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="M4 18l5-5 3 3 4-4 4 4"/></svg>',
 reels:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3.2"/><path d="M10.4 9.4v5.2l4.6-2.6z" fill="currentColor" stroke="none"/></svg>',
 google:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21.5s-6.8-5.6-6.8-10.4a6.8 6.8 0 0 1 13.6 0C18.8 15.9 12 21.5 12 21.5z"/><circle cx="12" cy="11" r="2.6"/></svg>',
 strategy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><path d="M5 20v-6M11 20V6M17 20v-9"/><path d="M3 20h18"/></svg>'
};
function serviceCard(s,i){
  var pts="<ul>"+s.pts.slice(0,3).map(function(p){return "<li>"+esc(p)+"</li>"}).join("")+"</ul>";
  return '<article class="hs-card rv rv-d'+(i%3)+'">'
    +'<div class="hs-media"><span class="hs-art" aria-hidden="true">'+HS_ICONS[s.icon]+'</span><img src="'+s.img+'" alt="'+esc(s.alt)+'" width="800" height="600" loading="eager" decoding="async" onerror="this.style.display=\'none\'"><span class="hs-tag">'+esc(s.tag)+'</span><span class="hs-num">0'+(i+1)+'</span></div>'
    +'<div class="hs-body"><div class="hs-ic" aria-hidden="true">'+HS_ICONS[s.icon]+'</div><h3>'+esc(s.t)+'</h3><p>'+esc(s.d)+'</p>'+pts+'<a class="hs-link" href="#'+s.page+'" data-nav="'+s.page+'">Explore this service →</a></div>'
    +'</article>';
}
document.getElementById("homeServices").innerHTML=SERVICES.map(function(s,i){return serviceCard(s,i)}).join("");
/* home journey: connector line + node pop when scrolled into view */
document.querySelectorAll(".journey").forEach(function(jEl){
  var jIo=new IntersectionObserver(function(en){
    en.forEach(function(x){if(x.isIntersecting){jEl.classList.add("play");jIo.disconnect()}});
  },{threshold:.2});
  jIo.observe(jEl);
});
/* contact: steps connector plays when scrolled into view */
var ctSteps=document.getElementById("ctSteps");
if(ctSteps){
  var ctIo=new IntersectionObserver(function(en){
    en.forEach(function(x){if(x.isIntersecting){ctSteps.classList.add("play");ctIo.disconnect()}});
  },{threshold:.25});
  ctIo.observe(ctSteps);
}
/* footer: back to top */
var backTop=document.getElementById("backTop");
if(backTop)backTop.addEventListener("click",function(){window.scrollTo({top:0,behavior:"smooth"})});
/* home cards: gold spotlight follows the cursor; drop reveal delay after it plays */
if(window.matchMedia("(hover:hover) and (pointer:fine)").matches&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  document.querySelectorAll(".hs-card,.ab-val,.ct-qcard,.ct-info,.ct-step").forEach(function(card){
    card.addEventListener("mousemove",function(e){
      var r=card.getBoundingClientRect();
      card.style.setProperty("--mx",(((e.clientX-r.left)/r.width)*100)+"%");
      card.style.setProperty("--my",(((e.clientY-r.top)/r.height)*100)+"%");
    });
  });
}
document.querySelectorAll(".hs-card,.j-step,.ab-vm-card").forEach(function(el){
  el.addEventListener("transitionend",function h(e){
    if(e.propertyName==="opacity"){el.classList.remove("rv-d1","rv-d2","rv-d3");el.removeEventListener("transitionend",h)}
  });
});
var WA_SVG='<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" style="flex:none"><path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2z"/><path fill="#128C7E" transform="translate(5.4 5.4) scale(0.55)" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>';
var SVC_ICONS={
 social:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.6"/><path d="M12 16.9s-2.7-1.8-2.7-3.6c0-1 .8-1.8 1.7-1.8.45 0 .8.2 1 .6.2-.4.55-.6 1-.6.9 0 1.7.8 1.7 1.8 0 1.8-2.7 3.6-2.7 3.6z"/></svg>',
 content:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3.2"/><path d="M10.4 9.4v5.2l4.6-2.6z" fill="currentColor" stroke="none"/></svg>',
 ads:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="13" r="7.5"/><circle cx="11" cy="13" r="4"/><circle cx="11" cy="13" r="1.1" fill="currentColor" stroke="none"/><path d="M11 13L19.5 4.5"/><path d="M15.8 4.3h3.9v3.9"/></svg>',
 google:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21.5s-6.8-5.6-6.8-10.4a6.8 6.8 0 0 1 13.6 0C18.8 15.9 12 21.5 12 21.5z"/><circle cx="12" cy="11" r="2.6"/></svg>'
};
var SVC=[
 {id:"svc-social",page:"social-media-marketing",icon:"social",tag:"Social Media Marketing",img:IMG.svcSocial,
  alt:"Social media marketing service in India — planning Instagram and Facebook content for a small business",
  t:"Social Media Marketing & Management",
  d:"Complete responsibility for your Instagram and Facebook — daily premium content, without you having to think about it. Your page stays alive, professional and trustworthy, every single day.",
  pts:["Daily informative posters","Reels that stop the scroll","Captions that start conversations","Every post after your approval"],
  result:"<b>The result:</b> a feed that looks alive every day — so a new visitor trusts you before they even send the first message.",
  badge:"📅 Fresh content, <b>every single day</b>",
  more:["We study your business, your area and your competitors first — no generic posts.","A monthly content calendar, planned around your services and local demand.","Poster and exact caption come to you first. Nothing goes live without your yes.","Comments and enquiries are watched, so no customer waits unanswered."]},
 {id:"svc-content",page:"instagram-reels-content-creation",icon:"content",tag:"Posters & Reels Content",img:IMG.svcContent,
  alt:"Premium poster design and creative content service — designer creating business posters in studio",
  t:"Premium Posters & Reels Content",
  d:"Light, rich, professional design with a big reference visual and minimal text — plus reels built on a hook in the first 2 seconds, animated captions and an ending that gets people commenting.",
  pts:["Topic-based informative poster design","A fresh layout daily, one brand identity","Reels with animated bold captions","Music, transitions & comment endings"],
  result:"<b>The result:</b> content people actually stop for — and remember. Your brand looks premium, not like a copy-paste template.",
  badge:"🎬 Hook in the <b>first 2 seconds</b>",
  more:["Every design is different — layout, colours and image placement change daily.","Brand colours, fonts and footer identity stay consistent, so people recognise you instantly.","Speaking reels get captions, reference visuals synced with speech, and silences removed.","Posters and reels go out on both Instagram and Facebook, together."]},
 {id:"svc-ads",page:"meta-ads",icon:"ads",tag:"Meta Ads · Leads & Messaging",img:IMG.svcAds,
  alt:"Meta ads lead generation in India — shop owner checking ad results and customer WhatsApp messages",
  t:"Meta Ads — Leads & Messaging Campaigns",
  d:"Facebook and Instagram ads that bring the customer straight to your phone — real conversations, not likes. Targeted to your exact audience, so every rupee works on people who can actually become customers.",
  pts:["Messaging & leads campaigns","Precise audience targeting","Real results at ₹2.94–₹4.16 per conversation","Reporting with screenshots"],
  result:"<b>The result:</b> our best campaign brought 203 messaging conversations at ₹4.16 each, on ₹844.18 spend. No fake claims — screenshots to prove it.",
  badge:'💬 <b><span data-count="203">203</span> conversations</b> · ₹4.16 each',
  more:["Ads shown only to the audience you actually serve — your city, India, or worldwide — no money wasted on faraway clicks.","Conversation-first creative: every ad has one goal, the customer's message on your phone.","Your ad account stays yours — billing on your account, we manage it with partner access.","You see exactly what came in: conversations, spend and cost per conversation."]},
 {id:"svc-google",page:"google-business-profile-local-seo",icon:"google",tag:"Google Business Profile",img:IMG.svcGoogle,
  alt:"Google Business Profile optimisation in India — customer finding a local shop on Google Maps",
  t:"Google Business Profile",
  d:"When someone nearby searches for your service on Google, you show up first — with the right location, timings, services and photos. This is where ready-to-buy customers decide.",
  pts:["Profile setup & optimization","Regular updates and posts","Location, timings, services — always updated","Rank higher in local search"],
  result:"<b>The result:</b> more calls, more direction requests, more walk-ins from people already searching for exactly what you offer.",
  badge:"⭐ Our own profile: <b>5.0 on Google</b>",
  more:["Categories, services and service areas set up the way Google rewards.","Fresh posts and updates keep your profile active in local results.","Reviews are part of the plan — trust signals customers check before calling.","The same daily content, adapted for Google, so every platform stays in sync."]}
];
document.getElementById("serviceDetails").innerHTML=SVC.map(function(s,i){
  return '<article class="svc-row rv '+(i%2?"rv-r flip":"rv-l")+'" id="'+s.id+'">'
   +'<div class="svc-media"><img src="'+s.img+'" alt="'+esc(s.alt)+'" loading="lazy" width="1792" height="1344" decoding="async">'
   +'<span class="svc-num" aria-hidden="true">0'+(i+1)+'</span>'
   +'<span class="svc-ic" aria-hidden="true">'+SVC_ICONS[s.icon]+'</span>'
   +'<span class="svc-badge">'+s.badge+'</span></div>'
   +'<div class="svc-body"><span class="tag">'+esc(s.tag)+'</span><h2>'+esc(s.t)+'</h2><p>'+esc(s.d)+'</p>'
   +'<ul class="svc-pts">'+s.pts.map(function(p){return "<li>"+esc(p)+"</li>"}).join("")+'</ul>'
   +'<div class="svc-result"><span class="ri" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="flex:none"><path d="M12 15c5-4 7-9 7-12-3 0-8 2-12 7l-3 7 7-3z"/><circle cx="14.5" cy="9.5" r="1.8"/><path d="M5 15c-1.5.5-2.5 2-3 5 3-.5 4.5-1.5 5-3"/></svg></span><p>'+s.result+'</p></div>'
   +'<div class="svc-more"><div class="svc-more-in"><h3>How it works</h3><ol class="svc-steps">'
   +s.more.map(function(m,j){return '<li><b class="n">'+(j+1)+'</b><span>'+esc(m)+'</span></li>'}).join("")
   +'</ol></div></div>'
   +'<div class="svc-actions">'
   +'<a class="btn btn-ghost" href="#'+s.page+'" data-nav="'+s.page+'">Explore Service →</a>'
   +'<button type="button" class="svc-toggle" aria-expanded="false">How it works <span class="chev" aria-hidden="true">▾</span></button>'
   +'</div></div></article>';
}).join("");
/* services: expandable details */
document.addEventListener("click",function(e){
  var tg=e.target.closest(".svc-toggle");
  if(tg){
    var row=tg.closest(".svc-row"),more=row.querySelector(".svc-more"),open=row.classList.contains("open");
    row.classList.toggle("open",!open);
    more.style.maxHeight=open?"0":more.scrollHeight+"px";
    tg.setAttribute("aria-expanded",open?"false":"true");
    tg.firstChild.textContent=open?"How it works ":"Hide details ";
    return;
  }
  var jp=e.target.closest("[data-svc-jump]");
  if(jp){
    var el=document.getElementById(jp.getAttribute("data-svc-jump"));
    if(el)el.scrollIntoView({behavior:"smooth",block:"start"});
  }
});
/* services: timeline plays when it scrolls into view */
var svcTl=document.getElementById("svcTimeline");
if(svcTl){
  var tlIo=new IntersectionObserver(function(en){
    en.forEach(function(x){if(x.isIntersecting){svcTl.classList.add("play");tlIo.disconnect()}});
  },{threshold:.25});
  tlIo.observe(svcTl);
}
/* services: 3D tilt + spotlight on hover-capable devices */
if(window.matchMedia("(hover:hover) and (pointer:fine)").matches&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches){
  document.querySelectorAll(".svc-row").forEach(function(row){
    row.addEventListener("mousemove",function(e){
      var r=row.getBoundingClientRect();
      var x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      row.style.setProperty("--mx",(x*100)+"%");
      row.style.setProperty("--my",(y*100)+"%");
      row.style.transition="transform .16s ease-out,box-shadow .35s";
      row.style.transform="perspective(1100px) rotateX("+((0.5-y)*3.4).toFixed(2)+"deg) rotateY("+((x-0.5)*3.4).toFixed(2)+"deg) translateY(-4px)";
    });
    row.addEventListener("mouseleave",function(){
      row.style.transition="transform .55s cubic-bezier(.2,.7,.2,1),box-shadow .35s";
      row.style.transform="";
    });
  });
}

function resultCards(el,dark){
  el.innerHTML=RESULTS.map(function(r,i){
    var pct=Math.round(r.n/203*100);
    if(dark){
      return '<div class="res-card rv rv-d'+i+'"><div class="big"><span data-count=\"'+r.n+'\">'+r.n+'</span></div><h3>messaging conversations</h3><p>'+r.cost+' per conversation<br>'+r.spend+' campaign spend</p><div class="bar"><i data-w="'+pct+'" style="width:'+pct+'%"></i></div></div>';
    }
    return '<article class="case-card rv rv-d'+(i%2)+'">'
      +'<div class="case-top"><div><span class="who">Business · Case Study '+(i+1)+'</span><h3>'+esc(r.label)+'</h3></div>'
      +'<div class="case-num"><b><span data-count=\"'+r.n+'\">'+r.n+'</span></b><span>conversations</span></div></div>'
      +'<div class="case-steps">'
      +'<div class="case-step"><span class="k">Challenge</span><p>'+esc(r.ch)+'</p></div>'
      +'<div class="case-step"><span class="k">What We Did</span><p>'+esc(r.did)+'</p></div>'
      +'<div class="case-step result"><span class="k">Result →</span><p><b>'+r.n+' messaging conversations</b> at <b>'+r.cost+' per conversation</b> — total campaign spend just <b>'+r.spend+'</b>.</p></div>'
      +'</div></article>';
  }).join("");
}
resultCards(document.getElementById("homeResults"),true);
resultCards(document.getElementById("resultsCards"),false);
document.getElementById("resultsTable").innerHTML=RESULTS.map(function(r,i){
  return "<tr><td><span class='pill'>"+esc(r.label)+"</span></td><td><b>"+r.n+"</b> conversations</td><td><b>"+r.cost+"</b></td><td>"+r.spend+"</td></tr>";
}).join("");
document.getElementById("clientCards").innerHTML=CLIENTS.map(function(c,i){
  return '<article class="card client-card rv rv-d'+i+'"><div class="ic">'+c.ic+'</div><div><span class="sector">'+esc(c.sector)+'</span><h3 style="margin:4px 0 6px">'+esc(c.name)+'</h3><p>'+esc(c.d)+'</p></div></article>';
}).join("");
document.getElementById("homeFaq").innerHTML=FAQS.map(function(f,i){
  return '<div class="faq-item rv rv-d'+(i%3)+'"><button type="button" class="faq-q" aria-expanded="false">'+esc(f.q)+'<span class="chev">▾</span></button><div class="faq-a"><p>'+esc(f.a)+'</p></div></div>';
}).join("");
var mqItems=["Social Media Marketing","Meta Ads","Premium Posters","Reels That Convert","Google Business Profile","Lead Generation","India & Worldwide","Real Results, No Fake Claims"];
var mqHTML=mqItems.map(function(t){return "<span>"+esc(t)+"</span><i>✦</i>"}).join("");
var mqEl=document.getElementById("mqTrack"); if(mqEl)mqEl.innerHTML=mqHTML+mqHTML;

/* ---------- agency reels (single source) ----------
   Each video file is referenced exactly once, here. The feed gallery
   and the Our Work grid both point at these keys via data-video, and
   the lightbox resolves the key back to the file. Keep it that way:
   repeating a video path elsewhere makes exports inline it twice. */
var REELS={
 agencywork:"",
 customer:"",
 fees:"",
 intro:""
};

/* ---------- latest feed gallery (auto-scrolling) ----------
   Moksh Digital Agency's own posters and reels only, newest first.
   To refresh, add the new poster/reel to assets/, register its path
   once in IMG above, and put one line at the top of this list using
   IMG.key (video items carry a REELS key + "dur"). */
var FEED=[
 {img:"/assets/img/feed-workInfluencerDeals.svg",title:"Brands. Influencers. Deals.",date:"1 Jan 2027",alt:"Brands Influencers Deals poster by Moksh Digital Agency — Moksh Influencer Deals launch: brands and creators register free to get matched for paid collaborations"},
 {img:"/assets/img/feed-work2027Growth.svg",title:"2027: Not Just Posts. Real Growth.",date:"31 Dec 2026",alt:"2027 Not Just Posts Real Growth poster by Moksh Digital Agency — New Year social media marketing with reels, ads and branding for enquiries, not just likes"},
 {img:"/assets/img/feed-work203Chats.svg",title:"203 Chats. \u20B94.16 Per Chat.",date:"30 Dec 2026",alt:"203 WhatsApp chats at 4.16 rupees per chat poster by Moksh Digital Agency — real Meta Ads result proof"},
 {img:"/assets/img/feed-workPostEngageGrow.svg",title:"Post. Engage. Grow.",date:"29 Dec 2026",alt:"Post Engage Grow poster by Moksh Digital Agency — likes se enquiry tak: reels, ads and branding that turn content into enquiries"},
 {img:"/assets/img/feed-workOneGoal.svg",title:"One Ad. One Goal.",date:"28 Dec 2026",alt:"One Ad One Goal poster by Moksh Digital Agency — fix one goal before running a Meta ad: reach, enquiries or sales"},
 {img:"/assets/img/feed-coverAgencyWork.svg",video:"agencywork",dur:"0:48",title:"Our Work: Client Ad Creative",date:"26 Dec 2026"},
 {img:"/assets/img/feed-workFreeTools.svg",title:"6 Free Instagram Tools by Moksh",date:"27 Dec 2026",alt:"6 free Instagram tools by Moksh Digital Agency — Poster Maker, Caption Generator, Reel Hook Generator, Instagram Bio Generator, WhatsApp Link Generator and QR Code Generator"},
 {img:"/assets/img/feed-workInsOuts.svg",title:"2027 Ins & Outs: Business Page Edition",date:"26 Dec 2026",alt:"2027 Ins and Outs poster by Moksh Digital Agency — New Year trend for business pages: real work and clear pricing in, stock photos and DM for price out"},
 {img:"/assets/img/feed-workYearRecap.svg",title:"Year-End Recap: 12 Clips, One Story",date:"25 Dec 2026",alt:"Year-end recap poster by Moksh Digital Agency — December Instagram Reel trend: show your business story in 12 clips, one for each month"},
 {img:"/assets/img/feed-workChristmas.svg",title:"Christmas: Gift Your Business Growth",date:"25 Dec 2026",alt:"Christmas poster by Moksh Digital Agency — 'This Christmas, gift your business growth': a festive smartphone wrapped in a Christmas tree with a rising gold growth chart, gifts, WhatsApp and Instagram icons and a 5.0 rating badge"},
 {img:"/assets/img/feed-workRetargeting.svg",title:"Retargeting: Bring Back Warm Visitors",date:"24 Dec 2026"},
 {img:"/assets/img/feed-workWhatsapp.svg",title:"WhatsApp Fast-Reply Tips",date:"23 Dec 2026"},
 {img:"/assets/img/feed-coverCustomer.svg",video:"customer",dur:"0:39",title:"Customer Phone Par Milta Hai!",date:"22 Dec 2026"},
 {img:"/assets/img/feed-workBoost.svg",title:"Boost vs Ads Manager",date:"22 Dec 2026"},
 {img:"/assets/img/feed-coverFees.svg",video:"fees",dur:"0:50",title:"Agency Fees Explained",date:"22 Dec 2026"},
 {img:"/assets/img/feed-workProfile.svg",title:"Profile Mistakes to Avoid",date:"21 Dec 2026"},
 {img:"/assets/img/feed-coverIntro.svg",video:"intro",dur:"0:19",title:"Ye Hai Moksh",date:"21 Dec 2026"},
 {img:"/assets/img/feed-feedReelhook.svg",title:"Reel Hook Tips",date:"20 Dec 2026"}
];
var IG_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.25"/><circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none"/></svg>';
var PLAY_SVG='<span class="play-overlay" aria-hidden="true"><i><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></i></span>';
function feedTile(p,dup,idx){
  var media;
  if(p.video){
    media='<div class="feed-imgwrap" data-video="'+p.video+'" data-title="'+esc(p.title)+'" role="button" tabindex="'+(dup?-1:0)+'" aria-label="Play reel: '+esc(p.title)+' ('+p.dur+')">'
      +'<img src="'+p.img+'" alt="'+(dup?'':esc(p.title)+' reel cover by Moksh Digital Agency')+'" width="400" height="500" loading="'+(!dup&&idx<6?'eager':'lazy')+'" decoding="async" onerror="if(!this.dataset.r){this.dataset.r=1;this.src=this.src+\'?r=1\'}">'
      +PLAY_SVG+'<span class="feed-badge">▶ Reel · '+p.dur+'</span></div>';
  }else{
    media='<div class="feed-imgwrap"><img class="zoomable" src="'+p.img+'" alt="'+(dup?'':esc(p.alt||(p.title+' poster by Moksh Digital Agency')))+'" width="400" height="500" loading="'+(!dup&&idx<6?'eager':'lazy')+'" decoding="async" onerror="if(!this.dataset.r){this.dataset.r=1;this.src=this.src+\'?r=1\'}">'
      +'<span class="feed-badge">'+IG_SVG+esc(p.date)+'</span></div>';
  }
  return '<figure class="feed-tile'+(dup?' feed-dup':'')+'"'+(dup?' aria-hidden="true"':'')+'>'
    +media
    +'<figcaption class="feed-cap"><span><b>'+esc(p.title)+'</b><span>Moksh Digital Agency · '+esc(p.date)+'</span></span>'
    +'<a class="feed-open" href="https://www.instagram.com/mokshdigitalagency/" target="_blank" rel="noopener" '+(dup?'tabindex="-1" ':'')+'aria-label="See more on Instagram — @mokshdigitalagency" title="Instagram">'+IG_SVG+'</a></figcaption></figure>';
}
var feedTrack=document.getElementById("feedTrack");
feedTrack.innerHTML=FEED.map(function(p,i){return feedTile(p,false,i)}).join("")+FEED.map(function(p,i){return feedTile(p,true,i)}).join("");
/* pause the scroll on touch so a tap can land; resume shortly after */
var feedResume;
document.getElementById("feedViewport").addEventListener("touchstart",function(){
  feedTrack.classList.add("paused");clearTimeout(feedResume);
},{passive:true});
document.getElementById("feedViewport").addEventListener("touchend",function(){
  clearTimeout(feedResume);
  feedResume=setTimeout(function(){feedTrack.classList.remove("paused")},2600);
},{passive:true});

/* ---------- router ---------- */
var SERVICE_PAGES=["meta-ads","social-media-marketing","clinic-hospital-marketing","google-business-profile-local-seo","instagram-reels-content-creation","whatsapp-marketing"];
var PAGES=["home","about","services","pricing","work","results","tips","contact"].concat(SERVICE_PAGES);
/* Per-page SEO: unique title, meta description and keywords for every view.
   updateSeo() also refreshes Open Graph, Twitter card and canonical on route change,
   using the live absolute base URL with the page/article hash route. */
var SITE_URL="https://mokshagency.in/";
var SEO={
 home:{t:"Moksh Digital Agency | Digital Marketing Agency for Businesses Across India & Worldwide",
  d:"Digital marketing agency serving businesses across India & worldwide: social media marketing, Meta ads, posters, reels & Google growth. Result: 203 customer conversations at \u20B94.16 each.",
  k:"digital marketing agency India, social media marketing agency, Meta ads agency, lead generation agency, Moksh Digital Agency"},
 about:{t:"About Us | Moksh Digital Agency",
  d:"Meet Sagar Sharma, founder of Moksh Digital Agency — growing hospitals, clinics, labs and brands across India & worldwide with honest numbers.",
  k:"about Moksh Digital Agency, Sagar Sharma, digital marketing agency India, marketing agency worldwide"},
 services:{t:"Marketing Services | Moksh Digital Agency",
  d:"Social media marketing, Meta ads, posters & reels and Google Business Profile management for businesses across India & worldwide. See how each service works.",
  k:"digital marketing services, social media management, Meta ads lead generation, poster reel design, Google Business Profile management"},
 pricing:{t:"Pricing Plans | Moksh Digital Agency",
  d:"Digital marketing packages for businesses across India & worldwide: Starter \u20B99,999, Growth \u20B919,999 with Meta ads, Premium \u20B934,999/month daily content. Approval-first posting.",
  k:"digital marketing pricing, social media packages, Meta ads management price, marketing agency plans"},
 work:{t:"Our Work \u2013 Posters & Reels | Moksh Digital Agency",
  d:"Real posters and reels by Moksh Digital Agency \u2014 the premium design and video work we do daily for clients across India & worldwide. Browse our latest work.",
  k:"poster design, reels portfolio, social media creatives, Moksh Digital Agency work"},
 results:{t:"Meta Ads Results & Proof | Moksh Digital Agency",
  d:"Real Meta ads results: 203 messaging conversations at \u20B94.16 each on \u20B9844.18 spend, plus 5 more campaigns — Ads Manager screenshots as proof, no fake claims.",
  k:"Meta ads results, cost per conversation, Facebook ads, lead generation proof, Moksh Digital Agency results"},
 tips:{t:"Blogs for Businesses | Moksh Digital Agency",
  d:"Blogs from Moksh Digital Agency: Instagram marketing for clinics and hospitals, Facebook lead ads vs click-to-WhatsApp ads, Google Business Profile and Meta ads cost per lead in India.",
  k:"digital marketing tips, instagram marketing for clinics and hospitals in India, facebook lead ads vs click to whatsapp ads India, Google Business Profile optimisation, Meta ads cost per lead in India, reel hooks"},
 "meta-ads":{t:"Meta Ads | Moksh Digital Agency",
  d:"Meta ads that bring real customer conversations to your phone, for businesses across India and worldwide. Best campaign: 203 conversations at ₹4.16 each. Precisely targeted Facebook & Instagram ads.",
  k:"Meta ads, Facebook ads, Instagram ads, lead generation, messaging campaigns"},
 "social-media-marketing":{t:"Social Media Marketing | Moksh Digital Agency",
  d:"Social media marketing for businesses across India and worldwide: daily premium posters, reels and captions for Instagram & Facebook, approval-first. Plans start at ₹9,999/month.",
  k:"social media marketing, Instagram management, Facebook page management, social media agency"},
 "clinic-hospital-marketing":{t:"Clinic & Hospital Marketing | Moksh Digital Agency",
  d:"Clinic & hospital marketing for healthcare businesses across India and worldwide: daily health posters, doctor reels and Meta lead campaigns. Trusted by a lab, a hospital and a gynae clinic.",
  k:"hospital marketing, clinic marketing, doctor marketing, healthcare digital marketing, patient lead generation"},
 "google-business-profile-local-seo":{t:"Google Business Profile & Local SEO | Moksh Digital Agency",
  d:"Google Business Profile management & local SEO: setup, optimisation, posts and reviews so customers near you find you first on Google and Maps, wherever your business is.",
  k:"Google Business Profile management, local SEO, Google Maps ranking, GMB management, near me search optimisation"},
 "instagram-reels-content-creation":{t:"Instagram Reels & Content Creation | Moksh Digital Agency",
  d:"Instagram reels & content creation for businesses across India and worldwide: hook-first reels, animated captions and premium daily posters for businesses, clinics and brands.",
  k:"Instagram reels, reels creation, content creation, poster design, video marketing"},
 "whatsapp-marketing":{t:"WhatsApp Marketing | Moksh Digital Agency",
  d:"WhatsApp marketing for businesses across India and worldwide: Meta messaging campaigns that start customer chats, plus fast-reply systems. 203 conversations at ₹4.16 each in our best campaign.",
  k:"WhatsApp marketing, WhatsApp Business setup, messaging campaigns, lead follow-up WhatsApp, click to WhatsApp ads"},
 contact:{t:"Contact Moksh Digital Agency | Free Instagram Audit",
  d:"Contact Moksh Digital Agency, Model Town, Yamuna Nagar 135001 for a free Instagram audit. WhatsApp +91 70276 90991, email mokshdigitalagency@gmail.com.",
  k:"contact Moksh Digital Agency, digital marketing agency, free Instagram audit"}
};
var ARTICLE_SEO=[
 {slug:"boost-vs-ads-manager",t:"Boost Button vs Ads Manager: Where Does Your Money Go?",
  d:"Boosting buys likes; Ads Manager buys customer conversations. Moksh Digital Agency explains the difference simply, with real cost-per-conversation numbers.",
  k:"Boost vs Ads Manager, Meta ads tips, Facebook ads budget, cost per conversation"},
 {slug:"whatsapp-fast-reply",t:"The 5-Minute Rule: Fast WhatsApp Replies Win Customers",
  d:"When a customer messages you from an ad, the first reply usually wins. Moksh Digital Agency shares the 5-minute WhatsApp reply rule for businesses.",
  k:"WhatsApp marketing tips, fast reply customers, WhatsApp Business quick replies, lead follow-up"},
 {slug:"profile-mistakes",t:"5 Instagram Profile Mistakes That Cost You Customers",
  d:"Customers check your Instagram profile before messaging you. Fix these 5 mistakes \u2014 photo, bio, contact button, activity, content \u2014 and convert more.",
  k:"Instagram profile mistakes, Instagram bio tips, business Instagram, profile optimisation"},
 {slug:"reel-hooks",t:"Reel Hooks: The First 2 Seconds Decide Everything",
  d:"People don't watch reels, they escape them. Learn the hook formula Moksh Digital Agency uses for businesses: problem first, curiosity, bold captions.",
  k:"reel hooks, Instagram reels tips, first 2 seconds hook, reels for businesses"},
 {slug:"google-business-profile-optimisation",t:"Google Business Profile Optimisation: How Local Businesses Get More Calls, Directions and Enquiries",
  d:"Google Business Profile optimisation explained simply: categories, services, photos, posts, genuine reviews, Q&A and a weekly checklist to get more calls and enquiries.",
  k:"Google Business Profile optimisation, Google profile optimisation, local SEO, Google Maps ranking, get more calls from Google, business reviews"},
 {slug:"meta-ads-cost-per-lead-india",t:"Meta Ads Cost Per Lead in India: What Small Businesses Should Actually Expect",
  d:"Meta ads cost per lead in India explained honestly: conversation vs lead vs sale, what decides your cost, and Moksh's real results — 166 conversations at ₹3.37 each.",
  k:"Meta ads cost per lead in India, Facebook ads cost per lead, cost per messaging conversation, Meta ads budget India, lead generation cost"},
 {slug:"instagram-marketing-clinics-hospitals-india",t:"Instagram Marketing for Clinics and Hospitals in India: How to Turn Followers into Patient Enquiries",
  d:"Instagram marketing for clinics and hospitals in India: profile setup, content pillars, reels and Meta ads that turn followers into patient enquiries.",
  k:"instagram marketing for clinics and hospitals in India, clinic marketing, hospital marketing, doctor Instagram marketing, patient enquiries, healthcare social media"},
 {slug:"facebook-lead-ads-vs-whatsapp-ads-india",t:"Facebook Lead Ads vs Click-to-WhatsApp Ads: Which Brings Better Leads for Small Businesses in India?",
  d:"Facebook lead ads vs click to WhatsApp ads in India: lead quality, cost, follow-up speed and which format suits clinics, coaching, salons and local services.",
  k:"facebook lead ads vs click to whatsapp ads India, lead ads vs whatsapp ads, click to WhatsApp ads, Facebook instant forms, Meta lead generation India"},
  {slug:"restaurant-marketing-india-get-more-customers",t:"Restaurant Marketing in India: How to Get More Customers, Bookings and Orders",   d:"Restaurant marketing in India that fills tables: Instagram food content, Google Business Profile, WhatsApp bookings and local Meta ads — with a 30-day starter plan.",   k:"restaurant marketing in India, how to get more customers for restaurant, cafe marketing India, restaurant Instagram marketing, restaurant Google Business Profile, WhatsApp bookings restaurant"},
  {slug:"whatsapp-link-generator-create-chat-link-qr-code",t:"WhatsApp Link Generator: How to Create a WhatsApp Chat Link and QR Code for Your Business",   d:"WhatsApp link generator guide: create a wa.me chat link with pre-filled message and a QR code free, and place them on Instagram, Google, posters and menus.",   k:"WhatsApp link generator, create WhatsApp chat link, wa.me link generator, WhatsApp QR code generator, WhatsApp link for business, click to chat WhatsApp India"},
  {slug:"salon-marketing-india-get-more-bookings",t:"Salon Marketing in India: How to Get More Bookings, Walk-Ins and Repeat Clients",
   d:"Salon marketing in India that fills chairs: Instagram transformations, Google reviews, WhatsApp bookings and smart local offers — with a 30-day starter plan.",
   k:"salon marketing in India, how to get more clients for salon, salon Instagram marketing, beauty salon marketing, salon Google Business Profile, WhatsApp bookings salon"},
  {slug:"instagram-caption-generator-captions-that-get-comments",t:"Instagram Caption Generator: How to Write Captions That Get Comments, Saves and Enquiries",
   d:"Instagram caption generator guide: write captions that earn comments, saves and enquiries — hook, value, call to action and hashtags, with a free tool.",
   k:"Instagram caption generator, caption generator for Instagram, Instagram captions for business, caption and hashtag generator, how to write Instagram captions, captions that get comments"} 
];
function setMeta(selector,attr,value){
  var el=document.querySelector(selector);
  if(el)el.setAttribute(attr,value);
}
function updateSeo(meta,hash,type){
  document.title=meta.t;
  setMeta('meta[name="description"]',"content",meta.d);
  setMeta('meta[name="keywords"]',"content",meta.k);
  setMeta('meta[property="og:title"]',"content",meta.t);
  setMeta('meta[property="og:description"]',"content",meta.d);
  setMeta('meta[property="og:type"]',"content",type||"website");
  setMeta('meta[name="twitter:title"]',"content",meta.t);
  setMeta('meta[name="twitter:description"]',"content",meta.d);
  var canonical=hash?(SITE_URL+"#"+hash):SITE_URL;
  setMeta('link[rel="canonical"]',"href",canonical);
  setMeta('meta[property="og:url"]',"content",canonical);
  setMeta('meta[name="twitter:url"]',"content",canonical);
}
var burger=document.getElementById("burger"),mobileMenu=document.getElementById("mobileMenu");
function go(page){
  if(page==="meta-ads-yamunanagar")page="meta-ads";
  if(page==="social-media-marketing-yamunanagar")page="social-media-marketing";
  if(PAGES.indexOf(page)<0)page="home";
  PAGES.forEach(function(p){
    var el=document.getElementById("page-"+p);
    el.classList.toggle("active",p===page);
    el.setAttribute("aria-hidden",p===page?"false":"true");
  });
  var navPage=SERVICE_PAGES.indexOf(page)>=0?"services":page;
  document.querySelectorAll("[data-nav]").forEach(function(b){
    b.classList.toggle("active",b.getAttribute("data-nav")===navPage);
  });
  updateSeo(SEO[page],page==="home"?"":page,"website");
  if(page==="tips"&&typeof showTipsList==="function")showTipsList();
  mobileMenu.classList.remove("open");burger.classList.remove("open");burger.setAttribute("aria-expanded","false");burger.setAttribute("aria-label","Open menu");
  if(window.history&&history.replaceState)history.replaceState(null,"","#"+page);
  window.scrollTo({top:0,behavior:"instant"});
  requestAnimationFrame(function(){observeAll();revealNear()});
}
document.addEventListener("click",function(e){
  var t=e.target.closest("[data-nav]");
  if(t){e.preventDefault();go(t.getAttribute("data-nav"))}
});
burger.addEventListener("click",function(){
  var open=mobileMenu.classList.toggle("open");
  burger.classList.toggle("open",open);
  burger.setAttribute("aria-expanded",open?"true":"false");
  burger.setAttribute("aria-label",open?"Close menu":"Open menu");
});
var headerEl=document.querySelector("header");
function headerScroll(){headerEl.classList.toggle("scrolled",window.scrollY>10)}
window.addEventListener("scroll",headerScroll,{passive:true});
headerScroll();

/* ---------- reveal + counters + bars ---------- */
function revealEl(el){
  if(el.classList.contains("in"))return;
  el.classList.add("in");
  el.querySelectorAll("[data-count]").forEach(runCounter);
  if(el.hasAttribute("data-count"))runCounter(el);
  el.querySelectorAll(".bar i").forEach(function(b){b.style.width=b.getAttribute("data-w")+"%"});
  io.unobserve(el);
}
var io=new IntersectionObserver(function(entries){
  entries.forEach(function(en){if(en.isIntersecting)revealEl(en.target)});
},{threshold:.05,rootMargin:"0px 0px 140px 0px"});
function revealNear(){
  document.querySelectorAll(".page.active .rv:not(.in)").forEach(function(el){
    var r=el.getBoundingClientRect();
    if(r.top<window.innerHeight+140&&r.bottom>-140)revealEl(el);
  });
}
window.addEventListener("scroll",revealNear,{passive:true});
window.addEventListener("resize",revealNear);
setInterval(function(){
  document.querySelectorAll(".page.active .rv:not(.in)").forEach(revealEl);
},700);
function observeAll(){
  document.querySelectorAll(".page.active .rv:not(.in)").forEach(function(el){io.observe(el)});
  document.querySelectorAll(".page.active [data-count]").forEach(function(el){
    if(!el.dataset.done)io.observe(el.closest(".rv")||el);
  });
}
function runCounter(el){
  if(el.dataset.done)return;el.dataset.done="1";
  var target=parseFloat(el.getAttribute("data-count")),dec=parseInt(el.getAttribute("data-dec")||"0",10);
  el.textContent=target.toFixed(dec);
}

/* ---------- rotating hero word ---------- */
var words=["brands people trust.","customers on the phone.","the first name on Google.","growth you can measure."];
var wi=0,rot=document.getElementById("rotWord");
if(rot) setInterval(function(){
  rot.classList.add("out");
  setTimeout(function(){wi=(wi+1)%words.length;rot.textContent=words[wi];rot.classList.remove("out")},360);
},3400);


/* ---------- lightbox (poster image + reel video) ---------- */
var lb=document.getElementById("lightbox"),lbImg=document.getElementById("lbImg"),lbVideo=document.getElementById("lbVideo");
function stopLbVideo(){lbVideo.pause();lbVideo.removeAttribute("src");lbVideo.load();lbVideo.classList.remove("show")}
document.addEventListener("click",function(e){
  var v=e.target.closest("[data-video]");
  if(v){
    lbImg.style.display="none";lbImg.removeAttribute("src");
    var reelKey=v.getAttribute("data-video");
    lbVideo.removeAttribute("src");(function(k){function go(){lbVideo.src=window["__REEL_"+k]||"";var p=lbVideo.play();if(p&&p.catch)p.catch(function(){})}if(window["__REEL_"+k])go();else{var sc=document.createElement("script");sc.src="/assets/reel-"+k+".js";sc.onload=go;document.head.appendChild(sc)}})(reelKey);
    lbVideo.setAttribute("aria-label",v.getAttribute("data-title")||"Moksh Digital Agency reel");
    lbVideo.classList.add("show");lb.classList.add("open");
    var pr=lbVideo.play();if(pr&&pr.catch)pr.catch(function(){});
    return;
  }
  var img=e.target.closest(".zoomable");if(!img)return;
  stopLbVideo();lbImg.style.display="";
  lbImg.src=img.src;lbImg.alt=img.alt;lb.classList.add("open");
});
document.addEventListener("keydown",function(e){
  if((e.key==="Enter"||e.key===" ")&&e.target.matches&&e.target.matches("[data-video]")){
    e.preventDefault();e.target.click();
  }
});
function closeLb(){lb.classList.remove("open");lbImg.removeAttribute("src");stopLbVideo()}
document.getElementById("lbClose").addEventListener("click",closeLb);
lb.addEventListener("click",function(e){if(e.target===lb)closeLb()});
document.addEventListener("keydown",function(e){if(e.key==="Escape")closeLb()});

/* ---------- toast + copy + form ---------- */
var toast=document.getElementById("toast"),toastTimer;
function showToast(msg){
  toast.textContent=msg;toast.classList.add("show");
  clearTimeout(toastTimer);toastTimer=setTimeout(function(){toast.classList.remove("show")},3200);
}
function copyText(text,msg){
  if(navigator.clipboard&&navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(function(){showToast(msg)},function(){showToast(text)});
  }else{showToast(text)}
}
document.getElementById("copyEmail").addEventListener("click",function(){
  copyText("mokshdigitalagency@gmail.com","✅ Email copied: mokshdigitalagency@gmail.com");
});
function auditMessage(form){
  function val(sel){var el=form.querySelector(sel);return el?el.value.trim():""}
  var typeEl=form.querySelector(".a2-type.on");
  var name=val(".a2-name"),phone=val(".a2-phone"),ig=val(".a2-ig");
  var biz=val(".a2-biz"),svc=val(".a2-service"),msg=val(".a2-msg");
  var lines=["Hi Moksh Digital Agency, I want my FREE audit.",""];
  if(typeEl)lines.push("Business type: "+typeEl.getAttribute("data-type"));
  if(name)lines.push("Name: "+name);
  if(phone)lines.push("WhatsApp number: "+phone);
  if(ig)lines.push("Instagram: "+(ig.charAt(0)==="@"?ig:"@"+ig));
  if(biz)lines.push("Business: "+biz);
  if(svc)lines.push("Service: "+svc);
  if(msg)lines.push("","About my business: "+msg);
  return {name:name,phone:phone,text:lines.join("\n")};
}
function buildMessage(){
  return auditMessage(document.getElementById("contactAudit"));
}
document.getElementById("sendMail").addEventListener("click",function(){
  var m=buildMessage();
  if(!m.name){showToast("⚠️ Please enter your name first");document.getElementById("fName").focus();return}
  var subject="Free Audit Request — "+m.name+" (Moksh Digital Agency Website)";
  var a=document.createElement("a");
  a.href="mailto:mokshdigitalagency@gmail.com?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(m.text);
  document.body.appendChild(a);a.click();a.remove();
  showToast("✉️ Your email app is opening — just press Send");
});
document.getElementById("copyMsg").addEventListener("click",function(){
  var m=buildMessage();
  if(!m.name){showToast("⚠️ Please enter your name first");document.getElementById("fName").focus();return}
  copyText(m.text,"✅ Message copied — paste it in an Instagram DM or email");
});

/* ---------- WhatsApp ---------- */
var WA_NUMBER="917027690991";
var WA_TEXT="Hi Moksh Digital Agency, I want to grow my business. Please share details.";
if(WA_NUMBER){
  document.body.classList.add("wa-on");
  document.querySelectorAll("[data-wa]").forEach(function(a){
    a.href="https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent(WA_TEXT);
  });
  document.querySelectorAll("[data-wa-plan]").forEach(function(a){
    a.href="https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent("Hi Moksh Digital Agency, I am interested in the "+a.getAttribute("data-wa-plan")+". Please share the full details and final quote for my business.");
  });
  document.querySelectorAll("[data-wa-service]").forEach(function(a){
    a.href="https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent("Hi Moksh Digital Agency, I want to know more about your "+a.getAttribute("data-wa-service")+" service. Please share the details for my business.");
  });
  document.querySelectorAll("[data-wa-audit]").forEach(function(a){
    a.href="https://wa.me/"+WA_NUMBER+"?text="+encodeURIComponent("Hi Moksh Digital Agency, I want my FREE Instagram audit. Here is my profile link: ");
  });
  /* free-audit submit is handled by the 2-step form code below */
}

/* ---------- lead calculator ---------- */
(function(){
  var range=document.getElementById("calcRange"),amt=document.getElementById("calcAmt");
  if(!range||!amt)return;
  var conv=document.getElementById("calcConv"),rng=document.getElementById("calcRangeTxt"),
      perDay=document.getElementById("calcPerDay"),cta=document.getElementById("calcCta"),
      presets=document.querySelectorAll(".calc-presets button");
  function fmt(n){return n.toLocaleString("en-IN")}
  function update(budget,fromRange){
    budget=Math.max(3000,Math.min(100000,Math.round(budget)||3000));
    if(fromRange)amt.value=budget; else range.value=budget;
    var low=Math.floor(budget/4.16),high=Math.floor(budget/2.94);
    conv.textContent=fmt(low);
    rng.textContent=fmt(low)+"–"+fmt(high);
    perDay.textContent=fmt(Math.round(low/30));
    cta.href="https://wa.me/917027690991?text="+encodeURIComponent(
      "Hi Moksh Digital Agency, my monthly ad budget is ₹"+fmt(budget)+
      ". Your calculator estimates about "+fmt(low)+"–"+fmt(high)+
      " customer conversations. Please make my plan.");
    presets.forEach(function(b){b.classList.toggle("on",parseInt(b.getAttribute("data-budget"),10)===budget)});
  }
  range.addEventListener("input",function(){update(parseInt(range.value,10),true)});
  amt.addEventListener("input",function(){update(parseInt(amt.value,10),false)});
  amt.addEventListener("change",function(){update(parseInt(amt.value,10),true)});
  presets.forEach(function(b){b.addEventListener("click",function(){var v=parseInt(b.getAttribute("data-budget"),10);range.value=v;update(v,true)})});
  update(10000,true);
})();

/* ---------- free audit 2-step forms (home + contact) ---------- */
document.querySelectorAll("[data-audit2]").forEach(function(form){
  var err=form.querySelector(".a2-err"),prog=form.querySelector(".a2-prog .bar i"),
      progTxt=form.querySelector(".a2-prog-txt");
  function showErr(msg){if(err){err.textContent=msg;err.classList.add("show")}showToast("⚠️ "+msg)}
  function clearErr(){if(err)err.classList.remove("show")}
  function goStep(n){
    form.classList.toggle("step2",n===2);
    if(prog)prog.style.width=(n===2?"100%":"50%");
    if(progTxt)progTxt.textContent="Step "+n+" of 2";
    clearErr();
  }
  form.querySelectorAll(".a2-type").forEach(function(btn){
    btn.addEventListener("click",function(){
      form.querySelectorAll(".a2-type").forEach(function(b){b.classList.remove("on");b.setAttribute("aria-pressed","false")});
      btn.classList.add("on");btn.setAttribute("aria-pressed","true");clearErr();
    });
  });
  var next=form.querySelector(".a2-next");
  if(next)next.addEventListener("click",function(){
    if(!form.querySelector(".a2-type.on")){showErr("Please select your business type first.");return}
    goStep(2);
    var nameEl=form.querySelector(".a2-name");if(nameEl)nameEl.focus();
  });
  form.querySelectorAll(".a2-back").forEach(function(b){
    b.addEventListener("click",function(){goStep(1)});
  });
  form.addEventListener("submit",function(e){
    e.preventDefault();
    var m=auditMessage(form);
    if(!form.querySelector(".a2-type.on")){goStep(1);showErr("Please select your business type first.");return}
    if(!m.name){showErr("Please enter your name.");form.querySelector(".a2-name").focus();return}
    var digits=m.phone.replace(/\D/g,"");
    if(digits.length<10){showErr("Please enter a valid WhatsApp number.");form.querySelector(".a2-phone").focus();return}
    clearErr();
    window.open("https://wa.me/917027690991?text="+encodeURIComponent(m.text),"_blank","noopener");
    showToast("✅ Opening WhatsApp — just press Send for your free audit");
  });
});

/* ---------- portfolio filter ---------- */
document.addEventListener("click",function(e){
  var chip=e.target.closest("[data-filter]");if(!chip)return;
  document.querySelectorAll("[data-filter]").forEach(function(c){c.classList.toggle("active",c===chip)});
  var f=chip.getAttribute("data-filter");
  document.querySelectorAll("#gallery .work-item").forEach(function(item){
    var show=(f==="all"||item.getAttribute("data-cat")===f);
    item.classList.toggle("hide",!show);
    if(show){item.classList.remove("in");requestAnimationFrame(function(){item.classList.add("in")})}
  });
});

/* ---------- blogs: latest first ----------
   Blog cards are shown newest-first. The HTML is already in that order;
   this sort keeps it true automatically when a new blog card is added
   anywhere in the grid (date is read from the card itself, and for
   same-day blogs the later-added card (higher data-article-off) comes first). */
function sortBlogGrid(){
  var grid=document.getElementById("blogGrid");
  if(!grid)return;
  var months={Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11};
  var cards=Array.prototype.slice.call(grid.querySelectorAll(".blog-card"));
  function cardTime(c){
    var m=(c.textContent||"").match(/(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{4})/);
    return m?new Date(+m[3],months[m[2]],+m[1]).getTime():0;
  }
  cards.map(function(c,i){
      var off=parseInt(c.getAttribute("data-article-off"),10);
      return {c:c,t:cardTime(c),i:isNaN(off)?i:off};
    })
    .sort(function(a,b){return (b.t-a.t)||(b.i-a.i)})
    .forEach(function(x,pos){
      x.c.className=x.c.className.replace(/\brv-d\d\b/,"").replace(/\s+/g," ").trim()+" rv-d"+(pos%3);
      grid.appendChild(x.c);
    });
}
sortBlogGrid();

/* ---------- tips articles ---------- */
/* Article end sections — founder author box, related blogs and previous/next
   navigation. Built from the blog cards + each article's hero image, so a new
   blog added to the grid automatically gets all three sections. */
var WA_SVG='<svg width="19" height="19" viewBox="0 0 24 24" aria-hidden="true" style="flex:none"><path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2z"/><path fill="#128C7E" transform="translate(5.4 5.4) scale(0.55)" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>';
function blogCards(){
  return Array.prototype.map.call(document.querySelectorAll("#blogGrid [data-article]"),function(c){
    var i=parseInt(c.getAttribute("data-article"),10);
    var art=document.getElementById("article-"+i);
    var hero=art?art.querySelector(".art-hero img"):null;
    var meta=c.querySelector(".blog-meta"),read="3 min read";
    if(meta){Array.prototype.forEach.call(meta.querySelectorAll("span"),function(sp){if(sp.textContent.indexOf("min read")>=0)read=sp.textContent.replace("⏱","").trim()})}
    return {i:i,href:c.getAttribute("href"),read:read,
      title:c.querySelector("h3").textContent,
      cat:c.querySelector(".tag").textContent,
      img:hero?hero.getAttribute("src"):IMG.svcSocial,
      alt:hero?hero.getAttribute("alt"):"Moksh Digital Agency marketing tip"};
  });
}
function authorBoxHtml(){
  return '<section class="author-box" aria-label="About the author">'
   +'<div class="a-photo"><img src="'+IMG.founder+'" alt="Sagar Sharma, founder of Moksh Digital Agency" width="760" height="950" loading="lazy" decoding="async"></div>'
   +'<div class="a-body"><span class="a-lbl">Written by</span>'
   +'<h3>Sagar Sharma</h3><div class="a-role">Founder, Moksh Digital Agency</div>'
   +'<p class="a-bio">I started Moksh Digital Agency because good hospitals, clinics and businesses everywhere were falling behind for one reason only — a weak online identity. Today we run daily premium posters, reels and Meta ads for a pathology lab, a hospital and a gynecology &amp; fertility clinic, and every post goes live only after the client\'s approval.</p>'
   +'<div class="a-chips"><span><b>5.0★</b> Google rating</span><span><b>203</b> conversations at ₹4.00 each</span><span><b>7/7</b> days we post</span></div>'
   +'<div class="a-btns"><a href="#contact" class="btn btn-gold" data-nav="contact">Talk to Sagar →</a>'
   +'<a class="btn btn-line" href="https://www.instagram.com/mokshdigitalagency/" target="_blank" rel="noopener" aria-label="Moksh Digital Agency on Instagram">@mokshdigitalagency</a></div>'
   +'</div></section>';
}
function buildArticleExtras(){
  var cards=blogCards(),n=cards.length;
  cards.forEach(function(c,pos){
    var art=document.getElementById("article-"+c.i);
    if(!art||art.querySelector(".author-box"))return;
    var RELATED={6:[4,3,7],7:[5,1,6]};
    var rel=[];
    if(RELATED[c.i]){RELATED[c.i].forEach(function(ri){var f=cards.filter(function(x){return x.i===ri})[0];if(f)rel.push(f)})}
    else{for(var k=1;k<n&&rel.length<3;k++)rel.push(cards[(pos+k)%n])}
    var prev=cards[(pos-1+n)%n],next=cards[(pos+1)%n];
    var html=authorBoxHtml()
     +'<section class="art-sec" aria-label="Related blogs"><div class="art-sec-head"><span class="lbl">Keep Reading</span><h2>Related Blogs</h2><p>More practical tips from our daily work with businesses across India &amp; worldwide.</p></div><div class="rel-grid">'
     +rel.map(function(r){
        return '<a class="rel-card" href="'+r.href+'" data-article="'+r.i+'" aria-label="Read tip: '+esc(r.title)+'">'
         +'<img src="'+r.img+'" alt="'+esc(r.alt)+'" loading="lazy" decoding="async">'
         +'<span class="rc-body"><span class="tag">'+esc(r.cat)+'</span><h3>'+esc(r.title)+'</h3>'
         +'<span class="rc-meta"><span>⏱ '+esc(r.read)+'</span><span class="go">Read →</span></span></span></a>';
      }).join("")
     +'</div></section>'
     +'<nav class="pn-grid" aria-label="Previous and next blog">'
     +'<a class="pn-card pn-prev" href="'+prev.href+'" data-article="'+prev.i+'" rel="prev" aria-label="Previous blog: '+esc(prev.title)+'"><span class="pn-lbl">← Previous Blog</span><span class="pn-t">'+esc(prev.title)+'</span><span class="pn-cat">'+esc(prev.cat)+' · '+esc(prev.read)+'</span></a>'
     +'<a class="pn-card pn-next" href="'+next.href+'" data-article="'+next.i+'" rel="next" aria-label="Next blog: '+esc(next.title)+'"><span class="pn-lbl">Next Blog →</span><span class="pn-t">'+esc(next.title)+'</span><span class="pn-cat">'+esc(next.cat)+' · '+esc(next.read)+'</span></a>'
     +'</nav>';
    art.insertAdjacentHTML("beforeend",html);
  });
}
buildArticleExtras();
var readBar=document.getElementById("readProgress");
function updateReadBar(){
  if(!document.body.classList.contains("art-open"))return;
  var art=document.querySelector(".article.open");if(!art)return;
  var r=art.getBoundingClientRect(),total=r.height-window.innerHeight;
  var p=total>0?Math.min(1,Math.max(0,-r.top/total)):1;
  readBar.style.width=(p*100)+"%";
}
window.addEventListener("scroll",updateReadBar,{passive:true});
window.addEventListener("resize",updateReadBar);
function showTipsList(){
  document.querySelectorAll(".article").forEach(function(a){a.classList.remove("open")});
  document.getElementById("blogGrid").style.display="";
  document.body.classList.remove("art-open");readBar.style.width="0";
}
function openArticle(i){
  showTipsList();
  document.getElementById("blogGrid").style.display="none";
  document.getElementById("article-"+i).classList.add("open");
  document.body.classList.add("art-open");
  updateSeo(ARTICLE_SEO[i],"tips-"+ARTICLE_SEO[i].slug,"article");
  if(window.history&&history.replaceState)history.replaceState(null,"","#tips-"+ARTICLE_SEO[i].slug);
  window.scrollTo({top:0,behavior:"instant"});
}
document.addEventListener("click",function(e){
  var card=e.target.closest("[data-article]");
  if(card){e.preventDefault();openArticle(parseInt(card.getAttribute("data-article"),10));return}
  if(e.target.closest("[data-back-tips]")){
    showTipsList();updateSeo(SEO.tips,"tips","website");
    if(window.history&&history.replaceState)history.replaceState(null,"","#tips");
    window.scrollTo({top:0,behavior:"instant"});
  }
});

/* ---------- init (deep-link aware) ---------- */
function routeFromHash(){
  var h=(window.location.hash||"").replace(/^#/,"");
  if(h.indexOf("tips-")===0){
    go("tips");
    for(var i=0;i<ARTICLE_SEO.length;i++){
      if(ARTICLE_SEO[i].slug===h.slice(5)){openArticle(i);return}
    }
    return;
  }
  go(PAGES.indexOf(h)>=0?h:"home");
}
window.addEventListener("hashchange",routeFromHash);
routeFromHash();
observeAll();
})();
