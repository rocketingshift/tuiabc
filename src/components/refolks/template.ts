// Refolks Virtual Store — static HTML template with pre-rendered initial state.
import { icon, NODES, PRODUCTS, ASSETS } from "./data";

export function refolksHTML(): string {
  const n0 = NODES[0]!;
  const roomToStyle = (n: { x: number; y: number; w: number; h: number }) =>
    `left:${n.x * 1.2}px;top:${n.y}px;width:${n.w * 1.2}px;height:${n.h}px;`;
  const roomPos = n0.room.x * 1.2 + n0.room.w * 0.6 + "px";
  const roomPosY = n0.room.y + n0.room.h * 0.5 + "px";
  return `
    <div id="scene">
      <div id="grade">
        <div id="bg" style="background-image:url('${n0.bg}')"></div>
        <div id="node-fade"></div>
      </div>
      <video id="walkVideo" class="walk-vid" muted playsinline preload="auto" src="${ASSETS.walkVideo}"></video>
      <div id="vignette"></div>
    </div>

    <div id="stage">
      <div id="logo"><span class="wm">REFOLKS</span><span class="sub">Virtual Store</span></div>

      <div id="tabs" class="glass">
        <div id="tabInd"></div>
        ${NODES.map((n, i) => `<button data-node="${i}" class="${i === 0 ? "on" : ""}">${n.name}</button>`).join("")}
      </div>

      <div id="icons">
        <button class="ib glass" id="cartBtn" title="Cart">${icon("cart", 20)}<span class="badge" id="cartB"></span></button>
        <button class="ib glass" id="lib2Btn" title="Library">${icon("bag", 20)}<span class="badge" id="lib2B"></span></button>
      </div>

      <div id="markers"></div>

      <div id="minimap" class="glass">
        <div id="mmtitle">Store Map · Bản đồ</div>
        <div id="mmcanvas">
          ${NODES.map((n, i) => `<div class="mm-room${i === 0 ? " now" : ""}" data-room="${i}" style="${roomToStyle(n.room)}"></div>`).join("")}
          <div class="mm-cone" id="mmcone"><svg viewBox="0 0 34 34"><path d="M17 17 L4 8 A16 16 0 0 1 30 8 Z" fill="rgba(255,217,200,.4)" stroke="#ffd9c8" stroke-width="1"/></svg></div>
          <div class="mm-dot" id="mmdot" style="left:${roomPos};top:${roomPosY};"></div>
        </div>
      </div>

      <div id="ctrl" class="glass">
        <button id="btnBack">${icon("arrow", 18)} Back</button>
        <button id="btnPose" class="pose">${icon("walk", 18)} <span id="poseName">Full</span></button>
        <button id="btnNext">Next ${icon("arrow", 18)}</button>
      </div>

      <div id="hint">Click a floor marker · Nhấp vào điểm trên sàn để di chuyển</div>

      <div id="inspect-backdrop"></div>
      <div id="inspect" class="glass">
        <!-- Left: 360° interactive model view (full person display) -->
        <div id="inspLeft">
          <div id="view360">
            <video id="turnVid" muted playsinline loop autoplay preload="auto" crossorigin="anonymous"></video>
            <canvas id="turnCv"></canvas>
            <div id="turnLoad"><span class="spinner"></span> Loading 360°…</div>
            <div id="turnDeg">000°</div>
            <div id="turnTB">
              <button id="tbFront" class="tb">Front</button>
              <button id="tbBack" class="tb">Back</button>
            </div>
            <div id="rotHint">Drag to rotate · Kéo để xoay 360°</div>
          </div>
        </div>

        <!-- Right: bag image, title, specs, story, price -->
        <div id="inspRight">
          <div id="inspHead">
            <div>
              <div id="inspName">Lotus Tote</div>
              <div id="inspNameVi">Túi Lotus</div>
            </div>
            <button id="inspClose" class="ib" title="Close">${icon("close", 18)}</button>
          </div>

          <div id="inspBagCard">
            <div id="inspBagShowcase">
              <img id="inspBagThumb" src="${PRODUCTS[0]!.img}" alt="Bag photo" />
            </div>
            <div id="inspBagMeta">
              <span id="inspBagBadge">Featured Look</span>
              <span id="inspBagDivider">·</span>
              <div id="inspMat">${PRODUCTS[0]!.material}</div>
            </div>
          </div>

          <div id="inspScroll">
            <div id="inspStory">${PRODUCTS[0]!.story}</div>
            <div id="inspStoryVi">${PRODUCTS[0]!.storyVi}</div>
          </div>

          <div id="inspPriceRow">
            <div id="inspPriceWrap">
              <span id="inspPriceLabel">Price</span>
              <span id="inspPrice">$${PRODUCTS[0]!.price}</span>
            </div>
            <button id="addCart">${icon("check", 16)} Add to cart</button>
          </div>
        </div>
      </div>

      <div id="toast">${icon("check", 16)}<span id="toastTxt"></span></div>
    </div>
  `;
}
