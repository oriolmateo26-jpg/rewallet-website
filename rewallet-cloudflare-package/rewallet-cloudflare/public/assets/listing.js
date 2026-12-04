
(async()=>{
 const articles=await fetch('/articles.json').then(r=>r.json()).catch(()=>[]);
 const category=window.PAGE_CATEGORY;
 const target=category?document.querySelector('#categoryArticles'):document.querySelector('#allArticles');
 if(target){const render=()=>{let list=articles;if(category)list=list.filter(a=>a.category===category);const q=(document.querySelector('#articleSearch')?.value||'').toLowerCase();const c=document.querySelector('#articleCategory')?.value||'';list=list.filter(a=>(!q||(a.title+' '+a.summary).toLowerCase().includes(q))&&(!c||a.category===c));target.innerHTML=list.map(a=>`<article class="article-card"><div class="meta">${a.category_name} · ${a.date}</div><h2><a href="/articles/${a.slug}/">${a.title}</a></h2><p>${a.summary}</p><a class="arrow" href="/articles/${a.slug}/">Read article →</a></article>`).join('')||'<div class="empty">No articles match your search.</div>';};render();document.querySelector('#articleSearch')?.addEventListener('input',render);document.querySelector('#articleCategory')?.addEventListener('change',render);}
 const latest=document.querySelector('#latestArticles');if(latest)latest.innerHTML=articles.slice(0,3).map(a=>`<a class="card" href="/articles/${a.slug}/"><div class="eyebrow">${a.category_name}</div><h3>${a.title}</h3><p>${a.summary}</p><span class="arrow">Read article →</span></a>`).join('');
})();
