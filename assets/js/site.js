/* House Fire Help Network: page behavior.
 * Content lives in content.js. Nothing a visitor picks is stored or sent
 * anywhere; their choices only sit in the page address so they can share
 * or bookmark it. */

(function () {
  'use strict';

  var C = window.HFH_CONTENT;
  if (!C) return;

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (k === 'text') node.textContent = attrs[k];
        else if (k === 'class') node.className = attrs[k];
        else if (k.slice(0, 2) === 'on') node.addEventListener(k.slice(2), attrs[k]);
        else node.setAttribute(k, attrs[k]);
      });
    }
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function fillLocal(text) {
    return text.replace(/\{(\w+)\}/g, function (m, key) {
      return C.LOCAL[key] != null ? C.LOCAL[key] : m;
    });
  }

  function formatDate(iso) {
    var d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  }

  /* ---------- Shared: worksheets and guides under a step ---------- */

  function soon(label) {
    return el('span', { class: 'resource__soon', text: label + ' (coming soon)' });
  }

  function resourceLink(url, label, context, newTab) {
    if (!url) return soon(label);
    var a = el('a', { class: 'resource__link', href: url }, [
      document.createTextNode(label),
      el('span', { class: 'visually-hidden', text: ', ' + context })
    ]);
    if (newTab) {
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener');
    }
    return a;
  }

  function resources(ids) {
    var list = (ids || []).map(function (id) { return C.RESOURCES && C.RESOURCES[id]; }).filter(Boolean);
    if (!list.length) return null;
    return el('ul', { class: 'resources' }, list.map(function (r) {
      if (r.type === 'guide') {
        return el('li', { class: 'resource' }, [
          el('span', { class: 'resource__title', text: 'In-depth guide: ' }),
          r.page
            ? el('a', { class: 'resource__link', href: r.page, text: r.title + ' →' })
            : soon(r.title)
        ]);
      }
      return el('li', { class: 'resource' }, [
        el('span', { class: 'resource__title', text: r.title + ': ' }),
        resourceLink(r.digital, 'Digital download', r.title, true),
        el('span', { class: 'resource__sep', 'aria-hidden': 'true', text: ' | ' }),
        resourceLink(r.printable, 'Printable download', r.title, true)
      ]);
    }));
  }

  /* ---------- Shared: sources and review date ---------- */

  document.querySelectorAll('[data-sources]').forEach(function (box) {
    box.innerHTML = '';
    box.appendChild(el('p', { class: 'small sources', text: 'Sources: adapted from ' + C.sources.join(' and ') + '.' }));
    box.appendChild(el('p', {
      class: 'small sources',
      text: C.lastReviewed ? 'Last reviewed ' + formatDate(C.lastReviewed) + '.' : 'Last reviewed: not reviewed yet.'
    }));
  });

  /* ---------- Shared: feedback card ---------- */

  document.querySelectorAll('[data-feedback]').forEach(function (box) {
    var link;
    if (C.feedbackFormUrl) {
      link = el('a', { class: 'hf-button', href: C.feedbackFormUrl, target: '_blank', rel: 'noopener' }, [
        document.createTextNode('Open the feedback form'),
        el('span', { class: 'visually-hidden', text: ' (opens in a new tab)' })
      ]);
    } else {
      link = el('p', { class: 'hf-notice' }, [
        el('strong', { text: 'Form not connected yet. ' }),
        document.createTextNode('The feedback form will open here once its link is added.')
      ]);
    }
    box.innerHTML = '';
    box.appendChild(el('h2', { class: 'card-title', text: 'Help us make this better' }));
    box.appendChild(el('p', { text: 'We don’t know everything. If something was missing, wrong or came at the wrong time, tell us. It takes a minute, and you don’t have to give your name.' }));
    box.appendChild(el('p', { class: 'small', text: 'Please leave out names, addresses and claim numbers.' }));
    box.appendChild(link);
  });

  /* ---------- "I know someone who was" ---------- */

  var support = document.getElementById('support-steps');
  if (support) {
    support.appendChild(el('section', { class: 'hf-steps hf-steps--first', 'aria-labelledby': 'support-first' }, [
      el('h2', { class: 'hf-steps__label', id: 'support-first', text: 'Do this first' }),
      el('ol', null, C.SUPPORT_FIRST.map(function (s) {
        return el('li', null, [
          el('div', { class: 'hf-step__title', text: s.t }),
          el('div', { class: 'hf-step__detail', text: fillLocal(s.d) }),
          resources(s.r)
        ]);
      }))
    ]));
    C.SUPPORT.forEach(function (sec, i) {
      support.appendChild(el('section', { class: 'hf-steps', 'aria-labelledby': 'support-' + i }, [
        el('h2', { class: 'hf-steps__label', id: 'support-' + i, text: sec.title }),
        el('ul', null, sec.items.map(function (t) {
          return el('li', null, [el('div', { class: 'hf-step__detail', text: fillLocal(t) })]);
        }))
      ]));
    });
  }

  /* ---------- "I was in a fire" ---------- */

  var app = document.getElementById('survivor-app');
  if (!app) return;

  var tabIds = C.TABS.map(function (t) { return t.id; });
  var state = { tab: 'hours', f: {} };
  C.GROUPS.forEach(function (g) { state.f[g.key] = null; });

  // Read choices from the address, e.g. ?stage=week&housing=renter
  var params = new URLSearchParams(location.search);
  if (tabIds.indexOf(params.get('stage')) >= 0) state.tab = params.get('stage');
  C.GROUPS.forEach(function (g) {
    var v = params.get(g.key);
    if (g.opts.some(function (o) { return o[0] === v; })) state.f[g.key] = v;
  });

  function writeUrl() {
    var q = new URLSearchParams();
    if (state.tab !== 'hours') q.set('stage', state.tab);
    C.GROUPS.forEach(function (g) { if (state.f[g.key]) q.set(g.key, state.f[g.key]); });
    var s = q.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
  }

  function matches(it) {
    if (!it.w) return true;
    return Object.keys(it.w).every(function (k) { return state.f[k] === null || state.f[k] === it.w[k]; });
  }
  function forYou(it) {
    if (!it.w) return false;
    return Object.keys(it.w).every(function (k) { return state.f[k] === it.w[k]; });
  }

  var tabsBox = document.getElementById('stage-tabs');
  var choicesBox = document.getElementById('situation-choices');
  var stepsBox = document.getElementById('stage-steps');

  function renderTabs() {
    tabsBox.innerHTML = '';
    C.TABS.forEach(function (t) {
      tabsBox.appendChild(el('button', {
        type: 'button',
        class: 'hf-tab',
        'aria-pressed': String(t.id === state.tab),
        text: t.label,
        onclick: function () { state.tab = t.id; update('tab:' + t.id); }
      }));
    });
  }

  function renderChoices() {
    choicesBox.innerHTML = '';
    C.GROUPS.forEach(function (g) {
      var labelId = 'choice-' + g.key;
      choicesBox.appendChild(el('div', { class: 'hf-choices', role: 'group', 'aria-labelledby': labelId }, [
        el('div', { class: 'hf-choices__label', id: labelId, text: g.label }),
        el('div', { class: 'hf-choices__row' }, g.opts.map(function (o) {
          var on = state.f[g.key] === o[0];
          return el('button', {
            type: 'button',
            class: 'hf-choice',
            'aria-pressed': String(on),
            text: o[1],
            onclick: function () {
              state.f[g.key] = on ? null : o[0];
              update(g.key + ':' + o[0]);
            }
          });
        }))
      ]));
    });
  }

  function stepItem(it) {
    var title = el('div', { class: 'hf-step__title', text: it.t });
    if (forYou(it)) title.appendChild(el('span', { class: 'hf-tag', text: 'For your situation' }));
    return el('li', null, [title, el('div', { class: 'hf-step__detail', text: fillLocal(it.d) }), resources(it.r)]);
  }

  function renderSteps() {
    var idx = tabIds.indexOf(state.tab);
    var cur = C.TABS[idx];
    var next = C.TABS[idx + 1];
    var shown = C.ITEMS[state.tab].filter(matches);
    var first = shown.filter(function (it) { return it.p; });
    var later = shown.filter(function (it) { return !it.p; });

    stepsBox.innerHTML = '';
    stepsBox.appendChild(el('div', { class: 'stage-head' }, [
      el('h2', { class: 'section-title', id: 'stage-title', tabindex: '-1', text: cur.title }),
      el('p', { class: 'lead', text: cur.intro }),
      el('p', { class: 'small step-count', 'aria-live': 'polite', text: 'Showing ' + shown.length + ' steps for this stage.' })
    ]));
    if (first.length) {
      stepsBox.appendChild(el('section', { class: 'hf-steps hf-steps--first', 'aria-labelledby': 'first-label' }, [
        el('h3', { class: 'hf-steps__label', id: 'first-label', text: 'Do this first' }),
        el('ol', null, first.map(stepItem))
      ]));
    }
    if (later.length) {
      stepsBox.appendChild(el('section', { class: 'hf-steps', 'aria-labelledby': 'later-label' }, [
        el('h3', { class: 'hf-steps__label', id: 'later-label', text: 'When you’re ready' }),
        el('ul', null, later.map(stepItem))
      ]));
    }
    var row = el('div', { class: 'hf-row next-row' });
    if (next) {
      row.appendChild(el('button', {
        type: 'button',
        class: 'hf-button',
        text: 'Next: ' + next.label.toLowerCase() + ' →',
        onclick: function () {
          state.tab = next.id;
          update();
          var title = document.getElementById('stage-title');
          title.focus();
          title.scrollIntoView({ block: 'start' });
        }
      }));
    }
    row.appendChild(el('button', {
      type: 'button',
      class: 'hf-button hf-button--outline',
      text: 'Print this stage',
      onclick: function () { window.print(); }
    }));
    stepsBox.appendChild(row);
  }

  function update(focusKey) {
    renderTabs();
    renderChoices();
    renderSteps();
    writeUrl();
    // Keep keyboard focus on the choice that was just pressed.
    if (focusKey) {
      var parts = focusKey.split(':');
      if (parts[0] === 'tab') {
        tabsBox.querySelectorAll('button')[tabIds.indexOf(parts[1])].focus();
        return;
      }
      var g = C.GROUPS.filter(function (x) { return x.key === parts[0]; })[0];
      var i = g.opts.map(function (o) { return o[0]; }).indexOf(parts[1]);
      var group = choicesBox.querySelector('[aria-labelledby="choice-' + parts[0] + '"]');
      if (group) group.querySelectorAll('button')[i].focus();
    }
  }

  app.hidden = false;
  update();
})();
