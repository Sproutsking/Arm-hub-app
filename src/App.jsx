import React, { useState, useEffect, useRef } from "react";

/* ============================================================
   ARMY HUB — Command Platform
   Palette + type system lifted directly from the ARMY HUB
   marketing site (olive / brass / blood / bone / charcoal).
   ============================================================ */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Oswald:wght@300;400;500;600;700&family=Source+Sans+3:opsz,wght@6..72,400;6..72,500;6..72,600;6..72,700&family=JetBrains+Mono:wght@400;500;700&display=swap');

*,*::before,*::after{margin:0;padding:0;box-sizing:border-box;}

:root{
  --fd:'Oswald',sans-serif;
  --fb:'Source Sans 3',sans-serif;
  --fm:'JetBrains Mono',monospace;

  --ink:#0A0C08; --ink2:#0E1109; --ink3:#14170D;
  --olive-950:#171B0C; --olive-900:#1D2210; --olive-850:#242A13; --olive-800:#2A2E13;
  --olive-750:#333817; --olive-700:#3B421B; --olive-650:#454C1F; --olive-600:#4B5320;
  --olive-550:#556025; --olive-500:#5F6B2E; --olive-450:#71803A; --olive-400:#86974A;
  --olive-300:#A3B26B; --olive-200:#C4D094; --olive-100:#DEE4C0; --olive-50:#F1F4E8;

  --brass:#C9A227; --brass-bright:#E7C15A; --brass-dim:#8A6E1B;
  --blood:#7A1F1F; --blood-bright:#A5312F; --blood-l:rgba(122,31,31,.16);
  --bone:#EAE6D6; --bone-dim:#B9B6A4; --steel:#8A9182; --charcoal:#1C1A15;

  --hh:58px; --sw-desk:228px; --sw-tab:74px; --bn-h:64px;

  --bg:var(--ink); --bg-alt:#0E1109;
  --sf:#12160C; --sf2:#161B0E; --sf3:#1B2111; --sf4:#212814;
  --bd:rgba(234,230,214,.08); --bd2:rgba(234,230,214,.14); --bd3:rgba(234,230,214,.24); --bd4:rgba(234,230,214,.38);
  --t1:#F2EEDD; --t2:#D6D2BE; --t3:#B0AC96; --t4:#87856F; --t5:#5F5F4C; --t6:#3E4030;
  --ac:var(--brass); --ach:var(--brass-bright); --acl:var(--olive-500);
  --as:rgba(201,162,39,.08); --as2:rgba(201,162,39,.15); --as3:rgba(201,162,39,.24);
  --olv:var(--olive-500); --olv-l:rgba(95,107,46,.16); --olv-l2:rgba(95,107,46,.26);

  --s1:0 1px 2px rgba(0,0,0,.3),0 1px 4px rgba(0,0,0,.25);
  --s2:0 2px 10px rgba(0,0,0,.36),0 1px 3px rgba(0,0,0,.3);
  --s3:0 6px 20px rgba(0,0,0,.42),0 2px 8px rgba(0,0,0,.3);
  --s4:0 10px 34px rgba(0,0,0,.5),0 4px 14px rgba(0,0,0,.34);
  --s5:0 20px 54px rgba(0,0,0,.6),0 8px 22px rgba(0,0,0,.4);

  --r6:6px;--r8:8px;--r10:10px;--r12:12px;--r14:14px;--r16:16px;--r18:18px;--r20:20px;--r24:24px;--rf:9999px;
}

[data-theme=light]{
  --bg:#EDE8D8; --bg-alt:#E2DBC2;
  --sf:#F8F5EA; --sf2:#F1ECDA; --sf3:#E8E1C8; --sf4:#DDD4B7;
  --bd:rgba(28,26,21,.10); --bd2:rgba(28,26,21,.16); --bd3:rgba(28,26,21,.28); --bd4:rgba(28,26,21,.42);
  --t1:#181611; --t2:#332F24; --t3:#57523F; --t4:#7C7660; --t5:#9E987F; --t6:#BFB99C;
  --ac:var(--brass-dim); --ach:var(--brass); --acl:var(--olive-600);
  --as:rgba(75,83,32,.07); --as2:rgba(75,83,32,.13); --as3:rgba(75,83,32,.20);
  --olv:var(--olive-600); --olv-l:rgba(75,83,32,.10); --olv-l2:rgba(75,83,32,.18);
  --s1:0 1px 2px rgba(28,26,21,.06),0 1px 4px rgba(28,26,21,.05);
  --s2:0 2px 8px rgba(28,26,21,.08),0 1px 3px rgba(28,26,21,.05);
  --s3:0 4px 16px rgba(28,26,21,.10),0 2px 6px rgba(28,26,21,.06);
  --s4:0 8px 30px rgba(28,26,21,.14),0 4px 12px rgba(28,26,21,.07);
  --s5:0 18px 48px rgba(28,26,21,.18),0 8px 20px rgba(28,26,21,.09);
}

html,body,#root{height:100%;height:100dvh;font-family:var(--fb);background:var(--bg);color:var(--t1);font-size:13px;line-height:1.5;-webkit-font-smoothing:antialiased;overflow:hidden;}
* {scrollbar-width:none !important;}
*::-webkit-scrollbar{display:none !important;}
h1,h2,h3,.disp{font-family:var(--fd);letter-spacing:.02em;text-transform:uppercase;}
.mono{font-family:var(--fm);}
button{font-family:inherit;cursor:pointer;}

/* topo/grain texture, matches the marketing site */
.texture-fx{position:fixed;inset:0;pointer-events:none;z-index:0;opacity:.5;
  background:
   repeating-linear-gradient(118deg, rgba(255,255,255,.025) 0 1px, transparent 1px 58px),
   radial-gradient(ellipse at 15% -10%, rgba(75,83,32,.35), transparent 55%),
   radial-gradient(ellipse at 100% 10%, rgba(122,31,31,.16), transparent 45%);
}
[data-theme=light] .texture-fx{opacity:.35;
  background:
   repeating-linear-gradient(118deg, rgba(75,83,32,.045) 0 1px, transparent 1px 58px),
   radial-gradient(ellipse at 15% -10%, rgba(75,83,32,.16), transparent 55%),
   radial-gradient(ellipse at 100% 10%, rgba(122,31,31,.10), transparent 45%);
}

/* photography treatment for real photos — tactical duotone */
.mil-photo{position:relative;overflow:hidden;background:var(--sf3);}
.mil-photo img{width:100%;height:100%;object-fit:cover;display:block;
  filter:grayscale(.35) sepia(.4) hue-rotate(52deg) saturate(1.5) contrast(1.08) brightness(.92);}
.mil-photo::after{content:'';position:absolute;inset:0;
  background:linear-gradient(180deg,rgba(10,12,8,.05),rgba(10,12,8,.55)),
  linear-gradient(100deg,rgba(75,83,32,.3),transparent 60%);}
[data-theme=light] .mil-photo img{filter:grayscale(.25) sepia(.3) hue-rotate(52deg) saturate(1.3) contrast(1.05) brightness(1.02);}

/* ===================== LAYOUT ===================== */
.shell{display:grid;grid-template-rows:var(--hh) 1fr;grid-template-columns:var(--sw-desk) 1fr;grid-template-areas:"hd hd" "sb main";height:100vh;height:100dvh;overflow:hidden;}
@media(max-width:1024px) and (min-width:601px){.shell{grid-template-columns:var(--sw-tab) 1fr;}}
@media(max-width:600px){.shell{grid-template-columns:1fr;grid-template-rows:var(--hh) 1fr auto;grid-template-areas:"hd" "main" "sb";}}

/* ===================== HEADER ===================== */
.root-hd{grid-area:hd;height:var(--hh);background:var(--sf);border-bottom:1px solid var(--bd);display:flex;align-items:center;padding:0 14px;gap:10px;position:sticky;top:0;z-index:300;}
.hd-left{display:flex;align-items:center;gap:10px;flex:1;}
.hd-brand{display:flex;align-items:center;gap:9px;}
.hd-brand-mark{width:28px;height:28px;border-radius:6px;background:linear-gradient(150deg,var(--olive-700),var(--olive-500));display:flex;align-items:center;justify-content:center;border:1px solid var(--bd3);box-shadow:0 0 0 1px rgba(0,0,0,.2) inset;flex-shrink:0;}
.hd-brand-mark svg{width:15px;height:15px;color:var(--brass-bright);}
.hd-brand-name{font-family:var(--fd);font-size:14px;font-weight:700;letter-spacing:.1em;color:var(--t1);white-space:nowrap;}
.hd-brand-name b{color:var(--brass);}
.hd-center{position:absolute;left:50%;transform:translateX(-50%);font-family:var(--fd);font-size:12.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--t3);white-space:nowrap;pointer-events:none;}
.hd-right{display:flex;align-items:center;gap:3px;margin-left:auto;}

.profile-wrap{position:relative;}
.profile-btn{width:34px;height:34px;border-radius:var(--r8);background:linear-gradient(150deg,var(--olive-600),var(--olive-450));color:#fff;font-family:var(--fd);font-size:11px;font-weight:800;border:1px solid var(--brass-dim);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .2s;flex-shrink:0;box-shadow:0 0 0 2px var(--as3),0 2px 8px rgba(0,0,0,.3);}
.profile-btn:hover{transform:scale(1.06);}
.profile-dd{position:absolute;top:calc(100% + 10px);left:0;width:250px;background:color-mix(in srgb, var(--sf) 80%, transparent);backdrop-filter:blur(20px) saturate(150%);-webkit-backdrop-filter:blur(20px) saturate(150%);border:1px solid var(--bd2);border-radius:var(--r16);box-shadow:var(--s5);overflow:hidden;z-index:500;animation:ddIn .18s cubic-bezier(.2,0,.2,1);}
@keyframes ddIn{from{opacity:0;transform:translateY(-8px) scale(.97);}to{opacity:1;transform:none;}}
.dd-head{padding:14px 16px;background:rgba(255,255,255,.02);border-bottom:1px solid var(--bd);}
.dd-av{width:40px;height:40px;border-radius:var(--r8);background:linear-gradient(150deg,var(--olive-600),var(--olive-400));color:#fff;font-family:var(--fd);font-size:14px;font-weight:800;display:flex;align-items:center;justify-content:center;margin-bottom:8px;border:1px solid var(--brass-dim);}
.dd-name{font-family:var(--fd);font-size:13.5px;font-weight:700;color:var(--t1);}
.dd-rank{font-size:10.5px;color:var(--brass);font-weight:700;letter-spacing:.06em;text-transform:uppercase;margin-top:1px;}
.dd-sect{padding:5px;}
.dd-item{display:flex;align-items:center;gap:10px;padding:9px 11px;border-radius:var(--r10);border:none;background:transparent;color:var(--t2);font-family:var(--fb);font-size:12.5px;font-weight:500;width:100%;text-align:left;cursor:pointer;transition:all .12s;}
.dd-item:hover{background:var(--as);color:var(--ach);}
.dd-item.danger{color:var(--blood-bright);}
.dd-item.danger:hover{background:var(--blood-l);}
.dd-ico{width:22px;height:22px;display:flex;align-items:center;justify-content:center;color:var(--t3);flex-shrink:0;transition:color .12s;}
.dd-ico svg{width:15px;height:15px;}
.dd-item:hover .dd-ico{color:var(--ach);}
.dd-div{height:1px;background:var(--bd);margin:2px 5px;}
.dd-theme-row{display:flex;align-items:center;justify-content:space-between;padding:9px 11px;border-radius:var(--r10);}
.dd-theme-lbl{display:flex;align-items:center;gap:10px;font-size:12.5px;font-weight:500;color:var(--t2);}

.tog{width:42px;height:24px;border-radius:var(--rf);border:none;cursor:pointer;position:relative;transition:background .2s;flex-shrink:0;}
.tog.on{background:var(--acl);}
.tog.off{background:var(--bd3);}
.tog-k{position:absolute;top:3px;width:18px;height:18px;border-radius:var(--rf);background:var(--brass-bright);transition:left .2s cubic-bezier(.4,0,.2,1);box-shadow:0 1px 4px rgba(0,0,0,.3);}
.tog.on .tog-k{left:21px;}
.tog.off .tog-k{left:3px;background:var(--t4);}

.hd-btn{width:34px;height:34px;border-radius:var(--r10);border:none;background:transparent;color:var(--t4);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .15s;position:relative;flex-shrink:0;}
.hd-btn svg{width:17px;height:17px;}
.hd-btn:hover{background:var(--as);color:var(--ach);}
.hd-btn .dot{position:absolute;top:6px;right:6px;width:7px;height:7px;background:var(--blood-bright);border-radius:var(--rf);border:1.5px solid var(--sf);}

/* Alert dropdown (header) */
.alert-dd{position:absolute;top:calc(100% + 10px);right:0;width:360px;max-width:calc(100vw - 20px);background:color-mix(in srgb, var(--sf) 85%, transparent);backdrop-filter:blur(22px) saturate(160%);-webkit-backdrop-filter:blur(22px) saturate(160%);border:1px solid var(--bd2);border-radius:var(--r18);box-shadow:var(--s5);overflow:hidden;z-index:500;animation:ddIn .18s cubic-bezier(.2,0,.2,1);}
.alert-dd-hd{display:flex;align-items:center;justify-content:space-between;padding:13px 15px;border-bottom:1px solid var(--bd);background:linear-gradient(120deg,var(--olive-800),transparent);}
.alert-dd-title{font-family:var(--fd);font-size:13px;font-weight:700;letter-spacing:.06em;color:var(--t1);text-transform:uppercase;}
.alert-dd-mark{font-size:10.5px;color:var(--ac);font-weight:700;cursor:pointer;}
.alert-dd-mark:hover{color:var(--ach);}
.alert-dd-body{max-height:400px;overflow-y:auto;}
.alert-dd-empty{padding:30px 15px;text-align:center;font-size:12px;color:var(--t4);}
.alert-dd-group-lbl{font-size:9.5px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--t5);padding:10px 15px 5px;}
.alert-item{display:flex;gap:10px;padding:9px 15px;cursor:pointer;transition:background .12s;border-left:2px solid transparent;}
.alert-item:hover{background:var(--as);}
.alert-item.unread{border-left-color:var(--ac);background:var(--as);}
.alert-item-ico{width:32px;height:32px;border-radius:var(--r8);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;background:var(--sf3);border:1px solid var(--bd);}
.alert-item-txt{flex:1;min-width:0;}
.alert-item-t{font-size:12px;font-weight:600;color:var(--t1);line-height:1.4;}
.alert-item-s{font-size:11px;color:var(--t4);margin-top:1px;line-height:1.4;}
.alert-item-time{font-size:9.5px;color:var(--t5);margin-top:3px;}
.alert-dd-foot{padding:10px;border-top:1px solid var(--bd);}

/* Alert center (full page) */
.alert-page-list{display:flex;flex-direction:column;gap:10px;}
.alert-card{display:flex;align-items:flex-start;gap:13px;padding:15px 16px;background:var(--sf);border:1px solid var(--bd2);border-radius:var(--r16);transition:all .15s;cursor:pointer;position:relative;box-shadow:var(--s1);overflow:hidden;}
.alert-card:hover{border-color:var(--ac);box-shadow:var(--s2);transform:translateY(-1px);}
.alert-card.unread{border-color:var(--as3);background:var(--as);}
.alert-card.unread::before{content:'';position:absolute;top:0;left:0;bottom:0;width:3px;background:var(--ac);}
.alert-card-ico{width:40px;height:40px;border-radius:var(--rf);background:var(--sf3);border:1px solid var(--bd);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;}
.alert-card-info{flex:1;min-width:0;display:flex;flex-direction:column;gap:3px;}
.alert-card-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;}
.alert-card-title{font-size:13px;font-weight:700;color:var(--t1);line-height:1.4;}
.alert-card-body{font-size:11.5px;color:var(--t3);line-height:1.6;}
.alert-card-time{font-size:10px;color:var(--t5);white-space:nowrap;flex-shrink:0;margin-top:1px;}
.alert-card-dot{width:8px;height:8px;border-radius:var(--rf);background:var(--ac);flex-shrink:0;margin-top:5px;box-shadow:0 0 0 3px var(--as2);}

/* ===================== SIDEBAR ===================== */
.sidebar{grid-area:sb;background:var(--sf);border-right:1px solid var(--bd);display:flex;flex-direction:column;padding:12px 8px;overflow-y:auto;}
.nav-lbl{font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--t5);padding:8px 12px 4px;}
.nav-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:var(--r10);cursor:pointer;border:none;background:transparent;color:var(--t3);font-family:var(--fb);font-size:12.5px;font-weight:600;width:100%;text-align:left;transition:all .15s;margin-bottom:2px;position:relative;}
.nav-item svg{width:16px;height:16px;flex-shrink:0;opacity:.7;transition:opacity .15s;}
.nav-ico-wrap{display:contents;}
.nav-item:hover{background:var(--as);color:var(--ach);}
.nav-item:hover svg{opacity:1;}
.nav-item.on{background:linear-gradient(120deg,var(--olive-650),var(--olive-500));color:#fff;box-shadow:0 2px 10px rgba(0,0,0,.3), inset 0 0 0 1px var(--brass-dim);}
.nav-item.on svg{opacity:1;color:var(--brass-bright);}
.nav-badge{margin-left:auto;min-width:17px;height:17px;padding:0 4px;background:var(--blood-bright);color:#fff;font-size:9px;font-weight:700;border-radius:var(--rf);display:flex;align-items:center;justify-content:center;}
.nav-item.on .nav-badge{background:rgba(0,0,0,.28);}
.nav-item-sub{font-size:9px;font-weight:500;color:var(--t5);text-transform:none;letter-spacing:0;}
.nav-item.on .nav-item-sub{color:rgba(255,255,255,.65);}
.nav-item-text-wrap{display:flex;flex-direction:column;gap:1px;}
.nav-spacer{flex:1;}
.nav-div{height:1px;background:var(--bd);margin:8px 4px;}

@media(max-width:1024px) and (min-width:601px){
  .sidebar{padding:8px 6px;align-items:center;}
  .nav-lbl{display:none;}
  .nav-item{flex-direction:column;gap:3px;padding:9px 4px;font-size:9.5px;align-items:center;text-align:center;}
  .nav-item svg{width:18px;height:18px;}
  .nav-item-sub{display:none;}
  .nav-badge{position:absolute;top:3px;right:6px;margin:0;}
}
@media(max-width:600px){
  .sidebar{flex-direction:row;align-items:center;height:auto;border-right:none;justify-content:space-around;position:relative;z-index:50;margin:0;padding:7px 4px calc(7px + env(safe-area-inset-bottom));background:color-mix(in srgb, var(--sf) 94%, transparent);backdrop-filter:blur(22px) saturate(180%);border:1px solid var(--bd2);border-bottom:none;border-radius:var(--r20) var(--r20) 0 0;box-shadow:0 -4px 24px rgba(0,0,0,.4);width:100%;}
  .nav-lbl,.nav-div,.nav-spacer{display:none !important;}
  .nav-item{flex-direction:column;gap:3px;padding:7px 3px 6px;font-size:9px;flex:1;border-radius:var(--r14);align-items:center;margin-bottom:0;min-width:0;max-width:76px;background:transparent !important;box-shadow:none !important;}
  .nav-item svg{width:19px;height:19px;opacity:.5;}
  .nav-item-sub{display:none;}
  .nav-item.on svg{opacity:1;color:#fff;}
  .nav-item.on{color:var(--ac);font-weight:800;}
  .nav-ico-wrap{width:34px;height:25px;border-radius:var(--r10);display:flex;align-items:center;justify-content:center;transition:all .2s;}
  .nav-item.on .nav-ico-wrap{background:linear-gradient(150deg,var(--olive-600),var(--olive-450));box-shadow:0 4px 12px var(--as3);}
  .nav-badge{position:absolute;top:1px;right:calc(50% - 24px);margin:0;min-width:14px;height:14px;font-size:7.5px;z-index:2;}
}

/* ===================== MAIN ===================== */
.main{grid-area:main;display:flex;flex-direction:column;overflow:hidden;background:var(--bg);}
.warning-banner{position:fixed;top:14px;left:50%;transform:translateX(-50%);width:min(92vw, 900px);min-height:100px;padding:14px 18px;border-radius:20px;z-index:1200;display:flex;align-items:center;gap:14px;overflow:hidden;pointer-events:none;
  background:linear-gradient(135deg, rgba(88,10,10,.96), rgba(164,18,18,.92));
  border:1px solid rgba(255,126,126,.32); box-shadow:0 0 0 1px rgba(255,255,255,.04) inset, 0 18px 45px rgba(0,0,0,.4), 0 0 50px rgba(255,72,72,.16);
  backdrop-filter:blur(16px) saturate(140%); -webkit-backdrop-filter:blur(16px) saturate(140%);
}
.warning-banner::before{content:'';position:absolute;inset:0;background:linear-gradient(120deg, transparent 0%, rgba(255,255,255,.10) 45%, transparent 100%);transform:translateX(-100%);animation:warningSweep 3.4s linear infinite;}
.warning-banner::after{content:'';position:absolute;inset:-1px;border-radius:inherit;box-shadow:0 0 24px rgba(255,85,85,.24);pointer-events:none;}
.warning-icon{position:relative;z-index:2;width:54px;height:54px;border-radius:14px;display:grid;place-items:center;font-size:24px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18);box-shadow:0 0 18px rgba(255,92,92,.16);flex-shrink:0;}
.warning-copy{position:relative;z-index:2;display:flex;flex-direction:column;gap:3px;min-width:0;}
.warning-pill{display:inline-flex;align-items:center;gap:6px;width:fit-content;padding:4px 8px;border-radius:999px;background:rgba(255,255,255,.14);color:#ffe2e2;font-size:10px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;}
.warning-title{font-family:var(--fd);font-size:17px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#fff4f4;line-height:1.1;}
.warning-text{font-size:13px;color:#ffdede;line-height:1.55;}
@keyframes warningSweep{to{transform:translateX(100%)}}
@media(max-width:600px){.warning-banner{top:10px;min-height:auto;padding:12px 14px;gap:10px;}.warning-icon{width:44px;height:44px;font-size:20px;}.warning-title{font-size:15px;}.warning-text{font-size:12px;}}
.detail-overlay{position:fixed;inset:0;z-index:850;background:var(--bg);animation:slideInDetail .22s cubic-bezier(.2,0,.2,1);}
@keyframes slideInDetail{from{opacity:0;transform:translateX(16px);}to{opacity:1;transform:none;}}
.sub-hd{height:46px;background:var(--sf);border-bottom:1px solid var(--bd);display:flex;align-items:center;padding:0 6px;gap:2px;flex-shrink:0;overflow-x:auto;}
.sub-tab{display:flex;align-items:center;gap:6px;padding:6px 13px;border-radius:var(--r10);border:none;background:transparent;color:var(--t4);font-family:var(--fb);font-size:12px;font-weight:600;cursor:pointer;transition:all .15s;white-space:nowrap;flex-shrink:0;}
.sub-tab svg{width:13px;height:13px;}
.sub-tab:hover{background:var(--as);color:var(--ach);}
.sub-tab.on{background:var(--as2);color:var(--ach);font-weight:700;}
.sub-hd-sp{flex:1;}
.scroll{flex:1;overflow-y:auto;padding:16px;}

/* ===================== BUTTONS / FIELDS ===================== */
.btn{display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:8px 15px;border-radius:var(--r10);border:none;font-family:var(--fb);font-size:12px;font-weight:700;letter-spacing:.01em;cursor:pointer;transition:all .15s;white-space:nowrap;}
.btn:active{transform:scale(.97);}
.btn svg{width:13px;height:13px;}
.btn-sm{padding:5px 11px;font-size:11px;}
.btn-sm svg{width:11px;height:11px;}
.btn-lg{padding:11px 22px;font-size:13px;border-radius:var(--r12);}
.btn-lg svg{width:15px;height:15px;}
.btn-full{width:100%;}
.btn-p{background:linear-gradient(120deg,var(--olive-600),var(--olive-450));color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.3), inset 0 0 0 1px var(--brass-dim);}
.btn-p:hover{background:linear-gradient(120deg,var(--olive-550),var(--olive-400));box-shadow:0 4px 14px rgba(0,0,0,.35), inset 0 0 0 1px var(--brass);}
.btn-p:disabled{opacity:.4;cursor:not-allowed;transform:none;box-shadow:none;}
.btn-brass{background:linear-gradient(120deg,var(--brass),var(--brass-bright));color:var(--ink);box-shadow:0 2px 8px rgba(0,0,0,.25);}
.btn-brass:hover{filter:brightness(1.06);}
.btn-g{background:transparent;color:var(--t3);border:1px solid var(--bd2);}
.btn-g:hover{background:var(--as);color:var(--ach);border-color:var(--ac);}
.btn-d{background:var(--blood-l);color:var(--blood-bright);border:1px solid rgba(165,49,47,.22);}
.btn-d:hover{background:var(--blood-bright);color:#fff;}
.ib{width:32px;height:32px;border:none;background:transparent;color:var(--t4);border-radius:var(--r8);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .15s;}
.ib svg{width:15px;height:15px;}
.ib:hover{background:var(--as);color:var(--ach);}
.ib.active-bell{color:var(--ac);}

.badge{display:inline-flex;align-items:center;gap:3px;padding:2px 8px;border-radius:var(--rf);font-size:10px;font-weight:700;}
.b-g{background:var(--olv-l);color:var(--olive-300);}
[data-theme=light] .b-g{color:var(--olive-600);}
.b-brass{background:rgba(201,162,39,.14);color:var(--brass-bright);}
[data-theme=light] .b-brass{color:var(--brass-dim);}
.b-blood{background:rgba(165,49,47,.14);color:var(--blood-bright);}
.b-muted{background:var(--sf3);color:var(--t4);border:1px solid var(--bd);}
.b-steel{background:rgba(138,145,130,.14);color:var(--steel);}

.card{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r16);box-shadow:var(--s1);}
.card-p{padding:16px;}
.field{width:100%;padding:10px 13px;border:1px solid var(--bd2);border-radius:var(--r10);background:var(--sf2);color:var(--t1);font-family:var(--fb);font-size:12.5px;outline:none;transition:border-color .15s,box-shadow .15s;}
.field::placeholder{color:var(--t5);}
.field:focus{border-color:var(--ac);box-shadow:0 0 0 3px var(--as);}
.textarea{resize:vertical;min-height:80px;}
.label{display:block;font-size:10.5px;font-weight:700;color:var(--t3);text-transform:uppercase;letter-spacing:.05em;margin-bottom:5px;}
.form-g{margin-bottom:12px;}
.form-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
@media(max-width:500px){.form-row{grid-template-columns:1fr;}}

.sbar{display:flex;align-items:center;gap:8px;padding:0 12px;background:var(--sf2);border:1px solid var(--bd2);border-radius:var(--r10);height:36px;}
.sbar:focus-within{border-color:var(--ac);box-shadow:0 0 0 3px var(--as);background:var(--sf);}
.sbar svg{width:14px;height:14px;color:var(--t4);flex-shrink:0;}
.sbar input{flex:1;border:none;background:transparent;outline:none;font-family:var(--fb);font-size:12.5px;color:var(--t1);}
.sbar input::placeholder{color:var(--t5);}

.pt{height:6px;background:var(--sf3);border-radius:var(--rf);overflow:hidden;border:1px solid var(--bd);}
.pf{height:100%;background:linear-gradient(90deg,var(--olive-500),var(--brass));border-radius:var(--rf);transition:width .6s;}
.div{height:1px;background:var(--bd);margin:12px 0;}

.overlay{position:fixed;inset:0;background:rgba(6,8,4,.68);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);z-index:900;display:flex;align-items:center;justify-content:center;padding:16px;animation:fIn .2s ease;}
@keyframes fIn{from{opacity:0;}to{opacity:1;}}
.mbox{background:var(--sf);border-radius:var(--r24);border:1px solid var(--bd2);box-shadow:var(--s5);width:100%;max-width:480px;max-height:90vh;overflow-y:auto;animation:mIn .22s cubic-bezier(.2,0,.2,1);}
.mbox-wide{max-width:780px;}
.mbox-lg{max-width:640px;}
@keyframes mIn{from{opacity:0;transform:translateY(18px) scale(.97);}to{opacity:1;transform:none;}}
@media(max-width:600px){
  .overlay.mob-sheet{padding:0;align-items:flex-end;}
  .overlay.mob-sheet .mbox{border-radius:var(--r24) var(--r24) 0 0;max-height:92vh;max-width:100%;width:100%;animation:slideUp .25s cubic-bezier(.2,0,.2,1);}
  @keyframes slideUp{from{transform:translateY(100%);}to{transform:none;}}
}
.mhd{display:flex;align-items:center;justify-content:space-between;padding:16px 20px;border-bottom:1px solid var(--bd);position:sticky;top:0;background:var(--sf);z-index:5;border-radius:var(--r24) var(--r24) 0 0;}
.mt{font-family:var(--fd);font-size:14.5px;font-weight:700;color:var(--t1);letter-spacing:.02em;text-transform:uppercase;}
.mbody{padding:20px;}
.mfoot{padding:14px 20px;border-top:1px solid var(--bd);display:flex;gap:8px;justify-content:flex-end;position:sticky;bottom:0;background:var(--sf);}

.toast-area{position:fixed;bottom:80px;right:16px;z-index:2000;display:flex;flex-direction:column;gap:6px;pointer-events:none;}
@media(min-width:601px){.toast-area{bottom:16px;}}
.toast{background:var(--sf);border:1px solid var(--bd2);border-radius:var(--r14);box-shadow:var(--s4);padding:10px 14px;display:flex;align-items:center;gap:10px;font-size:12.5px;font-weight:600;color:var(--t1);pointer-events:all;max-width:300px;animation:mIn .2s ease;}
.toast.ok{border-left:3px solid var(--olive-450);}
.toast.err{border-left:3px solid var(--blood-bright);}
.toast.info{border-left:3px solid var(--steel);}

.notice{padding:10px 13px;border-radius:var(--r10);font-size:12px;display:flex;gap:9px;align-items:flex-start;margin-bottom:12px;line-height:1.55;border:1px solid;}
.notice svg{width:13px;height:13px;flex-shrink:0;margin-top:1px;}
.ni{background:rgba(138,145,130,.10);color:var(--steel);border-color:rgba(138,145,130,.2);}
.nok{background:var(--olv-l);color:var(--olive-300);border-color:var(--bd);}
[data-theme=light] .nok{color:var(--olive-600);}
.nw{background:rgba(201,162,39,.10);color:var(--brass);border-color:rgba(201,162,39,.24);}

.av{border-radius:var(--r8);display:flex;align-items:center;justify-content:center;font-family:var(--fd);font-weight:800;flex-shrink:0;position:relative;overflow:hidden;}
.av-xl{width:54px;height:54px;font-size:18px;border-radius:var(--r10);}
.av-lg{width:42px;height:42px;font-size:14px;border-radius:var(--r10);}
.av-md{width:34px;height:34px;font-size:12px;}
.av-sm{width:27px;height:27px;font-size:10px;}
.av-c{background:var(--as2);color:var(--ac);border:1px solid var(--bd2);}
.av-g{background:linear-gradient(150deg,var(--olive-600),var(--olive-400));color:#fff;border:1px solid var(--brass-dim);}
.av-img{width:100%;height:100%;object-fit:cover;filter:grayscale(.3) sepia(.35) hue-rotate(52deg) saturate(1.4) contrast(1.05);}

.rank-chip{display:inline-flex;align-items:center;gap:4px;font-family:var(--fm);font-size:9.5px;font-weight:700;letter-spacing:.05em;color:var(--brass);text-transform:uppercase;}
.rank-chip svg{width:10px;height:10px;}

.stat-row{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-bottom:14px;}
.stat-tile{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r14);padding:16px 13px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;transition:all .2s;}
.stat-tile:hover{border-color:var(--bd2);box-shadow:var(--s2);transform:translateY(-1px);}
.stat-ico{width:36px;height:36px;border-radius:var(--rf);background:var(--as);display:flex;align-items:center;justify-content:center;color:var(--ac);margin-bottom:9px;font-size:16px;}
.stat-ico svg{width:16px;height:16px;}
.stat-v{font-family:var(--fd);font-size:21px;font-weight:800;color:var(--t1);line-height:1;}
.stat-l{font-size:10px;color:var(--t4);font-weight:600;margin-top:4px;letter-spacing:.05em;text-transform:uppercase;}

.chip{display:inline-flex;align-items:center;gap:4px;padding:4px 11px;border:1px solid var(--bd2);border-radius:var(--rf);font-size:11.5px;font-weight:600;color:var(--t4);background:var(--sf);cursor:pointer;transition:all .15s;}
.chip:hover,.chip.on{background:var(--as);border-color:var(--ac);color:var(--ach);}
.chip-row{display:flex;flex-wrap:wrap;gap:5px;margin-bottom:12px;}

.fbar{display:flex;align-items:center;gap:8px;margin-bottom:12px;flex-wrap:wrap;}
.fbar .sbar{flex:1;min-width:150px;}
.filter-dd-anchor{position:relative;flex-shrink:0;}
.filter-dd{position:absolute;top:calc(100% + 6px);right:0;width:170px;z-index:150;background:color-mix(in srgb, var(--sf) 94%, transparent);backdrop-filter:blur(18px) saturate(170%);border:1px solid var(--bd2);border-radius:var(--r14);box-shadow:var(--s4);overflow:hidden;animation:ddIn .16s ease;padding:5px;}
.filter-dd-item{display:flex;align-items:center;gap:8px;padding:9px 11px;border:none;background:transparent;color:var(--t2);font-family:var(--fb);font-size:12.5px;font-weight:500;width:100%;text-align:left;cursor:pointer;border-radius:var(--r10);transition:all .12s;}
.filter-dd-item:hover{background:var(--as);color:var(--ach);}
.filter-dd-item.on{color:var(--ach);font-weight:700;background:var(--as);}
.filter-dd-item svg{width:13px;height:13px;flex-shrink:0;}

.empty{display:flex;flex-direction:column;align-items:center;padding:48px 20px;text-align:center;gap:6px;}
.empty-ico{font-size:38px;opacity:.3;margin-bottom:4px;}
.empty-t{font-size:13px;font-weight:700;color:var(--t3);font-family:var(--fd);text-transform:uppercase;letter-spacing:.04em;}
.empty-s{font-size:11.5px;color:var(--t4);}

.sh{font-family:var(--fd);font-size:15.5px;font-weight:700;color:var(--t1);margin-bottom:10px;text-transform:uppercase;letter-spacing:.03em;}
.subsh{font-size:12px;color:var(--t4);margin-bottom:14px;line-height:1.6;}
.pi{display:flex;justify-content:space-between;font-size:10.5px;color:var(--t4);margin-bottom:4px;}

/* ===================== FEED (Command / Sitrep) ===================== */
.post-feed{display:flex;flex-direction:column;gap:10px;container-type:inline-size;container-name:postfeed;}
.post-card{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r16);padding:15px;transition:all .2s;position:relative;}
.post-card:hover{border-color:var(--bd2);box-shadow:var(--s2);}
.post-card::before{content:'';position:absolute;top:0;left:14px;right:14px;height:1px;background:linear-gradient(90deg,transparent,var(--brass-dim),transparent);opacity:.35;}
.post-hd{display:flex;align-items:center;gap:10px;margin-bottom:10px;}
.post-meta{font-size:11px;color:var(--t4);margin-top:1px;}
.post-body{font-size:13px;color:var(--t2);line-height:1.7;margin-bottom:10px;}
.post-img{width:100%;height:170px;border-radius:var(--r12);margin-bottom:10px;flex-shrink:0;}
.post-content{display:block;}
.post-text-col{display:block;}
@container postfeed (min-width:560px){
  .post-card.has-media .post-content{display:flex;align-items:stretch;gap:16px;}
  .post-card.has-media .post-text-col{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;}
  .post-card.has-media .post-body{flex:1;margin-bottom:0;}
  .post-card.has-media .post-img{width:210px;height:140px;margin-bottom:0;flex-shrink:0;}
}
.post-tags{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:10px;}
.post-tag{padding:3px 8px;background:var(--as);color:var(--ac);border-radius:3px;font-size:10px;font-weight:700;font-family:var(--fm);text-transform:uppercase;}
.post-acts{display:flex;align-items:center;gap:2px;padding-top:9px;border-top:1px solid var(--bd);}
.post-act-save{margin-left:auto;}
.post-act{display:flex;align-items:center;gap:4px;padding:5px 10px;border:none;background:transparent;border-radius:var(--r8);color:var(--t4);font-size:11.5px;font-weight:600;cursor:pointer;transition:all .15s;font-family:var(--fb);}
.post-act:hover{background:var(--as);color:var(--ach);}
.post-act.liked{color:var(--blood-bright);}
.post-act svg{width:13px;height:13px;}
.compose-box{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r16);padding:14px;margin-bottom:14px;}
.compose-input{width:100%;border:none;background:transparent;font-family:var(--fb);font-size:13px;color:var(--t1);resize:none;outline:none;min-height:60px;line-height:1.6;}
.compose-input::placeholder{color:var(--t5);}
.compose-foot{display:flex;align-items:center;justify-content:space-between;padding-top:10px;border-top:1px solid var(--bd);}

/* Unit card */
.comm-card{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r16);overflow:hidden;cursor:pointer;transition:all .2s;position:relative;}
.comm-card:hover{box-shadow:var(--s3);border-color:var(--bd2);transform:translateY(-2px);}
.comm-banner{height:84px;position:relative;overflow:hidden;}
.comm-banner-badge{position:absolute;bottom:8px;left:9px;z-index:3;font-size:26px;filter:drop-shadow(0 2px 4px rgba(0,0,0,.5));}
.comm-notif-btn{position:absolute;top:8px;right:8px;z-index:3;width:32px;height:32px;border-radius:var(--rf);background:rgba(0,0,0,.42);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.18);display:flex;align-items:center;justify-content:center;cursor:pointer;color:#fff;transition:all .18s;}
.comm-notif-btn:hover{background:rgba(0,0,0,.62);transform:scale(1.07);}
.comm-notif-btn svg{width:14px;height:14px;}
.comm-notif-btn.active{background:var(--ac);border-color:transparent;color:var(--ink);}
.comm-notif-count{position:absolute;top:-5px;right:-5px;min-width:16px;height:16px;padding:0 4px;background:var(--blood-bright);color:#fff;font-size:8.5px;font-weight:800;border-radius:var(--rf);display:flex;align-items:center;justify-content:center;border:2px solid var(--sf);}
.comm-body{padding:11px;}
.comm-name{font-family:var(--fd);font-size:12.5px;font-weight:700;color:var(--t1);margin-bottom:2px;text-transform:uppercase;}
.comm-meta{font-size:10.5px;color:var(--t4);margin-bottom:8px;}

.author-trigger{display:flex;align-items:center;gap:10px;cursor:pointer;background:none;border:none;padding:0;text-align:left;}
.author-name-link{font-size:13px;font-weight:700;color:var(--t1);transition:color .12s;}
.author-trigger:hover .author-name-link{color:var(--ach);}

.profile-pop-anchor{position:relative;display:inline-block;}
.profile-pop{position:absolute;top:calc(100% + 8px);left:0;z-index:400;width:270px;max-width:calc(100vw - 16px);background:color-mix(in srgb, var(--sf) 90%, transparent);backdrop-filter:blur(20px) saturate(170%);border:1px solid var(--bd2);border-radius:var(--r20);box-shadow:var(--s5);padding:16px;animation:ddIn .16s ease;}
.profile-pop.measuring{visibility:hidden;pointer-events:none;}
.profile-pop.anchor-right{left:auto;right:0;}
.pp-top{display:flex;align-items:flex-start;gap:12px;margin-bottom:10px;}
.pp-name{font-family:var(--fd);font-size:14.5px;font-weight:800;color:var(--t1);text-transform:uppercase;}
.pp-role{font-size:11px;color:var(--t4);margin-top:1px;}
.pp-stats{display:flex;gap:14px;margin-bottom:13px;font-size:11.5px;color:var(--t3);}
.pp-stats b{color:var(--t1);font-weight:700;}
.pp-acts{display:flex;gap:7px;}
.pp-btn{flex:1;padding:8px;border-radius:var(--r10);font-size:11.5px;font-weight:700;cursor:pointer;transition:all .15s;display:flex;align-items:center;justify-content:center;gap:5px;border:1px solid var(--bd2);background:transparent;color:var(--t2);}
.pp-btn svg{width:13px;height:13px;}
.pp-btn.primary{background:linear-gradient(120deg,var(--olive-600),var(--olive-450));color:#fff;border:none;}
.pp-btn.following{background:var(--as);color:var(--ac);border-color:var(--as3);}
.pp-btn:hover:not(.primary):not(.following){background:var(--as);color:var(--ach);border-color:var(--ac);}

/* Profile page */
.profile-page-hd{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid var(--bd);background:var(--sf);flex-shrink:0;}
.profile-banner{height:120px;position:relative;overflow:hidden;}
.profile-block{padding:0 18px 14px;position:relative;}
.profile-av-lg{width:86px;height:86px;border-radius:var(--r14);border:4px solid var(--sf);background:linear-gradient(150deg,var(--olive-600),var(--olive-400));color:#fff;display:flex;align-items:center;justify-content:center;font-family:var(--fd);font-size:28px;font-weight:800;margin-top:-43px;margin-bottom:10px;overflow:hidden;}
.profile-name-row{display:flex;align-items:center;justify-content:space-between;margin-bottom:2px;}
.profile-name{font-family:var(--fd);font-size:19px;font-weight:900;color:var(--t1);text-transform:uppercase;}
.profile-role{font-size:12px;color:var(--t4);margin-bottom:10px;}
.profile-bio{font-size:13px;color:var(--t2);line-height:1.65;margin-bottom:12px;max-width:560px;}
.profile-meta-row{display:flex;gap:16px;font-size:12px;color:var(--t3);margin-bottom:6px;}
.profile-meta-row b{color:var(--t1);font-weight:700;}
.profile-tabs{display:flex;border-bottom:1px solid var(--bd);margin-top:8px;}
.profile-tab{flex:1;text-align:center;padding:13px;font-size:12px;font-weight:700;color:var(--t4);cursor:pointer;border-bottom:2px solid transparent;transition:all .15s;text-transform:uppercase;letter-spacing:.04em;}
.profile-tab:hover{background:var(--sf2);}
.profile-tab.on{color:var(--ach);border-bottom-color:var(--ac);}
.reply-card{padding:14px 18px;border-bottom:1px solid var(--bd);cursor:pointer;transition:background .12s;}
.reply-card:hover{background:var(--sf2);}
.reply-context{font-size:11px;color:var(--t4);margin-bottom:6px;}
.reply-text{font-size:13px;color:var(--t2);line-height:1.6;}

/* Post view */
.post-view-hd{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid var(--bd);background:var(--sf);flex-shrink:0;}
.post-view-main{padding:18px;border-bottom:8px solid var(--sf2);}
.post-view-body{font-size:16px;color:var(--t1);line-height:1.7;margin:14px 0;}
.post-view-img{width:100%;border-radius:var(--r16);height:240px;margin-bottom:14px;}
.post-view-time{font-size:12.5px;color:var(--t4);padding:10px 0;border-bottom:1px solid var(--bd);margin-bottom:8px;}
.post-view-stats{display:flex;gap:18px;padding:10px 0;border-bottom:1px solid var(--bd);font-size:12.5px;}
.post-view-stats b{color:var(--t1);font-weight:700;}
.post-view-stats span{color:var(--t4);}
.post-view-acts{display:flex;align-items:center;justify-content:space-around;padding:6px 0;}

.comment-composer{display:flex;gap:10px;padding:14px 18px;border-bottom:8px solid var(--sf2);}
.comment-input-wrap{flex:1;}
.comment-input{width:100%;border:none;background:transparent;font-family:var(--fb);font-size:13.5px;color:var(--t1);resize:none;outline:none;min-height:44px;line-height:1.6;border-bottom:1px solid var(--bd);padding-bottom:10px;}
.comment-input::placeholder{color:var(--t5);}
.comment-composer-foot{display:flex;justify-content:flex-end;margin-top:8px;}

.comment-thread{padding:0 18px;}
.comment-item{display:flex;gap:10px;padding:14px 0;border-bottom:1px solid var(--bd);scroll-margin-top:70px;}
.comment-item.highlight{background:var(--as);border-radius:var(--r12);padding:14px 10px;animation:commentGlow 1.8s ease;}
@keyframes commentGlow{0%{background:var(--as3);}100%{background:var(--as);}}
.comment-body-col{flex:1;min-width:0;}
.comment-meta-row{display:flex;align-items:center;gap:6px;margin-bottom:3px;flex-wrap:wrap;}
.comment-author{font-size:12.5px;font-weight:700;color:var(--t1);}
.comment-time{font-size:11px;color:var(--t5);}
.comment-text{font-size:13px;color:var(--t2);line-height:1.6;margin-bottom:6px;}
.comment-acts-row{display:flex;align-items:center;gap:16px;}
.comment-act-btn{display:flex;align-items:center;gap:4px;border:none;background:none;color:var(--t4);font-size:11.5px;font-weight:600;cursor:pointer;padding:2px 0;transition:color .12s;}
.comment-act-btn:hover{color:var(--ach);}
.comment-act-btn.liked{color:var(--blood-bright);}
.comment-act-btn svg{width:13px;height:13px;}
.reply-list{margin-top:10px;padding-left:18px;border-left:2px solid var(--bd);display:flex;flex-direction:column;gap:12px;}
.reply-compose-row{display:flex;gap:8px;margin-top:10px;align-items:flex-start;}
.reply-compose-input{flex:1;border:1px solid var(--bd2);border-radius:var(--r12);padding:8px 12px;font-family:var(--fb);font-size:12.5px;background:var(--sf2);color:var(--t1);outline:none;resize:none;min-height:36px;}
.reply-compose-input:focus{border-color:var(--ac);box-shadow:0 0 0 3px var(--as);}

.comm-feed-hero{height:150px;display:flex;align-items:flex-end;padding:18px;position:relative;overflow:hidden;}
.comm-feed-hero-c{position:relative;z-index:1;color:#fff;}
.comm-feed-ico{font-size:34px;margin-bottom:6px;}
.comm-feed-name{font-family:var(--fd);font-size:20px;font-weight:900;text-transform:uppercase;}
.comm-feed-meta{padding:14px 18px;border-bottom:1px solid var(--bd);}
.comm-feed-desc{font-size:13px;color:var(--t2);line-height:1.6;margin-bottom:10px;}
.comm-feed-stats{display:flex;gap:16px;font-size:12px;color:var(--t3);margin-bottom:12px;}
.comm-feed-stats b{color:var(--t1);font-weight:700;}
.comm-feed-acts{display:flex;gap:8px;}
.gate-card{background:var(--sf);border:1px dashed var(--bd3);border-radius:var(--r16);padding:24px;text-align:center;margin:14px 18px;}
.gate-card-ico{font-size:30px;margin-bottom:8px;}

.folder-row{display:flex;align-items:center;gap:12px;padding:12px 14px;background:var(--sf);border:1px solid var(--bd);border-radius:var(--r12);margin-bottom:7px;cursor:pointer;transition:all .15s;}
.folder-row:hover{border-color:var(--ac);background:var(--as);}
.folder-row.saved{border-color:var(--ac);background:var(--as);}
.folder-ico{width:38px;height:38px;border-radius:var(--r10);background:var(--sf3);display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0;}
.folder-info{flex:1;}
.folder-name{font-size:12.5px;font-weight:700;color:var(--t1);}
.folder-count{font-size:11px;color:var(--t4);}
.folder-check{width:20px;height:20px;border-radius:var(--rf);border:2px solid var(--bd3);display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;}
.folder-row.saved .folder-check{background:var(--ac);border-color:var(--ac);}
.folder-check svg{width:11px;height:11px;}

.post-menu-anchor{position:relative;}
.post-menu-dd{position:absolute;top:calc(100% + 6px);right:0;width:210px;z-index:200;background:color-mix(in srgb, var(--sf) 92%, transparent);backdrop-filter:blur(18px) saturate(170%);border:1px solid var(--bd2);border-radius:var(--r14);box-shadow:var(--s4);overflow:hidden;animation:ddIn .16s ease;padding:5px;}
.post-menu-dd.drop-up{top:auto;bottom:calc(100% + 6px);}
.pmd-item{display:flex;align-items:center;gap:10px;padding:9px 11px;border:none;background:transparent;color:var(--t2);font-family:var(--fb);font-size:12.5px;font-weight:500;width:100%;text-align:left;cursor:pointer;border-radius:var(--r10);transition:all .12s;}
.pmd-item:hover{background:var(--as);color:var(--ach);}
.pmd-item.danger{color:var(--blood-bright);}
.pmd-item.danger:hover{background:var(--blood-l);}
.pmd-item svg{width:14px;height:14px;flex-shrink:0;}
.pmd-div{height:1px;background:var(--bd);margin:4px 5px;}

.comment-row-wrap{display:flex;gap:8px;width:100%;}
.comment-menu-anchor{position:relative;flex-shrink:0;padding-top:2px;}
.comment-menu-trigger{width:22px;height:22px;border:none;background:transparent;color:var(--t5);border-radius:var(--r8);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .15s;opacity:0;}
.comment-item:hover .comment-menu-trigger{opacity:1;}
.comment-menu-trigger:hover{background:var(--as);color:var(--ach);}
.comment-menu-trigger svg{width:13px;height:13px;}
.comment-menu-dd{position:absolute;top:0;left:calc(100% + 4px);width:180px;z-index:200;background:color-mix(in srgb, var(--sf) 92%, transparent);backdrop-filter:blur(18px) saturate(170%);border:1px solid var(--bd2);border-radius:var(--r12);box-shadow:var(--s4);overflow:hidden;animation:ddIn .14s ease;padding:4px;}
.comment-menu-dd.drop-up{top:auto;bottom:0;}

.share-recent-row{display:flex;gap:14px;overflow-x:auto;padding:4px 2px 6px;margin-bottom:14px;}
.share-recent-item{display:flex;flex-direction:column;align-items:center;gap:6px;flex-shrink:0;cursor:pointer;width:64px;}
.share-recent-name{font-size:10.5px;font-weight:600;color:var(--t2);text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:64px;}
.share-via-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;}
.share-via-btn{display:flex;flex-direction:column;align-items:center;gap:7px;padding:14px 8px;background:var(--sf2);border:1px solid var(--bd);border-radius:var(--r14);cursor:pointer;transition:all .15s;}
.share-via-btn:hover{border-color:var(--ac);background:var(--as);transform:translateY(-2px);}
.share-via-ico{width:38px;height:38px;border-radius:var(--rf);display:flex;align-items:center;justify-content:center;font-size:18px;color:#fff;background:var(--olive-600);}
.share-via-label{font-size:11px;font-weight:600;color:var(--t2);}
.share-divider-row{display:flex;align-items:center;gap:10px;margin:14px 0 12px;}
.share-divider-line{flex:1;height:1px;background:var(--bd);}
.share-divider-text{font-size:9.5px;font-weight:700;letter-spacing:.8px;text-transform:uppercase;color:var(--t5);}
.save-post-preview{display:flex;align-items:center;gap:10px;padding:10px 13px;background:var(--sf3);border:1px solid var(--bd);border-radius:var(--r12);margin-bottom:14px;}
.save-post-label{font-size:10.5px;font-weight:700;color:var(--t4);text-transform:uppercase;letter-spacing:.4px;}
.save-post-text{font-size:12px;color:var(--t2);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;}
.post-ico-btn{width:30px;height:30px;border:none;background:transparent;color:var(--t4);border-radius:var(--r8);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .15s;}
.post-ico-btn:hover{background:var(--as);color:var(--ach);}
.post-ico-btn svg{width:15px;height:15px;}

/* ===================== INTEL ===================== */
.labs-hero{background:linear-gradient(135deg,var(--olive-900) 0%,var(--olive-650) 55%,var(--olive-450) 100%);border-radius:var(--r20);padding:24px;color:#fff;margin-bottom:14px;position:relative;overflow:hidden;}
.labs-hero-grid{position:absolute;inset:0;opacity:.05;background-image:repeating-linear-gradient(0deg,#fff 0,#fff 1px,transparent 0,transparent 44px),repeating-linear-gradient(90deg,#fff 0,#fff 1px,transparent 0,transparent 44px);}
.labs-hero-c{position:relative;z-index:1;}
.labs-tag{display:inline-flex;align-items:center;gap:4px;padding:3px 10px;background:rgba(0,0,0,.24);border:1px solid rgba(255,255,255,.15);border-radius:var(--rf);font-size:10px;font-weight:700;color:var(--brass-bright);margin-bottom:10px;font-family:var(--fm);letter-spacing:.06em;text-transform:uppercase;}
.labs-title{font-family:var(--fd);font-size:22px;font-weight:900;margin-bottom:6px;line-height:1.2;text-transform:uppercase;}
.labs-desc{font-size:12.5px;opacity:.82;line-height:1.7;max-width:500px;}
.labs-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;margin-bottom:14px;}
.labs-feat{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r14);padding:14px;transition:all .2s;cursor:pointer;}
.labs-feat:hover{border-color:var(--ac);box-shadow:var(--s2);transform:translateY(-1px);}
.labs-feat-ico{width:36px;height:36px;border-radius:var(--r10);background:var(--as);display:flex;align-items:center;justify-content:center;font-size:16px;margin-bottom:10px;}
.labs-feat-t{font-family:var(--fd);font-size:13px;font-weight:700;color:var(--t1);margin-bottom:3px;text-transform:uppercase;}
.labs-feat-d{font-size:11.5px;color:var(--t4);line-height:1.55;margin-bottom:9px;}

.ai-box{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r16);overflow:hidden;margin-bottom:14px;width:100%;}
.ai-chat{display:flex;flex-direction:column;gap:10px;padding:16px;overflow-y:auto;max-height:400px;background:var(--bg);}
.ai-msg{display:flex;gap:8px;animation:mIn .2s ease;}
.ai-msg.me{flex-direction:row-reverse;}
.ai-bub{padding:10px 14px;border-radius:var(--r14);font-size:12.5px;line-height:1.6;max-width:82%;}
.ai-bot{background:var(--sf);color:var(--t2);border:1px solid var(--bd);border-bottom-left-radius:4px;}
.ai-me{background:linear-gradient(120deg,var(--olive-600),var(--olive-450));color:#fff;border-bottom-right-radius:4px;box-shadow:0 2px 8px rgba(0,0,0,.28);}
.ai-typing{display:flex;gap:4px;padding:10px 14px;background:var(--sf);border-radius:var(--r14);border:1px solid var(--bd);}
.ai-dot{width:5px;height:5px;border-radius:var(--rf);background:var(--t4);animation:bounce 1.1s infinite;}
.ai-dot:nth-child(2){animation-delay:.18s;}
.ai-dot:nth-child(3){animation-delay:.36s;}
@keyframes bounce{0%,60%,100%{transform:translateY(0);}30%{transform:translateY(-6px);}}
.ai-prompts{display:flex;flex-wrap:wrap;gap:5px;padding:10px 15px;background:var(--sf);border-top:1px solid var(--bd);}
.ai-input{display:flex;gap:8px;padding:12px 15px;border-top:1px solid var(--bd);background:var(--sf);}
.ai-fs{position:fixed;inset:0;z-index:850;background:var(--bg);display:flex;flex-direction:column;animation:fIn .2s ease;}
.ai-fs-hd{display:flex;align-items:center;gap:10px;padding:12px 16px;background:var(--sf);border-bottom:1px solid var(--bd);flex-shrink:0;}
.ai-fs-msgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;}
.ai-fs-foot{background:var(--sf);border-top:1px solid var(--bd);flex-shrink:0;}

.mkt-hero{background:linear-gradient(135deg,var(--olive-900),var(--olive-600));border-radius:var(--r20);padding:20px;color:#fff;margin-bottom:14px;position:relative;overflow:hidden;}
.mkt-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px;margin-bottom:14px;}
.mkt-card{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r14);padding:14px;transition:all .2s;position:relative;overflow:hidden;}
.mkt-card:hover{box-shadow:var(--s3);border-color:var(--bd2);transform:translateY(-2px);}
.mkt-card::before{content:'';position:absolute;bottom:0;left:0;right:0;height:3px;}
.mkt-card.up::before{background:linear-gradient(90deg,var(--olive-500),var(--brass));}
.mkt-card.dn::before{background:linear-gradient(90deg,var(--blood),var(--blood-bright));}
.mkt-crop-name{font-family:var(--fd);font-size:14px;font-weight:800;color:var(--t1);margin-bottom:2px;text-transform:uppercase;}
.mkt-crop-loc{font-size:10.5px;color:var(--t4);margin-bottom:10px;}
.mkt-price-big{font-family:var(--fd);font-size:20px;font-weight:900;color:var(--t1);margin-bottom:4px;}
.mkt-mini-row{display:flex;align-items:center;justify-content:space-between;}
.mkt-vol{font-size:10.5px;color:var(--t4);}
.mkt-ticker{display:flex;gap:0;overflow:hidden;background:var(--sf2);border-radius:var(--r10);border:1px solid var(--bd);padding:10px 0;margin-bottom:14px;position:relative;}
.mkt-ticker-inner{display:flex;gap:32px;animation:ticker 22s linear infinite;white-space:nowrap;padding:0 16px;}
@keyframes ticker{from{transform:translateX(0);}to{transform:translateX(-50%);}}
.mkt-tick-item{display:inline-flex;align-items:center;gap:8px;font-size:12px;font-weight:600;color:var(--t2);}
.mkt-tick-price{font-family:var(--fd);font-weight:700;}
.mkt-tick-up{color:var(--olive-300);}
[data-theme=light] .mkt-tick-up{color:var(--olive-600);}
.mkt-tick-dn{color:var(--blood-bright);}

/* ===================== ARMORY (wallet) ===================== */
.w-card{background:linear-gradient(135deg,var(--olive-900) 0%,var(--olive-650) 50%,var(--olive-450) 100%);border-radius:var(--r24);padding:22px;color:#fff;margin-bottom:14px;position:relative;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,.45);}
.w-card::after{content:'';position:absolute;bottom:-30px;right:-30px;width:180px;height:180px;border-radius:var(--rf);border:1px solid rgba(255,255,255,.07);}
.wci{position:relative;z-index:1;}
.wc-lbl{font-size:10px;opacity:.65;font-weight:700;text-transform:uppercase;letter-spacing:.9px;margin-bottom:4px;}
.wc-amt{font-family:var(--fd);font-size:34px;font-weight:900;line-height:1;margin-bottom:4px;}
.wc-sub{font-size:12px;opacity:.6;margin-bottom:18px;}
.wc-act-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:6px;}
.wc-act-btn{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:10px 4px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.12);border-radius:var(--r14);color:#fff;font-family:var(--fb);font-size:11px;font-weight:700;cursor:pointer;transition:all .15s;backdrop-filter:blur(6px);}
.wc-act-btn:hover{background:rgba(255,255,255,.16);transform:translateY(-1px);}
.wc-act-ico{width:38px;height:38px;border-radius:var(--rf);background:rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;}
.wc-act-ico svg{width:16px;height:16px;}
.w-cards{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px;}
@media(max-width:480px){.w-cards{grid-template-columns:1fr;}}
.w-mini{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r16);padding:15px;position:relative;overflow:hidden;}
.w-mini::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--olive-500),var(--brass));}
.w-mini-lbl{font-size:10px;color:var(--t4);font-weight:700;text-transform:uppercase;letter-spacing:.5px;margin-bottom:5px;}
.w-mini-amt{font-family:var(--fd);font-size:22px;font-weight:900;color:var(--t1);margin-bottom:3px;}
.w-mini-note{font-size:10.5px;color:var(--t4);}
.opay-badge{display:flex;align-items:center;gap:5px;margin-top:9px;padding:4px 9px;background:var(--sf3);border-radius:7px;border:1px solid var(--bd);font-size:10.5px;color:var(--t4);font-weight:600;width:fit-content;}
.opay-dot{width:7px;height:7px;border-radius:var(--rf);background:var(--olive-400);flex-shrink:0;animation:pulse 2s infinite;}
@keyframes pulse{0%,100%{box-shadow:0 0 0 0 rgba(95,107,46,.4);}50%{box-shadow:0 0 0 4px rgba(95,107,46,0);}}

.tx-list{display:flex;flex-direction:column;gap:5px;}
.tx-row{display:flex;align-items:center;gap:11px;padding:11px 13px;background:var(--sf);border:1px solid var(--bd);border-radius:var(--r12);transition:all .15s;cursor:pointer;}
.tx-row:hover{border-color:var(--bd2);box-shadow:var(--s1);}
.tx-ico{width:34px;height:34px;border-radius:var(--r10);display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0;}
.tx-in{background:var(--olv-l);}
.tx-out{background:var(--blood-l);}
.tx-n{background:var(--sf3);}
.tx-info{flex:1;min-width:0;}
.tx-title{font-size:12.5px;font-weight:700;color:var(--t1);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.tx-sub{font-size:10.5px;color:var(--t4);}
.tx-amt{font-family:var(--fd);font-size:13px;font-weight:700;text-align:right;flex-shrink:0;}
.tx-amt-in{color:var(--olive-300);}
[data-theme=light] .tx-amt-in{color:var(--olive-600);}
.tx-amt-out{color:var(--blood-bright);}
.tx-date{font-size:10px;color:var(--t5);text-align:right;}

.txp{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r20);overflow:hidden;}
.txp-hd{background:linear-gradient(135deg,var(--olive-900),var(--olive-600));padding:20px;color:#fff;text-align:center;}
.txp-ico{font-size:44px;margin-bottom:8px;}
.txp-title{font-family:var(--fd);font-size:17px;font-weight:800;margin-bottom:4px;text-transform:uppercase;}
.txp-sub{font-size:12px;opacity:.72;}
.txp-body{padding:18px;}
.txp-step{display:flex;align-items:flex-start;gap:11px;padding:11px 0;border-bottom:1px solid var(--bd);}
.txp-step:last-child{border-bottom:none;}
.txp-num{width:23px;height:23px;border-radius:var(--rf);background:var(--ac);color:var(--ink);font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;}
.txp-num.done{background:var(--olive-450);color:#fff;}
.txp-num.pend{background:var(--brass);animation:pw 1.5s infinite;}
@keyframes pw{0%,100%{box-shadow:0 0 0 0 rgba(201,162,39,.4);}50%{box-shadow:0 0 0 6px rgba(201,162,39,0);}}
.txp-t{font-size:12.5px;font-weight:600;color:var(--t1);}
.txp-s{font-size:11px;color:var(--t4);}

.pay-opt{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;background:var(--sf2);border:1.5px solid var(--bd2);border-radius:var(--r12);cursor:pointer;transition:all .15s;margin-bottom:7px;}
.pay-opt:hover{border-color:var(--ac);}
.pay-opt.on{border-color:var(--ac);background:var(--as);}
.pay-opt.dim{opacity:.45;cursor:not-allowed;}
.pay-radio{width:17px;height:17px;border:2px solid var(--bd3);border-radius:var(--rf);position:relative;transition:.15s;flex-shrink:0;}
.pay-opt.on .pay-radio{border-color:var(--ac);}
.pay-opt.on .pay-radio::after{content:'';position:absolute;inset:3px;background:var(--ac);border-radius:var(--rf);}

.sr-hero{background:linear-gradient(135deg,var(--olive-750),var(--olive-500));border-radius:var(--r20);padding:20px;color:#fff;margin-bottom:20px;text-align:center;}
.sr-hero-ico{font-size:46px;margin-bottom:10px;}
.sr-hero-t{font-family:var(--fd);font-size:18px;font-weight:800;margin-bottom:4px;text-transform:uppercase;}
.sr-hero-s{font-size:12px;opacity:.72;}

.ist-buy-hero{background:linear-gradient(135deg,#171a10,#1e2412,#242b14);border-radius:var(--r20);padding:24px;color:#fff;margin-bottom:16px;position:relative;overflow:hidden;}
.ist-buy-hero::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 80% 20%,rgba(201,162,39,.15),transparent 55%);}
.ist-buy-hero-c{position:relative;z-index:1;}
.ist-token-ico{font-size:50px;margin-bottom:10px;}
.ist-rate-badge{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;background:rgba(201,162,39,.16);border:1px solid rgba(201,162,39,.3);border-radius:var(--rf);font-size:11px;font-weight:700;color:var(--brass-bright);margin-bottom:12px;}
.ist-packages{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:8px;margin-bottom:16px;}
.ist-pkg{background:var(--sf);border:2px solid var(--bd2);border-radius:var(--r14);padding:14px;cursor:pointer;transition:all .2s;text-align:center;}
.ist-pkg:hover{border-color:var(--ac);}
.ist-pkg.on{border-color:var(--ac);background:var(--as);box-shadow:0 0 0 3px var(--as2);}
.ist-pkg-amt{font-family:var(--fd);font-size:18px;font-weight:900;color:var(--t1);margin-bottom:2px;}
.ist-pkg-naira{font-size:11px;color:var(--t4);margin-bottom:6px;}
.ist-pkg-bonus{font-size:10px;font-weight:700;color:var(--brass);}

/* ===================== COMMS ===================== */
.msg-shell{display:flex;height:100%;overflow:hidden;}
.msg-sb{width:300px;border-right:1px solid var(--bd);display:flex;flex-direction:column;overflow:hidden;flex-shrink:0;background:var(--sf);}
.msg-sb-hd{padding:10px;border-bottom:1px solid var(--bd);flex-shrink:0;}
.msg-list{flex:1;overflow-y:auto;}
.convo{display:flex;align-items:center;gap:10px;padding:12px 14px;cursor:pointer;border-bottom:1px solid var(--bd);transition:background .12s;position:relative;}
.convo:hover{background:var(--sf2);}
.convo.on{background:var(--as2);}
.convo-info{flex:1;min-width:0;}
.convo-name{font-size:13px;font-weight:700;color:var(--t1);margin-bottom:2px;}
.convo-prev{font-size:11.5px;color:var(--t4);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.convo-meta{display:flex;flex-direction:column;align-items:flex-end;gap:4px;flex-shrink:0;}
.convo-time{font-size:10px;color:var(--t5);}
.unread{min-width:18px;height:18px;padding:0 4px;background:var(--ac);color:var(--ink);font-size:9px;font-weight:800;border-radius:var(--rf);display:flex;align-items:center;justify-content:center;}

.chat-area{flex:1;display:flex;flex-direction:column;overflow:hidden;}
.chat-hd{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid var(--bd);flex-shrink:0;background:var(--sf);}
.chat-status{font-size:10.5px;color:var(--olive-300);margin-top:1px;}
[data-theme=light] .chat-status{color:var(--olive-600);}
.chat-msgs{flex:1;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:10px;background:var(--bg);}
.brow{display:flex;gap:8px;animation:mIn .18s ease;align-items:flex-end;}
.brow.me{flex-direction:row-reverse;}
.bub-wrap{max-width:68%;}
.bub{padding:10px 14px;font-size:12.5px;line-height:1.55;word-break:break-word;}
.bub-them{background:var(--sf);color:var(--t1);border:1px solid var(--bd);border-radius:var(--r16);border-bottom-left-radius:4px;box-shadow:var(--s1);}
.bub-me{background:linear-gradient(120deg,var(--olive-550),var(--olive-400));color:#fff;border-radius:var(--r16);border-bottom-right-radius:4px;box-shadow:0 2px 10px rgba(0,0,0,.28);}
.bub-time{font-size:9.5px;color:var(--t5);margin-top:3px;}
.brow.me .bub-time{text-align:right;color:rgba(255,255,255,.4);}
.chat-bar{display:flex;align-items:flex-end;gap:8px;padding:10px 14px;border-top:1px solid var(--bd);background:var(--sf);flex-shrink:0;}
.chat-plus-btn{width:34px;height:34px;border:1px solid var(--bd2);background:var(--sf2);color:var(--t4);border-radius:var(--rf);display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .15s;flex-shrink:0;}
.chat-plus-btn:hover{background:var(--as);color:var(--ach);border-color:var(--ac);}
.chat-plus-btn svg{width:16px;height:16px;}
.chat-field{flex:1;border:1px solid var(--bd2);border-radius:20px;padding:9px 14px;font-family:var(--fb);font-size:12.5px;color:var(--t1);background:var(--sf2);outline:none;resize:none;max-height:100px;overflow-y:auto;line-height:1.4;transition:all .15s;}
.chat-field:focus{border-color:var(--ac);box-shadow:0 0 0 3px var(--as);background:var(--sf);}
.chat-field::placeholder{color:var(--t5);}
.send-btn{width:36px;height:36px;border-radius:var(--rf);border:none;background:linear-gradient(120deg,var(--olive-600),var(--olive-450));color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all .15s;flex-shrink:0;box-shadow:0 2px 8px rgba(0,0,0,.28);}
.send-btn:hover{transform:scale(1.05);}
.send-btn svg{width:13px;height:13px;}
.chat-action-dd{position:absolute;top:calc(100% + 6px);right:0;width:220px;background:var(--sf);border:1px solid var(--bd2);border-radius:var(--r14);box-shadow:var(--s4);overflow:hidden;z-index:100;animation:ddIn .18s ease;}
.cad-item{display:flex;align-items:center;gap:10px;padding:10px 12px;border:none;background:transparent;color:var(--t2);font-family:var(--fb);font-size:12.5px;font-weight:500;width:100%;cursor:pointer;transition:background .12s;}
.cad-item:hover{background:var(--as);color:var(--ach);}
.cad-item.danger{color:var(--blood-bright);}
.cad-item.danger:hover{background:var(--blood-l);}
.cad-item svg{width:14px;height:14px;flex-shrink:0;}
@media(max-width:600px){
  .msg-sb{width:100%;border-right:none;}
  .msg-list-view .chat-area{display:none;}
  .msg-chat-view .msg-sb{display:none;}
  .msg-chat-view{position:fixed;inset:0;z-index:400;background:var(--bg);}
  .msg-chat-view .chat-area{height:100vh;height:100dvh;}
  .msg-chat-view .chat-hd{padding-top:max(10px, env(safe-area-inset-top));}
}
@media(min-width:601px) and (max-width:1024px){.msg-sb{width:260px;}}

/* ===================== SERVICE RECORD (account) ===================== */
.acc-hero{background:linear-gradient(135deg,var(--olive-950),var(--olive-650));border-radius:var(--r20);padding:24px;color:#fff;margin-bottom:14px;position:relative;overflow:hidden;}
.acc-hero::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 80% 30%,rgba(201,162,39,.1),transparent 55%);}
.ah{position:relative;z-index:1;display:flex;align-items:center;gap:15px;}
.ah-av{width:60px;height:60px;border-radius:var(--r14);background:rgba(255,255,255,.14);display:flex;align-items:center;justify-content:center;font-family:var(--fd);font-weight:900;font-size:22px;border:2px solid var(--brass-dim);flex-shrink:0;}
.wc-btn{display:flex;align-items:center;gap:5px;padding:8px 14px;background:rgba(255,255,255,.13);border:1px solid rgba(255,255,255,.18);border-radius:var(--r10);color:#fff;font-family:var(--fb);font-size:12px;font-weight:700;cursor:pointer;transition:all .15s;backdrop-filter:blur(4px);}
.wc-btn:hover{background:rgba(255,255,255,.22);}
.wc-btn svg{width:13px;height:13px;}
.set-row{display:flex;align-items:center;justify-content:space-between;padding:13px 15px;background:var(--sf);border:1px solid var(--bd);border-radius:var(--r14);margin-bottom:6px;transition:all .15s;cursor:pointer;}
.set-row:hover{border-color:var(--ac);box-shadow:var(--s2);background:var(--as);}
.set-left{display:flex;align-items:center;gap:12px;}
.set-ico{width:34px;height:34px;border-radius:var(--rf);background:transparent;border:1px solid var(--bd2);display:flex;align-items:center;justify-content:center;color:var(--t3);transition:all .15s;}
.set-row:hover .set-ico{color:var(--ach);border-color:var(--ac);}
.set-ico svg{width:15px;height:15px;}
.set-t{font-size:12.5px;font-weight:700;color:var(--t1);}
.set-s{font-size:11px;color:var(--t4);margin-top:1px;}
.bio-card{background:linear-gradient(160deg,var(--sf),var(--sf2));border:1px solid var(--bd2);border-radius:var(--r16);padding:16px;margin-bottom:14px;position:relative;overflow:hidden;}
.bio-card::before{content:'';position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--olive-500),var(--brass));}
.bio-card-hd{display:flex;align-items:flex-start;gap:11px;margin-bottom:12px;}
.bio-card-ico{width:34px;height:34px;border-radius:var(--r10);background:var(--as);color:var(--ac);display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.bio-card-ico svg{width:15px;height:15px;}
.bio-card-title{font-size:13px;font-weight:700;color:var(--t1);}
.bio-card-sub{font-size:11px;color:var(--t4);margin-top:2px;line-height:1.5;}
.bio-textarea{background:var(--sf);min-height:90px;}
.bio-card-count{font-size:10.5px;color:var(--t5);text-align:right;margin-top:6px;}
.set-group-lbl{font-size:9px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:var(--t5);margin:18px 2px 8px;}
.set-group-lbl:first-child{margin-top:0;}
.rank-track{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r16);padding:16px;margin-bottom:14px;}
.rank-track-row{display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;}
.rank-next{font-size:11px;color:var(--t4);}

/* ===================== SUPPORT / DUTY DESK ===================== */
.sup-overlay{position:fixed;inset:0;background:var(--bg);z-index:800;display:flex;flex-direction:column;animation:fIn .2s ease;}
.sup-hd{display:flex;align-items:center;gap:10px;padding:12px 16px;background:var(--sf);border-bottom:1px solid var(--bd);flex-shrink:0;}
.sup-body{flex:1;overflow-y:auto;}
.sup-hero{padding:30px 24px;color:#fff;text-align:center;position:relative;overflow:hidden;
  background:
   repeating-linear-gradient(45deg, rgba(255,255,255,.035) 0 10px, transparent 10px 20px),
   linear-gradient(135deg,var(--olive-950),var(--olive-600));}
.sup-hero::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 50% 0%,rgba(201,162,39,.14),transparent 60%);}
.sup-hero-c{position:relative;z-index:1;}
.sup-content{padding:16px;}
.sup-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:8px;margin-bottom:20px;}
.sup-card{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r16);padding:18px;text-align:center;cursor:pointer;transition:all .2s;}
.sup-card:hover{border-color:var(--ac);box-shadow:var(--s2);transform:translateY(-2px);}
.sup-card-ico{width:44px;height:44px;border-radius:var(--r12);background:var(--as);color:var(--ac);display:flex;align-items:center;justify-content:center;margin:0 auto 10px;}
.sup-card-ico svg{width:20px;height:20px;}
.sup-card-t{font-family:var(--fd);font-size:13px;font-weight:700;color:var(--t1);margin-bottom:4px;text-transform:uppercase;}
.sup-card-d{font-size:11.5px;color:var(--t4);line-height:1.5;}
.faq-item{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r12);margin-bottom:6px;overflow:hidden;}
.faq-q{padding:13px 15px;font-size:12.5px;font-weight:700;color:var(--t1);cursor:pointer;display:flex;justify-content:space-between;align-items:center;}
.faq-q:hover{background:var(--sf2);}
.faq-a{padding:0 15px 13px;font-size:12px;color:var(--t3);line-height:1.65;border-top:1px solid var(--bd);padding-top:10px;}

.ticket-row{display:flex;align-items:center;gap:12px;padding:13px 14px;background:var(--sf);border:1px solid var(--bd);border-radius:var(--r14);margin-bottom:7px;cursor:pointer;transition:all .15s;}
.ticket-row:hover{border-color:var(--ac);box-shadow:var(--s2);}
.ticket-num{font-family:var(--fm);font-size:10.5px;color:var(--t5);flex-shrink:0;width:52px;}
.ticket-info{flex:1;min-width:0;}
.ticket-subj{font-size:12.5px;font-weight:700;color:var(--t1);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.ticket-meta{font-size:10.5px;color:var(--t4);margin-top:2px;}
.ticket-status{flex-shrink:0;}
.status-open{background:rgba(201,162,39,.14);color:var(--brass-bright);}
[data-theme=light] .status-open{color:var(--brass-dim);}
.status-review{background:rgba(138,145,130,.14);color:var(--steel);}
.status-resolved{background:var(--olv-l);color:var(--olive-300);}
[data-theme=light] .status-resolved{color:var(--olive-600);}
.priority-dot{width:6px;height:6px;border-radius:var(--rf);display:inline-block;margin-right:4px;}
.pr-low{background:var(--steel);}
.pr-normal{background:var(--brass);}
.pr-high{background:var(--blood-bright);}
.ticket-thread-msg{padding:12px 14px;border-radius:var(--r12);margin-bottom:8px;font-size:12.5px;line-height:1.6;}
.ticket-thread-msg.staff{background:var(--sf2);border:1px solid var(--bd);}
.ticket-thread-msg.you{background:var(--as);border:1px solid var(--as3);}
.ticket-thread-who{font-size:10.5px;font-weight:700;color:var(--t4);margin-bottom:4px;text-transform:uppercase;letter-spacing:.04em;}

`;

/* ============================================================
   SEED DATA
   ============================================================ */
const PH = (seed,w,h)=>"https://picsum.photos/seed/"+seed+"/"+w+"/"+h;

const RANKS = ["Recruit","Private","Private First Class","Corporal","Sergeant","Staff Sergeant","Sergeant First Class","Master Sergeant","2nd Lieutenant","1st Lieutenant","Captain","Major","Lt. Colonel","Colonel"];

const SEED = {
  units:[
    {id:1,name:"1st Recon Company",ico:"🎖️",bg:"linear-gradient(135deg,#1a2a10,#4B5320)",banner:PH("recon-unit",600,200),members:1240,posts:340,notif:true,count:5,followed:true,desc:"Forward scouting, reconnaissance drills, and terrain callouts. For members who like to move quiet and report first."},
    {id:2,name:"Ironclad Armor Battalion",ico:"🛡️",bg:"linear-gradient(135deg,#241408,#7A1F1F)",banner:PH("armor-unit",600,200),members:870,posts:210,notif:false,count:2,followed:false,desc:"Vehicle crews and armor tactics. Formation discipline, convoy ops, and maintenance culture."},
    {id:3,name:"Field Medical Corps",ico:"⚕️",bg:"linear-gradient(135deg,#0f1a1a,#2f5a4f)",banner:PH("medic-unit",600,200),members:640,posts:180,notif:true,count:1,followed:true,desc:"Combat medics and field aid training. Casualty response drills and first-aid roleplay standards."},
    {id:4,name:"Delta Training Cadre",ico:"⭐",bg:"linear-gradient(135deg,#221a08,#C9A227)",banner:PH("cadre-unit",600,200),members:2100,posts:540,notif:false,count:0,followed:false,desc:"Boot-camp instructors who run onboarding for every new recruit. Realism-first, respect always."},
  ],
  users:{
    kingbob:{id:"kingbob",name:"Kingbob",initials:"KB",rank:"Colonel",role:"Commanding Officer · Owner",photo:PH("kingbob-tag",120,120),bio:"Founded Army Hub to teach the real weight of service through disciplined, respectful role-play. Runs command briefings every Friday.",followers:4210,following:38,joined:"Jan 2024",unitId:1},
    jaxon:{id:"jaxon",name:"jaxon39959",initials:"JX",rank:"Lt. Colonel",role:"Executive Officer · Co-Owner & Dev",photo:PH("jaxon-tag",120,120),bio:"Builds the systems that keep Army Hub running — rank engine, comms, the whole backbone. Second in command.",followers:2870,following:52,joined:"Jan 2024",unitId:1},
    tommy:{id:"tommy",name:"Tommy",initials:"TM",rank:"Major",role:"S4 Logistics · Investor & Lead Dev",photo:PH("tommy-tag",120,120),bio:"Keeps the supply lines and the codebase both running clean. Ask him about the Merit Credit ledger.",followers:1640,following:64,joined:"Feb 2024",unitId:2},
    gurro:{id:"gurro",name:"Gurro",initials:"GR",rank:"Major",role:"S3 Operations · Investor & Lead Dev",photo:PH("gurro-tag",120,120),bio:"Plans and schedules every live operation on the calendar. If it's on the ops board, Gurro signed off on it.",followers:1510,following:47,joined:"Feb 2024",unitId:2},
    silverback:{id:"silverback",name:"Silverback",initials:"SB",rank:"Captain",role:"Systems Developer",photo:PH("silverback-tag",120,120),bio:"Full-stack on the Hub. Currently rebuilding the readiness board.",followers:980,following:71,joined:"Mar 2024",unitId:3},
    mrwhite:{id:"mrwhite",name:"Mr. White",initials:"MW",rank:"Captain",role:"Systems Developer",photo:PH("mrwhite-tag",120,120),bio:"Works comms infrastructure and the ticketing desk. DM him if something's broken.",followers:860,following:39,joined:"Mar 2024",unitId:1},
    south:{id:"south",name:"South",initials:"SO",rank:"Captain",role:"Systems Developer",photo:PH("south-tag",120,120),bio:"Front-line UI dev. Believes a clean interface is a form of respect for the people using it.",followers:910,following:44,joined:"Apr 2024",unitId:4},
    "doc-reyes":{id:"doc-reyes",name:"Doc Reyes",initials:"DR",rank:"Staff Sergeant",role:"Combat Medic · Field Medical Corps",photo:PH("reyes-tag",120,120),bio:"Runs the field-aid roleplay standard everyone else copies. Casualty response drills every Sunday.",followers:640,following:112,joined:"May 2024",unitId:3},
    raven:{id:"raven",name:"Raven",initials:"RV",rank:"Corporal",role:"Recon Specialist · 1st Recon Company",photo:PH("raven-tag",120,120),bio:"Scouts the maps before anyone else touches them. Quiet feed, loud results.",followers:410,following:88,joined:"Jun 2024",unitId:1},
    you:{id:"you",name:"Your Name",initials:"YO",rank:"Private",role:"1st Recon Company",photo:null,bio:"New to the Hub. Working toward Private First Class.",followers:140,following:64,joined:"Jul 2024",unitId:1},
  },
  posts:[
    {id:1,authorId:"kingbob",time:"2h",body:"Command briefing recap: readiness across all four units is holding above 90% this week. Good discipline out there, soldiers. Keep it up going into the weekend muster.",image:PH("post-briefing",700,420),tags:["Command","Readiness"],likes:212,comments:3,shares:34,unitId:null},
    {id:2,authorId:"raven",time:"5h",body:"Ran a night recon sweep of the northern ridge — clean sightlines, two good rally points marked for next op. Full map notes going up in the unit channel.",tags:["Recon","OpsPrep"],likes:89,comments:2,shares:11,unitId:null},
    {id:3,authorId:"doc-reyes",time:"1d",body:"New members: casualty response drills run every Sunday 1900 hrs. No prior medic experience needed — we teach the standard from the ground up.",tags:["Training","Medical"],likes:97,comments:2,shares:22,unitId:null},
    {id:4,authorId:"gurro",time:"3h",body:"Ironclad convoy exercise logged 14 vehicles in formation with zero collisions — best run we've had. Full after-action report posted below.",tags:["Armor","Convoy"],likes:74,comments:1,shares:9,unitId:2},
    {id:5,authorId:"mrwhite",time:"6h",body:"Recon channel encryption upgraded — comms should feel snappier during live ops now. Report any lag to the duty desk.",tags:["Comms","Systems"],likes:58,comments:2,shares:6,unitId:1},
    {id:6,authorId:"south",time:"2d",body:"Delta Cadre onboarding numbers are up 20% this month. New recruits — the training grounds walkthrough is the fastest way to your first promotion.",tags:["Training","Recruits"],likes:66,comments:2,shares:8,unitId:4},
  ],
  comments:{
    1:[
      {id:101,authorId:"jaxon",text:"Numbers back this up — muster attendance is the highest it's been all quarter.",time:"1h",likes:9,replies:[{id:1011,authorId:"kingbob",text:"Good work keeping that on track, XO.",time:"45m",likes:4}]},
      {id:102,authorId:"tommy",text:"Merit Credit payouts for this week's readiness bonus go out tonight.",time:"40m",likes:5,replies:[]},
      {id:103,authorId:"you",text:"Proud to be part of it, sir.",time:"20m",likes:1,replies:[]},
    ],
    2:[
      {id:201,authorId:"kingbob",text:"Good find on the second rally point — add it to the ops map for next week.",time:"3h",likes:6,replies:[]},
      {id:202,authorId:"doc-reyes",text:"Northern ridge is a good staging spot for medevac too, noted.",time:"2h",likes:2,replies:[]},
    ],
    3:[
      {id:301,authorId:"you",text:"Signing up for Sunday. First time — any gear I should bring?",time:"18h",likes:0,replies:[{id:3011,authorId:"doc-reyes",text:"Just show up, we issue training kits on site.",time:"17h",likes:3}]},
    ],
    4:[
      {id:401,authorId:"silverback",text:"Zero collisions across 14 vehicles is genuinely impressive coordination.",time:"2h",likes:7,replies:[]},
    ],
    5:[{id:501,authorId:"raven",text:"Comms already feel a lot snappier tonight, thanks Captain.",time:"4h",likes:4,replies:[]}],
    6:[{id:601,authorId:"you",text:"The onboarding walkthrough is what got me here. Solid work.",time:"1d",likes:2,replies:[]}],
  },
  conversations:[
    {id:1,userId:"kingbob",preview:"Good work on last night's briefing report",time:"2m",unread:2,messages:[
      {id:1,me:false,text:"Solid sitrep last night, Private.",time:"10:30"},
      {id:2,me:true,text:"Thank you, sir. Trying to keep the reports tight.",time:"10:32"},
      {id:3,me:false,text:"Keep it up — good work on last night's briefing report.",time:"10:45"},
    ]},
    {id:2,userId:"doc-reyes",preview:"Sunday drill starts at 1900 sharp",time:"1h",unread:1,messages:[
      {id:1,me:false,text:"You're signed up for Sunday's casualty response drill.",time:"9:00"},
      {id:2,me:true,text:"Copy that. Anything to prep beforehand?",time:"9:10"},
      {id:3,me:false,text:"Just show up — Sunday drill starts at 1900 sharp.",time:"9:15"},
    ]},
    {id:3,userId:"mrwhite",preview:"Comms channel is fixed, try it now",time:"3h",unread:0,messages:[
      {id:1,me:false,text:"Heard you had lag in the recon channel — should be fixed now.",time:"8:00"},
      {id:2,me:false,text:"Comms channel is fixed, try it now.",time:"8:01"},
    ]},
  ],
  transactions:[
    {id:1,type:"in",title:"Weekly Readiness Bonus",sub:"Command Payout",amount:"+1,250 MC",date:"Today, 9:14am",wallet:"mc"},
    {id:2,type:"out",title:"Requisition — Digital Camo Skin",sub:"Quartermaster Store",amount:"−800 MC",date:"Yesterday",wallet:"mc"},
    {id:3,type:"in",title:"Field Cash Received",sub:"From Raven",amount:"+₣500",date:"Jun 4",wallet:"fc"},
    {id:4,type:"out",title:"Operation Entry Fee",sub:"Night Raid — 1st Recon",amount:"−300 MC",date:"Jun 3",wallet:"mc"},
    {id:5,type:"out",title:"Field Cash Sent",sub:"To Doc Reyes",amount:"−₣200",date:"Jun 2",wallet:"fc"},
    {id:6,type:"in",title:"Merit Credit Exchange",sub:"Quartermaster Rate",amount:"+2,000 MC",date:"Jun 1",wallet:"mc"},
  ],
  tickets:[
    {id:"T-1042",subj:"Rank promotion never processed",cat:"Ranks & Promotions",priority:"normal",status:"review",time:"2d ago",thread:[
      {who:"you",text:"I completed the Corporal drill checklist last week but I'm still showing Private First Class.",time:"2d ago"},
      {who:"staff",name:"Tommy · S4 Logistics",text:"Looking into your drill log now — I see the completion, the rank engine just hadn't synced. Give it 24 hrs.",time:"1d ago"},
    ]},
    {id:"T-1039",subj:"Can't join Ironclad Armor Battalion",cat:"Units",priority:"low",status:"resolved",time:"5d ago",thread:[
      {who:"you",text:"The Follow button on Ironclad isn't responding.",time:"5d ago"},
      {who:"staff",name:"South · Systems Dev",text:"Fixed — was a caching issue on unit pages. You're good to join now.",time:"4d ago"},
    ]},
  ],
  alerts:[
    {id:1,cat:"promo",group:"today",ico:"🎖️",title:"Promotion eligible: Private First Class",body:"You've completed the drill requirements. Command review pending.",time:"2m ago",unread:true},
    {id:2,cat:"comms",group:"today",ico:"💬",title:"New message from Kingbob",body:"Good work on last night's briefing report.",time:"15m ago",unread:true},
    {id:3,cat:"unit",group:"today",ico:"🎖️",title:"1st Recon Company",body:"5 new sitreps posted in your unit.",time:"1h ago",unread:true},
    {id:4,cat:"ops",group:"earlier",ico:"🧭",title:"Operation scheduled: Night Raid",body:"1st Recon Company · Saturday 2000 hrs.",time:"3h ago",unread:false},
    {id:5,cat:"promo",group:"earlier",ico:"📈",title:"Readiness milestone reached",body:"Delta Training Cadre hit 90% onboarding completion.",time:"5h ago",unread:false},
    {id:6,cat:"system",group:"earlier",ico:"🔒",title:"New login detected",body:"Login from a new device — verify if this wasn't you.",time:"Yesterday",unread:false},
    {id:7,cat:"comms",group:"earlier",ico:"💳",title:"Field Cash received",body:"+₣500 from Raven.",time:"Jun 4",unread:false},
  ],
};

const fmt = n=> n>=1e6?(n/1e6).toFixed(1)+"M":n>=1000?(n/1000).toFixed(1).replace(".0","")+"K":String(n);
const nowTime = ()=> new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});

const SocialCtx = React.createContext(null);
function useSocial(){ return React.useContext(SocialCtx); }

/* ============================================================
   ICONS
   ============================================================ */
const I = {
  Insignia:(p)=><svg {...p} viewBox="0 0 24 24" fill="currentColor"><path d="M12 2 3 7v3l9 5 9-5V7L12 2zm0 12-9-5v3l9 5 9-5v-3l-9 5z"/></svg>,
  Star:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15 9 22 9.5 16.5 14.5 18 22 12 18 6 22 7.5 14.5 2 9.5 9 9 12 2"/></svg>,
  Feed:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 11a9 9 0 019 9"/><path d="M4 4a16 16 0 0116 16"/><circle cx="5" cy="19" r="1"/></svg>,
  Intel:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><path d="M11 8v3l2 2"/></svg>,
  Armory:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2 3 6v6c0 5 4 8.5 9 10 5-1.5 9-5 9-10V6z"/><path d="M9 12l2 2 4-4"/></svg>,
  Comms:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4l16 8-16 8V4z"/><path d="M4 12h6"/></svg>,
  Bell:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>,
  Help:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  Plus:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Search:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Filter:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
  Send:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  Heart:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
  Comment:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>,
  Share:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>,
  Bookmark:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z"/></svg>,
  ArrowR:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  ArrowL:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>,
  Check:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  X:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Globe:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/></svg>,
  Users:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>,
  TrendUp:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>,
  ArrowUr:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>,
  ArrowDl:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="17" y1="7" x2="7" y2="17"/><polyline points="17 17 7 17 7 7"/></svg>,
  Info:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>,
  Settings:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/></svg>,
  Moon:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>,
  Sun:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>,
  Lock:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>,
  Shield:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  User:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  Edit:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>,
  LogOut:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>,
  ChevR:(p)=><svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>,
  ChevD:(p)=><svg {...p} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>,
  Package:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 002 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
  Phone:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.81a19.79 19.79 0 01-3.07-8.63A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.18 6.18l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>,
  Image:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>,
  CreditCard:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>,
  Download:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  Swap:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 014-4h14"/><polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>,
  MoreV:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/></svg>,
  Trash:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4h6v2"/></svg>,
  Ban:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/></svg>,
  Palette:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 011.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>,
  Ticket:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 9a3 3 0 100 6v2a2 2 0 002 2h16a2 2 0 002-2v-2a3 3 0 100-6V7a2 2 0 00-2-2H4a2 2 0 00-2 2z"/><line x1="13" y1="5" x2="13" y2="19" strokeDasharray="2 2"/></svg>,
  Compass:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>,
  Radio:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 010 8.48M7.76 16.24a6 6 0 010-8.48M19.07 4.93a10 10 0 010 14.14M4.93 19.07a10 10 0 010-14.14"/></svg>,
  Target:()=><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>,
};

/* ============================================================
   PRIMITIVES
   ============================================================ */
function Toasts({list}){
  return <div className="toast-area">{list.map(t=>(
    <div key={t.id} className={"toast "+t.type}>
      <span style={{fontSize:15}}>{t.type==="ok"?"✅":t.type==="err"?"⚠️":"ℹ️"}</span>
      <span>{t.msg}</span>
    </div>
  ))}</div>;
}

function Modal({open,onClose,title,wide,lg,sheet,children,footer}){
  if(!open) return null;
  return(
    <div className={"overlay"+(sheet?" mob-sheet":"")} onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className={"mbox"+(wide?" mbox-wide":lg?" mbox-lg":"")}>
        <div className="mhd">
          <span className="mt">{title}</span>
          <button className="ib" onClick={onClose}><I.X/></button>
        </div>
        <div className="mbody">{children}</div>
        {footer&&<div className="mfoot">{footer}</div>}
      </div>
    </div>
  );
}

function Av({user,size,green}){
  const has=user&&user.photo;
  return <div className={"av av-"+(size||"md")+" "+(green?"av-g":"av-c")}>
    {has?<img className="av-img" src={user.photo} alt={user.name}/>:(user?user.initials:"")}
  </div>;
}

function Toggle({on,set}){
  return <button className={"tog "+(on?"on":"off")} onClick={()=>set(v=>!v)}><div className="tog-k"/></button>;
}

function ProgBar({value,max,label}){
  const p=Math.min(100,Math.round((value/max)*100));
  return <div>
    <div className="pi"><span>{label||(fmt(value)+" MC raised")}</span><span style={{fontWeight:700}}>{p}%</span></div>
    <div className="pt"><div className="pf" style={{width:p+"%"}}/></div>
  </div>;
}

function LikeButton({liked,count,label,small,onToggle}){
  return (
    <button
      type="button"
      className={"post-act"+(liked?" liked":"")+(small?" post-act-small":"")}
      onClick={(e)=>{e.stopPropagation(); onToggle&&onToggle();}}
    >
      <I.Heart/>{label||count!=null?count:"Like"}
    </button>
  );
}

function RankChip({rank}){
  return <span className="rank-chip"><I.Star/>{rank}</span>;
}

/* Profile popover */
function ProfilePopover({user,open,onClose}){
  const ctx=useSocial();
  const ref=useRef(null);
  const [anchorClass,setAnchorClass]=useState("measuring");
  useEffect(()=>{
    function h(e){if(ref.current&&!ref.current.contains(e.target))onClose();}
    if(open) document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[open]);
  useEffect(()=>{
    if(!open||!ref.current) return;
    const rect=ref.current.getBoundingClientRect();
    setAnchorClass(rect.right>window.innerWidth-8?"anchor-right":"");
  },[open]);
  if(!open||!user||!ctx) return null;
  const {following,onToggleFollow,onDM,onSeeProfile}=ctx;
  const isFollowing=!!following[user.id];
  return(
    <div className={"profile-pop "+anchorClass} ref={ref} onClick={e=>e.stopPropagation()}>
      <div className="pp-top">
        <Av user={user} size="lg" green/>
        <div><div className="pp-name">{user.name}</div><div className="pp-role">{user.rank} · {user.role}</div></div>
      </div>
      <div className="pp-stats"><span><b>{user.followers?.toLocaleString()}</b> followers</span><span><b>{user.following}</b> following</span></div>
      <div className="pp-acts">
        <button className="pp-btn" onClick={()=>{onDM(user);onClose();}}><I.Comms/>Comm</button>
        <button className={"pp-btn"+(isFollowing?" following":" primary")} onClick={()=>onToggleFollow(user.id)}>
          {isFollowing?<><I.Check/>Following</>:<><I.Plus/>Follow</>}
        </button>
        <button className="pp-btn" onClick={()=>{onSeeProfile(user.id);onClose();}}><I.User/>Record</button>
      </div>
    </div>
  );
}

function AuthorTrigger({userId,size}){
  const ctx=useSocial();
  const [open,setOpen]=useState(false);
  if(!ctx) return null;
  const {users,onSeeProfile}=ctx;
  const user=users[userId];
  if(!user) return null;
  const isMe=userId==="you";
  return(
    <div className="profile-pop-anchor">
      <button className="author-trigger" onClick={e=>{e.stopPropagation();setOpen(v=>!v);}}>
        <Av user={user} size={size||"md"}/>
        <div>
          <div className="author-name-link">{user.name}</div>
          <div className="post-meta"><RankChip rank={user.rank}/> · {user.role}</div>
        </div>
      </button>
      {open&&(isMe?(
        <div className="profile-pop" onClick={e=>e.stopPropagation()}>
          <div className="pp-top"><Av user={user} size="lg" green/><div><div className="pp-name">{user.name}</div><div className="pp-role">{user.rank} · {user.role}</div></div></div>
          <button className="pp-btn primary" style={{width:"100%"}} onClick={()=>{onSeeProfile(userId);setOpen(false);}}><I.User/>View Service Record</button>
        </div>
      ):(
        <ProfilePopover user={user} open={open} onClose={()=>setOpen(false)}/>
      ))}
    </div>
  );
}

function AuthorName({userId,style}){
  const ctx=useSocial();
  const [open,setOpen]=useState(false);
  if(!ctx) return null;
  const {users}=ctx;
  const user=users[userId];
  if(!user) return <span style={style}>{userId}</span>;
  return(
    <div className="profile-pop-anchor" style={{display:"inline-block"}}>
      <span className="author-name-link" style={{cursor:"pointer",...style}} onClick={e=>{e.stopPropagation();setOpen(v=>!v);}}>{user.name}</span>
      {open&&<ProfilePopover user={user} open={open} onClose={()=>setOpen(false)}/>}
    </div>
  );
}

function UnitPopover({unit,open,onClose}){
  const ctx=useSocial();
  const ref=useRef(null);
  const [anchorClass,setAnchorClass]=useState("measuring");
  useEffect(()=>{
    function h(e){if(ref.current&&!ref.current.contains(e.target))onClose();}
    if(open) document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[open]);
  useEffect(()=>{
    if(!open||!ref.current) return;
    const rect=ref.current.getBoundingClientRect();
    setAnchorClass(rect.right>window.innerWidth-8?"anchor-right":"");
  },[open]);
  if(!open||!unit||!ctx) return null;
  const {onToggleFollowUnit,onGoUnit}=ctx;
  const isFollowing=unit.followed;
  return(
    <div className={"profile-pop "+anchorClass} ref={ref} onClick={e=>e.stopPropagation()} style={{width:264}}>
      <div className="mil-photo" style={{borderRadius:"var(--r12)",height:60,marginBottom:12}}><img src={unit.banner} alt={unit.name}/></div>
      <div className="pp-name" style={{marginBottom:2}}>{unit.name}</div>
      <div className="pp-stats" style={{marginBottom:10}}><span><b>{unit.members?.toLocaleString()}</b> members</span><span><b>{unit.posts}</b> sitreps</span></div>
      {unit.desc&&<div style={{fontSize:11.5,color:"var(--t3)",lineHeight:1.55,marginBottom:12}}>{unit.desc.slice(0,90)}{unit.desc.length>90?"…":""}</div>}
      <div className="pp-acts">
        <button className={"pp-btn"+(isFollowing?" following":" primary")} style={{flex:2}} onClick={()=>onToggleFollowUnit(unit.id)}>{isFollowing?<><I.Check/>Enlisted</>:<><I.Plus/>Enlist</>}</button>
        <button className="pp-btn" style={{flex:1}} onClick={()=>{onGoUnit(unit.id);onClose();}}><I.Globe/>Open</button>
      </div>
    </div>
  );
}

function UnitTrigger({unitId,children}){
  const ctx=useSocial();
  const [open,setOpen]=useState(false);
  if(!ctx) return children||null;
  const unit=(ctx.units||[]).find(u=>u.id===unitId);
  if(!unit) return children||null;
  return(
    <div className="profile-pop-anchor" style={{display:"inline-block"}}>
      <span className="author-name-link" style={{cursor:"pointer",display:"inline-flex",alignItems:"center",gap:4}} onClick={e=>{e.stopPropagation();setOpen(v=>!v);}}>
        {children||<>{unit.ico} {unit.name}</>}
      </span>
      {open&&<UnitPopover unit={unit} open={open} onClose={()=>setOpen(false)}/>}
    </div>
  );
}

function SaveFolderPanel({open,onClose,post,savedMap,onToggleSave,showToast}){
  const [folders,setFolders]=useState([
    {id:"f1",name:"Command Priority",ico:"⭐",color:"var(--brass)"},
    {id:"f2",name:"Recon Notes",ico:"🧭",color:"var(--olive-400)"},
    {id:"f3",name:"Training Refs",ico:"🎯",color:"var(--steel)"},
    {id:"f4",name:"Read Later",ico:"🔖",color:"var(--blood-bright)"},
  ]);
  const [newFolderOpen,setNewFolderOpen]=useState(false);
  const [newFolderName,setNewFolderName]=useState("");
  const postId=post?.id;
  const postSaves=savedMap[postId]||[];
  function folderCount(fid){ return Object.values(savedMap).filter(arr=>arr.includes(fid)).length; }
  function createFolder(){
    if(!newFolderName.trim()) return;
    const colors=["var(--brass)","var(--olive-400)","var(--steel)","var(--blood-bright)"];
    setFolders(p=>[...p,{id:"f"+Date.now(),name:newFolderName.trim(),ico:"📁",color:colors[Math.floor(Math.random()*colors.length)]}]);
    setNewFolderName("");setNewFolderOpen(false);
    showToast("ok","Folder created!");
  }
  return(
    <Modal open={open} onClose={onClose} title="Save to folder" sheet footer={<button className="btn btn-p btn-full" onClick={onClose}><I.Check/>Done</button>}>
      {post&&<div className="save-post-preview"><span style={{fontSize:16}}>📋</span><span className="save-post-label">Sitrep</span><span className="save-post-text">{post.body}</span></div>}
      {folders.map(f=>{
        const saved=postSaves.includes(f.id);
        const count=folderCount(f.id);
        return(
          <div key={f.id} className={"folder-row"+(saved?" saved":"")} onClick={()=>onToggleSave(postId,f.id)}>
            <div className="folder-ico" style={{color:f.color,background:"color-mix(in srgb, "+f.color+" 16%, transparent)"}}>{f.ico}</div>
            <div className="folder-info"><div className="folder-name">{f.name}</div><div className="folder-count">{count===0?"Empty":count+" saved"}</div></div>
            <div className="folder-check">{saved&&<I.Check/>}</div>
          </div>
        );
      })}
      {newFolderOpen?
        <div style={{display:"flex",gap:7,marginTop:8}}>
          <input className="field" placeholder="Folder name" value={newFolderName} onChange={e=>setNewFolderName(e.target.value)} onKeyDown={e=>e.key==="Enter"&&createFolder()} autoFocus/>
          <button className="btn btn-p btn-sm" onClick={createFolder}><I.Check/></button>
        </div>:
        <button className="btn btn-g btn-full" style={{marginTop:6,borderStyle:"dashed"}} onClick={()=>setNewFolderOpen(true)}><I.Plus/>New Folder</button>
      }
    </Modal>
  );
}

function SharePanel({open,onClose,post,users,showToast}){
  if(!post) return null;
  const recents=Object.values(users).filter(u=>u.id!=="you").slice(0,4);
  const shareVia=[
    {k:"copy",l:"Copy Link",ico:<I.Globe/>},{k:"unit",l:"Post to Unit",ico:<I.Users/>},
    {k:"encrypted",l:"Encrypted DM",ico:<I.Lock/>},{k:"radio",l:"Radio Net",ico:<I.Radio/>},
    {k:"pin",l:"Pin to Board",ico:<I.Target/>},{k:"more",l:"More",ico:<I.Share/>},
  ];
  function handleShareVia(l){ onClose(); showToast("ok",l+" — done."); }
  function handleSendTo(user){ onClose(); showToast("ok","Sitrep sent to "+user.name+"."); }
  return(
    <Modal open={open} onClose={onClose} title="Share Sitrep" sheet>
      <div className="sbar" style={{marginBottom:16}}><I.Search/><input placeholder="Search soldiers by name or unit…"/></div>
      <div style={{fontSize:"9.5px",fontWeight:700,letterSpacing:.8,textTransform:"uppercase",color:"var(--t5)",marginBottom:8}}>Recent Contacts</div>
      <div className="share-recent-row">
        {recents.map(u=>(
          <div key={u.id} className="share-recent-item" onClick={()=>handleSendTo(u)}>
            <Av user={u} size="lg" green/>
            <span className="share-recent-name">{u.name.split(" ")[0]}</span>
          </div>
        ))}
      </div>
      <div className="share-divider-row"><div className="share-divider-line"/><span className="share-divider-text">Or transmit via</span><div className="share-divider-line"/></div>
      <div className="share-via-grid">
        {shareVia.map(s=>(
          <div key={s.k} className="share-via-btn" onClick={()=>handleShareVia(s.l)}>
            <div className="share-via-ico">{s.ico}</div>
            <span className="share-via-label">{s.l}</span>
          </div>
        ))}
      </div>
    </Modal>
  );
}

function PostActionMenu({post,isOwner,onDelete,showToast}){
  const [open,setOpen]=useState(false);
  const [dropUp,setDropUp]=useState(false);
  const ref=useRef(null); const btnRef=useRef(null);
  useEffect(()=>{
    function h(e){if(ref.current&&!ref.current.contains(e.target))setOpen(false);}
    if(open) document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[open]);
  function handleToggle(e){
    e.stopPropagation();
    if(!open&&btnRef.current){
      const rect=btnRef.current.getBoundingClientRect();
      setDropUp(window.innerHeight-rect.bottom<260);
    }
    setOpen(v=>!v);
  }
  return(
    <div className="post-menu-anchor" ref={ref}>
      <button ref={btnRef} className="post-ico-btn" onClick={handleToggle}><I.MoreV/></button>
      {open&&(
        <div className={"post-menu-dd"+(dropUp?" drop-up":"")} onClick={e=>e.stopPropagation()}>
          {isOwner?<>
            <button className="pmd-item" onClick={()=>{setOpen(false);showToast("info","Edit not enabled in this build.");}}><I.Edit/>Edit Sitrep</button>
            <button className="pmd-item" onClick={()=>{setOpen(false);showToast("info","Pinned to command board.");}}><I.TrendUp/>Pin to Board</button>
            <button className="pmd-item" onClick={()=>{setOpen(false);showToast("ok","Link copied!");}}><I.Globe/>Copy Link</button>
            <div className="pmd-div"/>
            <button className="pmd-item danger" onClick={()=>{setOpen(false);onDelete&&onDelete(post);}}><I.Trash/>Delete Sitrep</button>
          </>:<>
            <button className="pmd-item" onClick={()=>{setOpen(false);showToast("ok","Link copied!");}}><I.Globe/>Copy Link</button>
            <button className="pmd-item" onClick={()=>{setOpen(false);showToast("info","Hidden from your feed.");}}><I.X/>Not Interested</button>
            <button className="pmd-item" onClick={()=>{setOpen(false);showToast("ok","Muted.");}}><I.Bell/>Mute Soldier</button>
            <div className="pmd-div"/>
            <button className="pmd-item danger" onClick={()=>{setOpen(false);showToast("ok","Reported to command.");}}><I.Ban/>Report Sitrep</button>
          </>}
        </div>
      )}
    </div>
  );
}

function CommentActionMenu({isOwner,onDelete,showToast}){
  const [open,setOpen]=useState(false);
  const [dropUp,setDropUp]=useState(false);
  const ref=useRef(null); const btnRef=useRef(null);
  useEffect(()=>{
    function h(e){if(ref.current&&!ref.current.contains(e.target))setOpen(false);}
    if(open) document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[open]);
  function handleToggle(e){
    e.stopPropagation();
    if(!open&&btnRef.current){
      const rect=btnRef.current.getBoundingClientRect();
      setDropUp(window.innerHeight-rect.bottom<160);
    }
    setOpen(v=>!v);
  }
  return(
    <div className="comment-menu-anchor" ref={ref}>
      <button ref={btnRef} className="comment-menu-trigger" onClick={handleToggle}><I.MoreV/></button>
      {open&&(
        <div className={"comment-menu-dd"+(dropUp?" drop-up":"")} onClick={e=>e.stopPropagation()}>
          {isOwner?
            <button className="pmd-item danger" onClick={()=>{setOpen(false);onDelete&&onDelete();}}><I.Trash/>Delete</button>:
            <><button className="pmd-item" onClick={()=>{setOpen(false);showToast("ok","Muted.");}}><I.Bell/>Mute</button>
              <button className="pmd-item danger" onClick={()=>{setOpen(false);showToast("ok","Reported.");}}><I.Ban/>Report</button></>
          }
        </div>
      )}
    </div>
  );
}

/* ============================================================
   COMMAND FEED — Sitrep / File Report / Units
   ============================================================ */
function CommandSection({showToast,onGoToComms,pendingUnitId,onConsumePendingUnit}){
  const [page,setPage]=useState({type:"feed"});
  const [tab,setTab]=useState("sitrep");
  const [posts,setPosts]=useState(SEED.posts);
  const [comments,setComments]=useState(SEED.comments);
  const [units,setUnits]=useState(SEED.units);
  const [users]=useState(SEED.users);
  const [liked,setLiked]=useState({});
  const [following,setFollowing]=useState({});
  const [compose,setCompose]=useState("");
  const [reqUnitOpen,setReqUnitOpen]=useState(false);
  const [savedMap,setSavedMap]=useState({});
  const [saveOpen,setSaveOpen]=useState(null);
  const [shareOpen,setShareOpen]=useState(null);
  const [discoverSearch,setDiscoverSearch]=useState("");
  const [discoverFilter,setDiscoverFilter]=useState("All");
  const [filterDropOpen,setFilterDropOpen]=useState(false);
  const filterRef=useRef(null);
  useEffect(()=>{
    function h(e){if(filterRef.current&&!filterRef.current.contains(e.target))setFilterDropOpen(false);}
    if(filterDropOpen) document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[filterDropOpen]);

  function toggleLike(id){
    setLiked(p=>({...p,[id]:!p[id]}));
    setPosts(p=>p.map(x=>x.id===id?{...x,likes:x.likes+(liked[id]?-1:1)}:x));
  }
  function submitPost(unitId){
    if(!compose.trim()) return;
    const tagMatches=compose.match(/#([a-zA-Z0-9_]+)/g)||[];
    const extractedTags=[...new Set(tagMatches.map(t=>t.slice(1)))];
    const cleanBody=compose.replace(/#([a-zA-Z0-9_]+)/g,"").replace(/\s{2,}/g," ").trim();
    const newPost={id:Date.now(),authorId:"you",time:"now",body:cleanBody,tags:extractedTags,likes:0,comments:0,shares:0,unitId:unitId||null};
    setPosts(p=>[newPost,...p]);
    setCompose("");
    if(unitId) setUnits(p=>p.map(u=>u.id===unitId?{...u,posts:u.posts+1}:u));
    else setTab("sitrep");
    showToast("ok","Sitrep filed.");
  }
  function toggleFollow(userId){setFollowing(p=>({...p,[userId]:!p[userId]}));}
  function toggleFollowUnit(id){setUnits(p=>p.map(u=>u.id===id?{...u,followed:!u.followed,members:u.members+(u.followed?-1:1)}:u));}
  function toggleNotif(id){setUnits(p=>p.map(u=>u.id===id?{...u,notif:!u.notif}:u));}
  function toggleSave(postId,folderId){
    setSavedMap(p=>{const cur=p[postId]||[];const next=cur.includes(folderId)?cur.filter(f=>f!==folderId):[...cur,folderId];return {...p,[postId]:next};});
  }
  function handleDM(user){ showToast("info","Opening comms with "+user.name+"…"); onGoToComms&&onGoToComms(); }
  function goProfile(userId){setPage({type:"profile",userId});}
  function goPost(postId,highlightCommentId){setPage({type:"post",postId,highlightCommentId:highlightCommentId||null});}
  function goUnit(unitId){ setUnits(p=>p.map(u=>u.id===unitId?{...u,count:0}:u)); setPage({type:"unit",unitId}); }
  function goFeed(){setPage({type:"feed"});}

  useEffect(()=>{
    if(pendingUnitId){
      goUnit(pendingUnitId);
      onConsumePendingUnit&&onConsumePendingUnit();
    }
    // eslint-disable-next-line
  },[pendingUnitId]);

  const socialCtxValue={users,units,following,onToggleFollow:toggleFollow,onToggleFollowUnit:toggleFollowUnit,onDM:handleDM,onSeeProfile:goProfile,onGoUnit:goUnit};

  const filteredPosts=posts.filter(p=>{
    if(p.unitId) return false;
    const q=discoverSearch.trim().toLowerCase();
    const matchesSearch=!q||p.body.toLowerCase().includes(q)||(p.tags||[]).some(t=>t.toLowerCase().includes(q))||(users[p.authorId]?.name||"").toLowerCase().includes(q);
    const matchesFilter=discoverFilter==="All"||(p.tags||[]).some(t=>t.toLowerCase()===discoverFilter.toLowerCase());
    return matchesSearch&&matchesFilter;
  });

  function PostCard({p}){
    const isOwner=p.authorId==="you";
    return(
      <div className={"post-card"+(p.image?" has-media":"")}>
        <div className="post-hd">
          <AuthorTrigger userId={p.authorId}/>
          <div style={{display:"flex",alignItems:"center",gap:6,marginLeft:"auto"}}>
            {p.unitId&&(
              <UnitTrigger unitId={p.unitId}>
                <span style={{fontSize:10.5,color:"var(--ac)",fontWeight:700,background:"var(--as)",padding:"2px 8px",borderRadius:"var(--rf)",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:3,fontFamily:"var(--fm)",textTransform:"uppercase"}}>
                  {(socialCtxValue.units||[]).find(u=>u.id===p.unitId)?.ico} Unit
                </span>
              </UnitTrigger>
            )}
            <PostActionMenu post={p} isOwner={isOwner} onDelete={()=>showToast("ok","Sitrep deleted.")} showToast={showToast}/>
          </div>
        </div>
        <div className="post-content" onClick={()=>goPost(p.id)} style={{cursor:"pointer"}}>
          <div className="post-text-col">
            <div className="post-body">{p.body}</div>
            {!p.image&&p.tags&&p.tags.length>0&&<div className="post-tags">{p.tags.map(t=><span key={t} className="post-tag">#{t}</span>)}</div>}
          </div>
          {p.image&&<div className="mil-photo post-img"><img src={p.image} alt=""/></div>}
        </div>
        {p.image&&p.tags&&p.tags.length>0&&<div className="post-tags">{p.tags.map(t=><span key={t} className="post-tag">#{t}</span>)}</div>}
        <div className="post-acts">
          <LikeButton liked={!!liked[p.id]} count={p.likes+(liked[p.id]?1:0)} onToggle={()=>toggleLike(p.id)}/>
          <button className="post-act" onClick={()=>goPost(p.id)}><I.Comment/>{(comments[p.id]||[]).reduce((n,c)=>n+1+(c.replies?.length||0),0)}</button>
          <button className="post-act" onClick={e=>{e.stopPropagation();setShareOpen(p);}}><I.Share/>{p.shares}</button>
          <button className="post-act post-act-save" onClick={e=>{e.stopPropagation();setSaveOpen(p);}}><I.Bookmark/></button>
        </div>
      </div>
    );
  }

  return(
    <SocialCtx.Provider value={socialCtxValue}>
    <div className="main">
      <div className="sub-hd">
        {[["sitrep","Sitrep"],["file","File Report"],["units","Units"]].map(([k,l])=>(
          <button key={k} className={"sub-tab"+(tab===k?" on":"")} onClick={()=>setTab(k)}>{l}</button>
        ))}
      </div>
      <div className="scroll">
        {tab==="sitrep"&&<>
          <div className="fbar">
            <div className="sbar"><I.Search/><input placeholder="Search sitreps, soldiers, tags…" value={discoverSearch} onChange={e=>setDiscoverSearch(e.target.value)}/></div>
            <div className="filter-dd-anchor" ref={filterRef}>
              <button className="btn btn-g btn-sm" onClick={()=>setFilterDropOpen(v=>!v)}><I.Filter/>{discoverFilter}<I.ChevD style={{width:11,height:11,marginLeft:2}}/></button>
              {filterDropOpen&&(
                <div className="filter-dd">
                  {["All","Command","Recon","Training","Comms","Armor"].map(c=>(
                    <button key={c} className={"filter-dd-item"+(discoverFilter===c?" on":"")} onClick={()=>{setDiscoverFilter(c);setFilterDropOpen(false);}}>
                      {discoverFilter===c&&<I.Check/>}{c}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <div className="post-feed">
            {filteredPosts.map(p=><PostCard key={p.id} p={p}/>)}
            {filteredPosts.length===0&&<div className="empty"><div className="empty-ico">🔍</div><div className="empty-t">No sitreps found</div><div className="empty-s">Try a different search or filter</div></div>}
          </div>
        </>}
        {tab==="file"&&<div style={{maxWidth:560}}>
          <p className="subsh">File a sitrep with the whole Hub — training updates, ops notes, or recruitment calls. Use #hashtags to tag topics.</p>
          <div className="compose-box">
            <div style={{display:"flex",gap:10,marginBottom:10}}>
              <Av user={users.you} size="lg" green/>
              <textarea className="compose-input" placeholder="What's the status, Private? Use #hashtags to tag topics." value={compose} onChange={e=>setCompose(e.target.value)} rows={4}/>
            </div>
            {(compose.match(/#([a-zA-Z0-9_]+)/g)||[]).length>0&&(
              <div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:10,paddingTop:8,borderTop:"1px solid var(--bd)"}}>
                <span style={{fontSize:10.5,color:"var(--t4)",fontWeight:700,marginRight:2}}>Tags:</span>
                {[...new Set((compose.match(/#([a-zA-Z0-9_]+)/g)||[]).map(t=>t.slice(1)))].map(t=><span key={t} className="post-tag">#{t}</span>)}
              </div>
            )}
            <div className="compose-foot">
              <div style={{display:"flex",gap:4}}>{[I.Image,I.Compass,I.Globe].map((IC,i)=><button key={i} className="ib"><IC/></button>)}</div>
              <button className="btn btn-p" onClick={()=>submitPost(null)} disabled={!compose.trim()}><I.Send/>File Sitrep</button>
            </div>
          </div>
          <div className="notice ni"><I.Info/><span>Type #hashtags anywhere — they're auto-extracted as tags when you file.</span></div>
        </div>}
        {tab==="units"&&<>
          <div className="stat-row">
            {[["🎖️","12,400+","Enlisted"],["🌍","24","Regions Active"],["⭐","340","Command Staff"],["💬","8,900+","Sitreps / Month"]].map(([ic,v,l])=>(
              <div key={l} className="stat-tile"><div className="stat-ico">{ic}</div><div className="stat-v">{v}</div><div className="stat-l">{l}</div></div>
            ))}
          </div>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
            <div className="sh" style={{marginBottom:0}}>Units</div>
            <button className="btn btn-p btn-sm" onClick={()=>setReqUnitOpen(true)}><I.Plus/>Request a Unit</button>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(165px,1fr))",gap:8,marginBottom:18}}>
            {units.map(u=>(
              <div key={u.id} className="comm-card" onClick={()=>goUnit(u.id)}>
                <div className="mil-photo comm-banner">
                  <img src={u.banner} alt={u.name}/>
                  <span className="comm-banner-badge">{u.ico}</span>
                  <button className={"comm-notif-btn"+(u.notif?" active":"")} onClick={e=>{e.stopPropagation();toggleNotif(u.id);}}>
                    <I.Bell/>{u.count>0&&<span className="comm-notif-count">{u.count}</span>}
                  </button>
                </div>
                <div className="comm-body">
                  <div className="comm-name">{u.name}</div>
                  <div className="comm-meta">{u.members.toLocaleString()} enlisted · {u.posts} sitreps</div>
                  <button className={"btn btn-sm btn-full"+(u.followed?" btn-g":" btn-p")} onClick={e=>{e.stopPropagation();toggleFollowUnit(u.id);}}>{u.followed?"Enlisted":"Enlist"}</button>
                </div>
              </div>
            ))}
          </div>
          <div className="sh">Command Staff</div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(165px,1fr))",gap:8}}>
            {Object.values(users).filter(u=>u.id!=="you").map(u=>(
              <div key={u.id} className="card card-p" style={{textAlign:"center",cursor:"pointer"}} onClick={()=>goProfile(u.id)}>
                <div style={{display:"flex",justifyContent:"center",marginBottom:8}}><Av user={u} size="lg" green/></div>
                <div style={{fontWeight:700,fontSize:12.5,color:"var(--t1)",marginBottom:2}}>{u.name}</div>
                <div style={{fontSize:10.5,color:"var(--ac)",fontWeight:700,marginBottom:1,fontFamily:"var(--fm)",textTransform:"uppercase"}}>{u.rank}</div>
                <div style={{fontSize:11,color:"var(--t4)",marginBottom:9}}>{u.role}</div>
                <div style={{display:"flex",gap:4}} onClick={e=>e.stopPropagation()}>
                  <button className={"btn btn-sm"+(following[u.id]?" btn-g":" btn-p")} style={{flex:1}} onClick={()=>toggleFollow(u.id)}>{following[u.id]?"Following":"Follow"}</button>
                  <button className="btn btn-g btn-sm" onClick={()=>handleDM(u)}><I.Comms/></button>
                </div>
              </div>
            ))}
          </div>
        </>}
      </div>

      <Modal open={reqUnitOpen} onClose={()=>setReqUnitOpen(false)} title="Request a Unit" sheet
        footer={<><button className="btn btn-g" onClick={()=>setReqUnitOpen(false)}>Cancel</button><button className="btn btn-p" onClick={()=>{setReqUnitOpen(false);showToast("ok","Unit request submitted for command review!");}}><I.Check/>Submit Request</button></>}>
        <div className="notice nw"><I.Info/><span>Unit requests are reviewed by command staff before standing up. Approval usually takes 24–48 hours.</span></div>
        <div className="form-g"><label className="label">Unit Name</label><input className="field" placeholder="e.g. Night Recon Detachment"/></div>
        <div className="form-g"><label className="label">Focus Area</label><input className="field" placeholder="e.g. Recon, Armor, Medical…"/></div>
        <div className="form-g"><label className="label">Visibility</label>
          {[{k:"public",l:"Open Roster",s:"Anyone can enlist and view sitreps"},{k:"private",l:"Invite Only",s:"Sitreps hidden from non-members"}].map(v=>(
            <div key={v.k} className="pay-opt" style={{marginBottom:7}}><div style={{display:"flex",alignItems:"center",gap:10}}><div className="pay-radio"/><div><div style={{fontWeight:700,fontSize:12.5,color:"var(--t1)"}}>{v.l}</div><div style={{fontSize:11,color:"var(--t4)"}}>{v.s}</div></div></div></div>
          ))}
        </div>
        <div className="form-g"><label className="label">Description</label><textarea className="field textarea" placeholder="What is this unit about?"/></div>
      </Modal>

      <SaveFolderPanel open={!!saveOpen} onClose={()=>setSaveOpen(null)} post={saveOpen} savedMap={savedMap} onToggleSave={toggleSave} showToast={showToast}/>
      <SharePanel open={!!shareOpen} onClose={()=>setShareOpen(null)} post={shareOpen} users={users} showToast={showToast}/>
    </div>

    {page.type==="profile" && <ProfilePage userId={page.userId} users={users} posts={posts} comments={comments} following={following} onToggleFollow={toggleFollow} onDM={handleDM} onBack={goFeed} onGoPost={goPost} PostCardComp={PostCard}/>}
    {page.type==="post" && <PostView postId={page.postId} highlightCommentId={page.highlightCommentId} posts={posts} comments={comments} setComments={setComments} users={users} liked={liked} onToggleLike={toggleLike} onBack={goFeed} showToast={showToast} onSave={p=>setSaveOpen(p)} onShare={p=>setShareOpen(p)} onDeletePost={()=>{showToast("ok","Sitrep deleted.");goFeed();}}/>}
    {page.type==="unit" && <UnitFeed unit={units.find(u=>u.id===page.unitId)} posts={posts.filter(p=>p.unitId===page.unitId)} onBack={goFeed} onToggleFollow={toggleFollowUnit} onToggleNotif={toggleNotif} PostCardComp={PostCard}/>}
    </SocialCtx.Provider>
  );
}

function ProfilePage({userId,users,posts,comments,following,onToggleFollow,onDM,onBack,onGoPost,PostCardComp}){
  const [tab,setTab]=useState("posts");
  const user=users[userId];
  const isMe=userId==="you";
  if(!user) return null;
  const myPosts=posts.filter(p=>p.authorId===userId);
  const myReplies=[];
  Object.entries(comments).forEach(([postId,list])=>{
    list.forEach(c=>{
      if(c.authorId===userId) myReplies.push({...c,postId:Number(postId),isReply:false});
      (c.replies||[]).forEach(r=>{ if(r.authorId===userId) myReplies.push({...r,postId:Number(postId),isReply:true,parentId:c.id}); });
    });
  });
  return(
    <div className="main detail-overlay">
      <div className="profile-page-hd">
        <button className="ib" onClick={onBack}><I.ArrowL/></button>
        <div><div style={{fontWeight:700,fontSize:13,color:"var(--t1)"}}>{user.name}</div><div style={{fontSize:10.5,color:"var(--t4)"}}>{myPosts.length} sitreps</div></div>
      </div>
      <div className="scroll" style={{padding:0}}>
        <div className="mil-photo profile-banner"><img src={PH("banner-"+userId,900,240)} alt=""/></div>
        <div className="profile-block">
          <div className="profile-av-lg"><Av user={user} size="xl" green/></div>
          <div className="profile-name-row">
            <div className="profile-name">{user.name}</div>
            {!isMe&&(
              <div style={{display:"flex",gap:7}}>
                <button className="btn btn-g btn-sm" onClick={()=>onDM(user)}><I.Comms/>Comm</button>
                <button className={"btn btn-sm"+(following[userId]?" btn-g":" btn-p")} onClick={()=>onToggleFollow(userId)}>{following[userId]?"Following":"Follow"}</button>
              </div>
            )}
          </div>
          <div className="profile-role"><RankChip rank={user.rank}/> · {user.role}</div>
          <div className="profile-bio">{user.bio}</div>
          <div className="profile-meta-row"><span>📅 Enlisted {user.joined}</span></div>
          <div className="profile-meta-row"><span><b>{user.following}</b> Following</span><span><b>{user.followers.toLocaleString()}</b> Followers</span></div>
        </div>
        <div className="profile-tabs">
          <div className={"profile-tab"+(tab==="posts"?" on":"")} onClick={()=>setTab("posts")}>Sitreps</div>
          <div className={"profile-tab"+(tab==="replies"?" on":"")} onClick={()=>setTab("replies")}>Replies</div>
        </div>
        {tab==="posts"&&<div style={{padding:14}}>
          <div className="post-feed">
            {myPosts.length===0?<div className="empty"><div className="empty-ico">📋</div><div className="empty-t">No sitreps yet</div></div>:myPosts.map(p=><PostCardComp key={p.id} p={p}/>)}
          </div>
        </div>}
        {tab==="replies"&&<div>
          {myReplies.length===0?<div className="empty"><div className="empty-ico">💬</div><div className="empty-t">No replies yet</div></div>:
            myReplies.map(r=>{
              const parentPost=posts.find(p=>p.id===r.postId);
              return(
                <div key={r.id} className="reply-card" onClick={()=>onGoPost(r.postId,r.isReply?r.parentId:r.id)}>
                  <div className="reply-context">Replying to a sitrep by <AuthorName userId={parentPost?.authorId||""}/></div>
                  <div className="reply-text">{r.text}</div>
                </div>
              );
            })
          }
        </div>}
        <div style={{height:20}}/>
      </div>
    </div>
  );
}

function PostView({postId,highlightCommentId,posts,comments,setComments,users,liked,onToggleLike,onBack,showToast,onSave,onShare,onDeletePost}){
  const post=posts.find(p=>p.id===postId);
  const postComments=comments[postId]||[];
  const [commentText,setCommentText]=useState("");
  const [replyingTo,setReplyingTo]=useState(null);
  const [replyText,setReplyText]=useState("");
  const [commentLiked,setCommentLiked]=useState({});
  const highlightRef=useRef(null);
  useEffect(()=>{
    if(highlightCommentId&&highlightRef.current) setTimeout(()=>highlightRef.current?.scrollIntoView({behavior:"smooth",block:"center"}),150);
  },[highlightCommentId]);
  if(!post) return null;
  function postComment(){
    if(!commentText.trim()) return;
    const c={id:Date.now(),authorId:"you",text:commentText,time:"now",likes:0,replies:[]};
    setComments(p=>({...p,[postId]:[...(p[postId]||[]),c]}));
    setCommentText(""); showToast("ok","Reply filed.");
  }
  function postReply(commentId){
    if(!replyText.trim()) return;
    const r={id:Date.now(),authorId:"you",text:replyText,time:"now",likes:0};
    setComments(p=>({...p,[postId]:(p[postId]||[]).map(c=>c.id===commentId?{...c,replies:[...(c.replies||[]),r]}:c)}));
    setReplyText("");setReplyingTo(null); showToast("ok","Reply filed.");
  }
  function toggleCommentLike(id){setCommentLiked(p=>({...p,[id]:!p[id]}));}
  function deleteTopComment(commentId){ setComments(p=>({...p,[postId]:(p[postId]||[]).filter(c=>c.id!==commentId)})); showToast("ok","Comment deleted."); }
  function deleteReply(parentId,replyId){ setComments(p=>({...p,[postId]:(p[postId]||[]).map(c=>c.id===parentId?{...c,replies:(c.replies||[]).filter(r=>r.id!==replyId)}:c)})); showToast("ok","Reply deleted."); }

  const CommentRow=({c,isReply,parentId})=>{
    const cUser=users[c.authorId];
    const isHighlighted=highlightCommentId===c.id;
    const isOwner=c.authorId==="you";
    const isReplying=!isReply&&replyingTo===c.id;
    return(
      <div className={"comment-item"+(isHighlighted?" highlight":"")} ref={isHighlighted?highlightRef:null}>
        <div className="comment-row-wrap">
          <CommentActionMenu isOwner={isOwner} onDelete={()=>isReply?deleteReply(parentId,c.id):deleteTopComment(c.id)} showToast={showToast}/>
          <Av user={cUser} size="sm"/>
          <div className="comment-body-col">
            <div className="comment-meta-row"><AuthorName userId={c.authorId} style={{fontSize:"12.5px",fontWeight:700}}/><span className="comment-time">· {c.time}</span></div>
            <div className="comment-text">{c.text}</div>
            <div className="comment-acts-row">
              <LikeButton small liked={!!commentLiked[c.id]} count={(c.likes||0)+(commentLiked[c.id]?1:0)} onToggle={()=>toggleCommentLike(c.id)}/>
              {!isReply&&<button className="comment-act-btn" onClick={()=>setReplyingTo(isReplying?null:c.id)}>{isReplying?<><I.X/>Cancel</>:<><I.Comment/>Reply</>}</button>}
            </div>
            {isReplying&&(
              <div className="reply-compose-row">
                <Av user={users.you} size="sm" green/>
                <textarea className="reply-compose-input" rows={1} placeholder={"Reply to "+(cUser?.name||"")+"…"} value={replyText} onChange={e=>setReplyText(e.target.value)} autoFocus/>
                <button className="ib" onClick={()=>postReply(c.id)}><I.Send/></button>
              </div>
            )}
            {!isReply&&c.replies&&c.replies.length>0&&<div className="reply-list">{c.replies.map(r=><CommentRow key={r.id} c={r} isReply parentId={c.id}/>)}</div>}
          </div>
        </div>
      </div>
    );
  };
  const commentInputRef=useRef(null);
  return(
    <div className="main detail-overlay">
      <div className="post-view-hd">
        <button className="ib" onClick={onBack}><I.ArrowL/></button>
        <div style={{fontWeight:700,fontSize:13,color:"var(--t1)",flex:1}}>Sitrep</div>
        <PostActionMenu post={post} isOwner={post.authorId==="you"} onDelete={()=>onDeletePost&&onDeletePost()} showToast={showToast}/>
      </div>
      <div className="scroll" style={{padding:0}}>
        <div className="post-view-main">
          <AuthorTrigger userId={post.authorId} size="lg"/>
          <div className="post-view-body">{post.body}</div>
          {post.image&&<div className="mil-photo post-view-img"><img src={post.image} alt=""/></div>}
          {post.tags&&post.tags.length>0&&<div className="post-tags">{post.tags.map(t=><span key={t} className="post-tag">#{t}</span>)}</div>}
          <div className="post-view-time">{post.time} ago · Army Hub</div>
          <div className="post-view-stats">
            <span><b>{(comments[postId]||[]).reduce((n,c)=>n+1+(c.replies?.length||0),0)}</b> <span>Comments</span></span>
            <span><b>{post.shares}</b> <span>Shares</span></span>
            <span><b>{post.likes+(liked[postId]?1:0)}</b> <span>Likes</span></span>
          </div>
          <div className="post-view-acts">
            <LikeButton liked={!!liked[postId]} count={null} label="Like" onToggle={()=>onToggleLike(postId)}/>
            <button className="post-act" onClick={()=>commentInputRef.current?.focus()}><I.Comment/>Comment</button>
            <button className="post-act" onClick={()=>onShare&&onShare(post)}><I.Share/>Share</button>
            <button className="post-act" onClick={()=>onSave&&onSave(post)}><I.Bookmark/>Save</button>
          </div>
        </div>
        <div className="comment-composer">
          <Av user={users.you} size="sm" green/>
          <div className="comment-input-wrap">
            <textarea ref={commentInputRef} className="comment-input" rows={1} placeholder="File your reply…" value={commentText} onChange={e=>setCommentText(e.target.value)}/>
            <div className="comment-composer-foot"><button className="btn btn-p btn-sm" onClick={postComment} disabled={!commentText.trim()}><I.Send/>Reply</button></div>
          </div>
        </div>
        <div className="comment-thread">
          {postComments.length===0?<div className="empty"><div className="empty-ico">💬</div><div className="empty-t">No comments yet</div><div className="empty-s">Be the first to reply</div></div>:postComments.map(c=><CommentRow key={c.id} c={c}/>)}
        </div>
        <div style={{height:20}}/>
      </div>
    </div>
  );
}

function UnitFeed({unit,posts,onBack,onToggleFollow,onToggleNotif,PostCardComp}){
  const [composerOpen,setComposerOpen]=useState(false);
  const [compose,setCompose]=useState("");
  const [localPosts,setLocalPosts]=useState(posts);
  useEffect(()=>setLocalPosts(posts),[posts]);
  function submitPost(){
    if(!compose.trim()) return;
    const tagMatches=compose.match(/#([a-zA-Z0-9_]+)/g)||[];
    const extractedTags=[...new Set(tagMatches.map(t=>t.slice(1)))];
    const cleanBody=compose.replace(/#([a-zA-Z0-9_]+)/g,"").replace(/\s{2,}/g," ").trim();
    const newPost={id:Date.now(),authorId:"you",time:"now",body:cleanBody,tags:extractedTags,likes:0,comments:0,shares:0,unitId:unit.id};
    setLocalPosts(p=>[newPost,...p]); setCompose(""); setComposerOpen(false);
  }
  const liveTags=[...new Set((compose.match(/#([a-zA-Z0-9_]+)/g)||[]).map(t=>t.slice(1)))];
  if(!unit) return null;
  return(
    <div className="main detail-overlay">
      <div className="post-view-hd">
        <button className="ib" onClick={onBack}><I.ArrowL/></button>
        <div style={{fontWeight:700,fontSize:13,color:"var(--t1)",flex:1}}>{unit.name}</div>
        <button className={"ib"+(unit.notif?" active-bell":"")} onClick={()=>onToggleNotif(unit.id)}><I.Bell/></button>
      </div>
      <div className="scroll" style={{padding:0}}>
        <div className="mil-photo comm-feed-hero"><img src={unit.banner} alt=""/>
          <div className="comm-feed-hero-c"><div className="comm-feed-ico">{unit.ico}</div><div className="comm-feed-name">{unit.name}</div></div>
        </div>
        <div className="comm-feed-meta">
          <div className="comm-feed-desc">{unit.desc}</div>
          <div className="comm-feed-stats"><span><b>{unit.members.toLocaleString()}</b> enlisted</span><span><b>{unit.posts}</b> sitreps</span></div>
          <div className="comm-feed-acts">
            <button className={"btn btn-sm"+(unit.followed?" btn-g":" btn-p")} onClick={()=>onToggleFollow(unit.id)}>{unit.followed?<><I.Check/>Enlisted</>:<><I.Plus/>Enlist</>}</button>
            {unit.followed&&<button className="btn btn-p btn-sm" onClick={()=>setComposerOpen(true)}><I.Plus/>File Sitrep</button>}
          </div>
        </div>
        {!unit.followed&&<div className="gate-card"><div className="gate-card-ico">🔒</div><div style={{fontWeight:700,fontSize:13,color:"var(--t1)",marginBottom:4}}>Enlist to post here</div><div style={{fontSize:12,color:"var(--t4)"}}>Join {unit.name} to share sitreps with the unit.</div></div>}
        <div style={{padding:14}}>
          <div className="post-feed">
            {localPosts.length===0?<div className="empty"><div className="empty-ico">🎖️</div><div className="empty-t">No sitreps yet</div><div className="empty-s">Be the first to post in this unit</div></div>:localPosts.map(p=><PostCardComp key={p.id} p={p}/>)}
          </div>
        </div>
        <div style={{height:20}}/>
      </div>

      <Modal open={composerOpen} onClose={()=>{setComposerOpen(false);setCompose("");}} title={"Post in "+unit.name} sheet
        footer={<><button className="btn btn-g" onClick={()=>{setComposerOpen(false);setCompose("");}}>Cancel</button><button className="btn btn-p" onClick={submitPost} disabled={!compose.trim()}><I.Send/>File Sitrep</button></>}>
        <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 12px",background:"var(--sf3)",borderRadius:"var(--r12)",border:"1px solid var(--bd)",marginBottom:14}}>
          <div className="mil-photo" style={{width:36,height:36,borderRadius:"var(--r10)",flexShrink:0}}><img src={unit.banner} alt=""/></div>
          <div><div style={{fontWeight:700,fontSize:12.5,color:"var(--t1)",lineHeight:1.3}}>{unit.name}</div><div style={{fontSize:10.5,color:"var(--t4)"}}>Your Name · posting as member</div></div>
          <span className="badge b-g" style={{marginLeft:"auto"}}>Unit</span>
        </div>
        <div style={{display:"flex",gap:10,marginBottom:10}}>
          <Av user={SEED.users.you} size="lg" green/>
          <textarea className="compose-input" placeholder={"What's the status in "+unit.name+"? Use #hashtags to tag topics."} value={compose} onChange={e=>setCompose(e.target.value)} rows={5} autoFocus style={{flex:1}}/>
        </div>
        {liveTags.length>0&&<div style={{display:"flex",flexWrap:"wrap",gap:5,marginBottom:10,paddingTop:8,borderTop:"1px solid var(--bd)"}}><span style={{fontSize:10.5,color:"var(--t4)",fontWeight:700,marginRight:2}}>Tags:</span>{liveTags.map(t=><span key={t} className="post-tag">#{t}</span>)}</div>}
        <div style={{display:"flex",gap:5}}>{[I.Image,I.Compass,I.Globe].map((IC,i)=><button key={i} className="btn btn-g btn-sm"><IC/></button>)}</div>
      </Modal>
    </div>
  );
}

/* ============================================================
   INTEL — S2 AI Advisor / Field Manual / Readiness Board
   ============================================================ */
function IntelSection({showToast}){
  const [tab,setTab]=useState("advisor");
  const [messages,setMessages]=useState([{id:1,me:false,text:"S2 Intelligence Advisor online. Ask me about readiness, unit standings, drill schedules, or promotion requirements."}]);
  const [input,setInput]=useState("");
  const [typing,setTyping]=useState(false);
  const [fsChat,setFsChat]=useState(false);
  const chatRef=useRef(null); const fsRef=useRef(null);
  const replies=[
    "Readiness across 1st Recon Company is up 6% this week — solid drill attendance is the driver.",
    "For Corporal, you need 3 completed drills and one after-action report filed. You're at 2 of 3.",
    "Delta Training Cadre onboarding completion sits at 91% this month, the highest of any unit.",
    "Ironclad's next convoy exercise is Saturday 1800 hrs — recommend arriving 15 min early for formation.",
    "Merit Credit payouts scale with drill attendance and op completion — no shortcuts, just showing up.",
  ];
  const rbData=[
    {c:"1st Recon Company",p:"94% Ready",ch:"+6.0%",s:"Northern Sector",up:true,vol:"1,240 pers."},
    {c:"Ironclad Armor Bn",p:"88% Ready",ch:"+2.1%",s:"Central Depot",up:true,vol:"870 pers."},
    {c:"Field Medical Corps",p:"91% Ready",ch:"−1.3%",s:"Rear Echelon",up:false,vol:"640 pers."},
    {c:"Delta Training Cadre",p:"97% Ready",ch:"+4.5%",s:"HQ Garrison",up:true,vol:"2,100 pers."},
    {c:"Night Ops Detachment",p:"82% Ready",ch:"−2.0%",s:"Forward Base",up:false,vol:"310 pers."},
    {c:"Signal Corps",p:"89% Ready",ch:"+1.7%",s:"Comms Depot",up:true,vol:"420 pers."},
  ];
  const tickerItems=[...rbData,...rbData];
  useEffect(()=>{ const el=fsChat?fsRef.current:chatRef.current; if(el) el.scrollTop=el.scrollHeight; },[messages,typing,fsChat]);
  function send(){
    if(!input.trim()) return;
    setMessages(p=>[...p,{id:Date.now(),me:true,text:input}]);
    setInput(""); setTyping(true);
    setTimeout(()=>{setTyping(false);setMessages(p=>[...p,{id:Date.now()+1,me:false,text:replies[Math.floor(Math.random()*replies.length)]}]);},1300);
  }
  const ChatMsgs=({refEl,cls})=>(
    <div className={cls||"ai-chat"} ref={refEl}>
      {messages.map(m=>(
        <div key={m.id} className={"ai-msg"+(m.me?" me":"")}>
          {!m.me&&<div className="av av-sm av-g" style={{fontSize:9}}>S2</div>}
          <div className={"ai-bub"+(m.me?" ai-me":" ai-bot")}>{m.text}</div>
        </div>
      ))}
      {typing&&<div className="ai-msg"><div className="av av-sm av-g" style={{fontSize:9}}>S2</div><div className="ai-typing"><div className="ai-dot"/><div className="ai-dot"/><div className="ai-dot"/></div></div>}
    </div>
  );
  const ChatInput=()=>(
    <div className="ai-input">
      <input className="field" placeholder="Ask about readiness, ranks, ops, drills…" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} style={{flex:1}}/>
      <button className="btn btn-p" onClick={send}><I.Send/></button>
    </div>
  );
  const Prompts=()=>(
    <div className="ai-prompts">
      {["When's the next drill?","Requirements for Corporal","Which unit is most ready?","How do Merit Credits work?","Recommend a unit for me"].map(q=><button key={q} className="chip" onClick={()=>setInput(q)}>{q}</button>)}
    </div>
  );
  if(fsChat) return(
    <div className="ai-fs">
      <div className="ai-fs-hd">
        <button className="ib" onClick={()=>setFsChat(false)}><I.ArrowL/></button>
        <div className="av av-sm av-g" style={{fontSize:9}}>S2</div>
        <div style={{flex:1}}><div style={{fontFamily:"var(--fd)",fontSize:14,fontWeight:700,color:"var(--t1)",textTransform:"uppercase"}}>S2 Intelligence Advisor</div><div style={{fontSize:10.5,color:"var(--olive-300)"}}>● Online</div></div>
        <span className="badge b-g">Live</span>
      </div>
      <ChatMsgs refEl={fsRef} cls="ai-fs-msgs"/>
      <div className="ai-fs-foot"><Prompts/><ChatInput/></div>
    </div>
  );
  return(
    <div className="main">
      <div className="sub-hd">
        {[["advisor","S2 Advisor"],["manual","Field Manual"],["readiness","Readiness Board"]].map(([k,l])=>(
          <button key={k} className={"sub-tab"+(tab===k?" on":"")} onClick={()=>setTab(k)}>{l}</button>
        ))}
      </div>
      {tab==="advisor"&&(
        <div className="chat-area">
          <div className="chat-hd">
            <div className="av av-sm av-g" style={{fontSize:9}}>S2</div>
            <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13,color:"var(--t1)"}}>S2 Intelligence Advisor</div><div className="chat-status">● Online — Command AI</div></div>
            <span className="badge b-g">Live</span>
          </div>
          <ChatMsgs refEl={chatRef} cls="chat-msgs"/>
          <div style={{background:"var(--sf)",borderTop:"1px solid var(--bd)"}}><Prompts/><ChatInput/></div>
        </div>
      )}
      {tab!=="advisor"&&<div className="scroll">
        {tab==="manual"&&<>
          <p className="subsh">Every system behind Army Hub, built for one goal: making the platform teach real discipline. Each entry below is a working feature.</p>
          <div className="labs-grid">
            {[{ic:"🧭",t:"Recon Advisor",d:"AI-assisted terrain notes and ops prep pulled from unit sitreps."},{ic:"📡",t:"Comms Encryption",d:"Encrypted channels for squad and command-level transmissions."},{ic:"🎖️",t:"Rank Engine",d:"Automated promotion tracking synced to drill and op completion."},{ic:"📋",t:"Duty Roster",d:"Auto-scheduling for musters, drills, and live operations."},{ic:"🗓️",t:"Ops Calendar",d:"Full unit calendar with RSVP and after-action logging."},{ic:"📖",t:"After Action Reports",d:"Structured debriefs filed automatically after each operation."},{ic:"🛰️",t:"Recon Satellite Feed",d:"Live map overlays for scouted terrain and rally points."},{ic:"🤖",t:"Merit Credit Ledger",d:"On-record ledger for every Merit Credit earned and spent."}].map(f=>(
              <div key={f.t} className="labs-feat">
                <div className="labs-feat-ico">{f.ic}</div>
                <div className="labs-feat-t">{f.t}</div>
                <div className="labs-feat-d">{f.d}</div>
                <button className="btn btn-g btn-sm">Open Manual <I.ArrowR/></button>
              </div>
            ))}
          </div>
        </>}
        {tab==="readiness"&&<>
          <div className="mkt-hero">
            <div style={{position:"relative",zIndex:1}}>
              <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12,flexWrap:"wrap",gap:10}}>
                <div>
                  <div style={{fontSize:10,opacity:.65,fontWeight:700,textTransform:"uppercase",letterSpacing:.9,marginBottom:4}}>Army Hub Command Index</div>
                  <div style={{fontFamily:"var(--fd)",fontSize:22,fontWeight:900,marginBottom:2,textTransform:"uppercase"}}>Readiness Board</div>
                  <div style={{fontSize:12,opacity:.7}}>6 units tracked · Updated 8 min ago</div>
                </div>
                <div style={{textAlign:"right"}}><div style={{fontFamily:"var(--fd)",fontSize:28,fontWeight:900}}>↑ 3.2%</div><div style={{fontSize:11,opacity:.7}}>Overall 30-day trend</div></div>
              </div>
              <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                {["📈 4 trending up","📉 2 trending down","🌍 6 units covered"].map(t=><div key={t} style={{padding:"4px 10px",background:"rgba(255,255,255,.15)",borderRadius:"var(--rf)",fontSize:11,fontWeight:600}}>{t}</div>)}
              </div>
            </div>
          </div>
          <div className="mkt-ticker">
            <div className="mkt-ticker-inner">
              {tickerItems.map((r,i)=>(
                <div key={i} className="mkt-tick-item">
                  <span style={{fontWeight:700}}>{r.c}</span><span className="mkt-tick-price">{r.p}</span>
                  <span className={r.up?"mkt-tick-up":"mkt-tick-dn"}>{r.ch}</span><span style={{color:"var(--bd3)",marginLeft:4}}>|</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mkt-grid">
            {rbData.map(r=>(
              <div key={r.c} className={"mkt-card"+(r.up?" up":" dn")}>
                <div className="mkt-crop-name">{r.c}</div>
                <div className="mkt-crop-loc">{r.s}</div>
                <div className="mkt-price-big">{r.p}</div>
                <div className="mkt-mini-row"><span className="mkt-vol">{r.vol}</span><span className={"badge "+(r.up?"b-g":"b-blood")}>{r.ch}</span></div>
              </div>
            ))}
          </div>
          <div className="notice nok"><I.Info/><span>Readiness is calculated from drill attendance, op completion, and after-action report quality across each unit.</span></div>
        </>}
      </div>}
    </div>
  );
}

/* ============================================================
   ARMORY (wallet: Merit Credits + Field Cash)
   ============================================================ */
function ArmorySection({mc,fc,transactions,onAction,showToast}){
  const [tab,setTab]=useState("overview");
  const [sendOpen,setSendOpen]=useState(false);
  const [recvOpen,setRecvOpen]=useState(false);
  const [topupOpen,setTopupOpen]=useState(false);
  const [convertOpen,setConvertOpen]=useState(false);
  const [sendTag,setSendTag]=useState("");
  const [sendAmt,setSendAmt]=useState("");
  const [topupAmt,setTopupAmt]=useState("");
  const [txFilter,setTxFilter]=useState("all");
  const [selPkg,setSelPkg]=useState(null);
  const filtered=txFilter==="all"?transactions:transactions.filter(t=>t.wallet===txFilter);
  const pkgs=[
    {amt:"1,000 MC",fc:"₣800",bonus:"",val:1000},
    {amt:"5,000 MC",fc:"₣3,800",bonus:"+200 bonus",val:5000},
    {amt:"10,000 MC",fc:"₣7,200",bonus:"+600 bonus",val:10000},
    {amt:"50,000 MC",fc:"₣34,000",bonus:"+4,000 bonus",val:50000},
  ];
  function doSend(){
    if(!sendTag||!sendAmt) return;
    onAction("send",parseFloat(sendAmt),sendTag);
    setSendOpen(false);setSendTag("");setSendAmt("");
    showToast("ok","₣"+fmt(parseFloat(sendAmt))+" transmitted via Quartermaster Net!");
  }
  function doTopup(){ if(!topupAmt) return; showToast("ok","₣"+fmt(parseFloat(topupAmt))+" top-up requisitioned!"); setTopupOpen(false);setTopupAmt(""); }
  function doConvert(){ if(!selPkg) return; showToast("ok",selPkg.amt+" converted successfully!"); setConvertOpen(false);setSelPkg(null); }

  const WalletCard=({label,amt,sub,onSend,onRecv,onTopup,onConvert})=>(
    <div className="w-card"><div className="wci">
      <div className="wc-lbl">{label}</div><div className="wc-amt">{amt}</div><div className="wc-sub">{sub}</div>
      <div className="wc-act-grid">
        {onSend&&<button className="wc-act-btn" onClick={onSend}><div className="wc-act-ico"><I.ArrowUr/></div>Send</button>}
        {onRecv&&<button className="wc-act-btn" onClick={onRecv}><div className="wc-act-ico"><I.ArrowDl/></div>Receive</button>}
        {onTopup&&<button className="wc-act-btn" onClick={onTopup}><div className="wc-act-ico"><I.Plus/></div>Top Up</button>}
        {onConvert&&<button className="wc-act-btn" onClick={onConvert}><div className="wc-act-ico"><I.Swap/></div>Convert</button>}
      </div>
    </div></div>
  );

  return(
    <div className="main">
      <div className="sub-hd">
        {[["overview","Overview"],["fc","Field Cash"],["mc","Merit Credits"],["history","Requisition Log"]].map(([k,l])=>(
          <button key={k} className={"sub-tab"+(tab===k?" on":"")} onClick={()=>setTab(k)}>{l}</button>
        ))}
      </div>
      <div className="scroll">
        {tab==="overview"&&<>
          <div className="w-cards">
            <div className="w-mini" style={{cursor:"pointer"}} onClick={()=>setTab("fc")}>
              <div className="w-mini-lbl">Field Cash</div><div className="w-mini-amt">₣{fmt(fc)}</div><div className="w-mini-note">Quartermaster Net · Instant transfers</div>
              <div className="opay-badge"><div className="opay-dot"/><span>Connected · QM Net</span></div>
            </div>
            <div className="w-mini" style={{cursor:"pointer"}} onClick={()=>setTab("mc")}>
              <div className="w-mini-lbl">Merit Credits</div><div className="w-mini-amt">{fmt(mc)}</div><div className="w-mini-note">Earned through drills & ops</div>
              <div className="opay-badge"><div className="opay-dot"/><span>Active · Command Ledger</span></div>
            </div>
          </div>
          <div className="sh" style={{marginBottom:8}}>Recent Requisitions</div>
          <div className="tx-list">
            {transactions.slice(0,6).map(tx=>(
              <div key={tx.id} className="tx-row">
                <div className={"tx-ico "+(tx.type==="in"?"tx-in":tx.type==="out"?"tx-out":"tx-n")}>{tx.type==="in"?"📥":tx.type==="out"?"📤":"🔄"}</div>
                <div className="tx-info"><div className="tx-title">{tx.title}</div><div className="tx-sub">{tx.sub} · {tx.date}</div></div>
                <div><div className={"tx-amt "+(tx.type==="in"?"tx-amt-in":"tx-amt-out")}>{tx.amount}</div><div className="tx-date">{tx.wallet==="mc"?"MC":"₣"}</div></div>
              </div>
            ))}
          </div>
        </>}
        {tab==="fc"&&<>
          <WalletCard label="Field Cash" amt={"₣"+fmt(fc)} sub="Quartermaster Net · Instant transfers" onSend={()=>setSendOpen(true)} onRecv={()=>setRecvOpen(true)} onTopup={()=>setTopupOpen(true)}/>
          <div className="notice ni"><I.Info/><span>Field Cash moves over the Quartermaster Net. Send to any soldier tag and receive instantly.</span></div>
          <div className="sh" style={{marginBottom:8}}>Field Cash Log</div>
          <div className="tx-list">
            {transactions.filter(t=>t.wallet==="fc").map(tx=>(
              <div key={tx.id} className="tx-row">
                <div className={"tx-ico "+(tx.type==="in"?"tx-in":"tx-out")}>{tx.type==="in"?"📥":"📤"}</div>
                <div className="tx-info"><div className="tx-title">{tx.title}</div><div className="tx-sub">{tx.sub} · {tx.date}</div></div>
                <div className={"tx-amt "+(tx.type==="in"?"tx-amt-in":"tx-amt-out")}>{tx.amount}</div>
              </div>
            ))}
          </div>
        </>}
        {tab==="mc"&&<>
          <WalletCard label="Merit Credit Balance" amt={fmt(mc)+" MC"} sub={"≈ ₣"+fmt(fc)+" equivalent"} onSend={()=>showToast("info","MC transfers open once you reach Corporal.")} onRecv={()=>showToast("info","MC receive coming soon!")} onConvert={()=>setConvertOpen(true)}/>
          <div className="notice nok"><I.Info/><span>Merit Credits are earned through drills, operations, and readiness bonuses — used to requisition gear and cosmetics.</span></div>
          <div className="sh" style={{marginBottom:8}}>Merit Credit Log</div>
          <div className="tx-list">
            {transactions.filter(t=>t.wallet==="mc").map(tx=>(
              <div key={tx.id} className="tx-row">
                <div className={"tx-ico "+(tx.type==="in"?"tx-in":"tx-out")}>{tx.type==="in"?"📥":"📤"}</div>
                <div className="tx-info"><div className="tx-title">{tx.title}</div><div className="tx-sub">{tx.sub} · {tx.date}</div></div>
                <div className={"tx-amt "+(tx.type==="in"?"tx-amt-in":"tx-amt-out")}>{tx.amount}</div>
              </div>
            ))}
          </div>
        </>}
        {tab==="history"&&<>
          <div className="stat-row">
            {[["📤",transactions.filter(t=>t.type==="out").length,"Outgoing"],["📥",transactions.filter(t=>t.type==="in").length,"Incoming"],["📊",transactions.length,"Total"]].map(([ic,v,l])=>(
              <div key={l} className="stat-tile"><div className="stat-ico">{ic}</div><div className="stat-v">{v}</div><div className="stat-l">{l}</div></div>
            ))}
          </div>
          <div className="chip-row">{["all","mc","fc"].map(f=><span key={f} className={"chip"+(txFilter===f?" on":"")} onClick={()=>setTxFilter(f)}>{f==="all"?"All":f.toUpperCase()}</span>)}</div>
          <div className="tx-list">
            {filtered.map(tx=>(
              <div key={tx.id} className="tx-row">
                <div className={"tx-ico "+(tx.type==="in"?"tx-in":tx.type==="out"?"tx-out":"tx-n")}>{tx.type==="in"?"📥":tx.type==="out"?"📤":"🔄"}</div>
                <div className="tx-info"><div className="tx-title">{tx.title}</div><div className="tx-sub">{tx.sub} · {tx.date}</div></div>
                <div><div className={"tx-amt "+(tx.type==="in"?"tx-amt-in":"tx-amt-out")}>{tx.amount}</div><div className="tx-date">{tx.wallet==="mc"?"MC":"₣"}</div></div>
              </div>
            ))}
            {filtered.length===0&&<div className="empty"><div className="empty-ico">📊</div><div className="empty-t">No requisitions found</div></div>}
          </div>
        </>}
      </div>

      <Modal open={sendOpen} onClose={()=>setSendOpen(false)} title="Send Field Cash" lg sheet
        footer={<><button className="btn btn-g" onClick={()=>setSendOpen(false)}>Cancel</button><button className="btn btn-p btn-lg" onClick={doSend} disabled={!sendTag||!sendAmt}><I.Send/>Transmit</button></>}>
        <div className="sr-hero"><div className="sr-hero-ico">📤</div><div className="sr-hero-t">Send Field Cash</div><div className="sr-hero-s">Instant transfer over the Quartermaster Net</div></div>
        <div style={{background:"var(--sf3)",borderRadius:"var(--r12)",padding:"12px 14px",border:"1px solid var(--bd)",marginBottom:14}}>
          <div style={{fontSize:10.5,color:"var(--t4)",fontWeight:700,textTransform:"uppercase",marginBottom:2}}>Available Balance</div>
          <div style={{fontFamily:"var(--fd)",fontSize:22,fontWeight:900,color:"var(--ac)"}}>₣{fmt(fc)}</div>
        </div>
        <div className="notice ni"><I.Info/><span>Only soldier tags on the Quartermaster Net accepted. Transfers are instant and irreversible.</span></div>
        <div className="form-g"><label className="label">Recipient Soldier Tag</label><input className="field" placeholder="e.g. RAVEN-1140" value={sendTag} onChange={e=>setSendTag(e.target.value)}/></div>
        <div className="form-g"><label className="label">Amount (₣)</label><input className="field" type="number" placeholder="0.00" value={sendAmt} onChange={e=>setSendAmt(e.target.value)} style={{fontSize:20,fontWeight:800,fontFamily:"var(--fd)"}}/></div>
        <div className="form-g"><label className="label">Note (optional)</label><input className="field" placeholder="What is this for?"/></div>
        {sendAmt&&<div style={{textAlign:"center",padding:11,background:"var(--as)",borderRadius:"var(--r10)",fontSize:12.5,fontWeight:700,color:"var(--ac)"}}>Balance after: ₣{fmt(fc-parseFloat(sendAmt||0))}</div>}
      </Modal>

      <Modal open={recvOpen} onClose={()=>setRecvOpen(false)} title="Receive Field Cash" sheet>
        <div className="sr-hero"><div className="sr-hero-ico">📲</div><div className="sr-hero-t">Receive Field Cash</div><div className="sr-hero-s">Share your soldier tag to get paid</div></div>
        <div style={{background:"var(--sf3)",border:"1px solid var(--bd)",borderRadius:"var(--r16)",padding:20,textAlign:"center",marginBottom:14}}>
          <div style={{fontSize:13,color:"var(--t4)",marginBottom:6}}>Your Soldier Tag</div>
          <div style={{fontFamily:"var(--fd)",fontSize:26,fontWeight:900,color:"var(--ac)",marginBottom:10}}>PVT-2291</div>
          <div style={{fontSize:12,color:"var(--t4)",lineHeight:1.65}}>Share this tag. Sender must be on the Quartermaster Net. Funds land instantly.</div>
        </div>
        <button className="btn btn-p btn-full btn-lg"><I.Check/>Copy Tag</button>
        <div className="notice ni" style={{marginTop:12}}><I.Info/><span>Only Quartermaster Net transfers are accepted here.</span></div>
      </Modal>

      <Modal open={topupOpen} onClose={()=>setTopupOpen(false)} title="Top Up Field Cash" lg sheet
        footer={<><button className="btn btn-g" onClick={()=>setTopupOpen(false)}>Cancel</button><button className="btn btn-p btn-lg" onClick={doTopup} disabled={!topupAmt}><I.Download/>Requisition Now</button></>}>
        <div className="sr-hero"><div className="sr-hero-ico">💳</div><div className="sr-hero-t">Add Field Cash</div><div className="sr-hero-s">Fund your Field Cash balance instantly</div></div>
        <div className="form-g"><label className="label">Amount (₣)</label><input className="field" type="number" placeholder="0.00" value={topupAmt} onChange={e=>setTopupAmt(e.target.value)} style={{fontSize:22,fontWeight:800,fontFamily:"var(--fd)"}}/></div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:5,marginBottom:12}}>{[5000,10000,50000,100000].map(v=><button key={v} className="btn btn-g btn-sm" style={{fontSize:10}} onClick={()=>setTopupAmt(String(v))}>₣{fmt(v)}</button>)}</div>
        <div className="notice nok"><I.Info/><span>Funds reflect instantly. Convert to Merit Credits any time.</span></div>
      </Modal>

      <Modal open={convertOpen} onClose={()=>setConvertOpen(false)} title="Convert Field Cash → Merit Credits" lg sheet
        footer={<><button className="btn btn-g" onClick={()=>setConvertOpen(false)}>Cancel</button><button className="btn btn-p btn-lg" disabled={!selPkg} onClick={doConvert}><I.Swap/>Confirm{selPkg?" — "+selPkg.fc:""}</button></>}>
        <div className="ist-buy-hero"><div className="ist-buy-hero-c">
          <div className="ist-token-ico">🎖️</div>
          <div style={{fontFamily:"var(--fd)",fontSize:20,fontWeight:900,marginBottom:4,textTransform:"uppercase"}}>Merit Credits</div>
          <div className="ist-rate-badge">1 MC = ₣0.72 · Rate locked for 15 min</div>
          <div style={{fontSize:12,opacity:.7,lineHeight:1.6}}>Use Merit Credits to requisition gear skins, unlock cosmetics, and back your unit.</div>
        </div></div>
        <div style={{marginBottom:12}}>
          <label className="label">Select Package</label>
          <div className="ist-packages">
            {pkgs.map(p=>(
              <div key={p.val} className={"ist-pkg"+(selPkg?.val===p.val?" on":"")} onClick={()=>setSelPkg(p)}>
                <div className="ist-pkg-amt">{p.amt}</div><div className="ist-pkg-naira">{p.fc}</div>
                {p.bonus&&<div className="ist-pkg-bonus">{p.bonus}</div>}
              </div>
            ))}
          </div>
        </div>
        {selPkg&&<div style={{background:"var(--sf3)",borderRadius:"var(--r12)",padding:"13px 15px",border:"1px solid var(--bd)"}}>
          {[["Package",selPkg.amt],["Cost",selPkg.fc],["Your balance",fmt(fc)+" ₣"]].map(([l,v])=>(
            <div key={l} style={{display:"flex",justifyContent:"space-between",fontSize:12,color:"var(--t4)",marginBottom:6}}><span>{l}</span><span style={{fontWeight:700,color:"var(--t1)"}}>{v}</span></div>
          ))}
        </div>}
        <div className="notice nw" style={{marginTop:12}}><I.Info/><span>Merit Credits are a platform token, not a financial security. Only convert what you plan to use.</span></div>
      </Modal>
    </div>
  );
}

/* ============================================================
   COMMS
   ============================================================ */
function CommsSection(){
  const [convos,setConvos]=useState(SEED.conversations.map(c=>({...c,user:SEED.users[c.userId]})));
  const [active,setActive]=useState(null);
  const [input,setInput]=useState("");
  const [mobileView,setMobileView]=useState("list");
  const [chatActionOpen,setChatActionOpen]=useState(false);
  const endRef=useRef(null); const actionRef=useRef(null);
  useEffect(()=>{ if(endRef.current) endRef.current.scrollIntoView({behavior:"smooth"}); },[active]);
  useEffect(()=>{
    function h(e){if(actionRef.current&&!actionRef.current.contains(e.target))setChatActionOpen(false);}
    document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[]);
  function openConvo(c){
    const fresh=convos.find(cv=>cv.id===c.id);
    setConvos(p=>p.map(cv=>cv.id===c.id?{...cv,unread:0}:cv));
    setActive({...(fresh||c),unread:0}); setMobileView("chat");
  }
  function goBack(){setMobileView("list");setActive(null);}
  function send(){
    if(!input.trim()||!active) return;
    const m={id:Date.now(),me:true,text:input,time:nowTime()};
    const updated={...active,messages:[...active.messages,m],preview:input};
    setConvos(p=>p.map(c=>c.id===active.id?updated:c));
    setActive(updated); setInput("");
  }
  const chatActions=[{l:"Clear transmission log",ic:<I.Trash/>},{l:"Change channel skin",ic:<I.Palette/>},{l:"View service record",ic:<I.User/>},{l:"Block soldier",ic:<I.Ban/>,danger:true}];

  const MsgList=(
    <div className="msg-sb">
      <div className="msg-sb-hd"><div className="sbar"><I.Search/><input placeholder="Search transmissions…"/></div></div>
      <div className="msg-list">
        {convos.map(c=>(
          <div key={c.id} className={"convo"+(active&&active.id===c.id&&mobileView==="chat"?" on":"")} onClick={()=>openConvo(c)}>
            <Av user={c.user}/>
            <div className="convo-info"><div className="convo-name">{c.user?.name}</div><div className="convo-prev">{c.preview}</div></div>
            <div className="convo-meta"><div className="convo-time">{c.time}</div>{c.unread>0&&<div className="unread">{c.unread}</div>}</div>
          </div>
        ))}
      </div>
    </div>
  );

  const ChatView=active?(
    <div className="chat-area">
      <div className="chat-hd">
        <button className="ib" onClick={goBack} style={{flexShrink:0}}><I.ArrowL/></button>
        <Av user={active.user}/>
        <div style={{flex:1}}><div style={{fontWeight:700,fontSize:13,color:"var(--t1)"}}>{active.user?.name}</div><div className="chat-status">● Transmitting</div></div>
        <button className="ib"><I.Phone/></button>
        <div style={{position:"relative"}} ref={actionRef}>
          <button className="ib" onClick={()=>setChatActionOpen(v=>!v)}><I.MoreV/></button>
          {chatActionOpen&&(
            <div className="chat-action-dd">
              {chatActions.map((a,i)=><button key={i} className={"cad-item"+(a.danger?" danger":"")} onClick={()=>setChatActionOpen(false)}>{a.ic}{a.l}</button>)}
            </div>
          )}
        </div>
      </div>
      <div className="chat-msgs">
        {active.messages.map(m=>(
          <div key={m.id} className={"brow"+(m.me?" me":"")}>
            {!m.me&&<Av user={active.user} size="sm"/>}
            <div className="bub-wrap"><div className={"bub"+(m.me?" bub-me":" bub-them")}>{m.text}</div><div className="bub-time">{m.time||"now"}</div></div>
          </div>
        ))}
        <div ref={endRef}/>
      </div>
      <div className="chat-bar">
        <button className="chat-plus-btn"><I.Plus/></button>
        <textarea className="chat-field" rows={1} placeholder="Transmit…" value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}}}/>
        <button className="send-btn" onClick={send}><I.Send/></button>
      </div>
    </div>
  ):(
    <div style={{display:"flex",alignItems:"center",justifyContent:"center",flex:1,background:"var(--bg)"}}>
      <div className="empty"><div className="empty-ico">📡</div><div className="empty-t">Select a channel</div></div>
    </div>
  );

  return(
    <div className="main">
      <div style={{flex:1,overflow:"hidden"}}>
        <div className={"msg-shell"+(mobileView==="list"?" msg-list-view":" msg-chat-view")}>{MsgList}{ChatView}</div>
      </div>
    </div>
  );
}

/* ============================================================
   SERVICE RECORD (account)
   ============================================================ */
function ServiceRecordSection({theme,setTheme,showToast,onOpenNotifications,onOpenSupport}){
  const [tab,setTab]=useState("profile");
  const [notifs,setNotifs]=useState(true);
  const [twofa,setTwofa]=useState(false);
  const [bio,setBio]=useState(true);
  const [emailNotifs,setEmailNotifs]=useState(true);
  const [pwOpen,setPwOpen]=useState(false);
  const [pwCurrent,setPwCurrent]=useState("");
  const [pwNew,setPwNew]=useState("");
  const [pwConfirm,setPwConfirm]=useState("");
  const you=SEED.users.you;
  const initialProfile={firstName:"Your",lastName:"Name",tag:"PVT-2291",unit:"1st Recon Company",desc:you.bio};
  const [profile,setProfile]=useState(initialProfile);
  const isDirty=JSON.stringify(profile)!==JSON.stringify(initialProfile);
  function updateField(key,val){setProfile(p=>({...p,[key]:val}));}
  function saveProfile(){ showToast("ok","Service record updated!"); }
  function savePassword(){
    if(!pwCurrent||!pwNew||!pwConfirm){showToast("err","Please fill in all fields.");return;}
    if(pwNew!==pwConfirm){showToast("err","New passwords do not match.");return;}
    if(pwNew.length<8){showToast("err","Password must be at least 8 characters.");return;}
    setPwOpen(false);setPwCurrent("");setPwNew("");setPwConfirm("");
    showToast("ok","Password updated successfully!");
  }
  const rankIdx=RANKS.indexOf("Private");
  return(
    <div className="main">
      <div className="sub-hd">
        <button className={"sub-tab"+(tab==="profile"?" on":"")} onClick={()=>setTab("profile")}><I.User/>Dog Tag</button>
        <button className={"sub-tab"+(tab==="settings"?" on":"")} onClick={()=>setTab("settings")}><I.Settings/>Settings</button>
      </div>
      <div className="scroll">
        {tab==="profile"&&<>
          <div className="acc-hero">
            <div className="ah">
              <div className="ah-av">YO</div>
              <div><div style={{fontFamily:"var(--fd)",fontSize:18,fontWeight:900,marginBottom:2,textTransform:"uppercase"}}>Your Name</div><div style={{fontSize:11.5,opacity:.75}}><RankChip rank="Private"/> · 1st Recon Company</div><div style={{fontSize:12,opacity:.6,marginTop:2}}>Tag PVT-2291</div></div>
            </div>
            <div style={{position:"relative",zIndex:1,marginTop:14,display:"flex",gap:7}}>
              <button className="wc-btn"><I.Edit/>Edit Record</button>
              <button className="wc-btn"><I.Shield/>Verified</button>
            </div>
          </div>
          <div className="rank-track">
            <div className="rank-track-row"><div className="sh" style={{marginBottom:0}}>Rank Progression</div><div className="rank-next">Next: {RANKS[rankIdx+1]}</div></div>
            <ProgBar value={2} max={3} label="2 of 3 drills complete for promotion"/>
          </div>
          <div className="stat-row">
            {[["🎖️",fmt(37000),"Merit Credits"],["🧭","4","Units Enlisted"],["🎯","28","Ops Completed"],["🤝","12","Requisitions"]].map(([ic,v,l])=>(
              <div key={l} className="stat-tile"><div className="stat-ico">{ic}</div><div className="stat-v">{v}</div><div className="stat-l">{l}</div></div>
            ))}
          </div>
          <div className="sh">Personal Information</div>
          <div className="form-row" style={{marginBottom:12}}>
            <div className="form-g"><label className="label">First Name</label><input className="field" value={profile.firstName} onChange={e=>updateField("firstName",e.target.value)}/></div>
            <div className="form-g"><label className="label">Last Name</label><input className="field" value={profile.lastName} onChange={e=>updateField("lastName",e.target.value)}/></div>
            <div className="form-g"><label className="label">Soldier Tag</label><input className="field" value={profile.tag} onChange={e=>updateField("tag",e.target.value)}/></div>
            <div className="form-g"><label className="label">Unit</label><input className="field" value={profile.unit} onChange={e=>updateField("unit",e.target.value)}/></div>
          </div>
          <div className="bio-card">
            <div className="bio-card-hd">
              <div className="bio-card-ico"><I.Edit/></div>
              <div><div className="bio-card-title">Service Record Bio</div><div className="bio-card-sub">Shown on your public profile to other soldiers</div></div>
            </div>
            <textarea className="field textarea bio-textarea" value={profile.desc} onChange={e=>updateField("desc",e.target.value)} placeholder="Tell the Hub about your service…"/>
            <div className="bio-card-count">{profile.desc.length} / 280</div>
          </div>
          <button className="btn btn-p btn-full btn-lg" onClick={saveProfile} disabled={!isDirty}><I.Check/>Save Changes</button>
        </>}
        {tab==="settings"&&<>
          <div className="set-group-lbl">Appearance</div>
          <div className="set-row" onClick={()=>setTheme(t=>t==="dark"?"light":"dark")}>
            <div className="set-left"><div className="set-ico">{theme==="dark"?<I.Sun/>:<I.Moon/>}</div><div><div className="set-t">{theme==="dark"?"Garrison Mode":"Field Mode"}</div><div className="set-s">Currently in {theme==="dark"?"Field":"Garrison"} Mode</div></div></div>
            <Toggle on={theme==="dark"} set={()=>setTheme(t=>t==="dark"?"light":"dark")}/>
          </div>
          <div className="set-group-lbl">Notifications</div>
          <div className="set-row" onClick={onOpenNotifications}>
            <div className="set-left"><div className="set-ico"><I.Bell/></div><div><div className="set-t">Alert Center</div><div className="set-s">View all recent alerts and updates</div></div></div>
            <I.ChevR style={{color:"var(--t5)",width:14,height:14}}/>
          </div>
          <div className="set-row">
            <div className="set-left"><div className="set-ico"><I.Bell/></div><div><div className="set-t">Push Alerts</div><div className="set-s">Ops, promotions, comms</div></div></div>
            <Toggle on={notifs} set={setNotifs}/>
          </div>
          <div className="set-row">
            <div className="set-left"><div className="set-ico"><I.Package/></div><div><div className="set-t">Email Digest</div><div className="set-s">Weekly readiness summary</div></div></div>
            <Toggle on={emailNotifs} set={setEmailNotifs}/>
          </div>
          <div className="set-group-lbl">Security (OPSEC)</div>
          <div className="set-row" onClick={()=>setPwOpen(true)}>
            <div className="set-left"><div className="set-ico"><I.Edit/></div><div><div className="set-t">Change Password</div><div className="set-s">Update your login credentials</div></div></div>
            <I.ChevR style={{color:"var(--t5)",width:14,height:14}}/>
          </div>
          <div className="set-row">
            <div className="set-left"><div className="set-ico"><I.Shield/></div><div><div className="set-t">Two-Factor Authentication</div><div className="set-s">Extra security on login</div></div></div>
            <Toggle on={twofa} set={setTwofa}/>
          </div>
          <div className="set-row">
            <div className="set-left"><div className="set-ico"><I.Lock/></div><div><div className="set-t">Biometric Login</div><div className="set-s">Face ID or Fingerprint</div></div></div>
            <Toggle on={bio} set={setBio}/>
          </div>
          <div className="set-group-lbl">Account</div>
          <div className="set-row" onClick={()=>showToast("info","Export started — check your email shortly.")}>
            <div className="set-left"><div className="set-ico"><I.Package/></div><div><div className="set-t">Export Service Record</div><div className="set-s">Download all your data as CSV</div></div></div>
            <I.ChevR style={{color:"var(--t5)",width:14,height:14}}/>
          </div>
          <div className="set-row" onClick={onOpenSupport}>
            <div className="set-left"><div className="set-ico"><I.Help/></div><div><div className="set-t">Duty Desk</div><div className="set-s">Tickets, FAQs, live support</div></div></div>
            <I.ChevR style={{color:"var(--t5)",width:14,height:14}}/>
          </div>
          <div style={{marginTop:14}}><button className="btn btn-d btn-full btn-lg" onClick={()=>showToast("info","Standing down.")}><I.LogOut/>Stand Down</button></div>
        </>}
      </div>

      <Modal open={pwOpen} onClose={()=>setPwOpen(false)} title="Change Password" sheet
        footer={<><button className="btn btn-g" onClick={()=>setPwOpen(false)}>Cancel</button><button className="btn btn-p" onClick={savePassword}><I.Check/>Update Password</button></>}>
        <div className="notice ni"><I.Info/><span>Use at least 8 characters with a mix of letters, numbers, and symbols.</span></div>
        <div className="form-g"><label className="label">Current Password</label><input className="field" type="password" placeholder="Enter current password" value={pwCurrent} onChange={e=>setPwCurrent(e.target.value)}/></div>
        <div className="form-g"><label className="label">New Password</label><input className="field" type="password" placeholder="Enter new password" value={pwNew} onChange={e=>setPwNew(e.target.value)}/></div>
        <div className="form-g"><label className="label">Confirm New Password</label><input className="field" type="password" placeholder="Re-enter new password" value={pwConfirm} onChange={e=>setPwConfirm(e.target.value)}/></div>
      </Modal>
    </div>
  );
}

/* ============================================================
   DUTY DESK (support, with tickets) — robust nested navigation
   ============================================================ */
function SupportSection({onClose,showToast,pendingTicketId,onConsumePendingTicket}){
  const [viewStack,setViewStack]=useState(["home"]);
  const [openFaq,setOpenFaq]=useState(null);
  const [tickets,setTickets]=useState(SEED.tickets);
  const [activeTicket,setActiveTicket]=useState(null);
  const [newTicketOpen,setNewTicketOpen]=useState(false);
  const [ntSubj,setNtSubj]=useState("");
  const [ntCat,setNtCat]=useState("Ranks & Promotions");
  const [ntPri,setNtPri]=useState("normal");
  const [ntDesc,setNtDesc]=useState("");
  const [threadReply,setThreadReply]=useState("");
  const [liveStatus,setLiveStatus]=useState("connecting");

  const view=viewStack[viewStack.length-1];
  function push(v){ setViewStack(p=>[...p,v]); }
  function pop(){ setViewStack(p=>p.length>1?p.slice(0,-1):p); }

  useEffect(()=>{
    if(pendingTicketId){
      const t=tickets.find(tk=>tk.id===pendingTicketId);
      if(t){ setActiveTicket(t); setViewStack(["home","tickets","ticketDetail"]); }
      onConsumePendingTicket&&onConsumePendingTicket();
    }
    // eslint-disable-next-line
  },[pendingTicketId]);

  useEffect(()=>{
    if(view==="livecomms"){
      setLiveStatus("connecting");
      const t=setTimeout(()=>setLiveStatus("connected"),1500);
      return ()=>clearTimeout(t);
    }
  },[view]);

  const faqs=[
    ["How do Merit Credits work?","Merit Credits are earned through drill attendance, operation completion, and readiness bonuses. Spend them in the Armory to requisition cosmetics and gear skins."],
    ["How do I get promoted?","Ranks track automatically in the Rank Engine. Complete the drill checklist for your next rank and command review follows within 24–48 hours."],
    ["How do I join a unit?","Go to Command Feed → Units, and tap Enlist on any open-roster unit. Invite-only units require a request from a unit officer."],
    ["Is Army Hub affiliated with the U.S. Army?","No. Army Hub is a fan-run role-play community built for education and respect. It is not affiliated with, endorsed by, or sponsored by any branch of the armed forces."],
    ["How do I report a conduct issue?","Use the Report option on any sitrep or comment, or open a ticket under the Conduct category below — command staff review every report."],
    ["How do I convert Field Cash to Merit Credits?","Go to Armory → Merit Credits and tap Convert. Select a package and confirm — the rate is locked for 15 minutes."],
  ];
  const categories=["Ranks & Promotions","Units","Armory & Credits","Comms & Technical","Conduct Report","Other"];
  const priorities=[["low","Low"],["normal","Normal"],["high","High"]];

  function submitTicket(){
    if(!ntSubj.trim()||!ntDesc.trim()){showToast("err","Fill in subject and description.");return;}
    const t={id:"T-"+(1040+tickets.length+Math.floor(Math.random()*90)),subj:ntSubj,cat:ntCat,priority:ntPri,status:"open",time:"just now",thread:[{who:"you",text:ntDesc,time:"just now"}]};
    setTickets(p=>[t,...p]);
    setNewTicketOpen(false);setNtSubj("");setNtDesc("");setNtCat("Ranks & Promotions");setNtPri("normal");
    showToast("ok","Ticket "+t.id+" filed with the Duty Desk.");
  }
  function sendThreadReply(){
    if(!threadReply.trim()||!activeTicket) return;
    setTickets(p=>p.map(t=>t.id===activeTicket.id?{...t,thread:[...t.thread,{who:"you",text:threadReply,time:"just now"}],status:t.status==="resolved"?"review":t.status}:t));
    setActiveTicket(p=>({...p,thread:[...p.thread,{who:"you",text:threadReply,time:"just now"}]}));
    setThreadReply("");
  }
  function openTicket(t){ setActiveTicket(t); push("ticketDetail"); }

  const titles={home:"Duty Desk",livecomms:"Live Comms",tickets:"My Tickets",ticketDetail:activeTicket?activeTicket.id:"Ticket",manual:"Field Manual"};

  return(
    <div className="sup-overlay">
      <div className="sup-hd">
        <button className="ib" onClick={()=>view==="home"?onClose():pop()}><I.ArrowL/></button>
        <div style={{flex:1}}>
          <div style={{fontFamily:"var(--fd)",fontSize:15,fontWeight:700,color:"var(--t1)",textTransform:"uppercase"}}>{titles[view]}</div>
          {view==="ticketDetail"&&activeTicket&&<div style={{fontSize:10.5,color:"var(--t4)"}}>{activeTicket.cat}</div>}
        </div>
        {view==="ticketDetail"&&activeTicket&&<span className={"badge ticket-status "+(activeTicket.status==="open"?"status-open":activeTicket.status==="review"?"status-review":"status-resolved")}>{activeTicket.status==="open"?"Open":activeTicket.status==="review"?"In Review":"Resolved"}</span>}
      </div>

      <div className="sup-body"><div className="sup-content">
        {view==="home"&&(<>
          <div className="sup-hero">
            <div className="sup-hero-c">
              <div style={{fontSize:44,marginBottom:10}}>🎖️</div>
              <div style={{fontFamily:"var(--fd)",fontSize:22,fontWeight:900,marginBottom:6,textTransform:"uppercase"}}>How can we assist, soldier?</div>
              <div style={{fontSize:12.5,opacity:.8,lineHeight:1.65}}>Pick the fastest route below — command staff answer every ticket.</div>
            </div>
          </div>
          <div className="sup-grid">
            <div className="sup-card" onClick={()=>push("livecomms")}>
              <div className="sup-card-ico"><I.Radio/></div><div className="sup-card-t">Live Comms</div><div className="sup-card-d">Talk to a duty officer now</div>
            </div>
            <div className="sup-card" onClick={()=>push("tickets")}>
              <div className="sup-card-ico"><I.Ticket/></div><div className="sup-card-t">Submit a Ticket</div><div className="sup-card-d">Get a tracked response</div>
            </div>
            <div className="sup-card" onClick={()=>push("manual")}>
              <div className="sup-card-ico"><I.Compass/></div><div className="sup-card-t">Field Manual</div><div className="sup-card-d">Answers to common questions</div>
            </div>
          </div>
        </>)}

        {view==="livecomms"&&(
          <div style={{textAlign:"center",padding:"36px 10px"}}>
            <div style={{fontSize:44,marginBottom:14}}>{liveStatus==="connecting"?"📡":"🎖️"}</div>
            <div style={{fontFamily:"var(--fd)",fontSize:16,fontWeight:800,marginBottom:8,textTransform:"uppercase",color:"var(--t1)"}}>{liveStatus==="connecting"?"Connecting to a duty officer…":"You're connected"}</div>
            <div style={{fontSize:12.5,color:"var(--t4)",lineHeight:1.7,marginBottom:20,maxWidth:340,marginLeft:"auto",marginRight:"auto"}}>
              {liveStatus==="connecting"
                ?"Hang tight — routing your transmission to the next available duty officer."
                :"A duty officer will respond here shortly. You can also file a ticket if you'd rather track this in writing."}
            </div>
            {liveStatus==="connected"&&<button className="btn btn-p" onClick={()=>push("tickets")}><I.Ticket/>Submit a Ticket Instead</button>}
          </div>
        )}

        {view==="tickets"&&(<>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
            <div className="sh" style={{marginBottom:0}}>My Tickets</div>
            <button className="btn btn-p btn-sm" onClick={()=>setNewTicketOpen(true)}><I.Plus/>New Ticket</button>
          </div>
          {tickets.length===0?<div className="empty"><div className="empty-ico">🎫</div><div className="empty-t">No tickets filed</div></div>:
            tickets.map(t=>(
              <div key={t.id} className="ticket-row" onClick={()=>openTicket(t)}>
                <div className="ticket-num">{t.id}</div>
                <div className="ticket-info">
                  <div className="ticket-subj"><span className={"priority-dot pr-"+t.priority}/>{t.subj}</div>
                  <div className="ticket-meta">{t.cat} · {t.time}</div>
                </div>
                <span className={"badge ticket-status "+(t.status==="open"?"status-open":t.status==="review"?"status-review":"status-resolved")}>{t.status==="open"?"Open":t.status==="review"?"In Review":"Resolved"}</span>
              </div>
            ))
          }
        </>)}

        {view==="ticketDetail"&&activeTicket&&(<>
          <div style={{fontFamily:"var(--fd)",fontSize:16,fontWeight:800,color:"var(--t1)",marginBottom:4,textTransform:"uppercase"}}>{activeTicket.subj}</div>
          <div style={{fontSize:11,color:"var(--t4)",marginBottom:16}}><span className={"priority-dot pr-"+activeTicket.priority}/>{activeTicket.priority} priority · opened {activeTicket.time}</div>
          {activeTicket.thread.map((m,i)=>(
            <div key={i} className={"ticket-thread-msg "+(m.who==="you"?"you":"staff")}>
              <div className="ticket-thread-who">{m.who==="you"?"You":m.name}</div>
              <div>{m.text}</div>
              <div style={{fontSize:10,color:"var(--t5)",marginTop:6}}>{m.time}</div>
            </div>
          ))}
          <div style={{display:"flex",gap:8,marginTop:14}}>
            <input className="field" placeholder="Add a reply…" value={threadReply} onChange={e=>setThreadReply(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendThreadReply()}/>
            <button className="btn btn-p" onClick={sendThreadReply}><I.Send/></button>
          </div>
        </>)}

        {view==="manual"&&(
          faqs.map(([q,a],i)=>(
            <div key={i} className="faq-item">
              <div className="faq-q" onClick={()=>setOpenFaq(openFaq===i?null:i)}>
                <span>{q}</span>
                <I.ChevD style={{width:14,height:14,transform:openFaq===i?"rotate(180deg)":"none",transition:"transform .2s",color:"var(--t4)"}}/>
              </div>
              {openFaq===i&&<div className="faq-a">{a}</div>}
            </div>
          ))
        )}
        <div style={{height:20}}/>
      </div></div>

      <Modal open={newTicketOpen} onClose={()=>setNewTicketOpen(false)} title="Submit a Ticket" lg sheet
        footer={<><button className="btn btn-g" onClick={()=>setNewTicketOpen(false)}>Cancel</button><button className="btn btn-p" onClick={submitTicket}><I.Ticket/>File Ticket</button></>}>
        <div className="notice ni"><I.Info/><span>Command staff typically respond within 24 hours. Higher priority tickets are reviewed first.</span></div>
        <div className="form-row">
          <div className="form-g"><label className="label">Category</label>
            <select className="field" value={ntCat} onChange={e=>setNtCat(e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select>
          </div>
          <div className="form-g"><label className="label">Priority</label>
            <div style={{display:"flex",gap:6}}>
              {priorities.map(([k,l])=>(
                <button key={k} type="button" className={"chip"+(ntPri===k?" on":"")} onClick={()=>setNtPri(k)} style={{flex:1,justifyContent:"center"}}><span className={"priority-dot pr-"+k}/>{l}</button>
              ))}
            </div>
          </div>
        </div>
        <div className="form-g"><label className="label">Subject</label><input className="field" placeholder="Short summary of the issue" value={ntSubj} onChange={e=>setNtSubj(e.target.value)}/></div>
        <div className="form-g"><label className="label">Description</label><textarea className="field textarea" placeholder="What happened? Include as much detail as you can." value={ntDesc} onChange={e=>setNtDesc(e.target.value)}/></div>
      </Modal>
    </div>
  );
}

/* ============================================================
   ALERT CENTER (notifications, rebuilt)
   ============================================================ */
function useAlerts(){
  const [items,setItems]=useState(SEED.alerts);
  function markAllRead(){ setItems(p=>p.map(n=>({...n,unread:false}))); }
  function markRead(id){ setItems(p=>p.map(n=>n.id===id?{...n,unread:false}:n)); }
  function clearAll(){ setItems([]); }
  return {items,setItems,markAllRead,markRead,clearAll};
}
const ALERT_CAT_META={
  promo:{label:"Promotions",color:"var(--brass)"},
  comms:{label:"Comms",color:"var(--steel)"},
  unit:{label:"Units",color:"var(--olive-400)"},
  ops:{label:"Operations",color:"var(--blood-bright)"},
  system:{label:"System",color:"var(--t4)"},
};

function AlertDropdown({items,markAllRead,markRead,onViewAll,onClose}){
  const today=items.filter(n=>n.group==="today");
  const earlier=items.filter(n=>n.group==="earlier");
  return(
    <div className="alert-dd" onClick={e=>e.stopPropagation()}>
      <div className="alert-dd-hd">
        <span className="alert-dd-title">Alerts</span>
        {items.some(n=>n.unread)&&<span className="alert-dd-mark" onClick={markAllRead}>Mark all read</span>}
      </div>
      <div className="alert-dd-body">
        {items.length===0&&<div className="alert-dd-empty">You're all caught up.</div>}
        {today.length>0&&<div className="alert-dd-group-lbl">Today</div>}
        {today.map(n=>(
          <div key={n.id} className={"alert-item"+(n.unread?" unread":"")} onClick={()=>markRead(n.id)}>
            <div className="alert-item-ico" style={{color:ALERT_CAT_META[n.cat]?.color}}>{n.ico}</div>
            <div className="alert-item-txt"><div className="alert-item-t">{n.title}</div><div className="alert-item-s">{n.body}</div><div className="alert-item-time">{n.time}</div></div>
          </div>
        ))}
        {earlier.length>0&&<div className="alert-dd-group-lbl">Earlier</div>}
        {earlier.map(n=>(
          <div key={n.id} className={"alert-item"+(n.unread?" unread":"")} onClick={()=>markRead(n.id)}>
            <div className="alert-item-ico" style={{color:ALERT_CAT_META[n.cat]?.color}}>{n.ico}</div>
            <div className="alert-item-txt"><div className="alert-item-t">{n.title}</div><div className="alert-item-s">{n.body}</div><div className="alert-item-time">{n.time}</div></div>
          </div>
        ))}
      </div>
      <div className="alert-dd-foot"><button className="btn btn-g btn-full btn-sm" onClick={()=>{onViewAll();onClose();}}>View all alerts</button></div>
    </div>
  );
}

function AlertCenter({items,markAllRead,markRead,clearAll,onClose}){
  const [filter,setFilter]=useState("all");
  const filters=[["all","All"],["promo","Promotions"],["comms","Comms"],["unit","Units"],["ops","Operations"]];
  const filtered=filter==="all"?items:items.filter(n=>n.cat===filter);
  return(
    <div className="sup-overlay">
      <div className="sup-hd">
        <button className="ib" onClick={onClose}><I.ArrowL/></button>
        <div style={{fontFamily:"var(--fd)",fontSize:15,fontWeight:700,color:"var(--t1)",textTransform:"uppercase"}}>Alerts</div>
        <div className="sub-hd-sp"/>
        <button className="btn btn-g btn-sm" onClick={markAllRead}>Mark all read</button>
      </div>
      <div className="sup-body"><div className="sup-content">
        <div className="chip-row">{filters.map(([k,l])=><span key={k} className={"chip"+(filter===k?" on":"")} onClick={()=>setFilter(k)}>{l}</span>)}</div>
        {filtered.length===0?
          <div className="empty"><div className="empty-ico">🔔</div><div className="empty-t">No alerts</div><div className="empty-s">You are all caught up</div></div>:
          <div className="alert-page-list">
            {filtered.map(n=>(
              <div key={n.id} className={"alert-card"+(n.unread?" unread":"")} onClick={()=>markRead(n.id)}>
                <div className="alert-card-ico">{n.ico}</div>
                <div className="alert-card-info">
                  <div className="alert-card-top"><div className="alert-card-title">{n.title}</div><div className="alert-card-time">{n.time}</div></div>
                  <div className="alert-card-body">{n.body}</div>
                  <span className="badge b-muted" style={{marginTop:4,width:"fit-content"}}>{ALERT_CAT_META[n.cat]?.label}</span>
                </div>
                {n.unread&&<div className="alert-card-dot"/>}
              </div>
            ))}
          </div>
        }
        {filtered.length>0&&<button className="btn btn-d btn-full" style={{marginTop:16}} onClick={clearAll}><I.Trash/>Clear All</button>}
        <div style={{height:20}}/>
      </div></div>
    </div>
  );
}

/* ============================================================
   ACCESS GATE
   ============================================================ */
function AccessGate({ onUnlock }) {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState("idle");
  const [message, setMessage] = useState("Secure gateway online. Enter the override code.");
  const [shake, setShake] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const normalized = code.trim().toUpperCase();

    if (normalized === "US_ARMY_2026_FAILED") {
      setStatus("authorized");
      setMessage("Identity confirmed. Opening the command core...");
      window.setTimeout(() => onUnlock(), 900);
    } else {
      setStatus("denied");
      setMessage("Access denied. The gate remains sealed.");
      setShake(true);
      setCode("");
      window.setTimeout(() => setShake(false), 550);
    }
  };

  return (
    <>
      <style>{`
        .access-gate-shell{
          position:fixed; inset:0; z-index:9999;
          display:grid; place-items:center;
          background:
            radial-gradient(circle at 20% 20%, rgba(64, 210, 255, 0.16), transparent 24%),
            radial-gradient(circle at 80% 25%, rgba(162, 99, 255, 0.16), transparent 22%),
            linear-gradient(135deg, #03070d 0%, #07111d 45%, #03060c 100%);
          overflow:hidden; color:#f5f8ff;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        .access-gate-shell::before,
        .access-gate-shell::after{content:""; position:absolute; inset:-18%; pointer-events:none;}
        .access-gate-shell::before{
          background-image:
            linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
          background-size:32px 32px;
          mask-image:linear-gradient(to bottom, rgba(0,0,0,0.85), transparent);
          animation:gateDrift 12s linear infinite;
        }
        .access-gate-shell::after{
          background:radial-gradient(circle, rgba(255,255,255,0.08), transparent 68%);
          mix-blend-mode:screen;
          animation:gatePulse 4.4s ease-in-out infinite;
        }
        @keyframes gateDrift{from{transform:translateY(0)} to{transform:translateY(-32px)}}
        @keyframes gatePulse{0%,100%{opacity:.3; transform:scale(1)} 50%{opacity:.7; transform:scale(1.08)}}

        .access-gate-panel{
          width:min(92vw, 520px); position:relative; padding:30px 28px 24px; border-radius:24px;
          border:1px solid rgba(255,255,255,0.14); background:rgba(6,11,18,0.82); backdrop-filter:blur(18px);
          box-shadow:0 0 0 1px rgba(255,255,255,0.03) inset, 0 24px 80px rgba(0,0,0,0.5), 0 0 90px rgba(84,132,255,0.16);
          overflow:hidden;
        }
        .access-gate-panel::before{
          content:""; position:absolute; inset:0; background:linear-gradient(120deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%);
          transform:translateX(-100%); animation:gateSweep 5s linear infinite; pointer-events:none;
        }
        @keyframes gateSweep{to{transform:translateX(100%)}}

        .access-gate-ring{
          width:96px; height:96px; margin:0 auto 16px; border-radius:50%; display:grid; place-items:center; position:relative;
          background:radial-gradient(circle, rgba(255,255,255,0.13), transparent 72%); animation:gateOrbit 3.2s ease-in-out infinite;
        }
        .access-gate-ring::before,.access-gate-ring::after{content:""; position:absolute; inset:0; border-radius:50%; border:1px solid rgba(255,255,255,0.25);} 
        .access-gate-ring::before{transform:scale(1.16); border-color:rgba(92,180,255,0.34); animation:gateSpin 5s linear infinite;}
        .access-gate-ring::after{transform:scale(1.3); border-color:rgba(255,255,255,0.12); animation:gateSpinReverse 4s linear infinite;}
        @keyframes gateOrbit{0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)}}
        @keyframes gateSpin{to{transform:rotate(360deg) scale(1.16)}}
        @keyframes gateSpinReverse{to{transform:rotate(-360deg) scale(1.3)}}

        .access-gate-icon{font-size:34px; filter:drop-shadow(0 0 12px rgba(110,190,255,0.45));}
        .access-gate-title{font-size:25px; font-weight:800; letter-spacing:0.18em; text-transform:uppercase; text-align:center; margin-bottom:7px;}
        .access-gate-subtitle{font-size:13px; line-height:1.65; text-align:center; color:#8ea3c4; margin-bottom:18px;}
        .access-gate-warning{margin:0 0 16px; padding:12px 14px; border-radius:16px; border:1px solid rgba(255,120,120,0.28); background:linear-gradient(135deg, rgba(120,12,12,.9), rgba(184,24,24,.88)); box-shadow:0 0 24px rgba(255,78,78,.16); display:flex; align-items:center; gap:10px;}
        .access-gate-warning-icon{width:42px; height:42px; border-radius:12px; display:grid; place-items:center; background:rgba(255,255,255,.12); border:1px solid rgba(255,255,255,.18); font-size:20px; flex-shrink:0;}
        .access-gate-warning-copy{display:flex; flex-direction:column; gap:2px;}
        .access-gate-warning-label{font-size:10px; letter-spacing:0.16em; text-transform:uppercase; color:#ffe4e4; font-weight:800;}
        .access-gate-warning-text{font-size:12px; line-height:1.45; color:#ffdede;}
        .access-gate-status{display:flex; align-items:center; justify-content:center; gap:8px; font-size:11px; letter-spacing:0.16em; text-transform:uppercase; margin-bottom:12px; color:#9fb7ff;}
        .access-gate-dot{
          width:8px; height:8px; border-radius:50%;
          background:${status === "authorized" ? "#58ffa2" : status === "denied" ? "#ff6b6b" : "#6ea8ff"};
          box-shadow:0 0 12px ${status === "authorized" ? "#58ffa2" : status === "denied" ? "#ff6b6b" : "#6ea8ff"};
          animation:${status === "authorized" ? "gatePulseDot 1.1s ease-in-out infinite" : "none"};
        }
        @keyframes gatePulseDot{0%,100%{transform:scale(1)} 50%{transform:scale(1.2)}}
        .access-gate-message{font-size:14px; text-align:center; margin-bottom:16px; color:${status === "denied" ? "#ffb4b4" : "#e5edff"};}
        .access-gate-form{display:flex; flex-direction:column; gap:12px;}
        .access-gate-input{width:100%; border:none; outline:none; padding:13px 14px; border-radius:14px; background:rgba(255,255,255,0.07); border:1px solid rgba(255,255,255,0.12); color:#f5f8ff; font-size:15px; box-shadow: inset 0 0 0 1px rgba(255,255,255,0.02);}
        .access-gate-input:focus{border-color:rgba(110,190,255,0.6); box-shadow:0 0 0 3px rgba(110,190,255,0.18);}
        .access-gate-button{border:none; padding:12px 14px; border-radius:14px; font-size:14px; font-weight:700; letter-spacing:0.08em; text-transform:uppercase; color:white; cursor:pointer; background:linear-gradient(90deg, #3a6eff, #53b0ff 55%, #6effc8); box-shadow:0 10px 30px rgba(66,120,255,0.28); transition:transform .2s ease, box-shadow .2s ease;}
        .access-gate-button:hover{transform:translateY(-1px); box-shadow:0 14px 36px rgba(66,120,255,0.34);}
        .access-gate-panel.shake{animation:gateShake .45s ease;}
        @keyframes gateShake{0%,100%{transform:translateX(0)} 25%{transform:translateX(-6px)} 50%{transform:translateX(6px)} 75%{transform:translateX(-4px)}}
        .access-gate-foot{margin-top:14px; text-align:center; font-size:11px; letter-spacing:0.12em; text-transform:uppercase; color:#7184a5;}
      `}</style>
      <div className="access-gate-shell">
        <div className={`access-gate-panel ${shake ? "shake" : ""}`}>
          <div className="access-gate-ring">
            <div className="access-gate-icon">⟡</div>
          </div>
          <div className="access-gate-title">{status === "denied" ? "Access denied" : status === "authorized" ? "Access granted" : "Secure access"}</div>
          <div className="access-gate-subtitle">
            The command core is sealed. Enter the override code to pass the gate and unlock the interface.
          </div>
          <div className="access-gate-warning">
            <div className="access-gate-warning-icon">⚠</div>
            <div className="access-gate-warning-copy">
              <div className="access-gate-warning-label">Critical Warning</div>
              <div className="access-gate-warning-text">Agreement violated. Evil act on a good effort. Now we end here.</div>
            </div>
          </div>
          <div className="access-gate-status">
            <span className="access-gate-dot" />
            <span>{status === "authorized" ? "Authorized" : status === "denied" ? "Denied" : "Standby"}</span>
          </div>
          <div className="access-gate-message">{message}</div>
          <form className="access-gate-form" onSubmit={handleSubmit}>
            <input
              className="access-gate-input"
              type="password"
              placeholder="Enter access code"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              autoFocus
            />
            <button className="access-gate-button" type="submit">Unlock</button>
          </form>
          <div className="access-gate-foot">Only the correct override code grants passage</div>
        </div>
      </div>
    </>
  );
}

/* ============================================================
   APP ROOT
   ============================================================ */
export default function App(){
  const [theme,setTheme]=useState("dark");
  const [accessGranted,setAccessGranted]=useState(false);
  const [section,setSection]=useState("command");
  const [toasts,setToasts]=useState([]);
  const [mc,setMc]=useState(37000);
  const [fc,setFc]=useState(9400);
  const [transactions,setTransactions]=useState(SEED.transactions);
  const [ddOpen,setDdOpen]=useState(false);
  const [alertDdOpen,setAlertDdOpen]=useState(false);
  const [supportOpen,setSupportOpen]=useState(false);
  const [alertPageOpen,setAlertPageOpen]=useState(false);
  const ddRef=useRef(null);
  const alertRef=useRef(null);
  const {items:alertItems,setItems:setAlertItems,markAllRead,markRead,clearAll}=useAlerts();
  const unreadCount=alertItems.filter(n=>n.unread).length;

  useEffect(()=>{
    const el=document.createElement("style");
    el.id="army-hub-css";el.textContent=CSS;
    document.head.appendChild(el);
    return()=>{document.getElementById("army-hub-css")?.remove();};
  },[]);
  useEffect(()=>{document.documentElement.setAttribute("data-theme",theme);},[theme]);
  useEffect(()=>{
    function h(e){
      if(ddRef.current&&!ddRef.current.contains(e.target))setDdOpen(false);
      if(alertRef.current&&!alertRef.current.contains(e.target))setAlertDdOpen(false);
    }
    document.addEventListener("mousedown",h);
    return()=>document.removeEventListener("mousedown",h);
  },[]);

  function toast(type,msg){
    const id=Date.now();
    setToasts(p=>[...p,{id,type,msg}]);
    setTimeout(()=>setToasts(p=>p.filter(t=>t.id!==id)),3200);
  }
  function walletAction(action,amount,to){
    if(action==="send"){
      setFc(p=>Math.max(0,p-amount));
      setTransactions(p=>[{id:Date.now(),type:"out",title:"Field Cash to "+to,sub:"Quartermaster Net",amount:"−₣"+fmt(amount),date:"Now",wallet:"fc"},...p]);
    }
  }

  const sectionTitle={command:"Command Feed",intel:"Intel",armory:"Armory",comms:"Comms",account:"Service Record"};
  const navItems=[
    {k:"command",l:"Command Feed",sub:"Sitreps & Units",ic:I.Feed},
    {k:"intel",l:"Intel",sub:"S2 Advisor & Board",ic:I.Intel},
    {k:"armory",l:"Armory",sub:"Merit & Field Cash",ic:I.Armory},
    {k:"comms",l:"Comms",sub:"Transmissions",ic:I.Comms,badge:3},
  ];

  if (!accessGranted) {
    return <AccessGate onUnlock={() => setAccessGranted(true)} />;
  }

  return(
    <div className="shell">
      <div className="texture-fx"/>
      <div className="warning-banner" aria-live="polite">
        <div className="warning-icon">⚠</div>
        <div className="warning-copy">
          <div className="warning-pill">Critical Warning</div>
          <div className="warning-title">Agreement violated. Evil act on a good effort. Now we end here.</div>
          <div className="warning-text">The protocol has been breached. This system now stands in a sealed, hostile state.</div>
        </div>
      </div>
      <header className="root-hd">
        <div className="hd-left">
          <div className="profile-wrap" ref={ddRef}>
            <button className="profile-btn" onClick={()=>setDdOpen(v=>!v)}>YO</button>
            {ddOpen&&(
              <div className="profile-dd">
                <div className="dd-head">
                  <div className="dd-av">YO</div>
                  <div className="dd-name">Your Name</div>
                  <div className="dd-rank">Private · 1st Recon Company</div>
                </div>
                <div className="dd-sect">
                  <button className="dd-item" onClick={()=>{setSection("account");setDdOpen(false);}}><div className="dd-ico"><I.User/></div>View Dog Tag</button>
                  <div className="dd-theme-row">
                    <div className="dd-theme-lbl"><div className="dd-ico">{theme==="dark"?<I.Moon/>:<I.Sun/>}</div>{theme==="dark"?"Field Mode":"Garrison Mode"}</div>
                    <Toggle on={theme==="dark"} set={()=>setTheme(t=>t==="dark"?"light":"dark")}/>
                  </div>
                </div>
                <div className="dd-div"/>
                <div className="dd-sect">
                  <button className="dd-item" onClick={()=>{setSupportOpen(true);setDdOpen(false);}}><div className="dd-ico"><I.Help/></div>Duty Desk</button>
                  <button className="dd-item danger" onClick={()=>{toast("info","Standing down.");setDdOpen(false);}}><div className="dd-ico"><I.LogOut/></div>Stand Down</button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="hd-center">{sectionTitle[section]||""}</div>

        <div className="hd-right">
          <button className="hd-btn" onClick={()=>setSupportOpen(true)} title="Duty Desk"><I.Help/></button>
          <div style={{position:"relative"}} ref={alertRef}>
            <button className={"hd-btn"+(alertDdOpen?" active-bell":"")} onClick={()=>setAlertDdOpen(v=>!v)} title="Alerts">
              <I.Bell/>{unreadCount>0&&<div className="dot"/>}
            </button>
            {alertDdOpen&&<AlertDropdown items={alertItems} markAllRead={markAllRead} markRead={markRead} onViewAll={()=>setAlertPageOpen(true)} onClose={()=>setAlertDdOpen(false)}/>}
          </div>
        </div>
      </header>

      <nav className="sidebar">
        <div className="nav-lbl">Navigate</div>
        {navItems.map(item=>(
          <button key={item.k} className={"nav-item"+(section===item.k?" on":"")} onClick={()=>setSection(item.k)}>
            <span className="nav-ico-wrap"><item.ic/></span>
            <span className="nav-item-text-wrap"><span>{item.l}</span><span className="nav-item-sub">{item.sub}</span></span>
            {item.badge&&<span className="nav-badge">{item.badge}</span>}
          </button>
        ))}
        <div className="nav-spacer"/>
        <div className="nav-div"/>
        <button className={"nav-item"+(section==="account"?" on":"")} onClick={()=>setSection("account")}>
          <span className="nav-ico-wrap"><I.User/></span>
          <span className="nav-item-text-wrap"><span>Service Record</span><span className="nav-item-sub">Dog Tag & Settings</span></span>
        </button>
      </nav>

      {section==="command"&&<CommandSection showToast={toast} onGoToComms={()=>setSection("comms")}/>}
      {section==="intel"&&<IntelSection showToast={toast}/>}
      {section==="armory"&&<ArmorySection mc={mc} fc={fc} transactions={transactions} onAction={walletAction} showToast={toast}/>}
      {section==="comms"&&<CommsSection/>}
      {section==="account"&&<ServiceRecordSection theme={theme} setTheme={setTheme} showToast={toast} onOpenNotifications={()=>setAlertPageOpen(true)} onOpenSupport={()=>setSupportOpen(true)}/>}

      {supportOpen&&<SupportSection onClose={()=>setSupportOpen(false)} showToast={toast}/>}
      {alertPageOpen&&<AlertCenter items={alertItems} markAllRead={markAllRead} markRead={markRead} clearAll={clearAll} onClose={()=>setAlertPageOpen(false)}/>}
      <Toasts list={toasts}/>
    </div>
  );
}