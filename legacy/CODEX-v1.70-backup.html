<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<title>v 1.70 — Path of Sanira — Beta</title>
<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%2225%22 fill=%22%23F28C28%22 stroke=%22%23F9C784%22 stroke-width=%224%22/%3E%3C/svg%3E">
<style>
*{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
html,body{margin:0;height:100%;background:#14122B;overflow:hidden;touch-action:none;user-select:none;-webkit-user-select:none;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#F5EFE0}
#stage{position:absolute;width:844px;height:390px;transform-origin:0 0;overflow:hidden;background:#A9D8EE}
#c{position:absolute;left:0;top:0;width:844px;height:390px}
 #tb{position:absolute;left:22px;bottom:22px;top:auto;transform:none;min-width:32px;height:32px;padding:0 6px;gap:3px;border-radius:18px;background:rgba(46,39,96,.94);border:1.5px solid #E8C46A;display:none;align-items:center;justify-content:center;font-size:20px;font-weight:800;color:#E8C46A;cursor:pointer;line-height:1;z-index:5;box-shadow:0 1px 5px rgba(20,18,43,.35)}#tbCount{font-size:11px;line-height:1;font-weight:800;color:#F5EFE0}

.scr{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;background:rgba(20,18,43,.94);text-align:center}
.off{display:none!important}
h1{margin:0;font:600 34px Georgia,serif;letter-spacing:.04em}
#homeSanira{width:116px;height:116px;object-fit:contain;flex:none;margin-top:-9px;margin-bottom:-5px;animation:homeSaniraFloat 3.2s ease-in-out infinite;pointer-events:none}@keyframes homeSaniraFloat{0%,100%{transform:translateY(-8px)}50%{transform:translateY(-14px)}}
h2{margin:0;font:600 22px Georgia,serif}
#drawTitleSlot{display:grid;place-items:center}#drawTitleSlot h2,#drawTitleSlot #go{grid-area:1/1;margin:0}
p{margin:0;font-size:14px;color:#CFC8E8}.hint{margin-top:10px;color:#E8C46A;font-size:13px}
button{padding:11px 26px;border:0;border-radius:10px;background:#E8C46A;color:#14122B;font:700 15px system-ui,sans-serif;cursor:pointer}
button.alt{background:#2E2760;color:#F5EFE0;border:1px solid #6B5FB5}
#cards{display:flex;gap:14px;align-items:center;justify-content:center}
.card{width:150px;height:250px;perspective:700px;flex:none}
.inner{position:relative;width:100%;height:100%;transition:transform .6s;transform-style:preserve-3d}
.card.flip .inner{transform:rotateY(180deg)}
.face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:12px;border:1px solid #6B5FB5;background:#211C45;padding:10px;display:flex;flex-direction:column;gap:5px;text-align:center}
.back{background:#2E2760;align-items:center;justify-content:center;font-size:34px;color:#E8C46A}
.front{transform:rotateY(180deg);align-items:stretch;gap:5px}
.front.hit{border-color:#E8C46A;box-shadow:0 0 0 1px #E8C46A55,0 0 16px #E8C46A22}
.tarot-top{display:flex;justify-content:center;align-items:center;min-height:14px;font:600 11px Georgia,serif;letter-spacing:.18em}
.tarot-frame{border:1px solid;border-radius:8px;padding:4px;display:flex;justify-content:center;align-items:center}
.tarot-art{width:100%;height:118px;display:block}
.tarot-art .a{fill:currentColor}
.tarot-art .b{fill:currentColor;fill-opacity:.55}
.tarot-art .c{fill:currentColor;fill-opacity:.25}
.tarot-art .k{fill:#1B1740}
.tarot-art .s{fill:none;stroke:currentColor;stroke-width:3;stroke-linecap:round;stroke-linejoin:round}
.tarot-art .sb{stroke-opacity:.55}
.tarot-name{font:600 12px/1.15 Georgia,serif;text-align:center;min-height:28px;display:flex;align-items:center;justify-content:center}
.tarot-pw{font:600 11px/1.2 system-ui,sans-serif;text-align:center}
.role{font-size:11px;color:#CFC8E8}
.num{font-size:11px;letter-spacing:.12em;color:#E8C46A;font-weight:700}
.nm{font:600 16px/1.15 Georgia,serif}
.pw{font-size:13px;font-weight:700;color:#FFD98A}
.ds{font-size:12px;line-height:1.3;color:#CFC8E8}
.sacer-hud{font:700 10px system-ui,sans-serif;fill:#355D48}
.custom-powers{display:grid;grid-template-columns:repeat(4,150px);gap:7px;max-width:650px}
.custom-powers label{display:flex;align-items:center;gap:6px;padding:7px 8px;border:1px solid #6B5FB5;border-radius:8px;background:#2E2760;font-size:11px;text-align:left}
.custom-powers input{accent-color:#E8C46A;flex:none}
#custom button:disabled{opacity:.4;cursor:not-allowed}
@media(max-width:700px){.custom-powers{grid-template-columns:repeat(3,1fr);max-width:95%}}
#tarotInterpretation{width:min(92%,620px);margin:auto;background:#211C45;border:1px solid #6B5FB5;border-radius:16px;padding:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;text-align:center}#tarotInterpretation h2{font:600 25px Georgia,serif;color:#F5EFE0;margin:0}#tarotInterpretation .tarot-result-dots{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:8px}#tarotInterpretation .tarot-card-pill{display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:14px;background:rgba(255,255,255,.65);color:#3E3552;font:12px/1.2 system-ui,sans-serif;white-space:nowrap}#tarotInterpretation .tarot-card-pill .dot{width:10px;height:10px}#tarotInterpretation p{font:15px/1.65 Georgia,serif;color:#E9E1F4;max-width:520px}#tarotInterpretation button{min-width:150px}#end{padding:12px 18px;align-items:stretch;justify-content:stretch;text-align:left;overflow:auto}
#end .end-layout{width:100%;max-width:800px;min-height:100%;margin:auto;display:grid;grid-template-columns:1fr 1fr;gap:12px;text-align:left}
#end .end-panel{min-width:0;background:#211C45;border:1px solid #6B5FB5;border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:9px}
#end .end-panel h2{text-align:left}
#end .stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#end .stat b{font-size:20px}
#end .pu{font-size:12px;gap:7px;padding:4px 0}
#end .pu small{display:block}
#end .ranking{display:flex;flex-direction:column;gap:6px;overflow-y:scroll;overflow-x:hidden;min-height:0;max-height:350px;scrollbar-width:thin;scrollbar-color:#8B80C8 #211C45;padding:2px 5px 2px 0;overscroll-behavior:contain}#end .ranking::-webkit-scrollbar{width:7px}#end .ranking::-webkit-scrollbar-track{background:#211C45;border-radius:8px}#end .ranking::-webkit-scrollbar-thumb{background:#8B80C8;border-radius:8px}#end .rank-row{min-height:44px;flex:none;grid-template-columns:24px minmax(0,1fr) auto auto}#end .rank-row.current{grid-template-columns:24px minmax(0,1fr) auto auto;gap:8px}#end .rank-meta{display:flex;align-items:center;gap:5px;color:#CFC8E8;font-size:10px;white-space:nowrap;min-width:0}#end .rank-current-share{flex:0 0 auto;padding:2px 5px!important;font-size:9px!important;line-height:1.1!important;font-weight:700!important;white-space:nowrap;background:#F3C74F!important;color:#34264F!important;border:1px solid #FFE08A!important;box-shadow:0 1px 5px rgba(243,199,79,.28)}#end .rank-current-share:active{background:#FFD96A!important;transform:translateY(1px)}#end .ranking-tabs{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-bottom:2px}#end .ranking-tab{border:1px solid #7569B8;border-radius:9px;background:#2E2760;color:#D8D1EC;font-weight:600;padding:9px 6px}#end .ranking-tab.active{background:#6B5FB5;border-color:#B9AFE9;color:#FFFFFF}#end .ranking-tab:disabled{background:#777783;border-color:#777783;color:#D0D0D5;opacity:.55;cursor:not-allowed}#end .ranking-view.off{display:none}#end .ranking-heading{display:flex;align-items:center;justify-content:center;min-height:30px}#end .ranking-heading h2{margin:0}#end #shareStatus{display:block;min-height:12px;text-align:center;color:#CFC8E8;font-size:10px}#end .rank-current-dots{display:flex;flex-wrap:nowrap;white-space:nowrap;gap:3px;justify-content:flex-end;align-items:center;min-width:max-content}#end .rank-current-dots .dot{width:9px;height:9px}
#end .rank-row{display:grid;grid-template-columns:24px minmax(0,1fr) auto auto;align-items:center;gap:7px;padding:7px 8px;border-radius:8px;background:#2E2760;font-size:12px}
#end .rank-row{border:1.5px solid transparent}#end .rank-row.current{outline:none;background:#40366F;border-left:3px solid #55C98A;border-right:3px solid #55C98A;border-bottom:3px solid #55C98A}#end .rank-row.podium-gold{border-top:3px solid #E8C46A}#end .rank-row.podium-silver{border-top:3px solid #BFC7D5}#end .rank-row.podium-bronze{border-top:3px solid #B8794B}#end .end-panel .end-actions{position:sticky;bottom:0;justify-content:center;background:#211C45;padding:10px 0 2px;z-index:2}
#end .rank-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#end .rank-meta{color:#CFC8E8;font-size:10px}
#end .rank-dots{display:flex;gap:3px;justify-content:flex-end}
#end .rank-dots-group{display:inline-flex;align-items:center;gap:3px;flex:none}#end .rank-dots .dot{display:block;width:9px;height:9px;border-radius:50%;flex:none}
#end .rank-dots-trigger{display:flex;align-items:center;justify-content:flex-end;gap:3px;background:transparent;border:0;padding:5px;min-width:36px;cursor:pointer}#end .rank-dots-trigger:focus-visible{outline:2px solid #E8C46A;outline-offset:2px;border-radius:8px}#end .rank-dots-hint{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;flex:none;border:1px solid #9B8FD1;border-radius:8px;color:#E8C46A;font-size:16px;font-weight:800;line-height:1;margin:0}
#end .rank-cards-modal{position:absolute;inset:0;z-index:30;display:grid;place-items:center;padding:12px;background:rgba(13,11,31,.72);cursor:pointer}#end .rank-cards-modal-panel{width:min(92%,700px);max-height:94%;overflow:auto;padding:12px;border:1px solid #8B80C8;border-radius:14px;background:#211C45;box-shadow:0 12px 35px rgba(0,0,0,.35);text-align:center;cursor:default}#end .rank-cards-modal-panel h3{margin:0 0 8px;font:600 16px Georgia,serif;color:#F5EFE0}#end .rank-cards-modal-image{display:block;width:100%;height:auto;max-height:68vh;object-fit:contain;border-radius:8px}#end .rank-cards-modal-actions{display:flex;flex-direction:column;align-items:center;gap:6px;padding-top:10px}#end .rank-cards-modal-actions button{min-width:170px;background:#F3C74F;color:#34264F;border-color:#FFE08A;font-weight:700}#end .rank-cards-modal-status{min-height:14px;color:#CFC8E8;font-size:11px}
#end .end-actions{display:flex;justify-content:space-between;gap:8px;margin-top:auto;padding-top:8px}
#end button{padding:9px 12px;font-size:12px}
#drawControls{position:absolute;inset:0;pointer-events:none;display:none;z-index:8}
#drawControls button{position:absolute;pointer-events:auto;padding:8px 12px;font-size:12px}
#musicToggle,#drawMusicToggle{right:12px;bottom:12px}#drawRedrawToggle{left:12px;top:12px;display:none;width:36px;height:36px;padding:0;border-radius:50%;font-size:23px;line-height:1}
#fullscreenToggle,#drawFullscreenToggle{right:12px;top:12px}
#homeControls{position:absolute;inset:0;pointer-events:none;display:flex;z-index:8}
#homeControls button{position:absolute;pointer-events:auto;padding:8px 12px;font-size:12px}
#homeMusicToggle{right:12px;bottom:48px}#homeVersion{position:absolute;right:12px;bottom:12px;color:#CFC8E8;font-size:10px;letter-spacing:.04em;pointer-events:none}#homeRankingToggle{left:12px;bottom:12px;display:none}
#homeFullscreenToggle{right:12px;top:12px}
@media(max-width:700px){#end{padding:8px}#end .end-layout{gap:7px}#end .end-panel{padding:9px}#end .stats{gap:5px}#end .stat{padding:6px}#end .stat b{font-size:16px}#end .pu{font-size:10px}#end button{padding:7px 8px;font-size:10px}}
.stats{display:flex;gap:10px}
.stat{flex:1;background:#2E2760;border-radius:10px;padding:8px 10px}
.stat b{display:block;font-size:22px}
.stat span{font-size:12px;color:#CFC8E8}
.pu{display:flex;align-items:center;gap:10px;font-size:13px;padding:5px 0;border-top:1px solid #3a3470}
.dot{width:14px;height:14px;border-radius:50%;flex:none}
.pu small{display:block;color:#CFC8E8;font-size:12px}
#rot{position:fixed;inset:0;display:none;align-items:center;justify-content:center;background:#14122B;color:#F5EFE0;font-size:18px;text-align:center;padding:30px;z-index:99}

@media (orientation:portrait){#rot{display:flex}#stage{display:none}}
#tarotInterpretation{width:min(92%,620px);margin:auto;background:#211C45;border:1px solid #6B5FB5;border-radius:16px;padding:24px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;text-align:center}#tarotInterpretation h2{font:600 25px Georgia,serif;color:#F5EFE0;margin:0}#tarotInterpretation .tarot-result-dots{display:flex;justify-content:center;align-items:center;flex-wrap:wrap;gap:8px}#tarotInterpretation .tarot-card-pill{display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:14px;background:rgba(255,255,255,.65);color:#3E3552;font:12px/1.2 system-ui,sans-serif;white-space:nowrap}#tarotInterpretation .tarot-card-pill .dot{width:10px;height:10px}#tarotInterpretation p{font:15px/1.65 Georgia,serif;color:#E9E1F4;max-width:520px}#tarotInterpretation button{min-width:150px}
</style>
</head>
<body>
<div id="rot">Gire o aparelho para a posição deitada</div>
<div id="stage">
<canvas id="c"></canvas>

<button id="tb" aria-label="Ativar poder da Torre" title="Ativar poder da Torre"><span>⚡</span><span id="tbCount"></span></button>
<div id="menu" class="scr"><h1>Path of Sanira</h1><img id="homeSanira" src="assets/sanira/sanira-frente-modular.svg" alt="Sanira flutuando" draggable="false"><p id="loginStatus">Entre com sua conta Google autorizada para jogar e participar do ranking.</p><div id="googleLogin"></div><button id="randomMode" class="off">Tirar a sorte através das cartas</button></div>

<div id="draw" class="scr off"><div id="drawTitleSlot"><h2>Sua tiragem</h2><button id="go" class="off">Começar a meditar</button></div><div id="cards"></div><div id="drawControls"><button id="drawRedrawToggle" class="alt" aria-label="Sortear cartas novamente" title="Sortear cartas novamente">⟳</button><button id="drawFullscreenToggle" class="alt">Tela cheia</button><button id="drawMusicToggle" class="alt">Música: ligada</button></div></div>
<div id="end" class="scr off"></div>
<div id="homeControls"><button id="homeFullscreenToggle" class="alt">Tela cheia</button><button id="homeMusicToggle" class="alt">Música: ligada</button><button id="homeRankingToggle" class="alt">Ranking geral</button><span id="homeVersion">v1.70</span></div>



<button id="powerBtn" style="position:absolute;left:50%;bottom:14px;transform:translateX(-50%);display:none;border-radius:50%;width:66px;height:66px;padding:6px;font-size:11px">PODER</button>

</div>
<script src="https://accounts.google.com/gsi/client" async defer></script>
<script>
let GOOGLE_CLIENT_ID='',googleCredential=null,authorizedPlayer=null,hasPlayedSession=false;
const W=844,H=390,S0=0.55,SLOPE=0.15;
let PX=190,groundSlope=0;
const SVG_HEAD='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 240" width="240" height="240">';
const SVG_AURA={forca:`<g id="aura-forca">
<ellipse cx="120" cy="116" rx="94" ry="100" fill="#F9C784" opacity="0.35"/>
<ellipse cx="120" cy="116" rx="80" ry="86" fill="#F4A259" opacity="0.45"/>
<ellipse cx="120" cy="116" rx="80" ry="86" fill="none" stroke="#F28C28" stroke-width="3" opacity="0.85"/>
</g>`,normal:`<g id="aura-normal">
<ellipse cx="120" cy="116" rx="86" ry="92" fill="#EEF0F4" opacity="0.45"/>
<ellipse cx="120" cy="116" rx="86" ry="92" fill="none" stroke="#D5DAE3" stroke-width="2"/>
</g>`};
const SVG_FACE={feliz:`<g id="rosto-feliz">
<path d="M104 50q5-3 11-1M125 49q6-2 11 1" stroke="#4A2C20" stroke-width="1.8" stroke-linecap="round" fill="none"/>
<path d="M105 56q5 4 10 0M125 56q5 4 10 0" stroke="#3A241B" stroke-width="1.9" stroke-linecap="round" fill="none"/>
<path d="M119 60q-2 4 1 5" stroke="#9A6240" stroke-width="1.5" stroke-linecap="round" fill="none"/>
<path d="M112 69q8 5 16 0" stroke="#7A3B2E" stroke-width="1.9" stroke-linecap="round" fill="none"/>
<circle cx="104" cy="64" r="3.5" fill="#E58E7A" opacity="0.4"/><circle cx="136" cy="64" r="3.5" fill="#E58E7A" opacity="0.4"/>
</g>`,triste:`<g id="rosto-triste">
<path d="M104 52L115 48M125 48L136 52" stroke="#4A2C20" stroke-width="1.8" stroke-linecap="round" fill="none"/>
<path d="M105 58q5-3 10 0M125 58q5-3 10 0" stroke="#3A241B" stroke-width="1.9" stroke-linecap="round" fill="none"/>
<path d="M119 60q-2 4 1 5" stroke="#9A6240" stroke-width="1.5" stroke-linecap="round" fill="none"/>
<path d="M112 72q8-5 16 0" stroke="#7A3B2E" stroke-width="1.9" stroke-linecap="round" fill="none"/>
<path d="M137 61q3 4 0 7q-3-3 0-7z" fill="#8FC1E8"/>
</g>`};
const SVG_BODY=`<g id="personagem">
<ellipse cx="120" cy="162" rx="44" ry="15" fill="#26262E"/>
<ellipse cx="62" cy="178" rx="32" ry="18" fill="#26262E"/>
<ellipse cx="178" cy="178" rx="32" ry="18" fill="#26262E"/>
<ellipse cx="100" cy="190" rx="40" ry="11" transform="rotate(-8 100 190)" fill="#1E1E25" stroke="#3B3B47" stroke-width="1.5"/>
<ellipse cx="140" cy="190" rx="40" ry="11" transform="rotate(8 140 190)" fill="#1E1E25" stroke="#3B3B47" stroke-width="1.5"/>
<ellipse cx="96" cy="187" rx="13" ry="6" fill="#B87A52"/>
<ellipse cx="144" cy="187" rx="13" ry="6" fill="#B87A52"/>
<circle cx="86" cy="184" r="2" fill="#B87A52"/><circle cx="90" cy="182" r="2" fill="#B87A52"/><circle cx="154" cy="184" r="2" fill="#B87A52"/><circle cx="150" cy="182" r="2" fill="#B87A52"/>
<path d="M84 98Q84 88 98 86L142 86Q156 88 156 98L150 156L90 156Z" fill="#26262E"/>
<polyline points="100,110 120,126 140,110" fill="none" stroke-width="7" stroke-linejoin="miter" style="stroke:__V__"/>
<path d="M88 100Q62 128 52 168" stroke="#26262E" stroke-width="16" stroke-linecap="round" fill="none"/>
<path d="M152 100Q178 128 188 168" stroke="#26262E" stroke-width="16" stroke-linecap="round" fill="none"/>
<path d="M64.2 134.4L60 143.6" stroke-width="16" fill="none" style="stroke:__E__"/>
<path d="M175.8 134.4L180 143.6" stroke-width="16" fill="none" style="stroke:__D__"/>
<circle cx="51" cy="172" r="7.5" fill="#B87A52"/><circle cx="189" cy="172" r="7.5" fill="#B87A52"/>
<circle cx="47" cy="168" r="3" fill="none" stroke="#9A6240" stroke-width="1.4"/><circle cx="193" cy="168" r="3" fill="none" stroke="#9A6240" stroke-width="1.4"/>
<rect x="112" y="68" width="16" height="16" fill="#9A6240"/>
<path d="M102 82h36v9q-18 7-36 0z" fill="#1E1E25"/>
<g fill="#4A2C20"><circle cx="98" cy="46" r="12"/><circle cx="142" cy="46" r="12"/><circle cx="104" cy="32" r="12"/><circle cx="120" cy="26" r="13"/><circle cx="136" cy="32" r="12"/><circle cx="96" cy="60" r="9"/><circle cx="144" cy="60" r="9"/></g>
<ellipse cx="120" cy="52" rx="22" ry="25" fill="#B87A52"/>
<ellipse cx="97.5" cy="57" rx="3.5" ry="5" fill="#B87A52"/><ellipse cx="142.5" cy="57" rx="3.5" ry="5" fill="#B87A52"/>
<circle cx="97.5" cy="63" r="1.7" fill="#E8C46A"/><circle cx="142.5" cy="63" r="1.7" fill="#E8C46A"/>
<g fill="#4A2C20"><circle cx="108" cy="40" r="8"/><circle cx="120" cy="37" r="8"/><circle cx="132" cy="40" r="8"/><circle cx="100" cy="48" r="6"/><circle cx="140" cy="48" r="6"/></g>
<g fill="#6B4330"><circle cx="104" cy="35" r="2.4"/><circle cx="124" cy="31" r="2.4"/><circle cx="138" cy="38" r="2.2"/><circle cx="100" cy="44" r="2"/></g>
FACE
</g>`;
const TAROT_ART={"louco":"<svg class=\"tarot-art\" viewBox=\"0 0 100 120\" aria-hidden=\"true\"><circle class=\"c\" cx=\"80\" cy=\"20\" r=\"10\"/><path class=\"s sb\" d=\"M94.0 20.0L99.0 20.0M89.9 29.9L92.0 32.0M80.0 34.0L80.0 39.0M70.1 29.9L68.0 32.0M66.0 20.0L61.0 20.0M70.1 10.1L68.0 8.0M80.0 6.0L80.0 1.0M89.9 10.1L92.0 8.0\"/><path class=\"c\" d=\"M56 120L78 86L100 120Z\"/><path class=\"b\" d=\"M0 120V80H54L60 120Z\"/><circle class=\"a\" cx=\"44\" cy=\"44\" r=\"6\"/><path class=\"s\" d=\"M44 38q4-8 10-8\"/><path class=\"a\" d=\"M44 51L35 80H53Z\"/><path class=\"s\" d=\"M48 54L66 38\"/><circle class=\"b\" cx=\"68\" cy=\"36\" r=\"5\"/><path class=\"s\" d=\"M48 78L55 85\"/><ellipse class=\"b\" cx=\"20\" cy=\"73\" rx=\"8\" ry=\"5\"/><circle class=\"b\" cx=\"30\" cy=\"68\" r=\"4\"/><path class=\"s sb\" d=\"M12 70L8 63\"/></svg>","mago":"<svg class=\"tarot-art\" viewBox=\"0 0 100 120\" aria-hidden=\"true\"><circle class=\"a\" cx=\"50\" cy=\"38\" r=\"6\"/><path class=\"a\" d=\"M50 45L36 90H64Z\"/><path class=\"s\" d=\"M55 54L68 30\"/><circle class=\"b\" cx=\"70\" cy=\"27\" r=\"3.5\"/><path class=\"s\" d=\"M45 56L32 84\"/><rect class=\"b\" x=\"14\" y=\"96\" width=\"72\" height=\"6\"/><rect class=\"c\" x=\"20\" y=\"102\" width=\"4\" height=\"14\"/><rect class=\"c\" x=\"76\" y=\"102\" width=\"4\" height=\"14\"/><circle class=\"a\" cx=\"30\" cy=\"91\" r=\"3.5\"/><rect class=\"a\" x=\"40\" y=\"88\" width=\"7\" height=\"7\"/><path class=\"a\" d=\"M58 95l4-8 4 8z\"/><rect class=\"a\" x=\"72\" y=\"92\" width=\"10\" height=\"3\"/></svg>","sacer":"<svg class=\"tarot-art\" viewBox=\"0 0 100 120\" aria-hidden=\"true\"><rect class=\"b\" x=\"10\" y=\"8\" width=\"14\" height=\"104\"/><rect class=\"c\" x=\"76\" y=\"8\" width=\"14\" height=\"104\"/><rect class=\"b\" x=\"7\" y=\"8\" width=\"20\" height=\"5\"/><rect class=\"c\" x=\"73\" y=\"8\" width=\"20\" height=\"5\"/><circle class=\"b\" cx=\"50\" cy=\"20\" r=\"4\"/><path class=\"s sb\" d=\"M42 24q-5-6 0-12M58 24q5-6 0-12\"/><circle class=\"a\" cx=\"50\" cy=\"34\" r=\"7\"/><path class=\"a\" d=\"M50 41L34 98H66Z\"/><rect class=\"k\" x=\"44\" y=\"68\" width=\"12\" height=\"9\"/><path class=\"s sb\" d=\"M44 68H56\"/><path class=\"b\" transform=\"rotate(-90 50 106)\" d=\"M55.3 97.5A10 10 0 1 0 55.3 114.5A8.5 8.5 0 1 1 55.3 97.5Z\"/></svg>","imper":"<svg class=\"tarot-art\" viewBox=\"0 0 100 120\" aria-hidden=\"true\"><path class=\"c\" d=\"M18 112V32Q18 14 50 14Q82 14 82 32V112Z\"/><path class=\"b\" d=\"M42 31L44 22L47 28L50 20L53 28L56 22L58 31Z\"/><circle class=\"a\" cx=\"50\" cy=\"38\" r=\"7\"/><path class=\"a\" d=\"M50 46L32 108H68Z\"/><path class=\"s\" d=\"M70 58V104\"/><circle class=\"b\" cx=\"70\" cy=\"53\" r=\"4\"/><path class=\"b\" d=\"M38 100C30 94 30 86 35 86C37 86 38 88 38 89C38 88 39 86 41 86C46 86 46 94 38 100Z\"/><path class=\"s sb\" d=\"M14 116V98M20 116V94M26 116V98\"/></svg>","carro":"<svg class=\"tarot-art\" viewBox=\"0 0 100 120\" aria-hidden=\"true\"><rect class=\"b\" x=\"26\" y=\"12\" width=\"48\" height=\"8\"/><circle class=\"a\" cx=\"34\" cy=\"16\" r=\"1.6\"/><circle class=\"a\" cx=\"44\" cy=\"16\" r=\"1.6\"/><circle class=\"a\" cx=\"56\" cy=\"16\" r=\"1.6\"/><circle class=\"a\" cx=\"66\" cy=\"16\" r=\"1.6\"/><rect class=\"c\" x=\"26\" y=\"20\" width=\"3\" height=\"50\"/><rect class=\"c\" x=\"71\" y=\"20\" width=\"3\" height=\"50\"/><rect class=\"b\" x=\"24\" y=\"72\" width=\"52\" height=\"22\" rx=\"2\"/><circle class=\"k\" cx=\"50\" cy=\"83\" r=\"4\"/><circle class=\"s\" cx=\"30\" cy=\"100\" r=\"9\"/><circle class=\"s\" cx=\"70\" cy=\"100\" r=\"9\"/><circle class=\"a\" cx=\"30\" cy=\"100\" r=\"2\"/><circle class=\"a\" cx=\"70\" cy=\"100\" r=\"2\"/><ellipse class=\"c\" cx=\"40\" cy=\"116\" rx=\"12\" ry=\"3.5\"/><ellipse class=\"c\" cx=\"62\" cy=\"116\" rx=\"12\" ry=\"3.5\"/></svg>","forca":"<svg class=\"tarot-art\" viewBox=\"0 0 100 120\" aria-hidden=\"true\"><circle class=\"c\" cx=\"50\" cy=\"60\" r=\"45\"/><circle class=\"b\" cx=\"50\" cy=\"60\" r=\"29\"/><circle class=\"k\" cx=\"40\" cy=\"54\" r=\"3.4\"/><circle class=\"k\" cx=\"60\" cy=\"54\" r=\"3.4\"/><path class=\"k\" d=\"M43 67h14l-7 9z\"/><path class=\"s\" style=\"stroke:#1B1740; stroke-width: 2.8\" d=\"M50 76v4M50 80q-6 6-12 1M50 80q6 6 12 1\"/></svg>","eremita":"<svg class=\"tarot-art\" viewBox=\"0 0 100 120\" aria-hidden=\"true\"><path class=\"c\" d=\"M0 116L50 44L100 116Z\"/><rect class=\"c\" x=\"0\" y=\"108\" width=\"100\" height=\"12\"/><circle class=\"c\" cx=\"22\" cy=\"62\" r=\"15\"/><circle class=\"a\" cx=\"42\" cy=\"38\" r=\"7\"/><path class=\"a\" d=\"M42 44L28 106H56Z\"/><rect class=\"b\" x=\"66\" y=\"24\" width=\"3\" height=\"84\"/><path class=\"s\" d=\"M50 58L66 62\"/><path class=\"s\" d=\"M36 58L24 60\"/><rect class=\"b\" x=\"16\" y=\"58\" width=\"11\" height=\"14\" rx=\"2\"/><path class=\"k\" d=\"M21.5 61l1 3h3l-2.4 2 1 3-2.6-2-2.6 2 1-3-2.4-2h3z\"/></svg>","roda":"<svg class=\"tarot-art\" viewBox=\"0 0 100 120\" aria-hidden=\"true\"><circle class=\"s\" cx=\"50\" cy=\"58\" r=\"34\"/><circle class=\"s sb\" cx=\"50\" cy=\"58\" r=\"22\"/><path class=\"s sb\" d=\"M50 58L84.0 58.0M50 58L74.0 82.0M50 58L50.0 92.0M50 58L26.0 82.0M50 58L16.0 58.0M50 58L26.0 34.0M50 58L50.0 24.0M50 58L74.0 34.0\"/><circle class=\"a\" cx=\"50\" cy=\"58\" r=\"5\"/><circle class=\"c\" cx=\"12\" cy=\"12\" r=\"7\"/><circle class=\"c\" cx=\"88\" cy=\"12\" r=\"7\"/><circle class=\"c\" cx=\"12\" cy=\"108\" r=\"7\"/><circle class=\"c\" cx=\"88\" cy=\"108\" r=\"7\"/><circle class=\"a\" cx=\"50\" cy=\"24\" r=\"2.5\"/><circle class=\"a\" cx=\"84\" cy=\"58\" r=\"2.5\"/><circle class=\"a\" cx=\"50\" cy=\"92\" r=\"2.5\"/><circle class=\"a\" cx=\"16\" cy=\"58\" r=\"2.5\"/></svg>","morte":"<svg class=\"tarot-art\" viewBox=\"0 0 100 120\" aria-hidden=\"true\"><path class=\"c\" d=\"M16 104a34 34 0 0 1 68 0Z\"/><path class=\"s sb\" d=\"M88.0 104.0L96.0 104.0M79.1 128.4L82.2 131.0M56.6 141.4L58.0 149.3M31.0 136.9L29.0 140.4M14.3 117.0L6.8 119.7M14.3 91.0L10.5 89.6M31.0 71.1L27.0 64.2M56.6 66.6L57.3 62.6M79.1 79.6L85.2 74.4\"/><rect class=\"c\" x=\"4\" y=\"56\" width=\"14\" height=\"60\"/><rect class=\"c\" x=\"82\" y=\"56\" width=\"14\" height=\"60\"/><path class=\"a\" d=\"M50 54L36 108H64Z\"/><circle class=\"a\" cx=\"50\" cy=\"38\" r=\"11\"/><rect class=\"a\" x=\"44\" y=\"46\" width=\"12\" height=\"7\"/><circle class=\"k\" cx=\"45\" cy=\"36\" r=\"2.6\"/><circle class=\"k\" cx=\"55\" cy=\"36\" r=\"2.6\"/><path class=\"k\" d=\"M49 41h2l-1 3z\"/><path class=\"s\" d=\"M72 26L62 108\"/><path class=\"s\" d=\"M72 26q-14-6-28 4\"/></svg>","torre":"<svg class=\"tarot-art\" viewBox=\"0 0 100 120\" aria-hidden=\"true\"><path class=\"c\" d=\"M0 120V102L30 98L100 106V120Z\"/><rect class=\"a\" x=\"38\" y=\"48\" width=\"24\" height=\"52\"/><path class=\"b\" d=\"M33 48l5-14 6 8 6-12 6 12 6-8 5 14z\"/><rect class=\"k\" x=\"44\" y=\"60\" width=\"5\" height=\"8\"/><rect class=\"k\" x=\"52\" y=\"76\" width=\"5\" height=\"8\"/><path class=\"a\" d=\"M24 4L40 4L32 26L46 26L22 62L28 36L18 36Z\"/><circle class=\"b\" cx=\"78\" cy=\"30\" r=\"3\"/><path class=\"s sb\" d=\"M78 33l-4 12\"/><circle class=\"b\" cx=\"86\" cy=\"56\" r=\"3\"/><path class=\"s sb\" d=\"M86 59l-5 10\"/><path class=\"b\" d=\"M70 66l4 8-4 4-4-4zM30 84l4 8-4 4-4-4z\"/></svg>","lua":"<svg class=\"tarot-art\" viewBox=\"0 0 100 120\" aria-hidden=\"true\"><path class=\"a\" d=\"M60.5 17.0A20 20 0 1 0 60.5 51.0A17 17 0 1 1 60.5 17.0Z\"/><circle class=\"s sb\" cx=\"50\" cy=\"34\" r=\"27\" stroke-dasharray=\"1 5\"/><rect class=\"c\" x=\"6\" y=\"64\" width=\"14\" height=\"44\"/><path class=\"c\" d=\"M6 64l7-9 7 9z\"/><rect class=\"c\" x=\"80\" y=\"64\" width=\"14\" height=\"44\"/><path class=\"c\" d=\"M80 64l7-9 7 9z\"/><path class=\"b\" d=\"M28 120L46 70H54L72 120Z\"/><path class=\"a\" d=\"M24 106l3-9 4 9z\"/><path class=\"a\" d=\"M70 106l3-9 4 9z\"/><ellipse class=\"a\" cx=\"50\" cy=\"112\" rx=\"6\" ry=\"3\"/><circle class=\"b\" cx=\"30\" cy=\"58\" r=\"1.8\"/><circle class=\"b\" cx=\"70\" cy=\"56\" r=\"1.8\"/><circle class=\"b\" cx=\"38\" cy=\"66\" r=\"1.8\"/><circle class=\"b\" cx=\"62\" cy=\"64\" r=\"1.8\"/></svg>","sol":"<svg class=\"tarot-art\" viewBox=\"0 0 100 120\" aria-hidden=\"true\"><path class=\"s sb\" d=\"M71.0 40.0L81.0 40.0M68.2 50.5L73.4 53.5M60.5 58.2L65.5 66.8M50.0 61.0L50.0 67.0M39.5 58.2L34.5 66.8M31.8 50.5L26.6 53.5M29.0 40.0L19.0 40.0M31.8 29.5L26.6 26.5M39.5 21.8L34.5 13.2M50.0 19.0L50.0 13.0M60.5 21.8L65.5 13.2M68.2 29.5L73.4 26.5\"/><circle class=\"a\" cx=\"50\" cy=\"40\" r=\"16\"/><rect class=\"c\" x=\"0\" y=\"82\" width=\"100\" height=\"38\"/><circle class=\"b\" cx=\"14\" cy=\"76\" r=\"6\"/><circle class=\"b\" cx=\"86\" cy=\"76\" r=\"6\"/><path class=\"s sb\" d=\"M14 82V76M86 82V76\"/><circle class=\"a\" cx=\"50\" cy=\"94\" r=\"5\"/><path class=\"a\" d=\"M50 99L44 118H56Z\"/><path class=\"s\" d=\"M46 103L38 93M54 103L62 93\"/><path class=\"s sb\" d=\"M70 118V98\"/><path class=\"b\" d=\"M70 98l12 4-12 4z\"/></svg>"};
const CARDS=[
{id:'louco',num:'0',nome:'O Louco',poder:'Pulo duplo',desc:'No segundo pulo, Sanira gira 360° rapidamente.',cor:'#5FCFE0'},
{id:'mago',num:'I',nome:'O Mago',poder:'Ímã',desc:'Atrai Sonhos próximos.',cor:'#A78BDB'},
{id:'sacer',num:'II',nome:'A Sacerdotisa',poder:'Intuição',desc:'Protege automaticamente contra uma colisão com obstáculo ou inimigo. Após ativar, recarrega em 10 segundos; durante a recarga, não é possível coletar Sonhos.',cor:'#6CC38A'},
{id:'imper',num:'III',nome:'A Imperatriz',poder:'Vida extra',desc:'Acrescenta um nível de vida.',cor:'#F28FB1'},
{id:'carro',num:'VII',nome:'O Carro',poder:'Arrancada',desc:'Velocidade +40%.',cor:'#3FBFA8'},
{id:'forca',num:'VIII',nome:'A Força',poder:'Sua habilidade principal',desc:'Começa a sessão com 3 níveis de vida.',cor:'#F28C28'},
{id:'eremita',num:'IX',nome:'O Eremita',poder:'Flutuação',desc:'Segure no ar para planar.',cor:'#5B8DEF'},
{id:'roda',num:'X',nome:'A Roda da Fortuna',poder:'Sorte',desc:'Cada Sonho coletado vale 1,5.',cor:'#B5D96B'},
{id:'morte',num:'XIII',nome:'A Morte',poder:'Renascimento',desc:'Ao perder todas as vidas, ganha uma vida extra, fica totalmente cinza e perde os outros poderes.',cor:'#D95FD0'},
{id:'torre',num:'XVI',nome:'A Torre',poder:'Relâmpago',desc:'Libera 1 raio por nível. Os raios não utilizados se acumulam nos níveis seguintes.',cor:'#E8604C'},
{id:'lua',num:'XVIII',nome:'A Lua',poder:'Noite eterna',desc:'Menos visão, pontos x1,5.',cor:'#E6E9F0'},
{id:'sol',num:'XIX',nome:'O Sol',poder:'Proteção solar',desc:'Reduz em 0,5 o dano recebido em colisões com inimigos.',cor:'#F3C74F'}];

const $=id=>document.getElementById(id);
const stage=$('stage'),cv=$('c'),ctx=cv.getContext('2d');
const testLevel=Number(new URLSearchParams(location.search).get('testLevel'));const testMode=Number.isInteger(testLevel)&&testLevel>=1&&testLevel<=5;
let state='menu',cards=[],P={},S={},U={},items=[],imgs={},pointers=new Set(),last=0,scale=1,currentRankId=null;

function fit(){
  scale=Math.min(innerWidth/W,innerHeight/H);const dpr=Math.min(devicePixelRatio||1,2);
  stage.style.transform='scale('+scale+')';stage.style.left=(innerWidth-W*scale)/2+'px';stage.style.top=(innerHeight-H*scale)/2+'px';
  cv.width=Math.round(W*scale*dpr);cv.height=Math.round(H*scale*dpr);ctx.setTransform(scale*dpr,0,0,scale*dpr,0,0);
}
addEventListener('resize',fit);fit();

function drawCards(){
  const hour=new Date().getHours(),night=hour>=21||hour<6;
  const deck=CARDS.slice(),first=Math.random()<.9?CARDS.find(c=>c.id==='forca'):deck.filter(c=>c.id!=='forca')[Math.floor(Math.random()*11)];
  const picked=[first];
  while(picked.length<3){const pool=deck.filter(c=>!picked.includes(c)&&(first.id==='forca'||c.id!=='forca'));const w=pool.map(c=>c.id==='lua'&&night?1.4:1);let n=Math.random()*w.reduce((a,b)=>a+b,0),choice=pool[0];for(let i=0;i<pool.length;i++){n-=w[i];if(n<=0){choice=pool[i];break;}}picked.push(choice);}
  return picked;
}
function svgFor(aura,face,v,e,d){
  const body=SVG_BODY.replace('FACE',SVG_FACE[face]).replace(/__V__/g,v).replace(/__E__/g,e).replace(/__D__/g,d);
  return SVG_HEAD+SVG_AURA[aura]+body+'</svg>';
}
function loadImgs(){
  const aura=cards.some(c=>c.id==='forca')?'forca':'normal';
  const [a,b,c]=cards.map(x=>x.cor);const out={};
  const jobs=['feliz','triste'].map(face=>new Promise(res=>{const im=new Image();im.onload=()=>res();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svgFor(aura,face,a,b,c));out[face]=im;}));
  imgs=out;return Promise.all(jobs);
}
function showDraw(mode='random'){
  if(mode==='random')cards=drawCards();
  else cards=[...document.querySelectorAll('.custom-power:checked')].map(input=>CARDS.find(c=>c.id===input.value));
  state='draw';
  $('menu').classList.add('off');$('end').classList.add('off');$('draw').classList.remove('off');$('go').classList.add('off');$('tb').style.display='none';$('homeControls').style.display='none';$('drawControls').style.display='block';$('drawRedrawToggle').style.display=hasPlayedSession?'flex':'none';
  const box=$('cards');box.innerHTML='';
  cards.forEach((c,i)=>{
    const el=document.createElement('div');el.className='card';
    el.innerHTML='<div class="inner"><div class="face back">✦</div><div class="face front'+(c.id==='forca'?' hit':'')+'" style="border-color:'+c.cor+'88"><div class="tarot-top" style="color:'+c.cor+'">'+c.num+'</div><div class="tarot-frame" style="color:'+c.cor+';border-color:'+c.cor+'88">'+TAROT_ART[c.id]+'</div><div class="tarot-name" style="color:'+c.cor+'">'+c.nome+'</div><div class="tarot-pw" style="color:'+c.cor+'">'+c.poder+'</div></div></div>';
    box.appendChild(el);setTimeout(()=>el.classList.add('flip'),900+i*1100);
  });
  $('draw').querySelector('h2').classList.remove('off');
  loadImgs().then(()=>setTimeout(()=>{
    $('draw').querySelector('h2').classList.add('off');
    $('go').classList.remove('off');
  },900+2*1100+600+1000));
}
const OBSTACLE_TYPES=[{k:'r',w:40,h:46,weight:20},{k:'l',w:70,h:44,weight:15},{k:'alligator',w:76,h:38,weight:15},{k:'cattle',w:62,h:68,weight:15},{k:'toucan',w:52,h:42,weight:15},{k:'e',w:44,h:50,weight:8}];
function makeDream(wx){return{wx,k:'s',coin:true,star:true,gold:false,air:Math.random()<.65,ox:0,oy:0,att:false,mag:false,taken:false,gone:false,bob:Math.random()*6};}
function makeObstacle(wx){const pool=OBSTACLE_TYPES.filter(o=>o.k!==S.previousObstacle&&!(o.k==='toucan'&&wx-(S.lastObstacleWx||0)<520));let n=Math.random()*pool.reduce((a,o)=>a+o.weight,0),o=pool[0];for(const q of pool){n-=q.weight;if(n<=0){o=q;break;}}S.previousObstacle=o.k;const key=o.k==='alligator'?'alligator':o.k==='cattle'?'cattle':o.k==='toucan'?'toucan':'enemy';const it={wx,k:o.k,w:o.w,h:o.h,theme:THEMES[key][S.level-1],ox:0,oy:0,att:false,mag:false,taken:false,gone:false,bob:Math.random()*6};if(o.k==='alligator'||o.k==='toucan')it.baseWx=wx;S.lastObstacleWx=wx;return it;}
function spawnAhead(){if(S.transitionPhase||S.dead)return;const end=S.dist+W+760;while(S.nextObstacleWx<end){const previousWasToucan=S.previousObstacle==='toucan';const obstacle=makeObstacle(S.nextObstacleWx);items.push(obstacle);const f=(S.level===4?1.1:S.level===5?1.2:1)*(S.level===5&&S.level5Boost?1.1:1);const regularGap=(270+Math.random()*150)/f;const toucanSafetyGap=(obstacle.k==='toucan'||previousWasToucan)?520/f:0;S.nextObstacleWx+=Math.max(regularGap,toucanSafetyGap);}while(S.nextDreamWx<end){items.push(makeDream(S.nextDreamWx));S.nextDreamWx+=((930+Math.random()*240)/((P.roda?1.35:1)*(S.level===5&&S.level5Boost?1.2:1)));}}
function applyLevelSpeed(){S.speed=300*(1+(S.level===4?.15:S.level===5?.30:0)+(P.carro?.40:0))*(S.level5Boost?1.1:1);}
function beginLevelTransition(){if(S.transitionPhase||S.level>=5)return;S.transitionPhase='pre';S.transitionTimer=3;S.worldFrom=S.level;S.transitionProgress=0;selectNextMusicTrack();items.length=0;groundSlope=0;S.nextObstacleWx=Infinity;S.nextDreamWx=Infinity;}
function advanceTransition(dt){if(!S.transitionPhase)return;S.transitionTimer-=dt;if(S.transitionPhase==='dissolve')S.transitionProgress=Math.min(1,1-S.transitionTimer/2);if(S.transitionTimer>0)return;if(S.transitionPhase==='pre'){S.level=Math.min(5,S.level+1);if(S.level===4&&!P.morte&&!S.morteGray){S.lives=(P.forca?3:1)+(P.imper?1:0);}if(P.torre){S.torreCharges=(S.torreCharges||0)+1;S.torreUsed=false;}applyLevelSpeed();S.transitionPhase='dissolve';S.transitionTimer=2;S.transitionProgress=0;}else if(S.transitionPhase==='dissolve'){S.transitionPhase='post';S.transitionTimer=4;S.transitionProgress=1;}else{S.transitionPhase=null;S.transitionTimer=0;S.levelElapsed=0;groundSlope=SLOPE;S.nextObstacleWx=S.dist+760;S.nextDreamWx=S.dist+1050;S.previousObstacle='';S.lastObstacleWx=S.dist;}}
function startRun(){
 const has=id=>cards.some(c=>c.id===id);P={};CARDS.forEach(c=>P[c.id]=has(c.id));
 U={forca:0,louco:0,mago:0,sacer:0,imper:0,carro:0,eremita:0,roda:0,morte:0,torre:0,lua:0,sol:0};
 const peak=70,g=1800;S={dist:0,z:0,vz:0,g,v0:Math.sqrt(2*g*peak),air:0,float:0,spin:0,score:0,coins:0,stars:0,flash:0,resolved:0,hits:0,lives:(P.forca?3:1)+(P.imper?1:0),invuln:0,face:0,shield:false,shieldT:0,slowE:2,sacerFalls:2,sacerCooldown:0,sacerAura:0,morteUsed:false,morteGray:false,torreUsed:false,torreCharges:P.torre?1:0,loucoFirstJumpUsed:false,loucoAirJumpUsed:false,gold:0,bonus:0,ending:0,dead:false,t:0,hudVisible:false,speed:300*(1+(testMode&&testLevel===4?.15:testMode&&testLevel===5?.30:0)+(P.carro?.40:0)),level:testMode?testLevel:1,levelElapsed:0,transitionPhase:null,transitionTimer:0,transitionProgress:0,worldFrom:1,nextObstacleWx:760,nextDreamWx:1120,previousObstacle:'',lastObstacleWx:0,elapsed:0,level5Boost:false,musicLabelUntil:3};
 items=[];groundSlope=0;currentRankId=null;resetMusicDeck();selectNextMusicTrack();$('tb').style.display='none';$('homeControls').style.display='none';$('drawControls').style.display='none';$('menu').classList.add('off');$('draw').classList.add('off');$('end').classList.add('off');PX=W/2;$('powerBtn').style.display='none';state='intro';S.intro=3;last=performance.now();
}
function gy(x){return 190+groundSlope*x}
function jump(){
  if(state!=='play'||S.dead)return;S.hudVisible=true;tone(520,.05);vibrate(12);
  if(S.z<=0.01&&S.vz<=0){
    const firstLoucoJump=P.louco&&!S.loucoFirstJumpUsed;
    S.vz=firstLoucoJump?S.v0*1.5:S.v0;
    if(P.louco){
      S.loucoFirstJumpUsed=true;
      S.loucoAirJumpUsed=firstLoucoJump;
      if(firstLoucoJump){S.spin=0.34;U.louco++;}
    }
    S.air=0;S.float=0;
    if(P.forca)U.forca++;
  }else if(P.louco&&S.z>0.01&&!S.loucoAirJumpUsed){
    S.vz=S.v0*1.5;
    S.loucoAirJumpUsed=true;
    S.spin=0.34;
    U.louco++;
    S.air=0;S.float=0;
  }
}
stage.addEventListener('pointerdown',e=>{pointers.add(e.pointerId);if(state==='play')jump();});
['pointerup','pointercancel','pointerleave'].forEach(t=>stage.addEventListener(t,e=>pointers.delete(e.pointerId)));
addEventListener('keydown',e=>{if(e.code==='KeyT'){zap();}if(e.code==='Space'){pointers.add('k');if(state==='play')jump();e.preventDefault();}});
addEventListener('keyup',e=>{if(e.code==='Space')pointers.delete('k');});
function zap(){if((state!=='play'&&state!=='intro')||!P.torre||S.torreCharges<=0||S.dead)return;S.hudVisible=true;S.torreCharges--;S.torreUsed=S.torreCharges<=0;U.torre++;S.flash=0.35;items.forEach(it=>{if(!it.coin&&!it.gone&&PX+(it.wx-S.dist)<W+80)it.gone=true;});$('tb').style.display='none';$('powerBtn').style.display='none';}
$('tb').addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();zap();});
$('go').onclick=startRun;
function showMenu(){
  state='menu';$('menu').classList.remove('off');$('draw').classList.add('off');$('end').classList.add('off');$('homeControls').style.display='flex';$('homeRankingToggle').style.display=hasPlayedSession?'block':'none';
  $('tb').style.display='none';
  $('powerBtn').style.display='none';
}
function escapeRankingHtml(value){return String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));}
function renderRankingRows(list,currentId=null,includeShare=false,kind='general'){
 return list.map((r,i)=>{
  const isCurrent=r.id===currentId;
  const podium=i===0?' podium-gold':i===1?' podium-silver':i===2?' podium-bronze':'';
  const dots=Array.from({length:3},(_,index)=>{const color=(r.cards||[])[index]||'#8B80C8';return '<span class="dot" style="background:'+escapeRankingHtml(color)+'"></span>';}).join('');
  const action=r.isOwn
   ?'<button type="button" class="rank-dots-trigger rank-current-dots rank-dots" data-rank-index="'+i+'" data-ranking-kind="'+kind+'" aria-label="Abrir detalhes da sua partida"><span class="rank-dots-hint" aria-hidden="true">›</span><span class="rank-dots-group">'+dots+'</span></button>'
   :'<div class="rank-current-dots rank-dots" aria-label="Cartas da partida"><span class="rank-dots-group">'+dots+'</span></div>';
  return '<div class="rank-row'+podium+(isCurrent?' current':'')+'" data-rank-index="'+i+'"><b>'+(i+1)+'.</b><div class="rank-name"><b>'+escapeRankingHtml(r.name||'Jogadora')+'</b><div class="rank-meta"><span>'+formatTime(r.elapsedMs)+' · '+formatDate(r.createdAt)+' · Nível '+r.level+'</span>'+(isCurrent&&includeShare?'<button id="shareResult" class="rank-current-share">Compartilhar</button>':'')+'</div></div><div style="text-align:right"><b>'+Number(r.score||0).toLocaleString('pt-BR')+'</b></div>'+action+'</div>';
 }).join('');
}
function rankingTabsMarkup(general,secret,active,secretEnabled){
 return '<div class="ranking-tabs"><button type="button" class="ranking-tab'+(active==='general'?' active':'')+'" data-ranking-tab="general">Ranking geral</button><button type="button" class="ranking-tab'+(active==='secret'?' active':'')+'" data-ranking-tab="secret"'+(secretEnabled?'':' disabled')+'>Ranking secreto</button></div><div id="rankingGeneralView" class="ranking-view'+(active==='general'?'':' off')+'"><div class="ranking">'+(general||'<p>Nenhum resultado registrado.</p>')+'</div></div><div id="rankingSecretView" class="ranking-view'+(active==='secret'?'':' off')+'"><div class="ranking">'+(secret||'<p>Nenhum resultado registrado.</p>')+'</div></div>';
}
function setupRankingTabs(root){
 root.querySelectorAll('[data-ranking-tab]').forEach(button=>button.addEventListener('click',()=>{if(button.disabled)return;const selected=button.dataset.rankingTab;root.querySelectorAll('[data-ranking-tab]').forEach(tab=>tab.classList.toggle('active',tab===button));root.querySelector('#rankingGeneralView').classList.toggle('off',selected!=='general');root.querySelector('#rankingSecretView').classList.toggle('off',selected!=='secret');}));
}
function bindRankingCardModals(root,general,secret){
 const fallback={'#5FCFE0':'O Louco','#A78BDB':'O Mago','#6CC38A':'A Sacerdotisa','#F28FB1':'A Imperatriz','#3FBFA8':'O Carro','#F28C28':'A Força','#5B8DEF':'O Eremita','#B5D96B':'A Roda da Fortuna','#D95FD0':'A Morte','#E8604C':'A Torre','#E6E9F0':'A Lua','#F3C74F':'O Sol'};
 root.querySelectorAll('.rank-dots-trigger').forEach(trigger=>trigger.addEventListener('click',async event=>{
  event.stopPropagation();
  const source=trigger.dataset.rankingKind==='secret'?secret:general;
  const entry=source[Number(trigger.dataset.rankIndex)];
  if(!entry)return;
  const interpretation=String(entry.interpretation||'').trim();
  const modal=document.createElement('div');
  modal.id='rankCardsModal';modal.className='rank-cards-modal';
  modal.innerHTML='<div class="rank-cards-modal-panel"><h3>Resultado da meditação</h3><div class="rank-cards-modal-status">Preparando imagem...</div></div>';
  root.appendChild(modal);
  const close=()=>{if(modal._imageUrl)URL.revokeObjectURL(modal._imageUrl);modal.remove();};
  modal.addEventListener('click',event=>{if(event.target===modal)close();});
  try{
   if(!interpretation)throw new Error('Este resultado é anterior ao registro das interpretações.');
   const colors=(entry.cards||[]).slice(0,3),names=(entry.cardNames||[]).slice(0,3);
   const imageCards=Array.from({length:3},(_,index)=>{const color=colors[index]||'#8B80C8';return {cor:color,nome:names[index]||fallback[color]||'Carta não identificada'};});
   const rankPosition=Number(trigger.dataset.rankIndex)+1;
   const blob=await createShareImage({score:Number(entry.score)||0,elapsedMs:Number(entry.elapsedMs)||0,rankPosition,level:Number(entry.level)||1,cards:imageCards,won:true,interpretation,playerName:entry.name||'Jogadora'});
   if(!modal.isConnected)return;
   const imageUrl=URL.createObjectURL(blob);modal._imageUrl=imageUrl;
   modal.querySelector('.rank-cards-modal-panel').innerHTML='<h3>Resultado da meditação</h3><img class="rank-cards-modal-image" src="'+imageUrl+'" alt="Imagem do resultado de Path of Sanira"><div class="rank-cards-modal-actions"><button type="button" class="rank-cards-modal-share">Compartilhar imagem</button><small class="rank-cards-modal-status" aria-live="polite"></small></div>';
   const shareButton=modal.querySelector('.rank-cards-modal-share'),status=modal.querySelector('.rank-cards-modal-status');
   shareButton.addEventListener('click',async()=>{
    shareButton.disabled=true;shareButton.textContent='Preparando...';
    try{
     const file=new File([blob],'path-of-sanira-resultado.png',{type:'image/png'});
     const shareText='Path of Sanira · '+Number(entry.score||0).toLocaleString('pt-BR')+' pontos · '+rankPosition+'º no ranking · Nível '+Number(entry.level||1);
     if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){
      await navigator.share({files:[file],title:'Resultado de Path of Sanira',text:shareText});
      status.textContent='Imagem compartilhada.';
     }else{
      const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='path-of-sanira-resultado.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);
      status.textContent='Imagem salva no aparelho.';
     }
    }catch(error){if(error.name!=='AbortError')status.textContent='Não foi possível compartilhar: '+error.message;}
    finally{shareButton.disabled=false;shareButton.textContent='Compartilhar imagem';}
   });
  }catch(error){const status=modal.querySelector('.rank-cards-modal-status');if(status)status.textContent=error.message||'Não foi possível montar a imagem deste resultado.';}
 }));
}
$('homeRankingToggle').onclick=async()=>{
 const button=$('homeRankingToggle');button.disabled=true;button.textContent='Carregando...';
 try{
  if(!googleCredential)throw new Error('Entre com sua conta Google autorizada para consultar o ranking.');
  const result=await apiRequest('/api/ranking',{headers:{Authorization:'Bearer '+googleCredential}});
  const general=result.partidas||[],secret=result.rankingSecreto||[];
  const secretEnabled=true,active=cards.some(card=>card.id==='forca')?'general':'secret';
  $('menu').classList.add('off');$('homeControls').style.display='none';
  $('end').innerHTML='<div class="end-layout" style="grid-template-columns:minmax(0,1fr);max-width:680px"><section class="end-panel">'+rankingTabsMarkup(renderRankingRows(general,null,false,'general'),renderRankingRows(secret,null,false,'secret'),active,secretEnabled)+'<div class="end-actions"><button id="rankingBack">Voltar</button></div></section></div>';
  $('end').classList.remove('off');setupRankingTabs($('end'));bindRankingCardModals($('end'),general,secret);
  $('rankingBack').onclick=()=>{$('end').classList.add('off');showMenu();};
 }catch(error){$('loginStatus').textContent=error.message;}
 finally{button.disabled=false;button.textContent='Ranking geral';}
};
$('randomMode').onclick=()=>showDraw('random');$('drawRedrawToggle').onclick=()=>showDraw('random');
document.addEventListener('pointerdown',event=>{const openModal=$('rankCardsModal');if(openModal&&!event.target.closest('.rank-cards-modal-panel')){if(openModal._imageUrl)URL.revokeObjectURL(openModal._imageUrl);openModal.remove();}});

const MUSIC_TRACKS=[
{name:'Serenidade original',wave:'sine',voices:[[220,.075],[329.63,.042],[440,.026],[110,.035]],rate:.055,depth:.18,master:.65},
{name:'Jardim Zen',wave:'triangle',voices:[[196,.052],[293.66,.035],[392,.025],[587.33,.012]],rate:.035,depth:.13,master:.55},
{name:'Maré tranquila',wave:'triangle',voices:[[110,.07],[164.81,.055],[220,.04],[293.66,.026],[329.63,.018]],rate:.022,depth:.2,master:.68},
{name:'Céu estrelado',wave:'sine',voices:[[174.61,.035],[261.63,.025],[523.25,.035],[783.99,.012]],rate:.045,depth:.22,master:.58},
{name:'Floresta interior',wave:'triangle',voices:[[130.81,.065],[196,.045],[261.63,.025],[329.63,.018]],rate:.018,depth:.16,master:.62},
{name:'6. Lago ao amanhecer',master:.54},
{name:'7. Chuva suave',master:.48},
{name:'8. Templo de bambu',master:.52},
{name:'9. Brisa de verão',master:.48},
{name:'10. Lua cheia',master:.50}
];
let audioOn=true,audioCtx=null,ambientNodes=null,musicDeck=[],musicDeckPosition=-1;
function resetMusicDeck(){musicDeck=Array.from({length:MUSIC_TRACKS.length},(_,i)=>i);for(let i=musicDeck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[musicDeck[i],musicDeck[j]]=[musicDeck[j],musicDeck[i]];}musicDeckPosition=-1;}
function selectNextMusicTrack(){musicDeckPosition++;const index=musicDeck[musicDeckPosition%musicDeck.length];S.musicIndex=index;S.currentMusicName=MUSIC_TRACKS[index].name;if(musicDeckPosition===0){if(audioOn)startMeditationAudio(index);}else if(audioOn)changeMeditationTrack(index);}
function refreshMusicButton(){const label='Música: '+(audioOn?'ligada':'desligada');$('homeMusicToggle').textContent=label;$('drawMusicToggle').textContent=label;}
 function toggleMusic(){audioOn=!audioOn;if(audioOn){startMeditationAudio(state==='play'||state==='intro'?(Number.isInteger(S.musicIndex)?S.musicIndex:0):0);}else stopMeditationAudio();refreshMusicButton();}
 $('homeMusicToggle').addEventListener('click',toggleMusic);$('drawMusicToggle').addEventListener('click',toggleMusic);
 async function toggleFullscreen(){try{if(!document.fullscreenElement){await document.documentElement.requestFullscreen();}else{await document.exitFullscreen();}}catch(e){console.warn('Tela cheia indisponível neste navegador.',e);}}
 $('homeFullscreenToggle').addEventListener('click',toggleFullscreen);$('drawFullscreenToggle').addEventListener('click',toggleFullscreen);
 document.addEventListener('fullscreenchange',()=>{const label=document.fullscreenElement?'Sair da tela cheia':'Tela cheia';$('homeFullscreenToggle').textContent=label;$('drawFullscreenToggle').textContent=label;});
 refreshMusicButton();
function createProceduralMusicTrack(index){
 const configs=[
  {chords:[[50,57,62,66],[43,50,59,62],[47,54,61,64],[45,52,59,62]],scale:[74,76,78,81,83,86],wave:'sine',noise:0,filter:1800,interval:[5200,9000],noteVol:.035,master:.54},
  {chords:[[45,52,55,59],[41,48,57,60],[43,50,55,59],[45,52,55,59]],scale:[81,83,86,88],wave:'sine',noise:.10,filter:2600,interval:[2800,6200],noteVol:.018,master:.48},
  {chords:[[38,45,50,53],[41,48,53,57],[38,45,50,53]],scale:[62,65,67,69,72,74,77],wave:'triangle',noise:.035,filter:700,interval:[4000,8000],noteVol:.045,master:.52},
  {chords:[[48,55,59,64],[41,48,57,60],[43,50,59,62]],scale:[84,86,88,91],wave:'sine',noise:.10,filter:850,interval:[6000,11000],noteVol:.015,master:.48},
  {chords:[[41,48,57,64],[43,50,57,62],[41,48,55,64]],scale:[77,81,84,88],wave:'sine',noise:0,filter:1200,interval:[7000,12000],noteVol:.018,master:.50}
 ][index-5];
 const master=audioCtx.createGain(),voices=[],timers=[];master.gain.value=0;master.connect(audioCtx.destination);
 const bus=audioCtx.createGain();bus.connect(master);
 const midi=n=>440*Math.pow(2,(n-69)/12);
 const pad=configs.chords[0].slice(0,4).map((note,i)=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=configs.wave;o.frequency.value=midi(note);o.detune.value=i%2?4:-4;g.gain.value=[.018,.014,.011,.008][i];o.connect(g);g.connect(bus);o.start();voices.push(o);return o;});
 let chordIndex=0;
 timers.push(setInterval(()=>{chordIndex=(chordIndex+1)%configs.chords.length;configs.chords[chordIndex].slice(0,4).forEach((n,i)=>pad[i].frequency.setTargetAtTime(midi(n),audioCtx.currentTime,2.8));},18000));
 if(configs.noise){
  const length=audioCtx.sampleRate*4,buffer=audioCtx.createBuffer(1,length,audioCtx.sampleRate),data=buffer.getChannelData(0);let last=0;
  for(let i=0;i<length;i++){const white=Math.random()*2-1;last=(last+.025*white)/1.025;data[i]=last*3.2;}
  const source=audioCtx.createBufferSource(),filter=audioCtx.createBiquadFilter(),gain=audioCtx.createGain();
  source.buffer=buffer;source.loop=true;filter.type=index===6?'bandpass':'lowpass';filter.frequency.value=configs.filter;filter.Q.value=index===6?.55:.7;gain.gain.value=configs.noise;source.connect(filter);filter.connect(gain);gain.connect(bus);source.start();voices.push(source);
  if(index===8){const lfo=audioCtx.createOscillator(),lg=audioCtx.createGain();lfo.frequency.value=.07;lg.gain.value=380;lfo.connect(lg);lg.connect(filter.frequency);lfo.start();voices.push(lfo);}
 }
 const playNote=()=>{const n=configs.scale[Math.floor(Math.random()*configs.scale.length)],o=audioCtx.createOscillator(),g=audioCtx.createGain(),t=audioCtx.currentTime;o.type=configs.wave;o.frequency.value=midi(n);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(configs.noteVol,t+.12);g.gain.exponentialRampToValueAtTime(.0001,t+2.2);o.connect(g);g.connect(bus);o.start(t);o.stop(t+2.3);voices.push(o);};
 timers.push(setInterval(playNote,(configs.interval[0]+Math.random()*(configs.interval[1]-configs.interval[0]))));
 playNote();
 return{master,voices,timers,index};
}
function createMusicTrack(index){
 if(index>=5)return createProceduralMusicTrack(index);
 const c=MUSIC_TRACKS[index],master=audioCtx.createGain(),voices=[];master.gain.value=0;master.connect(audioCtx.destination);
 c.voices.forEach(([freq,vol],i)=>{const o=audioCtx.createOscillator(),g=audioCtx.createGain(),l=audioCtx.createOscillator(),lg=audioCtx.createGain();o.type=c.wave;o.frequency.value=freq;g.gain.value=vol;l.type='sine';l.frequency.value=c.rate+i*.006;lg.gain.value=vol*c.depth;l.connect(lg);lg.connect(g.gain);o.connect(g);g.connect(master);o.start();l.start();voices.push(o,l);});
 return{master,voices,index,timers:[]};
}
function fadeAndStopTrack(t,d=.4){if(!t||!audioCtx)return;const n=audioCtx.currentTime;try{(t.timers||[]).forEach(clearInterval);t.master.gain.cancelScheduledValues(n);t.master.gain.setValueAtTime(t.master.gain.value,n);t.master.gain.linearRampToValueAtTime(0,n+d);t.voices.forEach(o=>{try{o.stop(n+d+.08)}catch(e){}})}catch(e){}}
async function startMeditationAudio(index=0){if(!audioOn)return;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audioCtx=audioCtx||new AC();if(audioCtx.state==='suspended')await audioCtx.resume();if(ambientNodes)fadeAndStopTrack(ambientNodes,.2);const t=createMusicTrack(index),n=audioCtx.currentTime;t.master.gain.setValueAtTime(0,n);t.master.gain.linearRampToValueAtTime(MUSIC_TRACKS[index].master,n+1.2);ambientNodes=t;}catch(e){console.warn('Não foi possível iniciar a música meditativa.',e)}}
function changeMeditationTrack(index){if(!audioOn)return;if(!audioCtx||!ambientNodes){startMeditationAudio(index);return;}const old=ambientNodes,t=createMusicTrack(index),n=audioCtx.currentTime,d=3;t.master.gain.setValueAtTime(0,n);t.master.gain.linearRampToValueAtTime(MUSIC_TRACKS[index].master,n+d);fadeAndStopTrack(old,d);ambientNodes=t;}
function stopMeditationAudio(){if(!ambientNodes||!audioCtx)return;const t=ambientNodes;ambientNodes=null;fadeAndStopTrack(t,.32);}
function tone(f=440,d=.08){
 if(!audioOn||!audioCtx)return;
 try{const o=audioCtx.createOscillator(),g=audioCtx.createGain();o.frequency.value=f;g.gain.setValueAtTime(.025,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+d);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(audioCtx.currentTime+d);}catch(e){}
}
function vibrate(ms=25){if(navigator.vibrate)navigator.vibrate(ms);}
function hitRect(cx,cy,r,x,y,w,h){const nx=Math.max(x-w/2,Math.min(cx,x+w/2)),ny=Math.max(y-h,Math.min(cy,y));return (cx-nx)**2+(cy-ny)**2<r*r;}
function takeHit(source='obstacle'){
  if(S.invuln>0)return;S.hudVisible=true;S.hits++;S.face=1.5;tone(180,.16);vibrate(90);
  const reduced=P.sol&&source==='enemy';S.lives-=reduced?0.5:1;if(reduced)U.sol++;
  if(S.lives>0){S.invuln=1;return;}
  if(P.morte&&!S.morteUsed){S.morteUsed=true;U.morte++;S.lives=1;S.morteGray=true;S.invuln=3;Object.keys(P).forEach(id=>{if(id!=='morte')P[id]=false;});applyLevelSpeed();$('tb').style.display='none';$('powerBtn').style.display='none';return;}
  S.dead=true;S.ending=0.9;
}
function update(rdt){
 const holding=pointers.size>0,dt=rdt;S.t+=dt;
 if(state==='intro'){S.intro-=rdt;if(S.intro<=0){PX=190;groundSlope=SLOPE;state='play';}return;}
 if(state==='play'&&!S.dead&&!S.ending)S.elapsed+=dt;
 if(state==='play'&&!S.dead&&!S.ending){S.dist+=S.speed*dt;S.levelElapsed+=dt;if(testMode&&S.levelElapsed>=35){S.ending=0.9;}else{if(S.level===5&&!S.level5Boost&&S.levelElapsed>=60){S.level5Boost=true;applyLevelSpeed();}if(S.level<5&&!S.transitionPhase&&S.levelElapsed>=35)beginLevelTransition();advanceTransition(dt);spawnAhead();}}
 let g=S.g;if(P.eremita&&holding&&S.vz<0&&S.z>0&&S.float<1.5){g*=.25;S.float+=rdt;U.eremita+=rdt;}
 if(S.z>0||S.vz>0){S.vz-=g*dt;S.z+=S.vz*dt;if(S.z<=0){S.z=0;S.vz=0;S.float=0;}}
 if(S.flash>0)S.flash-=rdt;if(S.invuln>0)S.invuln-=dt;if(S.face>0)S.face-=rdt;if(S.spin>0)S.spin=Math.max(0,S.spin-rdt);if(S.sacerCooldown>0)S.sacerCooldown=Math.max(0,S.sacerCooldown-dt);if(S.sacerAura>0)S.sacerAura=Math.max(0,S.sacerAura-rdt);
 const pcx=PX,pcy=gy(PX)-67-S.z;
 for(const it of items){if(it.gone||it.taken)continue;if(!it.coin&&it.k==='e'&&!S.dead)it.wx-=70*dt;const sx=PX+(it.wx-S.dist);
  if(it.coin){let x=sx,y=gy(sx)-(it.star?115:(it.air?150:70));if(P.mago&&!it.att&&Math.hypot(sx-pcx,y-pcy)<150){it.att=true;it.mag=true;}if(it.att){const bx=sx+it.ox,by=y+it.oy,dx=pcx-bx,dy=pcy-by,d=Math.hypot(dx,dy)||1,st=Math.min(d,560*rdt);it.ox+=dx/d*st;it.oy+=dy/d*st;}x=sx+it.ox;y=y+it.oy;it.x=x;it.y=y;if(!S.dead&&S.sacerCooldown<=0&&Math.hypot(x-pcx,y-pcy)<39){S.hudVisible=true;it.taken=true;S.stars++;S.resolved++;const v=10*(P.roda?1.5:1)*(P.lua?1.5:1);S.score+=v;if(P.lua)S.bonus+=10*(P.roda?1.5:1)*.5;if(it.mag)U.mago++;}else if(sx<PX-70)it.gone=true;
  }else{const y=gy(sx),bob=(it.k==='e'||it.k==='toucan')?Math.sin(S.t*4+it.bob)*10:0;it.x=sx;it.y=y;it.by=bob;if(it.k==='alligator')it.wx=it.baseWx+Math.sin(S.t*2.1+it.baseWx)*42;if(it.k==='toucan')it.wx=it.baseWx+Math.sin(S.t*2.8+it.baseWx)*22;if(!S.dead&&!S.transitionPhase&&sx>-80&&hitRect(pcx,pcy,26,sx,y-bob-(it.k==='toucan'?115:0),it.w,it.h)){const enemy=['alligator','cattle','toucan','enemy','e'].includes(it.k);if(P.imper&&it.k==='toucan'){it.gone=true;S.score+=1;U.imper++;}else if(P.sacer&&S.sacerCooldown<=0){S.sacerCooldown=10;S.sacerAura=1.5;U.sacer++;it.gone=true;}else takeHit(enemy?'enemy':'obstacle');}if(sx<-80)it.gone=true;}
 }
 items=items.filter(it=>!it.gone&&!it.taken);
 if(S.ending>0){S.ending-=rdt;if(S.ending<=0)finish();}
}
function formatDate(value){const d=new Date(value);return Number.isNaN(d.getTime())?'--/--/--':String(d.getDate()).padStart(2,'0')+'/'+String(d.getMonth()+1).padStart(2,'0')+'/'+String(d.getFullYear()).slice(-2);}
function formatTime(ms,withMillis=false){
 const total=Math.max(0,ms),minutes=Math.floor(total/60000),seconds=Math.floor(total/1000)%60,millis=total%1000;
 return String(minutes).padStart(2,'0')+':'+String(seconds).padStart(2,'0')+(withMillis?'.'+String(millis).padStart(3,'0'):'');
}
async function apiRequest(url,options={}){
 const response=await fetch(url,{...options,headers:{'Content-Type':'application/json',...(options.headers||{})}});
 const data=await response.json().catch(()=>({}));
 if(!response.ok)throw new Error(data.error||'Não foi possível comunicar com o servidor.');
 return data;
}
async function handleGoogleCredential(response){
 const status=$('loginStatus');status.textContent='Verificando autorização...';
 try{
  const result=await apiRequest('/api/auth',{method:'POST',body:JSON.stringify({credential:response.credential})});
  googleCredential=response.credential;authorizedPlayer=result.user;
  try{sessionStorage.setItem('pathofsanira_google_credential',googleCredential);}catch(e){}
  status.textContent='';$('googleLogin').classList.add('off');$('randomMode').classList.remove('off');
 }catch(error){
  googleCredential=null;authorizedPlayer=null;
  try{sessionStorage.removeItem('pathofsanira_google_credential');}catch(e){}
  status.textContent=error.message;
 }
}
function applyAuthorizedSession(user,credential){googleCredential=credential;authorizedPlayer=user;$('loginStatus').textContent='';$('googleLogin').classList.add('off');$('randomMode').classList.remove('off');}
function initializeGoogleLogin(){
 if(!window.google?.accounts?.id||!GOOGLE_CLIENT_ID){$('loginStatus').textContent='Login Google ainda não configurado nesta versão.';return;}
 google.accounts.id.initialize({client_id:GOOGLE_CLIENT_ID,callback:handleGoogleCredential,auto_select:true});
 google.accounts.id.renderButton($('googleLogin'),{theme:'filled_black',size:'large',shape:'pill',text:'signin_with',locale:'pt-BR'});
}
window.addEventListener('load',async()=>{
 try{const config=await fetch('/api/config',{cache:'no-store'}).then(r=>r.json());GOOGLE_CLIENT_ID=config.googleClientId||'';}catch(e){}
 let restored=false,stored='';try{stored=sessionStorage.getItem('pathofsanira_google_credential')||'';}catch(e){}
 if(stored){try{const result=await apiRequest('/api/auth',{method:'POST',body:JSON.stringify({credential:stored})});applyAuthorizedSession(result.user,stored);restored=true;}catch(e){try{sessionStorage.removeItem('pathofsanira_google_credential');}catch(_){}$('loginStatus').textContent='Sua sessão expirou. Entre novamente com o Google.';}}
 const wait=()=>{if(window.google?.accounts?.id){initializeGoogleLogin();if(!restored&&stored)google.accounts.id.prompt();}else setTimeout(wait,150);};wait();
});
function createShareImage({score,elapsedMs,rankPosition,level,cards,won,interpretation,playerName='Jogadora'}){
 return new Promise((resolve,reject)=>{
  const canvas=document.createElement('canvas');canvas.width=1080;
  const c=canvas.getContext('2d');
  const textFont='27px Georgia,serif',lineHeight=42,textMaxWidth=770;
  c.font=textFont;
  const wrapLine=(value)=>{
   const words=String(value||'').trim().split(/\\s+/);const lines=[];let line='';
   for(const word of words){
    const candidate=line?line+' '+word:word;
    if(c.measureText(candidate).width<=textMaxWidth){line=candidate;continue;}
    if(line)lines.push(line);
    if(c.measureText(word).width<=textMaxWidth){line=word;continue;}
    let part='';
    for(const ch of word){if(part&&c.measureText(part+ch).width>textMaxWidth){lines.push(part);part=ch;}else part+=ch;}
    line=part;
   }
   if(line)lines.push(line);
   return lines.length?lines:[''];
  };
  const interpretationLines=wrapLine(interpretation);
  const interpretationY=650,interpretationHeight=58+interpretationLines.length*lineHeight+28;
  const statsY=interpretationY+interpretationHeight+22,statsHeight=245;
  canvas.height=statsY+statsHeight+105;
  const worlds={1:{top:'#A9D8EE',mid:'#C8E7F1',ground:'#86B890',dark:'#6FA283'},2:{top:'#7FB6A0',mid:'#B5D5B5',ground:'#477B54',dark:'#315E46'},3:{top:'#A9B7C8',mid:'#D1D8DC',ground:'#747B82',dark:'#555D68'},4:{top:'#B8D9EA',mid:'#E8F5FA',ground:'#E9F3F5',dark:'#C6E0EA'},5:{top:'#11132F',mid:'#292451',ground:'#35365F',dark:'#202342'}};
  const h=canvas.height,w=worlds[level]||worlds[1],grad=c.createLinearGradient(0,0,0,h);grad.addColorStop(0,w.top);grad.addColorStop(.55,w.mid);grad.addColorStop(1,w.ground);c.fillStyle=grad;c.fillRect(0,0,1080,h);
  if(level===1||level===2){for(let i=0;i<9;i++){const x=i*150-40,hh=120+(i%4)*45;c.fillStyle=level===1?'#A9B9DD':(i%2?'#3E704F':'#527F59');c.beginPath();c.moveTo(x,830);c.lineTo(x+75,830-hh);c.lineTo(x+150,830);c.fill();}if(level===2){for(let i=0;i<8;i++){const x=i*150+35;c.fillStyle='#315C42';c.fillRect(x,470,22,390);c.beginPath();c.arc(x+11,485,65,0,Math.PI*2);c.fillStyle='#477B54';c.fill();}}}
  else if(level===3){for(let i=0;i<8;i++){const x=i*145,hh=150+(i%3)*65;c.fillStyle=i%2?'#697783':'#818B91';c.fillRect(x,830-hh,100,hh);c.fillStyle='#596674';c.fillRect(x+18,830-hh-40,22,40);}}
  else if(level===4){for(let i=0;i<7;i++){const x=i*190-80,hh=210+(i%3)*70;c.fillStyle=i%2?'#A9C9DC':'#C5DDE8';c.beginPath();c.moveTo(x,850);c.lineTo(x+120,850-hh);c.lineTo(x+240,850);c.fill();c.fillStyle='#F8FCFD';c.beginPath();c.moveTo(x+120,850-hh);c.lineTo(x+90,850-hh+70);c.lineTo(x+150,850-hh+70);c.fill();}}
  else if(level===5){for(let i=0;i<150;i++){const x=(i*137)%1080,y=(i*83)%850;c.fillStyle=i%4===0?'#F3D98B':'#E8E5FF';c.globalAlpha=.55;c.beginPath();c.arc(x,y,i%7===0?3:1.5,0,Math.PI*2);c.fill();}c.globalAlpha=1;c.fillStyle='#62559A';c.beginPath();c.arc(820,370,125,0,Math.PI*2);c.fill();c.strokeStyle='#8C83C9';c.lineWidth=18;c.globalAlpha=.6;c.beginPath();c.ellipse(820,370,185,48,-.25,0,Math.PI*2);c.stroke();c.globalAlpha=1;}
  c.fillStyle=w.dark;c.fillRect(0,850,1080,h-850);c.fillStyle=w.ground;c.beginPath();c.moveTo(0,850);c.lineTo(1080,850);c.lineTo(1080,h);c.lineTo(0,h);c.fill();c.fillStyle='rgba(20,18,43,.18)';c.fillRect(0,0,1080,h);
  c.textAlign='center';c.fillStyle='#F5EFE0';c.font='700 42px Georgia,serif';c.fillText('PATH OF SANIRA',540,92);
  if(imgs.feliz&&imgs.feliz.complete)c.drawImage(imgs.feliz,350,135,380,380);
  const hudCards=cards.map(card=>({name:card.nome,color:card.cor}));
  let pillFont=23;c.font='600 '+pillFont+'px system-ui,sans-serif';
  const measurePills=()=>hudCards.map(card=>Math.ceil(c.measureText(card.name).width)+58);
  let pillWidths=measurePills(),pillGap=12;
  while(pillWidths.reduce((a,b)=>a+b,0)+pillGap*(pillWidths.length-1)>900&&pillFont>16){pillFont--;c.font='600 '+pillFont+'px system-ui,sans-serif';pillWidths=measurePills();}
  const pillsTotal=pillWidths.reduce((a,b)=>a+b,0)+pillGap*(pillWidths.length-1);
  let pillX=(1080-pillsTotal)/2;const pillY=565,pillH=44;
  hudCards.forEach((card,i)=>{const pw=pillWidths[i];c.fillStyle='rgba(255,255,255,.72)';c.beginPath();c.roundRect(pillX,pillY,pw,pillH,22);c.fill();c.fillStyle=card.color;c.beginPath();c.arc(pillX+21,pillY+22,9,0,Math.PI*2);c.fill();c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=2;c.stroke();c.textAlign='left';c.textBaseline='middle';c.fillStyle='#3E3552';c.font='600 '+pillFont+'px system-ui,sans-serif';c.fillText(card.name,pillX+39,pillY+22);pillX+=pw+pillGap;});
  c.fillStyle='rgba(20,18,43,.86)';c.beginPath();c.roundRect(115,interpretationY,850,interpretationHeight,30);c.fill();c.strokeStyle='rgba(207,200,232,.35)';c.lineWidth=2;c.stroke();
  c.textAlign='center';c.textBaseline='alphabetic';c.fillStyle='#E9E1F4';c.font=textFont;
  interpretationLines.forEach((line,i)=>c.fillText(line,540,interpretationY+58+i*lineHeight));
  c.fillStyle='rgba(20,18,43,.86)';c.beginPath();c.roundRect(115,statsY,850,statsHeight,30);c.fill();c.strokeStyle='rgba(207,200,232,.35)';c.lineWidth=2;c.stroke();c.beginPath();c.moveTo(540,statsY+38);c.lineTo(540,statsY+160);c.stroke();
  c.textAlign='center';c.fillStyle='#CFC8E8';c.font='700 24px system-ui,sans-serif';c.font='700 21px system-ui,sans-serif';c.fillText('Pontos feitos por '+String(playerName||'Jogadora')+':',340,statsY+58,420);c.font='700 24px system-ui,sans-serif';c.fillText('TEMPO DE MEDITAÇÃO',740,statsY+58);c.fillStyle='#F5EFE0';c.font='700 68px system-ui,sans-serif';c.fillText(score.toLocaleString('pt-BR'),340,statsY+140);c.fillText(formatTime(elapsedMs),740,statsY+140);c.font='700 30px system-ui,sans-serif';c.fillStyle='#E8C46A';c.fillText(rankPosition?'#'+rankPosition+' NO RANKING':'RANKING',540,statsY+205);
  c.font='500 21px system-ui,sans-serif';c.fillStyle='#F5EFE0';c.textAlign='right';c.fillText('desenvolvido por @Carlos_h5',1040,h-34);
  canvas.toBlob(blob=>blob?resolve(blob):reject(new Error('Falha ao gerar a imagem.')),'image/png');
 });
}
async function finish(){
 stopMeditationAudio();state='end';$('tb').style.display='none';$('homeControls').style.display='none';
 if(testMode){window.location.replace('teste.html');return;}
 hasPlayedSession=true;
 const won=!S.dead,elapsedMs=Math.round((S.elapsed||0)*1000),entry={id:(crypto.randomUUID?crypto.randomUUID():String(Date.now())+'-'+Math.random().toString(36).slice(2)),score:Math.round(S.score),elapsedMs,level:S.level,dreams:Math.round((S.stars||0)*10),cards:cards.map(c=>c.cor)};
 currentRankId=entry.id;
 const powers=cards.map(c=>'<div class="pu"><span class="dot" style="background:'+c.cor+'"></span><div><b>'+c.nome+'</b><small>'+c.desc+'</small></div></div>').join('');
 $('end').innerHTML='<div id="tarotInterpretation"><h2>Meditação interrompida</h2><p id="interpretationStatus">Conectando-se à leitura das cartas...</p></div>';
 $('end').classList.remove('off');$('powerBtn').style.display='none';
 let tarotData=null;
 try{const response=await fetch('data/interpretacoes-tarot.json',{cache:'no-store'});if(!response.ok)throw new Error('Não foi possível carregar as interpretações.');tarotData=await response.json();}catch(error){console.error(error);}
 const ordemCartas=Object.keys(tarotData?.cartas||{});
 const tarotKey=cards.map(c=>c.id).sort((a,b)=>ordemCartas.indexOf(a)-ordemCartas.indexOf(b)).join('_');
 const options=tarotData?.combinacoes?.[tarotKey]?.mensagens||[
  'Esta tiragem reúne movimentos diferentes e convida a observar o que merece continuidade, o que precisa de ajuste e qual passo está ao seu alcance.',
  'O momento pode combinar abertura e incerteza. Reúna informações, respeite seus limites e permita que a compreensão amadureça antes de decidir.',
  'As cartas sugerem uma passagem que pede equilíbrio entre intenção e realidade. Nem tudo está definido; suas escolhas ainda podem influenciar o caminho.'
 ];
 let interpretation=options[Math.floor(Math.random()*options.length)];
 let interpretationSource='json';
 try{
  if(!googleCredential)throw new Error('Sessão Google indisponível.');
  const generated=await apiRequest('/api/interpretacao',{method:'POST',body:JSON.stringify({
   credential:googleCredential,
   cards:cards.map(card=>({id:card.id,name:card.nome,description:card.desc||''})),
   references:options
  })});
  if(typeof generated.interpretation==='string'&&generated.interpretation.trim()){
   interpretation=generated.interpretation.trim();interpretationSource='ia';
  }
 }catch(error){console.warn('Interpretação por IA indisponível; usando JSON.',error);}
 let ranking=[],rankingSecret=[],saveMessage='Resultado ainda não enviado.';
 try{
  if(!googleCredential)throw new Error('Entre com sua conta Google para registrar a partida.');
  await apiRequest('/api/partidas',{method:'POST',body:JSON.stringify({credential:googleCredential,partida:entry})});
  saveMessage='Partida registrada no ranking online.';
  const result=await apiRequest('/api/ranking',{headers:{Authorization:'Bearer '+googleCredential}});
  ranking=result.partidas||[];rankingSecret=result.rankingSecreto||[];
 }catch(error){saveMessage=error.message;}
 const tarotDots=cards.map(c=>'<span class="tarot-card-pill"><span class="dot" style="background:'+c.cor+'"></span>'+c.nome+'</span>').join('');
 $('end').innerHTML='<div id="tarotInterpretation"><h2>Interpretação da sua tiragem</h2><div class="tarot-result-dots">'+tarotDots+'</div><p>'+escapeRankingHtml(interpretation)+'</p><button id="continueToRanking">Continuar</button></div>';
 const showRanking=()=>{
  const general=ranking,secret=rankingSecret;
  const secretEnabled=!cards.some(card=>card.id==='forca'),active=secretEnabled?'secret':'general';
  const generalRows=renderRankingRows(general,currentRankId,true,'general');
  const secretRows=renderRankingRows(secret,currentRankId,false,'secret');
  $('end').innerHTML='<div class="end-layout"><section class="end-panel"><h2>'+(won?'Sessão concluída':'Meditação interrompida')+'</h2><div class="stats"><div class="stat"><b>'+Math.round(S.score).toLocaleString('pt-BR')+'</b><span>Pontos</span></div><div class="stat"><b>'+formatTime(elapsedMs)+'</b><span>Tempo meditando</span></div><div class="stat"><b>'+S.level+'</b><span>Nível</span></div><div class="stat"><b>'+(S.stars*10).toLocaleString('pt-BR')+'</b><span>Sonhos</span></div></div><div style="font-size:13px;color:#CFC8E8">Poderes usados</div>'+powers+'<p id="saveStatus">'+escapeRankingHtml(saveMessage)+'</p><div class="end-actions"><button id="backMenu">Voltar à tela inicial</button></div></section><section class="end-panel">'+rankingTabsMarkup(generalRows,secretRows,active,secretEnabled)+'<small id="shareStatus"></small></section></div>';
  $('end').classList.remove('off');$('powerBtn').style.display='none';$('backMenu').onclick=showMenu;
  setupRankingTabs($('end'));bindRankingCardModals($('end'),general,secret);
  const rankIndex=general.findIndex(r=>r.id===currentRankId),rankPosition=rankIndex>=0?rankIndex+1:null;
  const rankingList=$('rankingGeneralView')?.querySelector('.ranking');
  if(rankIndex>=0&&rankingList){const currentRow=rankingList.querySelector('[data-rank-index="'+rankIndex+'"]');if(currentRow){const rowHeight=currentRow.getBoundingClientRect().height+6;rankingList.scrollTop=rankPosition<=7?0:Math.max(0,currentRow.offsetTop-rankingList.offsetTop-3*rowHeight);}}
  const shareButton=$('shareResult');if(shareButton)shareButton.onclick=async()=>{const button=shareButton,status=$('shareStatus');button.disabled=true;button.textContent='Preparando...';try{const blob=await createShareImage({score:Math.round(S.score),elapsedMs,rankPosition,level:S.level,cards,won,interpretation,playerName:authorizedPlayer?.name||'Jogadora'});const file=new File([blob],'path-of-sanira-resultado.png',{type:'image/png'});const shareText='Path of Sanira · '+Math.round(S.score)+' pontos'+(rankPosition?' · '+rankPosition+'º no ranking':'')+' · Nível '+S.level;if(navigator.share&&navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:'Meu resultado no Path of Sanira',text:shareText});status.textContent='Imagem compartilhada.';}else if(navigator.share){await navigator.share({title:'Meu resultado no Path of Sanira',text:shareText});status.textContent='Seu navegador compartilhou o resumo em texto; não oferece envio de imagem.';}else{const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='path-of-sanira-resultado.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);status.textContent='Imagem salva no aparelho.';}}catch(error){if(error.name!=='AbortError')status.textContent='Não foi possível compartilhar: '+error.message;}finally{button.disabled=false;button.textContent='Compartilhar';}};
 };
 $('continueToRanking').onclick=showRanking;
}

function mount(off,col,base,amp,seed){
  ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,H);
  for(let x=0;x<=W+20;x+=20){const wx=x+off;const y=base-amp*(0.55+0.45*Math.sin(wx/130+seed))-amp*0.35*Math.abs(Math.sin(wx/61+seed*2));ctx.lineTo(x,y);}
  ctx.lineTo(W+20,H);ctx.closePath();ctx.fill();
}
const BG='#1B1740';
function use(id){ctx=document.getElementById(id).getContext('2d');}
function hx(h){h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16));}
function mix(a,b,f){const A=hx(a),B=hx(b);return '#'+A.map((v,i)=>Math.round(v+(B[i]-v)*f).toString(16).padStart(2,'0')).join('');}
const fT=C=>k=>mix(BG,C,k),wT=C=>k=>mix(C,'#FFFFFF',k);
function tri(a,b,c,d,e,f){ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.lineTo(e,f);ctx.closePath();ctx.fill();}
const THEMES={
alligator:[
 {nome:'Padrão',body:'#477B54',dark:'#3F7048',belly:'#8FBF8A',spike:'#2F5E40',eye:'#F3C74F',pupil:'#14122B',teeth:'#F5EFE0',mouth:'#244A38',tex:'none',texc:'#000'},
 {nome:'Pântano',body:'#6B7A3A',dark:'#5A6830',belly:'#B9B27A',spike:'#4A5226',eye:'#E8884A',pupil:'#14122B',teeth:'#EDE4C8',mouth:'#3B3A1E',tex:'spots',texc:'#4A5226'},
 {nome:'Albino',body:'#E8D9C4',dark:'#D9C6AE',belly:'#F6E9E1',spike:'#C9A98F',eye:'#E8604C',pupil:'#14122B',teeth:'#FFFFFF',mouth:'#A07C6B',tex:'scales',texc:'#C9B49C'},
 {nome:'Gelo',body:'#7FB6D9',dark:'#6AA2C6',belly:'#D7ECF7',spike:'#A9D8F0',eye:'#F5EFE0',pupil:'#2A4D80',teeth:'#FFFFFF',mouth:'#2F5A7C',tex:'frost',texc:'#E8F6FF'},
 (C=>{const f=fT(C),w=wT(C);return{nome:'Carta',body:C,dark:f(.6),belly:w(.45),spike:f(.6),eye:w(.75),pupil:BG,teeth:w(.85),mouth:BG,tex:'none',texc:'#000'};})('#6CC38A')],
cattle:[
 {nome:'Padrão',body:'#F0E9D8',belly:'#E4DAC4',spot:'#4C3D36',muzzle:'#E9B7B0',horn:'#E8C46A',hoof:'#4C3D36',tail:'#4C3D36',eye:'#14122B',bell:'#E8C46A',ear:'#E4DAC4',nose:'#8A5A55',tex:'patches',texc:'#000'},
 {nome:'Marrom',body:'#A5714C',belly:'#8D5E3E',spot:'#F0E3CF',muzzle:'#E3B09A',horn:'#F0E3CF',hoof:'#3E2A20',tail:'#3E2A20',eye:'#14122B',bell:'#5FCFE0',ear:'#8D5E3E',nose:'#7A4A3A',tex:'patches',texc:'#000'},
 {nome:'Preto',body:'#3B3A47',belly:'#2F2E3A',spot:'#6B6A7A',muzzle:'#8A6F78',horn:'#E6E0D0',hoof:'#17161D',tail:'#17161D',eye:'#F3C74F',bell:'#E8604C',ear:'#2F2E3A',nose:'#4A3A42',tex:'patches',texc:'#000'},
 {nome:'Peludo',body:'#D98A4A',belly:'#C0733A',spot:'#E9B27A',muzzle:'#F0C9B0',horn:'#F0E3CF',hoof:'#5A3A28',tail:'#8A4E26',eye:'#14122B',bell:'#6CC38A',ear:'#C0733A',nose:'#8A5A55',tex:'fur',texc:'#A85F2E'},
 (C=>{const f=fT(C),w=wT(C);return{nome:'Carta',body:C,belly:f(.6),spot:BG,muzzle:w(.5),horn:w(.8),hoof:BG,tail:f(.6),eye:BG,bell:w(.8),ear:f(.6),nose:BG,tex:'patches',texc:'#000'};})('#F28C28')],
toucan:[
 {nome:'Padrão',body:'#20252B',wingB:'#14181E',wingF:'#2E343C',chest:'#F5EFE0',cheek:'#F5EFE0',ring:'#5FCFE0',pupil:'#14122B',beakT:'#F3C74F',beakB:'#E8884A',tip:'#20252B',vent:'#E8604C',tex:'none',texc:'#000'},
 {nome:'Azul',body:'#2F4C9A',wingB:'#223872',wingF:'#3E62C0',chest:'#F3C74F',cheek:'#F5EFE0',ring:'#E8604C',pupil:'#14122B',beakT:'#E8604C',beakB:'#B8403A',tip:'#223872',vent:'#F3C74F',tex:'feathers',texc:'#223872'},
 {nome:'Escarlate',body:'#B23A3A',wingB:'#8E2B2B',wingF:'#CC4A4A',chest:'#F5EFE0',cheek:'#F5D7D0',ring:'#F3C74F',pupil:'#14122B',beakT:'#F0E3B0',beakB:'#D9B676',tip:'#8E2B2B',vent:'#F3C74F',tex:'feathers',texc:'#8E2B2B'},
 {nome:'Albino',body:'#F0EAE0',wingB:'#D9D2C6',wingF:'#E4DDD0',chest:'#FFFFFF',cheek:'#FFFFFF',ring:'#E58E9A',pupil:'#14122B',beakT:'#F6D9A0',beakB:'#F2B6A0',tip:'#C9B8A8',vent:'#F2B6A0',tex:'feathers',texc:'#CFC6B8'},
 (C=>{const f=fT(C),w=wT(C);return{nome:'Carta',body:C,wingB:f(.55),wingF:f(.75),chest:w(.8),cheek:w(.8),ring:w(.5),pupil:BG,beakT:w(.6),beakB:f(.6),tip:BG,vent:f(.55),tex:'none',texc:'#000'};})('#5FCFE0')],
enemy:[
 {nome:'Padrão',body:'#5A4B8A',spike:'#4A3D75',shade:'rgba(62,50,99,.5)',feet:'#3E3263',hi:'#A091D6',eyeW:'#F5EFE0',pupil:'#14122B',line:'#14122B',tex:'none',texc:'#000'},
 {nome:'Limo',body:'#7DBF4E',spike:'#5C9638',shade:'rgba(60,110,40,.45)',feet:'#4E8030',hi:'#C8EC96',eyeW:'#F5EFE0',pupil:'#14122B',line:'#14122B',tex:'dots',texc:'#B5E27A'},
 {nome:'Magma',body:'#C84B31',spike:'#7A2A1E',shade:'rgba(90,25,15,.45)',feet:'#5E2018',hi:'#F3A15A',eyeW:'#FFE9A8',pupil:'#14122B',line:'#2A0F0B',tex:'cracks',texc:'#FFB347'},
 {nome:'Gelo',body:'#6FA9D8',spike:'#A9D8F0',shade:'rgba(40,80,130,.4)',feet:'#3F6C9C',hi:'#E8F6FF',eyeW:'#F5F8FF',pupil:'#14325C',line:'#14325C',tex:'facets',texc:'#D7ECF7'},
 (C=>{const f=fT(C),w=wT(C);return{nome:'Carta',body:C,spike:f(.55),shade:f(.6)+'99',feet:f(.5),hi:w(.55),eyeW:w(.85),pupil:BG,line:BG,tex:'none',texc:'#000'};})('#A78BDB')]};
function clipEllipse(x,y,rx,ry){ctx.save();ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.clip();}
function drawAlligator(x,y,w,h,t=THEMES.alligator[0]){
  ctx.save();ctx.translate(x,y);ctx.scale(w/76,h/38);
  ctx.fillStyle='rgba(63,90,76,.22)';ctx.beginPath();ctx.ellipse(0,2,34,3.5,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle=t.dark;ctx.beginPath();ctx.moveTo(14,-19);ctx.quadraticCurveTo(30,-20,38,-5);ctx.quadraticCurveTo(26,-9,12,-8);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.roundRect(-8,-8,8,8,2);ctx.roundRect(14,-8,8,8,2);ctx.fill();
  ctx.fillStyle=t.body;ctx.beginPath();ctx.ellipse(4,-14,24,10,0,0,Math.PI*2);ctx.fill();
  clipEllipse(4,-14,24,10);
  if(t.tex==='spots'){ctx.fillStyle=t.texc;[[-6,-17,2.2],[4,-12,2.6],[12,-17,2],[-1,-9,1.6],[18,-12,1.8],[-12,-12,1.4],[22,-16,1.5]].forEach(([a,b,r])=>{ctx.beginPath();ctx.arc(a,b,r,0,7);ctx.fill();});}
  if(t.tex==='scales'){ctx.strokeStyle=t.texc;ctx.lineWidth=.9;[-19,-14,-9].forEach((ry,i)=>{for(let a=-18+(i%2)*2.7;a<28;a+=5.4){ctx.beginPath();ctx.arc(a,ry,2.3,0,Math.PI);ctx.stroke();}});}
  if(t.tex==='frost'){ctx.fillStyle=t.texc;ctx.globalAlpha=.4;ctx.beginPath();ctx.ellipse(4,-20,20,3,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=t.texc;ctx.lineWidth=.9;[[-8,-14],[6,-17],[16,-11],[-1,-10]].forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(a-2,b);ctx.lineTo(a+2,b);ctx.moveTo(a,b-2);ctx.lineTo(a,b+2);ctx.stroke();});}
  ctx.restore();
  ctx.fillStyle=t.belly;ctx.beginPath();ctx.ellipse(3,-9,20,4,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle=t.body;ctx.beginPath();ctx.moveTo(-17,-20);ctx.lineTo(-37,-15);ctx.lineTo(-38,-9);ctx.lineTo(-17,-7);ctx.closePath();ctx.fill();
  ctx.fillStyle=t.belly;ctx.beginPath();ctx.moveTo(-38,-9);ctx.lineTo(-18,-8);ctx.lineTo(-18,-5);ctx.lineTo(-36,-6);ctx.closePath();ctx.fill();
  ctx.fillStyle=t.teeth;[-34,-29,-24].forEach(xi=>tri(xi,-9.5,xi+1.6,-6.2,xi+3.2,-9.5));
  ctx.strokeStyle=t.mouth;ctx.lineWidth=1.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(-37.5,-9.5);ctx.lineTo(-18,-9);ctx.stroke();
  ctx.fillStyle=t.mouth;ctx.beginPath();ctx.arc(-34,-14.5,1,0,7);ctx.fill();
  ctx.fillStyle=t.body;ctx.beginPath();ctx.arc(-16,-21,4,0,7);ctx.fill();
  ctx.fillStyle=t.eye;ctx.beginPath();ctx.arc(-16.5,-21,2.3,0,7);ctx.fill();
  ctx.fillStyle=t.pupil;ctx.fillRect(-17.2,-22.4,1.4,2.8);
  ctx.fillStyle=t.spike;for(let i=0;i<6;i++){const x0=-9+i*6.4;tri(x0-2.6,-23,x0,-28,x0+2.6,-23);}
  ctx.restore();
}
function drawCattle(x,y,w,h,t=THEMES.cattle[0]){
  ctx.save();ctx.translate(x,y);ctx.scale(w/62,h/68);
  ctx.fillStyle='rgba(63,90,76,.22)';ctx.beginPath();ctx.ellipse(0,2,28,3.5,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle=t.tail;ctx.lineWidth=3;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(24,-40);ctx.quadraticCurveTo(33,-34,30,-23);ctx.stroke();
  ctx.fillStyle=t.tail;ctx.beginPath();ctx.ellipse(30,-20,2.8,4.5,0,0,7);ctx.fill();
  ctx.fillStyle=t.belly;[14,20,-22,-16].forEach(lx=>{ctx.fillRect(lx,-22,5.5,22);});
  ctx.fillStyle=t.hoof;[14,20,-22,-16].forEach(lx=>{ctx.fillRect(lx,-3.5,5.5,3.5);});
  ctx.fillStyle=t.body;ctx.beginPath();ctx.roundRect(-26,-46,52,26,12);ctx.fill();
  ctx.fillStyle=t.belly;ctx.beginPath();ctx.roundRect(-24,-28,48,8,4);ctx.fill();
  ctx.save();ctx.beginPath();ctx.roundRect(-26,-46,52,26,12);ctx.clip();
  if(t.tex==='patches'){ctx.fillStyle=t.spot;ctx.beginPath();ctx.ellipse(-6,-38,7,6,0,0,7);ctx.ellipse(11,-34,6,5,0,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(2,-26.5,4,2.6,0,0,7);ctx.fill();}
  if(t.tex==='fur'){ctx.fillStyle=t.spot;ctx.globalAlpha=.55;ctx.beginPath();ctx.ellipse(-4,-38,8,5,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle=t.texc;ctx.lineWidth=1.1;ctx.lineCap='round';for(let yy=-44;yy<-22;yy+=4.5)for(let xx=-24+((yy*3)%4);xx<26;xx+=5){ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx+1.6,yy+3);ctx.stroke();}}
  ctx.restore();
  ctx.fillStyle=t.body;ctx.beginPath();ctx.ellipse(-24,-40,10,9.5,0,0,7);ctx.fill();
  ctx.fillStyle=t.ear;ctx.beginPath();ctx.ellipse(-14.5,-47,5,2.4,-0.3,0,7);ctx.fill();
  ctx.fillStyle=t.muzzle;ctx.beginPath();ctx.ellipse(-30,-36,5.5,4.5,0,0,7);ctx.fill();
  ctx.fillStyle=t.nose;ctx.beginPath();ctx.arc(-32,-36,.9,0,7);ctx.arc(-28.5,-36,.9,0,7);ctx.fill();
  ctx.strokeStyle=t.horn;ctx.lineWidth=3.5;ctx.beginPath();ctx.moveTo(-26,-48);ctx.quadraticCurveTo(-34,-56,-27,-65);ctx.moveTo(-19,-49);ctx.quadraticCurveTo(-11,-57,-17,-66);ctx.stroke();
  ctx.fillStyle=t.eye;ctx.beginPath();ctx.arc(-24,-42,1.8,0,7);ctx.fill();
  ctx.fillStyle=t.bell;ctx.beginPath();ctx.arc(-16,-31,2.6,0,7);ctx.fill();
  ctx.restore();
}
function drawToucan(x,y,w,h,t=THEMES.toucan[0]){
  ctx.save();ctx.translate(x,y);ctx.scale(w/52,h/42);
  const f=Math.sin(performance.now()/1000*9);
  ctx.save();ctx.translate(6,-22);ctx.rotate(-0.6-f*0.45);ctx.fillStyle=t.wingB;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(4,-26,24,-24);ctx.quadraticCurveTo(26,-10,0,0);ctx.fill();ctx.restore();
  ctx.fillStyle=t.body;tri(14,-20,27,-14,25,-23);
  ctx.beginPath();ctx.ellipse(5,-19,16,9.5,-0.15,0,7);ctx.fill();
  if(t.tex==='feathers'){ctx.save();ctx.beginPath();ctx.ellipse(5,-19,16,9.5,-0.15,0,7);ctx.clip();ctx.strokeStyle=t.texc;ctx.lineWidth=.9;ctx.lineCap='round';[[2,-24],[9,-24],[16,-22],[5,-19],[12,-18],[0,-14],[8,-14],[15,-14]].forEach(([a,b])=>{ctx.beginPath();ctx.moveTo(a-2,b);ctx.lineTo(a,b+2);ctx.lineTo(a+2,b);ctx.stroke();});ctx.restore();}
  ctx.fillStyle=t.vent;ctx.beginPath();ctx.ellipse(19,-13,3,2,0,0,7);ctx.fill();
  ctx.fillStyle=t.chest;ctx.beginPath();ctx.ellipse(-6,-19,7,6,0,0,7);ctx.fill();
  ctx.fillStyle=t.body;ctx.beginPath();ctx.arc(-9,-27,8,0,7);ctx.fill();
  ctx.fillStyle=t.cheek;ctx.beginPath();ctx.ellipse(-10,-24.5,5,3.6,0,0,7);ctx.fill();
  ctx.fillStyle=t.ring;ctx.beginPath();ctx.arc(-10,-28.5,3.2,0,7);ctx.fill();
  ctx.fillStyle=t.pupil;ctx.beginPath();ctx.arc(-10.8,-28.5,1.6,0,7);ctx.fill();
  ctx.fillStyle=t.beakT;ctx.beginPath();ctx.moveTo(-14,-34);ctx.quadraticCurveTo(-27,-34,-26,-23.5);ctx.lineTo(-14,-24.5);ctx.closePath();ctx.fill();
  ctx.fillStyle=t.beakB;ctx.beginPath();ctx.moveTo(-14,-24.5);ctx.lineTo(-26,-23.5);ctx.quadraticCurveTo(-24,-18,-14,-20.5);ctx.closePath();ctx.fill();
  ctx.fillStyle=t.tip;ctx.beginPath();ctx.arc(-24.4,-26.2,1.3,0,7);ctx.fill();
  ctx.save();ctx.translate(4,-20);ctx.rotate(0.35+f*0.45);ctx.fillStyle=t.wingF;ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(6,-20,24,-16);ctx.quadraticCurveTo(22,-2,0,0);ctx.fill();ctx.restore();
  ctx.restore();
}
function drawEnemy(x,y,w,h,t=THEMES.enemy[0]){
  ctx.save();ctx.translate(x,y);ctx.scale(w/44,h/50);
  ctx.fillStyle='rgba(63,90,76,.22)';ctx.beginPath();ctx.ellipse(0,2,22,3.5,0,0,7);ctx.fill();
  ctx.fillStyle=t.feet;ctx.beginPath();ctx.ellipse(-9,-2,6,3,0,0,7);ctx.ellipse(9,-2,6,3,0,0,7);ctx.fill();
  const cx=0,cy=-23;ctx.fillStyle=t.spike;
  for(let i=0;i<7;i++){const a=(195+i*25)*Math.PI/180,d=.15;tri(cx+Math.cos(a-d)*18,cy+Math.sin(a-d)*18,cx+Math.cos(a)*26.5,cy+Math.sin(a)*26.5,cx+Math.cos(a+d)*18,cy+Math.sin(a+d)*18);}
  ctx.fillStyle=t.body;ctx.beginPath();ctx.ellipse(cx,cy,20,20,0,0,7);ctx.fill();
  clipEllipse(cx,cy,20,20);
  ctx.fillStyle=t.shade;ctx.beginPath();ctx.ellipse(0,-12,17,9,0,0,7);ctx.fill();
  if(t.tex==='dots'){ctx.fillStyle=t.texc;ctx.globalAlpha=.55;[[-10,-12,2.6],[9,-14,3.2],[13,-30,2.2],[-14,-31,1.8],[2,-9,1.8],[-3,-35,1.6]].forEach(([a,b,r])=>{ctx.beginPath();ctx.arc(a,b,r,0,7);ctx.fill();});ctx.globalAlpha=1;}
  if(t.tex==='cracks'){ctx.strokeStyle=t.texc;ctx.lineWidth=1.3;ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(-15,-14);ctx.lineTo(-10,-18);ctx.lineTo(-12,-24);ctx.moveTo(14,-10);ctx.lineTo(10,-15);ctx.lineTo(13,-20);ctx.lineTo(11,-27);ctx.moveTo(-2,-8);ctx.lineTo(1,-12);ctx.stroke();}
  if(t.tex==='facets'){ctx.strokeStyle=t.texc;ctx.lineWidth=.9;ctx.globalAlpha=.7;ctx.beginPath();ctx.moveTo(-20,-23);ctx.lineTo(-4,-12);ctx.lineTo(10,-3);ctx.moveTo(-4,-12);ctx.lineTo(8,-23);ctx.lineTo(20,-23);ctx.moveTo(8,-23);ctx.lineTo(4,-43);ctx.moveTo(-14,-37);ctx.lineTo(-4,-12);ctx.stroke();ctx.globalAlpha=.16;ctx.fillStyle=t.texc;tri(-4,-12,8,-23,-2,-3);ctx.globalAlpha=1;}
  ctx.restore();
  ctx.globalAlpha=.55;ctx.fillStyle=t.hi;ctx.beginPath();ctx.ellipse(-8,-33,6,3.2,-0.5,0,7);ctx.fill();ctx.globalAlpha=1;
  ctx.fillStyle=t.eyeW;ctx.beginPath();ctx.arc(-7.5,-24,5.2,0,7);ctx.arc(7.5,-24,5.2,0,7);ctx.fill();
  ctx.fillStyle=t.pupil;ctx.beginPath();ctx.arc(-9,-23.5,2.5,0,7);ctx.arc(6,-23.5,2.5,0,7);ctx.fill();
  ctx.strokeStyle=t.line;ctx.lineWidth=2;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(-13,-32);ctx.lineTo(-4,-29);ctx.moveTo(13,-32);ctx.lineTo(4,-29);ctx.stroke();
  ctx.beginPath();ctx.moveTo(-8,-12);ctx.lineTo(-4,-15.5);ctx.lineTo(0,-12);ctx.lineTo(4,-15.5);ctx.lineTo(8,-12);ctx.stroke();
  ctx.restore();
}

function drawWorld(level){
 const d=S.dist||0,p=[
 null,
 {sky:'#A9D8EE',horizon:'#C8E7F1',ground:'#86B890',lower:'#6FA283',edge:'#B9DDB0',detail:'#7BAE8A'},
 {sky:'#7FB6A0',horizon:'#B5D5B5',ground:'#477B54',lower:'#315E46',edge:'#A4C99A',detail:'#6B9B69'},
 {sky:'#A9B7C8',horizon:'#D1D8DC',ground:'#747B82',lower:'#555D68',edge:'#D0B98A',detail:'#8B9297'},
 {sky:'#B8D9EA',horizon:'#E8F5FA',ground:'#E9F3F5',lower:'#C6E0EA',edge:'#FFFFFF',detail:'#A9D4E5'},
 {sky:'#11132F',horizon:'#292451',ground:'#35365F',lower:'#202342',edge:'#8C83C9',detail:'#7771A9'}
 ][level]||{sky:'#A9D8EE',horizon:'#C8E7F1',ground:'#86B890',lower:'#6FA283',edge:'#B9DDB0',detail:'#7BAE8A'};
 ctx.fillStyle=p.sky;ctx.fillRect(0,0,W,H);ctx.fillStyle=p.horizon;ctx.fillRect(0,110,W,140);
 if(level===1){ctx.fillStyle='#FFF6D6';ctx.beginPath();ctx.arc(470,62,40,0,7);ctx.fill();mount(d*.05,'#C4D0EA',185,80,1);mount(d*.12,'#A9B9DD',235,70,3);}
 if(level===2){ctx.fillStyle='#F2D99B';ctx.beginPath();ctx.arc(690,60,28,0,7);ctx.fill();for(let i=0;i<13;i++){const x=((i*86-d*.16)%(W+100)+W+100)%(W+100)-50,hh=65+(i%4)*23;ctx.fillStyle=i%2?'#3E704F':'#527F59';ctx.beginPath();ctx.moveTo(x-35,180);ctx.lineTo(x,180-hh);ctx.lineTo(x+35,180);ctx.fill();}for(let i=0;i<8;i++){const x=((i*125-d*.32)%(W+140)+W+140)%(W+140)-70;ctx.fillStyle='#315C42';ctx.fillRect(x-7,90,14,145);ctx.fillStyle='#477B54';ctx.beginPath();ctx.arc(x,94,34,0,7);ctx.arc(x-20,118,27,0,7);ctx.arc(x+21,120,28,0,7);ctx.fill();}}
 if(level===3){ctx.fillStyle='#E7D8B5';ctx.beginPath();ctx.arc(690,65,26,0,7);ctx.fill();for(let i=0;i<10;i++){const x=((i*105-d*.18)%(W+120)+W+120)%(W+120)-60,hh=65+(i%4)*22;ctx.fillStyle=i%2?'#697783':'#818B91';ctx.fillRect(x,190-hh,55,hh);ctx.fillStyle='#596674';ctx.fillRect(x+8,156-hh,12,34);ctx.fillStyle='#A6B0B5';ctx.fillRect(x+16,190-hh+15,8,7);ctx.fillRect(x+34,190-hh+15,8,7);}}
 if(level===4){ctx.fillStyle='#FFFFFF';ctx.beginPath();ctx.arc(680,58,25,0,7);ctx.fill();for(let i=0;i<6;i++){const x=i*175-40;ctx.fillStyle=i%2?'#A9C9DC':'#C5DDE8';ctx.beginPath();ctx.moveTo(x-90,205);ctx.lineTo(x+25,72+(i%3)*24);ctx.lineTo(x+135,205);ctx.closePath();ctx.fill();ctx.fillStyle='#F8FCFD';ctx.beginPath();ctx.moveTo(x+25,72+(i%3)*24);ctx.lineTo(x+3,112+(i%3)*24);ctx.lineTo(x+48,112+(i%3)*24);ctx.closePath();ctx.fill();}}
 if(level===5){for(let i=0;i<90;i++){const x=((i*97-d*.08)%(W+20)+W+20)%(W+20),y=(i*53)%215;ctx.fillStyle=i%4===0?'#F3D98B':'#E8E5FF';ctx.globalAlpha=.45+(i%5)*.1;ctx.beginPath();ctx.arc(x,y,i%7===0?2:1,0,7);ctx.fill();}ctx.globalAlpha=1;ctx.fillStyle='#62559A';ctx.beginPath();ctx.arc(650,95,47,0,7);ctx.fill();ctx.fillStyle='#A88FCB';ctx.beginPath();ctx.arc(635,80,17,0,7);ctx.fill();ctx.strokeStyle='#8C83C9';ctx.lineWidth=7;ctx.globalAlpha=.55;ctx.beginPath();ctx.ellipse(650,95,72,19,-.25,0,7);ctx.stroke();ctx.globalAlpha=1;}
 ctx.fillStyle=p.ground;ctx.beginPath();ctx.moveTo(0,gy(0));ctx.lineTo(W,gy(W));ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();ctx.strokeStyle=p.edge;ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(0,gy(0));ctx.lineTo(W,gy(W));ctx.stroke();ctx.fillStyle=p.lower;ctx.beginPath();ctx.moveTo(0,gy(0)+40);ctx.lineTo(W,gy(W)+40);ctx.lineTo(W,H);ctx.lineTo(0,H);ctx.closePath();ctx.fill();ctx.fillStyle=p.detail;for(let i=0;i<14;i++){const x=((i*80-d*.9)%(W+80)+W+80)%(W+80)-40;ctx.fillRect(x,gy(x)+18+(i%3)*9,22,3);}
}
function drawBg(){if(S.transitionPhase==='dissolve'){ctx.save();ctx.globalAlpha=1;drawWorld(S.worldFrom);ctx.restore();ctx.save();ctx.globalAlpha=Math.max(0,Math.min(1,S.transitionProgress));drawWorld(S.level);ctx.restore();}else drawWorld(S.level||1);}
function drawRock(x,y,w,h){ctx.fillStyle='#3F5A4C';ctx.globalAlpha=.25;ctx.beginPath();ctx.ellipse(x,y+2,w*.7,4,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.fillStyle='#8E93A8';ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.lineTo(x-w*.3,y-h*.65);ctx.lineTo(x,y-h);ctx.lineTo(x+w*.3,y-h*.8);ctx.lineTo(x+w/2,y);ctx.closePath();ctx.fill();ctx.fillStyle='#AAB0C4';ctx.beginPath();ctx.moveTo(x-w*.3,y-h*.65);ctx.lineTo(x,y-h);ctx.lineTo(x+w*.1,y-h*.5);ctx.lineTo(x-w*.2,y-h*.3);ctx.closePath();ctx.fill();}
function drawLog(x,y,w,h){ctx.fillStyle='#3F5A4C';ctx.globalAlpha=.25;ctx.beginPath();ctx.ellipse(x,y+2,w*.6,4,0,0,7);ctx.fill();ctx.globalAlpha=1;ctx.strokeStyle='#8B6B4E';ctx.lineWidth=4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-10,y-14);ctx.lineTo(x-20,y-h);ctx.moveTo(x+4,y-14);ctx.lineTo(x+12,y-h+6);ctx.stroke();ctx.fillStyle='#8B6B4E';ctx.beginPath();ctx.roundRect(x-w/2,y-18,w,18,9);ctx.fill();ctx.fillStyle='#A68465';ctx.fillRect(x-w/2+8,y-18,w-16,5);ctx.fillStyle='#D2AE86';ctx.beginPath();ctx.ellipse(x+w/2-3,y-9,4.5,8,0,0,7);ctx.fill();}
function drawIceberg(x,y,w,h){ctx.fillStyle='rgba(50,91,120,.2)';ctx.beginPath();ctx.ellipse(x,y+2,w*.7,4,0,0,7);ctx.fill();ctx.fillStyle='#79BBD8';ctx.beginPath();ctx.moveTo(x-w/2,y);ctx.lineTo(x-w*.36,y-h*.48);ctx.lineTo(x-w*.12,y-h*.72);ctx.lineTo(x+w*.02,y-h);ctx.lineTo(x+w*.25,y-h*.62);ctx.lineTo(x+w*.42,y-h*.78);ctx.lineTo(x+w/2,y);ctx.closePath();ctx.fill();ctx.fillStyle='#EAF9FF';ctx.beginPath();ctx.moveTo(x-w*.36,y-h*.48);ctx.lineTo(x-w*.12,y-h*.72);ctx.lineTo(x+w*.02,y-h);ctx.lineTo(x+w*.12,y-h*.52);ctx.lineTo(x-w*.08,y-h*.39);ctx.closePath();ctx.fill();}
function drawFrozenLog(x,y,w,h){ctx.fillStyle='rgba(50,91,120,.2)';ctx.beginPath();ctx.ellipse(x,y+2,w*.6,4,0,0,7);ctx.fill();ctx.strokeStyle='#B8E8F6';ctx.lineWidth=5;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x-10,y-14);ctx.lineTo(x-20,y-h);ctx.moveTo(x+4,y-14);ctx.lineTo(x+12,y-h+6);ctx.stroke();ctx.fillStyle='#729BB1';ctx.beginPath();ctx.roundRect(x-w/2,y-18,w,18,9);ctx.fill();ctx.fillStyle='#D9F5FC';ctx.fillRect(x-w/2+8,y-18,w-16,5);ctx.fillStyle='#A9D7E8';ctx.beginPath();ctx.ellipse(x+w/2-3,y-9,4.5,8,0,0,7);ctx.fill();}
function drawAsteroid(x,y,w,h){ctx.fillStyle='rgba(18,20,48,.35)';ctx.beginPath();ctx.ellipse(x,y+2,w*.7,4,0,0,7);ctx.fill();ctx.fillStyle='#70658D';ctx.beginPath();ctx.moveTo(x-w/2,y-h*.12);ctx.lineTo(x-w*.34,y-h*.72);ctx.lineTo(x-w*.02,y-h);ctx.lineTo(x+w*.31,y-h*.82);ctx.lineTo(x+w/2,y-h*.25);ctx.lineTo(x+w*.24,y);ctx.lineTo(x-w*.28,y);ctx.closePath();ctx.fill();ctx.fillStyle='#A99AC7';ctx.beginPath();ctx.moveTo(x-w*.34,y-h*.72);ctx.lineTo(x-w*.02,y-h);ctx.lineTo(x+w*.12,y-h*.54);ctx.lineTo(x-w*.08,y-h*.36);ctx.closePath();ctx.fill();ctx.fillStyle='#40395F';ctx.beginPath();ctx.arc(x-w*.2,y-h*.45,Math.max(2,w*.08),0,7);ctx.arc(x+w*.22,y-h*.28,Math.max(2,w*.06),0,7);ctx.fill();}
function drawComet(x,y,w,h){ctx.fillStyle='rgba(18,20,48,.35)';ctx.beginPath();ctx.ellipse(x,y+2,w*.65,4,0,0,7);ctx.fill();ctx.fillStyle='#D98B67';ctx.beginPath();ctx.moveTo(x-w*.5,y-h*.55);ctx.lineTo(x-w*.16,y-h*.35);ctx.lineTo(x+w*.12,y-h*.78);ctx.lineTo(x+w*.5,y-h*.42);ctx.lineTo(x+w*.43,y-h*.1);ctx.lineTo(x+w*.08,y);ctx.lineTo(x-w*.3,y-h*.08);ctx.closePath();ctx.fill();ctx.strokeStyle='#F4C58A';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(x-w*.35,y-h*.5);ctx.lineTo(x-w*.05,y-h*.4);ctx.lineTo(x+w*.1,y-h*.72);ctx.stroke();ctx.fillStyle='#F4D4A4';ctx.beginPath();ctx.arc(x+w*.22,y-h*.38,Math.max(3,h*.13),0,7);ctx.fill();}
function drawCoin(x,y,gold){
  ctx.fillStyle=gold?'rgba(255,200,60,.45)':'rgba(255,233,168,.6)';ctx.beginPath();ctx.arc(x,y,gold?24:20,0,7);ctx.fill();
  ctx.fillStyle=gold?'#FFB300':'#F3C74F';ctx.beginPath();ctx.arc(x,y,14,0,7);ctx.fill();
  ctx.strokeStyle=gold?'#D98200':'#E0A92E';ctx.lineWidth=3;ctx.stroke();ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,8,0,7);ctx.stroke();
  ctx.strokeStyle='#FFF3C4';ctx.lineWidth=2.5;ctx.beginPath();ctx.arc(x,y,10,3.6,4.6);ctx.stroke();}
function drawStar(x,y){ctx.fillStyle='rgba(255,75,92,.22)';ctx.beginPath();ctx.arc(x,y,20,0,7);ctx.fill();ctx.fillStyle='#E84B5B';ctx.strokeStyle='#A9233B';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?7:15;ctx.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r);}ctx.closePath();ctx.fill();ctx.stroke();}
function pill(x,y,t,col){ctx.font='12px system-ui,sans-serif';const w=ctx.measureText(t).width+28;ctx.fillStyle='rgba(255,255,255,.65)';ctx.beginPath();ctx.roundRect(x,y,w,22,11);ctx.fill();ctx.fillStyle=col;ctx.beginPath();ctx.arc(x+12,y+11,5,0,7);ctx.fill();ctx.fillStyle='#3E3552';ctx.textBaseline='middle';ctx.fillText(t,x+22,y+12);return w;}
function render(){
  drawBg();
  for(const it of items){
    if(it.gone||it.taken)continue;
    if(it.coin){if(it.x===undefined)continue;(it.star?drawStar(it.x,it.y):drawCoin(it.x,it.y,it.gold));continue;}
    const sx=PX+(it.wx-S.dist),y=gy(sx);if(sx>W+80||sx<-80)continue;
    if(it.k==='r'){if(S.level===4)drawIceberg(sx,y,it.w,it.h);else if(S.level===5)drawAsteroid(sx,y,it.w,it.h);else drawRock(sx,y,it.w,it.h);}else if(it.k==='l'){if(S.level===4)drawFrozenLog(sx,y,it.w,it.h);else if(S.level===5)drawComet(sx,y,it.w,it.h);else drawLog(sx,y,it.w,it.h);}else if(it.k==='alligator')drawAlligator(sx,y,it.w,it.h,it.theme);else if(it.k==='cattle')drawCattle(sx,y,it.w,it.h,it.theme);else if(it.k==='toucan')drawToucan(sx,y-115,it.w,it.h,it.theme);else drawEnemy(sx,y-(Math.sin(S.t*4+it.bob)*10),it.w,it.h,it.theme);
  }
  if((S.transitionPhase==='pre'||S.t<(S.musicLabelUntil||0))&&S.currentMusicName){
    const label='♪ '+S.currentMusicName;ctx.save();ctx.font='13px system-ui,sans-serif';const tw=ctx.measureText(label).width,w=tw+24,x=W-14-w,y=14;
    ctx.fillStyle='rgba(25,22,55,.78)';ctx.beginPath();ctx.roundRect(x,y,w,28,14);ctx.fill();
    ctx.fillStyle='#F5EFE0';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,x+w/2,y+14);ctx.restore();
  }
  const gyP=gy(PX),s=S0;
  ctx.fillStyle='rgba(62,53,82,.2)';ctx.beginPath();ctx.ellipse(PX,gyP+4,40/(1+S.z/150),6/(1+S.z/150),0,0,7);ctx.fill();
  const img=imgs[S.face>0?'triste':'feliz'];
  if(img){
    ctx.save();
    if(S.invuln>0&&Math.floor(S.t*14)%2)ctx.globalAlpha=.45;
    ctx.translate(PX,gyP-20-S.z-86*s);ctx.rotate(Math.atan(groundSlope)*0.6+(S.spin>0?(1-S.spin/0.34)*Math.PI*2:0));
    if(S.morteGray)ctx.filter='grayscale(1)';
    ctx.drawImage(img,-120*s,-116*s,240*s,240*s);ctx.filter='none';ctx.restore();
  }
  if(S.sacerAura>0){ctx.strokeStyle='#6CC38A';ctx.lineWidth=5;ctx.globalAlpha=Math.min(1,S.sacerAura/0.25);ctx.beginPath();ctx.arc(PX,gyP-67-S.z,49,0,7);ctx.stroke();ctx.globalAlpha=1;}
  if(P.lua){const px=PX,py=gyP-67-S.z;const gr=ctx.createRadialGradient(px,py,110,px,py,330);gr.addColorStop(0,'rgba(20,18,43,0)');gr.addColorStop(1,'rgba(20,18,43,.82)');ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);}
  if(S.flash>0){ctx.fillStyle='rgba(255,255,255,'+Math.min(.85,S.flash*3)+')';ctx.fillRect(0,0,W,H);}
  $('tb').style.display='none';
  if(S.hudVisible){
  let x=14;const activeCards=cards.filter(c=>P[c.id]);activeCards.forEach((c,index)=>{
    if(c.id==='sacer'&&S.sacerCooldown>0){
      ctx.font='12px system-ui,sans-serif';const w=ctx.measureText(c.nome).width+28,h=22;
      ctx.fillStyle='rgba(255,255,255,.65)';ctx.beginPath();ctx.roundRect(x,14,w,h,11);ctx.fill();
      ctx.save();ctx.beginPath();ctx.roundRect(x,14,w,h,11);ctx.clip();
      ctx.fillStyle=c.cor;ctx.fillRect(x,14,w*(1-S.sacerCooldown/10),h);ctx.restore();
      x+=w+6;
    }else{const pw=pill(x,14,c.nome,c.cor);x+=pw+6;}
  });
  const towerButton=$('tb');
  if(P.torre&&state==='play'&&!S.morteGray&&(S.torreCharges||0)>0){
    towerButton.style.display='flex';
    $('tbCount').textContent=S.torreCharges>1?'x'+S.torreCharges:'';
    towerButton.setAttribute('aria-label','Ativar poder da Torre. Raios disponíveis: '+S.torreCharges);
    towerButton.title='Ativar poder da Torre ('+S.torreCharges+')';
  }else{towerButton.style.display='none';$('tbCount').textContent='';}

  const lives=[];if(P.forca)for(let i=0;i<3;i++)lives.push('#F28C28');else lives.push('#F28C28');if(P.imper)lives.push('#F28FB1');
  if(S.morteGray){lives.length=0;lives.push('#9A9A9A');}
  let remaining=Math.max(0,S.lives);const ly=49; lives.forEach((color,i)=>{const cx=22+i*23,fill=Math.max(0,Math.min(1,remaining));ctx.beginPath();ctx.arc(cx,ly,7,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,.22)';ctx.fill();if(fill>0){ctx.save();ctx.beginPath();ctx.arc(cx,ly,7,0,Math.PI*2);ctx.clip();ctx.fillStyle=color;if(fill>=1)ctx.fillRect(cx-8,ly-8,16,16);else ctx.fillRect(cx-8,ly-8,8,16);ctx.restore();}ctx.strokeStyle=color;ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(cx,ly,7,0,Math.PI*2);ctx.stroke();remaining-=1;});
  }

}
function loop(now){
  const rdt=Math.min(.033,(now-last)/1000);last=now;
  if(state==='play'||state==='intro'){update(rdt);render();}
  requestAnimationFrame(loop);
}
S={dist:0,z:0,t:0,score:0,coins:0,face:0,invuln:0,slowE:2};
requestAnimationFrame(loop);
if(testMode){cards=drawCards();loadImgs().then(()=>startRun());}
</script>
</body>
</html>

- [x] Correção adicional na Beta v1.70: a interpretação selecionada (Gemini ou fallback JSON) e sua origem (`ia`/`json`) são anexadas à partida antes do envio para a planilha, preservando a exibição no ranking.
