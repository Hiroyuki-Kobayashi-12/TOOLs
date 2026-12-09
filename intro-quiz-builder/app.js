let data,
    song,
    player,
    ap,
    timer,
    ready = false;

const $ = s => document.querySelector(s);

window.onYouTubeIframeAPIReady = () => {
    ready = true;
    $('#status').textContent = '準備完了';
};

const api = document.createElement('script');
api.src = 'https://www.youtube.com/iframe_api';
document.head.appendChild(api);

// Reload the data without relying on a cached copy.
fetch('songs.json?' + Date.now(), { cache: 'no-store' })
    .then(r => r.json())
    .then(d => {
        data = d;
        render();
    });

function render() {
    $('#cards').innerHTML = '';

    data.sets[0].songs.forEach((s, i) => {
        let b = document.createElement('button');
        b.className = 'card';
        b.innerHTML = `<h2>${'ABC'[i]}</h2><p>${s.panel_name}</p>`;
        b.onclick = () => openSong(s);
        $('#cards').appendChild(b);
    });
}

function openSong(s) {
    song = s;
    $('#cards').hidden = true;
    $('#play').hidden = false;
    $('#result').hidden = true;
    $('#prompt').textContent =
        s.mode === 'intro' ? 'イントロを聴いて答えよう' : '音のないMVを見て答えよう';
    $('#curtain').classList.toggle('off', s.mode !== 'intro');

    if (player?.destroy)
        player.destroy();

    if (ready)
        player = new YT.Player('player', {
            videoId: s.youtube_id,
            playerVars: { controls: 0, rel: 0 },
            events: {
                onReady: e => {
                    e.target.seekTo(0);
                    s.mode === 'mv' ? e.target.mute() : e.target.unMute();
                    $('#status').textContent = '準備完了';
                }
            }
        });
}

function segment(end) {
    if (!player)
        return;

    // Start at zero and stop playback at the selected quiz boundary.
    clearInterval(timer);
    player.seekTo(0, true);
    song.mode === 'mv' ? player.mute() : player.unMute();
    player.playVideo();

    timer = setInterval(() => {
        if (player.getCurrentTime() >= end) {
            player.pauseVideo();
            clearInterval(timer);
        }
    }, 100);
}

$('#normal').onclick = () => segment(song.quiz_end);
$('#hint').onclick = () => segment(song.hint_end);
$('#restart').onclick = () => {
    clearInterval(timer);
    player?.pauseVideo();
    player?.seekTo(0, true);
};

$('#answer').onclick = () => {
    player?.pauseVideo();
    $('#play').hidden = true;
    $('#result').hidden = false;
    $('#title').textContent = song.title;
    $('#artist').textContent = song.artist;

    if (ap?.destroy)
        ap.destroy();

    ap = new YT.Player('answerPlayer', {
        videoId: song.youtube_id,
        playerVars: { controls: 1, rel: 0 }
    });
};

$('#chorus').onclick = () => {
    ap.seekTo(song.answer_start, true);
    ap.unMute();
    ap.playVideo();
    clearInterval(timer);

    timer = setInterval(() => {
        if (ap.getCurrentTime() >= song.answer_end) {
            ap.pauseVideo();
            clearInterval(timer);
        }
    }, 100);
};

$('#back').onclick = () => {
    $('#result').hidden = true;
    $('#cards').hidden = false;
};
