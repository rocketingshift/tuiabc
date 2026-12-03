// VELL — static HTML template with pre-rendered initial state
import { icon, BG_FILE, H, LOOKS } from "./data";

export function bgUrl(): string {
  return `url("${H(BG_FILE, 2400)}")`;
}

export function vellHTML(): string {
  const l0 = LOOKS[0]!;
  const k98 = 98 / 360;
  const avatarStyle = `background-image:url('${H(l0.file, 1000)}');background-size:${1360 * k98}px ${2048 * k98}px;background-position:${-500 * k98}px ${-46 * k98}px;`;
  const bgStyle = `background-image:${bgUrl()};`;
  const fig0 = `background-image:url('${H(l0.file, 1000)}');clip-path:inset(0 0 0 0);`;

  return `
      <div id="scene">
        <div id="grade">
          <div id="bg" style="${bgStyle}"></div>
          <div id="tint"></div>
        </div>
        <div id="vignette"></div>
      </div>
      <div id="stage">
        <div id="logo"><span class="wm">VELL</span><span class="sub">CREATE A VELL</span></div>
        <div id="tabs" class="glass">
          <div id="tabInd" class="pill-on"></div>
          <button data-tab="dna">DNA</button>
          <button data-tab="body">BODY</button>
          <button data-tab="style" class="on">STYLE</button>
          <button data-tab="personality">PERSONALITY</button>
          <button data-tab="story">STORY</button>
        </div>
        <div id="icons">
          <button class="ib glass" id="cartBtn" title="Cart">${icon("cart")}<span class="badge" id="cartB"></span></button>
          <button class="ib glass" id="heartBtn" title="Favourites">${icon("heart")}<span class="badge" id="heartB"></span></button>
          <button class="ib glass" id="bagBtn" title="Library">${icon("bag")}<span class="badge" id="bagB"></span></button>
          <button class="ib glass" id="moreBtn" title="More">${icon("more")}</button>
        </div>
        <div id="moreMenu" class="glass">
          <button data-m="share">${icon("share", 18)} Share look</button>
          <button data-m="export">${icon("export", 18)} Export render</button>
          <button data-m="dup">${icon("dup", 18)} Duplicate</button>
          <button data-m="settings">${icon("settings", 18)} Settings</button>
        </div>

        <div id="profile" class="glass">
          <div id="avatar" style="${avatarStyle}"></div>
          <div>
            <div id="pname"><span class="ed" id="pnameSpan">Han Seo-yeon</span><button class="miniBtn" id="pencilBtn" title="Edit name">${icon("pencil", 18)}</button><button class="miniBtn" id="shuffleBtn" title="Shuffle identity">${icon("shuffle", 18)}</button></div>
            <div id="pmeta"><span id="pAge">23</span><span class="sep"></span><span id="pCity">Seoul, KR</span><span class="sep"></span><span id="weatherWrap" style="position:relative;display:inline-flex;align-items:center;gap:6px;">${icon("cloud", 18)}<span id="pTemp">14°C</span><span id="weatherTip">Overcast · soft daylight</span></span></div>
          </div>
        </div>

        <div id="side" class="glass">
          <div id="sideInd" class="pill-on"></div>
          <button data-side="face">${icon("face")} Face</button>
          <button data-side="hair">${icon("hair")} Hair</button>
          <button data-side="makeup">${icon("makeup")} Makeup</button>
          <button data-side="body">${icon("body")} Body</button>
          <button data-side="outfits" class="on">${icon("outfits")} Outfits</button>
          <button data-side="acc">${icon("acc")} Accessories</button>
          <button data-side="tattoos">${icon("tattoos")} Tattoos</button>
          <button data-side="details">${icon("details")} Details</button>
        </div>
        <button id="rand" class="glass">${icon("rand")} Randomize VELL</button>

        <div id="panel" class="glass">
          <div class="view on" data-view="outfits" id="viewOutfits">
            <h3>OUTFITS <span class="note" id="looksNote">8 looks</span></h3>
            <div class="chips" id="chips"></div>
            <div id="grid"></div>
            <div class="acc" id="acc"></div>
          </div>
          <div class="view" data-view="tune" id="viewTune">
            <h3 id="tuneHead">Face <span class="note">changes re-render the model</span></h3>
            <div id="tuneBody"></div>
          </div>
          <div class="view" data-view="dna" id="viewDna">
            <h3>DNA <span class="note">identity seed</span></h3>
            <div id="helixWrap"><svg id="helix" width="300" height="120"></svg></div>
            <div class="dnaRows" id="dnaRows"></div>
            <button class="outlineBtn" id="reseedBtn">Re-seed identity</button>
          </div>
          <div class="view" data-view="body" id="viewBody">
            <h3>BODY <span class="note">height & build</span></h3>
            <div id="bodyBody"></div>
          </div>
          <div class="view" data-view="personality" id="viewPers">
            <h3>PERSONALITY <span class="note">pick up to 3</span></h3>
            <div class="traits" id="traits"></div>
            <div id="radarWrap"><svg id="radar" width="250" height="210"></svg></div>
            <div class="sliders" id="persSliders"></div>
          </div>
          <div class="view" data-view="story" id="viewStory">
            <h3>STORY <span class="note">auto-written from your choices</span></h3>
            <div id="storyBox"></div>
            <button class="outlineBtn" id="rewriteBtn" style="margin-top:14px;">Rewrite story</button>
          </div>
        </div>

        <div id="modelWrap" class="full">
          <div id="shadow"></div>
          <div id="modelInner">
            <div id="breath">
              <div id="figs">
                <div class="fig" style="${fig0}"></div>
              </div>
              <div id="modelLayers"></div>
              <div id="scan"></div>
              <div id="hotspots"></div>
            </div>
          </div>
        </div>

        <div id="ctrl" class="glass">
          <button id="undoBtn" class="dis">${icon("undo")} Undo</button>
          <button id="redoBtn" class="dis">${icon("redo")} Redo</button>
          <button id="poseBtn">${icon("pose")} <span id="poseLbl">Full</span></button>
          <button id="resetBtn">${icon("reset")} Reset</button>
        </div>
        <div id="real" class="glass">
          <div class="tt">Realism <span id="realVal">75%</span></div>
          <div class="slider"><input type="range" id="realSlider" min="0" max="100" value="75" style="--p:75%"></div>
          <div class="ends"><span>Stylized</span><span>Hyper Realistic</span></div>
        </div>
        <div id="filt" class="glass">
          <div class="dd">
            <div class="ddt">Filter</div>
            <button class="ddb" id="ddBtn"><span id="ddName">Daylight</span>${icon("chevron", 16)}</button>
            <div class="ddlist" id="ddList"></div>
          </div>
          <div class="thumbs" id="thumbs"></div>
          <button class="navBtn" id="thumbNav">${icon("arrow", 18)}</button>
        </div>
        <div id="save" class="glass"><button id="saveBtn">SAVE TO LIBRARY<span class="shine"></span></button></div>
        <div id="lib" class="glass">
          <h3>LIBRARY <span class="note" id="libNote">0 saved</span></h3>
          <div id="libRow"><span id="libEmpty">Save a look to start your library.</span></div>
        </div>
        <div id="toast">${icon("check", 18)}<span id="toastTxt"></span></div>
      </div>
  `;
}
