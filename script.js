/* ===================================
   INKWELL — script.js
   =================================== */

'use strict';

// ---- State ----
let blogs = [];
let currentFilter = 'All';
let searchQuery = '';
let deletingId = null;
let editingId = null;

const STORAGE_KEY = 'inkwell_blogs';
const LIKES_KEY = 'inkwell_likes';
const BOOKMARKS_KEY = 'inkwell_bookmarks';

// ---- Sample Blogs (seed data) ----
const SAMPLE_BLOGS = [
  {
    id: 'sample_1',
    title: 'The Art of Writing Clearly: Lessons from the Masters',
    author: 'Emily Chen',
    category: 'Arts',
    image: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
    content: `Great writing is not about using complex words or elaborate sentences. It is about clarity — the ability to express an idea so that it lands in the reader's mind exactly as it existed in yours.\n\nGeorge Orwell put it best: "Never use a long word where a short one will do." This principle, simple as it sounds, is the foundation of compelling prose. When we dress our ideas in unnecessary complexity, we are not impressing our readers — we are hiding from them.\n\nThe masters of clear writing all share one habit: they rewrite. Hemingway famously said the first draft of anything is garbage. Not because first drafts are bad, but because they are unfiltered — raw thinking made visible. The real writing happens in revision, when you strip away everything that doesn't serve the idea.\n\nHere are three practices to sharpen your writing today:\n\n1. Read your work aloud. If you stumble, the sentence needs fixing.\n2. Cut every sentence that does not advance your point.\n3. Prefer the concrete over the abstract. "A red apple on a wooden table" beats "a piece of fruit in a setting."\n\nWriting clearly is an act of generosity. You are giving your reader the gift of your thinking — efficiently, honestly, and without waste. That is the highest form of the craft.`,
    tags: ['writing', 'creativity', 'tips'],
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'sample_2',
    title: 'Building a Second Brain: The Complete Digital Note-Taking System',
    author: 'Marcus Silva',
    category: 'Technology',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80',
    content: `We are living in the age of information abundance and attention scarcity. Every day, we consume more ideas, insights, and information than humans a century ago encountered in a lifetime. Yet somehow, most of it vanishes — lost to the entropy of an overwhelmed mind.\n\nThe solution is not to consume less. It is to build a system that captures, connects, and surfaces knowledge when you need it most. Tiago Forte calls this a "Second Brain."\n\nThe PARA system is a simple framework for organizing everything:\n\n- Projects: Things with a deadline and a specific outcome.\n- Areas: Ongoing responsibilities with no end date.\n- Resources: Topics of ongoing interest for future use.\n- Archives: Inactive items from the other three categories.\n\nThe power of this system is not in any individual note — it is in the connections between notes. When a blog post from three months ago connects to a conversation you had this morning and a book chapter you read last year, you are not just remembering information. You are thinking at a higher level.\n\nStart small. Capture one interesting idea per day. After thirty days, you will have a living document of your evolving mind — and the compound interest of stored thinking will begin to pay dividends.`,
    tags: ['productivity', 'technology', 'knowledge'],
    date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'sample_3',
    title: 'Slow Travel: Why I Spent Three Months in One City',
    author: 'Priya Nair',
    category: 'Travel',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
    content: `Most travelers I know treat cities like buffet plates — a little of everything, quickly, before moving to the next. They see the monuments, photograph the food, and leave with a curated highlight reel. But they never really arrive.\n\nI spent ninety-three days in Lisbon. I did not plan to. I booked two weeks and extended again, then again, until the city stopped feeling like a destination and started feeling like a home.\n\nSlow travel is not about laziness. It is about depth. When you stay long enough, you stop being a tourist. You have a regular coffee at a café where the barista knows your name. You find the market that locals use — not the one in the guidebook. You understand why Lisboetas nap between 2 and 4 PM, and you start doing it too.\n\nYou also discover the ordinary. The smell of the city after rain. The specific quality of light at 6 PM in October. A neighbor's argument heard through a thin wall, understood without knowing Portuguese.\n\nThese are the things that make a place real. And they are impossible to collect on a two-day stopover.\n\nSlow travel costs less than you think. A monthly apartment rental in most European cities is cheaper per night than a tourist hotel. You cook more. You shop at local supermarkets. You live, rather than visit.\n\nIf you have the flexibility, try staying somewhere for a month. You may never travel the same way again.`,
    tags: ['travel', 'lifestyle', 'europe'],
    date: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'sample_4',
    title: 'The Science of Deep Sleep: How to Actually Rest',
    author: 'Dr. Ananya Roy',
    category: 'Health',
    image: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?w=800&q=80',
    content: `We have a sleep crisis. Across the world, people are sleeping less, sleeping worse, and paying the price — in cognitive decline, emotional instability, weakened immunity, and shortened lives. And most of us have no idea how deeply we are affected.\n\nSleep is not a passive state. While you rest, your brain is running maintenance processes that are impossible during waking hours. The glymphatic system — a network of channels that open only during sleep — flushes toxic proteins from the brain, including the amyloid plaques associated with Alzheimer's disease.\n\nThe most critical phase is deep sleep, also called slow-wave sleep. This is when memory consolidation happens, when growth hormone is released, and when cellular repair occurs. You cannot think your way to these benefits. They only happen when you sleep — and specifically when you sleep well.\n\nThree evidence-based improvements you can make tonight:\n\n1. Lower your room temperature to 18–19°C (65–67°F). Your body needs to drop its core temperature to initiate sleep.\n2. Stop all screens one hour before bed. The blue light disrupts melatonin production in ways that extend sleep onset by 45 minutes on average.\n3. Keep a consistent wake time — even on weekends. Your circadian rhythm is a clock that needs a regular signal.\n\nSleep is not a luxury. It is the foundation on which everything else — your focus, your health, your relationships — is built.`,
    tags: ['health', 'sleep', 'science', 'wellness'],
    date: new Date(Date.now() - 11 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'sample_5',
    title: 'Why Most Startups Fail (And the 3 That Usually Succeed)',
    author: 'James Okoye',
    category: 'Business',
    image: 'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80',
    content: `I have worked with over forty early-stage startups in the last eight years. Most failed. Not because the founders were unintelligent or lazy — in fact, the opposite was often true. They failed because they were solving the wrong problem, for the wrong people, at the wrong time.\n\nPaul Graham famously said startups die of suicide, not murder. External competition rarely kills a company. Internal misalignment does.\n\nThe three failure modes I see most often:\n\n1. The Solution Looking for a Problem. The team falls in love with a technology or idea before confirming that anyone actually wants it. They spend eighteen months building something nobody asked for.\n\n2. The Premature Scale. Growth is mistaken for traction. A startup acquires users cheaply, mistakes volume for validation, and hires aggressively — only to discover the unit economics do not work.\n\n3. The Wrong Team. Co-founder breakups are the silent killer. Misaligned values, unclear equity splits, and undefined roles are time bombs set at founding.\n\nThe startups that succeed? They share three characteristics: a specific problem that genuinely hurts a specific person; a founder who has experienced that problem directly; and a willingness to talk to customers before writing a single line of code.\n\nNone of this is secret. Yet most founders skip straight to building. The magic is in the discipline to understand before you create.`,
    tags: ['startups', 'business', 'entrepreneurship'],
    date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 'sample_6',
    title: 'Morning Routines of the World\'s Most Productive People',
    author: 'Leila Ahmadi',
    category: 'Lifestyle',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
    content: `Before the world gets to them, the most effective people I know create time for themselves. Not to be selfish — but to be useful. An empty cup, as the saying goes, cannot fill another.\n\nI spent a year studying the morning habits of writers, entrepreneurs, athletes, and scientists. The routines varied enormously in structure. But they all shared one thing: intentionality. None of them woke up and immediately checked their phone.\n\nHere is what the research — and the people — suggest:\n\nMove your body first. Exercise in the morning increases BDNF (brain-derived neurotrophic factor), which enhances learning and mood for hours afterward. Even a 20-minute walk works.\n\nProtect the first hour from inputs. No email, no news, no social media. This is your most creative cognitive window. Use it for your most important work — not someone else's.\n\nConsume intentionally. If you read in the morning, choose something that expands your thinking rather than something that triggers anxiety. The news will still be there at noon.\n\nMorning rituals are not one-size-fits-all. The goal is not to copy someone else's routine — it is to design one that aligns with who you want to be. Start small: pick one habit to add or remove, and practice it for 30 days before deciding if it works.`,
    tags: ['lifestyle', 'productivity', 'habits', 'wellness'],
    date: new Date(Date.now() - 18 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

// ---- Init ----
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  loadBlogs();
  renderAll();
  initNavbar();
  initDarkMode();
  initScrollEffects();
  initFadeIn();
  initTyping();
  initSearch();
  initContentCounter();
  updateCategoryCounts();
  updateHeroStat();
});

// ---- Loader ----
function initLoader() {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
  }, 1600);
}

// ---- Storage ----
function loadBlogs() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    blogs = stored ? JSON.parse(stored) : [];
    if (blogs.length === 0) {
      blogs = SAMPLE_BLOGS;
      saveBlogs();
    }
  } catch { blogs = SAMPLE_BLOGS; saveBlogs(); }
}

function saveBlogs() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(blogs)); } catch {}
}

function getLikes() {
  try { return JSON.parse(localStorage.getItem(LIKES_KEY) || '{}'); } catch { return {}; }
}
function saveLikes(likes) {
  try { localStorage.setItem(LIKES_KEY, JSON.stringify(likes)); } catch {}
}

function getBookmarks() {
  try { return JSON.parse(localStorage.getItem(BOOKMARKS_KEY) || '[]'); } catch { return []; }
}
function saveBookmarks(bm) {
  try { localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bm)); } catch {}
}

// ---- Render ----
function renderAll() {
  const grid = document.getElementById('blog-grid');
  const empty = document.getElementById('empty-state');
  let filtered = blogs.filter(b => {
    const matchCat = currentFilter === 'All' || b.category === currentFilter;
    const matchQ = !searchQuery || b.title.toLowerCase().includes(searchQuery) || b.author.toLowerCase().includes(searchQuery) || b.category.toLowerCase().includes(searchQuery);
    return matchCat && matchQ;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '';
    empty.style.display = 'block';
  } else {
    empty.style.display = 'none';
    grid.innerHTML = filtered.map((b, i) => renderCard(b, i)).join('');
    grid.querySelectorAll('.blog-card').forEach((el, i) => {
      el.style.animationDelay = `${i * 0.07}s`;
    });
  }
  updateCategoryCounts();
  updateHeroStat();
}

function renderCard(blog, idx) {
  const likes = getLikes();
  const bookmarks = getBookmarks();
  const likeCount = likes[blog.id]?.count || 0;
  const liked = likes[blog.id]?.liked || false;
  const bookmarked = bookmarks.includes(blog.id);
  const excerpt = blog.content.replace(/\n/g, ' ').slice(0, 160) + '…';
  const dateStr = formatDate(blog.date);
  const initials = blog.author.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const tags = blog.tags ? blog.tags.split(',').map(t => t.trim()).filter(Boolean) : [];
  const catEmoji = { Technology:'💻', Lifestyle:'🌿', Travel:'✈️', Health:'🏃', Business:'💼', Science:'🔬', Arts:'🎨', Other:'✨' };

  return `
  <article class="blog-card" onclick="readBlog('${blog.id}', event)">
    <div class="card-image">
      ${blog.image
        ? `<img src="${escHtml(blog.image)}" alt="${escHtml(blog.title)}" onerror="this.parentElement.innerHTML='<div class=card-image-placeholder>${catEmoji[blog.category] || '✦'}</div>'" loading="lazy"/>`
        : `<div class="card-image-placeholder">${catEmoji[blog.category] || '✦'}</div>`}
      <span class="card-cat-badge">${escHtml(blog.category)}</span>
    </div>
    <div class="card-body">
      <div class="card-meta">
        <div class="card-author">
          <div class="author-avatar">${initials}</div>
          <span>${escHtml(blog.author)}</span>
        </div>
        <span class="card-date">${dateStr}</span>
      </div>
      <h2 class="card-title">${escHtml(blog.title)}</h2>
      <p class="card-excerpt">${escHtml(excerpt)}</p>
      ${tags.length ? `<div class="card-tags">${tags.slice(0,3).map(t => `<span class="card-tag">#${escHtml(t)}</span>`).join('')}</div>` : ''}
      <div class="card-footer">
        <span class="read-more">Read story →</span>
        <div class="card-actions" onclick="event.stopPropagation()">
          <button class="card-action-btn ${liked ? 'liked' : ''}" onclick="toggleLike('${blog.id}')" title="Like">
            ${liked ? '❤️' : '🤍'} <span class="like-count">${likeCount > 0 ? likeCount : ''}</span>
          </button>
          <button class="card-action-btn ${bookmarked ? 'liked' : ''}" onclick="toggleBookmark('${blog.id}')" title="${bookmarked ? 'Bookmarked' : 'Bookmark'}">
            ${bookmarked ? '🔖' : '📄'}
          </button>
          <button class="card-action-btn" onclick="editBlog('${blog.id}')" title="Edit">✏️</button>
          <button class="card-action-btn" onclick="confirmDelete('${blog.id}')" title="Delete">🗑️</button>
        </div>
      </div>
    </div>
  </article>`;
}

// ---- Read Modal ----
function readBlog(id, e) {
  if (e && e.target.closest('.card-actions')) return;
  const blog = blogs.find(b => b.id === id);
  if (!blog) return;
  const likes = getLikes();
  const likeCount = likes[id]?.count || 0;
  const liked = likes[id]?.liked || false;
  const bookmarks = getBookmarks();
  const bookmarked = bookmarks.includes(id);
  const dateStr = formatDate(blog.date);
  const initials = blog.author.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  const tags = blog.tags ? blog.tags.split(',').map(t => t.trim()).filter(Boolean) : [];

  document.getElementById('read-modal-body').innerHTML = `
    ${blog.image ? `<img class="read-cover" src="${escHtml(blog.image)}" alt="${escHtml(blog.title)}" onerror="this.style.display='none'"/>` : ''}
    <div class="read-meta">
      <span class="read-cat">${escHtml(blog.category)}</span>
      <div class="read-author">
        <div class="author-avatar">${initials}</div>
        ${escHtml(blog.author)}
      </div>
      <span class="read-date">${dateStr}</span>
    </div>
    <h1 class="read-title">${escHtml(blog.title)}</h1>
    <div class="read-content">${escHtml(blog.content)}</div>
    ${tags.length ? `<div class="read-tags">${tags.map(t => `<span class="card-tag">#${escHtml(t)}</span>`).join('')}</div>` : ''}
    <div class="read-actions">
      <button class="btn ${liked ? 'btn-danger' : 'btn-outline'}" onclick="toggleLike('${id}'); readBlog('${id}', null)">
        ${liked ? '❤️' : '🤍'} ${likeCount > 0 ? likeCount : ''} Like${likeCount !== 1 ? 's' : ''}
      </button>
      <button class="btn ${bookmarked ? 'btn-primary' : 'btn-outline'}" onclick="toggleBookmark('${id}'); readBlog('${id}', null)">
        ${bookmarked ? '🔖 Saved' : '📄 Save'}
      </button>
      <button class="btn btn-outline" onclick="editBlog('${id}'); closeModal('read-modal')">✏️ Edit</button>
    </div>`;

  openModal('read-modal');
}

// ---- Create / Edit ----
function openCreateModal() {
  editingId = null;
  document.getElementById('modal-title').textContent = '✦ New Story';
  document.getElementById('submit-btn').textContent = 'Publish Story ✦';
  document.getElementById('blog-form').reset();
  document.getElementById('blog-id').value = '';
  document.getElementById('char-counter').textContent = '0 characters';
  openModal('create-modal');
}

function editBlog(id) {
  const blog = blogs.find(b => b.id === id);
  if (!blog) return;
  editingId = id;
  document.getElementById('modal-title').textContent = '✦ Edit Story';
  document.getElementById('submit-btn').textContent = 'Save Changes ✦';
  document.getElementById('blog-id').value = id;
  document.getElementById('blog-title').value = blog.title;
  document.getElementById('blog-author').value = blog.author;
  document.getElementById('blog-category').value = blog.category;
  document.getElementById('blog-image').value = blog.image || '';
  document.getElementById('blog-content').value = blog.content;
  document.getElementById('blog-tags').value = blog.tags || '';
  document.getElementById('char-counter').textContent = blog.content.length + ' characters';
  openModal('create-modal');
}

function saveBlog(e) {
  e.preventDefault();
  const id = document.getElementById('blog-id').value;
  const title = document.getElementById('blog-title').value.trim();
  const author = document.getElementById('blog-author').value.trim();
  const category = document.getElementById('blog-category').value;
  const image = document.getElementById('blog-image').value.trim();
  const content = document.getElementById('blog-content').value.trim();
  const tags = document.getElementById('blog-tags').value.trim();

  if (!title || !author || !category || !content) {
    showToast('Please fill in all required fields.', 'error'); return;
  }

  if (id) {
    const idx = blogs.findIndex(b => b.id === id);
    if (idx > -1) {
      blogs[idx] = { ...blogs[idx], title, author, category, image, content, tags, updatedAt: new Date().toISOString() };
      showToast('Story updated successfully! ✦', 'success');
    }
  } else {
    const newBlog = {
      id: 'blog_' + Date.now() + '_' + Math.random().toString(36).slice(2,7),
      title, author, category, image, content, tags,
      date: new Date().toISOString(),
    };
    blogs.unshift(newBlog);
    showToast('Story published! ✦ Your words are live.', 'success');
  }
  saveBlogs();
  renderAll();
  closeModal('create-modal');
}

// ---- Delete ----
function confirmDelete(id) {
  deletingId = id;
  openModal('delete-modal');
  document.getElementById('confirm-delete-btn').onclick = () => {
    blogs = blogs.filter(b => b.id !== deletingId);
    saveBlogs();
    renderAll();
    closeModal('delete-modal');
    showToast('Story deleted.', 'error');
    deletingId = null;
  };
}

// ---- Likes & Bookmarks ----
function toggleLike(id) {
  const likes = getLikes();
  if (!likes[id]) likes[id] = { liked: false, count: 0 };
  if (likes[id].liked) { likes[id].liked = false; likes[id].count = Math.max(0, likes[id].count - 1); }
  else { likes[id].liked = true; likes[id].count++; }
  saveLikes(likes);
  renderAll();
}

function toggleBookmark(id) {
  let bm = getBookmarks();
  if (bm.includes(id)) {
    bm = bm.filter(b => b !== id);
    showToast('Bookmark removed.', 'success');
  } else {
    bm.push(id);
    showToast('Story bookmarked! 🔖', 'success');
  }
  saveBookmarks(bm);
  renderAll();
}

// ---- Search & Filter ----
function initSearch() {
  const input = document.getElementById('search-input');
  input.addEventListener('input', () => {
    searchQuery = input.value.trim().toLowerCase();
    document.getElementById('search-clear').style.opacity = searchQuery ? '1' : '0.3';
    renderAll();
  });

  document.querySelectorAll('.filter-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentFilter = btn.dataset.cat;
      renderAll();
    });
  });
}

function clearSearch() {
  document.getElementById('search-input').value = '';
  searchQuery = '';
  document.getElementById('search-clear').style.opacity = '0.3';
  renderAll();
}

function filterByCategory(cat) {
  currentFilter = cat;
  document.querySelectorAll('.filter-tab').forEach(b => {
    b.classList.toggle('active', b.dataset.cat === cat);
  });
  renderAll();
  document.getElementById('blogs').scrollIntoView({ behavior: 'smooth' });
}

// ---- Category Counts ----
function updateCategoryCounts() {
  const cats = ['Technology', 'Lifestyle', 'Travel', 'Health', 'Business', 'Science', 'Arts', 'Other'];
  cats.forEach(cat => {
    const el = document.getElementById('cnt-' + cat);
    if (el) { const n = blogs.filter(b => b.category === cat).length; el.textContent = n + (n === 1 ? ' story' : ' stories'); }
  });
}

function updateHeroStat() {
  const el = document.getElementById('stat-blogs');
  if (el) animateNumber(el, blogs.length);
}

function animateNumber(el, target) {
  let start = 0;
  const step = Math.max(1, Math.floor(target / 30));
  const interval = setInterval(() => {
    start = Math.min(start + step, target);
    el.textContent = start + (target >= 1000 ? 'K+' : '');
    if (start >= target) clearInterval(interval);
  }, 40);
}

// ---- Navbar ----
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
    updateReadingProgress();
    document.getElementById('scroll-top').classList.toggle('visible', window.scrollY > 400);
  });

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Active nav link on scroll
  const sections = ['home', 'blogs', 'categories', 'about', 'contact'];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        const link = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { threshold: 0.3 });

  sections.forEach(id => { const el = document.getElementById(id); if (el) observer.observe(el); });

  document.getElementById('scroll-top').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

function updateReadingProgress() {
  const total = document.body.scrollHeight - window.innerHeight;
  const pct = total > 0 ? (window.scrollY / total) * 100 : 0;
  document.getElementById('reading-progress').style.width = pct + '%';
}

// ---- Dark Mode ----
function initDarkMode() {
  const saved = localStorage.getItem('inkwell_theme');
  const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const theme = saved || preferred;
  applyTheme(theme);
  document.getElementById('dark-toggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  document.getElementById('dark-icon').textContent = theme === 'dark' ? '☀️' : '🌙';
  localStorage.setItem('inkwell_theme', theme);
}

// ---- Typing Animation ----
function initTyping() {
  const words = ['Ideas', 'Stories', 'Insights', 'Vision', 'Voice', 'Passion'];
  const el = document.getElementById('typed-text');
  if (!el) return;
  let wordIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const word = words[wordIdx];
    if (!deleting) {
      el.textContent = word.slice(0, ++charIdx);
      if (charIdx === word.length) { deleting = true; setTimeout(type, 1800); return; }
    } else {
      el.textContent = word.slice(0, --charIdx);
      if (charIdx === 0) { deleting = false; wordIdx = (wordIdx + 1) % words.length; }
    }
    setTimeout(type, deleting ? 55 : 110);
  }
  type();
}

// ---- Fade-in on Scroll ----
function initFadeIn() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 100);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ---- Scroll Effects ----
function initScrollEffects() {
  // Reinitialise fade-in when blog cards change
  const blogGrid = document.getElementById('blog-grid');
  const obs = new MutationObserver(() => {
    document.querySelectorAll('.blog-card').forEach(card => {
      if (!card.classList.contains('visible')) {
        setTimeout(() => card.classList.add('visible'), 50);
      }
    });
  });
  obs.observe(blogGrid, { childList: true });
}

// ---- Character Counter ----
function initContentCounter() {
  const textarea = document.getElementById('blog-content');
  const counter = document.getElementById('char-counter');
  if (!textarea) return;
  textarea.addEventListener('input', () => {
    const n = textarea.value.length;
    counter.textContent = n.toLocaleString() + ' character' + (n !== 1 ? 's' : '');
    counter.style.color = n > 10000 ? '#e53e3e' : '';
  });
}

// ---- Modal Helpers ----
function openModal(id) {
  document.getElementById(id).classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
  document.body.style.overflow = '';
}

function closeModalOutside(e, id) {
  if (e.target.id === id) closeModal(id);
}

// ---- Toast ----
function showToast(msg, type = 'info') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add('out');
    toast.addEventListener('animationend', () => toast.remove());
  }, 3200);
}

// ---- Contact Form ----
function submitContact(e) {
  e.preventDefault();
  showToast('Message sent! We\'ll get back to you soon. ✦', 'success');
  e.target.reset();
}

// ---- Newsletter ----
function subscribeNewsletter() {
  const input = document.querySelector('.newsletter-form input');
  if (!input.value.trim() || !input.value.includes('@')) {
    showToast('Please enter a valid email address.', 'error'); return;
  }
  showToast('You\'re subscribed! Welcome to the community. 🎉', 'success');
  input.value = '';
}

// ---- Utility ----
function escHtml(str) {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

function formatDate(dateStr) {
  try {
    const d = new Date(dateStr);
    const now = new Date();
    const diff = Math.floor((now - d) / 1000);
    if (diff < 60) return 'Just now';
    if (diff < 3600) return Math.floor(diff / 60) + 'm ago';
    if (diff < 86400) return Math.floor(diff / 3600) + 'h ago';
    if (diff < 604800) return Math.floor(diff / 86400) + 'd ago';
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  } catch { return '—'; }
}
