/* 교사 화면과 유인물의 서로 다른 생산 사례는 응용으로 명시한다. */
(function(){
 const labels = ["생산일보 입력 파일", "표시 형식 예시 파일", "실적 차이 수식 파일", "행별 생산금액 표", "기준 참조와 판정 열", "수량 검산 셀", "극값과 근거 전표", "두 교대 생산일보 통합문서", "두 기준 정렬표", "조건 필터와 근거 행", "공정별 집계·검산표", "주간 비교용 원본 표", "두 계열 비교 차트", "수치 근거가 붙은 차트", "추가 입력 전후 비교 파일", "차트·검산 셀이 있는 최종 엑셀", "새 라인 분석 엑셀과 검산 셀"];
 const deck=window.LESSON;
 const links=[[1,8,9,17],[1,2],[1,8],[8,16],[1,2],[1],[2,8],[2,5],[2,3],[3,4,5,6,7],[4,5,6,7],[7,11],[5,10],[9,10],[7,10],[10,11],[9,10],[9,11],[9],[11,15],[12,13],[12,14],[13],[13,14,15,17],[8,16],[8,16,17]];
 function table(title,rows) {
  return '<svg role="img" aria-label="'+title+'" viewBox="0 0 552 160" style="max-width:635px;background:#fff;border-radius:9px"><text x="276" y="25" text-anchor="middle" fill="#15426b" font-size="17" font-weight="bold">'+title+'</text>'+rows.map((row,i)=>row.map((v,j)=>'<rect x="'+(8+j*178)+'" y="'+(36+i*38)+'" width="178" height="38" stroke="#839daf" fill="'+(!i?'#145950':j===2?'#fef3cb':'#f2f8fb')+'"/><text x="'+(97+j*178)+'" y="'+(61+i*38)+'" font-size="17" text-anchor="middle" fill="'+(i?'#123846':'white')+'">'+v+'</text>').join('')).join('')+'</svg>';
 }
 const examples={
  5:'<svg viewBox="0 0 552 160" role="img" aria-label="병합한 셀의 제목과 그림자 있는 도형 제목 비교" style="max-width:635px;background:#fff"><g text-anchor="middle" fill="#1d3a52" font-size="17"><text x="136" y="24">가 · 셀 병합</text><text x="405" y="24">나 · 제목 도형</text><rect x="14" y="39" width="245" height="52" fill="#fff" stroke="#47606b"/><rect x="290" y="48" width="242" height="52" rx="14" fill="#8c9da5"/><rect x="284" y="39" width="242" height="52" rx="14" fill="#ffdf54" stroke="#47606b"/><g font-weight="bold" font-size="24"><text x="136" y="73">생산일보</text><text x="405" y="73">생산일보</text></g><rect x="14" y="110" width="518" height="40" fill="#d8effa"/><text x="87" y="136">주축</text><text x="268" y="136">수량 (개)</text><text x="514" y="136" text-anchor="end">48</text></g></svg>',
  7:table('셀의 표시와 입력줄을 대조하세요',[['구분','셀 표시','입력줄'],['C4','#####','2026-03-04'],['D4','320','320']]),
  8:table('두 줄의 불량 수와 행 색을 대조하세요',[['공정','실적','불량'],['선반','70','3'],['조립','65','0']]).replace(/y="74" width="178" height="38" stroke="#839daf" fill="[^"]+"/g,'y="74" width="178" height="38" stroke="#839daf" fill="#ffdfcc"'),
 14:table('제2작업 · 공통 단계가 있는 두 유형',[['유형','작업 하나','작업 둘'],['가','목표값 찾기','고급 필터'],['나','고급 필터','표 서식']]),
 17:table('필터 결과와 표 스타일을 구분하세요',[['항목','필터 결과','표 스타일'],['수량','83','83'],['상태','원본 색 유지','줄무늬 표시']]),
 19:table('출력형태의 첫째 열과 둘째 열을 보세요',[['공정','날짜','수량'],['검사','3월 4일','45'],['검사','3월 5일','38']]),
 24:'<svg viewBox="0 0 552 160" role="img" aria-label="두 계열 중 한 계열만 수량 표시" style="max-width:635px;background:#fff"><path d="M32 130H511" stroke="#354756" stroke-width="2"/><path d="M111 130V54M306 130V68" stroke="#28716e" stroke-width="47"/><path d="M167 130V34M362 130V57" stroke="#e19c31" stroke-width="47"/><g font-size="17" text-anchor="middle" fill="#133355"><text x="167" y="27">48</text><text x="362" y="49">37</text><text x="139" y="151">절삭</text><text x="334" y="151">조립</text><text x="453" y="30">수량 (개)</text></g></svg>',
 25:table('60분 안에 할 일을 표시해 봅시다',[['시작','진행','끝'],['기본 틀','함수와 서식','점검'],['시트 확인','미완성 표시','전송 확인']]),
 26:table('제출 전 다섯 항목을 짚어 보세요',[['시트 이름 4개','시트 순서','A열 너비'],['□ 제1~제4작업','□ 번호순','□ 모두 1'],['□ 함수식','□ 파일명 확인','저장 → 전송']])
 };
 deck.forEach((s,i)=>{
  const n=i+1;
  s.materialId='itqx-'+n;
  if(examples[n])s.svg=examples[n];
  s.materials=[];
  const added=new Set();
  for(const w of links[i]){
    const g=w<=8?1:2, stem=g===1?'daily-report':'prod-chart',num=String(w).padStart(2,'0');
    s.materials.push({label:'응용 · '+w+'주 '+labels[w-1],url:'handout/w'+num+'.html'},
    {label:'응용 · '+w+'주 PC 짝 실습',url:'handout/class-w'+num+'.html#practice'},
    {label:'응용 · '+w+'주 설명과 그림',url:stem+'.html?w='+w+'#slides'});
    if(!added.has(g)){
     added.add(g);
     const group=g===1?'생산일보':'생산 차트';
     s.materials.push({label:'응용 · '+group+' 보충지',url:'handout/m'+g+'-plus.html'},
      {label:'응용 · '+group+' 시작 파일 (.xlsx)',url:'files/'+stem+'.xlsx'},
      {label:'응용 · '+group+' 파일 과제',url:stem+'.html?w='+w+'#assignment'});
    }
  }
  if([5,7,8,9,10,11,13,26].includes(n))s.materials.push({label:'응용 · 포장일보 시작 파일 (.xlsx)',url:'files/P2-start_v2.xlsx'},{label:'응용 · 포장일보 실습 뒤 대조용 (.xlsx)',url:'files/P2-finish_v2.xlsx'});
 });
})();