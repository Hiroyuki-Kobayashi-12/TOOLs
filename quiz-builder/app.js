'use strict';
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const STORE_KEY = 'quiz-used-v1';
const SCREENS = ['home', 'themes', 'quizzes', 'question', 'answer', 'end', 'error'];

let data = null;
let mode = 'select'; // 'random' | 'select'
let theme = null;
let quiz = null;
let selected = null;
let used = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || '[]'));

function saveUsed() { localStorage.setItem(STORE_KEY, JSON.stringify([...used])); }
function show(id) { SCREENS.forEach(x => { $('#' + x).hidden = x !== id; }); }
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
}

fetch('quiz.json?' + Date.now(), { cache: 'no-store' })
  .then(r => { if (!r.ok) throw new Error('quiz.json を取得できませんでした (' + r.status + ')'); return r.json(); })
  .then(d => {
    data = d;
    $('#title').textContent = (d.settings && d.settings.title) || 'クイズ';
    document.title = $('#title').textContent;
    $('#prompt').textContent = (d.settings && d.settings.theme_prompt) || 'どのテーマを選びますか？';
    updateRemaining();
    show('home');
  })
  .catch(err => { $('#errorText').textContent = err.message; show('error'); });

function renderThemes() {
  show('themes');
  const grid = $('#themeGrid');
  grid.innerHTML = '';
  data.themes.filter(t => t.enabled !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0))
    .forEach(t => {
      const qs = t.quizzes.filter(q => q.enabled !== false);
      const left = qs.filter(q => !used.has(q.id)).length;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'card';
      b.disabled = left === 0;
      const h = document.createElement('h3');
      h.textContent = ((t.icon || '') + ' ' + t.name).trim();
      const p = document.createElement('p');
      p.textContent = t.description || '';
      const s = document.createElement('span');
      s.className = 'card-sub';
      s.textContent = left === 0 ? '済' : `残り ${left} 問`;
      b.append(h, p, s);
      b.onclick = () => openTheme(t);
      grid.appendChild(b);
    });
}

function openTheme(t) {
  theme = t;
  const qs = t.quizzes.filter(q => q.enabled !== false).sort((a, b) => (a.order || 0) - (b.order || 0));
  show('quizzes');
  $('#themeTitle').textContent = t.name;
  const grid = $('#quizGrid');
  grid.innerHTML = '';
  qs.forEach((q, i) => {
    const done = used.has(q.id);
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'card';
    b.disabled = done;
    const h = document.createElement('h3');
    h.textContent = String(i + 1).padStart(2, '0');
    const p = document.createElement('p');
    p.textContent = q.panel_name || '';
    b.append(h, p);
    if (done) {
      const s = document.createElement('span');
      s.className = 'card-sub';
      s.textContent = '済';
      b.appendChild(s);
    }
    b.onclick = () => { mode = 'select'; openQuiz(q, t); };
    grid.appendChild(b);
  });
}

function drawRandom() {
  const pool = allQuizzes().filter(x => !used.has(x.quiz.id));
  if (!pool.length) { show('end'); return; }
  const pick = pool[Math.floor(Math.random() * pool.length)];
  openQuiz(pick.quiz, pick.theme);
}

function openQuiz(q, t) {
  quiz = q; theme = t; selected = null;
  used.add(q.id); saveUsed(); updateRemaining(); // 開いた瞬間に使用済み
  show('question');
  $('#qtag').textContent = t ? t.name : '';
  const qt = $('#qtext');
  qt.textContent = q.question || '';
  fitText(qt, qt.textContent);
  $('#notice').hidden = true;
  const img = $('#qimage');
  const path = q.media && q.media.question_image;
  img.hidden = !path;
  if (path) { img.src = path; img.alt = q.media.question_image_alt || ''; img.onerror = () => { img.hidden = true; }; }
  const box = $('#choices');
  box.innerHTML = '';
  if (q.type === 'choice' && Array.isArray(q.choices)) {
    box.className = 'choices';
    q.choices.forEach((x, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'choice';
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
    box.className = '';
    const d = document.createElement('div');
    d.className = 'card plain';
    d.textContent = 'みんなで相談して答えてみよう';
    box.appendChild(d);
  }
}

function revealAnswer() {
  if (!quiz) return;
  if (quiz.type === 'choice' && selected === null) { $('#notice').hidden = false; return; }
  show('answer');
  $('#atext').textContent = quiz.answer || '';
  $('#explain').textContent = quiz.explanation || '';
  const img = $('#aimage');
  const path = quiz.media && (quiz.media.answer_image || quiz.media.question_image);
  img.hidden = !path;
  if (path) { img.src = path; img.alt = quiz.media.answer_image_alt || ''; img.onerror = () => { img.hidden = true; }; }
  const primary = $('#answerPrimary');
  if (mode === 'random') {
    primary.textContent = remainingCount() ? '次の問題へ' : 'おわりへ';
    primary.onclick = drawRandom;
  } else {
    primary.textContent = '問題一覧へ戻る';
    primary.onclick = () => openTheme(theme);
  }
}

$('#randomStart').onclick = () => { mode = 'random'; drawRandom(); };
$('#selectStart').onclick = () => { mode = 'select'; renderThemes(); };
$('#themeBack').onclick = renderThemes;
$('#reveal').onclick = revealAnswer;
$$('.toHome').forEach(b => { b.onclick = () => { updateRemaining(); show('home'); }; });
$('#resetBtn').onclick = () => {
  if (!confirm('出した問題の記録をリセットしますか？')) return;
  used.clear(); saveUsed(); updateRemaining(); show('home');
};
$('#fullscreenBtn').onclick = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
};
document.addEventListener('keydown', e => {
  if (e.key !== 'ArrowRight' && e.key !== 'PageDown') return;
  if (!$('#question').hidden) { e.preventDefault(); revealAnswer(); }
  else if (!$('#answer').hidden) { e.preventDefault(); $('#answerPrimary').click(); }
});
