// Page side of "Ask My Portfolio". The search itself is in ask-engine.js.
(() => {
    const form = document.getElementById('askForm');
    if (!form || typeof createAskEngine !== 'function') return;

    const ask = createAskEngine();
    const input = document.getElementById('askInput');
    const $ = id => document.getElementById(id);
    const samples = [...document.querySelectorAll('.ask')];
    let highlight;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)');
    const KIND = { project: 'Project', job: 'Job', skill: 'Skills', contact: 'Contact', about: 'Profile' };

    const make = (tag, className, text) => {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (text) el.textContent = text;
        return el;
    };

    // The part of the page an item describes
    function cardFor({ group, title }) {
        const selector = { project: '.tile', job: '.job', skill: '.skill-panel' }[group];
        if (selector) return [...document.querySelectorAll(selector)].find(card => card.querySelector('h3').textContent.trim() === title);
        return document.querySelector(title === 'Resume' || group === 'about' ? '.hero-content' : '#contact');
    }

    function goTo(item) {
        const card = cardFor(item);
        if (!card) return;
        const behavior = calm.matches ? 'instant' : 'smooth';
        const track = card.closest('.track');
        if (track) track.scrollTo({ left: card.offsetLeft - track.offsetLeft - (track.clientWidth - card.offsetWidth) / 2, behavior });
        // offsetTop ignores the sections' slide-in animation, which would skew the target
        let top = 0;
        for (let el = card; el; el = el.offsetParent) top += el.offsetTop;
        const room = Math.max(90, (window.innerHeight - card.offsetHeight) / 2);
        window.scrollTo({ top: top - room, behavior });
        card.setAttribute('tabindex', '-1');
        card.focus({ preventScroll: true });
        document.querySelectorAll('.found').forEach(old => old.classList.remove('found'));
        clearTimeout(highlight);
        card.classList.add('found');
        highlight = setTimeout(() => card.classList.remove('found'), 3500);
    }

    function show(question) {
        const result = ask(question);
        samples.forEach(b => b.setAttribute('aria-pressed', String(b.textContent.trim() === question)));
        $('askedText').textContent = question;
        $('askAnswer').textContent = result.answer;

        $('askSources').replaceChildren(...result.sources.map(({ item }) => {
            const button = make('button', 'source');
            button.type = 'button';
            button.append(make('span', '', KIND[item.group]), make('strong', '', item.title));
            button.setAttribute('aria-label', `Show ${item.title} on this page`);
            button.addEventListener('click', () => goTo(item));
            return button;
        }));

        $('askSummary').textContent = result.found
            ? `Compared your question with ${result.compared} entries.`
            : `Compared your question with ${result.compared} entries. None was close enough.`;
        $('askScores').replaceChildren(...result.ranked.slice(0, 5).filter(r => r.score >= 0.01).map(({ item, score }) => {
            const percent = Math.round(score * 100);
            const row = make('li', result.found && result.sources.some(s => s.item === item) ? 'used' : '');
            const bar = make('span', 'bar');
            const fill = make('span');
            fill.style.setProperty('--score', score);
            bar.append(fill);
            row.append(make('span', 'name', item.group === 'job' ? `${item.title} (job)` : item.title), make('span', 'percent', `${percent}%`), bar);
            return row;
        }));

        const panel = $('askPanel');
        panel.classList.remove('fresh');
        void panel.offsetWidth; // restart the reveal
        panel.classList.add('fresh');
    }

    form.addEventListener('submit', event => {
        event.preventDefault();
        const question = input.value.trim();
        if (question) show(question);
        else input.focus();
    });
    samples.forEach(button => button.addEventListener('click', () => {
        input.value = button.textContent.trim();
        show(input.value);
    }));

    // Skills lead here: picking one asks about it
    document.querySelectorAll('.skill-panel button').forEach(button => button.addEventListener('click', () => {
        input.value = `Have you used ${button.textContent.trim()}?`;
        show(input.value);
        const panel = $('askPanel');
        document.getElementById('ask').scrollIntoView({ behavior: calm.matches ? 'instant' : 'smooth' });
        panel.focus({ preventScroll: true });
    }));

    show(samples[0].textContent.trim());
})();
