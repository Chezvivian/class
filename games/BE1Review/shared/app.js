/* 公共功能：练习流程、错题本、练习记录与 CSV 导出。记录只存 localStorage，不上传。 */
(function () {
  var REC_KEY = 'be1review.records';
  var WRONG_KEY = 'be1review.wrong';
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
        body = el('div', { class: 'actions' }, [
          el('button', { type: 'button', class: 'btn primary', text: '开始练习（' + Math.min(ROUND, pool.length) + ' 题）', onclick: function () { start(pool, false); } }),
          el('button', { type: 'button', class: 'btn', text: '只复习错题（' + w + '）', disabled: w ? null : 'disabled', onclick: function () { start(wrongPool(), true); } })
        ]);
      }
      show([
        el('div', { class: 'panel' }, [
          message ? p(message, 'notice') : null,
          modeBox, el('h3', { text: '选择单元' }), el('div', { class: 'chips' }, chips), body
        ])
      ]);
    }

    function pickRound(pool) {
      var seen = {}, first = [], rest = [];
      shuffle(pool).forEach(function (i) {
        var k = cfg.pickKey ? cfg.pickKey(i) : i.id;
        if (seen[k]) rest.push(i); else { seen[k] = true; first.push(i); }
      });
      return first.concat(rest).slice(0, ROUND);
    }

    function start(pool, review) {
      if (!pool.length) { setup('当前范围没有错题了。'); return; }
      state = { list: pickRound(pool), i: 0, review: review, records: [], wrong: [] };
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
      show([
        el('div', { class: 'panel result' }, [
          el('img', { class: 'mascot cheer', src: document.querySelector('.hero .mascot').getAttribute('src'), alt: '', width: '110', height: '110' }),
          el('h2', { text: right === recs.length ? '全对！太厉害了' : right >= recs.length * 0.7 ? '很不错，继续保持' : '练一次就进步一点' }),
          el('p', { class: 'score', text: '完成 ' + recs.length + ' 题，正确 ' + right + ' 题' }),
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
            el('button', { type: 'button', class: 'btn primary', text: '再练一局', onclick: function () { var pool = byUnit(); start(pool, false); } }),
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
    allRecords: function () { return load(REC_KEY, []); }
  };
})();
