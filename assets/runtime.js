/* Tiny renderer for the Fend site: fills {{holes}}, <sc-for> and <sc-if> from
   Component.renderVals(), and patches the page in place when state changes. */
(function () {
  'use strict';

  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (patch) {
    var p = typeof patch === 'function' ? patch(this.state, this.props) : patch;
    if (p) for (var k in p) this.state[k] = p[k];
    schedule();
  };
  window.DCLogic = DCLogic;

  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var ONE = /^\{\{\s*([^}]+?)\s*\}\}$/;
  var root, tpl, comp, queued = false;

  function lookup(path, scope) {
    if (path === 'true') return true;
    if (path === 'false') return false;
    var parts = path.split('.'), v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }
  function fill(str, scope) {
    return str.replace(HOLE, function (_, p) {
      var v = lookup(p, scope);
      return v == null || v === false ? '' : String(v);
    });
  }
  function child(scope, extra) {
    var s = Object.create(scope);
    for (var k in extra) s[k] = extra[k];
    return s;
  }

  function build(src, scope, out) {
    for (var n = src.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) {
        out.appendChild(document.createTextNode(n.data.indexOf('{{') < 0 ? n.data : fill(n.data, scope)));
      } else if (n.nodeType === 1) {
        var tag = n.localName;
        if (tag === 'sc-if') {
          var m = ONE.exec(n.getAttribute('value') || '');
          if (m && lookup(m[1], scope)) build(n, scope, out);
        } else if (tag === 'sc-for') {
          var lm = ONE.exec(n.getAttribute('list') || '');
          var list = lm ? lookup(lm[1], scope) : null, as = n.getAttribute('as') || 'item';
          if (list && list.length) for (var i = 0; i < list.length; i++) {
            var ex = { $index: i }; ex[as] = list[i];
            build(n, child(scope, ex), out);
          }
        } else {
          var el = n.cloneNode(false), handlers = null;
          for (var a = n.attributes.length - 1; a >= 0; a--) {
            var at = n.attributes[a], name = at.name, val = at.value;
            if (name.indexOf('hint-') === 0) { el.removeAttribute(name); continue; }
            if (val.indexOf('{{') < 0) continue;
            var one = ONE.exec(val);
            if (/^on[a-z]/i.test(name)) {
              el.removeAttribute(name);
              var fn = one ? lookup(one[1], scope) : null;
              if (typeof fn === 'function') {
                var ev = name.slice(2).toLowerCase();
                if (ev === 'change' && /^(input|textarea)$/.test(tag)) ev = 'input';
                (handlers || (handlers = {}))[ev] = fn;
              }
            } else {
              el.setAttribute(name, fill(val, scope));
            }
          }
          if (handlers) el.__h = handlers;
          var into = tag === 'template' ? el.content : el;
          build(tag === 'template' ? n.content : n, scope, into);
          out.appendChild(el);
        }
      }
    }
  }

  function patchAttrs(a, b) {
    for (var i = a.attributes.length - 1; i >= 0; i--) {
      var n = a.attributes[i].name;
      if (!b.hasAttribute(n)) a.removeAttribute(n);
    }
    for (var j = 0; j < b.attributes.length; j++) {
      var at = b.attributes[j];
      if (a.getAttribute(at.name) !== at.value) a.setAttribute(at.name, at.value);
    }
    if ((a.localName === 'input' || a.localName === 'textarea') && b.hasAttribute('value')) {
      var v = b.getAttribute('value');
      if (a.value !== v) a.value = v;
    }
    a.__h = b.__h;
  }
  function morph(a, b) {
    var ac = a.firstChild, bc = b.firstChild;
    while (bc) {
      var nextB = bc.nextSibling;
      if (!ac) { a.appendChild(bc); bc = nextB; continue; }
      var nextA = ac.nextSibling;
      if (ac.nodeType === bc.nodeType && ac.nodeName === bc.nodeName) {
        if (ac.nodeType === 1) { patchAttrs(ac, bc); morph(ac, bc); }
        else if (ac.nodeType === 3 && ac.data !== bc.data) ac.data = bc.data;
      } else {
        a.replaceChild(bc, ac);
      }
      ac = nextA; bc = nextB;
    }
    while (ac) { var nx = ac.nextSibling; a.removeChild(ac); ac = nx; }
  }

  function render() {
    queued = false;
    var frag = document.createElement('div');
    build(tpl.content, comp.renderVals() || {}, frag);
    morph(root, frag);
  }
  function schedule() {
    if (!root || queued) return;
    queued = true;
    (window.requestAnimationFrame || setTimeout)(render);
  }

  function dispatch(e) {
    for (var el = e.target; el && el !== root.parentNode; el = el.parentNode) {
      var h = el.__h && el.__h[e.type];
      if (h) { h.call(el, e); return; }
    }
  }

  window.mountDC = function (Component) {
    root = document.getElementById('app');
    tpl = document.getElementById('dc-template');
    comp = new Component({});
    ['click', 'input', 'change', 'keydown', 'submit'].forEach(function (t) { root.addEventListener(t, dispatch); });
    render();
    if (typeof comp.componentDidMount === 'function') comp.componentDidMount();
  };
})();
