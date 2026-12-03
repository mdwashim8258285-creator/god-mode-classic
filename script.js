const stories = [
  {title:"শেষ ১০ টাকা",category:"জীবনের শিক্ষা",summary:"অভাবের মাঝেও একজন মানুষের সততা কীভাবে বড় হয়ে ওঠে—একটি ছোট্ট গল্প।",body:"বাসস্ট্যান্ডে পড়ে থাকা একটি মানিব্যাগ কুড়িয়ে পেল রিকশাচালক করিম। পকেটে তখন মাত্র দশ টাকা। ঘরে অসুস্থ মা, বাজারও বাকি। মানিব্যাগে অনেক টাকা আর একটি ঠিকানা ছিল।\n\nএক মুহূর্তের জন্য করিমের মনে হলো, এই টাকা দিয়ে সব সমস্যার সমাধান হতে পারে। কিন্তু সে ঠিকানায় গিয়ে মানিব্যাগটি ফিরিয়ে দিল। মালিক পুরস্কার দিতে চাইলে করিম শুধু বলল, ‘আজ আপনার জিনিস ফিরিয়েছি, কাল যেন নিজের চোখে চোখ রাখতে পারি।’\n\nশিক্ষা: সততার মূল্য টাকার চেয়ে অনেক বড়।"},
  {title:"হার না মানা",category:"অনুপ্রেরণা",summary:"বারবার ব্যর্থ হয়েও যে ছেলেটি চেষ্টা চালিয়ে গিয়েছিল, তার গল্প।",body:"রাফি পরীক্ষায় পরপর দুইবার খারাপ ফল করল। বন্ধুরা তাকে নিয়ে হাসাহাসি করত। একদিন বাবা বললেন, ‘পড়ে গেলে সমস্যা নেই, উঠে না দাঁড়ালেই সমস্যা।’\n\nসেদিন থেকে রাফি প্রতিদিন অল্প অল্প করে পড়তে শুরু করল। কঠিন বিষয়গুলো শিক্ষকের কাছে বুঝে নিল। পরের পরীক্ষায় সে ভালো ফল করল।\n\nশিক্ষা: ছোট ছোট নিয়মিত চেষ্টা একদিন বড় সাফল্য এনে দেয়।"},
  {title:"আয়নায় অন্য একজন",category:"ভৌতিক",summary:"মধ্যরাতে আয়নায় নিজের প্রতিবিম্বের অদ্ভুত আচরণ—এক রহস্যময় ঘটনা।",body:"রাত তখন প্রায় বারোটা। ঘুমানোর আগে নিলয় আয়নার সামনে দাঁড়াল। সে ডান হাত তুলতেই প্রতিবিম্বটি হাত তুলল না। বরং আয়নার ভেতরের মানুষটি ধীরে ধীরে হাসল।\n\nনিলয় পিছিয়ে গেল। ঘরের বাতি নিভে গেল এক ঝলকে। অন্ধকারে আয়নার ভেতর থেকে ফিসফিস শব্দ এল—‘এবার আমার বাইরে আসার পালা।’\n\nপরদিন সকালে ঘরে কেউ ছিল না। শুধু আয়নায় ভেতর থেকে আঁচড়ের দাগ দেখা যাচ্ছিল।"}
];
const grid = document.getElementById('storyGrid');
const search = document.getElementById('searchInput');
const empty = document.getElementById('emptyState');
let activeCategory = 'সব';
function renderStories(){
  const term = search.value.trim().toLowerCase();
  const filtered = stories.filter(s => (activeCategory==='সব'||s.category===activeCategory) && (s.title.toLowerCase().includes(term)||s.summary.toLowerCase().includes(term)||s.category.toLowerCase().includes(term)));
  grid.innerHTML = filtered.map((s,i)=>`<article class="story-card"><span class="category">${s.category}</span><h3>${s.title}</h3><p>${s.summary}</p><button class="read-more" data-index="${stories.indexOf(s)}">সম্পূর্ণ গল্প পড়ুন →</button></article>`).join('');
  empty.hidden = filtered.length>0;
}
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
  document.querySelector('.filter.active').classList.remove('active');
  btn.classList.add('active'); activeCategory=btn.dataset.category; renderStories();
}));
search.addEventListener('input',renderStories);
grid.addEventListener('click',e=>{
  const btn=e.target.closest('[data-index]'); if(!btn)return;
  const story=stories[Number(btn.dataset.index)];
  document.getElementById('dialogCategory').textContent=story.category;
  document.getElementById('dialogTitle').textContent=story.title;
  document.getElementById('dialogText').textContent=story.body;
  document.getElementById('storyDialog').showModal();
});
document.getElementById('dialogClose').addEventListener('click',()=>document.getElementById('storyDialog').close());
document.getElementById('menuToggle').addEventListener('click',()=>document.getElementById('mainNav').classList.toggle('open'));
document.querySelectorAll('#mainNav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('mainNav').classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
renderStories();
