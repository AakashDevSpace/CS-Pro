/* achievements.js — Achievements after Ascension's panel (Akash, 17 Dec 2026): 125 achievements in 15 groups, pixel badges,
   five tiers, a gradient frame for Legendary, hidden ones that show only once unlocked.
   Every condition is worked out from S. An achievement, once unlocked, is kept: S.ach[id] = the day it unlocked,
   and its XP is added to S.xp once (Easy 10, Moderate 25, Hard 50, Elite 100, Legendary 250).
   Only achievements award XP for now; the daily XP table in CLAUDE.md §8 is not switched on. No Real Test achievements (Akash). */
(function () {
  const { esc, fmt, nice } = App.h;
  const R = Rules;
  const TIER = { easy: ['Easy', 10], moderate: ['Moderate', 25], hard: ['Hard', 50], elite: ['Elite', 100], legendary: ['Legendary', 250] };
  const GROUP1 = ['esg', 'drafting', 'compliance', 'ifsca'], GROUP2 = ['smcf', 'crvi', 'ibc'];

  /* ---------- the numbers the set reads (worked out each time) ---------- */
  function stats() {
    const t = Store.today(), ss = S.sessions, H = 3600e3;
    const len = s => s.end - s.start, dayOf = Store.dayOf, hr = ms => new Date(ms).getHours();
    const days = []; for (let d = S.startedOn; d <= t; d = Store.addDays(d, 1)) days.push(d);
    const mins = {}; ss.forEach(s => { const d = dayOf(s.start); mins[d] = (mins[d] || 0) + len(s) / 60000; });
    const bub = {}; days.forEach(d => { bub[d] = R.bubbles(d); });
    const perDay = {}; ss.forEach(s => { const d = dayOf(s.start); (perDay[d] = perDay[d] || []).push(s); });

    // streaks: the longest run of kept days (half or full) and of full days
    let best = 0, run = 0, fullRun = 0, fr = 0, comeback = false;
    days.forEach((d, i) => {
      if (bub[d] >= 1) best = Math.max(best, ++run); else if (d < t) run = 0;
      if (bub[d] === 2) fullRun = Math.max(fullRun, ++fr); else if (d < t) fr = 0;
      if (i && bub[d] === 2 && days[i - 1] < t && bub[days[i - 1]] === 0) comeback = true;
    });

    // weeks (Sun–Sat) that have started
    const sundays = days.filter(d => Store.weekday(d) === 0);
    if (days.length && Store.weekday(days[0]) !== 0) sundays.unshift(Store.addDays(days[0], -Store.weekday(days[0])));
    let perfWeekMax = 0, everyDayWeek = false, allSubWeek = false;
    const weekEff = [];
    sundays.forEach(sun => {
      const wk = [...Array(7)].map((_, i) => Store.addDays(sun, i));
      perfWeekMax = Math.max(perfWeekMax, wk.filter(d => (mins[d] || 0) >= R.PERFORMANCE_MIN).length);
      if (wk.every(d => perDay[d])) everyDayWeek = true;
      const subs = new Set(wk.flatMap(d => (perDay[d] || []).map(s => s.chapterId && s.chapterId.split('-')[0])).filter(Boolean));
      if (subs.size >= SYLLABUS.courses.length) allSubWeek = true;
      if (Store.addDays(sun, 6) < t) weekEff.push(R.weekEffectiveness(sun));
    });

    // months that have ended
    const months = []; for (let m = S.startedOn.slice(0, 7); m < t.slice(0, 7);) { months.push(R.hearts(m)); const [y, mo] = m.split('-').map(Number); m = Store.dstr(new Date(y, mo, 1)).slice(0, 7); }
    const thisMonth = R.hearts();

    const eff = days.filter(d => d < t || mins[d]).map(d => R.effectiveness(d));
    const chDone = id => !!(S.chapters[id] && S.chapters[id].done);
    const courseDone = c => c.chapters.every(ch => chDone(ch.id));
    const byId = id => SYLLABUS.courses.find(c => c.id === id);
    const revBy = {}; ss.filter(s => s.kind === 'revision' && s.chapterId).forEach(s => { revBy[s.chapterId] = (revBy[s.chapterId] || 0) + 1; });

    // Learn
    let topicsAll = 0, chRead = 0, courseRead = false;
    if (window.Learn) SYLLABUS.courses.forEach(c => {
      let all = true;
      c.chapters.forEach(ch => { const ts = Learn.topicsOf(ch.id) || []; topicsAll += ts.length; const done = ts.length && ts.every(x => Learn.isRead(x.id)); if (done) chRead++; else all = false; });
      if (all) courseRead = true;
    });
    const readDays = {}; Object.values(S.topics).forEach(x => { if (x && x.readAt) { const d = dayOf(x.readAt); readDays[d] = (readDays[d] || 0) + 1; } });
    const learnSecs = Object.values(S.extras || {}).reduce((a, x) => a + ((x && x.learn) || 0), 0);

    const pr = S.attempts.filter(a => a.mode !== 'review'), rv = S.attempts.filter(a => a.mode === 'review' && a.ok);
    const st = S.settings.study || {};
    const crossed = s => dayOf(s.start) !== dayOf(s.end - 1);
    const n = k => Object.keys(k).length;

    return {
      sessions: ss.length, hours: ss.reduce((a, s) => a + len(s), 0) / H, longest: Math.max(0, ...ss.map(len)) / H,
      maxDay: Math.max(0, ...Object.values(mins)) / 60, revSessions: ss.filter(s => s.kind === 'revision').length,
      testSessions: ss.filter(s => s.kind === 'test').length, revHours: ss.filter(s => s.kind === 'revision').reduce((a, s) => a + len(s), 0) / H,
      perf: Object.values(mins).filter(m => m >= R.PERFORMANCE_MIN).length,
      sunPerf: Object.keys(mins).filter(d => Store.weekday(d) === 0 && mins[d] >= R.PERFORMANCE_MIN).length,
      perfWeekMax, perfMonths: months.filter(h => h.required && !h.perfLost).length,
      streak: Math.max(R.streak(), best), fullRun, fulls: days.filter(d => bub[d] === 2).length,
      eff100: eff.filter(e => e >= 1).length, effMax: Math.max(0, ...eff),
      week100: weekEff.filter(e => e >= 1).length, weekMax: Math.max(0, ...weekEff),
      chapters: Object.keys(S.chapters).filter(chDone).length, chaptersAll: SYLLABUS.courses.reduce((a, c) => a + c.chapters.length, 0),
      course: id => courseDone(byId(id)) ? 1 : 0, group1: GROUP1.every(id => courseDone(byId(id))) ? 1 : 0, group2: GROUP2.every(id => courseDone(byId(id))) ? 1 : 0,
      revised: Object.keys(revBy).filter(chDone).length, revMax: Math.max(0, ...Object.values(revBy)),
      read: Object.values(S.topics).filter(x => x && x.readAt).length, topicsAll, chRead, courseRead: courseRead ? 1 : 0,
      readDayMax: Math.max(0, ...Object.values(readDays)), learnHours: learnSecs / 3600,
      answered: pr.length, cleanRight: pr.filter(a => a.ok && !a.hints).length, acc: pr.length ? pr.filter(a => a.ok).length / pr.length : 0,
      q50days: Object.values(S.days).filter(d => (d.mcq || 0) >= R.DAILY_Q).length, b2days: days.filter(d => R.bubble2(d)).length,
      cleared: rv.length, reviewEmpty: !n(S.review),
      fullMonths: months.filter(h => h.left === R.HEARTS).length, noRedMonths: months.filter(h => !h.red).length,
      wonBack: months.reduce((a, h) => a + h.wonBack, 0) + thisMonth.wonBack, wonBackMax: Math.max(thisMonth.wonBack, ...months.map(h => h.wonBack)),
      oneLeft: months.some(h => h.left === 1),
      early: ss.filter(s => hr(s.start) < 6 && hr(s.start) >= 3).length, late: ss.filter(s => hr(s.end - 1) >= 23 || hr(s.end - 1) < 3).length,
      maxSessDay: Math.max(0, ...Object.values(perDay).map(a => a.length)), everyDayWeek, allSubWeek,
      p10: ss.filter(s => s.productivity === 10).length, planned: (S.plan || []).length,
      pic: !!(st.perf || (st.covers && Object.values(st.covers).some(Boolean))), quote: !!(st.quote && st.quote !== 'How Can We Fail When We’re Destined To Win!'),
      ny: ss.some(s => dayOf(s.start).slice(5) === '01-01'), eve: ss.some(s => dayOf(s.start) === Store.addDays(SYLLABUS.exam, -1)),
      midnight: ss.some(crossed), comeback,
      raised: Object.values(S.days).some(d => d.target > S.settings.defaultTarget && !d.performance)
    };
  }

  /* ---------- the set: [id, group, tier, icon, name, description, progress(x) -> [have, need], hidden] ---------- */
  const n = (k, need) => x => [x[k], need], b = k => x => [x[k] ? 1 : 0, 1], c = id => x => [x.course(id), 1];
  const SET = [
    // Getting started
    ['first', 'Getting started', 'easy', 'pen', 'Opening Statement', 'Finish your first study session (20 minutes or more).', n('sessions', 1)],
    ['ch1', 'Getting started', 'easy', 'check', 'First Chapter Closed', 'Mark your first chapter done.', n('chapters', 1)],
    ['read1', 'Getting started', 'easy', 'book', 'Page One', 'Read a Learn topic to the end.', n('read', 1)],
    ['full1', 'Getting started', 'easy', 'half', 'Both Bubbles', 'Fill both bubbles in one day.', n('fulls', 1)],
    ['ans1', 'Getting started', 'easy', 'target', 'First Answer', 'Answer your first practice question.', n('answered', 1)],
    ['rev1', 'Getting started', 'easy', 'broom', 'Struck Off the List', 'Clear a question from Review.', n('cleared', 1)],
    ['plan1', 'Getting started', 'easy', 'calendar', 'Listed for Hearing', 'Plan a chapter on the Study schedule.', n('planned', 1)],
    ['pic1', 'Getting started', 'easy', 'card', 'Make It Yours', 'Add a picture to Study: a subject cover or the performance picture.', b('pic')],

    // Study time
    ['h10', 'Study time', 'easy', 'hourglass', 'Ten on the Clock', 'Study 10 hours in all.', n('hours', 10)],
    ['h25', 'Study time', 'easy', 'clock', 'Settling In', 'Study 25 hours in all.', n('hours', 25)],
    ['h50', 'Study time', 'moderate', 'mug', 'Fifty Hours Deep', 'Study 50 hours in all.', n('hours', 50)],
    ['h100', 'Study time', 'moderate', 'lamp', 'Century of Hours', 'Study 100 hours in all.', n('hours', 100)],
    ['h200', 'Study time', 'hard', 'candle', 'Burning the Candle', 'Study 200 hours in all.', n('hours', 200)],
    ['h500', 'Study time', 'elite', 'mountain', 'Five Hundred', 'Study 500 hours in all.', n('hours', 500)],
    ['h750', 'Study time', 'legendary', 'crown', 'Seven Fifty', 'Study 750 hours in all.', n('hours', 750)],
    ['long2', 'Study time', 'easy', 'stopwatch', 'Two-Hour Sitting', 'Study two hours in one session.', n('longest', 2)],
    ['long3', 'Study time', 'moderate', 'alarm', 'The Three-Hour Wall', 'Keep one session going for three hours.', n('longest', 3)],
    ['day6', 'Study time', 'moderate', 'sun', 'Six-Hour Day', 'Study six hours in one day.', n('maxDay', 6)],
    ['day8', 'Study time', 'hard', 'sunrise', 'Full Shift', 'Study eight hours in one day.', n('maxDay', 8)],

    // Sessions
    ['s10', 'Sessions', 'easy', 'roll', 'Tenth Sitting', 'Finish 10 study sessions.', n('sessions', 10)],
    ['s50', 'Sessions', 'moderate', 'scroll', 'Fifty Sittings', 'Finish 50 study sessions.', n('sessions', 50)],
    ['s150', 'Sessions', 'hard', 'shelf', 'Part of the Furniture', 'Finish 150 study sessions.', n('sessions', 150)],
    ['rv10', 'Sessions', 'moderate', 'loop', 'Second Reading', 'Finish 10 revision sessions.', n('revSessions', 10)],
    ['rv50', 'Sessions', 'hard', 'wrap', 'Review Petition', 'Finish 50 revision sessions.', n('revSessions', 50)],
    ['t10', 'Sessions', 'moderate', 'sheet', 'Mock Drill', 'Finish 10 test sessions.', n('testSessions', 10)],

    // Performance Days
    ['perf1', 'Performance Days', 'moderate', 'bolt', 'Ten-Hour Club', 'Study 10 hours in a single day.', n('perf', 1)],
    ['perf5', 'Performance Days', 'hard', 'battery', 'Fully Charged', 'Reach 10 hours on five days.', n('perf', 5)],
    ['perf10', 'Performance Days', 'hard', 'rocket', 'Liftoff', 'Reach 10 hours on ten days.', n('perf', 10)],
    ['perf25', 'Performance Days', 'elite', 'volcano', 'Eruption', 'Reach 10 hours on 25 days.', n('perf', 25)],
    ['perf40', 'Performance Days', 'legendary', 'torch', 'Olympian', 'Reach 10 hours on 40 days.', n('perf', 40)],
    ['sun4', 'Performance Days', 'moderate', 'sun', 'Sunday Best', 'Reach 10 hours on four Sundays.', n('sunPerf', 4)],
    ['pw2', 'Performance Days', 'hard', 'chevrons', 'Double Header', 'Two Performance Days in one week (Sunday to Saturday).', n('perfWeekMax', 2)],
    ['pw3', 'Performance Days', 'elite', 'storm', 'Triple Header', 'Three Performance Days in one week.', n('perfWeekMax', 3)],
    ['pmonth', 'Performance Days', 'hard', 'medal', 'Month in Session', 'Finish a month in which every week had a Performance Day.', n('perfMonths', 1)],
    ['d12', 'Performance Days', 'elite', 'gem', 'Twelve-Hour Day', 'Study 12 hours in one day.', n('maxDay', 12)],

    // Streaks
    ['st3', 'Streaks', 'easy', 'flame', 'Kindling', 'Keep a 3-day streak (half and full days count).', n('streak', 3)],
    ['st7', 'Streaks', 'moderate', 'campfire', 'A Week Strong', 'Keep a 7-day streak.', n('streak', 7)],
    ['st14', 'Streaks', 'moderate', 'match', 'Fortnight', 'Keep a 14-day streak.', n('streak', 14)],
    ['st30', 'Streaks', 'hard', 'sword', 'Thirty Days Sworn', 'Keep a 30-day streak.', n('streak', 30)],
    ['st60', 'Streaks', 'elite', 'shield', 'Sixty and Standing', 'Keep a 60-day streak.', n('streak', 60)],
    ['st100', 'Streaks', 'legendary', 'helm', 'Hundred-Day Hold', 'Keep a 100-day streak.', n('streak', 100)],
    ['st150', 'Streaks', 'legendary', 'finish', 'Unbroken to June', 'Keep a 150-day streak.', n('streak', 150)],
    ['fr3', 'Streaks', 'moderate', 'sparkle', 'Three Full Sheets', 'Three full days in a row.', n('fullRun', 3)],
    ['fr7', 'Streaks', 'hard', 'star', 'Clean Week', 'Seven full days in a row.', n('fullRun', 7)],
    ['fr30', 'Streaks', 'legendary', 'gem', 'Perfect Month Run', '30 full days in a row.', n('fullRun', 30)],

    // Full days
    ['f10', 'Full days', 'moderate', 'bubbles', 'Ten Full Sheets', 'Fill both bubbles on 10 days.', n('fulls', 10)],
    ['f25', 'Full days', 'hard', 'ribbon', 'Twenty-Five Full', 'Fill both bubbles on 25 days.', n('fulls', 25)],
    ['f50', 'Full days', 'elite', 'medal', 'Fifty Full', 'Fill both bubbles on 50 days.', n('fulls', 50)],
    ['f100', 'Full days', 'legendary', 'trophy', 'The Hundred', 'Fill both bubbles on 100 days.', n('fulls', 100)],

    // Effectiveness
    ['e1', 'Effectiveness', 'easy', 'target', 'On Target', 'Reach 100% effectiveness in a day.', n('eff100', 1)],
    ['e10', 'Effectiveness', 'moderate', 'bow', 'Ten Bullseyes', 'Reach 100% effectiveness on 10 days.', n('eff100', 10)],
    ['e30', 'Effectiveness', 'hard', 'eye', 'Sharpshooter', 'Reach 100% effectiveness on 30 days.', n('eff100', 30)],
    ['e120', 'Effectiveness', 'moderate', 'arrowup', 'Overachiever', 'Reach 120% effectiveness in a day.', x => [Math.round(x.effMax * 100), 120]],
    ['e150', 'Effectiveness', 'hard', 'rocket', 'Off the Charts', 'Reach 150% effectiveness in a day.', x => [Math.round(x.effMax * 100), 150]],
    ['w100', 'Effectiveness', 'moderate', 'calendar', 'A Week on Target', 'Finish a week at 100% effectiveness.', n('week100', 1)],
    ['w4', 'Effectiveness', 'hard', 'chevrons', 'Four Good Weeks', 'Finish four weeks at 100% effectiveness.', n('week100', 4)],
    ['w120', 'Effectiveness', 'elite', 'arrowup', 'Week Beyond', 'Finish a week at 120% effectiveness.', x => [Math.round(x.weekMax * 100), 120]],

    // Syllabus
    ['c5', 'Syllabus', 'easy', 'check', 'Five Down', 'Mark 5 chapters done.', n('chapters', 5)],
    ['c15', 'Syllabus', 'moderate', 'letter', 'Fifteen Folios', 'Mark 15 chapters done.', n('chapters', 15)],
    ['c30', 'Syllabus', 'moderate', 'arrowup', 'A Quarter Settled', 'Mark 30 chapters done.', n('chapters', 30)],
    ['c60', 'Syllabus', 'hard', 'ladder', 'Halfway House', 'Mark 60 chapters done.', n('chapters', 60)],
    ['c90', 'Syllabus', 'elite', 'sign', 'Home Straight', 'Mark 90 chapters done.', n('chapters', 90)],
    ['call', 'Syllabus', 'legendary', 'cap', 'The Whole Syllabus', 'Mark every chapter of every paper done.', x => [x.chapters, x.chaptersAll]],
    ['esg', 'Syllabus', 'hard', 'leaf', 'Well Governed', 'Finish every chapter of ESG.', c('esg')],
    ['drafting', 'Syllabus', 'hard', 'scroll', 'Drafted and Settled', 'Finish every chapter of Drafting, Pleading and Appearance.', c('drafting')],
    ['compliance', 'Syllabus', 'hard', 'shield', 'Duly Diligent', 'Finish every chapter of Compliance Management, Audit and Due Diligence.', c('compliance')],
    ['ifsca', 'Syllabus', 'hard', 'coins', 'GIFT Wrapped', 'Finish every chapter of IFSCA.', c('ifsca')],
    ['smcf', 'Syllabus', 'hard', 'chair', 'Boardroom Strategist', 'Finish every chapter of SMCF.', c('smcf')],
    ['crvi', 'Syllabus', 'hard', 'anvil', 'Restructured', 'Finish every chapter of CRVI.', c('crvi')],
    ['ibc', 'Syllabus', 'hard', 'scales', 'Resolution Plan Approved', 'Finish every chapter of IBC.', c('ibc')],
    ['g1', 'Syllabus', 'elite', 'tophat', 'Group 1 Cleared', 'Finish every chapter of ESG, DPA, CMADD and IFSCA.', b('group1')],
    ['g2', 'Syllabus', 'elite', 'coat', 'Group 2 Cleared', 'Finish every chapter of SMCF, CRVI and IBC.', b('group2')],

    // Revision
    ['rc1', 'Revision', 'easy', 'loop', 'Second Look', 'Revise a chapter you have marked done.', n('revised', 1)],
    ['rc10', 'Revision', 'moderate', 'wrap', 'Ten Revisited', 'Revise 10 finished chapters.', n('revised', 10)],
    ['rc40', 'Revision', 'hard', 'gear', 'Forty Revisited', 'Revise 40 finished chapters.', n('revised', 40)],
    ['rcall', 'Revision', 'legendary', 'chest', 'Every Chapter Twice', 'Revise every chapter of the syllabus.', x => [x.revised, x.chaptersAll]],
    ['rc3', 'Revision', 'hard', 'dice', 'Third Pass', 'Hold three revision sessions on one chapter.', n('revMax', 3)],
    ['rvh25', 'Revision', 'hard', 'hourglass', 'On Repeat', 'Spend 25 hours in revision sessions.', n('revHours', 25)],

    // Learn
    ['r10', 'Learn', 'easy', 'book', 'Ten Topics', 'Read 10 Learn topics to the end.', n('read', 10)],
    ['r50', 'Learn', 'moderate', 'shelf', 'Fifty Topics', 'Read 50 topics.', n('read', 50)],
    ['r150', 'Learn', 'moderate', 'scroll', 'Well Read', 'Read 150 topics.', n('read', 150)],
    ['r400', 'Learn', 'hard', 'lamp', 'Bookworm', 'Read 400 topics.', n('read', 400)],
    ['r800', 'Learn', 'elite', 'candle', 'Burning Through', 'Read 800 topics.', n('read', 800)],
    ['rall', 'Learn', 'legendary', 'crown', 'Read Every Word', 'Read every topic in Learn.', x => [x.read, x.topicsAll || 1]],
    ['chr1', 'Learn', 'moderate', 'letter', 'Cover to Cover', 'Read every topic of a chapter.', n('chRead', 1)],
    ['chr10', 'Learn', 'hard', 'shelf', 'Ten Chapters Read', 'Read every topic of 10 chapters.', n('chRead', 10)],
    ['chr50', 'Learn', 'elite', 'tree', 'Fifty Chapters Read', 'Read every topic of 50 chapters.', n('chRead', 50)],
    ['crs1', 'Learn', 'elite', 'sprout', 'A Paper, Read', 'Read every topic of one paper.', b('courseRead')],
    ['rd25', 'Learn', 'hard', 'glass', 'Binge Reader', 'Read 25 topics in one day.', n('readDayMax', 25)],
    ['lh10', 'Learn', 'moderate', 'eye', 'Ten Reading Hours', 'Spend 10 hours reading inside Learn.', n('learnHours', 10)],

    // Practice
    ['a100', 'Practice', 'easy', 'pen', 'Warm-Up Hundred', 'Answer 100 practice questions.', n('answered', 100)],
    ['a500', 'Practice', 'moderate', 'sheet', 'Five Hundred Answers', 'Answer 500 practice questions.', n('answered', 500)],
    ['a2000', 'Practice', 'hard', 'slate', 'Two Thousand Answers', 'Answer 2,000 practice questions.', n('answered', 2000)],
    ['cr250', 'Practice', 'moderate', 'key', 'Unaided', 'Get 250 answers right without a hint.', n('cleanRight', 250)],
    ['q50', 'Practice', 'moderate', 'target', 'Fifty in a Day', 'Answer 50 questions in one day.', n('q50days', 1)],
    ['q50x20', 'Practice', 'hard', 'bolt', 'Twenty Fifties', 'Answer 50 questions on 20 days.', n('q50days', 20)],
    ['acc85', 'Practice', 'elite', 'eye', 'Sharp Mind', 'Hold 85% accuracy over at least 500 answers.', x => [x.answered >= 500 ? Math.round(x.acc * 100) : 0, 85]],

    // Review
    ['cl25', 'Review', 'moderate', 'broom', 'Tidy Desk', 'Clear 25 questions from Review.', n('cleared', 25)],
    ['cl100', 'Review', 'hard', 'glass', 'Clean Hands', 'Clear 100 questions from Review.', n('cleared', 100)],
    ['cl400', 'Review', 'elite', 'sparkle', 'Spotless', 'Clear 400 questions from Review.', n('cleared', 400)],
    ['zero', 'Review', 'moderate', 'check', 'No Pending Matters', 'Empty Review after clearing at least 10 questions.', x => [x.reviewEmpty ? Math.min(x.cleared, 10) : 0, 10]],
    ['dm10', 'Review', 'hard', 'calendar', 'Same-Day Service', 'Win bubble 2 (50 questions, the day’s misses cleared) on 10 days.', n('b2days', 10)],
    ['dm30', 'Review', 'elite', 'medal', 'Thirty Clean Days', 'Win bubble 2 on 30 days.', n('b2days', 30)],

    // Hearts
    ['hm1', 'Hearts', 'hard', 'heart', 'Five for Five', 'Finish a month with all five hearts.', n('fullMonths', 1)],
    ['hm3', 'Hearts', 'elite', 'gem', 'Heart of Gold', 'Finish three months with all five hearts.', n('fullMonths', 3)],
    ['nored', 'Hearts', 'moderate', 'shield', 'No Red Ink', 'Finish a month without losing a red heart.', n('noRedMonths', 1)],
    ['win1', 'Hearts', 'moderate', 'arrowup', 'Won Back', 'Win back a heart with two Performance Days in a week.', n('wonBack', 1)],
    ['win4', 'Hearts', 'hard', 'heart', 'Full Recovery', 'Win back four hearts in one month.', n('wonBackMax', 4)],
    ['close', 'Hearts', 'hard', 'wall', 'By a Thread', 'Finish a month with exactly one heart left.', b('oneLeft'), 1],

    // Habits
    ['early1', 'Habits', 'easy', 'sunrise', 'Early Riser', 'Start a session between 3 and 6 am.', n('early', 1)],
    ['early10', 'Habits', 'hard', 'sun', 'Dawn Patrol', 'Start 10 sessions between 3 and 6 am.', n('early', 10)],
    ['late1', 'Habits', 'easy', 'moon', 'Night Owl', 'Finish a session after 11 pm.', n('late', 1)],
    ['late10', 'Habits', 'hard', 'moons', 'Midnight Regular', 'Finish 10 sessions after 11 pm.', n('late', 10)],
    ['three', 'Habits', 'moderate', 'tophat', 'Hat Trick', 'Finish three sessions in one day.', n('maxSessDay', 3)],
    ['wk7', 'Habits', 'hard', 'calendar', 'Seven Days a Week', 'Study on every day of one week, Sunday to Saturday.', b('everyDayWeek')],
    ['allsub', 'Habits', 'moderate', 'trio', 'Full Bench', 'Study all seven papers in one week.', b('allSubWeek')],
    ['p10', 'Habits', 'moderate', 'star', 'Perfect Ten', 'Rate a session 10 for productivity.', n('p10', 1)],
    ['p10x10', 'Habits', 'hard', 'ribbon', 'Ten Out of Ten, Ten Times', 'Rate 10 sessions 10 for productivity.', n('p10', 10)],
    ['plan20', 'Habits', 'moderate', 'bag', 'Docket Ready', 'Plan 20 chapters on the Study schedule.', n('planned', 20)],

    // Hidden
    ['ny', 'Hidden', 'moderate', 'sparkle', 'New Year, Same Brief', 'Study on New Year’s Day.', b('ny'), 1],
    ['eve', 'Hidden', 'elite', 'scales', 'Eve of the Exam', 'Study on 31 May 2027, the day before the exam.', b('eve'), 1],
    ['midnight', 'Hidden', 'moderate', 'candle', 'Midnight Oil', 'Keep a session going past midnight.', b('midnight'), 1],
    ['comeback', 'Hidden', 'hard', 'arrowup', 'Comeback', 'Fill both bubbles the day after a blank day.', b('comeback'), 1],
    ['quote', 'Hidden', 'easy', 'speech', 'Words to Live By', 'Write your own quote on Study.', b('quote'), 1],
    ['raised', 'Hidden', 'easy', 'ladder', 'Raising the Bar', 'Raise a day’s target above your default.', b('raised'), 1]
  ];
  const GROUPS = [...new Set(SET.map(a => a[1]))];

  /* ---------- evaluate, unlock ---------- */
  function evaluate() {
    const x = stats();
    return SET.map(([id, group, tier, ic, name, desc, prog, hidden]) => {
      const [have, need] = prog(x), got = S.ach[id];
      return { id, group, fam: group, tier, ic, name, desc, have: Math.max(0, have || 0), need, hidden: !!hidden, when: got || null, done: !!got || have >= need };
    });
  }
  const xpOf = a => TIER[a.tier][1];

  // after each screen has painted: unlock what is newly earned, add its XP once, announce up to three
  function check() {
    const fresh = evaluate().filter(a => a.done && !S.ach[a.id]);
    if (!fresh.length) return;
    const lv = R.level(), t = Store.today();
    fresh.forEach(a => { S.ach[a.id] = t; S.xp = (S.xp || 0) + xpOf(a); });
    Store.save();
    fresh.slice(0, 3).forEach((a, i) => setTimeout(() => toastAch(a), i * 450));
    if (fresh.length > 3) setTimeout(() => App.toast(`${fresh.length - 3} more achievements unlocked. See them all in Achievements.`, 'star'), 3 * 450);
    if (R.level() > lv) setTimeout(() => App.toast(`Level ${R.level()} reached.`, 'star'), (Math.min(fresh.length, 3) + 1) * 450);
    document.querySelectorAll('[data-live="xp"]').forEach(e => e.textContent = fmt(S.xp));
    App.refreshChrome && App.refreshChrome();
  }
  let pending = null;
  App.checkAch = () => { if (pending) return; pending = setTimeout(() => { pending = null; check(); }, 60); };

  function toastAch(a) {
    const box = document.getElementById('toasts'); if (!box) return;
    const el = document.createElement('div');
    el.className = `adv adv-toast tier-${a.tier}`; el.setAttribute('role', 'status');
    el.innerHTML = `<div class="icon">${Pixel.svg(a.ic)}</div><div><small class="adv-xp">Achievement unlocked · +${xpOf(a)} XP</small><b>${esc(a.name)}</b><small>${esc(a.desc)}</small></div>`;
    box.appendChild(el);
    setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 320); }, 5200);
  }

  /* ---------- the Achievements screen ---------- */
  function advHTML(a, i) {
    const [tn, xp] = TIER[a.tier], unlocked = !!a.when, secret = a.hidden && !unlocked;
    const pct = a.need ? Math.min(100, a.have / a.need * 100) : 0;
    return `<div class="adv tier-${a.tier} ${unlocked ? '' : 'locked'}" style="--i:${Math.min(i, 12)}"><div class="icon">${Pixel.svg(secret ? 'key' : a.ic)}</div><div>
      <b>${secret ? 'Hidden achievement' : esc(a.name)}</b><small>${secret ? 'Keep studying to find this one.' : esc(a.desc)}</small><small class="adv-xp">${tn} · ${xp} XP</small>
      ${unlocked ? `<small class="when">Unlocked ${esc(nice(Store.parse(a.when).getTime()))}</small>`
        : secret || a.need <= 1 ? '' : `<div class="advbar"><i style="width:${pct}%"></i></div><small>${fmt(Math.floor(Math.min(a.have, a.need)))} of ${fmt(a.need)}</small>`}</div></div>`;
  }

  App.VIEWS.achievements = function () {
    const all = evaluate(), got = all.filter(a => a.when), C = 2 * Math.PI * 44, p = got.length / all.length;
    const lv = R.level(), lo = 80 * (lv - 1) ** 2, hi = 80 * lv ** 2;
    const tiers = Object.keys(TIER).map(k => `<span>${TIER[k][0]} <b>${all.filter(a => a.tier === k && a.when).length} / ${all.filter(a => a.tier === k).length}</b></span>`).join('');
    return `<header class="page-head"><h1>Achievements</h1><p class="sub">${got.length} of ${all.length} unlocked.</p></header>
      <section class="card ach-sum">
        <div class="pring"><svg viewBox="0 0 100 100"><circle class="pr-bg" cx="50" cy="50" r="44"/><circle class="pr-fg" cx="50" cy="50" r="44" style="--len:${C};stroke-dasharray:${C};stroke-dashoffset:${C * (1 - p)}"/></svg>
          <div><b data-count="${got.length}" data-count-key="ach">${got.length}</b><span>of ${all.length}</span></div></div>
        <div><h2>Level ${lv} · <span data-live="xp">${fmt(S.xp)}</span> XP</h2>
          <div class="ach-lv"><span class="advbar"><i style="width:${Math.min(100, (S.xp - lo) / (hi - lo) * 100)}%"></i></span><small>${fmt(hi - S.xp)} XP to Level ${lv + 1}</small></div>
          <div class="ach-tiers">${tiers}</div></div>
      </section>
      ${GROUPS.map(g => { const list = all.filter(a => a.group === g); return `<section class="adv-cat"><h2>${g} <small>${list.filter(a => a.when).length} of ${list.length}</small></h2>
        <div class="adv-grid">${list.map(advHTML).join('')}</div></section>`; }).join('')}`;
  };

  window.Ach = { evaluate, check, count: SET.length };
})();
