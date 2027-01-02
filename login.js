/*
 * 보문고 웹앱 공통 로그인 화면
 *
 * 서버 주소는 모든 프로그램을 통틀어 여기 한 곳에만 있습니다.
 * 주소가 바뀌면 아래 따옴표 사이만 고치면 됩니다.
 */
(function () {
'use strict';
var SERVER = window.BOMUN_LOGIN_SERVER || 'https://script.google.com/macros/s/AKfycbykh3Y5o8I_6LZd9GwMnZe9VJeM_C1vbCx467FMkDlMrLwqZX-NkPbyjwvrbao8MYV1/exec';
var HOME = (document.currentScript && document.currentScript.src || 'https://bomunhs.github.io/account/login.js').replace(/login\.js.*$/, '');

/* ★ 프로그램을 새로 만들면 이 표에 한 줄만 넣으면 됩니다. ★
   교직원 명단의 체크 칸과 로그인 화면이 저절로 생깁니다. 구글 서버는 고치지 않아도 됩니다.
   맨 앞 이름(예: 'grade')은 주소 bomunhs.github.io/grade 와 같게 영어 소문자로 적습니다.
   s 명단에 나오는 이름, t 로그인 화면의 큰 이름
   on 선생님을 등록할 때 처음부터 켜 둘 구분. 교직원 명단의 [설정]에서 바꾼 뒤에는 그쪽을 따릅니다
   bg 왼쪽 색, key 버튼, ink 글자, sub 작은 글자, tint 판, line 밑줄, soft 왼쪽 작은 글자
   bgs 왼쪽을 여러 색으로 나눌 때만 적는 무늬(바로가기 카드는 여기 적힌 색을 위에서부터 차례로 쓴다)
   fg 왼쪽 색이 밝을 때 그 위에 쓰는 큰 글자색(없으면 흰색)
   lead 교과팀장만 쓰는 프로그램. 명단에서 따로 켜지 않고 교과팀장으로 지정하면 켜집니다
   all 로그인만 하면 누구나 쓰는 프로그램. 명단의 체크 칸에는 나오지 않습니다 */
/* 교과. 교직원 명단에서 교과팀장을 고를 때 쓰고, 최성보와 교과협의록이 같은 이름을 씁니다. */
var DEPTS = ['국어과', '수학과', '영어과', '사회과', '과학과', '예체능과', '생활교양과'];
var box = '<rect width="32" height="32" rx="8" fill="#fff"/>';
var APPS = {
  'grade': { s: '내신 성적조회', on: '교사 연구부', t: ['내신', '성적조회'], bg: '#047857', key: '#047857', ink: '#1C2B26', sub: '#566B63', tint: '#EEF6F2', line: '#B3D3C6', soft: '#DDF2EA',
    i: box + '<path d="M8 21l5.500-5.500 4 3L24 10.500" fill="none" stroke="#047857" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' },
  'mock': { s: '모의고사 성적조회', on: '교사 연구부', t: ['모의고사', '성적조회'], bg: '#1D4ED8', key: '#1D4ED8', ink: '#1B2540', sub: '#52607D', tint: '#EFF4FE', line: '#B4C7F0', soft: '#DCE7FD',
    i: box + '<path d="M9.500 23.500v-6M16 23.500v-14M22.500 23.500v-9.500" fill="none" stroke="#1D4ED8" stroke-width="3.400" stroke-linecap="round"/>' },
  'grade-manager': { s: '성적자료 관리', on: '', t: ['성적자료 관리'], bg: '#16756B', key: '#16756B', ink: '#1F2E2C', sub: '#566A67', tint: '#EEF5F4', line: '#B2D0CC', soft: '#DCEEEB',
    i: box + '<path d="m8 12 8-4 8 4-8 4-8-4Zm0 5.300 8 4 8-4M8 22l8 4 8-4" fill="none" stroke="#16756B" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/>' },
  'achievement': { s: '최성보 관리', on: '교사 연구부', t: ['최소 성취수준', '보장지도(추가학습)', '관리 시스템'], bg: '#1B2D4B', key: '#24508F', ink: '#1B2636', sub: '#54627A', tint: '#EFF3F9', line: '#B9C7DE', soft: '#C9D3E3',
    i: '<rect width="32" height="32" rx="8" fill="#F08C2E"/><path d="M9.400 10.800h13.200M9.400 16h8.500M9.400 21.200h4.700M18.400 20.900l2.400 2.400 4.300-4.700" fill="none" stroke="#1B2D4B" stroke-width="2.300" stroke-linecap="round" stroke-linejoin="round"/>' },
  'afterschool': { s: '방과후학교 운영', on: '', t: ['방과후학교', '운영 관리'], bg: '#6741C5', key: '#6741C5', ink: '#2B2639', sub: '#625B72', tint: '#F4F1FB', line: '#C6B9E6', soft: '#EAE3FA',
    i: box + '<path d="M8.500 10.500h15v13h-15zM8.500 15h15M13.500 15v8.500M18.500 15v8.500" fill="none" stroke="#6741C5" stroke-width="1.800" stroke-linejoin="round"/>' },
  'yeongubu': { s: '연구부 업무 절차', on: '연구부', t: ['교육연구부', '업무 절차'], bg: '#1F3F7A', key: '#1F3F7A', ink: '#1C2538', sub: '#545F78', tint: '#EFF2F8', line: '#B9C4DB', soft: '#D9E3F5',
    i: '<rect x="3" y="5" width="26" height="24" rx="5" fill="#fff"/><path d="M3 13v-3a5 5 0 0 1 5-5h16a5 5 0 0 1 5 5v3Z" fill="#C4622A"/><path d="M10 2.500v5M22 2.500v5" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="m10.500 20.500 4 4 7.500-8" fill="none" stroke="#1F3F7A" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/>' },
  'meeting': { s: '교과협의록', on: '', lead: 1, t: ['교과협의록'], bg: '#28529B', key: '#28529B', ink: '#1C2639', sub: '#55617B', tint: '#EFF3FA', line: '#B8C7E2', soft: '#DDE7F7',
    i: box + '<path d="M10 7h12v18H10z" fill="#28529B"/><path d="M13 13h6M13 17h6" stroke="#fff" stroke-width="2" stroke-linecap="round"/>' },
  'submission': { s: '평가 서류 받기', on: '연구부', t: ['평가 서류 받기'], bg: '#446867', key: '#446867', ink: '#23302F', sub: '#566766', tint: '#EFF4F3', line: '#B8CBC9', soft: '#DFE9E8',
    i: box + '<path d="m9 16.500 5 5 9.500-11" fill="none" stroke="#446867" stroke-width="3.400" stroke-linecap="round" stroke-linejoin="round"/>' },
  'sunshine': { s: '친목회', on: '교사 연구부 직원', t: ['보문고 친목회'], bg: '#2E70BE', key: '#2E70BE', ink: '#1C2A3A', sub: '#52647A', tint: '#EFF5FB', line: '#B5CCE6', soft: '#E6F0FB',
    i: box + '<path d="M7 11.500h18V23a1.500 1.500 0 0 1-1.500 1.500h-15A1.500 1.500 0 0 1 7 23z" fill="#9CC3EA"/><path d="m7 11.500 9 6.500 9-6.500a1.500 1.500 0 0 0-1.500-1.500h-15A1.500 1.500 0 0 0 7 11.500z" fill="#2E70BE"/>' },
  'exam': { s: '정기시험 운영 관리', on: '연구부', t: ['정기시험', '운영 관리'], bg: '#BD5702', key: '#16181D', ink: '#16181D', sub: '#5F6470', tint: '#F4F4F6', line: '#C6CAD3', soft: '#fff',
    bgs: 'linear-gradient(#16843F calc((100% - max(33.33%,min(232px,59%)))/2),#5B5BD6 0 calc(100% - max(33.33%,min(232px,59%))),#BD5702 0)',
    i: box + '<g fill="none" stroke="#DFE3E9" stroke-width="5.4" stroke-linecap="round"><path d="M8.6 8.1v1M23.4 8.1v1M8.6 15.5v1M16 15.5v1M16 22.9v1M23.4 22.9v1"/><path d="M16 8.1v1" stroke="#16843F"/><path d="M23.4 15.5v1" stroke="#5B5BD6"/><path d="M8.6 22.9v1" stroke="#BD5702"/></g>' },
  'eval-notice': { s: '평가 가정통신문', on: '연구부', t: ['평가', '가정통신문'], bg: '#C6F24E', fg: '#20270F', key: '#20270F', ink: '#20270F', sub: '#5C6447', tint: '#F7FBE8', line: '#C2D582', soft: '#47551B',
    i: '<rect width="32" height="32" rx="8" fill="#20270F"/><rect x="8" y="9" width="16" height="2.600" rx="1.300" fill="#fff"/><rect x="8" y="14.500" width="11" height="2.600" rx="1.300" fill="#fff" opacity=".6"/><path d="M7 20.500h19l-1.600 5.500H8.600z" fill="#C6F24E"/>' },
  'home': { t: ['바로가기'], all: 1, bg: '#fff', fg: '#16181D', key: '#16181D', ink: '#16181D', sub: '#5F6470', tint: '#F4F4F6', line: '#C6CAD3', soft: '#5F6470',
    i: '<rect width="32" height="32" rx="8" fill="#16181D"/><path d="M11 21 21 11M13 11h8v8" fill="none" stroke="#fff" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/>' },
  'account': { t: ['교직원', '명단 관리'], bg: '#FFD400', key: '#332A00', ink: '#332A00', sub: '#6C6647', tint: '#FFF8D6', line: '#D9C25A', soft: '#5C4C00', fg: '#332A00', admin: 1,
    i: '<rect width="32" height="32" rx="8" fill="#332A00"/><circle cx="16" cy="12.500" r="4.500" fill="#FFD400"/><path d="M7.500 25a8.500 7 0 0 1 17 0z" fill="#FFD400"/>' }
};

/* ───────── 로그인 보관 ─────────
   로그인 유지를 켜면 이 브라우저에 그대로 둡니다.
   끄면 뒷부분을 잘라 '브라우저를 닫으면 지워지는 쿠키'에 따로 둡니다. 쿠키가 사라지면 앞부분만으로는 쓸 수 없습니다. */
var K = 'bomun-login', mem = null;
function jar(v) {
  var s = '; path=/; samesite=strict' + (location.protocol === 'https:' ? '; secure' : '');
  if (v === undefined) { var m = document.cookie.match(/(?:^|; )bomun-login=([^;]*)/); return m ? m[1] : ''; }
  document.cookie = K + '=' + v + s + (v ? '' : '; max-age=0');
}
function load() {
  var d = null;
  try { d = JSON.parse(localStorage.getItem(K) || 'null'); } catch (e) { return mem; }
  if (!d || !d.t) return mem && mem.only ? mem : null;
  if (!d.keep) {
    var c = jar().split('.');
    if (c.length !== 2 || c[0].length !== 32) return null;
    d.t += c[0]; if (d.p) d.p += c[1];
  }
  return d;
}
function save(d) {
  mem = d;
  try {
    var o = { t: d.t, p: d.p, end: d.end, u: d.u, keep: d.keep };
    if (d.keep) jar('');
    else { jar(d.t.slice(-32) + '.' + (d.p ? d.p.slice(-32) : 'x')); o.t = d.t.slice(0, -32); if (d.p) o.p = d.p.slice(0, -32); }
    localStorage.setItem(K, JSON.stringify(o)); mem.only = false;
  } catch (e) { mem.only = true; }
}
function wipe() { mem = null; try { localStorage.removeItem(K); } catch (e) {} jar(''); }
function take(r, d) { d.p = r.pass; d.end = Date.now() + r.ttl * 1000; d.u = r.user; save(d); return d; }

/* ───────── 서버와 이야기하기 ───────── */
function ask(q) {
  if (!SERVER) return Promise.reject(err('none', '공통 로그인 서버가 아직 연결되지 않았습니다.'));
  var stop = new AbortController(), t = setTimeout(function () { stop.abort(); }, 40000);
  return fetch(SERVER, { method: 'POST', body: JSON.stringify(q), redirect: 'follow', credentials: 'omit', keepalive: q.action === 'logout', signal: stop.signal, headers: { 'Content-Type': 'text/plain;charset=utf-8' } })
    .then(function (r) { if (!r.ok) throw 0; return r.json(); })
    .catch(function () { throw err('net', '서버에 연결하지 못했습니다. 인터넷을 확인하고 다시 해 주세요.'); })
    .then(function (r) { if (!r.ok) throw err(r.code, r.msg); return r; })
    .finally(function () { clearTimeout(t); });
}
function err(code, msg) { var e = new Error(msg); e.code = code; return e; }
function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }

/* ───────── 화면 ───────── */
var A = null, appId = '', opt = {}, host = null, root = null, loose = false;
var ARROW = '<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20"><path d="M3.500 10h13M11 4.500l5.500 5.500-5.500 5.500" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function css() {
  return ':host{all:initial!important;position:fixed!important;inset:0!important;z-index:2147483000!important;display:block!important;overflow:auto!important;background:#fff!important}'
  + '*{box-sizing:border-box}.w,.w *{font-family:Pretendard,"Malgun Gothic","Apple SD Gothic Neo",sans-serif}'
  + '.w{min-height:100%;display:flex;color:' + A.ink + ';font-size:16px;line-height:1.5;word-break:keep-all;-webkit-text-size-adjust:100%}'
  + '.l{flex:1 1 42%;max-width:640px;padding:48px 52px;background:' + A.bg + (A.bgs ? ';background-image:' + A.bgs : '') + ';color:' + (A.fg || '#fff') + ';display:flex;flex-direction:column;justify-content:space-between;gap:28px}'
  + '.l h1{margin:0;font-size:' + (A.t.length > 2 ? 38 : 46) + 'px;line-height:1.28;font-weight:700;letter-spacing:-.025em}.l p{margin:14px 0 0;font-size:17px;color:' + A.soft + '}'
  + '.r{flex:1.4 1 58%;padding:40px 24px;display:flex;align-items:center;justify-content:center}form{width:100%;max-width:480px;margin:0}'
  + '.b{padding:40px 40px 36px;background:' + A.tint + ';border-radius:28px}'
  + 'h2{margin:0;font-size:26px;line-height:1.35;font-weight:700;letter-spacing:-.02em}.d{margin:8px 0 32px;font-size:16px;line-height:1.6;color:' + A.sub + '}'
  + 'label.a{display:block;font-size:15px;font-weight:600;color:' + A.sub + '}.f+.f{margin-top:34px}'
  + '.n{display:block;width:100%;height:60px;margin:0;padding:0;border:0;border-bottom:2px solid ' + A.line + ';border-radius:0;background:transparent;color:' + A.ink + ';font-size:28px;font-weight:600;letter-spacing:-.02em;outline:0}'
  + '.n.s{font-size:22px;letter-spacing:0}.n::placeholder{color:' + A.sub + ';opacity:.75;font-weight:500}.n:focus{border-color:' + A.key + '}'
  + '.p{position:relative;display:flex;gap:16px}.p input{position:absolute;inset:0;z-index:1;width:100%;height:100%;margin:0;padding:0;border:0;opacity:0;font-size:17px;cursor:text}'
  + '.c{flex:1 1 0;height:64px;border-bottom:2px solid ' + A.line + ';display:flex;align-items:center;justify-content:center}.c i{width:16px;height:16px;border-radius:50%;background:' + A.ink + ';opacity:0}'
  + '.c.on{border-color:' + A.ink + '}.c.on i{opacity:1}.p input:focus~.c.now{border-color:' + A.key + ';box-shadow:0 1px 0 ' + A.key + '}'
  + '.m{min-height:24px;margin:16px 0 0;font-size:15px;line-height:1.55;color:#A83A10;font-weight:500}.m:empty{min-height:0;margin:0}.m.q{color:' + A.sub + ';font-weight:400}'
  + '.g{margin-top:32px;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px}.m:not(:empty)+.g{margin-top:20px}'
  + '.k{display:flex;align-items:center;gap:10px;min-height:44px;font-size:15px;font-weight:500;cursor:pointer}.k span{font-weight:400;color:' + A.sub + '}.k input{width:20px;height:20px;margin:0;accent-color:' + A.key + '}'
  + '.o{flex:none;height:58px;margin-left:auto;padding:0 26px 0 30px;border:0;border-radius:29px;background:' + A.key + ';color:#fff;font-size:19px;font-weight:600;display:inline-flex;align-items:center;gap:12px;cursor:pointer}'
  + '.o:hover{filter:brightness(.9)}.o:disabled{opacity:.65;cursor:default;filter:none}'
  + '.t{margin-top:16px;padding-left:40px;display:flex;flex-wrap:wrap;align-items:center;gap:0 20px;font-size:15px;color:' + A.sub + '}.t>*{display:inline-flex;align-items:center;min-height:44px}'
  + '.u{padding:0;border:0;background:none;font-size:15px;font-weight:600;color:' + A.key + ';text-decoration:none;cursor:pointer}.u:hover{text-decoration:underline}'
  + 'button:focus-visible,a:focus-visible,.k input:focus-visible{outline:3px solid ' + A.line + ';outline-offset:2px}'
  + '@media(max-width:820px){.w{flex-direction:column}.l{flex:none;max-width:none;padding:22px 24px 24px;gap:18px}.l svg{width:38px;height:38px}.l h1{font-size:' + (A.t.length > 2 ? 24 : 30) + 'px}.l h1 br{display:none}.l p{margin-top:4px;font-size:15px}.r{flex:1 0 auto;align-items:flex-start;padding:22px 16px 32px}.b{padding:28px 24px 26px;border-radius:24px}.t{padding-left:24px}}'
  + '@media(max-height:640px) and (min-width:821px){.r{align-items:flex-start}}';
}
/* 작업 창(dialog)이 맨 앞에 떠 있으면 그 안에 띄웁니다. 밖에 띄우면 눌리지 않습니다. */
function top() { var a = []; try { a = document.querySelectorAll('dialog:modal'); } catch (e) {} return a.length ? a[a.length - 1] : document.body; }
function paint(body, foot) {
  if (!host) {
    if (!document.getElementById('bomun-font')) {
      var s = document.createElement('style'); s.id = 'bomun-font';
      s.textContent = '@font-face{font-family:Pretendard;font-weight:45 930;font-display:swap;src:url(' + HOME + 'font.woff2) format("woff2")}html.bomun-login-open,html.bomun-login-open body{overflow:hidden!important}';
      document.head.appendChild(s);
    }
    host = document.createElement('div'); host.setAttribute('role', 'dialog'); host.setAttribute('aria-modal', 'true'); host.setAttribute('aria-label', A.t.join(' ') + ' 로그인');
    root = host.attachShadow({ mode: 'open' });
    top().appendChild(host); document.documentElement.classList.add('bomun-login-open');
    ['keydown', 'keyup', 'keypress'].forEach(function (k) { host.addEventListener(k, function (e) { e.stopPropagation(); }); });
  }
  root.innerHTML = '<style>' + css() + '</style><div class="w"><div class="l"><svg aria-hidden="true" width="46" height="46" viewBox="0 0 32 32">' + A.i + '</svg><div><h1>' + A.t.map(esc).join(' <br>') + '</h1><p>보문고등학교</p></div></div>'
    + '<div class="r"><form novalidate autocomplete="off"><div class="b">' + body + '</div>' + (foot ? '<div class="t">' + foot + '</div>' : '') + '</form></div></div>';
  [].forEach.call(root.querySelectorAll('.p input'), function (x) {
    function draw() {
      x.value = x.value.replace(/[^0-9]/g, '').slice(0, 4);
      [].forEach.call(x.parentNode.querySelectorAll('.c'), function (c, i) { c.className = 'c' + (i < x.value.length ? ' on' : '') + (i === Math.min(x.value.length, 3) ? ' now' : ''); });
    }
    x.addEventListener('input', function () { draw(); say(''); if (x.value.length === 4 && x.dataset.next) $(x.dataset.next).focus(); });
    x.addEventListener('focus', function () { x.setSelectionRange(4, 4); }); x.redraw = draw; draw();
  });
}
function close() { if (host) { host.remove(); host = root = null; document.documentElement.classList.remove('bomun-login-open'); } loose = false; }
function $(id) { return root && root.getElementById(id); }
function field(id, label, attrs, cls) { return '<div class="f"><label class="a" for="' + id + '">' + label + '</label><input class="n ' + (cls || '') + '" id="' + id + '" ' + attrs + '></div>'; }
function pins(id, label, next) { return '<div class="f"><label class="a" for="' + id + '">' + label + '</label><div class="p"><input id="' + id + '" type="tel" inputmode="numeric" maxlength="4" autocomplete="off" aria-description="숫자 4자리"' + (next ? ' data-next="' + next + '"' : '') + '><div class="c"><i></i></div><div class="c"><i></i></div><div class="c"><i></i></div><div class="c"><i></i></div></div></div>'; }
function say(t, soft) { var m = $('m'); if (m) { m.textContent = t || ''; m.className = soft ? 'm q' : 'm'; } }
function go(t, id) { return '<button class="o" type="submit" id="go">' + t + ARROW + '</button>'; }
function busy(on, t) { var b = $('go'); if (!b) return; b.disabled = on; if (on) { b.dataset.t = b.firstChild.nodeValue; b.firstChild.nodeValue = t || '확인하는 중'; } else if (b.dataset.t) b.firstChild.nodeValue = b.dataset.t; }
function form(f) {
  var on = false;
  root.querySelector('form').addEventListener('submit', function (e) {
    e.preventDefault(); if (on) return;
    var p = f(); if (!p) return;
    on = true; busy(true); say('');
    p.catch(function (x) { on = false; busy(false); if (!x.quiet) say(x.message); });
  });
}
function clearPin(id) { var x = $(id); if (x) { x.value = ''; x.redraw(); x.focus(); } }

/* 로그인 */
function login(msg, hold) {
  return new Promise(function (done) {
    var links = (opt.links || []).map(function (l, i) { return l.href ? '<a class="u" href="' + esc(l.href) + '"' + (l.blank ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l.text) + '</a>' : '<button class="u" type="button" data-l="' + i + '">' + esc(l.text) + '</button>'; }).join('');
    paint(field('id', '아이디', 'type="text" placeholder="선생님 성함" autocapitalize="off" spellcheck="false" maxlength="24"') + pins('pin', '핀번호')
      + '<p class="m" id="m" role="alert"></p><div class="g"><label class="k" for="keep"><input id="keep" type="checkbox" checked>로그인 유지 <span>공용 컴퓨터는 해제</span></label>' + go('로그인') + '</div>',
      '<span>핀번호 문의: 교육연구부</span>' + links);
    loose = !hold;
    if (msg) say(msg, true);
    [].forEach.call(root.querySelectorAll('[data-l]'), function (b) { b.onclick = function () { opt.links[b.dataset.l].onClick({ close: close }); }; });
    if (matchMedia('(pointer:fine)').matches) $('id').focus();
    $('id').addEventListener('input', function () { say(''); });
    $('id').addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing && $('pin').value.length < 4) { e.preventDefault(); $('pin').focus(); } });
    form(function () {
      var id = $('id').value.trim(), pin = $('pin').value, keep = $('keep').checked;
      if (!id) { say('아이디를 적어 주세요. 선생님 성함입니다.'); $('id').focus(); return; }
      if (pin.length < 4) { say('핀번호 숫자 4자리를 적어 주세요.'); $('pin').focus(); return; }
      return ask({ action: 'login', id: id, pin: pin, keep: keep, app: appId }).then(function (r) {
        var d = { t: r.token, keep: keep };
        if (r.user.temp) return first(r.user, d, done);
        done(take(r, d));
      }).catch(function (x) { clearPin('pin'); throw x; });
    });
  });
}

/* 처음 받은 핀번호로 들어왔을 때 */
function first(u, d, done) {
  paint('<h2>새 핀번호 정하기</h2><p class="d">' + esc(u.name) + ' 선생님, 앞으로 쓰실 숫자 4자리를 정해 주세요.</p>' + pins('a', '새 핀번호', 'b') + pins('b', '한 번 더 입력')
    + '<p class="m q" id="m" role="alert">1234처럼 쉬운 번호는 쓸 수 없습니다.</p><div class="g">' + go('시작하기') + '</div>', '<span>다른 프로그램에도 똑같이 적용됩니다.</span>');
  loose = false; $('a').focus();
  form(function () {
    var n = twice(); if (!n) return;
    return ask({ action: 'pin', token: d.t, pin: n }).then(function (r) { done(take(r, d)); }).catch(function (x) { clearPin('b'); clearPin('a'); throw x; });
  });
}
function twice() {
  var a = $('a').value, b = $('b').value;
  if (a.length < 4) { say('새 핀번호 숫자 4자리를 적어 주세요.'); $('a').focus(); return; }
  if (a !== b) { say(b.length < 4 ? '같은 번호를 한 번 더 적어 주세요.' : '두 번호가 서로 다릅니다. 다시 적어 주세요.'); clearPin('b'); return; }
  return a;
}

/* 쓰는 중에 핀번호 바꾸기 */
function changePin() {
  return new Promise(function (done) {
    var d = load(); if (!d) { location.reload(); return; }
    paint('<h2>핀번호 바꾸기</h2><p class="d">' + esc(d.u.name) + ' 선생님</p>' + pins('o', '지금 핀번호', 'a') + pins('a', '새 핀번호', 'b') + pins('b', '한 번 더 입력')
      + '<p class="m q" id="m" role="alert">다른 컴퓨터에 남아 있는 로그인은 모두 끊깁니다.</p><div class="g"><button class="u" type="button" id="no" style="min-height:44px">취소</button>' + go('바꾸기') + '</div>', '<span>다른 프로그램에도 똑같이 적용됩니다.</span>');
    $('o').focus(); $('no').onclick = function () { close(); done(false); };
    form(function () {
      var o = $('o').value; if (o.length < 4) { say('지금 핀번호를 적어 주세요.'); $('o').focus(); return; }
      var n = twice(); if (!n) return;
      return ask({ action: 'pin', token: d.t, old: o, pin: n }).then(function (r) { take(r, d); close(); done(true); }).catch(function (x) { if (x.code === 'wrong') clearPin('o'); else { clearPin('b'); clearPin('a'); } throw x; });
    });
  });
}

/* 권한이 없을 때, 연결이 안 될 때 */
function stuck(title, text, btn, f, foot) {
  paint('<h2>' + esc(title) + '</h2><p class="d" style="margin-bottom:0">' + esc(text) + '</p><p class="m" id="m" role="alert"></p><div class="g">' + go(btn) + '</div>', foot);
  form(f); $('go').focus();
}
function may(u) { return A.all ? true : A.admin ? u.admin : u.apps.indexOf(appId) >= 0 && (!A.lead || !!u.lead || u.admin); }

function enter(d) {
  if (may(d.u)) { close(); return d.u; }
  var lead = A.lead && !d.u.lead;
  return new Promise(function () {
    stuck(A.admin ? '관리자만 열 수 있습니다' : lead ? '교과팀장만 쓸 수 있습니다' : '이 프로그램은 쓸 수 없습니다', d.u.name + (A.admin ? ' 선생님은 관리자로 지정되어 있지 않습니다.' : lead ? ' 선생님은 교과팀장으로 지정되어 있지 않습니다. 교과팀장이시면 교육연구부에 말씀해 주세요.' : ' 선생님 아이디에는 이 프로그램이 열려 있지 않습니다. 필요하시면 교육연구부에 말씀해 주세요.'), '다른 아이디로 로그인', function () { return logout(); });
  });
}
function renew(d) { return ask({ action: 'pass', token: d.t, app: appId }).then(function (r) { return take(r, d); }); }

/* ───────── 프로그램에서 쓰는 것 ───────── */
var starting = null, renewing = null, meId = '';

/** 로그인되어 있으면 바로, 아니면 로그인 화면을 거쳐 { i, name, kind, apps, admin }를 돌려줍니다. */
function start(app, o) {
  if (!APPS[app]) throw new Error('모르는 프로그램: ' + app);
  appId = app; A = APPS[app]; opt = o || {};
  if (!document.body) return new Promise(function (ok) { document.addEventListener('DOMContentLoaded', function () { ok(start(app, o)); }); });
  return starting = check().then(function (u) { meId = u.i; return u; });
}
function check() {
  var d = load();
  if (!d) return login().then(enter);
  if (d.p && d.end - Date.now() > 6e4 && may(d.u)) return Promise.resolve(d.u);
  paint('<h2>잠시만 기다려 주세요</h2><p class="d" style="margin:8px 0 0">로그인을 확인하고 있습니다.</p>');
  return renew(d).then(enter, function (x) {
    if (x.code === 'login' || x.code === 'temp') { wipe(); return login('다시 로그인해 주세요.').then(enter); }
    return new Promise(function (ok) { stuck('연결하지 못했습니다', x.message, '다시 해 보기', function () { ok(check()); return new Promise(function () {}); }); });
  });
}
/* 쓰는 중에 로그인이 끊겼을 때. 다른 분이 로그인하면 앞사람이 보던 화면을 이어서 쓰지 않도록 새로 엽니다. */
function back() {
  return login('다시 로그인해 주세요. 하던 작업은 그대로 있습니다.', true).then(function (n) {
    if (meId && n.u.i !== meId) { location.reload(); return new Promise(function () {}); }
    enter(n); return n;
  });
}
/** 프로그램 서버에 보낼 통과증입니다. 시간이 지났으면 새로 받고, 로그인이 끊겼으면 로그인 화면을 띄웁니다. */
function pass(fresh) {
  var d = load();
  // 같은 컴퓨터의 다른 탭에서 다른 분이 로그인했으면, 앞사람 화면에서 그분 이름으로 저장되지 않도록 새로 엽니다.
  if (d && d.u && meId && d.u.i !== meId) { location.reload(); return new Promise(function () {}); }
  if (d && d.p && !fresh && d.end - Date.now() > 6e4) return Promise.resolve(d.p);
  if (renewing) return renewing;
  renewing = (d ? renew(d).catch(function (x) { if (x.code !== 'login' && x.code !== 'temp') throw x; wipe(); return back(); })
    : back())
    .then(function (n) { return n.p; }).finally(function () { renewing = null; });
  return renewing;
}
function logout(all) {
  var d = load(), end = function () { wipe(); location.reload(); return new Promise(function () {}); };
  if (!d) return end();
  if (!all) { ask({ action: 'logout', token: d.t }).catch(function () {}); return new Promise(function (r) { setTimeout(r, 250); }).then(end); }
  return ask({ action: 'logoutAll', token: d.t }).then(end, function (x) { if (x.code === 'login') return end(); throw x; });
}

/** 이름 버튼을 누르면 나오는 작은 메뉴: 바로가기로 이동, 핀번호 바꾸기, 로그아웃, 모든 컴퓨터에서 로그아웃 */
function menu(btn) {
  var old = document.getElementById('bomun-menu'); if (old) { old.remove(); return; }
  var h = document.createElement('div'), b = btn.getBoundingClientRect(), s = h.attachShadow({ mode: 'open' }); h.id = 'bomun-menu';
  var W = document.documentElement.clientWidth, x = Math.max(8, Math.min(b.right - 264, W - 272));
  s.innerHTML = '<style>:host{all:initial!important;position:fixed!important;z-index:2147482000!important;top:' + Math.round(b.bottom + 8) + 'px!important;left:' + Math.round(x) + 'px!important}div{width:264px;box-sizing:border-box;padding:8px;background:#fff;border:1px solid #D6DCE6;border-radius:14px;box-shadow:0 12px 32px rgba(23,32,51,.16);font-family:Pretendard,"Malgun Gothic",sans-serif;word-break:keep-all}button,a{display:block;width:100%;min-height:44px;padding:0 12px;border:0;border-radius:8px;background:none;color:#172033;font:500 16px Pretendard,"Malgun Gothic",sans-serif;text-align:left;cursor:pointer}a{display:flex;align-items:center;box-sizing:border-box;text-decoration:none}button:hover,a:hover,button:focus-visible,a:focus-visible{background:' + A.tint + ';outline:0}button:disabled{color:#5F6A7E}p{margin:4px 0 0;padding:10px 12px 6px;border-top:1px solid #E4E8EF;font-size:14px;line-height:1.55;color:#515C70}</style>'
    + '<div><a id="h" href="' + HOME.replace(/account\/$/, '') + '">바로가기로 이동</a><button id="p">핀번호 바꾸기</button><button id="o">로그아웃</button><button id="a">모든 컴퓨터에서 로그아웃</button><p>로그아웃하면 다른 프로그램에서도 함께 로그아웃됩니다.</p></div>';
  document.body.appendChild(h);
  function off() { h.remove(); removeEventListener('pointerdown', out, true); removeEventListener('keydown', key, true); removeEventListener('resize', off); }
  function out(e) { if (e.target !== h && !btn.contains(e.target)) off(); }
  function key(e) { if (e.key === 'Escape') { off(); btn.focus(); } }
  addEventListener('pointerdown', out, true); addEventListener('keydown', key, true); addEventListener('resize', off);
  s.getElementById('h').onclick = function () { setTimeout(off); };
  s.getElementById('p').onclick = function () { off(); changePin(); };
  s.getElementById('o').onclick = function () { this.disabled = true; logout(); };
  s.getElementById('a').onclick = function () { var x = this; x.disabled = true; x.textContent = '로그아웃하는 중'; logout(true).catch(function (e) { x.disabled = false; x.textContent = e.message; }); };
  s.getElementById('h').focus();
}

/* 다른 탭에서 로그아웃하거나 로그인하면 이 탭도 맞춥니다. */
addEventListener('storage', function (e) {
  if (e.key !== K) return;
  if (!e.newValue) { if (!host) location.reload(); } else if (loose && load()) location.reload();
});

window.BomunLogin = { start: start, pass: pass, logout: logout, changePin: changePin, menu: menu, ask: ask, token: function () { var d = load(); return d ? d.t : ''; }, apps: APPS, depts: DEPTS };
})();
