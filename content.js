/* minchanjazz.com — content that changes often.
   Every text field has an English (en) and a Korean (ko) version. Keep both in sync.
   To add a show: copy one object in `shows`, change the fields (including `date`, YYYY-MM-DD), done.
   Shows are sorted by `date`; past dates hide themselves, and the nearest one becomes "Next show" and fills the homepage Next up box.
   To add a video: copy one object in `videos`; set featured: true on the three that should show on the homepage. */
window.CONTENT = {
  email: "minchan1016@gmail.com",
  cal: "https://cal.com/minchanjazz",
  instagram: "https://www.instagram.com/minchan_jazz/",
  handle: "@minchan_jazz",

  /* Lesson reviews for lessons.html ("학생들의 말"). Korean only. Shown when there is at least one (max 5).
     Only reviews whose writer ticked the publish box, or whose writer agreed to publication directly with the site owner (note the date and how it was confirmed here). Never add the contact field. Do not reword: only cut, marking cuts with "…".
     A review can be one quote (text) or a before/after pair (before, after). `full` = the whole answers, word for word, shown when the reader taps "전체 후기 보기".
     Example: { name: "김민준", role: "드러머", text: "..." } */
  reviews: [
    {"name": "송하연", "role": "드러머 · 프로 재즈 드러머 · 한양대학교 실용음악과 졸업", "before": "솔직히 레슨을 받기전에는 오히려 고민보다 자만하는 마음이 더 컸습니다.", "after": "… 이 과정들은 지루해 보이지만 인내심을 가지고 하다보면 드럼을 치는 행위 자체에서 오는, '느린 즐거움' 이 생기는 것을 경험하게 됩니다.", "full": [{"q": "처음 레슨을 찾아왔을 때 무엇을 기대했나요? 그때 어떤 고민이 있었나요?", "a": "솔직히 레슨을 받기전에는 오히려 고민보다 자만하는 마음이 더 컸습니다. 김민찬 선생님의 공연은 레슨을 받기전부터 이미 따라다니면서 보곤 했었는데, \"저런 연주는 어떻게 하는거지? \" 하는 호기심에 레슨을 찾아갔습니다."}, {"q": "레슨 뒤에 무엇이 달라졌나요?", "a": "앞서 말했던 것처럼 저는 왜 자만했을까요? 그 이유는 제가 '무엇을 치는지' 에만 천착하던 학생이었기 때문입니다. 어려워 보이는 필인 들을 막힘없이 치니까 자만했던 거죠. 이렇듯 무지하면 오만해집니다.\n\n그렇다면 저는 왜 무엇을 치는지에만 온 신경을 쏟았을까요? 제 목적은 자아를 증명하는 것이기 때문이었습니다. 그래서 어떻게 연주했을까요? 곡, 함께하는 뮤지션, 공간, 그리고 관객이 주는 에너지와 연결되기를 거부하고 제가 멋있다고 생각하는 패턴들을 쏟아내는 연주를 했습니다. 다음 필인을 어떤걸 연주하지 생각하는 동안 이미 몸에 힘은 잔뜩 들어가고, 세게 연주하지만 전달이 안되고, 앙상블은 저로 인해 방해 받았습니다.\n\n이렇듯 '왜 연주하는지' 는 내가 '어떻게 연주하는지' 에 큰 영향을 줍니다. 그러나 이 중에서도 가장 큰 문제는 제가 스스로 이렇다는 것을 인지를 못했다는 것입니다. (만약 제가 이 시기에 좋은 선생님을 만나지 못했다면 제 음악은 여전히 왜곡된 방향으로 가고 있었을 것입니다.)\n\n이렇게 스스로 어떤 상태인지도 모르고 오만했던 저에게 김민찬 선생님은 '왜 이 음악을 연주하는지' 를 질문하셨습니다. 그 이유를 직접 알려주거나 하진 않으셨습니다. 직접 생각해보고 찾도록 인내심을 가지고 저를 대해주셨습니다.\n그렇다고 해서 레슨이 지나치게 철학적이거나 추상적으로 진행되진 않았습니다. 레슨의 대부분의 시간동안은 기초적인 교재들을 깊게 만나게 되는데, 이 과정들은 지루해 보이지만 인내심을 가지고 하다보면 드럼을 치는 행위 자체에서 오는, '느린 즐거움' 이 생기는 것을 경험하게 됩니다. (지금 돌이키면 이 '느린 즐거움' 이 저에게는 '왜 연주하는지' 의 중요한 일부가 된 것 같습니다.) 또한 이때 연습했던 교재들은 지금도 제 연습 루틴의 대부분을 차지합니다.\n\n김민찬 선생님과의 레슨에서 다루는 테크닉은 특정 필인이나 솔로 프레이즈를 연주하는 것과는 엄연히 다릅니다. 여기서 다루는 테크닉은 내 몸을 릴렉스 시키고, 거기서 나오는 나만의 가장 자연스러운 소리로 드럼을 충분히 울려주면서도 다른 악기들을 충분히 듣고 반응할수 있는 근육을 키우는 테크닉입니다."}, {"q": "어떤 사람에게 이 레슨을 권하고 싶나요?", "a": "위에 제가 말했던 문제들을 가지고 있는 분들이라면 누구나,\n특히,\n1. 연주 할 때 어떤 노트를 칠지를 미리 생각한다.\n2. 연주 할 때 몸의 릴렉스가 깨지고, 다른 연주자들의 소리가 들리지 않는다.\n\n여기에 해당하시는 분들은 자신있게 권해드리고 싶습니다."}]},
    {"name": "이한찬", "role": "드러머 · 단국대학교 뉴뮤직과 3학년", "before": "… 선생님의 음악과 생각을 다른 사람에게 전달하는 힘과 방법에 엄청 대단함을 느꼈습니다.", "after": "지금까지 드럼을 잘 치고 싶은 사람에서 재즈를 잘하고 싶은 사람이 되었고, 더 나은 재즈 아티스트로서 나아가고 있습니다.", "full": [{"q": "처음 레슨을 찾아왔을 때 무엇을 기대했나요? 그때 어떤 고민이 있었나요?", "a": "김민찬 선생님을 처음 뵈었을 때의 기억이 먼저 납니다.\n학교가 아닌 다른 곳에서 만나게 되었는데, 그때 선생님의 음악과 생각을 다른 사람에게 전달하는 힘과 방법에 엄청 대단함을 느꼈습니다.\n그리고 그 방법에 대해서 배우고 싶다고 생각했습니다."}, {"q": "레슨 뒤에 무엇이 달라졌나요?", "a": "제가 어떠한 방식으로 재즈를 대하고, 이해하고, 느껴야 하는지에 대한 생각과 메커니즘이 많이 달라졌습니다.\n지금까지 드럼을 잘 치고 싶은 사람에서 재즈를 잘하고 싶은 사람이 되었고, 더 나은 재즈 아티스트로서 나아가고 있습니다.\n그래서 선생님이 스스로에게 자주 하시는 말씀 중 ”I want a better“ 이 생각 납니다."}, {"q": "어떤 사람에게 이 레슨을 권하고 싶나요?", "a": "재즈를 하시는 분들이라면 누구나"}]},
    { name: "주현우", role: "드러머 · 서울예술대학교 실용음악과 3학년",
      before: "항상 음악이 아닌 드럼만 치는 것 같은 느낌이 들고 … 연주에 대한 확신이 전혀 없었습니다",
      after: "레슨 후에 어느 순간 제 연주에 확신이 생기고 소리에 대한 기준이 생겼습니다",
      full: [
        { q: "처음 레슨을 찾아왔을 때 무엇을 기대했나요? 그때 어떤 고민이 있었나요?", a: "항상 음악이 아닌 드럼만 치는 것 같은 느낌이 들고 테크닉과 릭 위주로만 음악을 접근하는 것 같고 연주에 대한 확신이 전혀 없었습니다 제 소리를 제대로 듣지 못하고 랭귀지에만 포커스가 맞춰져 있었습니다. 선생님께 음악을 배우길 기대하고 찾아 갔습니다" },
        { q: "레슨 뒤에 무엇이 달라졌나요?", a: "레슨 후에 어느 순간 제 연주에 확신이 생기고 소리에 대한 기준이 생겼습니다 좋은 소리를 만드는 법을 배우고 소리를 듣는 법을 배우니 제가 의식하지 않아도 연주할 때 소리가 바뀌고 기준점이 생기고 연주가 자연스럽게 바뀌는 것을 경험했습니다. 다른 연주자와 호흡하는 법 , 음악을 만드는 법을 넘어 사람들과 소통하는 법 뮤지션으로 살아가는 법까지 배우고 있습니다." },
        { q: "어떤 사람에게 이 레슨을 권하고 싶나요?", a: "음악을 정말 제대로 공부해보고 싶고 음악 안에 있는 것을 느끼고 싶으신 분 자신의 연주에 확신이 없으신 분 앞으로 어떻게 나아가야할지 막막하신 분들에게 레슨을 권하고 싶습니다." }
      ] }
  ],

  /* Ensemble lesson reviews, shown inside the 앙상블 레슨 section. Same rules as `reviews`. */
  ensembleReviews: [
    {"name": "곽재민", "role": "베이스 · 서울예술대학교 2학년", "before": "베이스 연주자로서의 마인드셋", "after": "상대방의 소리를 마음으로 듣는 느낌이 들게 되었다. 사람들을 진심으로 존중하는 방법을 알게 되었다.", "full": [{"q": "레슨 전에 합주하면서 어떤 고민이 있었나요?", "a": "베이스 연주자로서의 마인드셋"}, {"q": "레슨 뒤에 듣는 방식이나 소통하는 방식이 어떻게 달라졌나요?", "a": "상대방의 소리를 마음으로 듣는 느낌이 들게 되었다.\n사람들을 진심으로 존중하는 방법을 알게 되었다."}, {"q": "어떤 팀에게 이 레슨을 권하고 싶나요?", "a": "모든 성장하고 싶어 하는 어린 음악가들"}, {"q": "기억나는 순간 하나를 적어 주세요.", "a": "처음으로 음악 안에서 사람들의 마음이 느껴질 때"}]},
    {"name": "이도현", "role": "피아노 · 동아방송대학교 3학년", "before": "뭔가 어떤 식으로 연습해야 좋은 스윙필과 아티큘레이션을 가질 수 있는지, 진실된 연주를 할 수 있는지에 대한 고민이 많았습니다", "after": "그에 따라 가지고있었던 고민들도 점점 해결이 되어가고 있습니다!", "full": [{"q": "레슨 전에 합주하면서 어떤 고민이 있었나요?", "a": "뭔가 어떤 식으로 연습해야 좋은 스윙필과 아티큘레이션을 가질 수 있는지, 진실된 연주를 할 수 있는지에 대한 고민이 많았습니다"}, {"q": "레슨 뒤에 듣는 방식이나 소통하는 방식이 어떻게 달라졌나요?", "a": "민찬 선생님과 같이 음악을 듣고 노래하고, 또 그 음악속에있는 즐거움, 사운드를 따라가는 과정을 밟으면서 음악속에 있는 소리의 본질을 따라가는데에 집중하게 되었습니다. 그에 따라 가지고있었던 고민들도 점점 해결이 되어가고 있습니다!"}, {"q": "어떤 팀에게 이 레슨을 권하고 싶나요?", "a": "재즈를 정말 너무나 좋아하는데 다가가는 법을 잘 모르겠고 자기 소리에 확신이 잘 없으신 분들에게 너무 추천합니다"}, {"q": "기억나는 순간 하나를 적어 주세요.", "a": "민찬쌤이 스탠다드곡을 노래하시던게 기억에 남습니다...!! 그때 스윙은 정말 악기불문 모두가 노래해야 한다는걸 크게 느꼈습니다"}]},
    {"name": "이소미", "role": "피아노 · 한양대학교 실용음악학과 4학년", "before": "합주할 때 다른 악기를 어떻게 듣고 반응해야 하는지, 인트로/아웃트로를 어떻게 구성해야 하는지도 고민이였고, 연주할 수 있는 레퍼토리가 부족한 점도 아쉬웠다.", "after": "… 내 연주만 신경 쓰기보다 각 악기가 어떤 연주를 하고 있는지 들으면서, 앙상블은 함께 만들어가는 것이라는 점을 더 의식하게 되었다.", "full": [{"q": "레슨 전에 합주하면서 어떤 고민이 있었나요?", "a": "합주할 때 다른 악기를 어떻게 듣고 반응해야 하는지, 인트로/아웃트로를 어떻게 구성해야 하는지도 고민이였고, 연주할 수 있는 레퍼토리가 부족한 점도 아쉬웠다."}, {"q": "레슨 뒤에 듣는 방식이나 소통하는 방식이 어떻게 달라졌나요?", "a": "연주할때도 그렇고 음악 들을때도 피아노 위주로 들었는데, 다른 악기들의 소리에도 집중할 수 있게 되었다. 내 연주만 신경 쓰기보다 각 악기가 어떤 연주를 하고 있는지 들으면서, 앙상블은 함께 만들어가는 것이라는 점을 더 의식하게 되었다."}, {"q": "어떤 팀에게 이 레슨을 권하고 싶나요?", "a": "서로의 소리를 듣고 소통하는 방법이 고민인 팀"}]}
  ],

  shows: [
    {
      date: "2026-12-12", day: "12", when: { en: "Dec 2026", ko: "2026년 12월" },
      title: { en: "Sound Dog Jazz Club, Seoul", ko: "Sound Dog Jazz Club, 서울" },
      desc: { en: "Minchan Kim Trio live in Seoul. 8 PM.", ko: "김민찬 트리오 서울 공연. 오후 8시." },
      chips: [{ en: "Seoul", ko: "서울" }, { en: "Trio", ko: "트리오" }],
      link: "https://www.instagram.com/minchan_jazz/", linkLabel: { en: "Details", ko: "자세히" }, ghost: true
    },
    {
      date: "2026-12-26", day: "26", when: { en: "Dec 2026", ko: "2026년 12월" },
      title: { en: "Bard Chamber House, Gongju", ko: "바드 챔버하우스, 공주" },
      desc: { en: "Minchan Kim Trio live in Gongju. 5 PM.", ko: "김민찬 트리오 공주 공연. 오후 5시." },
      chips: [{ en: "Gongju", ko: "공주" }, { en: "Trio", ko: "트리오" }],
      link: "https://naver.me/IMZfe8en", linkLabel: { en: "Details", ko: "자세히" }, ghost: true
    }
  ],

  past: [
    { en: "Jazzkeller, Frankfurt · Oct 2026", ko: "Jazzkeller, 프랑크푸르트 · 2026년 10월" },
    { en: "Fat Cat Jazz Club, Ulaanbaatar · tour & masterclass, Aug 2026", ko: "Fat Cat Jazz Club, 울란바토르 · 투어와 마스터클래스, 2026년 8월" },
    { en: "Jeju Island · Jul 2026", ko: "제주 · 2026년 7월" },
    { en: "Spain tour · Jun 2026", ko: "스페인 투어 · 2026년 6월" },
    { en: "Minchan Kim Quartet Korea tour · with Tony Lakatos, Ilan Eisenzweig & Kim Daeho, May 2026", ko: "김민찬 쿼텟 한국 투어 · Tony Lakatos, Ilan Eisenzweig, 김대호와 함께, 2026년 5월" },
    { en: "Smalls, New York · Jesse Davis Quartet, Mar 2026", ko: "Smalls, 뉴욕 · Jesse Davis Quartet, 2026년 3월" },
    { en: "Mezzrow, New York · Anthony Wonsey Quartet", ko: "Mezzrow, 뉴욕 · Anthony Wonsey Quartet" },
    { en: "Marians Jazzroom, Bern", ko: "Marians Jazzroom, 베른" },
    { en: "Jarasum Jazz Festival", ko: "자라섬 재즈 페스티벌" },
    { en: "Munrae Jazz Festival, Seoul", ko: "문래 재즈 페스티벌, 서울" },
    { en: "Hermann's Jazz Festival, Victoria BC · Daniel Ko Trio", ko: "Hermann's Jazz Festival, 캐나다 빅토리아 · Daniel Ko Trio" },
    { en: "EBS Space, Seoul · Jesse Davis Quartet", ko: "EBS 스페이스 공감 · Jesse Davis Quartet" },
    { en: "Russia tour", ko: "러시아 투어" }
  ],

  videos: [
    { featured: true, grad: "g1", id: "Y3B39UOVnek", year: "",
      title: { en: "Minchan Kim Trio with Tony Lakatos", ko: "Minchan Kim Trio with Tony Lakatos" },
      desc: { en: "Minchan Kim Trio live with Hungarian saxophonist Tony Lakatos at CJ AZIT, Seoul. An international stage bringing together New York, Seoul and Europe.", ko: "서울 CJ AZIT 공연장에서 헝가리 색소포니스트 Tony Lakatos와 함께한 김민찬 트리오 라이브. 뉴욕, 서울, 유럽이 함께한 인터내셔널 무대." } },
    { featured: true, grad: "g1", id: "p9S0IkI3BvQ", year: "2025",
      title: { en: "Jesse Davis Quartet with Antonio Hart, Jazz Forum, Tarrytown", ko: "Jesse Davis Quartet with Antonio Hart, Jazz Forum, 태리타운" },
      desc: { en: "\"Minority\" (Gigi Gryce). Live in New York with alto saxophonists Jesse Davis and Antonio Hart: two altos, one rhythm section, no set list. February 2025.", ko: "\"Minority\"(Gigi Gryce). 뉴욕에서 알토 색소포니스트 Jesse Davis, Antonio Hart와 함께한 라이브 연주. 알토 색소폰 둘, 리듬 섹션 하나, 세트리스트 없음. 2025년 2월." } },
    { featured: false, grad: "g2", id: "-IXNskx_lUs", year: "",
      title: { en: "Tony Lakatos Quartet, \"Broadway\"", ko: "Tony Lakatos Quartet, \"Broadway\"" },
      desc: { en: "With Hungarian saxophonist Tony Lakatos, one of the European masters I keep coming back to.", ko: "헝가리 색소포니스트 Tony Lakatos와 함께. 제가 계속 돌아가게 되는 유럽의 거장 중 한 사람입니다." } },
    { featured: true, grad: "g3", id: "fyL90PFDfqc", year: "",
      title: { en: "Kenny Washington Quartet, live at Birdland Neuburg", ko: "Kenny Washington Quartet, Birdland Neuburg 라이브" },
      desc: { en: "A full set with vocalist Kenny Washington at Birdland Neuburg, one of the oldest jazz clubs in Germany.", ko: "독일에서 가장 오래된 재즈클럽 중 하나인 Birdland Neuburg에서 보컬리스트 Kenny Washington과 함께한 풀 세트." } },
    { featured: false, grad: "g4", id: "4yz0rK8hI_U", year: "",
      title: { en: "Anthony Wonsey Trio with Kenny Washington, Meyhouse Jazz", ko: "Anthony Wonsey Trio with Kenny Washington, Meyhouse Jazz" },
      desc: { en: "Live stream from Meyhouse Jazz, with pianist Anthony Wonsey.", ko: "피아니스트 Anthony Wonsey와 함께한 Meyhouse Jazz 라이브 스트림." } },
    { featured: false, grad: "g5", id: "rpgCX3N0ooE", year: "",
      title: { en: "Jesse Davis Quartet, live stream from Birdland Hamburg", ko: "Jesse Davis Quartet, Birdland Hamburg 라이브 스트림" },
      desc: { en: "A full night with Jesse in Hamburg.", ko: "함부르크에서 제시와 함께한 하룻밤 전체." } },
    { featured: false, grad: "g1", id: "YJYpv4NQi5A", year: "2022",
      title: { en: "Gaël Horellou Quartet, \"The More I See You\", Jazz Ivry", ko: "Gaël Horellou Quartet, \"The More I See You\", Jazz Ivry" },
      desc: { en: "With French saxophonist Gaël Horellou, near Paris. March 2022.", ko: "프랑스 색소포니스트 Gaël Horellou와 파리 근교에서. 2022년 3월." } },
    { featured: false, grad: "g2", id: "PWFCNBTw7P8", year: "",
      title: { en: "\"Minor Swing\" / \"Giant Steps\" with Steve Carrington & Billy Edwards", ko: "\"Minor Swing\" / \"Giant Steps\" with Steve Carrington & Billy Edwards" },
      desc: { en: "Tenor sax Steve Carrington, bass Billy Edwards.", ko: "테너 색소폰 Steve Carrington, 베이스 Billy Edwards." } }
  ],

  press: [
    { year: "2019", url: "https://rooftoponthehanok.com/2019/11/06/interview-with-minchan-kim/",
      title: { en: "An Interview with Minchan Kim", ko: "김민찬 인터뷰" },
      outlet: { en: "Rooftop on the Hanok · on growing up in Daejeon, Kyunghee, and playing a hundred cities", ko: "Rooftop on the Hanok · 대전에서 자란 시절, 경희대, 그리고 백여 도시의 무대에 관하여" } },
    { year: "2017", url: "https://www.discogs.com/release/14529088-Jesse-Davis-Soul-Searchin-Live-In-Seoul",
      title: { en: "Jesse Davis, Soul Searchin': Live in Seoul", ko: "Jesse Davis, 《Soul Searchin': Live in Seoul》" },
      outlet: { en: "Nagel Heyer Records · recorded live at EBS Space, Seoul · drums", ko: "Nagel Heyer Records · 서울 EBS 스페이스 라이브 녹음 · 드럼" } }
  ],

  /* Photos for the press page. credit = photographer, when known. */
  photos: [
    { src: "img/portrait-smile.jpg", alt: "Minchan Kim, portrait", credit: "Garam" },
    { src: "img/portrait-ride.jpg", alt: "Minchan Kim holding a ride cymbal", credit: "Garam" },
    { src: "img/portrait-snare.jpg", alt: "Minchan Kim with a snare drum", credit: "Garam" },
    { src: "img/profile-standing.jpg", alt: "Minchan Kim in profile, snare in hand", credit: "Steven Gargadennec" },
    { src: "img/live-color.jpg", alt: "Minchan Kim live, blue stage", credit: "Ph. Polo", wide: true },
    { src: "img/live-bw-carreau.jpg", alt: "Minchan Kim live, black and white", credit: "Jean-François Carreau" },
    { src: "img/live-bw-kit.jpg", alt: "Minchan Kim at the kit", credit: "Adam Z", wide: true },
    { src: "img/live-bw-1.jpg", alt: "Minchan Kim live, stick raised", credit: "", wide: true },
    { src: "img/cymbal-hands.jpg", alt: "Hands on a cymbal", credit: "Garam" }
  ],

  /* Partners & endorsements. status: "endorsed" | "using" | "recommend". link/code are optional (affiliate or special links go here). */
  partners: [
    { status: "endorsed", since: "", link: "http://www.soundzaid.com/", code: "", img: "img/soundzaid-iem.jpg",
      cat: { en: "In-ear monitors", ko: "인이어 모니터" },
      name: { en: "SOUNDZAID", ko: "사운즈에이드 (SOUNDZAID)" },
      what: { en: "My custom in-ears, and my longtime official supporter.", ko: "제 전용 이어폰을 만들어 주는, 오랜 공식 후원자입니다." },
      why: { en: "On stage the most important thing is hearing each other exactly. SOUNDZAID builds the fine, detailed monitor sound that musicians rely on on stage, and my own custom in-ears come from them. They have supported me for a long time, and I am proud to call them my official partner.", ko: "무대 위에서 가장 중요한 것은 서로의 소리를 정확하게 듣는 일입니다. 사운즈에이드는 뮤지션들이 무대에서 사용하는 섬세하고 세밀한 모니터 사운드를 제공하는 곳이고, 제 전용 이어폰도 이곳에서 만들어졌습니다. 오랜 시간 변함없이 저를 후원해 주신 공식 파트너입니다." } },
    { status: "endorsed", since: "2026", link: "https://m.smartstore.naver.com/colorsdrumco", code: "", img: "img/colors-drum-logo.png",
      cat: { en: "Drumsticks", ko: "드럼스틱" },
      name: { en: "Colors Drum Co.", ko: "Colors Drum Co." },
      what: { en: "The sticks in my bag since this year.", ko: "올해부터 가방에 들어 있는 스틱입니다." },
      why: { en: "A stick has to disappear in my hand. Balance before weight, a tip that gives a clear ride sound at low volume, and consistency from pair to pair. The company reached out after following my work for a while and asked what I actually play. That is how I like to start.", ko: "스틱은 손에서 사라져야 합니다. 무게보다 균형, 작은 볼륨에서도 라이드 소리가 또렷한 팁, 그리고 짝마다 같은 품질. 이 회사는 제 연주를 한동안 지켜본 뒤 연락해서 제가 실제로 뭘 쓰는지부터 물었습니다. 저는 그렇게 시작하는 관계가 좋습니다." } },
    { status: "recommend", since: "2026", link: "https://www.withminlim.com", code: "", img: "img/minlim-coaching.jpg",
      cat: { en: "Coaching", ko: "코칭" },
      name: { en: "Min Lim Coaching", ko: "Min Lim Coaching" },
      what: { en: "Executive and life coaching for people who build things, in Korean and English. Min is my coach.", ko: "무언가를 만드는 사람들을 위한 코칭. 한국어와 영어로 진행합니다. 제 코치입니다." },
      why: { en: "Musicians get lessons for their hands and nothing for the rest. In a few months with Min I stopped waiting for one person to open the next door and started building the doors myself: this website, new music, a book. If you think too much before you play, or before you ask, talk to her.", ko: "뮤지션은 손을 위한 레슨은 받아도 나머지를 위한 레슨은 받지 않습니다. 민과 몇 달을 보내면서, 누군가 다음 문을 열어 주길 기다리는 대신 제가 문을 만들기 시작했습니다. 이 웹사이트, 새 음악, 책이 그 결과입니다. 연주하기 전에, 혹은 부탁하기 전에 생각이 너무 많다면 민과 이야기해 보세요." } }
  ],

  works: [
    { swatch: "linear-gradient(90deg,var(--lime),var(--green),var(--sky))", link: "#notify",
      eyebrow: { en: "In the studio", ko: "스튜디오에서" },
      title: { en: "New music, written on the road", ko: "길 위에서 쓴 새 음악" },
      desc: { en: "Pieces I sketched in New York and Mongolia, now being recorded as singles on the way to a first album under my own name.", ko: "뉴욕과 몽골에서 스케치한 곡들을 싱글로 녹음하고 있습니다. 제 이름을 건 첫 앨범으로 가는 길입니다." },
      btn: { en: "Hear it first", ko: "가장 먼저 듣기" } },
    { swatch: "linear-gradient(90deg,var(--mustard),var(--orange),var(--red))", link: "#notify",
      eyebrow: { en: "Book, in progress", ko: "책, 집필 중" },
      title: { en: "What do you think jazz is?", ko: "재즈가 뭐라고 생각하시나요?" },
      desc: { en: "A book for people who have never listened to jazz, built from weekly conversations about the stages, teachers and stories behind my twenty years of playing.", ko: "재즈를 한 번도 들어본 적 없는 사람들을 위한 책입니다. 지난 스무 해의 무대와 스승, 이야기를 매주 대화로 풀어 엮고 있습니다." },
      btn: { en: "Get notified", ko: "소식 받기" } },
    { swatch: "linear-gradient(90deg,var(--red),#4A3E3C,var(--teal))", link: "https://www.discogs.com/release/14529088-Jesse-Davis-Soul-Searchin-Live-In-Seoul", external: true,
      eyebrow: { en: "Discography", ko: "디스코그래피" },
      title: { en: "Jesse Davis, <em>Soul Searchin': Live in Seoul</em>", ko: "Jesse Davis, 《Soul Searchin': Live in Seoul》" },
      desc: { en: "Nagel Heyer Records, 2017. Recorded live at EBS Space, Seoul, with Jesse Davis (alto sax), Paul Kirby (piano) and Martin Zenker (bass). A recording with saxophonist Daniel Ko and more sideman dates are being catalogued.", ko: "Nagel Heyer Records, 2017. 서울 EBS 스페이스 라이브 녹음. Jesse Davis(알토 색소폰), Paul Kirby(피아노), Martin Zenker(베이스). 색소포니스트 Daniel Ko와의 녹음을 비롯한 사이드맨 음반을 정리하고 있습니다." },
      btn: { en: "Release details", ko: "음반 정보" } }
  ]
};
