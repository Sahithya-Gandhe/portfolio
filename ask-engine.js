// Search engine behind "Ask My Portfolio". Runs entirely in the browser.
// Each item below becomes a TF-IDF vector; a question is compared with all of
// them by cosine similarity, then re-ranked by what the question is asking for.
// To teach it something new, add an item to ASK_ITEMS.
const ASK_ITEMS = [
    { group: 'about', title: 'About me', text: 'who are you introduce yourself about sahithya gande background summary ai backend engineer production grade ai applications rag pipelines scalable backend systems python fastapi node.js typescript', answer: "I'm Sahithya Gande, an AI and backend engineer. I build production-grade AI applications, RAG pipelines and secure, low-latency backend systems." },
    { group: 'contact', title: 'Contact', text: 'contact email hire reach message talk linkedin github leetcode phone call touch connect available freelance opportunity interview', answer: 'Email me at sahithyagandhe@gmail.com or use the contact form on this page. I am also on LinkedIn and GitHub.' },
    { group: 'contact', title: 'Location', text: 'location located based live city hyderabad telangana india where', answer: "I'm based in Hyderabad, Telangana." },
    { group: 'contact', title: 'Resume', text: 'resume cv download pdf', answer: 'Use the Download Resume button at the top of this page.' },

    { group: 'job', title: 'Cyond', when: 'July 2026 to now', role: 'Software Development Engineer (SDE-1)', text: 'current job present now ai platform scalable ai workflows backend microservices low latency rest apis typescript node.js python data pipelines code reviews database modeling api validation ci/cd deployment', answer: "I'm a Software Development Engineer (SDE-1) at Cyond, since July 2026. I work on its core AI platform: AI workflows, backend microservices and low-latency REST APIs in TypeScript, Node.js and Python." },
    { group: 'job', title: 'Altiberg Technologies', when: 'January to June 2026', role: 'Full Stack Development Engineer', text: 'altiberg full stack production ready backends postgresql schemas prisma orm redis caching secure authentication authorization jwt token validation access control security sql query optimization performance concurrent requests', answer: 'At Altiberg Technologies (January to June 2026) I was a Full Stack Development Engineer. I built backends with PostgreSQL, Prisma ORM and Redis caching, added JWT-based access control, and fixed production bottlenecks through SQL tuning.' },
    { group: 'job', title: 'Nexxify Inc.', when: 'April 2025 to now', role: 'Full Stack Developer, Managing Director', text: 'nexxify founder managing director lead leadership full stack scalable applications mongodb aggregation pipelines aws lambda asynchronous processing backend routing request validation schema data integrity performance', answer: "At Nexxify I'm Full Stack Developer and Managing Director, since April 2025. I improved processing efficiency by 25% with optimized MongoDB pipelines and moved heavy tasks to AWS Lambda." },
    { group: 'job', title: 'PathCreators', when: 'May to August 2024', role: 'Web Development Intern', text: 'pathcreators internship intern web development responsive mobile first design debugging support tickets cross browser compatibility html css javascript', answer: 'I was a Web Development Intern at PathCreators from May to August 2024. I built responsive interfaces and cut support tickets by 15% through debugging.' },

    { group: 'project', title: 'MySifarish', text: 'mysifarish sifarish ai powered ai search ai ranking ai recommendations rag discovery engine recommendation recommendations places movies books semantic embeddings vector search ml ranking knowledge graph trust python fastapi node.js express.js vector databases postgresql prisma orm redis aws firebase', answer: 'MySifarish is an AI and RAG discovery engine. It recommends places, movies and books using semantic embeddings, vector search and an ML ranking system tied to a knowledge graph of who trusts whom.' },
    { group: 'project', title: 'Cyond', text: 'construction building inspection inspections ndt structural health safety audits booking engineers', answer: 'Cyond is a construction tech platform. I built interfaces for virtual building inspections, NDT service bookings and structural safety audits.' },
    { group: 'project', title: 'HourGym', text: 'hourgym hour gym fitness workout booking reservation engine multi tenant scheduling availability mobile app postgresql express.js node.js next.js rest apis concurrency', answer: 'HourGym is a multi-tenant gym reservation engine. I designed its PostgreSQL scheduling with atomic updates, and REST APIs shared by web and mobile.' },
    { group: 'project', title: 'Kummify', text: 'kummify nutrition food saas jwt authentication security mongodb aggregation express.js node.js react.js metrics', answer: 'Kummify is a personalized nutrition SaaS. I built its JWT-secured backend and tuned MongoDB pipelines to produce full nutrition metrics in under 5 seconds.' },
    { group: 'project', title: 'Nutrimony', text: 'nutrimony nutrition diet food health saas personalized reports authentication mongodb express.js react.js node.js', answer: 'Nutrimony is a personalized nutrition platform with secure sign-in and custom reports.' },
    { group: 'project', title: 'Zeeva by Omni', text: 'zeeva omni ecommerce commerce marketplace store shop seafood meat inventory delivery logistics backend', answer: 'Zeeva is a premium meat and seafood marketplace. I worked on its backend: delivery logistics, real-time inventory and secure APIs.' },
    { group: 'project', title: 'Sri Datta Hospitals', text: 'hospital hospitals healthcare health medical doctor patient appointment booking crm website', answer: 'Sri Datta Hospitals is a hospital website with doctor search and appointment booking, backed by a CRM for patients, staff and tasks.' },
    { group: 'project', title: 'Sri Agastheeswara Temple', text: 'temple agastheeswara devasthanam devotional donation donations annadanam upi payment management website', answer: 'Sri Agastheeswara Temple is a temple portal with an Annadanam and donation system using UPI, plus a management module.' },
    { group: 'project', title: 'NOC Management System', text: 'noc certificate college student approval workflow management automation react.js express.js firebase node.js', answer: 'The NOC Management System puts college approvals online. Automated validation and status tracking cut turnaround from days to hours.' },
    { group: 'project', title: 'Re-Book Hub', text: 'rebook re-book hub books student resale ecommerce commerce store shop sell buy stationery html css javascript supabase authentication', answer: 'Re-Book Hub is a store where students buy and sell used books and stationery, with sign-in, profiles and listings on Supabase.' },
    { group: 'project', title: 'AI Virtual Assistant', text: 'ai virtual assistant voice recognition speech automation html css javascript', answer: 'The AI Virtual Assistant answers questions and automates everyday tasks through voice recognition.' },
    { group: 'project', title: 'Loomy Labs', text: 'loomy labs ai education edtech learning modules generative ai students react.js node.js', answer: 'Loomy Labs is an AI education platform. I integrated generative AI for personalized learning modules and built its React interfaces and Node.js services.' },
    { group: 'project', title: 'AI Chatbot with RAG', text: 'ai chatbot chat bot rag langchain llm conversational sources retrieval', answer: 'AI Chatbot with RAG is a LangChain chatbot that uses RAG to pull context from several sources and answer more accurately.' },

    { group: 'skill', title: 'GenAI and ML', terms: ['LLMs', 'Prompt Engineering', 'RAG', 'Embeddings', 'Semantic Search', 'Vector Databases', 'Document Chunking', 'Cosine Similarity', 'Streaming', 'ML Ranking', 'Ollama', 'Knowledge Graphs', 'Scikit-learn', 'PyTorch', 'NumPy', 'Pandas'], text: 'ai genai machine learning ml artificial intelligence models ranking' },
    { group: 'skill', title: 'Languages', terms: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C'], text: 'programming languages code coding' },
    { group: 'skill', title: 'Frontend', terms: ['React.js', 'Next.js', 'HTML', 'CSS', 'Responsive UI Design', 'API Integration'], text: 'frontend interface ui web design' },
    { group: 'skill', title: 'Backend and APIs', terms: ['FastAPI', 'Node.js', 'Express.js', 'REST APIs', 'Microservices', 'Middleware', 'Async Programming', 'Prisma ORM', 'Mongoose', 'Pydantic', 'Zod', 'JWT', 'OAuth', 'Password Hashing'], text: 'backend server api authentication security' },
    { group: 'skill', title: 'Databases and cloud', terms: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'AWS', 'EC2', 'Lambda', 'S3', 'CloudFront', 'Firebase', 'Supabase'], text: 'database databases cloud storage caching hosting' },
    { group: 'skill', title: 'DevOps and tools', terms: ['Git', 'GitHub Actions', 'CI/CD', 'Docker', 'Linux', 'Postman', 'PM2', 'Nginx', 'HTTPS'], text: 'devops tools deployment deploy infrastructure' }
];

function createAskEngine(items = ASK_ITEMS) {
    const STOP = new Set(('a an and any are as at be been by can could did do does done for from had has have having he her how i if in into is it its just know like made make many me more most much my of on one or our please show she so some tell than that the their them there these they this to up us use used using want was were what when where which who why will with would you your youre ive im about ever good best work worked working give get list see explain kind type things thing familiar comfortable').split(' '));
    const GENERIC = new Set(['project', 'skill', 'experience', 'job', 'company', 'built', 'technology', 'stack', 'portfolio', 'career', 'role', 'app', 'website', 'year', 'time', 'other', 'all', 'recent', 'develop']);
    // Different words for the same thing
    const SAME = {
        reactjs: 'react.js', react: 'react.js', next: 'next.js', nextjs: 'next.js', node: 'node.js', nodejs: 'node.js',
        express: 'express.js', expressjs: 'express.js', postgres: 'postgresql', mongo: 'mongodb', js: 'javascript', ts: 'typescript', py: 'python',
        prisma: 'prisma orm', cicd: 'ci/cd', sklearn: 'scikit-learn', genai: 'generative ai', gpt: 'llm', llms: 'llm', chatgpt: 'llm', rest: 'rest apis',
        shopping: 'ecommerce', shop: 'ecommerce', 'e-commerce': 'ecommerce', employer: 'job', employed: 'job', employment: 'job', occupation: 'job', position: 'job', companies: 'company',
        built: 'built', build: 'built', building: 'building', apps: 'app', application: 'app', applications: 'app', site: 'website', sites: 'website',
        tech: 'technology', technologies: 'technology', doctors: 'doctor', clinic: 'hospital', medicine: 'medical', school: 'education', exercise: 'fitness', recommender: 'recommendation',
        db: 'database', login: 'authentication', auth: 'authentication', secure: 'security', speech: 'voice', mail: 'email', 'e-mail': 'email', embedding: 'embeddings', bot: 'chatbot', movie: 'movies', place: 'places'
    };

    const clean = text => ` ${text.toLowerCase().replace(/c\+\+/g, 'cpp').replace(/c#/g, 'csharp').replace(/['’]/g, '').replace(/\be commerce\b/g, 'ecommerce').replace(/\b(node|next|react|express) js\b/g, '$1.js').replace(/[^a-z0-9.+#/-]+/g, ' ').replace(/\bci ?\/ ?cd\b/g, 'cicd').replace(/\//g, ' ').replace(/[./-]+(?=\s|$)/g, '')} `;
    const singular = word => word.length > 4 && word.endsWith('s') && !/(ss|us|is|js)$/.test(word) ? word.slice(0, -1) : word;
    const canon = word => singular(SAME[word] || SAME[singular(word)] || word);
    const words = text => clean(text).split(' ').filter(Boolean).flatMap(w => canon(w).split(' ')).map(singular);

    // Every named technology, so "have you used X" can be answered exactly
    const terms = items.flatMap(item => (item.terms || []).map(name => ({ name, home: item, key: words(name).join(' ') })));

    // ---- Index
    const docs = items.map((item, index) => {
        const counts = new Map();
        const add = (text, weight) => words(text).forEach(w => { if (!STOP.has(w)) counts.set(w, (counts.get(w) || 0) + weight); });
        add(item.title, 2);
        add(item.text, 1);
        add((item.terms || []).join(' '), 1);
        add(item.role || '', 1);
        return { item, index, counts, flat: ` ${words(`${item.title} ${item.text} ${item.role || ''}`).join(' ')} ` };
    });
    const df = new Map();
    docs.forEach(d => d.counts.forEach((_, w) => df.set(w, (df.get(w) || 0) + 1)));
    const idf = w => Math.log(1 + docs.length / df.get(w));
    docs.forEach(d => {
        d.vector = new Map([...d.counts].map(([w, n]) => [w, (1 + Math.log(n)) * idf(w)]));
        d.length = Math.hypot(...d.vector.values());
    });
    // Pull lengths toward the average so detailed entries are not marked down for saying more
    const average = docs.reduce((sum, d) => sum + d.length, 0) / docs.length;
    docs.forEach(d => { d.length = Math.sqrt(d.length * average); });
    const vocabulary = [...df.keys(), ...GENERIC];

    function distance(a, b) {
        let row = Array.from({ length: b.length + 1 }, (_, i) => i);
        for (let i = 1; i <= a.length; i++) {
            const next = [i];
            for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
            row = next;
        }
        return row[b.length];
    }
    // Forgive typing mistakes, but only in longer words ("java" must not become "javascript")
    function correct(word) {
        if (word.length < 5 || df.has(word) || GENERIC.has(word) || STOP.has(word)) return word;
        const limit = word.length >= 8 ? 2 : 1;
        let best = word, bestDistance = limit + 1;
        vocabulary.forEach(v => {
            if (v.length < 5 || Math.abs(v.length - word.length) > limit) return;
            const d = distance(word, v);
            if (d < bestDistance) { best = v; bestDistance = d; }
        });
        return best;
    }

    const join = list => list.length < 2 ? list.join('') : `${list.slice(0, -1).join(', ')} and ${list[list.length - 1]}`;

    return function ask(question) {
        const raw = clean(question);
        const all = words(question).map(correct).flatMap(w => canon(w).split(' '));
        const flat = ` ${all.join(' ')} `;
        const has = pattern => pattern.test(flat) || pattern.test(raw);

        const topic = [...new Set(all.filter(w => !STOP.has(w) && !GENERIC.has(w)))];
        const known = topic.filter(w => df.has(w));

        const wants = {
            contact: has(/ (contact|email|hire|hiring|reach|phone|call|message|linkedin|github|leetcode|freelance|connect|interview) /) && !has(/ github actions? /),
            place: has(/ (location|located|based|city|hyderabad|live) /),
            resume: has(/ (resume|cv) /),
            about: has(/ (who are you|who is|about you|about yourself|introduce|your name|about sahithya) /) || (topic.length === 1 && topic[0] === 'sahithya'),
            now: has(/ (current|currently|now|present|today) /),
            project: has(/ (project|built|app|website|portfolio) /),
            job: has(/ (job|experience|company|career|role|intern|internship) /) || has(/ (do|did|have) you (work|worked) /) || has(/ where .*work/),
            skill: has(/ (skill|technology|stack|tool|language|framework) /)
        };
        const named = docs.filter(d => ['job', 'project'].includes(d.item.group) &&
            words(d.item.title.replace(/ (Inc\.|Technologies|by Omni)$/, '')).every(w => flat.includes(` ${w} `)));
        const found = terms.filter(t => flat.includes(` ${t.key} `) && (t.name !== 'C' || has(/ c /)));

        // ---- Compare, then re-rank
        const queryVector = new Map(known.map(w => [w, idf(w)]));
        const queryLength = Math.hypot(...queryVector.values()) || 1;
        const ranked = docs.map(d => {
            let dot = 0;
            queryVector.forEach((v, w) => { dot += v * (d.vector.get(w) || 0); });
            const similarity = dot / (queryLength * d.length);
            const { group, title } = d.item;
            let score = similarity;
            if (named.includes(d)) score += 0.6 + (group === 'project' && wants.project ? 0.1 : 0) + (group === 'job' && !wants.project ? 0.1 : 0);
            if (found.some(t => d.item === t.home)) score += 0.12;
            if (found.some(t => d.flat.includes(` ${t.key} `))) score += 0.2;
            if (wants.contact && title === 'Contact') score += 0.8;
            if (wants.resume && title === 'Resume') score += 1;
            if (wants.place && title === 'Location') score += 0.7;
            if (wants.about && title === 'About me') score += 0.9;
            if (wants.job && wants.now && title === 'Cyond' && group === 'job') score += 0.8;
            if (wants[group] && (similarity > 0 || !known.length)) score += 0.15;
            return { item: d.item, index: d.index, score: Math.min(1, score) };
        }).sort((a, b) => b.score - a.score || a.index - b.index);

        const near = ranked.filter(r => r.score >= 0.13);
        const top = near[0];
        const result = (answer, sources) => ({ answer, sources: sources.slice(0, 4), ranked, topic: known.length ? known : [], compared: docs.length, found: true });
        const of = (group, list = near) => list.filter(r => r.item.group === group);
        const everything = group => ranked.filter(r => r.item.group === group).sort((a, b) => a.index - b.index);

        // ---- Answer, only ever from the items above
        if (!known.length && has(/^ (hi|hello|hey|namaste)( there)? $/)) return result("Hi! Ask me about a project, a job or a technology. For example: have you used Redis?", ranked.filter(r => r.item.title === 'About me'));
        const direct = wants.resume || wants.contact || wants.place || wants.about;
        if (direct && top && ['contact', 'about'].includes(top.item.group)) return result(top.item.answer, [top]);
        if (named.length) return result(top.item.answer, [top, ...near.slice(1).filter(r => named.some(d => d.item === r.item))]);
        if (wants.job && wants.now && !found.length) return result(top.item.answer, of('job'));

        if (found.length) {
            const names = [...new Set(found.map(t => t.name))];
            const uses = (r, t) => docs[r.index].flat.includes(` ${t.key} `);
            const work = ranked.filter(r => ['job', 'project'].includes(r.item.group));
            // Only claim several technologies together where all of them were used
            const usedIn = work.filter(r => found.every(t => uses(r, t)));
            const unknown = / (and|or) |,/i.test(question) ? topic.filter(w => !df.has(w)) : [];
            const missing = unknown.length ? ` I don't have anything here about ${join(unknown.map(w => raw.split(' ').find(r => r.startsWith(w)) || w))}.` : '';
            const homes = near.filter(r => found.some(t => t.home === r.item));
            const places = usedIn.slice(0, 3);
            const label = r => r.item.group === 'job' ? `at ${r.item.title.replace(/ Inc\.$/, '')}` : `in ${r.item.title}`;
            if (!places.length && found.length > 1) {
                const first = found.map(t => [t, work.find(r => uses(r, t))]);
                if (first.some(([, r]) => r)) return result(`Yes. ${first.map(([t, r]) => r ? `I've used ${t.name} ${label(r)}.` : `${t.name} is among my skills.`).join(' ')}${missing}`, [...new Set(first.map(([, r]) => r).filter(Boolean))]);
            }
            if (!places.length) return result(`Yes, ${join(names)} ${names.length > 1 ? 'are' : 'is'} among my skills, under ${join([...new Set(found.map(t => t.home.title))])}.${missing}`, homes);
            return result(`Yes, I've worked with ${join(names)} ${join(places.map(label))}.${places.length === 1 ? ` ${places[0].item.answer}` : ''}${missing}`, places);
        }
        if (!known.length && !(topic.length && topic.some(w => !df.has(w)))) {
            if (wants.project) return result(`I've built ${everything('project').length} projects, including MySifarish, Cyond and HourGym. Ask about any of them, or about a field such as healthcare or e-commerce.`, everything('project'));
            if (wants.job) return result('I work at Cyond as an SDE-1 and lead Nexxify as Full Stack Developer and Managing Director. Before that I was at Altiberg Technologies and PathCreators.', everything('job'));
            if (wants.skill) return result(`My skills cover ${join(everything('skill').map(r => r.item.title))}.`, everything('skill'));
        }
        if (top && known.length >= topic.length / 2) {
            const projects = of('project').filter(r => r.score >= top.score * 0.65);
            if (wants.project && projects.length > 1) return result(`${projects.length > 4 ? 'Several projects fit, starting with' : 'These projects fit:'} ${join(projects.slice(0, 4).map(r => r.item.title))}. ${projects[0].item.answer}`, projects);
            const lead = wants.project && projects.length ? projects[0] : wants.job && of('job').length ? of('job')[0] : top;
            const rest = near.filter(r => r !== lead && r.score >= lead.score * 0.45);
            return result(lead.item.answer || `${lead.item.title}: I work with ${join(lead.item.terms.slice(0, 11))}.`, [lead, ...rest]);
        }
        return { answer: "I don't have anything about that here. Try asking about a project, a job or a technology, or send me a message.", sources: ranked.filter(r => r.item.title === 'Contact'), ranked: ranked.map(r => ({ ...r, score: Math.min(r.score, 0.05) })), topic, compared: docs.length, found: false };
    };
}

if (typeof module !== 'undefined') module.exports = { createAskEngine, ASK_ITEMS };
