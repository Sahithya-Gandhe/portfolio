// "How I Build AI": walks a sample question through a simplified recommendation pipeline.
// Everything here is illustrative sample data; nothing is sent anywhere.
function initPipeline(reducedMotion) {
    const list = document.getElementById('steps');
    if (!list) return;

    const steps = [...list.children];
    const buttons = [...document.querySelectorAll('.ask')];
    const out = name => list.querySelector(`[data-out="${name}"]`);
    const STEP_MS = 750;
    let timers = [];

    const samples = [
        {
            question: 'A quiet cafe to work from', seed: 7,
            ranks: [['Corner Cafe', 94], ['Library Lounge', 81], ['Garden Bistro', 58]],
            answer: 'Corner Cafe: calm, good for long work sessions, and liked by people you trust.'
        },
        {
            question: 'A movie about space and family', seed: 23,
            ranks: [['Interstellar', 96], ['Contact', 79], ['The Martian', 61]],
            answer: 'Interstellar: a space story with a father and daughter at its heart.'
        },
        {
            question: 'A book to build better habits', seed: 41,
            ranks: [['Atomic Habits', 95], ['The Power of Habit', 84], ['Deep Work', 57]],
            answer: 'Atomic Habits: small, practical steps you can start today.'
        }
    ];

    // Repeatable random numbers, so each question always draws the same picture
    function random(seed) {
        return () => {
            seed = (seed * 16807) % 2147483647;
            return seed / 2147483647;
        };
    }

    function render(sample) {
        const rand = random(sample.seed * 991);
        out('question').textContent = sample.question;

        out('vector').innerHTML = Array.from({ length: 20 },
            () => `<span style="height:${Math.round(12 + rand() * 88)}%"></span>`).join('');

        const qx = 45 + rand() * 70, qy = 32 + rand() * 20;
        const dots = Array.from({ length: 26 }, () => ({ x: 4 + rand() * 152, y: 4 + rand() * 76 }))
            .map(d => ({ ...d, distance: Math.hypot(d.x - qx, d.y - qy) }))
            .sort((a, b) => a.distance - b.distance);
        const near = dots.slice(0, 3);
        out('space').innerHTML =
            `<circle class="reach" cx="${qx}" cy="${qy}" r="${near[2].distance + 5}" />` +
            near.map(d => `<line x1="${qx}" y1="${qy}" x2="${d.x}" y2="${d.y}" />`).join('') +
            dots.map((d, i) => `<circle class="${i < 3 ? 'near' : 'dot'}" cx="${d.x}" cy="${d.y}" r="${i < 3 ? 3.4 : 2.2}" />`).join('') +
            `<circle class="query" cx="${qx}" cy="${qy}" r="4.2" />`;

        out('ranks').innerHTML = sample.ranks
            .map(([name, score]) => `<li>${name}<span style="width:${score}%"></span></li>`).join('');
    }

    function run(index) {
        timers.forEach(clearTimeout);
        timers = [];
        const sample = samples[index];
        buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
        render(sample);

        if (reducedMotion) {
            out('answer').textContent = sample.answer;
            steps.forEach(step => step.classList.add('done'));
            return;
        }

        out('answer').textContent = '';
        steps.forEach(step => { step.classList.remove('active', 'done'); step.classList.add('waiting'); });
        steps.forEach((step, i) => {
            timers.push(setTimeout(() => {
                if (i) steps[i - 1].classList.replace('active', 'done');
                step.classList.remove('waiting');
                step.classList.add('active');
                if (i === steps.length - 1) out('answer').textContent = sample.answer;
            }, i * STEP_MS));
        });
        timers.push(setTimeout(() => steps[steps.length - 1].classList.replace('active', 'done'), steps.length * STEP_MS));
    }

    buttons.forEach((button, i) => button.addEventListener('click', () => run(i)));

    // Show the finished first example, then play it once when it scrolls into view
    render(samples[0]);
    new IntersectionObserver((entries, observer) => {
        if (!entries[0].isIntersecting) return;
        observer.disconnect();
        run(0);
    }, { threshold: 0.35 }).observe(steps[0]);
}
