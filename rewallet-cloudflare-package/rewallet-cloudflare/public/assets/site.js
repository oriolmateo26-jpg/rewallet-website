
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const API='/api';
function esc(s=''){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function header(active=''){return `<div class="topbar"><div class="wrap"><span>Independent cybersecurity & digital investigations</span><span>Authorised work • Evidence-led methods • Clear scope</span></div></div><header class="header"><div class="wrap nav"><a class="brand" href="/"><span class="brand-mark">R</span><span>REWALLET</span></a><button class="menu-btn" aria-label="Open menu" onclick="document.querySelector('.navlinks').classList.toggle('open')">☰</button><nav class="navlinks">${[['/','Home'],['/blog/','Blog'],['/private-investigator/','Private Investigator'],['/hire-a-hacker/','Hire A Hacker'],['/services/','Services'],['/news/','News']].map(([u,t])=>`<a class="${active===t?'active':''}" href="${u}">${t}</a>`).join('')}</nav><a class="btn small" href="/contact/">Request an assessment</a></div></header>`}
function footer(){return `<footer class="footer"><div class="wrap"><div class="footer-grid"><div><a class="brand" href="/"><span class="brand-mark">R</span><span>REWALLET</span></a><p>Independent security testing, digital forensics and investigative consultancy. All work is subject to lawful authority, written scope and realistic expectations.</p><a href="/contact/">Start an enquiry →</a></div><div><h4>Services</h4><a href="/services/#crypto">Cryptocurrency Recovery & Tracing</a><a href="/services/#testing">Vulnerability Assessment & Penetration Testing</a><a href="/services/#web">Web Application Security</a><a href="/services/#forensics">Forensics & Incident Response</a><a href="/services/#consulting">Threat Modelling & Consulting</a></div><div><h4>Quick links</h4><a href="/private-investigator/">Private Investigator</a><a href="/hire-a-hacker/">Hire A Hacker</a><a href="/asset-tracing/">Asset Tracing</a><a href="/crypto-investigations/">Crypto Investigations</a><a href="/news/">News</a><a href="/blog/">Blog</a></div><div><h4>Support</h4><a href="/support/">Help / Support</a><a href="/terms/">Terms & Conditions</a><a href="/privacy/">Privacy Policy</a><a href="/contact/">Contact us</a><p>+44 7928 388124<br><a href="mailto:support@cybernoxsecurity.com">support@cybernoxsecurity.com</a></p></div></div><div class="footer-bottom"><span>© 2026 Rewallet. All rights reserved.</span><span class="cybernox">Security consultancy contact: Cyber Nox Grey Hat Security · <a href="https://cybernoxsecurity.com/" target="_blank" rel="noopener">cybernoxsecurity.com</a></span></div><p class="notice">Rewallet is an independent project name used for this demonstration website and is not affiliated with or endorsed by the existing ReWallet website or business. Verify naming and trademark rights before public launch.</p></div></footer><a class="float whatsapp" href="https://wa.me/447928388124" target="_blank" rel="noopener" aria-label="WhatsApp">WA</a><button class="float chat-launch" id="chatLaunch" aria-label="Open AI support chat">✦</button><section class="chat-panel" id="chatPanel"><div class="chat-head"><strong>Rewallet support</strong><button id="chatClose" aria-label="Close chat">×</button></div><div class="chat-log" id="chatLog"><div class="bubble">Hello. We can help with authorised security testing, digital forensics, incident response and lawful tracing enquiries. Please do not share passwords, seed phrases, private keys or verification codes.</div></div><form class="chat-send" id="chatForm"><input id="chatInput" placeholder="Type your question…" maxlength="1200" required><button class="btn small">Send</button></form></section>`}
function layout(content,active=''){return `${header(active)}${content}${footer()}`}
function card(icon,title,desc,href){return `<a class="card" href="${href}"><div class="card-icon">${icon}</div><h3>${title}</h3><p>${desc}</p><span class="arrow">Explore service →</span></a>`}
function articleCard(a){return `<article class="article-card"><div class="meta">${esc(a.category_name)} · ${esc(a.date)}</div><h2><a href="/articles/${a.slug}/">${esc(a.title)}</a></h2><p>${esc(a.summary)}</p><a class="arrow" href="/articles/${a.slug}/">Read article →</a></article>`}
async function initChat(){
 const panel=$('#chatPanel'),launch=$('#chatLaunch'); if(!panel||!launch)return;
 launch.onclick=()=>panel.classList.toggle('open');$('#chatClose').onclick=()=>panel.classList.remove('open');
 $('#chatForm').onsubmit=async e=>{e.preventDefault();const input=$('#chatInput'),msg=input.value.trim();if(!msg)return;const log=$('#chatLog');log.insertAdjacentHTML('beforeend',`<div class="bubble user">${esc(msg)}</div>`);input.value='';log.scrollTop=log.scrollHeight;
  const wait=document.createElement('div');wait.className='bubble';wait.textContent='One moment…';log.append(wait);
  try{const r=await fetch(API+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:msg})});const d=await r.json();wait.textContent=d.reply||'Please contact our team for assistance.';}catch{wait.textContent='Our automated assistant is not configured yet. Please email support@cybernoxsecurity.com or call +44 7928 388124.';}log.scrollTop=log.scrollHeight;
 };
}
async function loadComments(articleId){
 const box=$('#commentsList');if(!box)return;
 try{const r=await fetch(`${API}/comments?article=${encodeURIComponent(articleId)}`);const d=await r.json();box.innerHTML=(d.comments||[]).map(c=>`<div class="comment"><strong>${esc(c.name)}</strong><time>${new Date(c.created_at).toLocaleString()}</time><p>${esc(c.body)}</p></div>`).join('')||'<p class="muted">No comments yet. Start the discussion.</p>';}
 catch{box.innerHTML='<p class="notice">Comments are unavailable until the Cloudflare D1 database is connected.</p>';}
}
async function initCommentForm(){
 const f=$('#commentForm');if(!f)return;const id=f.dataset.article;
 loadComments(id);
 f.onsubmit=async e=>{e.preventDefault();const fd=new FormData(f);const payload={article_id:id,name:fd.get('name'),body:fd.get('body'),website:fd.get('website')};
  const status=$('#commentStatus');status.textContent='Submitting…';
  try{const r=await fetch(API+'/comments',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const d=await r.json();if(!r.ok)throw new Error(d.error||'Unable to submit comment');status.textContent='Thanks. Your comment has been submitted for moderation.';f.reset();}catch(err){status.textContent=err.message;}
 };
}
async function initContact(){
 const f=$('#contactForm');if(!f)return;f.onsubmit=async e=>{e.preventDefault();const status=$('#contactStatus');status.textContent='Sending…';const data=Object.fromEntries(new FormData(f));
 try{const r=await fetch(API+'/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});const d=await r.json();if(!r.ok)throw new Error(d.error||'Unable to send');status.textContent='Your enquiry has been received. Our team will follow up using the contact details provided.';f.reset();}
 catch(err){status.textContent='The online enquiry service is not connected yet. Please email support@cybernoxsecurity.com.';}
 };}
document.addEventListener('DOMContentLoaded',()=>{initChat();initCommentForm();initContact();});
