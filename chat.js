/* 경성의상실 상담 챗봇 — 서버 없이 동작합니다.
   답을 고치시려면 아래 TOPICS 의 ans 부분만 바꾸시면 됩니다. */
(function () {
  'use strict';

  var TEL = '032-773-7766';
  var BOOK = '010-2743-7766';

  /* 세 나라 말을 한 덩어리로 — 사이트 언어 버튼을 누르면 자동으로 바뀝니다 */
  function L(ko, en, zh) {
    return '<span class="ko-t">' + ko + '</span>' +
           '<span class="en-t">' + en + '</span>' +
           '<span class="zh-t">' + zh + '</span>';
  }

  /* ───────── 자주 묻는 질문 ─────────
     kw  : 손님이 이런 낱말을 치면 이 답이 나갑니다
     chip: 버튼에 적히는 짧은 말 (없으면 버튼으로는 안 보이고 검색만 됩니다)
     ans : 답변                                                        */
  var TOPICS = [
    {
      id: 'price',
      kw: ['요금', '가격', '얼마', '값', '비용', '돈', 'price', 'cost', 'how much', 'fee', 'much',
           '价', '价格', '多少钱', '费用', '钱'],
      chip: ['요금이 얼마예요?', 'How much is it?', '价格是多少？'],
      ans: L(
        '의상 대여는 <b>2시간 20,000원</b>, 3시간 30,000원, 1박 2일 50,000원입니다.<br>' +
        '졸업사진 남·여 의상은 소품까지 포함해 39,000원이고요.<br>' +
        '사진은 따로 계산합니다 — 흑백 5,000원 / 컬러 8,000원, 구두는 3,000원입니다.' +
        '<br><a href="guide.html#price">요금표 전체 보기 →</a>',
        'Costume rental is <b>&#8361;20,000 for 2 hours</b>, &#8361;30,000 for 3 hours, &#8361;50,000 overnight.<br>' +
        'The graduation-photo set (costume and props) is &#8361;39,000.<br>' +
        'Photos are charged separately &#8212; &#8361;5,000 black &amp; white, &#8361;8,000 colour. Shoes &#8361;3,000.' +
        '<br><a href="guide.html#price">See the full price list &rarr;</a>',
        '服装租借 <b>2小时 20,000韩元</b>，3小时 30,000韩元，一天一夜 50,000韩元。<br>' +
        '毕业照男女服装（含配饰）39,000韩元。<br>' +
        '照片另计 &#8212; 黑白 5,000韩元 / 彩色 8,000韩元，皮鞋 3,000韩元。' +
        '<br><a href="guide.html#price">查看完整价目 &rarr;</a>')
    },
    {
      id: 'hours',
      kw: ['시간', '영업', '몇시', '언제', '여는', '닫는', '오픈', '휴무', '쉬는', '휴일', '월요일',
           'hour', 'open', 'close', 'closed', 'when', 'time', 'holiday', 'monday',
           '营业', '几点', '时间', '休息', '休息日', '开门', '关门'],
      chip: ['몇 시까지 하나요?', 'Opening hours?', '营业时间？'],
      ans: L(
        '평일은 <b>11:00 – 18:00</b>, 주말과 공휴일은 <b>10:00 – 19:00</b>입니다.<br>' +
        '<b>연중무휴</b>로 문을 엽니다.<br>' +
        '다만 체험에 한 시간쯤 걸리니, 문 닫기 한 시간 전까지는 와 주셔야 합니다.',
        'Weekdays <b>11:00 &ndash; 18:00</b>, weekends and public holidays <b>10:00 &ndash; 19:00</b>.<br>' +
        'We are <b>open every day of the year</b>.<br>' +
        'The experience takes about an hour, so please arrive at least an hour before closing.',
        '平日 <b>11:00 &ndash; 18:00</b>，周末及公休日 <b>10:00 &ndash; 19:00</b>。<br>' +
        '<b>全年无休</b>。<br>' +
        '体验约需一小时，请在打烊前一小时到店。')
    },
    {
      id: 'book',
      kw: ['예약', '전화', '연락', '문의', '카톡', '카카오', '당일', '바로', '워크인',
           'book', 'reserve', 'reservation', 'contact', 'call', 'phone', 'walk',
           '预约', '电话', '联系', '咨询', '当天'],
      chip: ['예약해야 하나요?', 'Do I need to book?', '需要预约吗？'],
      ans: L(
        '예약 없이 오셔도 되지만, <b>미리 연락 주시면 기다리지 않으십니다.</b><br>' +
        '주말과 공휴일에는 손님이 몰려서 예약을 권해 드립니다.<br><br>' +
        '예약 · 문의 <b>' + BOOK + '</b> (카카오톡 · 문자)<br>' +
        '매장 전화 <b>' + TEL + '</b>',
        'You are welcome to walk in, but <b>a quick message ahead saves you the wait</b>.<br>' +
        'Weekends and holidays get busy, so booking is recommended.<br><br>' +
        'Booking &middot; enquiries <b>' + BOOK + '</b> (KakaoTalk &middot; SMS)<br>' +
        'Shop <b>' + TEL + '</b>',
        '不预约也可直接到店，<b>但提前联系可免排队</b>。<br>' +
        '周末及公休日客人较多，建议预约。<br><br>' +
        '预约 &middot; 咨询 <b>' + BOOK + '</b>（KakaoTalk &middot; 短信）<br>' +
        '店内电话 <b>' + TEL + '</b>')
    },
    {
      id: 'way',
      kw: ['위치', '어디', '주소', '오시는', '가는', '찾아', '길', '역', '인천역', '지하철', '전철', '차이나타운',
           'where', 'location', 'address', 'direction', 'station', 'subway', 'metro', 'get there',
           '地址', '在哪', '怎么走', '位置', '车站', '地铁', '中华街'],
      chip: ['어떻게 가나요?', 'How do I get there?', '怎么去？'],
      ans: L(
        '<b>인천광역시 제물포구 차이나타운로44번길 7</b><br><br>' +
        '수도권 전철 <b>1호선 인천역 3번 출구</b>로 나와 한 블록 직진하신 뒤,<br>' +
        '차이나타운 메인로드로 들어서 언덕을 오르시면 우측에 있습니다. 걸어서 5분입니다.' +
        '<br><a href="visit.html">오시는 길 자세히 →</a>',
        '<b>7, Chinatown-ro 44beon-gil, Jemulpo-gu, Incheon</b><br><br>' +
        'Take Line 1 to <b>Incheon Station, Exit 3</b>, walk one block,<br>' +
        'turn into the Chinatown main road and head up the hill &#8212; we are on your right. About 5 minutes on foot.' +
        '<br><a href="visit.html">Full directions &rarr;</a>',
        '<b>仁川广域市济物浦区中华街路44号街 7</b><br><br>' +
        '首都圈电铁 <b>1号线仁川站3号出口</b>，直行一个街区，<br>' +
        '进入中华街主路上坡，本店在右侧。步行约5分钟。' +
        '<br><a href="visit.html">详细交通 &rarr;</a>')
    },
    {
      id: 'park',
      kw: ['주차', '차', '자가용', '주차장', 'park', 'parking', 'car', 'drive',
           '停车', '停车场', '开车'],
      chip: ['주차 되나요?', 'Is there parking?', '可以停车吗？'],
      ans: L(
        '매장에 전용 주차장은 없습니다.<br>' +
        '자가용으로 오시면 <b>차이나타운 공영주차장</b>을 이용해 주세요. 걸어서 금방입니다.',
        'We do not have our own car park.<br>' +
        'If you drive, please use the <b>Chinatown public car park</b> &#8212; a short walk away.',
        '本店没有专用停车场。<br>' +
        '自驾请使用 <b>中华街公营停车场</b>，步行很近。')
    },
    {
      id: 'wear',
      kw: ['의상', '옷', '종류', '어떤', '한복', '교복', '치파오', '한푸', '아이', '어린이', '아기', '커플', '남자', '여자', '사이즈', '치수',
           'costume', 'clothes', 'dress', 'outfit', 'hanbok', 'uniform', 'qipao', 'hanfu', 'kid', 'child', 'size', 'couple',
           '服装', '衣服', '种类', '旗袍', '汉服', '校服', '儿童', '尺码', '情侣'],
      chip: ['어떤 옷이 있나요?', 'What can I wear?', '有哪些服装？'],
      ans: L(
        '개화기 · 경성 시대 의상을 중심으로 <b>1,000벌 넘게</b> 갖추고 있습니다.<br>' +
        '남성 양복과 여성 양장, 옛 교복, 아이 의상, 한푸와 치파오까지 있고요.<br>' +
        '모자 · 가방 · 안경 같은 소품은 요금 안에 들어 있습니다.' +
        '<br><a href="collection.html">보유 의상 보기 →</a>',
        'Over <b>1,000 garments</b>, mostly from the Korean modern era (Gyeongseong).<br>' +
        "Men's suits, women's period dresses, old school uniforms, children's sizes, hanfu and qipao.<br>" +
        'Hats, bags and glasses are included in the price.' +
        '<br><a href="collection.html">Browse the collection &rarr;</a>',
        '以开化期 · 京城时代服装为主，藏衣 <b>逾1,000件</b>。<br>' +
        '男士西装、女士洋装、旧式校服、儿童服装、汉服与旗袍皆备。<br>' +
        '帽子、手袋、眼镜等配饰已含在价格内。' +
        '<br><a href="collection.html">查看服装 &rarr;</a>')
    },
    {
      id: 'photo',
      kw: ['사진', '촬영', '흑백', '인화', '스튜디오', '카메라', '찍',
           'photo', 'photograph', 'shoot', 'studio', 'print', 'picture', 'camera', 'black and white',
           '照片', '拍照', '黑白', '摄影', '冲印', '影棚'],
      chip: ['사진도 찍어 주나요?', 'Do you take photos?', '可以拍照吗？'],
      ans: L(
        '네. 매장 안에 <b>흑백사진관</b>이 있습니다.<br>' +
        '촬영 담당이 포즈를 잡아 드리고 여러 컷을 찍은 뒤, 직접 고르신 사진을 <b>5분 안에 인화</b>해 드립니다.<br>' +
        '흑백 5,000원 / 컬러 8,000원이고, <b>셀프 스튜디오는 무료</b>로 쓰실 수 있습니다.',
        'Yes &#8212; there is a <b>black-and-white photo studio</b> inside the shop.<br>' +
        'Our photographer poses you, takes several frames, and <b>prints your chosen shot within five minutes</b>.<br>' +
        '&#8361;5,000 black &amp; white, &#8361;8,000 colour. The <b>self-service studio is free</b>.',
        '可以。店内设有 <b>黑白照相馆</b>。<br>' +
        '摄影师会指导姿势并拍摄多张，您选定后 <b>5分钟内冲印</b>。<br>' +
        '黑白 5,000韩元 / 彩色 8,000韩元，<b>自助影棚免费</b>使用。')
    },
    {
      id: 'flow',
      kw: ['순서', '과정', '어떻게 하', '처음', '절차', '얼마나 걸', '소요', '걸리',
           'how long', 'process', 'first time', 'what happens', 'step',
           '流程', '怎么体验', '需要多久', '多长时间', '步骤'],
      chip: ['처음인데 어떻게 하나요?', 'What happens on the day?', '体验流程是？'],
      ans: L(
        '어렵지 않습니다. 그냥 오시면 됩니다.<br><br>' +
        '<b>1</b> 직원이 체형과 치수에 맞는 옷을 함께 골라 드립니다<br>' +
        '<b>2</b> 갈아입고 소품과 모자까지 맞춥니다<br>' +
        '<b>3</b> 촬영 담당이 포즈를 잡아 드립니다<br>' +
        '<b>4</b> 고르신 사진을 5분 안에 인화해 드립니다<br>' +
        '<b>5</b> 그 차림 그대로 차이나타운을 걸으시면 됩니다<br><br>' +
        '여기까지 한 시간 남짓, 이후 대여 시간 동안 자유롭게 다니시면 됩니다.',
        'It is simple &#8212; just come in.<br><br>' +
        '<b>1</b> Our staff help you choose a costume that fits<br>' +
        '<b>2</b> You change, and we add props and a hat<br>' +
        '<b>3</b> Our photographer poses you for the shoot<br>' +
        '<b>4</b> Your chosen photo is printed within five minutes<br>' +
        '<b>5</b> You walk out into Chinatown still dressed<br><br>' +
        'All of that takes about an hour; the rest of your rental time is yours.',
        '很简单，直接到店即可。<br><br>' +
        '<b>1</b> 店员协助挑选合身的服装<br>' +
        '<b>2</b> 换装，搭配配饰与帽子<br>' +
        '<b>3</b> 摄影师指导姿势拍摄<br>' +
        '<b>4</b> 选定照片5分钟内冲印<br>' +
        '<b>5</b> 穿着这身衣裳走进中华街<br><br>' +
        '以上约需一小时，其余租借时间自由活动。')
    },
    {
      id: 'shoes',
      kw: ['구두', '신발', '양말', 'shoe', 'shoes', 'footwear', 'sock',
           '鞋', '皮鞋', '袜'],
      chip: null,
      ans: L(
        '구두는 대여 요금에 들어 있지 않고, <b>따로 3,000원</b>입니다.<br>' +
        '신고 오신 신발 그대로 다니셔도 괜찮습니다.',
        'Shoes are not included in the rental &#8212; they are <b>&#8361;3,000 extra</b>.<br>' +
        'You are also welcome to keep your own shoes on.',
        '皮鞋不含在租借费内，<b>另收 3,000韩元</b>。<br>' +
        '也可以穿自己的鞋。')
    },
    {
      id: 'delivery',
      kw: ['택배', '지방', '배송', '보내', '온라인', '구매', '스토어',
           'delivery', 'ship', 'post', 'courier', 'online', 'buy', 'store',
           '快递', '邮寄', '外地', '网购', '网店'],
      chip: null,
      ans: L(
        '지방에 계셔도 <b>택배로 보내 드립니다.</b> 전화나 카카오톡으로 문의해 주세요.<br>' +
        '예약 · 문의 <b>' + BOOK + '</b><br>' +
        '<a href="https://smartstore.naver.com/jbdress" target="_blank" rel="noopener">팝업스토어 둘러보기 →</a>',
        'We also <b>send costumes by courier</b> anywhere in Korea. Please call or message us.<br>' +
        'Booking &middot; enquiries <b>' + BOOK + '</b><br>' +
        '<a href="https://smartstore.naver.com/jbdress" target="_blank" rel="noopener">Visit our online store &rarr;</a>',
        '外地也可 <b>快递寄送</b>。请致电或用KakaoTalk联系。<br>' +
        '预约 &middot; 咨询 <b>' + BOOK + '</b><br>' +
        '<a href="https://smartstore.naver.com/jbdress" target="_blank" rel="noopener">浏览网店 &rarr;</a>')
    },
    {
      id: 'group',
      kw: ['단체', '학교', '회사', '워크샵', '행사', '축제', '방송', '드라마', '화보', '협찬', '웨딩', '패션쇼',
           'group', 'school', 'company', 'event', 'festival', 'broadcast', 'drama', 'shoot', 'wedding', 'film',
           '团体', '学校', '公司', '活动', '庆典', '拍摄', '影视', '婚纱'],
      chip: null,
      ans: L(
        '단체 방문, 행사 · 축제, 방송과 화보 촬영 모두 가능합니다.<br>' +
        '미스터 션샤인 · 암살 · 100일의 거짓말 · 구미호뎐에 의상을 협찬해 왔습니다.<br>' +
        '단체 · 행사 요금은 <b>' + TEL + '</b>로 문의해 주세요.' +
        '<br><a href="about.html#broadcast">방송 협찬 보기 →</a>',
        'We welcome groups, events and festivals, and supply costumes for broadcast and editorial shoots.<br>' +
        'Our costumes have appeared in Mr. Sunshine, Assassination, 100 Days of Lies and Tale of the Nine-Tailed.<br>' +
        'For group and event rates, please call <b>' + TEL + '</b>.' +
        '<br><a href="about.html#broadcast">See our screen work &rarr;</a>',
        '可接待团体、活动与庆典，亦提供影视及画报拍摄服装。<br>' +
        '曾为《阳光先生》《暗杀》《百日的谎言》《九尾狐传》提供服装。<br>' +
        '团体 · 活动价格请致电 <b>' + TEL + '</b> 咨询。' +
        '<br><a href="about.html#broadcast">查看影视合作 &rarr;</a>')
    },
    {
      id: 'lang',
      kw: ['영어', '중국어', '외국인', '통역', '말', 'english', 'chinese', 'foreigner', 'language', 'speak',
           '英语', '中文', '外国人', '语言'],
      chip: null,
      ans: L(
        '한국어 · 영어 · 중국어로 안내해 드립니다.<br>' +
        '이 홈페이지도 위쪽 버튼을 누르시면 말이 바뀝니다.',
        'We can help you in Korean, English and Chinese.<br>' +
        'This website switches languages with the button at the top.',
        '可用韩语、英语、中文接待。<br>' +
        '本网站也可用上方按钮切换语言。')
    }
  ];

  /* ───────── 틀 ───────── */
  var HELLO = L(
    '안녕하세요, <b>경성의상실</b>입니다.<br>궁금하신 것을 눌러 보시거나, 직접 적어 주셔도 됩니다.',
    'Welcome to <b>경성의상실</b>.<br>Tap a question below, or type your own.',
    '欢迎光临 <b>京城衣裳室</b>。<br>可点选下方问题，也可直接输入。');

  var MISS = L(
    '제가 아직 모르는 질문이네요. 사람이 직접 답해 드리겠습니다.<br><br>' +
    '예약 · 문의 <b>' + BOOK + '</b> (카카오톡 · 문자)<br>' +
    '매장 전화 <b>' + TEL + '</b><br><br>' +
    '아니면 아래 질문 중에 눌러 보셔도 됩니다.',
    'I do not know that one yet &#8212; but a person will gladly answer.<br><br>' +
    'Booking &middot; enquiries <b>' + BOOK + '</b> (KakaoTalk &middot; SMS)<br>' +
    'Shop <b>' + TEL + '</b><br><br>' +
    'Or try one of the questions below.',
    '这个问题我还答不上来，请让店员为您解答。<br><br>' +
    '预约 &middot; 咨询 <b>' + BOOK + '</b>（KakaoTalk &middot; 短信）<br>' +
    '店内电话 <b>' + TEL + '</b><br><br>' +
    '也可以点选下方的问题。');

  var box = document.createElement('div');
  box.className = 'gschat';
  box.innerHTML =
    '<button class="gschat-open" type="button" aria-label="문의하기">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5h16v11H9.2L4 20.2V5.5Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="9" cy="11" r="1" fill="currentColor"/><circle cx="12.5" cy="11" r="1" fill="currentColor"/><circle cx="16" cy="11" r="1" fill="currentColor"/></svg>' +
      '<span class="gschat-open-t">' + L('문의', 'Ask us', '咨询') + '</span>' +
    '</button>' +
    '<section class="gschat-panel" hidden aria-label="경성의상실 문의">' +
      '<header class="gschat-top">' +
        '<span class="gschat-name">' + L('경성의상실 문의', '경성의상실 &mdash; Ask us', '京城衣裳室 咨询') + '</span>' +
        '<button class="gschat-x" type="button" aria-label="닫기">&times;</button>' +
      '</header>' +
      '<div class="gschat-log" role="log" aria-live="polite"></div>' +
      '<div class="gschat-chips"></div>' +
      '<form class="gschat-form">' +
        '<input class="gschat-in" type="text" autocomplete="off" ' +
          'placeholder="궁금한 점을 적어 주세요">' +
        '<button class="gschat-send" type="submit" aria-label="보내기">' +
          '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.6 20.4 21 12 3.6 3.6 3.5 10.2 15 12 3.5 13.8Z" fill="currentColor"/></svg>' +
        '</button>' +
      '</form>' +
    '</section>';
  document.body.appendChild(box);

  var opener = box.querySelector('.gschat-open');
  var panel  = box.querySelector('.gschat-panel');
  var log    = box.querySelector('.gschat-log');
  var chips  = box.querySelector('.gschat-chips');
  var form   = box.querySelector('.gschat-form');
  var input  = box.querySelector('.gschat-in');

  var PLACE = { ko: '궁금한 점을 적어 주세요',
                en: 'Type your question',
                zh: '请输入您的问题' };

  function lang() {
    var v = document.documentElement.getAttribute('lang') || 'ko';
    return PLACE[v] ? v : 'ko';
  }
  function syncLang() { input.placeholder = PLACE[lang()]; }
  syncLang();
  if (window.MutationObserver) {
    new MutationObserver(syncLang)
      .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  function say(html, who) {
    var p = document.createElement('div');
    p.className = 'gschat-msg gschat-' + who;
    p.innerHTML = html;
    log.appendChild(p);
    log.scrollTop = log.scrollHeight;
    return p;
  }

  function askLater(html) {              /* 잠깐 뜸을 들였다 답합니다 */
    var dots = say('<span class="gschat-dots"><i></i><i></i><i></i></span>', 'bot');
    setTimeout(function () { dots.innerHTML = html; log.scrollTop = log.scrollHeight; }, 420);
  }

  function drawChips() {
    chips.innerHTML = '';
    for (var i = 0; i < TOPICS.length; i++) {
      var t = TOPICS[i];
      if (!t.chip) continue;
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'gschat-chip';
      b.innerHTML = L(t.chip[0], t.chip[1], t.chip[2]);
      b.setAttribute('data-id', t.id);
      chips.appendChild(b);
    }
  }

  function find(text) {
    var q = text.toLowerCase().replace(/\s+/g, '');
    var best = null, score = 0;
    for (var i = 0; i < TOPICS.length; i++) {
      var s = 0, kw = TOPICS[i].kw;
      for (var j = 0; j < kw.length; j++) {
        var k = kw[j].toLowerCase().replace(/\s+/g, '');
        if (k && q.indexOf(k) >= 0) s += k.length;
      }
      if (s > score) { score = s; best = TOPICS[i]; }
    }
    return best;
  }

  function send(text) {
    text = (text || '').trim();
    if (!text) return;
    say(text.replace(/[<>&]/g, function (c) {
      return { '<': '&lt;', '>': '&gt;', '&': '&amp;' }[c];
    }), 'me');
    var hit = find(text);
    askLater(hit ? hit.ans : MISS);
  }

  chips.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.gschat-chip') : null;
    if (!b) return;
    var id = b.getAttribute('data-id');
    for (var i = 0; i < TOPICS.length; i++) {
      if (TOPICS[i].id === id) {
        say(b.innerHTML, 'me');
        askLater(TOPICS[i].ans);
        return;
      }
    }
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    send(input.value);
    input.value = '';
  });

  var started = false;
  function open() {
    panel.hidden = false;
    box.classList.add('is-open');
    opener.setAttribute('aria-expanded', 'true');
    if (!started) { started = true; say(HELLO, 'bot'); drawChips(); }
    setTimeout(function () { input.focus(); }, 60);
  }
  function close() {
    panel.hidden = true;
    box.classList.remove('is-open');
    opener.setAttribute('aria-expanded', 'false');
    opener.focus();
  }
  opener.setAttribute('aria-expanded', 'false');
  opener.addEventListener('click', function () { panel.hidden ? open() : close(); });
  box.querySelector('.gschat-x').addEventListener('click', close);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) close();
  });
})();
