const $ = s => document.querySelector(s);

let data,
    theme,
    quiz,
    selected = null;

function show(id) {
    ['themes', 'quizzes', 'question', 'answer'].forEach(x =>
        $('#' + x).hidden = x !== id
    );
}

// Reload quiz definitions so edits to quiz.json are picked up immediately.
fetch('quiz.json?' + Date.now(), { cache: 'no-store' })
    .then(r => r.json())
    .then(d => {
        data = d;
        $('#title').textContent = d.settings.title;
        $('#prompt').textContent = d.settings.theme_prompt;
        renderThemes();
    });

function renderThemes() {
    show('themes');
    $('#themeGrid').innerHTML = '';

    data.themes
        .filter(t => t.enabled !== false)
        .sort((a, b) => a.order - b.order)
        .forEach(t => {
            let b = document.createElement('button');
            b.className = 'card';
            b.innerHTML = `<h2>${t.icon} ${t.name}</h2><p>${t.description}</p>`;
            b.onclick = () => openTheme(t);
            $('#themeGrid').appendChild(b);
        });
}

function openTheme(t) {
    theme = t;

    let qs = t.quizzes
        .filter(q => q.enabled !== false)
        .sort((a, b) => a.order - b.order);

    if (qs.length === 1)
        return openQuiz(qs[0]);

    show('quizzes');
    $('#themeTitle').textContent = t.name;
    $('#quizGrid').innerHTML = '';

    qs    .forEach((q, i) => {
        let b = document.createElement('button');
        b.className = 'card';
        b.innerHTML = `<h2>${String(i+1).padStart(2,'0')}</h2><p>${q.panel_name}</p>`;
        b.onclick = () => openQuiz(q);
        $('#quizGrid').appendChild(b);
    });
}

function openQuiz(q) {
    quiz = q;
    selected = null;
    show('question');
    $('#qtext').textContent = q.question;
    $('#choices').innerHTML = '';

    let img = $('#qimage'),
        path = q.media?.question_image;
    img.hidden = !path;

    if (path)
        img.src = path + '?' + Date.now();

    if (q.type === 'choice') {
        q.choices.forEach((x, i) => {
            let b = document.createElement('button');
            b.className = 'choice';
            b.textContent = 'ABCD'[i] + ' ' + x;
            b.onclick = () => {
                selected = i;
                document.querySelectorAll('.choice').forEach(y =>
                    y.classList.remove('selected')
                );
                b.classList.add('selected');
            };
            $('#choices').appendChild(b);
        });
    } else
        $('#choices').innerHTML = '<div class="card">みんなで相談して答えてみよう</div>';
}

$('#reveal').onclick = () => {
    if (quiz.type === 'choice' && selected === null)
        return;

    show('answer');
    $('#atext').textContent = quiz.answer;
    $('#explain').textContent = quiz.explanation;
};

$('#home').onclick = renderThemes;
$('#themeBack').onclick = renderThemes;
