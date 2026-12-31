/* ============================================================
   動画の一覧（トップページと町のページで共通）
   新しい動画ができたら、ここに1行足すだけでOK。
   yt = YouTubeのURLの「shorts/」のあとの文字列
   ============================================================ */
const VIDEOS={
  start:{yt:"-_tzVJRJ47w",s:"1万人の町｜はじまり",t:"「いつか、ゆっくり暮らしたい」そのいつかって、いつ？"},
  t00:  {yt:"sNW_7bsz4Tg",s:"1万人の町 #00",t:"100年前の予言・週15時間の労働"},
  t01:  {yt:"_LkQZpI1Slg",s:"1万人の町 #01",t:"にんじんの値段のしくみ"},
  n01:  {yt:"DUSKXMxYH4s",s:"1万人の町 N01",t:"1万人分のにんじん"},
  t02:  {yt:"TH7E-p-n-N0",s:"1万人の町 #02",t:"米・野菜をつくる"},
  t021: {yt:"-VuKz7qUIac",s:"1万人の町 #02-1",t:"種・苗の研究"},
  t022: {yt:"pvAdI1vHloM",s:"1万人の町 #02-2",t:"肥料・土づくり"},
  t03:  {yt:"BWdqsAGbfFI",s:"1万人の町 #03",t:"町の人の一週間"},
  t05:  {yt:"Ooaik8uhe_Q",s:"1万人の町 #05",t:"1万人の水道、何人で支えられる？"},
  s01:  {yt:"3mN39iVNvAk",s:"未来の学校 #01",t:"自分の「好き」に出会える学校があったら？"},
  s02:  {yt:"cc_8xMsmfy0",s:"未来の学校 #02",t:"これ、学校で教えてほしかった！"},
  s03:  {yt:"xR729NoY7kQ",s:"未来の学校 #03",t:"16歳から、自分で学び方を選べる学校。"},
  s04:  {yt:"cfytBmkcLuw",s:"未来の学校 #04",t:"Tシャツ1枚で、いくつの勉強ができる？"},
  w03:  {yt:"-778hWINgvc",s:"WHAT IF? #03",t:"もっと、いろんな人生を生きられたら？"},
  w07:  {yt:"MzEah3XrMrA",s:"WHAT IF? #07",t:"不安が消えたら、何をする？"},
  o08:  {yt:"NfkisN7T6zs",s:"WHAT IF? #01",t:"当たり前って、なんで？"},
  /* Instagram のリール（YouTube では限定公開） */
  r01:  {yt:"RJkeg_smMHI",s:"リール",t:"1時間ならできる。でも、8時間だったら？"},
  r02:  {yt:"Mse5RrkuPnw",s:"リール",t:"ちゃんとしたものほど、高い！"},
  r03:  {yt:"nftHe_lBqjc",s:"リール",t:"起こされる朝、起きる朝"},
  r04:  {yt:"eFqmmos2_aI",s:"リール",t:"地球が良くなるって、どういうこと？"},
  /* 横長動画から作ったショート */
  h01:  {yt:"l5Z7JLjtcVQ",s:"ショート",t:"好きな仕事を、給料であきらめたこと、ある？"},
  h02:  {yt:"MeQQhOGmPZ4",s:"ショート",t:"便利になったのに、なんでこんなに忙しいんだろう？"},
  h03:  {yt:"66zPfId9XGg",s:"ショート",t:"選挙に行っても、どうせ何も変わらない？"},
  h04:  {yt:"2blVmDAuDgE",s:"ショート",t:"人生って、もっと自由なものであっていいと思う"},
  h05:  {yt:"mSy8lNvISMg",s:"ショート",t:"お金がないと、何もできない？"},
  h06:  {yt:"AxwiswUjuvo",s:"ショート",t:"今の仕組みの中で、がんばり続けなくて、よくない？"},
  /* 横長の動画（wide:1 をつけると横長で再生） */
  y02:  {yt:"HM6vA-NiwiM",s:"横長の動画",t:"社会の形は、わたしたちで変えられる？",wide:1}
};
/* 町づくりを最初から順番に見る順番 */
const TOWN_ORDER=["start","t00","t01","n01","t02","t021","t022","t03","t05"];

/* ---------- ここから下は表示のしくみ（ふだんは触らなくてOK） ---------- */
const vThumb=id=>`https://i.ytimg.com/vi/${VIDEOS[id].yt}/hqdefault.jpg`;
/* 大きい表紙（押すとその場で再生） */
function vBig(id){const v=VIDEOS[id];if(!v)return"";
  return `<button class="vbig" data-v="${id}" aria-label="動画を再生：${v.t}"><img src="${vThumb(id)}" alt="" loading="lazy" onerror="this.style.opacity=0"><span class="vplay">▶</span><span class="vcap"><small>${v.s}</small>${v.t}</span></button>`}
/* 小さい行（押すとその場で再生） */
function vRow(id,n){const v=VIDEOS[id];if(!v)return"";
  return `<button class="vrow" data-v="${id}"><span class="vth"><img src="${vThumb(id)}" alt="" loading="lazy" onerror="this.style.opacity=0"></span><span class="vtx"><small>${n?n+"　":""}${v.s}</small><b>${v.t}</b></span><span class="vgo">▶</span></button>`}
/* 計測（GoatCounter）：どのボタンが押されたか */
function gcEvent(path,title){try{if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path,title:title||path,event:true})}catch(e){}}
/* 再生中の動画を止める（パネルを閉じるときなど） */
function vStopAll(root){(root||document).querySelectorAll(".vplayer").forEach(p=>{p.outerHTML=p.dataset.orig})}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-v]");if(!b)return;
  const id=b.dataset.v,v=VIDEOS[id];if(!v)return;
  vStopAll();
  const wrap=document.createElement("div");wrap.className="vplayer";wrap.dataset.orig=b.outerHTML;
  wrap.innerHTML=`<div class="vframe${v.wide?" wide":""}"><iframe src="https://www.youtube-nocookie.com/embed/${v.yt}?autoplay=1&playsinline=1&rel=0" title="${v.t}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div><div class="vmeta"><small>${v.s}</small><b>${v.t}</b><a href="https://youtube.com/${v.wide?"watch?v=":"shorts/"}${v.yt}" target="_blank" rel="noopener">YouTubeで開く ↗</a></div>`;
  b.replaceWith(wrap);
  gcEvent("video-"+id,"動画：" + v.t);
});
/* 見た目 */
(()=>{const s=document.createElement("style");s.textContent=`
.vbig{position:relative;display:block;width:100%;max-width:260px;aspect-ratio:9/16;margin:0 auto;border:0;padding:0;border-radius:18px;overflow:hidden;background:#1f2a33;cursor:pointer;font:inherit;color:#fff;text-align:left;box-shadow:0 8px 24px rgba(40,30,20,.18)}
.vbig img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.vbig::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(0,0,0,0) 45%,rgba(0,0,0,.72))}
.vbig .vplay{position:absolute;z-index:1;left:50%;top:44%;transform:translate(-50%,-50%);width:58px;height:58px;border-radius:50%;background:rgba(255,255,255,.94);color:#e0684b;display:grid;place-items:center;font-size:22px;padding-left:4px}
.vbig .vcap{position:absolute;z-index:1;left:14px;right:14px;bottom:14px;font-family:"Kiwi Maru",serif;font-size:16px;line-height:1.45}
.vbig small,.vrow small,.vmeta small{display:block;font-family:"Zen Maru Gothic",sans-serif;font-size:11px;letter-spacing:.06em;opacity:.85}
.vrow{display:flex;align-items:center;gap:12px;width:100%;background:#fff;border:1px solid #e0d3bc;border-radius:14px;padding:8px 12px 8px 8px;margin:0 0 8px;cursor:pointer;font:inherit;color:inherit;text-align:left}
.vrow:hover{border-color:#c9b89a}
.vth{flex:none;width:46px;aspect-ratio:9/16;border-radius:8px;overflow:hidden;background:#1f2a33}
.vth img{width:100%;height:100%;object-fit:cover;display:block}
.vtx{flex:1;min-width:0}.vtx small{color:#6c604f;opacity:1}
.vtx b{display:block;font-weight:700;font-size:14px;line-height:1.5}
.vgo{flex:none;width:30px;height:30px;border-radius:50%;background:#e0684b;color:#fff;display:grid;place-items:center;font-size:12px;padding-left:2px}
.vplayer{margin:0 0 12px}
.vframe{width:100%;max-width:300px;aspect-ratio:9/16;margin:0 auto;border-radius:16px;overflow:hidden;background:#000}
.vframe.wide{max-width:none;aspect-ratio:16/9}
.vframe iframe{width:100%;height:100%;border:0;display:block}
.vmeta{max-width:300px;margin:8px auto 0;font-size:14px;line-height:1.5}
.vmeta small{color:#6c604f;opacity:1}
.vmeta a{display:inline-block;margin-top:4px;font-size:12px;color:#6c604f}
`;document.head.appendChild(s)})();
