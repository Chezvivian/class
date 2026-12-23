/* 公共功能：练习流程、错题本、练习记录与 CSV 导出。记录只存 localStorage，不上传。 */
(function () {
  var REC_KEY = 'be1review.records';
  var WRONG_KEY = 'be1review.wrong';
  var DONE_KEY = 'be1review.done'; // 本轮已做过的题号
  var LAST_KEY = 'be1review.last'; // 上一组做过的题号
  var ROUND = 10;
  var UNITS = [1, 2, 3, 4, 5, 6, 7, 8];
  var memory = {};

  function load(key, fallback) {
    try {
      var v = localStorage.getItem(key);
      return v ? JSON.parse(v) : (memory[key] || fallback);
    } catch (e) { return memory[key] || fallback; }
  }
  function save(key, value) {
    memory[key] = value;
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'onclick' || k === 'onchange' || k === 'onsubmit') node[k] = attrs[k];
      else if (k === 'text') node.textContent = attrs[k];
      else if (attrs[k] !== false && attrs[k] != null) node.setAttribute(k, attrs[k]);
    });
    [].concat(children || []).forEach(function (c) {
      if (c == null || c === false) return;
      node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
    });
    return node;
  }

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function normalize(s) {
    return String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/…|\.{2,}/g, ' ')
      .replace(/[-–—\s]+/g, ' ').replace(/[.!?。]+$/, '').trim();
  }

  function sourceText(item) {
    return 'Unit ' + item.unit + (item.source ? ' ' + item.source : '');
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function dateStr(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function timeStr(d) { return dateStr(d) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()); }

  function csvCell(v) {
    var s = String(v == null ? '' : v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; // 防止表格软件把内容当公式执行
    return '"' + s.replace(/"/g, '""') + '"';
  }

  function toCSV(records) {
    var rows = [['练习时间', '游戏名称', '单元', '题目', '学生答案', '正确答案', '是否正确', '知识点来源']];
    records.forEach(function (r) {
      rows.push([r.time, r.game, 'Unit ' + r.unit, r.question, r.your, r.correct, r.ok ? '正确' : '错误', r.source]);
    });
    return '\uFEFF' + rows.map(function (row) { return row.map(csvCell).join(','); }).join('\r\n') + '\r\n';
  }

  function exportCSV(records) {
    if (!records.length) { alert('还没有可以导出的练习记录。'); return; }
    var blob = new Blob([toCSV(records)], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var a = el('a', { href: url, download: '商务英语复习记录-' + dateStr(new Date()) + '.csv' });
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
  }

  function section(title, content) {
    return el('div', { class: 'fb-part' }, [el('h4', { text: title })].concat(content));
  }
  function p(text, cls) { return el('p', { text: text, class: cls }); }

  /* 抽一组题。优先级：没做过的 → 做过且答错的 → 做过且答对的；上一组做过的题不会被补进来。
     没做过但出现在上一组的题（只在开始新一轮后出现）排在最后。同一组尽量不重复考同一个词。 */
  function selectRound(pool, opt) {
    var done = opt.done || [], last = opt.last || [], wrong = opt.wrong || [];
    var size = opt.size || ROUND;
    var keyOf = opt.keyOf || function (i) { return i.id; };
    var tiers = [[], [], [], []];
    shuffle(pool).forEach(function (i) {
      var isDone = done.indexOf(i.id) >= 0, isLast = last.indexOf(i.id) >= 0;
      if (!isDone) tiers[isLast ? 3 : 0].push(i);
      else if (!isLast) tiers[wrong.indexOf(i.id) >= 0 ? 1 : 2].push(i);
    });
    var picked = [], seen = {};
    tiers.forEach(function (tier) {
      var same = [];
      tier.forEach(function (i) {
        var k = keyOf(i);
        if (picked.length >= size) return;
        if (seen[k]) same.push(i); else { seen[k] = true; picked.push(i); }
      });
      same.forEach(function (i) { if (picked.length < size) picked.push(i); });
    });
    return shuffle(picked);
  }

  function doneIds(gameKey) { return load(DONE_KEY, {})[gameKey] || []; }
  function setDone(gameKey, ids) {
    var all = load(DONE_KEY, {});
    all[gameKey] = ids;
    save(DONE_KEY, all);
  }
  function doneCount(gameKey, items) {
    var ids = doneIds(gameKey);
    return items.filter(function (i) { return ids.indexOf(i.id) >= 0; }).length;
  }

  /* 进度条：title 说明范围，done / total 为已做题数和总题数 */
  function meter(title, done, total) {
    var left = total - done;
    var text = left > 0
      ? '已完成 ' + done + ' / ' + total + ' 题，还剩约 ' + Math.ceil(left / ROUND) + ' 组'
      : '已刷完一轮：' + done + ' / ' + total + ' 题';
    return el('div', { class: 'meter-box' }, [
      el('p', {}, [el('strong', { text: title }), ' ' + text]),
      el('div', { class: 'meter', role: 'progressbar', 'aria-label': title, 'aria-valuemin': '0', 'aria-valuemax': String(total), 'aria-valuenow': String(done) }, [
        el('i', { style: 'width:' + (total ? Math.round(done / total * 100) : 0) + '%' })
      ])
    ]);
  }

  /* 一个词的全部常见词性和意思 */
  function senseList(key) {
    var entry = window.REVIEW_DATA && window.REVIEW_DATA.senses && window.REVIEW_DATA.senses[key];
    if (!entry) return [];
    var TAGS = { t: '课文义', x: '拓展义', u4: 'Unit 4 课文义' };
    return [
      p(entry.head + ' 的常见词性和意思：'),
      el('ul', { class: 'senses' }, entry.list.map(function (s) {
        return el('li', {}, [
          el('span', { class: 'tag' + (s[2] === 'x' ? ' extra' : ''), text: TAGS[s[2]] }),
          ' ' + s[0] + ' ' + s[1],
          el('span', { class: 'muted eg', text: s[3] })
        ]);
      })),
      p('“拓展义”超出课文范围，供迁移学习。', 'muted')
    ];
  }

  /* cfg: { name, modes?: [{id,label,desc}], items(mode), pickKey?(item), render(item, api, mode) } */
  function runGame(cfg) {
    var root = document.getElementById('app');
    var params = new URLSearchParams(location.search);
    var unit = Number(params.get('unit')) || 0;
    var mode = cfg.modes ? cfg.modes[0].id : '';
    var state = null;

    function wrongKey() { return cfg.name + (mode ? ':' + mode : ''); }
    function wrongIds() { return load(WRONG_KEY, {})[wrongKey()] || []; }
    function setWrong(id, isWrong) {
      var all = load(WRONG_KEY, {});
      var list = (all[wrongKey()] || []).filter(function (x) { return x !== id; });
      if (isWrong) list.push(id);
      all[wrongKey()] = list;
      save(WRONG_KEY, all);
    }
    function byUnit() {
      return cfg.items(mode).filter(function (i) { return !unit || i.unit === unit; });
    }
    function wrongPool() {
      var ids = wrongIds();
      return byUnit().filter(function (i) { return ids.indexOf(i.id) >= 0; });
    }
    function allDone(pool) { return pool.length > 0 && doneCount(wrongKey(), pool) === pool.length; }
    function lastIds() { return load(LAST_KEY, {})[wrongKey()] || []; }
    /* 一轮做完后，只清当前范围的进度；上一组记录保留，新一轮第一组避开它 */
    function clearDone(pool) {
      var ids = pool.map(function (i) { return i.id; });
      setDone(wrongKey(), doneIds(wrongKey()).filter(function (x) { return ids.indexOf(x) < 0; }));
    }
    function roundFor(pool, review) {
      return selectRound(pool, review ? { keyOf: cfg.pickKey } : {
        keyOf: cfg.pickKey, last: lastIds(), wrong: wrongIds(), done: allDone(pool) ? [] : doneIds(wrongKey())
      });
    }
    function scopeMeter(pool) {
      return meter((unit ? 'Unit ' + unit : '全部单元') + '进度：', doneCount(wrongKey(), pool), pool.length);
    }
    function resetButton() {
      return el('button', {
        type: 'button', class: 'link', text: '重置本题型进度', disabled: doneIds(wrongKey()).length ? null : 'disabled',
        onclick: function () {
          if (!confirm('确定把本题型的进度清零吗？练习记录和错题本会保留。')) return;
          setDone(wrongKey(), []);
          setup('进度已清零。');
        }
      });
    }

    function show(nodes) {
      root.textContent = '';
      nodes.forEach(function (n) { if (n) root.appendChild(n); });
      window.scrollTo(0, 0);
    }

    function setup(message) {
      state = null;
      var pool = byUnit();
      var has = {};
      cfg.items(mode).forEach(function (i) { has[i.unit] = true; });
      var chips = [0].concat(UNITS).map(function (u) {
        return el('button', {
          type: 'button', class: 'chip' + (u === unit ? ' on' : '') + (u && !has[u] ? ' empty' : ''),
          'aria-pressed': String(u === unit), text: u ? 'Unit ' + u : '全部',
          onclick: function () { unit = u; setup(); }
        });
      });
      var modeBox = cfg.modes && el('div', { class: 'modes' }, cfg.modes.map(function (m) {
        return el('button', {
          type: 'button', class: 'mode' + (m.id === mode ? ' on' : ''), 'aria-pressed': String(m.id === mode),
          onclick: function () { mode = m.id; setup(); }
        }, [el('strong', { text: m.label }), el('span', { text: m.desc })]);
      }));
      var body;
      if (!pool.length) {
        body = el('div', { class: 'notice' }, [p('本游戏暂不包含 Unit ' + unit + ' 的内容。请选择其他单元，或选择“全部”。')]);
      } else {
        var w = wrongPool().length;
        var finished = allDone(pool);
        var size = roundFor(pool, false).length;
        body = el('div', {}, [
          scopeMeter(pool),
          finished ? p('这个范围已经刷完一轮啦！开始新一轮会把它的进度清零，练习记录和错题本会保留。', 'notice') : null,
          el('div', { class: 'actions' }, [
            el('button', { type: 'button', class: 'btn primary', text: (finished ? '开始新一轮（' : '开始练习（') + size + ' 题）', onclick: function () { start(pool, false); } }),
            el('button', { type: 'button', class: 'btn', text: '只复习错题（' + w + '）', disabled: w ? null : 'disabled', onclick: function () { start(wrongPool(), true); } })
          ]),
          resetButton()
        ]);
      }
      show([
        el('div', { class: 'panel' }, [
          message ? p(message, 'notice') : null,
          modeBox, el('h3', { text: '选择单元' }), el('div', { class: 'chips' }, chips), body
        ])
      ]);
    }

    function start(pool, review) {
      if (!pool.length) { setup('当前范围没有错题了。'); return; }
      var list = roundFor(pool, review);
      if (!review && allDone(pool)) clearDone(pool);
      state = { list: list, i: 0, review: review, records: [], wrong: [], ids: [] };
      question();
    }

    function question() {
      var item = state.list[state.i];
      var card = el('div', { class: 'qcard' });
      var feedback = el('div', { class: 'feedback', 'aria-live': 'polite' });
      var answered = false;
      var nextBtn = null;

      function goNext() {
        state.i++;
        if (state.i < state.list.length) question(); else result();
      }
      var api = {
        card: card,
        /* 显示固定三部分反馈；extra 为附加内容（如闪卡的自评按钮） */
        feedback: function (info, ok, extra) {
          feedback.textContent = '';
          feedback.className = 'feedback show' + (ok === true ? ' good' : ok === false ? ' bad' : '');
          if (ok === true) feedback.appendChild(p('答对啦！', 'verdict'));
          if (ok === false) feedback.appendChild(p('差一点，记住它就赚到了。', 'verdict'));
          feedback.appendChild(section('正确答案', info.answer));
          feedback.appendChild(section('依据', [p(sourceText(item))].concat(info.basis || [])));
          feedback.appendChild(section('拓展', info.more));
          if (extra) feedback.appendChild(extra);
        },
        record: function (r) {
          if (answered) return;
          answered = true;
          var rec = {
            time: timeStr(new Date()), game: cfg.name, unit: item.unit, question: r.question,
            your: r.your, correct: r.correct, ok: !!r.ok, source: sourceText(item)
          };
          state.records.push(rec);
          var all = load(REC_KEY, []);
          all.push(rec);
          if (!save(REC_KEY, all)) alert('浏览器无法保存记录（可能处于无痕模式或空间已满）。请在本局结束后立即导出。');
          if (!r.ok) state.wrong.push(rec);
          setWrong(item.id, !r.ok);
          // 答过的题才计入进度和“上一组”
          var done = doneIds(wrongKey());
          if (done.indexOf(item.id) < 0) setDone(wrongKey(), done.concat(item.id));
          state.ids.push(item.id);
          var last = load(LAST_KEY, {});
          last[wrongKey()] = state.ids;
          save(LAST_KEY, last);
        },
        showNext: function () {
          if (nextBtn) return;
          nextBtn = el('button', { type: 'button', class: 'btn primary next', text: state.i + 1 < state.list.length ? '下一题' : '查看本局结果', onclick: goNext });
          feedback.appendChild(nextBtn);
          nextBtn.focus({ preventScroll: true });
          feedback.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        },
        next: goNext
      };

      show([
        el('div', { class: 'progress' }, [
          el('span', { text: (state.review ? '错题复习 · ' : '') + '第 ' + (state.i + 1) + ' / ' + state.list.length + ' 题 · Unit ' + item.unit }),
          el('button', { type: 'button', class: 'link', text: '结束本局', onclick: function () { if (state.records.length) result(); else setup(); } })
        ]),
        el('div', { class: 'track', 'aria-hidden': 'true' }, state.list.map(function (_, n) {
          return el('i', { class: n < state.i ? 'done' : n === state.i ? 'now' : '' });
        })),
        card, feedback
      ]);
      cfg.render(item, api, mode);
    }

    function result() {
      var recs = state.records;
      var right = recs.filter(function (r) { return r.ok; }).length;
      var wrong = state.wrong;
      var w = wrongPool().length;
      var pool = byUnit();
      var finished = allDone(pool);
      show([
        el('div', { class: 'panel result' }, [
          el('img', { class: 'mascot cheer', src: document.querySelector('.hero .mascot').getAttribute('src'), alt: '', width: '110', height: '110' }),
          el('h2', { text: right === recs.length ? '全对！太厉害了' : right >= recs.length * 0.7 ? '很不错，继续保持' : '练一次就进步一点' }),
          el('p', { class: 'score', text: '完成 ' + recs.length + ' 题，正确 ' + right + ' 题' }),
          scopeMeter(pool),
          finished ? p('这个范围已经刷完一轮啦！', 'notice') : null,
          wrong.length ? el('h3', { text: '本局错题' }) : p('本局没有错题。'),
          el('ul', { class: 'wrong-list' }, wrong.map(function (r) {
            return el('li', {}, [
              el('strong', { text: r.question }),
              p('你的答案：' + r.your),
              p('正确答案：' + r.correct),
              p(r.source, 'muted')
            ]);
          })),
          el('div', { class: 'actions' }, [
            el('button', { type: 'button', class: 'btn primary', text: finished ? '开始新一轮' : '下一组', onclick: function () { start(byUnit(), false); } }),
            el('button', { type: 'button', class: 'btn', text: '导出本次记录', onclick: function () { exportCSV(recs); } }),
            el('button', { type: 'button', class: 'btn', text: '只复习错题（' + w + '）', disabled: w ? null : 'disabled', onclick: function () { start(wrongPool(), true); } }),
            el('button', { type: 'button', class: 'btn', text: '更换单元', onclick: function () { setup(); } })
          ]),
          p('记录只保存在这台设备的这个浏览器中，请导出保存。', 'muted')
        ])
      ]);
    }

    setup();
  }

  /* 选择题通用界面 */
  function choices(api, options, correct, onPick) {
    var buttons = shuffle(options).map(function (opt, idx) {
      var b = el('button', { type: 'button', class: 'option', onclick: function () {
        buttons.forEach(function (x) {
          x.disabled = true;
          if (x.dataset.value === correct) x.classList.add('right');
        });
        if (opt !== correct) b.classList.add('wrong');
        onPick(opt, opt === correct, buttons.map(function (x) { return x.dataset.value; }));
      } }, [el('b', { text: 'ABCD'[idx] + '.' }), ' ' + opt]);
      b.dataset.value = opt;
      return b;
    });
    return el('div', { class: 'options' }, buttons);
  }

  /* 填写题通用界面 */
  function typing(label, onSubmit) {
    var input = el('input', { type: 'text', class: 'answer', 'aria-label': label, placeholder: label, autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', lang: 'en' });
    var submit = el('button', { type: 'submit', class: 'btn primary', text: '提交' });
    var give = el('button', { type: 'button', class: 'btn', text: '不会，看答案' });
    var done = false;
    function finish(value) {
      if (done) return;
      done = true;
      input.disabled = submit.disabled = give.disabled = true;
      onSubmit(value);
    }
    give.onclick = function () { finish(''); };
    var form = el('form', { class: 'type-form', onsubmit: function (e) {
      e.preventDefault();
      if (input.value.trim()) finish(input.value.trim()); else input.focus();
    } }, [input, submit, give]);
    setTimeout(function () { input.focus({ preventScroll: true }); }, 0);
    return form;
  }

  window.BE = {
    UNITS: UNITS, el: el, p: p, shuffle: shuffle, normalize: normalize, runGame: runGame,
    choices: choices, typing: typing, exportCSV: exportCSV, toCSV: toCSV,
    selectRound: selectRound, doneCount: doneCount, senseList: senseList,
    allRecords: function () { return load(REC_KEY, []); }
  };
})();
