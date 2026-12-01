/* Competency Test Simulator — script.js
   Modul: Config · Rng/Shuffle · Session · Grader · Store · Timer · UI */
'use strict';

/* ───────── Config ───────── */
const Config = {
  SECONDS_PER_QUESTION: 60,   // durasi ujian = jumlah soal × nilai ini
  PASS_SCORE: 70,             // nilai minimal status "Lulus"
  COUNTS: [10, 20, 40, 'all'],
  UNITS: ['Unit 18', 'Unit 20', 'Unit 25', 'Unit 26', 'Unit 27'],
  STORAGE_KEY: 'cts.session.v1'
};

/* ───────── Pengacakan (Fisher-Yates) ───────── */
const Shuffle = {
  randInt(n) {                       // bilangan acak 0..n-1 tanpa modulo bias
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const max = Math.floor(0x100000000 / n) * n, buf = new Uint32Array(1);
      do { crypto.getRandomValues(buf); } while (buf[0] >= max);
      return buf[0] % n;
    }
    return Math.floor(Math.random() * n);
  },
  fisherYates(arr, randInt = Shuffle.randInt) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = randInt(i + 1);
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
};

/* ───────── Bank soal ───────── */
const Bank = {
  byId: Object.fromEntries(QUESTIONS.map(q => [q.id, q])),
  pool(unit) { return unit === 'all' ? QUESTIONS.slice() : QUESTIONS.filter(q => q.unit === unit); }
};

/* ───────── Sesi ujian ───────── */
const Session = {
  // Urutan opsi: opsi yang merujuk huruf lain dikunci (shuffleOptions=false);
  // opsi "Semua jawaban ..." (pinLast) selalu di posisi terakhir.
  orderOptions(q) {
    const ids = q.options.map(o => o.id);
    if (!q.shuffleOptions) return ids;
    const pinned = ids.filter(id => (q.pinLast || []).includes(id));
    const movable = ids.filter(id => !pinned.includes(id));
    return Shuffle.fisherYates(movable).concat(pinned);
  },
  create(unit, countChoice) {
    const pool = Bank.pool(unit);
    const shuffled = Shuffle.fisherYates(pool);
    const n = countChoice === 'all' ? shuffled.length : Math.min(Number(countChoice), shuffled.length);
    const picked = shuffled.slice(0, n);
    const now = Date.now(), duration = n * Config.SECONDS_PER_QUESTION;
    return {
      id: 's' + now.toString(36) + Math.random().toString(36).slice(2, 6),
      unit, countChoice,
      startedAt: now, durationSec: duration, endsAt: now + duration * 1000,
      order: picked.map(q => ({ id: q.id, opts: Session.orderOptions(q) })),  // tanpa kunci jawaban
      answers: {},        // { questionId: optionId }
      current: 0,
      submitted: false, finishedAt: null
    };
  }
};

/* ───────── Penilaian (satu-satunya tempat kunci dibaca) ───────── */
const Grader = {
  grade(session) {
    const items = session.order.map(item => {
      const q = Bank.byId[item.id];
      const selected = session.answers[item.id] || null;
      const status = selected === null ? 'skip' : (selected === q.correctAnswer ? 'ok' : 'bad');
      return { id: item.id, selected, correct: q.correctAnswer, status };
    });
    const total = items.length;
    const correct = items.filter(i => i.status === 'ok').length;
    const wrong = items.filter(i => i.status === 'bad').length;
    const empty = total - correct - wrong;
    const answered = correct + wrong;
    const score = total ? Math.round((correct / total) * 100) : 0;
    const accuracy = answered ? Math.round((correct / answered) * 1000) / 10 : 0;
    return { items, total, correct, wrong, empty, answered, score, accuracy, passed: score >= Config.PASS_SCORE };
  }
};

/* ───────── Penyimpanan lokal ───────── */
const Store = {
  save(s) { try { localStorage.setItem(Config.STORAGE_KEY, JSON.stringify(s)); } catch (e) { /* abaikan */ } },
  load() { try { return JSON.parse(localStorage.getItem(Config.STORAGE_KEY)); } catch (e) { return null; } },
  clear() { try { localStorage.removeItem(Config.STORAGE_KEY); } catch (e) { /* abaikan */ } }
};

/* ───────── Util ───────── */
const $ = id => document.getElementById(id);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const fmt = sec => { sec = Math.max(0, Math.round(sec)); const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60;
  const mm = String(m).padStart(2, '0'), ss = String(s).padStart(2, '0'); return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`; };
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const unitLabel = u => u === 'all' ? 'Semua Unit' : u;

/* ───────── Timer ───────── */
const Timer = {
  handle: null,
  start(session, onTick, onEnd) {
    Timer.stop();
    const tick = () => {
      const left = Math.ceil((session.endsAt - Date.now()) / 1000);
      onTick(Math.max(0, left));
      if (left <= 0) { Timer.stop(); onEnd(); }
    };
    tick(); Timer.handle = setInterval(tick, 250);
  },
  stop() { if (Timer.handle) { clearInterval(Timer.handle); Timer.handle = null; } }
};

/* ───────── UI ───────── */
const UI = {
  session: null, result: null, reviewIdx: 0,
  sel: { unit: 'all', count: 'all' },

  show(name) {
    ['dashboard', 'exam', 'result', 'review'].forEach(n => { $('screen-' + n).hidden = n !== name; });
    window.scrollTo(0, 0);
  },

  /* ---- Dashboard ---- */
  initDashboard() {
    $('total-questions').textContent = QUESTIONS.length;
    $('time-rule').textContent = Config.SECONDS_PER_QUESTION / 60;
    const unitBox = $('unit-options'); unitBox.textContent = '';
    const units = Config.UNITS.map(u => ({ v: u, t: u, n: Bank.pool(u).length }))
      .concat([{ v: 'all', t: 'Semua Unit', n: QUESTIONS.length }]);
    units.forEach(u => unitBox.appendChild(UI.choice('unit', u.v, u.t, `${u.n} soal`)));
    const countBox = $('count-options'); countBox.textContent = '';
    Config.COUNTS.forEach(c => countBox.appendChild(UI.choice('count', c, c === 'all' ? 'Semua soal' : `${c} soal`, '')));
    UI.syncChoices();
    $('btn-start').onclick = () => UI.startNew();
    UI.renderResumeBanner();
  },
  choice(group, value, title, sub) {
    const lab = el('label', 'choice'); lab.dataset.group = group; lab.dataset.value = value;
    const inp = el('input'); inp.type = 'radio'; inp.name = group; inp.value = value;
    inp.onchange = () => { UI.sel[group] = value; UI.syncChoices(); };
    lab.append(inp, el('b', '', title)); if (sub) lab.appendChild(el('small', '', sub));
    return lab;
  },
  syncChoices() {
    document.querySelectorAll('.choice').forEach(l => {
      const on = String(UI.sel[l.dataset.group]) === l.dataset.value;
      l.classList.toggle('selected', on); l.querySelector('input').checked = on;
    });
    const pool = Bank.pool(UI.sel.unit).length;
    const n = UI.sel.count === 'all' ? pool : Math.min(Number(UI.sel.count), pool);
    $('session-summary').textContent = `${unitLabel(UI.sel.unit)} · ${n} soal · ${Math.round(n * Config.SECONDS_PER_QUESTION / 60)} menit`;
  },
  renderResumeBanner() {
    const s = Store.load(), box = $('resume-banner');
    if (!s || !s.order) { box.hidden = true; return; }
    box.hidden = false;
    if (s.submitted) {
      $('resume-title').textContent = 'Hasil ujian terakhir tersedia';
      $('resume-text').textContent = `${unitLabel(s.unit)} · ${s.order.length} soal`;
      $('btn-resume').textContent = 'Lihat Hasil';
      $('btn-resume').onclick = () => { UI.session = s; UI.showResult(); };
    } else {
      $('resume-title').textContent = 'Ada ujian yang belum selesai';
      $('resume-text').textContent = `${unitLabel(s.unit)} · ${Object.keys(s.answers).length}/${s.order.length} terjawab · sisa ${fmt((s.endsAt - Date.now()) / 1000)}`;
      $('btn-resume').textContent = 'Lanjutkan Ujian';
      $('btn-resume').onclick = () => { UI.session = s; UI.enterExam(); };
    }
  },
  startNew() {
    const pending = Store.load();
    if (pending && !pending.submitted && !confirm('Ujian sebelumnya belum selesai dan akan dihapus. Mulai sesi baru?')) return;
    UI.session = Session.create(UI.sel.unit, UI.sel.count);   // acak ulang soal & opsi
    Store.save(UI.session);
    UI.enterExam();
  },

  /* ---- Ujian ---- */
  enterExam() {
    const s = UI.session;
    if (Date.now() >= s.endsAt) { UI.submit(true); return; }
    $('exam-unit').textContent = unitLabel(s.unit);
    UI.show('exam');
    UI.renderQuestion();
    Timer.start(s, left => {
      $('timer-text').textContent = fmt(left);
      $('timer').classList.toggle('low', left <= 60);
    }, () => UI.submit(true));
  },
  renderQuestion() {
    const s = UI.session, item = s.order[s.current], q = Bank.byId[item.id];
    $('q-number').textContent = `Soal ${s.current + 1} dari ${s.order.length}`;
    const done = s.answers[item.id] !== undefined;
    const st = $('q-status'); st.textContent = done ? 'Sudah dijawab' : 'Belum dijawab'; st.classList.toggle('done', done);
    $('q-text').textContent = q.question;
    const box = $('q-options'); box.textContent = '';
    item.opts.forEach((oid, i) => {
      const opt = q.options.find(o => o.id === oid);
      const lab = el('label', 'option' + (s.answers[item.id] === oid ? ' selected' : ''));
      const inp = el('input'); inp.type = 'radio'; inp.name = 'ans'; inp.value = oid; inp.checked = s.answers[item.id] === oid;
      inp.onchange = () => UI.answer(item.id, oid);
      lab.append(inp, el('span', 'opt-letter', LETTERS[i]), el('span', 'opt-text', opt.text));
      box.appendChild(lab);
    });
    $('btn-prev').disabled = s.current === 0;
    $('btn-next').disabled = s.current === s.order.length - 1;
    $('btn-prev').onclick = () => UI.go(s.current - 1);
    $('btn-next').onclick = () => UI.go(s.current + 1);
    $('btn-finish').onclick = () => UI.openModal();
    UI.renderGrid(); UI.renderProgress();
  },
  answer(qid, oid) {
    UI.session.answers[qid] = oid;          // tidak ada umpan balik benar/salah
    Store.save(UI.session);
    UI.renderQuestion();
  },
  go(i) {
    const s = UI.session; if (i < 0 || i >= s.order.length) return;
    s.current = i; Store.save(s); UI.renderQuestion();
  },
  renderGrid() {
    const s = UI.session, g = $('q-grid'); g.textContent = '';
    s.order.forEach((item, i) => {
      const b = el('button', '', String(i + 1)); b.type = 'button';
      if (s.answers[item.id] !== undefined) b.classList.add('done');
      if (i === s.current) { b.classList.add('current'); b.setAttribute('aria-current', 'true'); }
      b.setAttribute('aria-label', `Soal ${i + 1}, ${s.answers[item.id] !== undefined ? 'sudah dijawab' : 'belum dijawab'}`);
      b.onclick = () => UI.go(i); g.appendChild(b);
    });
  },
  renderProgress() {
    const s = UI.session, a = Object.keys(s.answers).length, n = s.order.length;
    $('exam-progress').style.width = (a / n * 100) + '%';
    $('progress-text').textContent = `${a}/${n} dijawab · ${Math.round(a / n * 100)}%`;
  },

  /* ---- Konfirmasi selesai ---- */
  openModal() {
    const s = UI.session, a = Object.keys(s.answers).length, n = s.order.length, u = n - a;
    $('mod-answered').textContent = a; $('mod-unanswered').textContent = u;
    const w = $('mod-warn'); w.hidden = u === 0;
    if (u) w.textContent = `Peringatan: masih ada ${u} soal yang belum dijawab. Soal kosong dihitung tidak benar.`;
    $('modal').hidden = false; $('mod-cancel').focus();
    $('mod-cancel').onclick = () => { $('modal').hidden = true; };
    $('mod-submit').onclick = () => UI.submit(false);
  },
  submit() {
    const s = UI.session; if (!s || s.submitted) return;
    Timer.stop(); $('modal').hidden = true;
    s.submitted = true; s.finishedAt = Math.min(Date.now(), s.endsAt);   // jawaban terkunci
    Store.save(s);
    UI.showResult();
  },

  /* ---- Hasil ---- */
  showResult() {
    const s = UI.session; UI.result = Grader.grade(s); const r = UI.result;
    $('result-sub').textContent = `${unitLabel(s.unit)} · ${r.total} soal`;
    $('score-num').textContent = r.score;
    $('m-correct').textContent = r.correct; $('m-wrong').textContent = r.wrong; $('m-empty').textContent = r.empty;
    $('m-accuracy').textContent = r.accuracy + '%'; $('m-total').textContent = r.total;
    $('m-time').textContent = fmt(((s.finishedAt || Date.now()) - s.startedAt) / 1000);
    const b = $('result-badge'); b.textContent = r.passed ? 'LULUS' : 'BELUM LULUS'; b.className = 'badge ' + (r.passed ? 'pass' : 'fail');
    $('result-note').textContent = `Batas kelulusan ${Config.PASS_SCORE}. Nilai = jawaban benar ÷ total soal × 100.`;
    const ring = $('ring'); ring.className = 'ring ' + (r.passed ? 'pass' : 'fail');
    const fg = $('ring-fg'); fg.style.strokeDashoffset = 326.7;
    UI.show('result');
    requestAnimationFrame(() => requestAnimationFrame(() => { fg.style.strokeDashoffset = 326.7 * (1 - r.score / 100); }));
    $('btn-review').onclick = () => UI.showReview(0);
    $('btn-retake').onclick = () => UI.retake();
    $('btn-home').onclick = () => UI.home();
  },
  retake() {
    const s = UI.session;
    UI.sel.unit = s.unit; UI.sel.count = s.countChoice;
    UI.session = Session.create(s.unit, s.countChoice);   // sesi baru: acak ulang, timer & jawaban reset
    UI.result = null; Store.save(UI.session); UI.enterExam();
  },
  home() { Timer.stop(); UI.syncChoices(); UI.renderResumeBanner(); UI.show('dashboard'); },

  /* ---- Review ---- */
  showReview(i) {
    if (!UI.session || !UI.session.submitted) return;     // kunci hanya terbuka setelah submit
    UI.reviewIdx = i; UI.show('review'); UI.renderReview();
  },
  renderReview() {
    const s = UI.session, r = UI.result, i = UI.reviewIdx, item = s.order[i], q = Bank.byId[item.id], res = r.items[i];
    $('review-unit').textContent = unitLabel(s.unit);
    $('r-number').textContent = `Soal ${i + 1} dari ${s.order.length}`;
    const pill = $('r-status'); pill.className = 'status-pill ' + res.status;
    pill.textContent = { ok: 'Benar', bad: 'Salah', skip: 'Tidak dijawab' }[res.status];
    $('r-text').textContent = q.question;
    const box = $('r-options'); box.textContent = '';
    item.opts.forEach((oid, k) => {
      const opt = q.options.find(o => o.id === oid);
      const isCorrect = oid === res.correct, isPick = oid === res.selected;
      const lab = el('div', 'option static' + (isCorrect ? ' r-correct' : (isPick ? ' r-wrong' : '')));
      lab.append(el('span', 'opt-letter', LETTERS[k]), el('span', 'opt-text', opt.text));
      if (isCorrect) lab.appendChild(el('span', 'tag ok', isPick ? 'Jawaban Anda · Benar' : 'Kunci'));
      else if (isPick) lab.appendChild(el('span', 'tag bad', 'Jawaban Anda'));
      box.appendChild(lab);
    });
    const letterOf = id => id ? LETTERS[item.opts.indexOf(id)] : null;
    const sum = $('r-summary'); sum.textContent = '';
    sum.appendChild(el('div', '', `Jawaban Anda: ${letterOf(res.selected) || 'Tidak dijawab'}`));
    sum.appendChild(el('div', '', `Jawaban benar: ${letterOf(res.correct)}`));
    const ex = $('r-explain'); ex.textContent = '';
    if (q.explanation) { ex.appendChild(el('b', '', 'Pembahasan: ')); ex.appendChild(document.createTextNode(q.explanation)); }
    else ex.textContent = 'Pembahasan belum tersedia untuk soal ini.';
    $('r-prev').disabled = i === 0; $('r-next').disabled = i === s.order.length - 1;
    $('r-prev').onclick = () => UI.showReview(i - 1); $('r-next').onclick = () => UI.showReview(i + 1);
    $('btn-review-result').onclick = () => UI.showResult(); $('btn-review-home').onclick = () => UI.home();
    const g = $('r-grid'); g.textContent = '';
    r.items.forEach((it, k) => {
      const b = el('button', it.status === 'skip' ? '' : it.status, String(k + 1)); b.type = 'button';
      if (k === i) b.classList.add('current'); b.onclick = () => UI.showReview(k); g.appendChild(b);
    });
  }
};

/* ───────── Boot ───────── */
if (typeof document !== 'undefined' && document.getElementById('screen-dashboard')) {
  document.addEventListener('DOMContentLoaded', () => {
    const s = Store.load();
    if (s && s.order && !s.submitted && Date.now() >= s.endsAt) {   // waktu habis saat halaman ditutup
      s.submitted = true; s.finishedAt = s.endsAt; Store.save(s);
    }
    UI.initDashboard(); UI.show('dashboard');
  });
  document.addEventListener('keydown', e => {
    if (!$('modal').hidden && e.key === 'Escape') $('modal').hidden = true;
  });
}
if (typeof module !== 'undefined') module.exports = { Shuffle, Session, Grader, Bank, Config };
