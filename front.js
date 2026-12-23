// Welcome page: live seconds ring, network background and the way in.
(function () {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.dataset.theme = localStorage.getItem('theme') || 'dark';

    const front = document.getElementById('front');
    const enter = document.getElementById('enter');
    const hand = document.getElementById('hand');
    const tickGroup = document.getElementById('ticks');

    // 60 ticks, one per second
    const ticks = Array.from({ length: 60 }, (_, i) => {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', 200);
        line.setAttribute('x2', 200);
        line.setAttribute('y1', 4);
        line.setAttribute('y2', i % 5 ? 13 : 18);
        line.setAttribute('transform', `rotate(${i * 6} 200 200)`);
        line.setAttribute('class', i % 5 ? 'tick' : 'tick five');
        tickGroup.appendChild(line);
        return line;
    });

    function syncClock() {
        const now = new Date();
        const seconds = now.getSeconds();
        ticks.forEach((tick, i) => tick.classList.toggle('lit', i <= seconds));
        setTimeout(syncClock, 1000 - now.getMilliseconds());
    }
    function syncHand() {
        const now = new Date();
        hand.style.animationDelay = `-${now.getSeconds() + now.getMilliseconds() / 1000}s`;
    }
    syncHand();
    syncClock();

    startNetwork(front, reducedMotion);

    enter.addEventListener('click', event => {
        // Leave new-tab clicks and reduced motion to the plain link
        if (reducedMotion || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        front.classList.add('leaving');
        setTimeout(() => { window.location.href = enter.href; }, 450);
    });

    // Reset when the visitor comes back with the browser's Back button
    window.addEventListener('pageshow', () => front.classList.remove('leaving'));
})();
