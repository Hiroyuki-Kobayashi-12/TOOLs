'use strict';
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const STORE_KEY = 'quiz-used-v1';
const SCREENS = ['home', 'quizzes', 'reveal', 'question', 'answer', 'end', 'error'];

let data = null;
let mode = 'select'; // 'random' | 'select'
let theme = null;
let quiz = null;
let pending = null; // ランダムで引いた {theme, quiz}（カテゴリー発表中）
let selected = null;
let used = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || '[]'));

function saveUsed() { localStorage.setItem(STORE_KEY, JSON.stringify([...used])); }
function show(id) {
  SCREENS.forEach(x => { $('#' + x).hidden = x !== id; });
  document.body.dataset.screen = id;
  if (id === 'quizzes') $('#quizGrid').scrollTop = 0;
}
function allQuizzes() {
  if (!data) return [];
  return data.themes.filter(t => t.enabled !== false)
    .flatMap(t => t.quizzes.filter(q => q.enabled !== false).map(q => ({ theme: t, quiz: q })));
}
function remainingCount() { return allQuizzes().filter(x => !used.has(x.quiz.id)).length; }
function updateRemaining() {
  const total = allQuizzes().length;
  $('#remaining').textContent = total ? `残り ${remainingCount()} / 全 ${total} 問` : '';
}
function fitText(el, text) {
  el.classList.toggle('long', text.length > 60);
  el.classList.toggle('very-long', text.length > 120);
  el.classList.toggle('text-medium', [...text].length > 40);
  el.classList.toggle('text-long', [...text].length > 75);
}
function themeColor(t) { return (t.colors && t.colors.primary) || '#f2a06f'; }

fetch('quiz.json?' + Date.now(), { cache: 'no-store' })
  .then(r => { if (!r.ok) throw new Error('quiz.json を取得できませんでした (' + r.status + ')'); return r.json(); })
  .then(d => {
    data = d;
    $('#title').textContent = (d.settings && d.settings.title) || 'クイズ';
    document.title = $('#title').textContent;
    $('#prompt').textContent = (d.settings && d.settings.theme_prompt) || 'どのテーマを選びますか？';
    updateRemaining();
    renderThemes();
    show('home');
  })
  .catch(err => { $('#errorText').textContent = err.message; show('error'); });

function renderThemes() {
  const grid = $('#themeGrid');
  grid.innerHTML = '';
  data.themes.filter(t => t.enabled !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .forEach(t => {
      const qs = t.quizzes.filter(q => q.enabled !== false);
      const left = qs.filter(q => !used.has(q.id)).length;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'card theme-card';
      b.setAttribute('aria-label', `${t.name}、残り${left}問`);
      b.style.setProperty('--accent', themeColor(t));
      b.disabled = left === 0;
      const icon = document.createElement('span');
      icon.className = 'theme-icon';
      icon.textContent = t.icon || '✦';
      const h = document.createElement('h3');
      h.textContent = t.name;
      const p = document.createElement('p');
      p.textContent = t.description || '';
      const s = document.createElement('span');
      s.className = 'card-sub';
      s.textContent = left === 0 ? 'おわり' : `残り ${left} 問`;
      b.append(icon, h, p, s);
      if (left === 0) {
        const stamp = document.createElement('span');
        stamp.className = 'stamp';
        stamp.textContent = '済';
        b.appendChild(stamp);
      }
      b.onclick = () => { mode = 'select'; openTheme(t); };
      grid.appendChild(b);
    });
}

function openTheme(t) {
  theme = t;
  const qs = t.quizzes.filter(q => q.enabled !== false).sort((a, b) => (a.order || 0) - (b.order || 0));
  show('quizzes');
  $('#themeTitle').textContent = (t.icon ? t.icon + ' ' : '') + t.name;
  const grid = $('#quizGrid');
  grid.innerHTML = '';
  grid.dataset.count = String(qs.length);
  qs.forEach((q, i) => {
    const done = used.has(q.id);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'card quiz-card';
    b.disabled = done;
    const h = document.createElement('h3');
    h.textContent = String(i + 1).padStart(2, '0');
    const p = document.createElement('p');
    p.textContent = q.panel_name || '';
    b.append(h, p);
    if (done) {
      const stamp = document.createElement('span');
      stamp.className = 'stamp';
      stamp.textContent = '済';
      b.appendChild(stamp);
    }
    b.onclick = () => { mode = 'select'; openQuiz(q, t); };
    grid.appendChild(b);
  });
}

function drawRandom() {
  const pool = allQuizzes().filter(x => !used.has(x.quiz.id));
  if (!pool.length) { show('end'); return; }
  pending = pool[Math.floor(Math.random() * pool.length)];
  // まずカテゴリーだけを華やかに発表する（問題はまだ開かない＝使用済みにしない）
  const t = pending.theme;
  $('#revealCard').style.setProperty('--accent', themeColor(t));
  $('#revealIcon').textContent = t.icon || '✦';
  $('#revealName').textContent = t.name;
  show('reveal');
}

function openQuiz(q, t) {
  quiz = q; theme = t; selected = null;
  used.add(q.id); saveUsed(); updateRemaining(); // 開いた瞬間に使用済み
  show('question');
  const tag = $('#qtag');
  tag.textContent = t ? ((t.icon ? t.icon + ' ' : '') + t.name) : '';
  tag.style.color = t ? themeColor(t) : '';
  $('#question').dataset.quizType = q.type === 'choice' ? 'choice' : 'open';
  const qt = $('#qtext');
  qt.textContent = q.question || '';
  fitText(qt, qt.textContent);
  $('#notice').hidden = true;
  const img = $('#qimage');
  const path = q.media && q.media.question_image;
  img.hidden = !path;
  if (path) { img.alt = q.media.question_image_alt || ''; img.style.objectFit = q.media.fit === 'cover' ? 'cover' : 'contain'; img.style.objectPosition = q.media.position || 'center'; img.onerror = () => { img.hidden = true; }; img.src = path; }
  const box = $('#choices');
  box.innerHTML = '';
  if (q.type === 'choice' && Array.isArray(q.choices)) {
    box.className = 'choices';
    box.style.gridTemplateColumns = '';
    box.style.gridTemplateRows = '';
    q.choices.forEach((x, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'choice';
      b.classList.toggle('text-medium', [...String(x)].length > 18);
      b.classList.toggle('text-long', [...String(x)].length > 30);
      b.textContent = 'ABCD'[i] + '　' + x;
      b.onclick = () => {
        selected = i;
        box.querySelectorAll('.choice').forEach(y => y.classList.remove('selected'));
        b.classList.add('selected');
        $('#notice').hidden = true;
      };
      box.appendChild(b);
    });
  } else {
    box.className = 'choices open-choices';
    box.style.gridTemplateColumns = 'minmax(0, 1fr)';
    box.style.gridTemplateRows = 'minmax(0, 1fr)';
    const d = document.createElement('div');
    d.className = 'card plain';
    d.style.cssText = 'display:grid;place-items:center;width:100%;height:100%;min-height:0;border-radius:24px;background:linear-gradient(135deg,#f0f7fb,#f5effa);font-size:clamp(20px,3.5vh,38px);font-weight:900;text-align:center;color:#62738c;padding:22px;';
    d.textContent = 'みんなで相談して答えてみよう';
    box.appendChild(d);
  }
}

function revealAnswer() {
  if (!quiz) return;
  if (quiz.type === 'choice' && selected === null) { $('#notice').hidden = false; return; }
  show('answer');
  const answer = String(quiz.answer || '');
  const explanation = String(quiz.explanation || '').trim();
  $('#atext').textContent = answer;
  fitText($('#atext'), answer);
  $('#explain').textContent = explanation;
  fitText($('#explain'), explanation);
  $('#explanationBlock').hidden = !explanation;
  const img = $('#aimage');
  const media = quiz.media && typeof quiz.media === 'object' ? quiz.media : null;
  const path = media && media.answer_image;
  img.hidden = !path;
  img.removeAttribute('src');
  if (path) {
    img.alt = media.answer_image_alt || '';
    img.style.objectFit = media.fit === 'cover' ? 'cover' : 'contain';
    img.style.objectPosition = media.position || 'center';
    img.onerror = () => { img.hidden = true; };
    img.src = path;
  }
  celebrate();
  const primary = $('#answerPrimary');
  if (mode === 'random') {
    primary.textContent = remainingCount() ? '🎲 次の問題へ' : 'おわりへ';
    primary.onclick = drawRandom;
  } else {
    primary.textContent = '問題一覧へ戻る';
    primary.onclick = () => openTheme(theme);
  }
}

function goHome() { pending = null; updateRemaining(); renderThemes(); show('home'); }

$('#randomStart').onclick = () => { mode = 'random'; drawRandom(); };
$('#revealGo').onclick = () => { if (pending) { mode = 'random'; openQuiz(pending.quiz, pending.theme); pending = null; } };
$('#revealBack').onclick = goHome;
$('#themeBack').onclick = goHome;
$('#revealBtn').onclick = revealAnswer;
$$('.toHome').forEach(b => { b.onclick = goHome; });
$('#resetBtn').onclick = () => {
  if (!confirm('出した問題の記録をリセットしますか？')) return;
  used.clear(); saveUsed(); goHome();
};
$('#fullscreenBtn').onclick = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
};
document.addEventListener('keydown', e => {
  if (e.key !== 'ArrowRight' && e.key !== 'PageDown') return;
  if (!$('#quizzes').hidden && e.key === 'PageDown') return;
  if (!$('#reveal').hidden) { e.preventDefault(); $('#revealGo').click(); }
  else if (!$('#question').hidden) { e.preventDefault(); revealAnswer(); }
  else if (!$('#answer').hidden) { e.preventDefault(); $('#answerPrimary').click(); }
});


// Presentation-only celebration. Does not alter quiz selection or used-state.
function celebrate() {
  const layer = $('#celebration');
  if (!layer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  layer.replaceChildren();
  const colors = ['#e96971','#f3cb72','#78acd8','#9b89cc','#69b9a6'];
  for (let i = 0; i < 48; i++) {
    const piece = document.createElement('i');
    piece.style.left = (Math.random() * 100) + 'vw';
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty('--x', (Math.random() * 180 - 90) + 'px');
    piece.style.animationDelay = (Math.random() * .5) + 's';
    layer.appendChild(piece);
  }
  setTimeout(() => layer.replaceChildren(), 3300);
}
