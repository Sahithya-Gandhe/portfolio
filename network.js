// Circuit network background, shared by index and portfolio pages: blue nodes, some red, linking to the pointer
function startNetwork(hero, reducedMotion) {

    const canvas = document.createElement('canvas');
    canvas.className = 'hero-net';
    canvas.setAttribute('aria-hidden', 'true');
    hero.prepend(canvas);

    const ctx = canvas.getContext('2d');
    const LINK = 130;
    const pointer = { x: -999, y: -999 };
    let nodes = [], w = 0, h = 0, blue = '', red = '', frame = null, visible = true;

    function readColors() {
        const css = getComputedStyle(document.body);
        blue = css.getPropertyValue('--arc-reactor-glow').trim();
        red = css.getPropertyValue('--spider-red').trim();
    }

    function resize() {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const newW = hero.clientWidth, newH = hero.clientHeight;
        if (newW === w && newH === h) return;
        w = newW;
        h = newH;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.min(80, Math.round(w * h / 13000));
        nodes = Array.from({ length: count }, (_, i) => ({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            red: i % 5 === 0
        }));
        draw();
    }

    function link(a, b, reach, strength) {
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d > reach) return;
        ctx.globalAlpha = (1 - d / reach) * strength;
        ctx.strokeStyle = a.red ? red : blue;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        nodes.forEach((n, i) => {
            for (let j = i + 1; j < nodes.length; j++) link(n, nodes[j], LINK, 0.35);
            link(n, pointer, 190, 0.7);
            ctx.globalAlpha = 0.8;
            ctx.fillStyle = n.red ? red : blue;
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.red ? 2.4 : 1.7, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    function tick() {
        nodes.forEach(n => {
            n.x += n.vx;
            n.y += n.vy;
            if (n.x < 0 || n.x > w) n.vx *= -1;
            if (n.y < 0 || n.y > h) n.vy *= -1;
        });
        draw();
        frame = requestAnimationFrame(tick);
    }

    // Animate only while the hero is on screen
    function update() {
        cancelAnimationFrame(frame);
        if (visible && !reducedMotion) frame = requestAnimationFrame(tick);
    }

    readColors();
    resize();
    new ResizeObserver(resize).observe(hero);
    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        update();
    }).observe(hero);
    new MutationObserver(() => { readColors(); draw(); })
        .observe(document.body, { attributes: true, attributeFilter: ['data-theme'] });

    if (!reducedMotion) {
        hero.addEventListener('pointermove', e => {
            const r = hero.getBoundingClientRect();
            pointer.x = e.clientX - r.left;
            pointer.y = e.clientY - r.top;
        });
        hero.addEventListener('pointerleave', () => { pointer.x = pointer.y = -999; });
    }
}
