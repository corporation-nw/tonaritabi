/* おたがいさま：登録者カード・詳細画面の共通部品（index.html と find.html で使う） */
window.OTG=(()=>{
  const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  // 年代（members.json の age：20/30/40/50/60。60は「60代以上」。無ければ出さない）
  const AGES=[20,30,40,50,60];
  const ageLabel=(a,zh)=>a>=60?(zh?"60歲以上":"60代以上"):(zh?a+"多歲":a+"代");
  const ageJa=m=>AGES.includes(m.age)?"・"+ageLabel(m.age,false):"";
  const ageZh=m=>AGES.includes(m.age)?"・"+ageLabel(m.age,true):"";
  // 星座（members.json の zodiac は日本語名）
  const ZJ=["おひつじ座","おうし座","ふたご座","かに座","しし座","おとめ座","てんびん座","さそり座","いて座","やぎ座","みずがめ座","うお座"];
  const ZZ=["牡羊座","金牛座","雙子座","巨蟹座","獅子座","處女座","天秤座","天蠍座","射手座","摩羯座","水瓶座","雙魚座"];
  const ZS="♈♉♊♋♌♍♎♏♐♑♒♓";
  // くわしいプロフィール（2つ目のフォーム「プロフィールをくわしく」の内容。無い項目は出さない）
  const extra=m=>{
    const tags=l=>(l||[]).map(x=>`<span>${esc(x)}</span>`).join("");
    const zi=ZJ.indexOf(m.zodiac);
    const tiles=[m.mbti?`<div><b>${esc(m.mbti)}</b><small>MBTI</small></div>`:"",
      zi>=0?`<div><b>${ZS[zi]}\uFE0E</b><small><span class="ja">${ZJ[zi]}</span><span class="zh" lang="zh-Hant">${ZZ[zi]}</span></small></div>`:"",
      m.blood?`<div><b>${esc(m.blood)}</b><small><span class="ja">血液型</span><span class="zh" lang="zh-Hant">血型</span></small></div>`:""].join("");
    const tw=m.country==="tw";
    let h="";
    if(tiles) h+=`<div class="tiles">${tiles}</div>`;
    if((m.hobby_ja||[]).length) h+=`<h4 class="ja">趣味・好きなもの</h4><h4 class="zh" lang="zh-Hant">興趣・喜歡的東西</h4><div class="tags ja">${tags(m.hobby_ja)}</div><div class="tags zh" lang="zh-Hant">${tags(m.hobby_zh)}</div>`;
    if((m.go_ja||[]).length) h+=`<h4 class="ja">${tw?"日本":"台湾"}で行ってみたい場所</h4><h4 class="zh" lang="zh-Hant">在${tw?"日本":"台灣"}想去的地方</h4><div class="tags go ja">${tags(m.go_ja)}</div><div class="tags go zh" lang="zh-Hant">${tags(m.go_zh)}</div>`;
    const facts=(z)=>[m["home_"+z]?(z==="ja"?"地元：":"家鄉：")+esc(m["home_"+z]):"", m["job_"+z]?(z==="ja"?"仕事：":"職業：")+esc(m["job_"+z]):""].filter(Boolean).join("　");
    if(facts("ja")) h+=`<p class="facts ja">${facts("ja")}</p><p class="facts zh" lang="zh-Hant">${facts("zh")}</p>`;
    return h;
  };
  const ask=t=>"https://line.me/R/oaMessage/%40689irgyd/?"+encodeURIComponent(t);
  const askBtns=m=>`<a class="ask ja" href="${ask("【おたがいさま 申請】"+m.name+"さんに会ってみたいです。")}" target="_blank" rel="noopener">この人に会いたい</a><a class="ask zh" lang="zh-Hant" href="${ask("【おたがいさま 申請】我想認識 "+m.name+"。")}" target="_blank" rel="noopener">想認識這位朋友</a>`;
  // 性格（登録フォームの5つの質問。1〜5）
  const AX=[["talk","初対面の人と話すのは？","聞き上手","話し好き","和初次見面的人相處時？","善於傾聽","喜歡聊天"],
            ["plan","旅の予定の立て方は？","きっちり計画","気の向くまま","旅行時怎麼安排行程？","仔細規劃","隨興而行"],
            ["time","活動しやすい時間帯は？","朝型","夜型","比較喜歡在什麼時段活動？","早起型","夜貓型"],
            ["curious","行きたい場所は？","定番を楽しむ","ディープに攻める","想去什麼樣的地方？","經典景點","深度探索"],
            ["pace","旅のペースは？","のんびり","アクティブ","旅行的步調是？","悠閒","活力充沛"]];
  const detail=m=>{
    const tw=m.country==="tw", p=m.p||{};
    const likes=(l)=>(l||[]).map(x=>`<span>${esc(x)}</span>`).join("");
    const ax=AX.filter(a=>p[a[0]]>=1&&p[a[0]]<=5);
    const chips=(z)=>ax.filter(a=>p[a[0]]!==3).map(a=>`<span>${esc(p[a[0]]<3?a[z?5:2]:a[z?6:3])}</span>`).join("");
    const rows=ax.map(a=>{const v=p[a[0]]; return `<div class="ax"><p class="q ja">${a[1]}</p><p class="q zh" lang="zh-Hant">${a[4]}</p>
      <div class="row ja"><span class="${v<3?"on":""}">${a[2]}</span><span class="dots" role="img" aria-label="5段階の${v}">${[1,2,3,4,5].map(n=>`<i class="${n===v?"v":""}"></i>`).join("")}</span><span class="${v>3?"on":""}">${a[3]}</span></div>
      <div class="row zh" lang="zh-Hant"><span class="${v<3?"on":""}">${a[5]}</span><span class="dots" role="img" aria-label="${v}/5">${[1,2,3,4,5].map(n=>`<i class="${n===v?"v":""}"></i>`).join("")}</span><span class="${v>3?"on":""}">${a[6]}</span></div></div>`;}).join("");
    return `<img src="${esc(m.photo)}" alt="${esc(m.name)}"><div class="b mem" style="border:0;cursor:auto;transform:none;box-shadow:none;background:none"><div class="t" style="padding:0">
      <div class="who"><span class="mark ${tw?"u":"s"}">${tw?"梅":"桜"}</span><span class="nm">${esc(m.name)}</span><span class="area ja">${esc(m.area_ja)}${ageJa(m)}</span><span class="area zh" lang="zh-Hant">${esc(m.area_zh)}${ageZh(m)}</span>${m.staff?'<span class="staff ja">運営スタッフ</span><span class="staff zh" lang="zh-Hant">營運團隊</span>':""}</div>
      <div class="likes ja">${likes(m.likes_ja)}</div><div class="likes zh" lang="zh-Hant">${likes(m.likes_zh)}</div>
      <q class="ja">${esc(m.say_ja)}</q><q class="zh" lang="zh-Hant">${esc(m.say_zh)}</q>
      ${ax.length?`<h4 class="ja">性格・旅のスタイル</h4><h4 class="zh" lang="zh-Hant">個性與旅行風格</h4>
      <div class="chips ja">${chips(0)}</div><div class="chips zh" lang="zh-Hant">${chips(1)}</div>${rows}
      <p class="pnote ja">※ 登録フォームで本人が答えた内容です。</p><p class="pnote zh" lang="zh-Hant">※ 以上為本人在登記表單中的回答。</p>`:""}
      ${extra(m)}
      <div class="acts" style="margin-top:22px">${askBtns(m)}</div></div></div>`;
  };
  const card=(m,i,extra="")=>{
      const tw=m.country==="tw";
      const mark=`<span class="mark ${tw?"u":"s"}">${tw?"梅":"桜"}</span>`;
      const likes=(l)=>(l||[]).map(x=>`<span>${esc(x)}</span>`).join("");
      return `<article class="mem" data-i="${i}" tabindex="0">${extra}<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy">
        <div class="t"><div class="who">${mark}<span class="nm">${esc(m.name)}</span><span class="area ja">${esc(m.area_ja)}${ageJa(m)}</span><span class="area zh" lang="zh-Hant">${esc(m.area_zh)}${ageZh(m)}</span>${m.staff?'<span class="staff ja">運営スタッフ</span><span class="staff zh" lang="zh-Hant">營運團隊</span>':""}</div>
        <div class="likes ja">${likes(m.likes_ja)}</div><div class="likes zh" lang="zh-Hant">${likes(m.likes_zh)}</div>
        <q class="ja">${esc(m.say_ja)}</q><q class="zh" lang="zh-Hant">${esc(m.say_zh)}</q>
        <div class="acts">${askBtns(m)}${(m.p||m.hobby_ja||m.mbti)?'<button type="button" class="more ja">プロフィールを見る</button><button type="button" class="more zh" lang="zh-Hant">看個人資料</button>':""}</div></div></article>`;
  };
  const load=()=>fetch("members.json",{cache:"no-cache"}).then(r=>r.ok?r.json():[]).then(l=>(Array.isArray(l)?l:[]).filter(m=>m&&m.name&&m.photo)).catch(()=>[]);
  // グリッドのカードを押すと詳細画面を開く。getList() は今グリッドに出ている順の配列
  const bindGrid=(grid,getList)=>{
    const dlg=document.getElementById("memDlg"), body=document.getElementById("memBody");
    const open=i=>{const m=getList()[i]; if(!m) return; body.innerHTML=detail(m); dlg.showModal(); dlg.scrollTop=0;};
    grid.addEventListener("click",e=>{ if(e.target.closest("a")) return; const c=e.target.closest(".mem"); if(c) open(+c.dataset.i); });
    grid.addEventListener("keydown",e=>{ if((e.key==="Enter"||e.key===" ")&&e.target.classList.contains("mem")){e.preventDefault(); open(+e.target.dataset.i);} });
    dlg.querySelector(".x").addEventListener("click",()=>dlg.close());
    dlg.addEventListener("click",e=>{ if(e.target===dlg) dlg.close(); });
  };
  return {AGES,ageLabel,esc,ask,askBtns,AX,detail,card,load,bindGrid};
})();
