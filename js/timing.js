/* timing.js — the study timer. One session at a time; it works from the stored start time,
   so a refresh, closed tab or sleeping laptop never loses it. */
(function () {
  const { uid, save, dayOf, today } = Store;

  function start(chapterId) {
    if (S.running) return;
    S.running = { id: uid('s'), start: Date.now(), chapterId: chapterId || null, prompt: null };
    if (chapterId) S.lastChapter = chapterId;
    save(); App.render();
  }

  // Stop opens the stop sheet; the session is only written once it is filled in
  function stop(endAt) {
    if (!S.running) return;
    const r = S.running;
    App.stopSheet({ id: r.id, start: r.start, end: endAt || Date.now(), chapterId: r.chapterId || S.lastChapter });
  }

  // called by the stop sheet
  function finish(p, { chapterId, kind, productivity }) {
    S.running = null;
    if (p.end - p.start >= Rules.MIN_SESSION) {
      S.sessions.push({ id: p.id, start: p.start, end: p.end, chapterId, kind, productivity });
      S.lastChapter = chapterId;
    }
    save(); App.render();
  }
  function discard() { S.running = null; save(); App.render(); }

  // End time of today's sessions can move either way; never into the future,
  // never into the next session, never under 20 min
  function editEnd(id, newEnd) {
    const s = S.sessions.find(x => x.id === id);
    if (!s || dayOf(s.start) !== today()) return 'Only today’s sessions can be edited.';
    const next = S.sessions.filter(x => x.start > s.start).sort((a, b) => a.start - b.start)[0];
    const max = Math.min(Date.now(), next ? next.start : Infinity, S.running ? S.running.start : Infinity);
    if (newEnd > max) return 'The end can’t pass the current time or the next session.';
    if (newEnd - s.start < Rules.MIN_SESSION) return 'A session has to stay at least 20 minutes.';
    s.end = newEnd; save(); return null;
  }

  // 3-hour prompt: once per session; unanswered for 10 min -> ends at the 3 h mark
  function checkPrompt() {
    const r = S.running; if (!r) return;
    const el = Date.now() - r.start;
    // app was closed through the whole prompt window: end at the 3 h mark straight away
    if (!r.prompt && el >= Rules.PROMPT_AT + Rules.PROMPT_WAIT) { r.prompt = 'timeout'; save(); stop(r.start + Rules.PROMPT_AT); return; }
    if (el >= Rules.PROMPT_AT && !r.prompt) { r.prompt = 'asked'; r.askedAt = Date.now(); save(); App.stillStudying(); }
    else if (r.prompt === 'asked' && Date.now() - r.askedAt >= Rules.PROMPT_WAIT) {
      r.prompt = 'timeout'; save(); App.closeModal(); stop(r.start + Rules.PROMPT_AT);
    }
  }
  function keepGoing() { if (S.running) { S.running.prompt = 'ok'; save(); } }

  const elapsed = () => S.running ? Date.now() - S.running.start : 0;

  setInterval(() => { checkPrompt(); App.tick && App.tick(); }, 1000);

  window.Timer = { start, stop, finish, discard, editEnd, keepGoing, elapsed, checkPrompt };
})();
