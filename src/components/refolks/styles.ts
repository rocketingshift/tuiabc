// Refolks Virtual Store — all CSS, exported as a string for injection.
export const REFOLKS_CSS = `
:root{
  --glass: rgba(28,22,24,.42);
  --glass-2: rgba(255,255,255,.10);
  --line: rgba(255,255,255,.22);
  --line-strong: rgba(255,255,255,.6);
  --ink:#f7f3ef; --ink-2:rgba(247,243,239,.78); --ink-3:rgba(247,243,239,.5);
  --plum:#7c2f3e; --plum-glow:0 0 0 1px rgba(255,255,255,.7),0 0 22px rgba(124,47,62,.6);
  --glow: 0 0 0 1px rgba(255,255,255,.7), 0 0 20px rgba(255,220,200,.3);
  --wood:#2a201c;
}
html,body{background:#1a1412;overflow:hidden;color:#f7f3ef;}
#refolks-root{position:fixed;inset:0;font-family:Figtree,system-ui,sans-serif;-webkit-font-smoothing:antialiased;}
#refolks-root button{background:none;border:none;color:inherit;font:inherit;cursor:pointer;}
.wm{font-family:Syne,system-ui,sans-serif;font-weight:800;}
.glass{position:absolute;background:var(--glass);border:1px solid var(--line);border-radius:22px;
  backdrop-filter:blur(22px) saturate(140%);-webkit-backdrop-filter:blur(22px) saturate(140%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.25),0 18px 40px -18px rgba(0,0,0,.5);}
.pill-on{box-shadow:0 0 0 1px rgba(255,255,255,.85),0 0 18px rgba(255,210,190,.4);background:rgba(255,255,255,.14);}

/* scene */
#scene{position:fixed;inset:0;overflow:hidden;}
#grade{position:absolute;inset:-3%;transform-origin:50% 42%;
  transition:transform .5s cubic-bezier(.65,0,.2,1),filter .9s ease;}
#grade.dolly-out{transform:scale(1.34) translateY(2%);filter:blur(7px) brightness(.82);}
#bg{position:absolute;inset:0;background:center / cover;
  transform:translate3d(var(--bx,0),var(--by,0),0) scale(var(--bs,1.06));
  transition:transform .55s cubic-bezier(.2,.7,.2,1);}
#bg.dolly-in{transform:translate3d(var(--bx,0),var(--by,0),0) scale(1.5);}
#vignette{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(20,14,10,.45) 100%),
    linear-gradient(180deg, rgba(20,14,10,.3), transparent 18%, transparent 70%, rgba(20,14,10,.4));}
#node-fade{position:absolute;inset:0;opacity:0;background:#1a1412;transition:opacity .4s ease;pointer-events:none;}
#node-fade.on{opacity:.42;}
#walkVideo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;pointer-events:none;z-index:6;
  transition:opacity .35s ease;}

#stage{position:fixed;left:50%;top:50%;width:1600px;height:900px;
  transform:translate(-50%,-50%) scale(var(--s,1));transform-origin:center;}

/* floor markers / hotspots */
.marker{position:absolute;width:60px;height:60px;margin:-30px;border-radius:50%;
  background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.6);
  backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);
  display:flex;align-items:center;justify-content:center;cursor:pointer;
  transform:translate3d(var(--px),0,0) scale(var(--ms,1));transition:transform .4s cubic-bezier(.2,.7,.2,1);
  z-index:20;color:#fff;}
.marker:hover{--ms:1.18;}
.marker::before{content:"";position:absolute;inset:0;border-radius:50%;border:1px solid #fff;
  animation:ping2 2.4s cubic-bezier(.2,.6,.4,1) infinite;}
.marker .dot{width:10px;height:10px;border-radius:50%;background:#fff;box-shadow:0 0 12px rgba(255,255,255,.8);}
.marker.hot{border-color:rgba(255,200,180,.9);background:rgba(124,47,62,.3);}
.marker.hot .dot{background:#ffd9c8;}
@keyframes ping2{0%{transform:scale(.6);opacity:1;}100%{transform:scale(1.7);opacity:0;}}

.mlabel{position:absolute;left:72px;top:50%;transform:translateY(-50%) translateX(-6px);
  white-space:nowrap;background:rgba(30,22,20,.62);border:1px solid var(--line);border-radius:10px;
  padding:6px 12px;font-size:13px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  opacity:0;transition:transform .3s ease,opacity .3s ease;pointer-events:none;color:#f7f3ef;z-index:21;}
.marker:hover+.mlabel{opacity:1;transform:translateY(-50%) translateX(0);}
.mlabel b{color:#ffd9c8;}

/* logo */
#logo{position:absolute;left:30px;top:24px;display:flex;align-items:baseline;gap:18px;color:#f7f3ef;z-index:30;}
#logo .wm{font-size:42px;line-height:1;letter-spacing:-.02em;}
#logo .sub{font-size:14px;letter-spacing:.06em;color:var(--ink-2);text-transform:uppercase;}

/* node tabs */
#tabs.glass{position:absolute;left:380px;top:22px;width:520px;height:54px;border-radius:30px;padding:4px;
  display:flex;align-items:center;z-index:30;}
#tabs button{flex:1;height:44px;border-radius:24px;font-size:14px;letter-spacing:.04em;
  color:var(--ink-2);position:relative;z-index:2;text-transform:uppercase;}
#tabs button.on{color:#1a1412;}
#tabInd{position:absolute;height:44px;border-radius:24px;top:5px;z-index:1;
  background:rgba(255,255,255,.9);transition:left .5s cubic-bezier(.7,0,.2,1),width .5s cubic-bezier(.7,0,.2,1);
  box-shadow:0 0 18px rgba(255,220,200,.35);}

/* icons */
#icons{position:absolute;right:28px;top:24px;display:flex;gap:12px;z-index:30;}
.ib{width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;position:relative;color:#f7f3ef;}
.badge{position:absolute;top:-6px;right:-6px;min-width:20px;height:20px;border-radius:10px;
  background:#fff;color:#1a1412;font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;
  padding:0 6px;transform:scale(0);transition:transform .35s cubic-bezier(.3,1.8,.5,1);}
.badge.on{transform:scale(1);}

/* minimap */
#minimap.glass{position:absolute;left:24px;bottom:24px;width:220px;height:150px;padding:12px;z-index:30;}
#mmtitle{font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--ink-2);margin-bottom:6px;}
#mmcanvas{position:relative;width:100%;height:110px;border-radius:10px;background:rgba(255,255,255,.06);overflow:hidden;}
.mm-room{position:absolute;border:1px solid var(--line);border-radius:6px;background:rgba(255,255,255,.05);
  transition:background .3s;cursor:pointer;}
.mm-room.now{background:rgba(124,47,62,.5);border-color:rgba(255,200,180,.8);}
.mm-cone{position:absolute;width:34px;height:34px;transform-origin:center;pointer-events:none;transition:left .5s,top .5s,transform .5s;}
.mm-cone svg{width:100%;height:100%;display:block;}
.mm-dot{position:absolute;width:10px;height:10px;border-radius:50%;background:#ffd9c8;
  box-shadow:0 0 10px rgba(255,217,200,.9);transform:translate(-50%,-50%);}

/* control bar */
#ctrl.glass{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:420px;height:54px;
  left:800px;top:820px;margin-left:-210px;border-radius:18px;display:flex;align-items:center;
  padding:0 12px;gap:8px;z-index:28;}
#ctrl button{flex:1;height:44px;border-radius:14px;font-size:13px;letter-spacing:.04em;
  color:var(--ink-2);display:flex;align-items:center;justify-content:center;gap:8px;}
#ctrl button:hover{color:#fff;background:rgba(255,255,255,.08);}
#ctrl button.on{color:#fff;}
#ctrl .pose{box-shadow:var(--glow);background:rgba(255,255,255,.1);}

/* inspect modal — centered 2-column studio dialog */
#inspect-backdrop{position:fixed;inset:0;background:rgba(10,8,9,.55);backdrop-filter:blur(8px);
  opacity:0;pointer-events:none;transition:opacity .35s ease;z-index:38;}
#inspect-backdrop.on{opacity:1;pointer-events:auto;}

#inspect.glass{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) scale(.92);
  width:960px;max-width:92vw;height:680px;max-height:88vh;padding:24px 28px;z-index:40;
  display:flex;flex-direction:row;gap:28px;opacity:0;
  transition:transform .4s cubic-bezier(.34,1.4,.64,1),opacity .3s ease;pointer-events:none;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.3),0 28px 70px -15px rgba(0,0,0,.75);}
#inspect.on{transform:translate(-50%,-50%) scale(1);opacity:1;pointer-events:auto;}

/* Left column: 360° model stage — tightly fitted to video aspect ratio with zero side wings */
#inspLeft{flex:0 0 auto;height:100%;display:flex;align-items:center;justify-content:center;position:relative;}
#view360{position:relative;height:100%;aspect-ratio:732 / 1296;max-width:100%;border-radius:18px;
  background:#e5e6e8;border:1px solid var(--line);overflow:hidden;cursor:grab;user-select:none;
  display:flex;align-items:center;justify-content:center;box-shadow:0 12px 32px -8px rgba(0,0,0,.6);}
#view360.drag{cursor:grabbing;}

/* Right column: product details & bag preview */
#inspRight{flex:1;display:flex;flex-direction:column;min-width:0;position:relative;padding-left:4px;}
#inspHead{display:flex;justify-content:space-between;align-items:flex-start;}
#inspName{font-size:26px;font-weight:700;letter-spacing:-.01em;}
#inspNameVi{font-size:14px;color:var(--ink-2);margin-top:3px;}
#inspClose{width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.1);
  display:flex;align-items:center;justify-content:center;transition:background .2s,transform .2s;}
#inspClose:hover{background:rgba(255,255,255,.22);transform:scale(1.06);}

/* Bag preview showcase card — large & balanced */
#inspBagCard{display:flex;flex-direction:column;margin:14px 0 16px;
  background:radial-gradient(ellipse at 50% 60%, rgba(255,217,200,.12), rgba(255,255,255,.04) 75%);
  border:1px solid var(--line);border-radius:18px;overflow:hidden;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.18),0 12px 28px -10px rgba(0,0,0,.5);}
#inspBagShowcase{width:100%;height:190px;display:flex;align-items:center;justify-content:center;
  padding:14px 20px;position:relative;}
#inspBagThumb{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;
  filter:drop-shadow(0 14px 24px rgba(0,0,0,.55));transition:transform .4s cubic-bezier(.2,.8,.2,1);}
#inspBagCard:hover #inspBagThumb{transform:scale(1.04) translateY(-2px);}
#inspBagMeta{display:flex;align-items:center;gap:8px;padding:8px 16px;
  background:rgba(20,16,16,.45);border-top:1px solid rgba(255,255,255,.1);
  font-size:12px;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);}
#inspBagBadge{font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:#ffd9c8;font-size:11px;}
#inspBagDivider{color:var(--ink-3);}
#inspMat{color:var(--ink-2);font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}

#inspScroll{flex:1;overflow-y:auto;padding-right:6px;margin-bottom:14px;display:flex;flex-direction:column;gap:10px;}
#inspStory{font-size:14px;color:var(--ink-2);line-height:1.65;font-style:italic;}
#inspStoryVi{font-size:13px;color:var(--ink-3);line-height:1.65;}

#inspPriceRow{display:flex;align-items:center;justify-content:space-between;gap:16px;
  padding-top:14px;border-top:1px solid var(--line);margin-top:auto;}
#inspPriceWrap{display:flex;flex-direction:column;}
#inspPriceLabel{font-size:11px;text-transform:uppercase;letter-spacing:.08em;color:var(--ink-3);}
#inspPrice{font-size:28px;font-weight:700;color:#ffd9c8;line-height:1.1;}
#addCart{height:46px;padding:0 24px;border-radius:14px;background:#fff;color:#1a1412;
  font-weight:600;font-size:14px;display:flex;align-items:center;gap:8px;
  box-shadow:0 8px 20px -6px rgba(0,0,0,.4);transition:background .2s,transform .2s;}
#addCart:hover{background:#ffd9c8;transform:scale(1.02);}

/* 360° turntable (video-as-3D) — seamless full-frame fit */
#turnVid{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:1;pointer-events:none;z-index:1;border-radius:16px;transition:opacity .3s ease;}
#turnCv{position:absolute;inset:0;width:100%;height:100%;z-index:2;border-radius:16px;pointer-events:none;opacity:0;transition:opacity .3s ease;}
#turnCv.active{opacity:1;}
#turnLoad{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;
  font-size:13px;color:var(--ink-2);background:rgba(20,16,14,.65);border-radius:16px;z-index:3;transition:opacity .3s ease,visibility .3s;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);}
#turnLoad.hide{opacity:0;visibility:hidden;pointer-events:none;}
.spinner{width:18px;height:18px;border:2px solid rgba(255,255,255,.18);border-top-color:#fff;
  border-radius:50%;animation:tspin .8s linear infinite;}
@keyframes tspin{to{transform:rotate(360deg);}}
#turnDeg{position:absolute;top:12px;left:12px;font-size:12px;font-weight:600;color:#fff;
  background:rgba(20,16,18,.75);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
  border:1px solid rgba(255,255,255,.2);border-radius:8px;padding:4px 10px;z-index:4;pointer-events:none;
  font-variant-numeric:tabular-nums;box-shadow:0 4px 12px rgba(0,0,0,.3);}
#turnTB{position:absolute;bottom:12px;right:12px;display:flex;gap:6px;z-index:4;}
#turnTB .tb{padding:6px 12px;font-size:12px;font-weight:500;border-radius:8px;
  background:rgba(20,16,18,.75);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);
  border:1px solid rgba(255,255,255,.2);color:#fff;letter-spacing:.04em;transition:all .2s;
  box-shadow:0 4px 12px rgba(0,0,0,.3);}
#turnTB .tb:hover{background:rgba(255,255,255,.9);color:#1a1412;border-color:#fff;}
#rotHint{position:absolute;bottom:12px;left:50%;transform:translateX(-50%);font-size:11px;
  color:rgba(255,255,255,.85);text-transform:uppercase;letter-spacing:.08em;pointer-events:none;
  background:rgba(20,16,18,.75);border:1px solid rgba(255,255,255,.15);padding:4px 12px;border-radius:20px;
  backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,.3);}

/* hotspot tooltip */
.htip{position:absolute;z-index:25;background:rgba(30,22,20,.7);border:1px solid var(--line);border-radius:12px;
  padding:10px 14px;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  transform:translate(20px,-50%) translateY(-4px);opacity:0;transition:opacity .3s,transform .3s;
  pointer-events:none;min-width:180px;}
.marker.hot:hover+.htip{opacity:1;transform:translate(20px,-50%) translateY(0);}
.htip .htn{font-size:14px;font-weight:600;color:#fff;}
.htip .htnvi{font-size:11px;color:var(--ink-2);}
.htip .hprice{font-size:13px;color:#ffd9c8;margin-top:4px;}
.htip .hgo{font-size:11px;color:var(--ink-3);margin-top:6px;text-transform:uppercase;letter-spacing:.08em;}

/* toast */
#toast{position:absolute;left:50%;top:90px;transform:translate(-50%,-30px);opacity:0;
  background:var(--glass);border:1px solid var(--line);border-radius:30px;padding:10px 20px;
  font-size:14px;backdrop-filter:blur(22px);-webkit-backdrop-filter:blur(22px);
  display:flex;align-items:center;gap:10px;color:#fff;transition:transform .35s cubic-bezier(.3,1.4,.5,1),opacity .3s;z-index:50;}
#toast.on{opacity:1;transform:translate(-50%,0);}

/* library bottom hint */
#hint{position:absolute;bottom:90px;left:50%;transform:translateX(-50%);font-size:12px;color:var(--ink-3);
  letter-spacing:.1em;text-transform:uppercase;pointer-events:none;z-index:20;}
`;
