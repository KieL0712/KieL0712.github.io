/*
 * Runtime kecil untuk halaman portofolio.
 * Membaca templat di <template id="tpl">, mengisi {{ nilai }}, <sc-for>, dan <sc-if>
 * dari renderVals() milik class Component, lalu memperbarui halaman dengan morphdom
 * supaya fokus keyboard dan slider tidak hilang saat state berubah.
 */
(function () {
  'use strict';
  var SVG = 'http://www.w3.org/2000/svg';
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;

  // The published HTML is English. An explicit URL choice also works without storage.
  var copyTag = document.getElementById('page-copy');
  var copy = copyTag ? JSON.parse(copyTag.textContent) : null;
  var explicit = new URLSearchParams(location.search).get('lang');
  var language = 'en';
  try {
    if (localStorage.getItem('portfolio-language') === 'id') language = 'id';
  } catch (_) { /* Private browsing may disable storage. */ }
  if (explicit === 'en' || explicit === 'id') {
    language = explicit;
    try { localStorage.setItem('portfolio-language', language); } catch (_) {}
  }

  function translate(value) {
    if (!copy || language === 'id') return value;
    var key = value.trim();
    return Object.prototype.hasOwnProperty.call(copy.en, key)
      ? value.replace(key, function () { return copy.en[key]; })
      : value;
  }

  window.tr = translate;
  window.formatDecimal = function (number, digits) {
    var formatted = number.toFixed(digits);
    return language === 'id' ? formatted.replace('.', ',') : formatted;
  };

  if (copy) {
    document.documentElement.lang = language;
    document.title = translate(copy.title);
    document.querySelector('meta[name="description"]').content = translate(copy.description);
    document.querySelector('meta[property="og:title"]').content = document.title;
    document.querySelector('meta[property="og:description"]').content = translate(copy.description);
  }

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    if (/^'.*'$|^".*"$/.test(path)) return path.slice(1, -1);
    return path.split('.').reduce(function (o, k) { return o == null ? undefined : o[k]; }, scope);
  }
  function interp(str, scope) {
    return str.replace(HOLE, function (m, p) { var v = lookup(p, scope); return v == null ? '' : String(v); });
  }
  function whole(str) {
    var m = str.match(/^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/);
    return m ? m[1] : null;
  }

  function build(node, scope, reg, svg) {
    if (node.nodeType === 3) return [document.createTextNode(interp(translate(node.nodeValue), scope))];
    if (node.nodeType !== 1) return [];
    var tag = node.localName;
    var out = [];
    if (tag === 'sc-for') {
      var list = lookup(whole(node.getAttribute('list')) || '', scope) || [];
      var as = node.getAttribute('as') || 'item';
      list.forEach(function (item, i) {
        var s = Object.create(scope); s[as] = item; s.$index = i;
        node.childNodes.forEach(function (c) { out = out.concat(build(c, s, reg, svg)); });
      });
      return out;
    }
    if (tag === 'sc-if') {
      var ok = lookup(whole(node.getAttribute('value')) || '', scope);
      if (ok) node.childNodes.forEach(function (c) { out = out.concat(build(c, scope, reg, svg)); });
      return out;
    }
    var inSvg = svg || tag === 'svg';
    var el = inSvg ? document.createElementNS(SVG, tag) : document.createElement(tag);
    Array.prototype.forEach.call(node.attributes, function (a) {
      var name = a.name, val = a.value;
      if (name === 'alt' || name === 'aria-label' || name === 'title') val = translate(val);
      if (name.indexOf('hint-') === 0) return;
      if (/^on[a-z]+$/.test(name)) {
        var fn = lookup(whole(val) || '', scope);
        if (typeof fn === 'function') {
          var id = 'h' + (reg.n++);
          reg.fns[id] = fn;
          var ev = name.slice(2) === 'change' ? 'change' : name.slice(2);
          el.setAttribute('data-on-' + ev, id);
        }
        return;
      }
      var w = whole(val);
      var v = w !== null ? lookup(w, scope) : interp(val, scope);
      if (v === undefined || v === null) return;
      el.setAttribute(name, typeof v === 'boolean' ? String(v) : v);
    });
    node.childNodes.forEach(function (c) {
      build(c, scope, reg, inSvg).forEach(function (n) { el.appendChild(n); });
    });
    if (copy && tag === 'a') {
      var choice = el.getAttribute('data-language');
      var href = el.getAttribute('href') || '';
      if (choice) {
        var destination = new URL(location.href);
        destination.searchParams.set('lang', choice);
        el.setAttribute('href', destination.search + destination.hash);
        if (choice === language) el.setAttribute('aria-current', 'true');
      } else if (language === 'id' && /^[\w-]+\.html(?:#|$)/.test(href)) {
        el.setAttribute('href', href.replace('.html', '.html?lang=id'));
      }
    }
    if (tag === 'input' && el.hasAttribute('value')) el.value = el.getAttribute('value');
    return [el];
  }

  window.DCLogic = function DCLogic(props) {
    this.props = props || {};
    this.state = {};
  };
  window.DCLogic.prototype.setState = function (p) {
    var next = typeof p === 'function' ? p(this.state) : p;
    for (var k in next) this.state[k] = next[k];
    if (this._render) this._render();
  };
  window.DCLogic.prototype.forceUpdate = function () { if (this._render) this._render(); };

  function start() {
    var tpl = document.getElementById('tpl');
    var root = document.getElementById('app');
    if (!tpl || !root || typeof window.Component !== 'function') return;
    var comp = new window.Component({});
    var reg = { n: 0, fns: {} };
    comp._render = function () {
      reg = { n: 0, fns: {} };
      var vals = comp.renderVals() || {};
      var next = root.cloneNode(false);
      tpl.content.childNodes.forEach(function (c) {
        build(c, vals, reg, false).forEach(function (n) { next.appendChild(n); });
      });
      window.morphdom(root, next, {
        onBeforeElUpdated: function (from, to) {
          if (from === document.activeElement && from.tagName === 'INPUT' && from.type === 'range') {
            from.value = to.value;
          }
          return !from.isEqualNode(to);
        }
      });
    };
    function on(type, attr) {
      root.addEventListener(type, function (e) {
        var t = e.target.closest ? e.target.closest('[' + attr + ']') : null;
        if (!t || !root.contains(t)) return;
        var fn = reg.fns[t.getAttribute(attr)];
        if (fn) fn(e);
      });
    }
    on('click', 'data-on-click');
    on('input', 'data-on-change');
    on('change', 'data-on-change');
    comp._render();
    root.removeAttribute('aria-busy');
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
