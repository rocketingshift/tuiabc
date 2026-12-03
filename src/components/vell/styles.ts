// VELL — all CSS, exported as a string for injection.
export const VELL_CSS = `
:root{
  --glass: rgba(38,36,40,.30);
  --glass-2: rgba(255,255,255,.10);
  --line: rgba(255,255,255,.30);
  --line-strong: rgba(255,255,255,.75);
  --ink:#fff; --ink-2:rgba(255,255,255,.72); --ink-3:rgba(255,255,255,.5);
  --glow: 0 0 0 1px rgba(255,255,255,.85), 0 0 18px rgba(255,255,255,.35);
}
html,body{background:#cfd2d4;overflow:hidden;color:#fff;}
#vell-root{position:fixed;inset:0;font-family:Figtree,system-ui,sans-serif;-webkit-font-smoothing:antialiased;}
#vell-root button{background:none;border:none;color:inherit;font:inherit;cursor:pointer;}
.glass{position:absolute;background:var(--glass);border:1px solid var(--line);border-radius:22px;
  backdrop-filter:blur(22px) saturate(140%);-webkit-backdrop-filter:blur(22px) saturate(140%);
  box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 18px 40px -18px rgba(0,0,0,.35);}
.pill-on{box-shadow:var(--glow);background:rgba(255,255,255,.14);}

#scene{position:fixed;inset:0;overflow:hidden;}
#grade{position:absolute;inset:-3%;transition:filter .9s ease;}
#bg{position:absolute;inset:0;background:center / cover;
  transform:translate3d(var(--bx,0),var(--by,0),0) scale(1.04);
  transition:transform .6s cubic-bezier(.2,.7,.2,1);}
#tint{position:absolute;inset:0;mix-blend-mode:soft-light;transition:background .9s;}
#vignette{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(120% 90% at 50% 45%, transparent 55%, rgba(20,18,22,.38) 100%),
    linear-gradient(180deg, rgba(20,20,24,.22), transparent 18%, transparent 70%, rgba(20,20,24,.35));}

#stage{position:fixed;left:50%;top:50%;width:1600px;height:900px;
  transform:translate(-50%,-50%) scale(var(--s,1));transform-origin:center;}

#modelWrap{position:absolute;left:800px;top:72px;width:440px;height:663px;margin-left:-220px;
  transform-origin:50% 100%;transition:transform 1s cubic-bezier(.65,0,.2,1);}
#modelWrap.mid{transform:translateY(345px) scale(1.5);}
#modelWrap.portrait{transform:translateY(940px) scale(2.4);}
#shadow{position:absolute;left:50%;bottom:-6px;width:300px;height:34px;margin-left:-150px;
  background:radial-gradient(closest-side, rgba(30,28,26,.55), rgba(30,28,26,0));filter:blur(4px);}
#modelInner{position:absolute;inset:0;transform-origin:50% 100%;
  transform:translate3d(var(--mx,0),0,0) scaleX(var(--build,1)) scaleY(var(--height,1));
  transition:transform .7s cubic-bezier(.2,.7,.2,1);
  filter:var(--tune-fx, none);}
#breath{position:absolute;inset:0;transform-origin:50% 100%;animation:breath 5.5s ease-in-out infinite;}
@keyframes breath{0%,100%{transform:scaleY(1)}50%{transform:scaleY(1.006)}}
#figs{position:absolute;inset:0;}
#modelLayers{position:absolute;inset:0;pointer-events:none;}
.modelOverlay{position:absolute;pointer-events:none;transition:opacity .35s,transform .35s,filter .35s;}
.fig{position:absolute;inset:0;background:center bottom / contain no-repeat;filter:var(--real,none);}
.fig.in{clip-path:inset(0 0 100% 0);animation:wipe 1.05s cubic-bezier(.7,0,.25,1) forwards;}
@keyframes wipe{to{clip-path:inset(0 0 0 0)}}
#scan{position:absolute;left:-10%;right:-10%;height:2px;top:0;
  background:linear-gradient(90deg,transparent,#fff 25%,#fff 75%,transparent);
  box-shadow:0 0 22px 6px rgba(255,255,255,.55),0 0 60px 18px rgba(214,226,255,.35);
  opacity:0;}
#scan.go{animation:scan 1.05s cubic-bezier(.7,0,.25,1);}
@keyframes scan{0%{top:0;opacity:1}92%{opacity:1}100%{top:100%;opacity:0}}
#hotspots{position:absolute;inset:0;transition:opacity .4s;}
#modelWrap:not(.full) #hotspots{opacity:0;pointer-events:none;}
.hotspot{position:absolute;width:26px;height:26px;margin:-13px;border-radius:50%;
  background:rgba(255,255,255,.25);border:1px solid #fff;backdrop-filter:blur(6px);
  display:flex;align-items:center;justify-content:center;transition:transform .25s;}
.hotspot::before{content:"";position:absolute;inset:0;border-radius:50%;border:1px solid #fff;
  animation:ping 2.4s ease-out infinite;}
@keyframes ping{0%{transform:scale(.6);opacity:1}100%{transform:scale(1.6);opacity:0}}
.hotspot i{width:6px;height:6px;border-radius:50%;background:#fff;}
.hotspot:hover{transform:scale(1.18);}
.hotspot .tip{position:absolute;left:34px;top:50%;transform:translate(-6px,-50%);opacity:0;
  background:rgba(30,30,34,.55);backdrop-filter:blur(14px);border:1px solid var(--line);
  border-radius:10px;padding:6px 10px;font-size:13px;white-space:nowrap;pointer-events:none;
  transition:transform .2s,opacity .2s;}
.hotspot:hover .tip{opacity:1;transform:translate(0,-50%);}

#logo{position:absolute;left:30px;top:22px;display:flex;align-items:baseline;gap:18px;}
#logo .wm{font-family:Syne,sans-serif;font-weight:800;font-size:46px;line-height:1;letter-spacing:-.02em;}
#logo .sub{font-size:15px;letter-spacing:.06em;color:var(--ink-2);}
#tabs{left:410px;top:22px;width:720px;height:54px;border-radius:30px;padding:4px;display:flex;position:absolute;}
#tabs button{flex:1;height:44px;border-radius:24px;font-size:16px;letter-spacing:.05em;color:var(--ink-2);position:relative;z-index:2;}
#tabs button.on{color:#fff;}
#tabInd{position:absolute;height:44px;border-radius:24px;top:5px;left:5px;width:140px;z-index:1;transition:left .55s cubic-bezier(.7,0,.2,1),width .55s cubic-bezier(.7,0,.2,1);}
#icons{position:absolute;right:28px;top:24px;display:flex;gap:12px;}
#icons .ib{width:50px;height:50px;border-radius:50%;display:flex;align-items:center;justify-content:center;position:relative;}
.badge{position:absolute;top:-4px;right:-4px;min-width:20px;height:20px;border-radius:10px;background:#fff;color:#1a1a1e;
  font-size:12px;font-weight:600;display:flex;align-items:center;justify-content:center;padding:0 5px;transform:scale(0);
  transition:transform .35s cubic-bezier(.3,1.8,.5,1);}
.badge.show{transform:scale(1);}
.badge.bump{animation:bump .4s;}
@keyframes bump{0%{transform:scale(1)}40%{transform:scale(1.45)}100%{transform:scale(1)}}
#moreMenu{position:absolute;right:28px;top:84px;width:210px;padding:8px;transform-origin:top right;opacity:0;transform:scale(.9);transition:.25s;pointer-events:none;}
#moreMenu.open{opacity:1;transform:scale(1);pointer-events:auto;}
#moreMenu button{display:flex;align-items:center;gap:10px;width:100%;padding:10px 12px;border-radius:12px;font-size:15px;color:var(--ink-2);}
#moreMenu button:hover{background:var(--glass-2);color:#fff;}

#profile{left:24px;top:96px;width:476px;height:124px;display:flex;align-items:center;gap:20px;padding:0 16px;}
#avatar{width:98px;height:98px;border-radius:18px;border:1.5px solid rgba(255,255,255,.85);flex-shrink:0;
  box-shadow:0 0 18px rgba(255,255,255,.35);background-repeat:no-repeat;}
#pname{font-size:28px;font-weight:400;display:flex;align-items:center;gap:8px;}
#pname .ed{outline:none;}
#pname .ed.editing{box-shadow:0 0 0 1px #fff;background:rgba(255,255,255,.14);border-radius:8px;padding:0 6px;}
.miniBtn{width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:var(--glass-2);border:1px solid var(--line);flex-shrink:0;}
.miniBtn.spin{transition:transform .5s;}
#pmeta{display:flex;align-items:center;gap:16px;font-size:16px;color:var(--ink-2);margin-top:6px;}
#pmeta .sep{width:1px;height:16px;background:var(--line);}
#weatherTip{position:absolute;background:rgba(30,30,34,.55);backdrop-filter:blur(14px);border:1px solid var(--line);
  border-radius:10px;padding:6px 10px;font-size:13px;opacity:0;pointer-events:none;transition:opacity .2s;white-space:nowrap;}
#weatherWrap:hover #weatherTip{opacity:1;}

#side{left:24px;top:236px;width:172px;height:470px;padding:10px;display:flex;flex-direction:column;gap:2px;transition:transform .6s cubic-bezier(.7,0,.2,1);}
#side.hide{transform:translateX(-240px);}
#side button{height:54px;border-radius:16px;display:flex;align-items:center;gap:14px;font-size:16px;color:var(--ink-2);position:relative;z-index:2;padding-left:14px;}
#side button.on,#side button:hover{color:#fff;}
#sideInd{position:absolute;width:152px;height:54px;border-radius:16px;left:10px;top:10px;z-index:1;transition:top .45s cubic-bezier(.7,0,.2,1);}
#rand{left:24px;top:722px;width:220px;height:52px;border-radius:16px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:16px;transition:transform .6s cubic-bezier(.7,0,.2,1);}
#rand.hide{transform:translateX(-280px);}
#rand svg{transition:transform .8s;}

#panel{left:1112px;top:96px;width:464px;height:680px;padding:22px 18px 18px;overflow:hidden;}
.view{position:absolute;inset:22px 18px 18px;display:flex;flex-direction:column;opacity:0;transform:translateX(30px);pointer-events:none;transition:transform .55s,opacity .4s;overflow:hidden;}
.view.on{opacity:1;transform:translateX(0);pointer-events:auto;}
.view h3{font-size:17px;font-weight:400;text-transform:uppercase;letter-spacing:.06em;display:flex;justify-content:space-between;align-items:baseline;}
.view h3 .note{font-size:12px;color:var(--ink-3);text-transform:none;letter-spacing:0;font-weight:400;}

.chips{display:flex;justify-content:space-between;margin-top:14px;}
.chip{display:flex;flex-direction:column;align-items:center;gap:6px;}
.chip .tile{width:48px;height:48px;border-radius:14px;background:var(--glass-2);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;}
.chip.on .tile{box-shadow:var(--glow);}
.chip .lbl{font-size:12px;color:var(--ink-2);}

#grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;height:296px;margin-top:16px;}
.card{position:relative;height:142px;border-radius:14px;border:1px solid var(--line);overflow:hidden;
  background:linear-gradient(180deg, rgba(255,255,255,.22), rgba(255,255,255,.06));cursor:pointer;
  transition:transform .3s,box-shadow .3s,opacity .3s;}
.card .im{position:absolute;left:-20%;right:-20%;top:0;bottom:0;background:center top / auto 104% no-repeat;transition:transform .3s;}
.card:hover{transform:translateY(-3px);}
.card:hover .im{transform:scale(1.06);}
.card .tag{position:absolute;left:6px;right:6px;bottom:6px;background:rgba(30,30,34,.55);backdrop-filter:blur(8px);
  border-radius:8px;font-size:11px;text-align:center;padding:3px 6px;transform:translateY(120%);transition:transform .3s;}
.card:hover .tag{transform:translateY(0);}
.card.on{box-shadow:var(--glow),0 0 0 3px rgba(255,255,255,.25);}
.card .fav{position:absolute;top:6px;right:6px;width:24px;height:24px;border-radius:50%;background:rgba(30,30,34,.55);
  display:flex;align-items:center;justify-content:center;transform:scale(0);transition:transform .35s cubic-bezier(.3,1.8,.5,1);}
.card .fav.show{transform:scale(1);}
.card .fav svg{fill:#fff;}
.card.out{opacity:0;transform:scale(.85);}
.card.in{animation:cardin .5s cubic-bezier(.2,.7,.2,1) both;}
@keyframes cardin{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}

.acc{margin-top:auto;display:flex;flex-direction:column;gap:7px;}
.acc .row{border-radius:12px;background:var(--glass-2);border:1px solid var(--line);overflow:hidden;}
.acc .rh{height:42px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;font-size:15px;text-transform:uppercase;letter-spacing:.04em;width:100%;}
.acc .rh .chev{transition:transform .4s;}
.acc .row.open .chev{transform:rotate(180deg);}
.acc .rb{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s cubic-bezier(.7,0,.2,1);}
.acc .row.open .rb{grid-template-rows:1fr;}
.acc .rbi{overflow:hidden;}
.acc .item{display:flex;align-items:center;gap:8px;padding:8px 14px;font-size:14px;}
.acc .item .col{color:var(--ink-3);font-size:12px;}
.acc .item .pr{margin-left:auto;color:#fff;font-weight:500;}
.acc .item .add{width:28px;height:28px;border-radius:50%;background:var(--glass-2);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;flex-shrink:0;}
.acc .item .add.on{background:#fff;color:#1a1a1e;}

.swatches{display:flex;gap:10px;margin-top:12px;}
.sw{width:34px;height:34px;border-radius:50%;border:1px solid var(--line);cursor:pointer;}
.sw.on{box-shadow:0 0 0 3px #fff;}
.opts{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;}
.opt{border-radius:12px;padding:9px 14px;font-size:14px;background:var(--glass-2);border:1px solid var(--line);}
.opt.on{box-shadow:var(--glow);}
.sliders{margin-top:16px;display:flex;flex-direction:column;gap:16px;overflow-y:auto;}
.slider .srow{display:flex;justify-content:space-between;font-size:14px;margin-bottom:8px;}
.slider .srow b{font-weight:600;}
.slider input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:4px;border-radius:2px;
  background:linear-gradient(to right,#fff var(--p,50%),rgba(255,255,255,.28) var(--p,50%));}
.slider input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;border-radius:50%;
  background:#fff;border:5px solid rgba(255,255,255,.4);box-shadow:0 0 10px rgba(255,255,255,.6);cursor:pointer;}
.slider input[type=range]::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:#fff;border:5px solid rgba(255,255,255,.4);cursor:pointer;}

#helixWrap{display:flex;justify-content:center;margin-top:12px;}
.dnaRows{margin-top:14px;font-size:15px;}
.dnaRows .r{display:flex;justify-content:space-between;padding:10px 4px;border-bottom:1px solid var(--line);}
.outlineBtn{margin-top:14px;height:46px;border-radius:14px;border:1.5px solid #fff;color:#fff;font-size:15px;transition:background .2s,color .2s;}
.outlineBtn:hover{background:#fff;color:#1a1a1e;}

.traits{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px;}
.trait{border-radius:12px;padding:9px 14px;font-size:14px;background:var(--glass-2);border:1px solid var(--line);}
.trait.on{box-shadow:var(--glow);background:rgba(255,255,255,.18);}
#radarWrap{display:flex;justify-content:center;margin-top:12px;}

#storyBox{margin-top:14px;border-radius:14px;background:var(--glass-2);border:1px solid var(--line);padding:16px;font-size:16px;line-height:1.6;min-height:160px;}
.caret{display:inline-block;width:2px;height:1em;background:#fff;animation:blink 1s steps(1) infinite;vertical-align:middle;}
@keyframes blink{50%{opacity:0}}

#ctrl{left:504px;top:742px;width:592px;height:54px;border-radius:18px;display:flex;padding:5px;gap:5px;}
#ctrl button{flex:1;height:44px;border-radius:14px;display:flex;align-items:center;justify-content:center;gap:12px;font-size:17px;color:var(--ink-2);}
#ctrl button.dis{opacity:.4;pointer-events:none;}
#ctrl #poseBtn{box-shadow:var(--glow);color:#fff;}

#real{left:24px;top:796px;width:452px;height:88px;padding:16px 20px;}
#real .tt{font-size:16px;display:flex;justify-content:space-between;align-items:center;}
#real .ends{display:flex;justify-content:space-between;font-size:13px;color:var(--ink-3);margin-top:6px;}

#filt{left:494px;top:796px;width:640px;height:88px;display:flex;align-items:center;gap:16px;padding:0 18px;}
#filt .dd{position:relative;}
#filt .ddt{font-size:14px;color:var(--ink-3);}
#filt .ddb{width:156px;height:38px;border-radius:12px;background:var(--glass-2);border:1px solid var(--line);display:flex;align-items:center;justify-content:space-between;padding:0 12px;font-size:14px;}
#filt .ddlist{position:absolute;bottom:46px;left:0;width:156px;border-radius:12px;background:var(--glass);border:1px solid var(--line);backdrop-filter:blur(22px);padding:6px;opacity:0;transform:translateY(8px);pointer-events:none;transition:.25s;}
#filt .ddlist.open{opacity:1;transform:translateY(0);pointer-events:auto;}
#filt .ddlist button{width:100%;text-align:left;padding:8px 10px;border-radius:8px;font-size:14px;color:var(--ink-2);}
#filt .ddlist button.on,#filt .ddlist button:hover{color:#fff;background:var(--glass-2);}
#filt .thumbs{display:flex;gap:10px;align-items:center;overflow:hidden;}
.thumb{width:64px;height:64px;border-radius:12px;background-repeat:no-repeat;position:relative;overflow:hidden;border:1px solid var(--line);flex-shrink:0;transition:transform .2s,box-shadow .3s;}
.thumb i{position:absolute;inset:0;mix-blend-mode:soft-light;}
.thumb.on{box-shadow:var(--glow);}
.thumb:hover{transform:translateY(-3px);}
#filt .navBtn{width:36px;height:36px;border-radius:50%;background:var(--glass-2);border:1px solid var(--line);display:flex;align-items:center;justify-content:center;flex-shrink:0;}

#save{left:1302px;top:796px;width:274px;height:88px;padding:14px;}
#saveBtn{width:100%;height:100%;border-radius:16px;border:1.5px solid #fff;font-size:17px;letter-spacing:.06em;
  box-shadow:0 0 18px rgba(255,255,255,.35),inset 0 0 14px rgba(255,255,255,.15);position:relative;overflow:hidden;transition:background .2s,color .2s;}
#saveBtn:hover{background:#fff;color:#1a1a1e;}
#saveBtn .shine{position:absolute;top:0;bottom:0;width:40%;left:-40%;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.6),transparent);transform:skewX(-20deg);}
#saveBtn .shine.go{animation:shine .9s;}
@keyframes shine{to{left:140%}}

#lib{left:504px;top:560px;width:592px;height:170px;padding:14px;transform:translateY(20px) scale(.97);opacity:0;transition:.4s;pointer-events:none;}
#lib.open{transform:none;opacity:1;pointer-events:auto;}
#lib h3{font-size:15px;text-transform:uppercase;letter-spacing:.06em;display:flex;justify-content:space-between;}
#lib h3 .note{font-size:12px;color:var(--ink-3);text-transform:none;font-weight:400;}
#libRow{display:flex;gap:8px;margin-top:10px;align-items:center;min-height:104px;}
.libCard{width:72px;height:104px;border-radius:10px;background-repeat:no-repeat;background-size:cover;background-position:center;border:1px solid var(--line);cursor:pointer;flex-shrink:0;}
.libCard.pop{animation:libpop .4s cubic-bezier(.3,1.6,.5,1) both;}
@keyframes libpop{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}
#libEmpty{font-size:14px;color:var(--ink-3);}

#toast{position:absolute;left:50%;top:96px;transform:translate(-50%,-20px);padding:10px 18px;border-radius:30px;
  background:var(--glass);border:1px solid var(--line);backdrop-filter:blur(22px);
  display:flex;align-items:center;gap:10px;font-size:15px;opacity:0;transition:transform .35s cubic-bezier(.3,1.4,.5,1),opacity .35s;pointer-events:none;z-index:50;}
#toast.show{opacity:1;transform:translate(-50%,0);}
#toast svg{flex-shrink:0;}

.flyer{position:absolute;background-repeat:no-repeat;background-position:center bottom;background-size:contain;pointer-events:none;z-index:40;}
`;
