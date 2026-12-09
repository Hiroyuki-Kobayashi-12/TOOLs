'use strict';
const $ = s => document.querySelector(s);
const STORE_KEY = 'intro-used-v1';
const SCREENS = ['home', 'play', 'result', 'end', 'error'];

let songs = [];
let song = null;
let player = null, answerPlayer = null;
let playerReady = false, answerReady = false;
let timer = null, answerTimer = null;
let ytReady = false;
let used = new Set(JSON.parse(localStorage.getItem(STORE_KEY) || '[]'));

function saveUsed() { localStorage.setItem(STORE_KEY, JSON.stringify([...used])); }
function show(id) { SCREENS.forEach(x => { $('#' + x).hidden = x !== id; }); document.body.dataset.screen = id; }
function remainingCount() { return songs.filter(s => !used.has(s.id)).length; }
function updateRemaining() {
  $('#remaining').textContent = songs.length ? `残り ${remainingCount()} / 全 ${songs.length} 曲` : '';
}
function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
function stopAnswerTimer() { if (answerTimer) { clearInterval(answerTimer); answerTimer = null; } }
function destroyPlayer(p) {
  if (!p) return null;
  try { p.stopVideo(); } catch (e) { /* ignore */ }
  try { p.destroy(); } catch (e) { /* ignore */ }
  return null;
}
function resetHost(hostId, playerId) {
  const host = $('#' + hostId);
  host.innerHTML = '';
  const div = document.createElement('div');
  div.id = playerId;
  host.appendChild(div);
}

window.onYouTubeIframeAPIReady = () => {
  ytReady = true;
  if (song && !$('#play').hidden && !player) createQuizPlayer();
  if (song && !$('#result').hidden && !answerPlayer) createAnswerPlayer();
};
const api = document.createElement('script');
api.src = 'https://www.youtube.com/iframe_api';
document.head.appendChild(api);

fetch('songs.json?' + Date.now(), { cache: 'no-store' })
  .then(r => { if (!r.ok) throw new Error('songs.json を取得できませんでした (' + r.status + ')'); return r.json(); })
  .then(d => {
    // 新形式 {songs:[...]} と旧形式 {sets:[{songs:[...]}]} の両対応
    if (Array.isArray(d.songs)) songs = d.songs;
    else if (Array.isArray(d.sets)) songs = d.sets.flatMap(s => s.songs || []);
    updateRemaining();
    show('home');
  })
  .catch(err => { $('#errorText').textContent = err.message; show('error'); });

function drawRandom() {
  const pool = songs.filter(s => !used.has(s.id));
  if (!pool.length) { show('end'); return; }
  openSong(pool[Math.floor(Math.random() * pool.length)]);
}

function openSong(s) {
  song = s;
  used.add(s.id); saveUsed(); updateRemaining(); // 開いた瞬間に使用済み
  stopTimer(); stopAnswerTimer();
  $('#stage').classList.remove('playing');
  player = destroyPlayer(player); answerPlayer = destroyPlayer(answerPlayer);
  playerReady = false; answerReady = false;
  show('play');
  setStatus('準備中', 'loading');
  setControlLabel('normal', `再生 ${s.quiz_start}〜${s.quiz_end}秒`);
  setControlLabel('hint', `延長 ${s.quiz_start}〜${s.hint_end}秒`);
  createQuizPlayer();
}

function createQuizPlayer() {
  if (!ytReady || !song) return; // API準備ができ次第 onYouTubeIframeAPIReady から呼ばれる
  resetHost('playerHost', 'player');
  player = new YT.Player('player', {
    videoId: song.youtube_id,
    playerVars: { controls: 0, rel: 0 },
    events: {
      onReady: e => {
        playerReady = true;
        e.target.seekTo(song.quiz_start, true);
        e.target.pauseVideo();
        setStatus('準備完了', 'ready');
      }
    }
  });
}

function segment(end) {
  if (!player || !playerReady) return;
  stopTimer();
  player.seekTo(song.quiz_start, true);
  player.unMute();
  player.playVideo();
  $('#stage').classList.add('playing');
  timer = setInterval(() => {
    try {
      if (typeof player.getCurrentTime === 'function' && player.getCurrentTime() >= end) {
        player.pauseVideo(); stopTimer();
        $('#stage').classList.remove('playing');
      }
    } catch (e) { stopTimer(); $('#stage').classList.remove('playing'); }
  }, 100);
}

function showAnswer() {
  if (!song) return;
  stopTimer();
  $('#stage').classList.remove('playing');
  if (player) { try { player.pauseVideo(); } catch (e) { /* ignore */ } }
  show('result');
  celebrate();
  $('#songTitle').textContent = song.title;
  $('#artist').textContent = song.artist;
  setControlLabel('next', remainingCount() ? '次の曲へ' : 'おわりへ');
  const titleLength = [...String(song.title || '')].length;
  $('#songTitle').classList.toggle('medium-title', titleLength > 14 && titleLength <= 24);
  $('#songTitle').classList.toggle('long-title', titleLength > 24);
  createAnswerPlayer();
}

function createAnswerPlayer() {
  if (!ytReady || !song) return;
  answerPlayer = destroyPlayer(answerPlayer);
  resetHost('answerHost', 'answerPlayer');
  answerPlayer = new YT.Player('answerPlayer', {
    videoId: song.youtube_id,
    playerVars: { controls: 1, rel: 0 },
    events: { onReady: () => { answerReady = true; } }
  });
}

function playChorus() {
  if (!answerPlayer || !answerReady) return;
  stopAnswerTimer();
  answerPlayer.seekTo(song.answer_start, true);
  answerPlayer.unMute();
  answerPlayer.playVideo();
  answerTimer = setInterval(() => {
    try {
      if (typeof answerPlayer.getCurrentTime === 'function' && answerPlayer.getCurrentTime() >= song.answer_end) {
        answerPlayer.pauseVideo(); stopAnswerTimer();
      }
    } catch (e) { stopAnswerTimer(); }
  }, 100);
}

function goHome() {
  stopTimer(); stopAnswerTimer();
  $('#stage').classList.remove('playing');
  player = destroyPlayer(player); answerPlayer = destroyPlayer(answerPlayer);
  playerReady = false; answerReady = false;
  updateRemaining();
  show('home');
}

$('#startBtn').onclick = drawRandom;
$('#normal').onclick = () => segment(song.quiz_end);
$('#hint').onclick = () => segment(song.hint_end);
$('#restart').onclick = () => {
  stopTimer();
  $('#stage').classList.remove('playing');
  if (player && playerReady) { player.pauseVideo(); player.seekTo(song.quiz_start, true); }
};
$('#answer').onclick = showAnswer;
$('#chorus').onclick = playChorus;
$('#next').onclick = () => {
  stopAnswerTimer();
  answerPlayer = destroyPlayer(answerPlayer); answerReady = false;
  player = destroyPlayer(player); playerReady = false;
  drawRandom();
};
$('#toHome').onclick = goHome;
document.querySelectorAll('.toHome').forEach(b => { b.onclick = goHome; });
$('#resetBtn').onclick = () => {
  if (!confirm('出た曲の記録をリセットしますか？')) return;
  used.clear(); saveUsed(); goHome();
};
$('#fullscreenBtn').onclick = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen && document.documentElement.requestFullscreen();
};
document.addEventListener('keydown', e => {
  if (e.key !== 'ArrowRight' && e.key !== 'PageDown') return;
  if (!$('#play').hidden) { e.preventDefault(); showAnswer(); }
  else if (!$('#result').hidden) { e.preventDefault(); $('#next').click(); }
});


// Presentation helpers: keep the HTML button structure intact.
function setControlLabel(id, text) {
  const button = $('#' + id);
  const label = button.querySelector('.control-copy strong');
  if (label) label.textContent = text;
  else button.textContent = text;
}
function setStatus(message, state) {
  const badge = $('#status');
  badge.dataset.state = state;
  const label = badge.querySelector('span:last-child');
  if (label) label.textContent = message;
  else badge.textContent = message;
}
function celebrate() {
  const layer = $('#celebration');
  if (!layer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  layer.replaceChildren();
  const colors = ['#e9686b','#f2c969','#77a9d7','#9984cb','#62b7a5'];
  for (let i = 0; i < 48; i++) {
    const piece = document.createElement('i');
    piece.style.left = (Math.random() * 100) + 'vw';
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty('--x', (Math.random() * 170 - 85) + 'px');
    piece.style.animationDelay = (Math.random() * 0.5) + 's';
    layer.appendChild(piece);
  }
  setTimeout(() => layer.replaceChildren(), 3400);
}
$('#brandHome')?.addEventListener('click', event => {
  event.preventDefault();
  goHome();
});
