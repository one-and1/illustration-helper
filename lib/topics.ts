export type TopicLink = {
    label: string;
    url: string;
  };
  
  export type Topic = {
    id: string;
    name: string;
    category: string;
    description: string;
    links: TopicLink[];
  };
  
  export const topics: Topic[] = [
    {
      id: "balloon",
      name: "풍선",
      category: "사물",
      description: "파티, 축하, 기념일 분위기에 자주 쓰이는 대표 소품입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=balloon+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=balloon%20illustration" },
      ],
    },
    {
      id: "clock",
      name: "시계",
      category: "사물",
      description: "원형 구조와 숫자 배치 연습에 좋은 기본 일러스트 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=clock+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=clock%20illustration" },
      ],
    },
    {
      id: "gift-box",
      name: "선물상자",
      category: "사물",
      description: "리본과 박스 형태를 함께 연습하기 좋은 축하용 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=gift+box+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=gift%20box%20illustration" },
      ],
    },
    {
      id: "star",
      name: "별",
      category: "사물",
      description: "배경 장식, 아이콘, 어린이 감성 표현에 자주 쓰이는 기본 형태입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=star+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=star%20illustration" },
      ],
    },
    {
      id: "moon",
      name: "달",
      category: "사물",
      description: "밤하늘, 감성 배경, 수면 테마와 잘 어울리는 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=moon+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=moon%20illustration" },
      ],
    },
    {
      id: "heart",
      name: "하트",
      category: "사물",
      description: "사랑, 감사, 축하 메시지와 함께 쓰기 좋은 상징형 소품입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=heart+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=heart%20illustration" },
      ],
    },
    {
      id: "ribbon",
      name: "리본",
      category: "사물",
      description: "포장, 선물, 장식 요소로 활용도가 높은 기본 소품입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=ribbon+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=ribbon%20illustration" },
      ],
    },
    {
      id: "candle",
      name: "초",
      category: "사물",
      description: "생일, 기념일, 따뜻한 분위기를 표현할 때 잘 어울리는 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=candle+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=candle%20illustration" },
      ],
    },
    {
      id: "book",
      name: "책",
      category: "사물",
      description: "학습, 독서, 기록 테마에 자주 쓰이는 기본 아이템입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=book+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=book%20illustration" },
      ],
    },
    {
      id: "letter",
      name: "편지",
      category: "사물",
      description: "감사, 고백, 이벤트 카드 분위기를 내기 좋은 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=letter+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=letter%20illustration" },
      ],
    },
  
    {
      id: "umbrella",
      name: "우산",
      category: "생활소품",
      description: "비, 날씨, 계절감 표현에 자주 활용되는 기본 소품입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=umbrella+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=umbrella%20illustration" },
      ],
    },
    {
      id: "glasses",
      name: "안경",
      category: "생활소품",
      description: "작은 소품이지만 형태감과 캐릭터 포인트 표현에 좋습니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=glasses+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=glasses%20illustration" },
      ],
    },
    {
      id: "mug",
      name: "머그컵",
      category: "생활소품",
      description: "홈카페, 일상, 따뜻한 감성 표현에 잘 어울리는 아이템입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=mug+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=mug%20illustration" },
      ],
    },
    {
      id: "bag",
      name: "가방",
      category: "생활소품",
      description: "패션, 외출, 학교 또는 일상 테마와 잘 맞는 소품입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=bag+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=bag%20illustration" },
      ],
    },
    {
      id: "camera",
      name: "카메라",
      category: "생활소품",
      description: "여행, 기록, 감성 스냅 분위기에 잘 어울리는 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=camera+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=camera%20illustration" },
      ],
    },
    {
      id: "headphones",
      name: "헤드폰",
      category: "생활소품",
      description: "음악, 취미, 집중 테마에서 자주 활용되는 아이템입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=headphones+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=headphones%20illustration" },
      ],
    },
    {
      id: "laptop",
      name: "노트북",
      category: "생활소품",
      description: "공부, 업무, 디지털 라이프 스타일을 표현하기 좋은 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=laptop+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=laptop%20illustration" },
      ],
    },
    {
      id: "pencil",
      name: "연필",
      category: "생활소품",
      description: "메모, 공부, 창작 활동과 연결하기 쉬운 기본 소품입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=pencil+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=pencil%20illustration" },
      ],
    },
    {
      id: "scissors",
      name: "가위",
      category: "생활소품",
      description: "문구, 만들기, 공예 테마에서 활용하기 좋은 도구형 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=scissors+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=scissors%20illustration" },
      ],
    },
    {
      id: "watering-can",
      name: "물뿌리개",
      category: "생활소품",
      description: "식물, 정원, 힐링 분위기와 잘 맞는 생활 소품입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=watering+can+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=watering%20can%20illustration" },
      ],
    },
  
    {
      id: "dog",
      name: "강아지",
      category: "동물",
      description: "표정과 동작이 다양해서 캐릭터화 연습에 좋은 대표 동물입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=dog+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=dog%20illustration" },
      ],
    },
    {
      id: "cat",
      name: "고양이",
      category: "동물",
      description: "간결한 실루엣과 다양한 표정 표현이 가능한 인기 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=cat+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=cat%20illustration" },
      ],
    },
    {
      id: "rabbit",
      name: "토끼",
      category: "동물",
      description: "귀와 얼굴 비율 표현이 핵심인 귀여운 동물 일러스트 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=rabbit+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=rabbit%20illustration" },
      ],
    },
    {
      id: "bear",
      name: "곰",
      category: "동물",
      description: "둥근 형태와 단순화가 쉬워 캐릭터 스타일 연습에 적합합니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=bear+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=bear%20illustration" },
      ],
    },
    {
      id: "bird",
      name: "새",
      category: "동물",
      description: "작은 몸체와 날개 구조를 단순하게 표현하기 좋은 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=bird+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=bird%20illustration" },
      ],
    },
    {
      id: "fox",
      name: "여우",
      category: "동물",
      description: "꼬리와 귀 형태가 뚜렷해서 캐릭터성 표현에 좋은 동물입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=fox+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=fox%20illustration" },
      ],
    },
    {
      id: "duck",
      name: "오리",
      category: "동물",
      description: "단순한 형태와 귀여운 인상 덕분에 입문용으로 적합합니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=duck+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=duck%20illustration" },
      ],
    },
    {
      id: "frog",
      name: "개구리",
      category: "동물",
      description: "동글한 눈과 다양한 포즈를 활용하기 쉬운 동물 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=frog+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=frog%20illustration" },
      ],
    },
    {
      id: "penguin",
      name: "펭귄",
      category: "동물",
      description: "흑백 대비와 단순한 실루엣 표현에 좋은 동물입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=penguin+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=penguin%20illustration" },
      ],
    },
    {
      id: "hamster",
      name: "햄스터",
      category: "동물",
      description: "작고 둥근 형태 덕분에 귀여운 캐릭터 연습에 적합합니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=hamster+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=hamster%20illustration" },
      ],
    },
  
    {
      id: "tulip",
      name: "튤립",
      category: "식물",
      description: "봄 분위기와 색감 표현에 자주 쓰이는 대표 꽃 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=tulip+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=tulip%20illustration" },
      ],
    },
    {
      id: "carnation",
      name: "카네이션",
      category: "식물",
      description: "가정의 달, 감사 표현에 잘 어울리는 대표 꽃 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=carnation+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=carnation%20illustration" },
      ],
    },
    {
      id: "sunflower",
      name: "해바라기",
      category: "식물",
      description: "밝고 힘 있는 분위기를 표현할 때 활용하기 좋은 꽃입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=sunflower+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=sunflower%20illustration" },
      ],
    },
    {
      id: "leaf",
      name: "잎사귀",
      category: "식물",
      description: "배경 장식, 패턴, 자연 감성 표현에 자주 쓰이는 기본 요소입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=leaf+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=leaf%20illustration" },
      ],
    },
    {
      id: "flower-pot",
      name: "화분",
      category: "식물",
      description: "식물과 소품을 함께 표현할 수 있어 실용적인 연습용 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=flower+pot+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=flower%20pot%20illustration" },
      ],
    },
    {
      id: "rose",
      name: "장미",
      category: "식물",
      description: "꽃잎 구조와 고급스러운 분위기 표현에 자주 쓰이는 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=rose+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=rose%20illustration" },
      ],
    },
    {
      id: "daisy",
      name: "데이지",
      category: "식물",
      description: "심플한 꽃 형태라 패턴이나 배경 장식에 활용하기 좋습니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=daisy+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=daisy%20illustration" },
      ],
    },
    {
      id: "clover",
      name: "클로버",
      category: "식물",
      description: "행운, 봄, 산뜻한 분위기와 잘 어울리는 작은 식물 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=clover+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=clover%20illustration" },
      ],
    },
    {
      id: "tree",
      name: "나무",
      category: "식물",
      description: "사계절 배경과 자연 테마에서 자주 쓰이는 기본 형태입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=tree+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=tree%20illustration" },
      ],
    },
    {
      id: "mushroom",
      name: "버섯",
      category: "식물",
      description: "숲, 동화풍, 귀여운 배경 일러스트에 잘 어울리는 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=mushroom+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=mushroom%20illustration" },
      ],
    },
  
    {
      id: "cake",
      name: "케이크",
      category: "음식",
      description: "생일, 축하, 파티 분위기 연출에 자주 쓰이는 대표 디저트입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=cake+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=cake%20illustration" },
      ],
    },
    {
      id: "coffee",
      name: "커피",
      category: "음식",
      description: "카페 분위기, 일상 감성, 소품 일러스트에 자주 쓰이는 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=coffee+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=coffee%20illustration" },
      ],
    },
    {
      id: "bread",
      name: "빵",
      category: "음식",
      description: "부드러운 형태와 따뜻한 분위기를 표현하기 좋은 음식 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=bread+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=bread%20illustration" },
      ],
    },
    {
      id: "ice-cream",
      name: "아이스크림",
      category: "음식",
      description: "색감이 다양하고 여름 분위기 표현에 잘 어울리는 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=ice+cream+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=ice%20cream%20illustration" },
      ],
    },
    {
      id: "apple",
      name: "사과",
      category: "음식",
      description: "단순한 형태라 초반 연습용으로 적합한 과일 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=apple+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=apple%20illustration" },
      ],
    },
    {
      id: "strawberry",
      name: "딸기",
      category: "음식",
      description: "귀여운 분위기와 선명한 색감 표현에 좋은 과일 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=strawberry+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=strawberry%20illustration" },
      ],
    },
    {
      id: "lemon",
      name: "레몬",
      category: "음식",
      description: "상큼하고 밝은 색감을 살리기 좋은 심플한 음식 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=lemon+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=lemon%20illustration" },
      ],
    },
    {
      id: "cookie",
      name: "쿠키",
      category: "음식",
      description: "작고 단순해서 패턴이나 소품형 일러스트에 활용하기 좋습니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=cookie+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=cookie%20illustration" },
      ],
    },
    {
      id: "donut",
      name: "도넛",
      category: "음식",
      description: "원형 구조와 토핑 장식 표현에 좋은 디저트 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=donut+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=donut%20illustration" },
      ],
    },
    {
      id: "milk",
      name: "우유팩",
      category: "음식",
      description: "간단한 패키지 형태와 귀여운 식품 일러스트에 적합합니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=milk+carton+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=milk%20carton%20illustration" },
      ],
    },
  
    {
      id: "rainbow",
      name: "무지개",
      category: "계절/날씨",
      description: "밝은 분위기와 단순한 곡선 구성을 연습하기 좋은 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=rainbow+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=rainbow%20illustration" },
      ],
    },
    {
      id: "cloud",
      name: "구름",
      category: "계절/날씨",
      description: "배경 장식용으로 활용도가 높고 단순화가 쉬운 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=cloud+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=cloud%20illustration" },
      ],
    },
    {
      id: "sun",
      name: "해",
      category: "계절/날씨",
      description: "밝고 경쾌한 분위기의 아이콘성 일러스트에 잘 어울립니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=sun+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=sun%20illustration" },
      ],
    },
    {
      id: "snowman",
      name: "눈사람",
      category: "계절/날씨",
      description: "겨울 시즌 카드나 배경용으로 자주 쓰이는 대표 캐릭터입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=snowman+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=snowman%20illustration" },
      ],
    },
    {
      id: "rain-boots",
      name: "장화",
      category: "계절/날씨",
      description: "비 오는 날, 아동 감성, 생활 소품 분위기에 잘 맞는 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=rain+boots+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=rain%20boots%20illustration" },
      ],
    },
    {
      id: "snowflake",
      name: "눈송이",
      category: "계절/날씨",
      description: "겨울 배경 장식과 패턴 일러스트에 잘 어울리는 요소입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=snowflake+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=snowflake%20illustration" },
      ],
    },
    {
      id: "maple-leaf",
      name: "단풍잎",
      category: "계절/날씨",
      description: "가을 시즌 배경과 계절감 표현에 활용하기 좋은 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=maple+leaf+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=maple%20leaf%20illustration" },
      ],
    },
    {
      id: "beach-ball",
      name: "비치볼",
      category: "계절/날씨",
      description: "여름 휴가, 바다, 놀이 분위기를 표현할 때 좋은 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=beach+ball+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=beach%20ball%20illustration" },
      ],
    },
  
    {
      id: "family-day",
      name: "가족의 날",
      category: "기념일/이벤트",
      description: "가족, 감사, 따뜻한 분위기를 담는 테마형 일러스트 주제입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=family+day+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=family%20day%20illustration" },
      ],
    },
    {
      id: "birthday",
      name: "생일",
      category: "기념일/이벤트",
      description: "케이크, 풍선, 선물 등 확장 요소가 많은 대표 행사 주제입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=birthday+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=birthday%20illustration" },
      ],
    },
    {
      id: "graduation",
      name: "졸업",
      category: "기념일/이벤트",
      description: "학사모, 꽃다발, 증서 등과 함께 구성하기 좋은 행사 주제입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=graduation+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=graduation%20illustration" },
      ],
    },
    {
      id: "party-hat",
      name: "파티 모자",
      category: "기념일/이벤트",
      description: "작지만 분위기 전환이 확실한 축하용 소품입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=party+hat+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=party%20hat%20illustration" },
      ],
    },
    {
      id: "bouquet",
      name: "꽃다발",
      category: "기념일/이벤트",
      description: "축하, 감사, 선물 이미지를 표현할 때 활용도 높은 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=bouquet+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=bouquet%20illustration" },
      ],
    },
    {
      id: "childrens-day",
      name: "어린이날",
      category: "기념일/이벤트",
      description: "밝고 경쾌한 색감, 풍선, 놀이 요소와 잘 어울리는 테마입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=childrens+day+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=childrens%20day%20illustration" },
      ],
    },
    {
      id: "mothers-day",
      name: "어버이날",
      category: "기념일/이벤트",
      description: "카네이션, 편지, 가족과 연결해 구성하기 좋은 행사 주제입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=parents+day+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=parents%20day%20illustration" },
      ],
    },
    {
      id: "christmas",
      name: "크리스마스",
      category: "기념일/이벤트",
      description: "트리, 선물, 별, 눈송이 등 확장 요소가 많은 겨울 테마입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=christmas+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=christmas%20illustration" },
      ],
    },
    {
      id: "halloween",
      name: "할로윈",
      category: "기념일/이벤트",
      description: "호박, 유령, 사탕 등으로 분위기 있는 시즌 연출이 가능합니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=halloween+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=halloween%20illustration" },
      ],
    },
    {
      id: "picnic",
      name: "피크닉",
      category: "기념일/이벤트",
      description: "봄, 가족, 야외 감성을 담기 좋은 테마형 주제입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=picnic+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=picnic%20illustration" },
      ],
    },
  
    {
      id: "smile-face",
      name: "스마일 얼굴",
      category: "캐릭터 소품",
      description: "이모지, 캐릭터 포인트, 밝은 분위기 표현에 쉬운 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=smile+face+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=smile%20face%20illustration" },
      ],
    },
    {
      id: "speech-bubble",
      name: "말풍선",
      category: "캐릭터 소품",
      description: "카드뉴스, 캐릭터 컷, 안내형 디자인에 활용도가 높습니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=speech+bubble+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=speech%20bubble%20illustration" },
      ],
    },
    {
      id: "crown",
      name: "왕관",
      category: "캐릭터 소품",
      description: "주인공 포인트나 축하 분위기 연출에 잘 어울리는 장식 요소입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=crown+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=crown%20illustration" },
      ],
    },
    {
      id: "angel-wing",
      name: "천사 날개",
      category: "캐릭터 소품",
      description: "귀엽고 몽환적인 캐릭터 연출에 활용하기 좋은 장식입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=angel+wing+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=angel%20wing%20illustration" },
      ],
    },
    {
      id: "magic-wand",
      name: "마법봉",
      category: "캐릭터 소품",
      description: "동화풍, 판타지, 어린이 감성 캐릭터와 잘 어울리는 소재입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=magic+wand+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=magic%20wand%20illustration" },
      ],
    },
    {
      id: "bow-tie",
      name: "나비넥타이",
      category: "캐릭터 소품",
      description: "캐릭터 의상 포인트와 귀여운 정장 느낌을 내기 좋은 요소입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=bow+tie+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=bow%20tie%20illustration" },
      ],
    },
    {
      id: "hairpin",
      name: "머리핀",
      category: "캐릭터 소품",
      description: "작지만 캐릭터 인상을 바꾸기 쉬운 디테일 요소입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=hairpin+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=hairpin%20illustration" },
      ],
    },
    {
      id: "apron",
      name: "앞치마",
      category: "캐릭터 소품",
      description: "요리, 공방, 생활형 캐릭터 분위기를 만들기 좋은 아이템입니다.",
      links: [
        { label: "구글 이미지", url: "https://www.google.com/search?tbm=isch&q=apron+illustration" },
        { label: "핀터레스트", url: "https://www.pinterest.com/search/pins/?q=apron%20illustration" },
      ],
    },
  ];