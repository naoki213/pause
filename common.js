{
const pages=[["index.html","トップ"],["concept.html","コンセプト・施設"],["training.html","トレーニング・料金"],["cafe.html","カフェ"],["first.html","初めての方へ"]];
const here=(location.pathname.split('/').pop()||'index.html');
const logo=`<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="17" fill="#f8e6e2"/><path d="M11 11v14M25 11v14M8 14v8M28 14v8M11 18h14" stroke="#d9807a" stroke-width="2.6" stroke-linecap="round"/></svg>`;
const hd=document.getElementById('hd'),ft=document.getElementById('ft');
if(hd){hd.className='hd';hd.innerHTML=`<div class="in"><a class="logo" href="index.html" aria-label="pause トップへ">${logo}<span><b>pause</b><small>女性専用パーソナルジム＆カフェ</small></span></a><button class="menu" id="menu" aria-expanded="false" aria-controls="nav" aria-label="メニューを開く"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button><nav class="nav" id="nav">${pages.slice(1).map(([h,t])=>`<a href="${h}"${h===here?' aria-current="page"':''}>${t}</a>`).join('')}<a class="btn" href="contact.html"${here==='contact.html'?' aria-current="page"':''}>体験予約・お問い合わせ</a></nav></div>`;
const m=document.getElementById('menu'),n=document.getElementById('nav');
m.addEventListener('click',()=>{const o=n.classList.toggle('open');m.setAttribute('aria-expanded',o);});}
if(ft){ft.className='ft';ft.innerHTML=`<div class="wrap"><div><b>pause</b><p>女性専用パーソナルジム＆カフェ<br>ジム 9:00–21:00（最終受付 20:00）<br>カフェ 10:00–19:00／定休日 水曜日</p></div><nav aria-label="フッター">${pages.map(([h,t])=>`<a href="${h}">${t}</a>`).join('')}<a href="contact.html">体験予約・お問い合わせ</a></nav><small>Photos: <a href="https://unsplash.com/" style="text-decoration:underline">Unsplash</a>　／　このサイトはポートフォリオ用のデモです。店名・料金・住所などはすべてサンプルです。　© pause (sample)</small></div>`;}
}
