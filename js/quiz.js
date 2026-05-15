/* ============================================================
   UNDERGROUND RP — QUIZ ENGINE
   - Picks 20 random questions from the bank each session
   - Shuffles answer order
   - 10-minute timer
   - Detailed result page with review & explanations
   ============================================================ */

const Quiz = (() => {
  const NUM_QUESTIONS = 20;
  const TIME_LIMIT_S = 600; // 10 minutes
  const PASS_PCT = 70;

  let session = null;     // { questions, current, answers, startedAt, timerId }

  /* ---------- Fisher-Yates shuffle ---------- */
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* Build a fresh exam session.
     - Picks NUM_QUESTIONS random questions from the bank.
     - For each question, shuffles the option order while tracking
       the new index of the correct answer. */
  function buildSession() {
    const bank = window.UG_DATA.questions;
    const picked = shuffle(bank).slice(0, Math.min(NUM_QUESTIONS, bank.length));

    const questions = picked.map(q => {
      // Build an indexable array of {ar,en,fr} options so the original
      // multilingual data survives shuffling.
      const orig = q.options.en.map((_, i) => ({
        ar: q.options.ar[i],
        en: q.options.en[i],
        fr: q.options.fr[i],
        wasCorrect: i === q.correct
      }));
      const shuffled = shuffle(orig);
      const newCorrect = shuffled.findIndex(o => o.wasCorrect);
      return {
        id: q.id,
        q: q.q,
        options: shuffled,
        correct: newCorrect,
        explain: q.explain
      };
    });

    return {
      questions,
      current: 0,
      answers: new Array(questions.length).fill(null),
      startedAt: Date.now(),
      timerId: null,
      finished: false
    };
  }

  /* ---------- Start ---------- */
  function start() {
    session = buildSession();
    renderQuestion();
    startTimer();
    document.getElementById('exam-intro-card').style.display = 'none';
    document.getElementById('exam-runner').style.display = 'block';
    document.getElementById('exam-result').style.display = 'none';
  }

  /* ---------- Timer ---------- */
  function startTimer() {
    const tEl = document.getElementById('exam-timer-val');
    const wrap = document.getElementById('exam-timer');

    function tick() {
      const elapsed = Math.floor((Date.now() - session.startedAt) / 1000);
      const remaining = Math.max(0, TIME_LIMIT_S - elapsed);
      const m = Math.floor(remaining / 60);
      const s = remaining % 60;
      tEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;

      wrap.classList.toggle('warning', remaining <= 120 && remaining > 60);
      wrap.classList.toggle('danger', remaining <= 60);

      if (remaining === 0) {
        clearInterval(session.timerId);
        finish(true);
      }
    }
    tick();
    session.timerId = setInterval(tick, 1000);
  }

  /* ---------- Render current question ---------- */
  function renderQuestion() {
    const q = session.questions[session.current];
    const lang = I18N.get();

    // Question text
    document.getElementById('exam-q-text').textContent = I18N.pick(q.q);
    document.getElementById('exam-q-current').textContent = session.current + 1;
    document.getElementById('exam-q-total').textContent = session.questions.length;

    // Progress bar
    const pct = ((session.current) / session.questions.length) * 100;
    document.getElementById('exam-progress-fill').style.width = pct + '%';

    // Options
    const optsEl = document.getElementById('exam-options');
    optsEl.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D', 'E', 'F'];

    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'exam-option';
      btn.dataset.idx = idx;
      if (session.answers[session.current] === idx) btn.classList.add('selected');

      const letter = `<span class="opt-letter">${letters[idx]}</span>`;
      btn.innerHTML = `${letter}<span class="opt-text">${escapeHTML(I18N.pick(opt))}</span>`;
      btn.addEventListener('click', () => selectOption(idx));
      optsEl.appendChild(btn);
    });

    // Next / Submit button
    const isLast = session.current === session.questions.length - 1;
    const nextBtn = document.getElementById('exam-next');
    nextBtn.querySelector('span').textContent = isLast
      ? I18N.pick(window.UG_DATA.ui.exam.submit)
      : I18N.pick(window.UG_DATA.ui.exam.next);
    nextBtn.disabled = session.answers[session.current] === null;
    nextBtn.style.opacity = nextBtn.disabled ? '.4' : '1';

    // Prev button visibility
    const prevBtn = document.getElementById('exam-prev');
    prevBtn.style.visibility = session.current === 0 ? 'hidden' : 'visible';
  }

  function selectOption(idx) {
    session.answers[session.current] = idx;
    document.querySelectorAll('.exam-option').forEach((el, i) => {
      el.classList.toggle('selected', i === idx);
    });
    const nextBtn = document.getElementById('exam-next');
    nextBtn.disabled = false;
    nextBtn.style.opacity = '1';
  }

  function next() {
    if (session.answers[session.current] === null) return;
    if (session.current === session.questions.length - 1) {
      finish(false);
    } else {
      session.current++;
      renderQuestion();
    }
  }

  function prev() {
    if (session.current > 0) {
      session.current--;
      renderQuestion();
    }
  }

  /* ---------- Finish & score ---------- */
  function finish(timedOut) {
    session.finished = true;
    clearInterval(session.timerId);

    const total = session.questions.length;
    let correct = 0;
    session.questions.forEach((q, i) => { if (session.answers[i] === q.correct) correct++; });
    const pct = Math.round((correct / total) * 100);
    const passed = pct >= PASS_PCT;

    // Hide runner
    document.getElementById('exam-runner').style.display = 'none';
    document.getElementById('exam-result').style.display = 'block';

    // Score ring
    const ringPct = pct;
    const circ = 2 * Math.PI * 90;
    const offset = circ - (ringPct / 100) * circ;
    document.getElementById('score-ring-fg').setAttribute('stroke-dasharray', circ);
    document.getElementById('score-ring-fg').setAttribute('stroke-dashoffset', offset);
    document.getElementById('score-ring-fg').setAttribute('stroke',
      passed ? 'url(#gradPass)' : 'url(#gradFail)');
    document.getElementById('score-ring-text').textContent = pct + '%';

    // Verdict
    const verdictEl = document.getElementById('exam-verdict');
    verdictEl.textContent = passed
      ? I18N.pick(window.UG_DATA.ui.exam.passed)
      : I18N.pick(window.UG_DATA.ui.exam.failed);
    verdictEl.className = 'verdict ' + (passed ? 'pass' : 'fail');

    // Sub text
    document.getElementById('exam-score-detail').innerHTML =
      `<b style="color:#fff">${correct}</b> / ${total} — ${pct}%`;

    if (passed) launchConfetti();

    renderReview();
  }

  function renderReview() {
    const wrap = document.getElementById('exam-review');
    wrap.innerHTML = '';
    const ui = window.UG_DATA.ui.exam;

    session.questions.forEach((q, i) => {
      const userIdx = session.answers[i];
      const ok = userIdx === q.correct;
      const userTxt = userIdx === null ? '—' : I18N.pick(q.options[userIdx]);
      const correctTxt = I18N.pick(q.options[q.correct]);

      const item = document.createElement('div');
      item.className = 'review-item ' + (ok ? 'ok' : 'bad');
      item.innerHTML = `
        <h4>${i + 1}. ${escapeHTML(I18N.pick(q.q))}</h4>
        <div class="line ${ok ? 'ok' : 'bad'}">
          ${escapeHTML(I18N.pick(ui.yourAnswer))}: <b>${escapeHTML(userTxt)}</b>
        </div>
        ${ok ? '' : `<div class="line ok">${escapeHTML(I18N.pick(ui.correct))}: <b>${escapeHTML(correctTxt)}</b></div>`}
        <div class="explain"><b>${escapeHTML(I18N.pick(ui.explanation))}:</b> ${escapeHTML(I18N.pick(q.explain))}</div>
      `;
      wrap.appendChild(item);
    });
  }

  function retry() {
    session = null;
    document.getElementById('exam-runner').style.display = 'none';
    document.getElementById('exam-result').style.display = 'none';
    document.getElementById('exam-intro-card').style.display = 'block';
  }

  /* ---------- Confetti (lightweight, no dep) ---------- */
  function launchConfetti() {
    const canvas = document.createElement('canvas');
    canvas.className = 'confetti';
    document.body.appendChild(canvas);
    const ctx = canvas.getContext('2d');
    const W = canvas.width = window.innerWidth;
    const H = canvas.height = window.innerHeight;
    const colors = ['#00e5ff', '#ffc107', '#ff9d00', '#ffffff', '#00ffa3'];
    const pieces = [];
    for (let i = 0; i < 160; i++) {
      pieces.push({
        x: W / 2 + (Math.random() - .5) * 200,
        y: H / 3 + (Math.random() - .5) * 100,
        vx: (Math.random() - .5) * 12,
        vy: -Math.random() * 14 - 4,
        g: 0.35,
        s: Math.random() * 7 + 3,
        c: colors[Math.floor(Math.random() * colors.length)],
        r: Math.random() * Math.PI,
        vr: (Math.random() - .5) * .25,
        life: 0
      });
    }
    let frame = 0;
    function tick() {
      frame++;
      ctx.clearRect(0, 0, W, H);
      pieces.forEach(p => {
        p.vy += p.g;
        p.x += p.vx;
        p.y += p.vy;
        p.r += p.vr;
        p.life++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s);
        ctx.restore();
      });
      if (frame < 200) requestAnimationFrame(tick);
      else canvas.remove();
    }
    tick();
  }

  function escapeHTML(s) {
    return String(s).replace(/[&<>"']/g, m =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  /* ---------- Public ---------- */
  return { start, next, prev, retry };
})();
