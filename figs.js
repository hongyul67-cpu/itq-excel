/* ══════════════════════════════════════════════════════════════
   ITQ 엑셀 — 그림 모음 (보조04 · 2026-10-01)
   공용 그리기 도우미 links/fig.js 를 쓴다. index.html(배우기) · 수업 슬라이드가 함께 부른다.

   한 칸의 모양
     키: { cap:'캡션 한 줄', cards:['배우기 카드 제목'…], draw:function(){ … } }
       cards — index.html 의 LEARN 카드 제목(t)과 **똑같이**. 그 카드 본문 아래에 그림이 붙는다.
       슬라이드는 lesson.js 의 fig:'키' 로 부른다(figq:1 이면 정답 이름표를 ? 로 가린다).

   근거: 배우기 카드 본문 · 수업 슬라이드 요점(교재 『ITQ 2021 엑셀』 목차·배점·문제지 쪽을 보고 정리한 것).
         표 안의 코드 · 설비명 · 숫자는 모양을 보이려는 예시다(캡션에 적음).
   flow 는 ITQ 한글 figs.js 의 flow 를 복사한 것 — 한쪽을 고치면 다른 쪽도.
   ══════════════════════════════════════════════════════════════ */
var FIGS = (function () {
  var F = window.FIG;
  if (!F) return {};
  var C = F.C;
  var t = F.t, box = F.box, line = F.line, arrow = F.arrow, callout = F.callout;

  /* 작은 도우미 */
  function cellT(x, y, w, h, s, o) { /* 표 칸 */
    o = o || {};
    return box(x, y, w, h, { fill: o.fill || '#fff', c: o.lc || C.line, w: o.w || 1, r: 0 }) +
      (s === '' || s == null ? '' :
        t(o.a === 'e' ? x + w - 6 : (o.a === 's' ? x + 6 : x + w / 2), y + h / 2, s,
          { a: o.a || 'm', size: o.size || 14, b: o.b, c: o.c, halo: false, ans: o.ans }));
  }
  function row(x, y, ws, h, vals, o) { /* 한 줄 — vals[i] 는 문자열 또는 [문자열, 옵션] */
    var s = '', cx = x;
    ws.forEach(function (w, i) {
      var v = vals[i], oo = {};
      for (var k in (o || {})) oo[k] = o[k];
      if (v instanceof Array) { for (var k2 in v[1]) oo[k2] = v[1][k2]; v = v[0]; }
      s += cellT(cx, y, w, h, v, oo); cx += w;
    });
    return s;
  }
  function tl(x1, x2, y, o) { o = o || {}; return line(x1, y, x2, y, { c: o.c || C.grayM, w: o.w || 5 }); }
  function file(x, y, lab, o) {
    o = o || {};
    return F.path('M' + x + ',' + y + ' H' + (x + 18) + ' L' + (x + 26) + ',' + (y + 8) + ' V' + (y + 32) + ' H' + x + ' Z',
      { fill: o.fill || '#fff', c: o.c || C.ink, w: 1.6, dash: o.dash }) +
      t(x + 13, y + 19, lab, { a: 'm', b: 1, size: 15, c: o.lc || C.ink, halo: false });
  }
  function tab(x, y, w, s, o) { /* 시트 탭 */
    o = o || {};
    return F.path('M' + x + ',' + y + ' h' + w + ' l-6,24 h-' + (w - 12) + ' z',
      { fill: o.fill || C.grayL, c: o.c || C.line, w: o.w || 1.2, dash: o.dash }) +
      t(x + w / 2, y + 12, s, { a: 'm', size: 13, b: o.b, c: o.tc || C.ink, halo: false, ans: o.ans });
  }
  function colHead(x, y, ws, labs) { /* 열 머리 A B C … */
    var s = '', cx = x;
    ws.forEach(function (w, i) { s += cellT(cx, y, w, 20, labs[i], { fill: C.grayL, size: 13, c: C.sub }); cx += w; });
    return s;
  }
  function chk(x, y, on, lab, o) { /* 체크 상자 */
    o = o || {};
    return box(x, y - 8, 16, 16, { fill: '#fff', c: C.ink, w: 1.2, r: 2 }) +
      (on ? F.poly([[x + 3, y], [x + 7, y + 5], [x + 13, y - 5]], { c: C.green, w: 2.2 }) : '') +
      t(x + 22, y, lab, { size: o.size || 14, c: o.c, b: o.b, ans: o.ans });
  }

  return {

  /* ─────────── 시험 개요 ─────────── */
  sheets: { cards: ['ITQ 엑셀은 이렇게 생겼습니다'],
    cap: '통합 문서 하나 · 시트 네 장 — 제2·3·4작업은 제1작업을 가져다 쓴다',
    draw: function () {
      var s = '';
      s += box(16, 42, 156, 156, { fill: C.orangeL, c: C.orange, w: 2 });
      s += t(94, 80, '제1작업', { a: 'm', b: 1, size: 18, c: C.orange, ans: true });
      s += t(94, 110, '표 서식 작성', { a: 'm', size: 14 }) + t(94, 130, '· 값 계산', { a: 'm', size: 14 });
      s += t(94, 170, '240점', { a: 'm', b: 1, size: 22, ans: true });
      var R = [['제2작업', '80점', '목표값 · 필터 / 필터 · 서식'], ['제3작업', '80점', '정렬 · 부분합 / 피벗 테이블'], ['제4작업', '100점', '그래프']];
      R.forEach(function (r, i) {
        var y = 26 + i * 66;
        s += box(252, y, 212, 54, { fill: C.blueL, c: C.blue, w: 1.4 });
        s += t(264, y + 18, r[0], { b: 1, size: 16, c: C.blue }) + t(452, y + 18, r[1], { a: 'e', b: 1, size: 16 });
        s += t(264, y + 39, r[2], { size: 13, c: C.sub });
        s += arrow(174, 120, 248, y + 27, { c: C.sub, w: 1.6, head: 9 });
      });
      s += t(210, 98, '복사', { a: 'm', size: 13, c: C.sub });
      s += t(240, 238, '제1작업이 틀리면 뒤의 세 작업이 함께 틀린다', { a: 'm', size: 15, b: 1, c: C.red });
      return F.svg(480, 256, s);
    } },

  /* ─────────── 유형 01 · 답안 준비 ─────────── */
  tabs: { cards: ['답안 작성요령 — 여기서 실격이 갈립니다', '시작하자마자 하는 일 (3분)'],
    cap: '시트 이름 · 순서 · A열 너비 1 — 파일 하나에 시트 네 장',
    draw: function () {
      var s = '';
      s += file(18, 12, '', { fill: C.greenL, c: C.green });
      s += t(52, 28, '12345678-홍길동.xlsx', { size: 15, b: 1 }) + t(236, 28, '파일은 하나 (나누면 실격)', { size: 13, c: C.red });
      var ws = [26, 12, 88, 88, 88, 88], x0 = 18, y0 = 58;
      s += colHead(x0, y0, ws, ['', 'A', 'B', 'C', 'D', 'E']);
      for (var r = 1; r <= 4; r++) {
        var cx = x0;
        ws.forEach(function (w, i) { s += cellT(cx, y0 + 20 * r, w, 20, i === 0 ? String(r) : '', { fill: i === 0 ? C.grayL : '#fff', size: 13, c: C.sub }); cx += w; });
      }
      s += box(x0 + 26, y0, 12, 100, { fill: 'rgba(234,88,12,.18)', c: C.orange, w: 1.8, r: 0 });
      s += callout(x0 + 32, y0 + 96, 120, 184, 'A열 너비 1', { a: 's', b: 1, c: C.orange, tc: C.orange });
      /* 시트 탭 */
      var ty = 200;
      s += line(18, ty, 462, ty, { c: C.line, w: 1.4 });
      s += tab(22, ty, 86, '제1작업', { fill: '#fff', c: C.blue, b: 1, tc: C.blue });
      s += tab(106, ty, 86, '제2작업', { fill: '#fff', c: C.blue, b: 1, tc: C.blue });
      s += tab(190, ty, 86, '제3작업', { fill: '#fff', c: C.blue, b: 1, tc: C.blue });
      s += tab(274, ty, 86, '제4작업', { fill: C.grayL, c: C.sub, dash: '4 3', tc: C.sub });
      s += F.path('M24,236 v8 h334 v-8', { c: C.blue, w: 1.6 });
      s += t(26, 262, '세 장 함께 선택(그룹) → A열 너비 1 한 번에', { size: 14, b: 1, c: C.blue, ans: true });
      s += t(366, 212, '← 그래프를', { size: 13, c: C.sub, ans: true }) + t(366, 230, '옮길 때 생김', { size: 13, c: C.sub, ans: true });
      return F.svg(480, 280, s);
    } },

  flow: { cards: ['시작하자마자 하는 일 (3분)'],
    cap: '온라인 답안 작성 절차 — 전송되는 것은 마지막으로 저장한 파일',
    draw: function () {
      var s = '', L = ['수험자\n등록', '시험\n시작', '답안파일\n저장', '답안\n전송', '시험\n종료'];
      L.forEach(function (v, i) {
        var x = 16 + i * 92, hi = i === 2 ? 'o' : (i === 3 ? 'b' : '');
        s += box(x, 22, 74, 58, { fill: hi === 'o' ? C.orangeL : (hi === 'b' ? C.blueL : C.grayL),
          c: hi === 'o' ? C.orange : (hi === 'b' ? C.blue : C.line), w: hi ? 2 : 1.4, label: v, size: 15 });
        if (i < 4) s += arrow(x + 76, 51, x + 90, 51, { c: C.sub, w: 2, head: 9 });
      });
      s += t(16, 118, '마지막 5분에 고친 뒤 바로 전송하면?', { b: 1, size: 16 });
      s += line(34, 196, 452, 196, { c: C.line, w: 2 });
      s += file(64, 142, 'A', { fill: C.orangeL, c: C.orange });
      s += line(77, 180, 77, 196, { c: C.line, w: 1.4 }) + t(77, 214, '저장', { a: 'm', size: 14, b: 1, ans: true });
      s += file(206, 142, 'B', { dash: '4 3', c: C.sub, lc: C.sub });
      s += line(219, 180, 219, 196, { c: C.line, w: 1.4 }) + t(219, 214, '고침 (화면에만)', { a: 'm', size: 14, c: C.sub, ans: true });
      s += box(330, 148, 104, 30, { fill: C.blueL, c: C.blue, w: 1.6, label: '답안 전송', size: 15 });
      s += line(382, 180, 382, 196, { c: C.line, w: 1.4 });
      s += F.route([[400, 180], [400, 228], [48, 228], [48, 170]], { c: C.red, w: 1.6, head: 8 });
      s += t(240, 248, '간 것은 마지막 저장본 A', { a: 'm', size: 15, b: 1, c: C.red, ans: true });
      return F.svg(480, 262, s);
    } },

  /* ─────────── 유형 02 · 제1작업 입력과 제목 ─────────── */
  sheet1: { cards: ['데이터 입력과 제목 작성'],
    cap: '제1작업 윗부분 — 제목은 도형, 결재란은 그림, 문자는 가운데 · 숫자는 오른쪽 (내용은 예시)',
    draw: function () {
      var s = '';
      /* 제목 도형 + 그림자 */
      s += box(26, 30, 206, 46, { fill: C.grayM, c: 'none', r: 4 });
      s += box(20, 24, 206, 46, { fill: C.yellowL, c: C.ink, w: 1.6, r: 4, label: '설비 점검 현황', size: 18 });
      s += callout(120, 76, 120, 100, '도형 + 그림자', { a: 'm', b: 1, size: 14 });
      /* 결재란 (그림) */
      var bx = 280, by = 18;
      s += box(bx - 4, by - 4, 188, 64, { fill: 'none', c: C.blue, w: 1.4, r: 2, dash: '5 3' });
      s += cellT(bx, by, 22, 56, '', { lc: C.ink });
      s += t(bx + 11, by + 18, '결', { a: 'm', size: 13, halo: false }) + t(bx + 11, by + 38, '재', { a: 'm', size: 13, halo: false });
      ['담당', '팀장', '부장'].forEach(function (v, i) {
        s += cellT(bx + 22 + i * 54, by, 54, 20, v, { size: 13, lc: C.ink }) + cellT(bx + 22 + i * 54, by + 20, 54, 36, '', { lc: C.ink });
      });
      s += t(372, 96, '결재란 = 그림으로 붙임', { a: 'm', size: 14, b: 1, c: C.blue });
      /* 표 */
      var ws = [96, 120, 110, 110], x0 = 20, y0 = 122, h = 28;
      s += row(x0, y0, ws, h, ['코드', '설비명', '가동시간', '점검 비용'], { fill: C.grayL, b: 1, lc: C.ink });
      s += row(x0, y0 + h, ws, h, ['A-101', '프레스', ['1,250', { a: 'e' }], ['350,000', { a: 'e' }]], { lc: C.ink });
      s += row(x0, y0 + h * 2, ws, h, ['B-202', '용접기', ['980', { a: 'e' }], ['120,000', { a: 'e' }]], { lc: C.ink });
      s += callout(x0 + 110, y0 + h * 2.5, 60, 236, '문자 → 가운데', { a: 's', size: 14 });
      s += callout(x0 + 316, y0 + h * 2.5, 300, 236, '숫자 · 회계 → 오른쪽', { a: 's', size: 14 });
      s += t(20, 264, '모든 데이터 : 굴림 11pt', { size: 14, c: C.sub });
      return F.svg(480, 282, s);
    } },

  approval: { cards: ['데이터 입력과 제목 작성'],
    cap: '결재란 — 떨어진 셀에 만들고, 그림으로 복사해 붙인 뒤, 원본은 지운다',
    draw: function () {
      var s = '';
      function mini(x, y, o) {
        o = o || {};
        var r = '';
        for (var i = 0; i < 3; i++) r += box(x + i * 30, y, 30, 12, { fill: '#fff', c: o.c || C.ink, w: 1, r: 0 }) + box(x + i * 30, y + 12, 30, 20, { fill: '#fff', c: o.c || C.ink, w: 1, r: 0 });
        return r;
      }
      [['①', '떨어진 셀에', '결재란을 만든다'], ['②', '복사 →', '그림으로 복사'], ['③', '붙인 뒤', '원본 삭제']].forEach(function (v, i) {
        var x = 14 + i * 156;
        s += box(x, 16, 142, 134, { fill: C.grayL, c: C.line, w: 1.2 });
        s += F.num(x + 18, 36, v[0].replace(/[①②③]/, String(i + 1)));
        s += t(x + 36, 36, v[1], { size: 14 });
        s += t(x + 71, 132, v[2], { a: 'm', size: 15, b: 1, c: i === 0 ? C.ink : C.blue, ans: i > 0 });
        if (i < 2) s += arrow(x + 144, 83, x + 154, 83, { c: C.sub, w: 2, head: 8 });
      });
      /* ① 원본 */
      s += mini(38, 66);
      /* ② 원본 + 그림 */
      s += mini(176, 92, { c: C.sub }) + box(214, 54, 94, 36, { fill: 'none', c: C.blue, w: 1.6, r: 0, dash: '4 3' }) + mini(216, 56);
      /* ③ 그림만 표 위 · 원본 X */
      s += box(338, 60, 116, 18, { fill: C.grayL, c: C.line, w: 1, r: 0 }) + mini(362, 60);
      s += line(344, 98, 432, 112, { c: C.red, w: 2 }) + line(344, 112, 432, 98, { c: C.red, w: 2 });
      s += t(240, 180, '표 옆에 직접 그리면 그 열 너비가 함께 틀어진다 ✗', { a: 'm', size: 14, c: C.red, b: 1 });
      s += t(240, 202, '그림은 열 너비와 상관없이 자리를 잡는다', { a: 'm', size: 14, c: C.sub });
      return F.svg(480, 222, s);
    } },

  /* ─────────── 유형 03 · 셀 서식 ─────────── */
  custom: { cards: ['셀 서식 — 자주 나오는 다섯 가지'],
    cap: '사용자 지정 표시 형식 — 값은 숫자 그대로, 보이는 모습만 바뀐다 (형식 코드는 예)',
    draw: function () {
      var s = '';
      s += t(120, 26, '서식으로 붙임 ✓', { a: 'm', b: 1, size: 16, c: C.green });
      s += t(360, 26, '직접 입력 ✗', { a: 'm', b: 1, size: 16, c: C.red });
      s += line(240, 14, 240, 216, { c: C.grayM, w: 1.4, dash: '6 5' });
      /* 왼쪽 */
      ['500W/h', '450W/h', '550W/h'].forEach(function (v, i) { s += cellT(60, 44 + i * 28, 120, 28, v, { a: 'e', lc: C.ink }); });
      s += cellT(60, 128, 120, 28, '1,500W/h', { a: 'e', lc: C.ink, b: 1, fill: C.greenL });
      s += t(26, 58, '보임', { size: 13, c: C.sub }) + t(26, 142, '합계', { size: 13, c: C.sub });
      s += t(120, 176, '실제 값 = 500 (숫자)', { a: 'm', size: 14 });
      s += t(120, 200, '형식 코드 예 : 0"W/h"', { a: 'm', size: 14, c: C.blue, b: 1, ans: true });
      /* 오른쪽 */
      ['500W/h', '450W/h', '550W/h'].forEach(function (v, i) { s += cellT(300, 44 + i * 28, 120, 28, v, { a: 's', lc: C.ink }); });
      s += cellT(300, 128, 120, 28, '0', { a: 'e', lc: C.ink, b: 1, fill: C.redL, c: C.red });
      s += t(360, 176, '값이', { a: 'e', size: 14 }) + t(366, 176, '문자', { a: 's', size: 14, b: 1, c: C.red, ans: true }) +
        t(404, 176, '가 된다', { a: 's', size: 14 });
      s += t(360, 200, '→ 합계 · 평균이 깨진다', { a: 'm', size: 14, c: C.red });
      return F.svg(480, 222, s);
    } },

  cond: { cards: ['셀 서식 — 자주 나오는 다섯 가지'],
    cap: '조건부 서식 — 수식으로 「조건을 만족하는 행 전체」에 글꼴 서식 (내용은 예시)',
    draw: function () {
      var s = t(18, 24, '가동시간 1,000 이상인 행 전체를 굵게 · 파랑', { size: 15, b: 1 });
      var ws = [96, 120, 110], x0 = 18, y0 = 40, h = 26;
      s += row(x0, y0, ws, h, ['코드', '설비명', '가동시간'], { fill: C.grayL, b: 1, lc: C.ink });
      var D = [['A-101', '프레스', '1,250', 1], ['B-202', '용접기', '980', 0], ['C-303', '사출기', '1,040', 1], ['D-404', '연삭기', '760', 0]];
      D.forEach(function (d, i) {
        var o = d[3] ? { c: C.blue, b: 1 } : {};
        s += row(x0, y0 + h * (i + 1), ws, h, [[d[0], o], [d[1], o], [d[2], { a: 'e', c: o.c, b: o.b }]], { lc: C.ink });
      });
      s += box(x0 - 3, y0 + h - 3, 332, h * 4 + 6, { fill: 'none', c: C.orange, w: 1.8, r: 2, dash: '5 3' });
      s += t(356, 62, '적용 범위', { size: 14, b: 1, c: C.orange }) + t(356, 82, '= 표 전체', { size: 14, c: C.orange });
      /* 규칙 */
      s += box(18, 180, 444, 64, { fill: C.blueL, c: C.blue, w: 1.2 });
      s += t(30, 198, '[새 규칙]', { size: 13, c: C.sub }) + t(100, 198, '수식을 사용하여 서식을 지정할 셀 결정', { size: 14, b: 1, ans: true });
      s += t(30, 226, '=', { size: 18, b: 1 }) + t(46, 226, '$D4', { size: 18, b: 1, c: C.red }) + t(92, 226, '>=1000', { size: 18, b: 1 });
      s += t(186, 226, '← 열만 고정($) · 행은 풀어 둔다', { size: 14, c: C.red });
      return F.svg(480, 256, s);
    } },

  /* ─────────── 유형 04 · 값 계산 ─────────── */
  vlookup: { cards: ['셀 서식 — 자주 나오는 다섯 가지', '값 계산 — 함수는 반드시 지시된 것으로'],
    cap: '유효성 검사 목록에서 코드를 고르면 VLOOKUP 이 그 코드의 값을 찾아온다 (내용은 예시)',
    draw: function () {
      var s = '';
      /* 찾을 범위 */
      var ws = [80, 96, 92], x0 = 18, y0 = 40, h = 26;
      s += row(x0, y0, ws, h, ['코드', '설비명', '가동시간'], { fill: C.grayL, b: 1, lc: C.ink });
      [['A-101', '프레스', '1,250'], ['B-202', '용접기', '980'], ['C-303', '사출기', '1,040']].forEach(function (d, i) {
        s += row(x0, y0 + h * (i + 1), ws, h, [d[0], d[1], [d[2], { a: 'e', fill: i === 1 ? C.orangeL : '#fff', b: i === 1 }]], { lc: C.ink });
      });
      s += box(x0, y0 + h, 80, h * 3, { fill: 'none', c: C.green, w: 2.4, r: 0 });
      s += t(x0, 26, '② 찾을 범위', { size: 14, b: 1, c: C.blue });
      s += t(x0 + 40, 174, '찾을 값이 든 열이', { a: 'm', size: 13, c: C.green, ans: true }) +
        t(x0 + 40, 192, '맨 왼쪽', { a: 'm', size: 15, b: 1, c: C.green, ans: true });
      ['1', '2', '3'].forEach(function (n, i) { s += t(x0 + [40, 128, 222][i], 156, n + '열', { a: 'm', size: 13, c: C.sub }); });
      /* 고르는 칸 */
      s += t(310, 26, '① 고르는 칸', { size: 14, b: 1, c: C.blue });
      s += cellT(310, 38, 100, 26, 'B-202', { lc: C.ink, b: 1 });
      s += box(410, 38, 22, 26, { fill: C.grayL, c: C.ink, w: 1, r: 0 }) + F.poly([[415, 48], [427, 48], [421, 56]], { close: 1, fill: C.ink, c: C.ink, w: 1 });
      s += box(310, 64, 122, 66, { fill: '#fff', c: C.line, w: 1, r: 0 });
      ['A-101', 'B-202', 'C-303'].forEach(function (v, i) {
        s += box(311, 65 + i * 21, 120, 21, { fill: i === 1 ? C.blueL : '#fff', c: 'none', r: 0 }) + t(318, 76 + i * 21, v, { size: 13, halo: false });
      });
      s += t(310, 146, '유효성 검사 (목록)', { size: 13, c: C.sub, ans: true });
      s += arrow(308, 51, 102, 51 + h * 2 - 2, { c: C.blue, w: 1.4, head: 8, dash: '5 3' });
      /* 식 */
      s += box(18, 204, 444, 44, { fill: C.blueL, c: C.blue, w: 1.2 });
      s += t(30, 226, '=VLOOKUP( ① 고른 칸 , ② 범위 , ③ 3 , ④ 0 )', { size: 16, b: 1 });
      s += t(240, 266, '③ 몇 번째 열에서 가져올지 · ④ 0 = 정확히 일치', { a: 'm', size: 13, c: C.sub });
      return F.svg(480, 282, s);
    } },

  mid: { cards: ['값 계산 — 함수는 반드시 지시된 것으로'],
    cap: '문제 문장이 함수를 알려 준다 — 「몇 번째 값이 1이면…」은 MID + CHOOSE, 「(예 : 1개)」는 & (예시)',
    draw: function () {
      var s = t(16, 24, '「코드의 세 번째 값이 1이면 1공장, 2이면 2공장, 3이면 3공장」', { size: 14, b: 1 });
      var ch = ['K', 'P', '3', '0', '7'];
      ch.forEach(function (c, i) {
        var x = 40 + i * 40;
        s += box(x, 44, 36, 36, { fill: i === 2 ? C.orangeL : '#fff', c: i === 2 ? C.orange : C.ink, w: i === 2 ? 2 : 1.2, r: 3, label: c, size: 18 });
        s += t(x + 18, 94, String(i + 1), { a: 'm', size: 13, c: C.sub });
      });
      s += t(248, 62, 'MID(코드, 3, 1)', { size: 15, b: 1, c: C.orange }) + t(248, 84, '→ 3 번째에서 1 글자 = "3"', { size: 14 });
      s += arrow(240, 112, 240, 128, { c: C.sub, w: 1.6, head: 8 });
      s += box(28, 132, 424, 40, { fill: C.blueL, c: C.blue, w: 1.2 });
      s += t(40, 152, '=CHOOSE( MID(코드,3,1) , "1공장" , "2공장" , "3공장" )', { size: 14, b: 1 });
      s += t(240, 190, '→ 3 이면 세 번째 = 3공장', { a: 'm', size: 14 });
      /* & */
      s += line(16, 208, 464, 208, { c: C.grayM, w: 1.2, dash: '6 5' });
      s += t(16, 232, '「(예 : 1개)」', { size: 14, b: 1 });
      s += t(130, 232, '=COUNTIF(…) & "개"', { size: 15, b: 1, c: C.purple, ans: true });
      s += t(318, 232, '→  3개', { size: 15, b: 1 });
      s += t(16, 256, '글자를 이어 붙이는 연산자 : &', { size: 13, c: C.sub, ans: true });
      return F.svg(480, 272, s);
    } },

  /* ─────────── 유형 05 · 제2작업 ─────────── */
  goal: { cards: ['제2작업은 두 가지 중 하나가 나옵니다 (80점)'],
    cap: '목표값 찾기 — 「평균이 ○○이 되려면 이 값은 얼마?」를 거꾸로 푼다 (숫자는 예시)',
    draw: function () {
      var s = t(16, 24, '제1작업 영역 복사 → 제2작업 B2 셀부터 붙여넣기', { size: 14, c: C.sub });
      var ws = [150, 90], x0 = 16, y0 = 42, h = 28;
      s += row(x0, y0, ws, h, ['프레스 가동시간', ['1,250', { a: 'e', fill: C.orangeL, b: 1 }]], { lc: C.ink });
      s += row(x0, y0 + h, ws, h, ['용접기 가동시간', ['980', { a: 'e' }]], { lc: C.ink });
      s += row(x0, y0 + h * 2, ws, h, ['사출기 가동시간', ['1,040', { a: 'e' }]], { lc: C.ink });
      s += row(x0, y0 + h * 3 + 8, ws, h, ['가동시간 평균', ['1,090', { a: 'e', fill: C.blueL, b: 1 }]], { lc: C.ink, b: 1 });
      s += t(x0, y0 + h * 4 + 26, '(병합한 칸 + AVERAGE)', { size: 13, c: C.sub });
      /* 대화상자 */
      var dx = 276, dy = 44;
      s += box(dx, dy, 190, 150, { fill: '#fff', c: C.ink, w: 1.6, r: 4 });
      s += box(dx, dy, 190, 26, { fill: C.grayL, c: C.ink, w: 1.6, r: 4 });
      s += t(dx + 10, dy + 13, '목표값 찾기', { size: 14, b: 1, ans: true });
      [['수식 셀', '평균 칸', C.blue, C.blueL], ['찾는 값', '1100', C.ink, '#fff'], ['값을 바꿀 셀', '프레스 칸', C.orange, C.orangeL]].forEach(function (r, i) {
        var y = dy + 44 + i * 36;
        s += t(dx + 10, y + 10, r[0], { size: 13, b: 1 });
        s += box(dx + 92, y, 88, 22, { fill: r[3], c: r[2], w: 1.4, r: 2 });
        s += t(dx + 98, y + 11, r[1], { size: 13, c: r[2], b: 1, ans: i === 0, halo: false });
      });
      s += '<g class="fig-ans">' + F.route([[dx - 4, dy + 55], [262, dy + 55], [262, y0 + h * 3.5 + 8], [x0 + 244, y0 + h * 3.5 + 8]], { c: C.blue, w: 1.4, head: 8 }) + '</g>';
      s += F.route([[dx - 4, dy + 127], [250, dy + 127], [250, y0 + h / 2], [x0 + 244, y0 + h / 2]], { c: C.orange, w: 1.4, head: 8 });
      s += t(240, 226, '수식 셀에 수식(AVERAGE)이 없으면 실행되지 않는다', { a: 'm', size: 14, c: C.red, ans: true });
      s += t(240, 248, '[데이터] → 가상 분석 → 목표값 찾기', { a: 'm', size: 14, ans: true });
      return F.svg(480, 264, s);
    } },

  filter: { cards: ['고급 필터의 조건 쓰는 법'],
    cap: '고급 필터 조건 — 같은 줄이면 그리고(AND), 줄을 달리하면 또는(OR)',
    draw: function () {
      var s = '', ws = [92, 92];
      function panel(x, title, sub, and, c, cL) {
        var r = t(x + 104, 26, title, { a: 'm', b: 1, size: 16, c: c, ans: true });
        r += t(x + 104, 48, sub, { a: 'm', size: 13, c: C.sub });
        var x0 = x + 12, y0 = 66, h = 30;
        r += row(x0, y0, ws, h, ['코드', '수량'], { fill: C.grayL, b: 1, lc: C.ink });
        r += row(x0, y0 + h, ws, h, [['H*', { fill: cL, b: 1 }], and ? ['<=50', { fill: cL, b: 1 }] : ''], { lc: C.ink });
        r += row(x0, y0 + h * 2, ws, h, ['', and ? '' : ['<=50', { fill: cL, b: 1 }]], { lc: C.ink });
        return r;
      }
      s += panel(16, '같은 줄 = 그리고', '「H로 시작하면서 50 이하」', true, C.blue, C.blueL);
      s += panel(248, '다른 줄 = 또는', '「H로 시작하거나 50 이하」', false, C.orange, C.orangeL);
      s += line(240, 14, 240, 166, { c: C.grayM, w: 1.4, dash: '6 5' });
      s += t(240, 188, 'H* = H로 시작 · <=50 = 50 이하', { a: 'm', size: 14 });
      s += t(240, 212, '조건 칸 머리글은 원본 표 머리글과 글자까지 똑같이', { a: 'm', size: 14, b: 1, c: C.red });
      return F.svg(480, 228, s);
    } },

  /* ─────────── 유형 06 · 제3작업 ─────────── */
  subtotal: { cards: ['제3작업도 두 가지 중 하나 (80점)'],
    cap: '정렬 및 부분합 — 먼저 정렬, 부분합 두 번째에는 「새로운 값으로 대치」를 푼다 (내용은 예시)',
    draw: function () {
      var s = '';
      s += F.num(24, 24, '1') + t(42, 24, '구분으로 정렬', { size: 14, b: 1, ans: true });
      s += F.num(172, 24, '2') + t(190, 24, '부분합 (개수)', { size: 14, b: 1 });
      s += F.num(318, 24, '3') + t(336, 24, '부분합 (평균)', { size: 14, b: 1 });
      var ws = [70, 90, 96], x0 = 58, y0 = 44, h = 22;
      s += row(x0, y0, ws, h, ['구분', '설비명', '가동시간'], { fill: C.grayL, b: 1, lc: C.ink, size: 13 });
      var R = [['사출', '사출기', '1,040'], ['사출', '사출기2', '900'], ['사출 평균', '', '970', 'a'], ['사출 개수', '2', '', 'c'],
               ['프레스', '프레스', '1,250'], ['프레스', '프레스2', '1,110'], ['프레스 평균', '', '1,180', 'a'], ['프레스 개수', '2', '', 'c']];
      R.forEach(function (r, i) {
        var y = y0 + h * (i + 1), f = r[3] === 'a' ? C.blueL : (r[3] === 'c' ? C.greenL : '#fff');
        s += row(x0, y, ws, h, [r[0], r[1], [r[2], { a: 'e' }]], { fill: f, lc: C.ink, size: 13, b: !!r[3] });
      });
      /* 윤곽 */
      s += t(20, y0 + 11, '1 2 3', { size: 13, c: C.sub, b: 1 });
      s += line(30, y0 + h + 2, 30, y0 + h * 4 - 2, { c: C.sub, w: 1.6 }) + line(30, y0 + h * 5 + 2, 30, y0 + h * 8 - 2, { c: C.sub, w: 1.6 });
      s += line(44, y0 + h + 2, 44, y0 + h * 3 - 2, { c: C.sub, w: 1.6 }) + line(44, y0 + h * 5 + 2, 44, y0 + h * 7 - 2, { c: C.sub, w: 1.6 });
      /* 대화상자 조각 */
      var dx = 332, dy = 70;
      s += box(dx, dy, 136, 108, { fill: '#fff', c: C.ink, w: 1.4, r: 4 });
      s += t(dx + 8, dy + 16, '부분합 (두 번째)', { size: 13, b: 1 });
      s += chk(dx + 8, dy + 46, false, '새로운 값으로', { size: 13, c: C.red, b: 1, ans: true }) + t(dx + 30, dy + 64, '대치', { size: 13, c: C.red, b: 1, ans: true });
      s += t(dx + 8, dy + 92, '→ 체크를 푼다', { size: 13, c: C.red, ans: true });
      s += t(dx, dy + 128, '풀지 않으면', { size: 13, c: C.sub }) + t(dx, dy + 146, '개수 줄이 사라진다', { size: 13, c: C.sub });
      s += t(24, 266, '「개요[윤곽] 지우기」 → [데이터] → 그룹 해제 → 윤곽 지우기', { size: 13, c: C.sub });
      return F.svg(480, 282, s);
    } },

  pivot: { cards: ['제3작업도 두 가지 중 하나 (80점)'],
    cap: '피벗 테이블 — 숫자를 구간으로 묶고, 빈 셀 표시 · 병합은 옵션에서 (내용은 예시)',
    draw: function () {
      var s = '', ws = [110, 90, 90], x0 = 20, y0 = 30, h = 28;
      s += row(x0, y0, ws, h, ['가동시간', '사출', '프레스'], { fill: C.blueL, b: 1, lc: C.ink });
      s += row(x0, y0 + h, ws, h, ['1-300', ['2', { a: 'e' }], ['**', { a: 'e', c: C.orange, b: 1 }]], { lc: C.ink });
      s += row(x0, y0 + h * 2, ws, h, ['301-600', ['1', { a: 'e' }], ['3', { a: 'e' }]], { lc: C.ink });
      s += row(x0, y0 + h * 3, ws, h, ['601-900', ['**', { a: 'e', c: C.orange, b: 1 }], ['2', { a: 'e' }]], { lc: C.ink });
      s += row(x0, y0 + h * 4, ws, h, ['총합계', ['3', { a: 'e' }], ['5', { a: 'e' }]], { lc: C.ink, b: 1, fill: C.grayL });
      /* 지운 행 총합계 열 */
      s += row(x0 + 290, y0, [80], h, [['총합계', { c: C.sub }]], { lc: C.line, fill: C.grayL });
      for (var i = 1; i <= 4; i++) s += cellT(x0 + 290, y0 + h * i, 80, h, '', { lc: C.line, fill: C.grayL });
      s += line(x0 + 294, y0 + 4, x0 + 366, y0 + h * 5 - 4, { c: C.red, w: 2 }) + line(x0 + 366, y0 + 4, x0 + 294, y0 + h * 5 - 4, { c: C.red, w: 2 });
      s += t(x0 + 330, y0 + h * 5 + 18, '행 총합계 지움', { a: 'm', size: 14, b: 1, c: C.red });
      s += callout(x0 + 16, y0 + h * 3.5, x0 + 16, 214, '숫자 필드를 구간으로 그룹화', { a: 's', size: 14, b: 1 });
      s += callout(x0 + 196, y0 + h * 3.5, x0 + 196, 246, '빈 셀은 ** 로 표시', { a: 's', size: 14, b: 1, c: C.orange, tc: C.orange });
      s += t(x0 + 202, 266, '(피벗 테이블 옵션)', { size: 13, c: C.sub, ans: true });
      return F.svg(480, 284, s);
    } },

  /* ─────────── 유형 07 · 제4작업 ─────────── */
  chartArea: { cards: ['그래프 (100점) — 순서가 곧 점수'],
    cap: '제4작업 그래프 — 새 시트로 옮기고, 영역 · 제목 · 계열을 조건 순서대로 (모양은 예시)',
    draw: function () {
      var s = '';
      /* 차트 영역 (질감) */
      var pat = '';
      for (var yy = 18; yy < 232; yy += 12) for (var xx = 18 + (yy % 24 ? 6 : 0); xx < 330; xx += 12) pat += '<circle cx="' + xx + '" cy="' + yy + '" r="1.3" fill="#c7cdd6"/>';
      s += box(12, 12, 322, 224, { fill: '#f6f7f9', c: C.ink, w: 1.4, r: 3 }) + pat;
      /* 그림 영역 */
      s += box(48, 70, 230, 128, { fill: C.greenL, c: C.line, w: 1, r: 0 });
      [100, 134, 166].forEach(function (y) { s += line(48, y, 278, y, { c: C.sub, w: 1, dash: '5 4' }); });
      /* 제목 */
      s += box(80, 24, 180, 32, { fill: '#fff', c: C.ink, w: 1.6, r: 2, label: '설비 가동 현황', size: 15 });
      /* 막대 + 꺾은선(보조 축) */
      var bars = [96, 70, 84, 56], pts = [];
      bars.forEach(function (v, i) {
        var cx = 76 + i * 56;
        s += box(cx - 14, 198 - v, 28, v, { fill: C.blue, c: C.blue, w: 1, r: 0 });
        pts.push([cx, [150, 110, 126, 90][i]]);
      });
      s += F.poly(pts, { c: C.orange, w: 2.4 });
      pts.forEach(function (p) { s += F.poly([[p[0], p[1] - 6], [p[0] + 6, p[1]], [p[0], p[1] + 6], [p[0] - 6, p[1]]], { close: 1, fill: C.orange, c: C.orange, w: 1 }); });
      s += line(278, 70, 278, 198, { c: C.orange, w: 2.4 });
      s += t(pts[3][0], pts[3][1] - 14, '1,040', { a: 'm', size: 13, b: 1, c: C.orange });
      /* 설명선 */
      s += F.path('M150,76 h56 v8 l26,6 l-26,2 v6 h-56 z', { fill: '#fff', c: C.ink, w: 1.2 });
      s += t(178, 87, '최대', { a: 'm', size: 13, halo: false });
      /* 범례 */
      s += box(78, 208, 12, 12, { fill: C.blue, c: C.blue, r: 0, w: 1 }) + t(94, 214, '가동시간', { size: 13, halo: false });
      s += line(176, 214, 196, 214, { c: C.orange, w: 2.4 }) + t(202, 214, '점검 비용', { size: 13, halo: false });
      /* 이름표 */
      s += callout(30, 30, 346, 28, '차트 영역 — 질감', { a: 's', b: 1, size: 14, ans: true });
      s += callout(260, 40, 346, 52, '제목 서식', { a: 's', size: 13 });
      s += callout(270, 80, 346, 86, '그림 영역', { a: 's', b: 1, size: 14, c: C.green, tc: C.green, ans: true });
      s += callout(278, 130, 346, 122, '보조 축', { a: 's', b: 1, size: 14, c: C.orange, tc: C.orange });
      s += t(346, 140, '꺾은선 · 표식', { size: 13, c: C.sub });
      s += callout(248, 214, 346, 186, '범례명 변경', { a: 's', size: 13 });
      /* 시트 탭 */
      var ty = 250;
      s += line(12, ty, 468, ty, { c: C.line, w: 1.4 });
      ['제1작업', '제2작업', '제3작업', '제4작업'].forEach(function (v, i) {
        s += tab(16 + i * 84, ty, 84, v, i === 3 ? { fill: '#fff', c: C.blue, b: 1, tc: C.blue } : {});
      });
      s += t(356, ty + 12, '← 새 시트로 이동', { size: 13, c: C.blue, b: 1 });
      return F.svg(480, 286, s);
    } },

  axis2: { cards: ['보조 축이 무엇인지'],
    cap: '보조 축 — 단위가 아주 다른 두 자료를 한 차트에 담을 때 오른쪽에 눈금을 하나 더 세운다',
    draw: function () {
      var s = '';
      function chart(x, withAxis) {
        var r = '', ox = x + 30, oy = 186, w = 170;
        r += line(ox, oy, ox + w, oy, { c: C.ink, w: 1.6 }) + line(ox, oy, ox, 56, { c: C.ink, w: 1.6 });
        var bars = [110, 96, 120, 104], pts = [];
        bars.forEach(function (v, i) {
          var cx = ox + 24 + i * 40;
          r += box(cx - 12, oy - v, 24, v, { fill: C.blueL, c: C.blue, w: 1.2, r: 0 });
          pts.push([cx, withAxis ? [110, 76, 96, 64][i] : oy - [3, 2, 4, 3][i]]);
        });
        r += F.poly(pts, { c: C.orange, w: 2.4 });
        pts.forEach(function (p) { r += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="' + C.orange + '"/>'; });
        if (withAxis) {
          r += line(ox + w, oy, ox + w, 56, { c: C.orange, w: 2.4 });
          ['', '', ''].forEach(function (_, i) { r += line(ox + w, 80 + i * 36, ox + w + 6, 80 + i * 36, { c: C.orange, w: 1.6 }); });
        }
        return r;
      }
      s += t(120, 28, '보조 축이 없으면', { a: 'm', b: 1, size: 16, c: C.red });
      s += chart(10, false);
      s += t(120, 212, '작은 값(꺾은선)이', { a: 'm', size: 14, c: C.red }) + t(120, 232, '바닥에 붙어 안 보인다', { a: 'm', size: 14, c: C.red });
      s += line(240, 14, 240, 240, { c: C.grayM, w: 1.4, dash: '6 5' });
      s += t(356, 28, '보조 축을 세우면', { a: 'm', b: 1, size: 16, c: C.green });
      s += chart(246, true);
      s += t(438, 50, '보조 축', { a: 'm', size: 14, b: 1, c: C.orange, ans: true });
      s += t(356, 212, '한 계열만 꺾은선형으로 바꾸고', { a: 'm', size: 14 }) + t(356, 232, '오른쪽 눈금에 맞춘다', { a: 'm', size: 14 });
      return F.svg(480, 250, s);
    } }

  };
})();
