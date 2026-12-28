(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var o=(e,t)=>`<svg viewBox="${e}" aria-hidden="true" focusable="false">${t}</svg>`,e=e=>e.map(([e,t])=>`<path d="M${e-5} ${t-5}l10 10m0-10l-10 10" stroke="#5fbf86" stroke-width="3" stroke-linecap="round"/>`).join(``),f={bag:o(`0 0 480 320`,`
    <path d="M120 130C130 10 350 10 360 130" fill="none" stroke="#6b4527" stroke-width="16"/>
    ${e([[214,45],[230,42],[246,42],[262,44]])}
    <rect x="95" y="120" width="290" height="180" rx="18" fill="#8a5a34"/>
    <path d="M95 138a18 18 0 0 1 18-18h254a18 18 0 0 1 18 18v66q-145 44-290 0z" fill="#a06b3f"/>
    <path d="M95 204q145 44 290 0" fill="none" stroke="#5d3b20" stroke-width="3" stroke-dasharray="7 5"/>
    <rect x="222" y="206" width="36" height="28" rx="5" fill="#d9a94e"/><rect x="231" y="213" width="18" height="14" rx="3" fill="#8a5a34"/>`),umbrella:o(`0 0 480 320`,`
    <g transform="rotate(-38 240 160)">
      <path d="M60 160L300 138q14 22 0 44z" fill="#39415c"/>
      <path d="M60 160L300 146M60 160L300 172" stroke="#1e2438" stroke-width="3"/>
      <rect x="196" y="143" width="16" height="35" rx="4" fill="#586284"/>
      <path d="M36 160h24M300 160h96" stroke="#aeb6cc" stroke-width="7" stroke-linecap="round"/>
      <path d="M390 160h22q26 0 26 -24t-24 -20" fill="none" stroke="#7a5232" stroke-width="14" stroke-linecap="round"/>
      <rect x="340" y="149" width="42" height="22" rx="3" fill="#efe4c8"/>
    </g>
    <g fill="#7fa6d8" opacity=".8"><circle cx="110" cy="190" r="4"/><circle cx="150" cy="248" r="5"/><circle cx="205" cy="222" r="3"/></g>`),camera:o(`0 0 480 320`,`
    <path d="M100 150C110 15 370 15 380 150" fill="none" stroke="#3c3230" stroke-width="13"/>
    ${e([[216,50],[232,48],[248,48],[264,50]])}
    <path d="M190 118l14-26h72l14 26z" fill="#8d93a3"/>
    <rect x="85" y="115" width="310" height="175" rx="16" fill="#9aa0b0"/>
    <rect x="85" y="152" width="310" height="102" fill="#2a2d3a"/>
    <circle cx="225" cy="203" r="62" fill="#6f7587"/><circle cx="225" cy="203" r="48" fill="#171a26"/><circle cx="225" cy="203" r="27" fill="#31477a"/><circle cx="214" cy="192" r="8" fill="#b9cdf5"/>
    <rect x="110" y="104" width="38" height="13" rx="4" fill="#c5cad6"/>
    <rect x="322" y="208" width="58" height="34" rx="2" fill="#dcc894"/><path d="M330 219h42M330 230h28" stroke="#7b6a43" stroke-width="3"/>`)},p={jian:o(`0 0 80 80`,`
    <rect width="80" height="80" fill="#24345f"/>
    <path d="M12 80q2-26 28-26t28 26z" fill="#c8794f"/><rect x="33" y="44" width="14" height="16" fill="#e2b08c"/>
    <path d="M20 40q-2-28 20-28t20 28v14H20z" fill="#2c2028"/><ellipse cx="40" cy="36" rx="14" ry="17" fill="#f0c4a0"/>
    <path d="M25 32q4-14 16-12 12 0 14 12-8-7-14-7-10 0-16 7z" fill="#2c2028"/>
    <circle cx="34" cy="37" r="1.8"/><circle cx="46" cy="37" r="1.8"/><path d="M36 46q4-2 8 0" fill="none" stroke="#8d4a3b" stroke-width="1.8"/>`),dohyun:o(`0 0 80 80`,`
    <rect width="80" height="80" fill="#3a3350"/>
    <path d="M8 80q2-26 32-26t32 26z" fill="#4b566f"/><path d="M31 55l9 14 9-14z" fill="#e9e6dd"/><path d="M38 60h4l2 14-4 5-4-5z" fill="#a2453f"/>
    <rect x="33" y="44" width="14" height="13" fill="#d3a07c"/><ellipse cx="40" cy="35" rx="15" ry="17" fill="#e6b893"/>
    <path d="M24 33q-1-20 16-20t16 20q-3-9-8-10H32q-5 1-8 10z" fill="#1d1b22"/>
    <g fill="none" stroke="#2c2a33" stroke-width="1.8"><rect x="28" y="32" width="10" height="8" rx="2"/><rect x="42" y="32" width="10" height="8" rx="2"/><path d="M38 35h4"/></g>
    <circle cx="33" cy="36" r="1.5"/><circle cx="47" cy="36" r="1.5"/><path d="M35 46h10" stroke="#8d4a3b" stroke-width="1.8"/>`)},i=o(`0 0 260 170`,`
  <rect width="260" height="170" fill="#f3ead6"/><rect x="12" y="12" width="236" height="132" fill="#b9a582"/>
  <rect x="40" y="26" width="180" height="118" fill="#7d6748"/><rect x="50" y="32" width="160" height="26" fill="#efe1bd"/>
  <text x="130" y="51" text-anchor="middle" font-size="17" font-weight="700" fill="#4a3920">영감 수리실</text>
  <rect x="56" y="66" width="60" height="48" fill="#d9c596"/><rect x="160" y="66" width="44" height="78" fill="#574630"/>
  <path d="M84 144q0-36 20-36t20 36z" fill="#51606b"/><circle cx="104" cy="94" r="13" fill="#e4bd98"/><path d="M91 92q0-15 13-15t13 15q-13-9-26 0z" fill="#f6f4ee"/>
  <path d="M128 144q0-36 20-36t20 36z" fill="#a5603f"/><circle cx="148" cy="93" r="13" fill="#e4bd98"/><path d="M134 94q-2-19 14-19t14 19q-14-8-28 0z" fill="#33262a"/>
  <rect x="135" y="87" width="26" height="16" rx="3" fill="#22242c"/><circle cx="148" cy="95" r="6" fill="#8093b8"/>`),a=o(`0 0 640 260`,`
  <defs><radialGradient id="glow" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffd48a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd48a" stop-opacity="0"/></radialGradient></defs>
  <rect width="640" height="260" fill="#0e1630"/>
  <rect x="40" y="30" width="150" height="120" fill="#1b2a55"/><path d="M115 30v120M40 90h150" stroke="#0e1630" stroke-width="6"/>
  <path d="M60 40l-8 24M100 60l-8 24M150 42l-8 24M170 95l-8 24M75 105l-8 24M135 110l-8 24" stroke="#6d8ac4" stroke-width="2"/>
  <path d="M440 78h170M440 146h170" stroke="#3a2c26" stroke-width="8"/>
  <rect x="455" y="48" width="42" height="26" fill="#33406b"/><rect x="510" y="34" width="26" height="40" fill="#4a3a52"/><rect x="552" y="52" width="46" height="22" fill="#2c4a57"/><rect x="462" y="110" width="58" height="32" fill="#4d3c33"/><rect x="545" y="104" width="34" height="38" fill="#33406b"/>
  <path d="M330 92L170 214h330z" fill="url(#glow)"/>
  <path d="M400 214v-96q0-34-36-34" fill="none" stroke="#5a6078" stroke-width="7"/><path d="M296 100q6-34 38-34t38 34z" fill="#d98f3d"/><ellipse cx="334" cy="101" rx="20" ry="6" fill="#ffe9bd"/>
  <rect y="212" width="640" height="48" fill="#5b3b27"/><rect y="212" width="640" height="6" fill="#9b6a40"/>
  <path d="M272 178q4-38 40-38t40 38" fill="none" stroke="#6b4527" stroke-width="6"/><rect x="262" y="170" width="100" height="44" rx="6" fill="#a06b3f"/><rect x="305" y="188" width="14" height="11" rx="2" fill="#e0b35c"/>
  <rect x="176" y="202" width="66" height="11" fill="#e9dcc0"/><rect x="182" y="194" width="58" height="8" fill="#6d3b3b"/>`),t=e=>o(`0 0 24 24`,`<g fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${e}</g>`),s={items:t(`<path d="M8 8V6.5a4 4 0 0 1 8 0V8"/><rect x="4" y="8" width="16" height="12" rx="2"/>`),talk:t(`<path d="M4 5h16v11H11l-4 4v-4H4z"/>`),records:t(`<path d="M6 3h12v18H6zM9 8h6M9 12h6M9 16h4"/>`),compare:t(`<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5.5 5.5"/>`)},c={title:`심야 분실물 보관소`,place:`달무리역 · 11월 14일 밤 11시 50분`,story:[`비 오는 밤, 종착역 달무리역. 오늘 야간 근무는 당신 혼자다.`,`문 닫기 10분 전, 두 사람이 나란히 창구 앞에 섰다. 그리고 선반 위의 같은 갈색 가방을 가리켰다.`,`“저거, 제 가방이에요.”`],guide:[`‘물건’에서 분실물을 고르고, 그림 위의 번호나 아래 버튼을 눌러 조사한다.`,`‘대화’에서 손님에게 질문하고, ‘기록’에서 접수 기록을 펼쳐 본다.`,`‘추리’에서 진술과 증거를 하나씩 고르고, 둘의 관계를 직접 판단한다. 틀려도 다시 생각하면 된다.`,`알아낸 것은 ‘메모’에 남는다. 모두 조사하지 않아도 언제든 ‘반환 결정’을 누를 수 있다.`],rule:`근무 수칙: 목소리가 큰 쪽이 아니라 기록과 맞는 쪽에 돌려줄 것. 확신이 없으면 보류할 수 있다.`},l=[{id:`bag`,name:`갈색 가방`,tag:`접수 0417`,summary:`갈색 캔버스 숄더백. 두 손님이 모두 자기 것이라고 말한다.`,spots:[{id:`bag-strap`,title:`어깨끈`,x:34,y:20,text:`한 번 끊어진 끈을 굵은 초록 실로 다시 꿰맸다. 바늘땀이 ×자 모양으로 촘촘하다. 새 가방에 있을 흔적은 아니다.`,note:`가방 끈: 끊어진 곳을 초록 실 ×자 땀으로 수선함.`},{id:`bag-inside`,title:`가방 안쪽`,x:25,y:48,text:`포장을 뜯지 않은 제도용 연필 두 자루와 지우개 하나. 영수증과 사진 한 장을 빼면 다른 물건은 없다. 앞주머니는 비었다.`,note:`가방 안: 영수증과 사진 외에 제도용 연필 2, 지우개 1뿐. 앞주머니는 비어 있음.`},{id:`bag-receipt`,title:`영수증`,x:74,y:48,text:`연필 포장 사이에 끼어 있던 영수증. 종이가 빳빳하다.`,paper:`솔잎문구 은하시장역점
11월 14일  21:52
────────────
제도용 연필    2
지우개          1
────────────
현금 결제`,note:`영수증: 솔잎문구 은하시장역점, 오늘 21:52. 제도용 연필 2, 지우개 1.`},{id:`bag-photo`,title:`사진`,x:50,y:80,text:`작은 가게 앞에 두 사람이 서 있다. 간판에는 ‘영감 수리실’. 한 사람은 백발 노인이고, 옆 사람은 카메라를 들어 얼굴이 가려졌다. 뒷면에 “마지막 영업일, 둘이서.”라고 적혀 있다.`,art:`photo`,note:`사진: ‘영감 수리실’ 앞의 노인과 얼굴이 가려진 사람. 뒷면 “마지막 영업일, 둘이서.”`}]},{id:`umbrella`,name:`검은 우산`,tag:`접수 0416`,summary:`검은 장우산. 아직 아무도 찾지 않았다.`,spots:[{id:`umbrella-name`,title:`손잡이 이름표`,x:78,y:40,text:`손잡이에 투명 테이프로 감은 이름표가 있다. 회사에서 나눠 준 우산인 듯하다.`,paper:`한빛생명 영업2팀
문 도 현`,note:`우산 이름표: 한빛생명 영업2팀 문도현.`},{id:`umbrella-wet`,title:`우산 천`,x:40,y:32,text:`접힌 천 사이에 빗물이 남아 있다. 비는 오늘 저녁 7시부터 내렸다.`,note:`우산 천: 아직 젖어 있음. 오늘 저녁에 쓴 우산.`}]},{id:`camera`,name:`낡은 카메라`,tag:`접수 0398`,summary:`사흘 전에 들어온 필름 카메라. 주인을 알 수 없다.`,spots:[{id:`camera-strap`,title:`카메라 끈`,x:34,y:21,text:`끈 이음매를 굵은 초록 실로 꿰맸다. ×자 모양의 촘촘한 땀이다.`,note:`카메라 끈: 초록 실 ×자 땀으로 수선함.`},{id:`camera-label`,title:`뒷면 딱지`,x:74,y:87,text:`뒤 뚜껑에 누렇게 바랜 수리 딱지가 붙어 있다.`,paper:`영감 수리실
수리번호 88
초점 고리 조임 · 끈 꿰맴`,note:`카메라 딱지: 영감 수리실, 수리번호 88. 끈도 이곳에서 꿰맴.`}]}],u=[{id:`log-bag`,title:`접수 0417 · 갈색 가방`,paper:`품목  갈색 캔버스 숄더백 (하루온)
발견  11월 14일 22:40
장소  2281 열차 3호차 선반
발견자 차내 청소원
비고  시중에 흔한 모델`,text:`2281 열차가 종점에 닿자마자 발견됐다.`,note:`가방 접수: 22:40, 2281 열차 3호차 선반. 시중에 흔한 모델.`},{id:`log-umbrella`,title:`접수 0416 · 검은 우산`,paper:`품목  검은 장우산
발견  11월 14일 22:15
장소  달무리역 2번 승강장 의자
발견자 역무원`,text:`주인을 짐작할 만한 내용은 적혀 있지 않다.`,note:`우산 접수: 22:15, 달무리역 2번 승강장 의자.`},{id:`log-camera`,title:`접수 0398 · 낡은 카메라`,paper:`품목  필름 카메라
발견  11월 11일 18:20
장소  달무리역 대합실
발견자 역무원
비고  문의 없음`,text:`사흘 전 물건이다. 오늘 열차와는 관계없다.`,note:`카메라 접수: 11월 11일 대합실. 문의 없음.`},{id:`timetable`,title:`오늘 밤 열차 운행표`,paper:`열차    은하시장역   달무리역
2279     21:28         22:03
2281     22:05         22:40

두 열차 모두 정시 운행`,text:`은하시장역에서 달무리역까지 35분 걸린다.`,note:`운행표: 2279는 21:28→22:03, 2281은 22:05→22:40 (은하시장→달무리). 정시 운행.`},{id:`cleaning`,title:`차내 점검표`,paper:`22:08  2279 전 객차 점검
         유실물 없음
22:40  2281 전 객차 점검
         3호차 선반, 갈색 가방 1`,text:`열차가 도착할 때마다 청소원이 모든 칸을 확인한다.`,note:`차내 점검: 22:08 2279 유실물 없음. 22:40 2281에서 가방 발견.`}],d=[{id:`jian`,name:`서지안`,job:`건축 모형 제작자`,opening:`“늦게 죄송해요. 저… 저 가방, 제 것 같아요. 아니, 제 거예요.” 젖은 소매를 자꾸 잡아당긴다.`,questions:[{id:`jian-when`,title:`언제, 어디서 잃어버리셨나요?`,text:`“은하시장역에서 10시 조금 넘어 탔어요. 문이 닫히기 직전에요. 선반에 올려 두고 졸다가 종점에서 그냥 내렸어요. 2호차였나… 3호차였나. 그건 자신이 없네요.”`,note:`은하시장역에서 10시 조금 넘어 승차. 선반에 두고 종점에서 내림. 2호차인지 3호차인지는 불확실.`},{id:`jian-what`,title:`가방 안에 무엇이 있나요?`,text:`“타기 전에 산 제도용 연필하고 지우개요. 9시 반쯤 샀을 거예요. 그리고 사진이 한 장 있어요. 할아버지 수리실이 문 닫던 날 같이 찍은 거요. 내일 생신에 액자로 드리려고 했는데….”`,note:`제도용 연필과 지우개(9시 반쯤 구입). 할아버지 수리실이 문 닫던 날 함께 찍은 사진.`},{id:`jian-mark`,title:`이 가방만의 특징이 있나요?`,text:`“끈이 한 번 끊어졌어요. 할아버지가 꿰매 주셨는데, 카메라 끈 고칠 때 쓰시던 실이라 색이 튀어요. 초록색이요. 저는 그게 좋았고요.”`,note:`끊어진 끈을 할아버지가 카메라 끈용 초록 실로 꿰매 줌.`}]},{id:`dohyun`,name:`문도현`,job:`보험 설계사`,opening:`“제 가방 맞습니다. 척 보면 알죠. 내일 아침 계약이 있어서 빨리 부탁드립니다.” 망설임 없이 손을 내민다.`,questions:[{id:`dohyun-when`,title:`언제, 어디서 잃어버리셨나요?`,text:`“은하시장역에서 9시 28분 차를 탔습니다. 시간은 정확해요. 10시 3분에 여기 내려서 승강장 의자에서 통화를 했죠. 그 뒤로 역을 떠난 적이 없습니다. 개찰구에서 보니 가방이 없더군요. 열차에 두고 내린 겁니다.”`,note:`은하시장역 21:28 승차, 달무리역 22:03 하차. 승강장 의자에서 통화. 이후 역을 떠나지 않음.`},{id:`dohyun-what`,title:`가방 안에 무엇이 있나요?`,text:`“솔잎문구에서 산 서류 봉투하고 검은 볼펜입니다. 저녁 8시쯤 샀고 영수증도 넣어 뒀어요. 앞주머니에는 딸아이 사진이 있습니다. 유치원 입학식 때 찍은 거예요.”`,note:`솔잎문구에서 저녁 8시쯤 산 서류 봉투와 검은 볼펜, 영수증. 앞주머니에 딸의 유치원 입학식 사진.`},{id:`dohyun-mark`,title:`이 가방만의 특징이 있나요?`,text:`“하루온 갈색 캔버스 가방이요. 산 지 두 달밖에 안 돼서 긁힌 데 하나 없습니다. 끈도 새것 그대로고요. 딱 저 가방이잖아요.”`,note:`하루온 갈색 캔버스 가방. 산 지 두 달. 끈은 새것 그대로.`}]}],n={side:`for`,strength:`direct`},r={side:`for`,strength:`limited`},m={side:`against`,strength:`direct`},h={side:`against`,strength:`limited`},g=[{statement:`jian-when`,evidence:`log-bag`,verdict:`support`,strength:`limited`,bearing:r,text:`선반에 두고 종점에서 내렸다는 말과 발견 장소가 맞는다. 3호차도 지안이 떠올린 두 칸 중 하나다. 다만 접수 기록만으로는 지안이 그 열차에 탔는지 알 수 없다.`,more:[{needs:[`timetable`],bearing:r,text:`운행표에서 10시 조금 넘어 은하시장역을 떠난 열차는 2281이다. 가방이 발견된 열차와 같다.`}]},{statement:`jian-when`,evidence:`timetable`,verdict:`support`,strength:`limited`,text:`10시 조금 넘어 탔다면 은하시장역에서 22:05에 떠난 2281이다. 말한 시각에 맞는 열차가 있었다는 뜻이지, 지안이 탔다는 증명은 아니다.`,more:[{needs:[`log-bag`],bearing:r,text:`접수 기록을 보면 가방은 바로 그 2281에서 나왔다.`},{needs:[`cleaning`],bearing:r,text:`차내 점검표에도 2281의 선반에서 갈색 가방이 나왔다고 적혀 있다.`}]},{statement:`jian-when`,evidence:`cleaning`,verdict:`support`,strength:`limited`,bearing:r,text:`갈색 가방은 2281의 3호차 선반에서 나왔다. 선반에 두었다는 말, 3호차일지 모른다는 말과 맞는다. 지안이 어느 열차에 탔는지는 점검표에 없다.`,more:[{needs:[`timetable`],bearing:r,text:`운행표에서 10시 조금 넘어 은하시장역을 떠난 열차도 2281이다.`}]},{statement:`jian-when`,evidence:`bag-receipt`,verdict:`support`,strength:`limited`,bearing:r,text:`21:52에 은하시장역점에서 물건을 산 사람이라면 10시 조금 넘어 같은 역에서 탈 수 있다. 시간은 이어지지만 영수증에 이름은 없다.`,more:[{needs:[`jian-what`],bearing:n,text:`지안은 타기 전에 제도용 연필과 지우개를 샀다고 했다. 영수증의 품목까지 맞는다.`}]},{statement:`jian-what`,evidence:`bag-inside`,verdict:`support`,strength:`direct`,bearing:n,text:`제도용 연필과 지우개. 열어 보지 않으면 알기 어려운 내용물이 지안의 말과 맞는다.`},{statement:`jian-what`,evidence:`bag-receipt`,verdict:`support`,strength:`direct`,bearing:n,text:`산 물건이 그대로 맞는다. 9시 반쯤이라던 기억과 21:52는 20분쯤 차이가 나지만, 어림한 시간임을 감안하면 큰 어긋남은 아니다.`},{statement:`jian-what`,evidence:`bag-photo`,verdict:`support`,strength:`direct`,bearing:n,text:`수리실, 노인, 마지막 영업일. 지안이 말한 사진과 내용이 맞는다. 옆 사람의 얼굴은 가려져 있어 지안 본인인지까지는 확인할 수 없다.`},{statement:`jian-what`,evidence:`camera-label`,verdict:`support`,strength:`limited`,text:`‘수리실’이라는 말이 겹친다. 하지만 딱지의 가게가 지안의 할아버지 가게인지는 이 둘만으로 알 수 없다.`,more:[{needs:[`bag-photo`],bearing:r,text:`가방 속 사진의 간판도 ‘영감 수리실’이다. 카메라를 고친 곳과 이름이 같다.`}]},{statement:`jian-mark`,evidence:`bag-strap`,verdict:`support`,strength:`direct`,bearing:n,text:`끊어졌던 자리와 초록 실이 지안의 설명과 맞는다. 누가 꿰맸는지까지는 끈만 보고 알 수 없다.`},{statement:`jian-mark`,evidence:`camera-strap`,verdict:`support`,strength:`limited`,text:`카메라 끈을 초록 실로 고친 예가 실제로 있다. 지안의 말과 통하지만, 같은 사람의 솜씨인지는 알 수 없다.`,more:[{needs:[`bag-strap`],bearing:r,text:`가방 끈과 카메라 끈은 실의 색도, ×자 땀도 같다. 같은 곳에서 고쳤을 가능성이 커진다.`}]},{statement:`jian-mark`,evidence:`camera-label`,verdict:`support`,strength:`limited`,text:`카메라 끈을 꿰매 주던 수리실이 있었다. 할아버지의 일과 통하지만, 그곳이 할아버지의 가게라는 말은 딱지에 없다.`,more:[{needs:[`jian-what`,`bag-photo`],bearing:r,text:`지안은 할아버지 수리실에서 찍은 사진이 있다고 했고, 가방 속 사진의 간판은 ‘영감 수리실’이다. 할아버지의 가게와 이 수리실이 이어진다.`}]},{statement:`jian-mark`,evidence:`bag-photo`,verdict:`support`,strength:`limited`,bearing:r,text:`노인과 수리실이 찍혀 있어, 할아버지가 물건을 고치던 분이라는 말과 통한다. 하지만 사진만으로 끈을 누가 꿰맸는지는 알 수 없다.`},{statement:`dohyun-when`,evidence:`log-bag`,verdict:`conflict`,strength:`direct`,bearing:m,text:`도현은 22:03에 종점에서 내려 역을 떠나지 않았다고 했다. 이 가방은 22:40, 종점에 막 닿은 열차에서 나왔다. 도현이 내린 열차에 있던 가방으로 보기 어렵다.`,more:[{needs:[`timetable`],bearing:m,text:`운행표에서 도현이 말한 열차는 2279다. 가방이 나온 2281은 그다음 열차다.`}]},{statement:`dohyun-when`,evidence:`timetable`,verdict:`support`,strength:`limited`,text:`21:28에 떠나 22:03에 닿은 2279가 있다. 도현이 말한 시각은 운행표와 맞는다. 다만 실제로 탔는지, 가방을 두고 내렸는지는 운행표로 알 수 없다.`,more:[{needs:[`log-bag`],bearing:m,text:`그런데 접수 기록의 가방은 2279가 아니라 2281에서 나왔다. 도현의 시각이 정확할수록 이 가방은 도현의 것이 아니게 된다.`},{needs:[`cleaning`],bearing:m,text:`차내 점검표를 보면 2279에는 유실물이 없었다. 도현이 가방을 잃은 곳은 그 열차가 아닐 수 있다.`}]},{statement:`dohyun-when`,evidence:`cleaning`,verdict:`conflict`,strength:`limited`,bearing:h,text:`22:03에 내린 열차에 두고 왔다면 22:08 점검에서 나왔을 법한데, 그때는 유실물이 없었다. 다만 점검표만으로는 도현이 탄 열차의 번호를 확정할 수 없다.`,more:[{needs:[`timetable`],bearing:m,text:`운행표에서 21:28에 떠나 22:03에 닿은 열차는 2279다. 유실물이 없었던 바로 그 열차다.`}]},{statement:`dohyun-when`,evidence:`bag-receipt`,verdict:`conflict`,strength:`direct`,bearing:m,text:`영수증은 21:52에 은하시장역점에서 나왔다. 도현의 말대로라면 그때 도현은 이미 열차 안이었다. 도현이 받은 영수증으로 보기 어렵다.`},{statement:`dohyun-when`,evidence:`log-umbrella`,verdict:`support`,strength:`limited`,text:`도현이 통화했다는 곳도, 우산이 나온 곳도 승강장 의자다. 장소는 겹치지만 접수 기록에는 우산 주인이 적혀 있지 않다.`,more:[{needs:[`umbrella-name`],text:`우산에는 문도현의 이름표가 있다. 22:15 전에 승강장에 있었다는 말을 제한적으로 뒷받침한다. 이동 경로 전체를 증명하지는 않는다.`},{needs:[`umbrella-name`,`log-bag`],bearing:h,text:`우산이 발견된 22:15에 가방은 아직 종점에 오지 않았다. 가방은 22:40에 닿은 열차에서 나왔다.`}]},{statement:`dohyun-when`,evidence:`umbrella-name`,verdict:`unclear`,strength:`limited`,text:`이름표는 우산의 주인이 누구인지 알려 줄 뿐이다. 도현이 언제 어디에 있었는지는 이름표로 알 수 없다.`,more:[{needs:[`log-umbrella`],text:`접수 기록을 보면 이 우산은 22:15에 승강장 의자에서 나왔다. 그곳에서 통화했다는 말을 제한적으로 뒷받침한다.`},{needs:[`log-umbrella`,`log-bag`],bearing:h,text:`그 시각 가방은 아직 종점에 오지 않았다. 가방은 22:40에 닿은 열차에서 나왔다.`}]},{statement:`dohyun-what`,evidence:`bag-inside`,verdict:`conflict`,strength:`direct`,bearing:m,text:`서류 봉투도 볼펜도 없다. 딸의 사진이 있다던 앞주머니는 비어 있다.`},{statement:`dohyun-what`,evidence:`bag-receipt`,verdict:`conflict`,strength:`direct`,bearing:m,text:`가게 이름은 같지만 시간도, 산 물건도 다르다. 도현이 말한 영수증이 아니다.`},{statement:`dohyun-what`,evidence:`bag-photo`,verdict:`conflict`,strength:`limited`,bearing:h,text:`유치원 입학식이 아니라 수리실 앞의 노인이 찍혀 있다. 도현이 말한 사진은 아니다. 다만 이 사진만으로 다른 사진이 없다고 할 수는 없다.`,more:[{needs:[`bag-inside`],bearing:m,text:`가방 안쪽을 보면 앞주머니는 비어 있고 사진은 한 장뿐이다. 딸의 사진은 이 가방에 없다.`}]},{statement:`dohyun-mark`,evidence:`bag-strap`,verdict:`conflict`,strength:`direct`,bearing:m,text:`새것 그대로라던 끈에 끊어졌다가 꿰맨 자국이 있다. 도현이 설명한 가방의 상태와 다르다.`},{statement:`dohyun-mark`,evidence:`log-bag`,verdict:`support`,strength:`limited`,bearing:r,text:`상표와 모델은 맞는다. 하지만 기록에는 시중에 흔한 모델이라고 적혀 있다. 같은 가방이 또 있을 수 있다.`}],_={prompt:`이 증거는 진술과 어떤 관계인가?`,verdicts:{support:`뒷받침함`,conflict:`모순됨`,unclear:`이 둘만으로 판단 어려움`},strength:{direct:`직접적인`,limited:`제한적인`},result:{support:`뒷받침`,conflict:`모순`,unclear:`판단 어려움`},unrelated:`이 둘에는 서로 확인해 줄 내용이 없다. 억지로 잇지 않는 것도 판단이다.`,cautious:`단정하지 않은 판단도 타당하다.`,locked:`다른 단서를 더 확인하면 덧붙일 내용이 있다.`,retry:{support:`다시 생각해 보자. 증거가 진술의 내용을 실제로 확인해 주는가?`,conflict:`다시 생각해 보자. 진술과 증거가 함께 사실일 수는 없는가?`,unclear:`다시 생각해 보자. 시간, 장소, 물건 가운데 맞대어 볼 내용이 있지 않은가?`}},ee=[{needs:[`dohyun-when`,`timetable`,`log-bag`],text:`도현이 탔다는 열차는 22:03에 도착한 2279이고, 가방은 22:40에 도착한 다음 열차에서 나왔다.`},{needs:[`jian-what`,`dohyun-what`,`bag-receipt`],text:`영수증의 연필과 지우개는 지안의 말과 맞고, 도현의 봉투와 볼펜과는 다르다.`},{needs:[`jian-what`,`dohyun-what`,`bag-photo`],text:`가방 속 사진은 딸의 입학식이 아니라, 지안이 말한 수리실의 마지막 영업일이다.`},{needs:[`jian-mark`,`dohyun-mark`,`bag-strap`],text:`초록 실로 꿰맨 끈을 지안은 설명했고, 도현은 새것이라고 했다.`}],v={relation:{direct:`뒷받침`,limited:`제한적으로 뒷받침`,against:`반박`,none:`판단을 가르지 못함`},statementOnly:`진술은 손님의 주장이다. 맞대어 볼 물건이나 기록을 함께 고르지 않아, 이것만으로는 판단을 떠받치지 못한다.`,unlinked:`확인한 진술만으로는 이 단서를 가방의 주인과 이을 수 없다.`,onlyExcludes:`다른 손님의 주장을 흔드는 근거다. 그것만으로 이 손님이 주인이라고 증명되지는 않는다.`,holdDirect:`한쪽으로 판단을 기울일 만한 근거다. 보류의 이유로는 맞지 않는다.`,holdLimited:`확정하기에는 부족한 근거라 신중할 이유가 된다.`,summary:{empty:`근거를 제시하지 않은 결정이다. 결과가 어떻든, 왜 그렇게 판단했는지는 설명되지 않았다.`,direct:`고른 근거가 결정을 직접 뒷받침한다.`,limited:`고른 근거는 결정과 같은 방향이지만, 그것만으로 확정하기에는 부족하다.`,against:`고른 근거는 오히려 이 결정과 반대쪽을 가리킨다.`,mixed:`고른 근거 가운데 결정을 뒷받침하는 내용과 반박하는 내용이 섞여 있다.`,none:`고른 근거만으로는 이 결정을 설명하기 어렵다.`}},y={jian:{label:`서지안에게 돌려준다`,confirm:`갈색 가방을 서지안에게 돌려줍니다.`,ending:{kind:`정당한 반환`,title:`초록 실이 이어 준 것`,story:[`지안은 가방을 받자마자 끈의 꿰맨 자리를 엄지로 쓸었다. 그러고는 사진부터 확인했다.`,`도현은 한참 말이 없다가 고개를 숙였다. “정말 똑같이 생겼는데… 제가 확인도 안 하고 우겼네요.” 당신이 은하시장역에 전화하자, 승차권 발매기 옆에서 새 갈색 가방 하나가 접수되어 있었다. 앞주머니에는 입학식 사진이 있었다. 도현은 검은 우산을 받아 들고 돌아갔다.`,`며칠 뒤 지안이 할아버지와 함께 보관소를 찾았다. 노인은 낡은 카메라의 딱지를 보더니 웃었다. “88번. 이 양반 전화번호, 아직 장부에 있을 거요.” 그날 선반은 오랜만에 비었다.`]}},dohyun:{label:`문도현에게 돌려준다`,confirm:`갈색 가방을 문도현에게 돌려줍니다.`,ending:{kind:`잘못된 반환`,title:`똑같이 생긴 가방`,story:[`도현은 고맙다며 서둘러 떠났다. 지안은 빈 선반을 한 번 보고, 아무 말 없이 빗속으로 나갔다.`,`새벽 1시, 전화가 울렸다. “저… 이거 제 가방이 아닙니다. 모르는 어르신 사진이 들어 있어요.” 도현의 목소리에는 아까의 자신감이 없었다. 진짜 도현의 가방은 은하시장역 발매기 옆에서 발견됐다. 거짓말이 아니라, 확인하지 않은 확신이었다.`,`사진은 이틀 뒤에야 지안에게 돌아갔다. 할아버지의 생신은 이미 지나 있었다. 당신은 접수 대장에 정정 도장을 찍고, 그 옆에 작게 적었다. ‘끈을 볼 것.’`]}},hold:{label:`반환을 보류한다`,confirm:`오늘은 아무에게도 돌려주지 않고 확인 절차로 넘깁니다.`,ending:{kind:`반환 보류`,title:`사흘의 확인 절차`,story:[`당신은 가방을 봉인하고 보류표를 달았다. 도현은 항의했고, 지안은 “사진만이라도…” 하다가 말을 삼켰다.`,`다음 날 은하시장역에서 연락이 왔다. 같은 모델의 새 가방이 발매기 옆에서 접수됐다고 했다. 도현은 그 가방을 찾으며 멋쩍게 사과했다. 가방이 엉뚱한 손에 넘어가는 일은 막은 셈이다.`,`지안은 사흘 뒤 확인서를 쓰고 가방을 받았다. 생신에는 빈 액자를 드렸다고 했다. 틀린 판단은 아니었다. 다만 답은 그날 밤, 이미 책상 위에 있었다.`]}}},b=d.flatMap(e=>e.questions),x=[...l.flatMap(e=>e.spots),...u],S=new Map([...b,...x].map(e=>[e.id,e])),C=()=>({phase:`intro`,item:`bag`,spot:null,tab:`items`,guest:`jian`,record:null,clues:[],judged:{},statement:null,evidence:null,missed:null,picking:null,memo:!1,dialog:null,choice:null,grounds:[]}),w=(e,t)=>e.includes(t)?e:[...e,t],T=e=>b.some(t=>t.id===e),E=(e,t)=>`${e}|${t}`,D=(e,t)=>g.find(n=>n.statement===e&&n.evidence===t);function te(e){return e?e.strength===`direct`?[e.verdict]:[e.verdict,`unclear`]:[`unclear`]}var O=(e,t)=>(t.more??[]).filter(t=>((e,t)=>t.every(t=>e.clues.includes(t)))(e,t.needs)),k=(e,t)=>O(e,t).findLast(e=>e.bearing)?.bearing??t.bearing;function A(e){if(!e.choice)return[];let t=e.choice,n=e.grounds.filter(T),r=new Set,i=e.grounds.filter(e=>!T(e)).flatMap(i=>{let a=n.map(e=>D(e,i)).filter(e=>e!==void 0);for(let e of a)r.add(e.statement);let o=a.length?a:g.filter(t=>t.evidence===i&&e.clues.includes(t.statement)&&k(e,t));return o.length?o.map(n=>{let r=d.find(e=>e.questions.some(e=>e.id===n.statement)),{relation:a,extra:o}=function(e,t,n){return n?e===`hold`?n.strength===`direct`?{relation:`against`,extra:v.holdDirect}:{relation:`limited`,extra:v.holdLimited}:t===e?{relation:n.side===`against`?`against`:n.strength}:n.side===`against`?{relation:`limited`,extra:v.onlyExcludes}:{relation:n.strength===`direct`?`against`:`none`}:{relation:`none`}}(t,r.id,k(e,n));return{clues:[n.statement,i],relation:a,texts:[n.text,...O(e,n).map(e=>e.text),...o?[o]:[]]}}):[{clues:[i],relation:`none`,texts:[v.unlinked]}]}),a=n.filter(e=>!r.has(e));return[...i,...a.map(e=>({clues:[e],relation:`none`,texts:[v.statementOnly]}))]}function j(e){return e.picking??(e.statement===null?`statement`:e.evidence===null?`evidence`:null)}var M=`midnight-lost-and-found`,N=e=>typeof e==`object`&&!!e&&!Array.isArray(e),ne=[`items`,`talk`,`records`,`compare`],re=[`support`,`conflict`,`unclear`],ie=[`jian`,`dohyun`,`hold`],P=document.querySelector(`#app`),F=C(),I=function(e=()=>localStorage){try{let t=e();return t.setItem(`${M}-test`,`1`),t.removeItem(`${M}-test`),t}catch{return null}}(),ae=I?function(e){let t=null;try{t=e.getItem(M)}catch{}if(t===null)return{state:null,broken:!1};let n=function(e){let t;try{t=JSON.parse(e)}catch{return null}if(!N(t)||t.version!==1||!N(t.state))return null;let n=t.state,{clues:r,grounds:i,judged:a}=n,o=e=>typeof e==`string`&&Array.isArray(r)&&r.includes(e),s=e=>new Set(e).size===e.length;if(!Array.isArray(r)||!s(r)||!r.every(e=>S.has(e))||!Array.isArray(i)||!s(i)||!i.every(o)||i.length>2)return null;let c=l.find(e=>e.id===n.item),f=d.find(e=>e.id===n.guest),p=ne.find(e=>e===n.tab);if(!c||!f||!p)return null;let m=b.find(e=>e.id===n.statement)?.id??null,h=x.find(e=>e.id===n.evidence)?.id??null;if(m!==n.statement||h!==n.evidence||m&&!o(m)||h&&!o(h)||!N(a))return null;let g={};for(let[e,t]of Object.entries(a)){let[n,r]=e.split(`|`),i=re.find(e=>e===t);if(!(b.some(e=>e.id===n)&&x.some(e=>e.id===r)&&e===E(n,r))||!o(n)||!o(r)||!i||!te(D(n,r)).includes(i))return null;g[e]=i}let _=ie.find(e=>e===n.choice)??null;return _!==n.choice||n.phase!==`play`&&!(n.phase===`ending`&&_)?null:{...C(),phase:n.phase,item:c.id,spot:c.spots.find(e=>e.id===n.spot&&o(e.id))?.id??null,tab:p,guest:f.id,record:u.find(e=>e.id===n.record&&o(e.id))?.id??null,clues:r,judged:g,statement:m,evidence:h,choice:_,grounds:i}}(t);return{state:n,broken:n===null}}(I):{state:null,broken:!1},L=ae.state,oe=I!==null,R=!1,se=[[`items`,`물건`],[`talk`,`대화`],[`records`,`기록`],[`compare`,`추리`]],z={statement:`진술`,evidence:`증거`},B=e=>d.find(t=>t.questions.some(t=>t.id===e)),V=(e,t)=>e.clues.includes(t),H=(e,t,n=``,r=``)=>`<button type="button" class="${n}" data-act="${e}" ${r}>${t}</button>`,U=e=>{let t=B(e.id);return t?`<b>${t.name}</b> ${e.note}`:e.note},W=(e,t)=>`<span class="verdict ${e}">${t}</span>`,G=e=>!e||e.verdict===`unclear`?W(`unclear`,_.result.unclear):W(e.verdict,`${_.strength[e.strength]} ${_.result[e.verdict]}`),K=(e,t)=>O(e,t).map(e=>`<p class="more"><b>종합</b> ${e.text}</p>`).join(``),q=e=>`
  ${e.paper?`<pre class="paper">${e.paper}</pre>`:``}
  ${e.art===`photo`?`<div class="photo">${i}</div>`:``}
  <p>${e.text}</p>`,J=()=>oe?``:`<p class="notice">이 브라우저에서는 진행을 저장할 수 없습니다. 플레이는 할 수 있지만, 창을 닫거나 새로고침하면 처음부터 시작합니다.</p>`,ce=()=>`
  <main class="cover intro">
    <div>
      <div class="cover-art">${a}</div>
      <p class="place">${c.place}</p>
      <h1>${c.title}</h1>
      ${c.story.map(e=>`<p>${e}</p>`).join(``)}
    </div>
    <div>
      ${J()}
      ${ae.broken?`<p class="notice">이전 저장을 불러올 수 없어 처음부터 시작합니다.</p>`:``}
      <div class="begin">
        ${L?`<p class="dim">${L.phase===`ending`?`결말까지 본 기록이 있습니다.`:`진행 중인 기록이 있습니다. 확인한 단서 ${L.clues.length}개.`}</p>
             ${H(`continue`,`이어하기`,`primary big`)}${H(`askNew`,`새로 시작`,`big`)}`:H(`start`,`근무 시작`,`primary big`)}
      </div>
      <section class="guide">
        <h2>조작 안내</h2>
        <ol>${c.guide.map(e=>`<li>${e}</li>`).join(``)}</ol>
        <p class="rule">${c.rule}</p>
      </section>
    </div>
  </main>
  ${R?`
    <dialog aria-labelledby="dialog-title">
      <div class="body" data-scroll="dialog"><h2 id="dialog-title">새로 시작할까요?</h2><p>저장된 진행이 지워집니다. 되돌릴 수 없습니다.</p></div>
      <div class="actions">${H(`cancel`,`그만두기`)}${H(`new`,`지우고 새로 시작`,`primary`)}</div>
    </dialog>`:``}`;function Y(e,t,n){let r=j(e)===t,i=e[t]&&S.get(e[t]),a=t===`statement`?e.evidence:e.statement,o=(t===`statement`?d.map(e=>[e.name,e.questions]):[[`물건`,l.flatMap(e=>e.spots)],[`기록`,u]]).map(([n,r])=>{let i=r.filter(t=>V(e,t.id));return i.length?`<h3>${n}</h3>${i.map(n=>H(`${t}:${n.id}`,`${(n=>a!==null&&(t===`statement`?E(n,a):E(a,n))in e.judged)(n.id)?`✓ `:``}${n.note}`,`row`,`aria-pressed="${e[t]===n.id}"`)).join(``)}`:``}).join(``),s=t===`statement`?`<p class="dim">아직 들은 진술이 없습니다.</p>${H(`tab:talk`,`대화하러 가기`,`link`)}`:`<p class="dim">아직 확인한 증거가 없습니다.</p><div class="links">${H(`tab:items`,`물건 조사하러 가기`,`link`)}${H(`tab:records`,`기록 보러 가기`,`link`)}</div>`;return`
    <section class="step" ${r?`data-reveal="step"`:``}>
      <h2>${n}. ${z[t]} ${i?``:`고르기`}</h2>
      ${i?`<div class="chosen"><p>${U(i)}</p>${H(`pick:${t}`,r?`그대로 두기`:`바꾸기`,``,`aria-label="${z[t]} ${r?`그대로 두기`:`바꾸기`}"`)}</div>`:``}
      ${r?o||s:i?``:`<p class="dim">펼친 목록에서 먼저 골라 주세요.</p>`}
    </section>`}function le(e){let t=[[`물건`,l.flatMap(e=>e.spots)],[`기록`,u],...d.map(e=>[`${e.name}의 진술`,e.questions])].map(([t,n])=>{let r=n.filter(t=>V(e,t.id));return r.length?`<h3>${t}</h3><ul>${r.map(e=>`<li>${e.note}</li>`).join(``)}</ul>`:``}).join(``),n=g.filter(t=>E(t.statement,t.evidence)in e.judged).map(t=>`<li>${G(t)} <b>${B(t.statement).name}</b> ${t.text}${K(e,t)}</li>`).join(``);return`
      <h2 id="memo-title">메모 <small>확인한 단서 ${e.clues.length}개</small></h2>
      ${n?`<h3>대조 결과</h3><ul>${n}</ul>`:``}
      ${t||`<p>조사한 내용이 여기에 적힌다.</p>`}`}var ue={items:function(e){let t=l.find(t=>t.id===e.item),n=t.spots.find(t=>t.id===e.spot),r=t=>`aria-pressed="${t===e.spot}"`;return`
    <div class="switch three" role="group" aria-label="분실물">
      ${l.map(t=>H(`item:${t.id}`,`${f[t.id]}<b>${t.name}</b><small>조사 ${t.spots.filter(t=>V(e,t.id)).length}/${t.spots.length}</small>`,`item`,`aria-pressed="${t.id===e.item}"`)).join(``)}
    </div>
    <div class="inspect">
      <div>
        <h2>${t.name} <span class="tag">${t.tag}</span></h2>
        <p class="dim">${t.summary}</p>
        <div class="stage">
          ${f[t.id]}
          ${t.spots.map((t,n)=>H(`spot:${t.id}`,`<span>${V(e,t.id)?`✓`:n+1}</span>`,`spot`,`style="left:${t.x}%;top:${t.y}%" aria-label="${t.title} 조사" ${r(t.id)}`)).join(``)}
        </div>
      </div>
      <div>
        <div class="spots">
          ${t.spots.map((t,n)=>H(`spot:${t.id}`,`${V(e,t.id)?`✓`:`${n+1}.`} ${t.title}`,``,r(t.id))).join(``)}
        </div>
        <div class="detail" data-reveal="spot" role="status">
          ${n?`<h3>${n.title}</h3>${q(n)}${H(`use:${n.id}`,`이 증거로 추리하기`,`link`)}`:`<p class="dim">그림의 번호나 위의 버튼을 눌러 살펴보세요.</p>`}
        </div>
      </div>
    </div>`},talk:function(e){let t=d.find(t=>t.id===e.guest);return`
    <div class="switch two" role="group" aria-label="손님">
      ${d.map(t=>H(`guest:${t.id}`,`${p[t.id]}<span><b>${t.name}</b><small>${t.job}</small></span>`,`guest`,`aria-pressed="${t.id===e.guest}"`)).join(``)}
    </div>
    <p class="say">${t.opening}</p>
    <h2>질문하기</h2>
    ${t.questions.map(t=>V(e,t.id)?`<section class="qa" data-reveal="${t.id}" tabindex="-1">
           <h3 class="ask">${t.title}</h3>
           <div class="say"><p>${t.text}</p>${H(`use:${t.id}`,`이 진술로 추리하기`,`link`)}</div>
         </section>`:H(`ask:${t.id}`,t.title,`row`)).join(``)}`},records:e=>`
  <h2>접수 기록</h2>
  <p class="dim">눌러서 펼치고, 다시 누르면 접힙니다.</p>
  ${u.map(t=>`
    <section data-reveal="${t.id}">
      ${H(`record:${t.id}`,`${V(e,t.id)?`✓ `:``}${t.title}`,`row`,`aria-expanded="${e.record===t.id}"`)}
      ${e.record===t.id?`<div class="detail">${q(t)}${H(`use:${t.id}`,`이 증거로 추리하기`,`link`)}</div>`:``}
    </section>`).join(``)}`,compare:function(e){let t=e.statement!==null&&e.evidence!==null&&j(e)===null,n=Y(e,`statement`,1)+Y(e,`evidence`,2);if(!t)return n;let r=D(e.statement,e.evidence),i=e.judged[E(e.statement,e.evidence)],a=i?`<p>${G(r)}</p><p>${r?r.text:_.unrelated}</p>
       ${r&&i!==r.verdict?`<p class="dim">${_.cautious}</p>`:``}
       ${r?K(e,r):``}
       ${r&&O(e,r).length<(r.more??[]).length?`<p class="dim">${_.locked}</p>`:``}`:e.missed?`<p>${_.retry[e.missed]}</p>`:``,o=Object.keys(_.verdicts);return`${n}
    <section class="step" data-reveal="step">
      <h2>3. ${_.prompt}</h2>
      <div class="judge">
        ${o.map(t=>H(`judge:${t}`,_.verdicts[t],``,`aria-pressed="${t===(i??e.missed)}" ${i?`disabled`:``}`)).join(``)}
      </div>
      <div role="status" data-reveal="result">${a?`<div class="detail">${a}</div>`:``}</div>
    </section>`}},de=e=>`
  <div class="game">
    <header class="top">
      <h1>${c.title}</h1>
      ${H(`memo`,`메모`,`open-memo`)}
      ${H(`dialog:choose`,`반환 결정`,`primary`)}
    </header>
    <nav class="tabs" aria-label="화면">
      ${se.map(([t,n])=>H(`tab:${t}`,`${s[t]}${n}`,`tab`,e.tab===t?`aria-current="page"`:``)).join(``)}
    </nav>
    <main class="view">${J()}${ue[e.tab](e)}</main>
    <aside class="memo" aria-label="단서 메모" data-scroll="aside">${le(e)}</aside>
  </div>
  ${function(e){if(e.memo)return`
      <dialog class="paper-sheet" aria-labelledby="memo-title">
        <div class="body memo" data-scroll="memo">${le(e)}</div>
        <div class="actions">${H(`cancel`,`메모 닫기`,`primary`)}</div>
      </dialog>`;if(!e.dialog)return``;let t=H(`cancel`,`더 조사하기`),[n,r]={choose:()=>[`
      <h2 id="dialog-title">갈색 가방을 어떻게 할까요?</h2>
      <p class="dim">지금까지 확인한 내용만으로 결정해도 됩니다. 누른 뒤에도 확정 전까지 바꿀 수 있습니다.</p>
      <div class="stack">${Object.keys(y).map(t=>H(`choose:${t}`,y[t].label,`row`,`aria-pressed="${e.choice===t}"`)).join(``)}</div>`,t],grounds:()=>[`
      <h2 id="dialog-title">무엇을 근거로 결정했나요?</h2>
      <p class="strong">${y[e.choice].label}</p>
      <p class="dim">확인한 단서 가운데 최대 2개를 고르세요. 진술과 증거를 하나씩 골라도 되고, 고르지 않아도 됩니다.</p>
      <div class="stack">
        ${[...b,...x].filter(t=>V(e,t.id)).map(t=>{let n=e.grounds.includes(t.id);return H(`ground:${t.id}`,`${n?`✓ `:``}${U(t)}`,`row`,`aria-pressed="${n}" ${!n&&e.grounds.length>=2?`disabled`:``}`)}).join(``)||`<p class="dim">아직 확인한 단서가 없습니다.</p>`}
      </div>`,`${t}${H(`dialog:choose`,`결정 바꾸기`)}${H(`noGrounds`,`근거 없이 결정`)}
       ${H(`dialog:confirm`,`근거 ${e.grounds.length}개로 결정`,`primary`,e.grounds.length?``:`disabled`)}`],confirm:()=>[`
      <h2 id="dialog-title">이대로 결정할까요?</h2>
      <p class="strong">${y[e.choice].confirm}</p>
      <h3>선택한 근거</h3>
      ${e.grounds.length?`<ul>${e.grounds.map(e=>`<li>${U(S.get(e))}</li>`).join(``)}</ul>`:`<p>근거 없이 결정합니다.</p>`}
      <p class="dim">확정하면 되돌릴 수 없습니다.</p>`,`${t}${H(`dialog:choose`,`결정 바꾸기`)}${H(`dialog:grounds`,`근거 바꾸기`)}${H(`confirm`,`결정 확정`,`primary`)}`]}[e.dialog]();return`<dialog aria-labelledby="dialog-title"><div class="body" data-scroll="${e.dialog}">${n}</div><div class="actions">${r}</div></dialog>`}(e)}`,X=e=>e.phase===`play`?e.tab===`items`?`items-${e.item}`:e.tab===`talk`?`talk-${e.guest}`:e.tab:e.phase,Z=new Map;function Q(e,t){e&&Z.set(X(e),scrollY);let n=new Map([...P.querySelectorAll(`[data-scroll]`)].map(e=>[e.dataset.scroll,e.scrollTop])),r=document.activeElement,i=(e,t)=>[...e.querySelectorAll(`[data-act="${t}"]`)],a=r?.dataset.act,o=a?i(P,a).indexOf(r):0;P.innerHTML=F.phase===`intro`?ce():F.phase===`play`?de(F):function(e){let{ending:t}=y[e.choice],n={direct:`support`,limited:`support`,against:`conflict`,none:`unclear`},r=ee.filter(t=>t.needs.every(t=>V(e,t)));return`
    <main class="cover">
      <p class="place">판단 결과</p>
      <p class="kind ${e.choice}">${t.kind}</p>
      <h1>${t.title}</h1>
      ${t.story.map(e=>`<p>${e}</p>`).join(``)}
      <section class="guide">
        <h2>당신이 고른 근거</h2>
        <p class="summary">${v.summary[function(e){if(!e.grounds.length)return`empty`;let t=t=>A(e).some(e=>e.relation===t);return t(`against`)?t(`direct`)||t(`limited`)?`mixed`:`against`:t(`direct`)?`direct`:t(`limited`)?`limited`:`none`}(e)]}</p>
        <ul class="points">${A(e).map(e=>`
          <li>${W(n[e.relation],v.relation[e.relation])}
            ${e.clues.map(e=>`<div class="source">${U(S.get(e))}</div>`).join(``)}
            ${e.texts.map(e=>`<p>${e}</p>`).join(``)}</li>`).join(``)}</ul>
        ${r.length?`<h2 class="facts">조사하며 확인한 사실</h2><p class="dim">근거로 고르지 않았더라도 단서를 열어 확인한 내용입니다.</p>
          <ul>${r.map(e=>`<li>${e.text}</li>`).join(``)}</ul>`:``}
      </section>
      ${H(`restart`,`처음부터 다시`,`primary big`)}
      ${J()}
    </main>`}(F);let s=P.querySelector(`dialog`),c=e=>{e.preventDefault(),et(`cancel`)};s?.addEventListener(`cancel`,c),s?.addEventListener(`close`,c),s?.showModal();for(let e of P.querySelectorAll(`[data-scroll]`))e.scrollTop=n.get(e.dataset.scroll)??0;if(F.phase===`intro`&&e&&Z.clear(),scrollTo(0,Z.get(X(F))??0),a){let e=i(s??P,a);(e[o]??e[0])?.focus({preventScroll:!0})}let l=t&&function(e){switch(e.type){case`ask`:case`record`:return e.id;case`spot`:return`spot`;case`use`:case`pick`:case`statement`:case`evidence`:return`step`;case`judge`:return`result`;default:return null}}(t);if(l){let e=P.querySelector(`[data-reveal="${l}"]`);e?.scrollIntoView({block:`nearest`}),t.type===`ask`&&e?.focus({preventScroll:!0})}}function $(e){let t=F;(F=function(e,t){if(t.type===`restart`)return C();if(t.type===`start`)return e.phase===`intro`?{...e,phase:`play`}:e;if(t.type===`resume`)return e.phase===`intro`?t.state:e;if(e.phase!==`play`)return e;switch(t.type){case`item`:return{...e,item:t.id,spot:null};case`spot`:return{...e,spot:t.id,clues:w(e.clues,t.id)};case`tab`:return{...e,tab:t.id};case`guest`:return{...e,guest:t.id};case`ask`:return{...e,clues:w(e.clues,t.id)};case`record`:return{...e,record:e.record===t.id?null:t.id,clues:w(e.clues,t.id)};case`statement`:case`evidence`:return e.clues.includes(t.id)?{...e,[t.type]:t.id,missed:null,picking:null}:e;case`use`:return e.clues.includes(t.id)?{...e,[T(t.id)?`statement`:`evidence`]:t.id,missed:null,picking:null,tab:`compare`}:e;case`pick`:return{...e,picking:e.picking===t.id?null:t.id};case`judge`:{if(!e.statement||!e.evidence)return e;let n=E(e.statement,e.evidence);return n in e.judged?e:te(D(e.statement,e.evidence)).includes(t.id)?{...e,missed:null,judged:{...e.judged,[n]:t.id}}:{...e,missed:t.id}}case`dialog`:return t.id===`choose`||e.choice?{...e,dialog:t.id}:e;case`choose`:return e.dialog===`choose`?{...e,choice:t.id,dialog:`grounds`}:e;case`ground`:return e.dialog!==`grounds`||!e.clues.includes(t.id)?e:e.grounds.includes(t.id)?{...e,grounds:e.grounds.filter(e=>e!==t.id)}:e.grounds.length<2?{...e,grounds:[...e.grounds,t.id]}:e;case`noGrounds`:return e.dialog===`grounds`?{...e,grounds:[],dialog:`confirm`}:e;case`memo`:return{...e,memo:!0};case`cancel`:return{...e,dialog:null,memo:!1};case`confirm`:return e.dialog===`confirm`&&e.choice?{...e,phase:`ending`,dialog:null}:e}}(F,e))!==t&&(I&&(oe=function(e,t){try{return t.phase===`intro`?e.removeItem(M):e.setItem(M,JSON.stringify({version:1,state:t})),!0}catch{return!1}}(I,F)),F.phase===`intro`&&(L=null),Q(t,e))}function et(e){let[t,n]=e.split(`:`);if(F.phase===`intro`){if(t===`continue`&&L)return $({type:`resume`,state:L});if(t===`askNew`||t===`cancel`)return R=t===`askNew`,Q();if(t===`new`)return R=!1,$({type:`start`})}$({type:t,id:n})}P.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`)?.dataset.act;t&&et(t)}),history.scrollRestoration=`manual`,Q();