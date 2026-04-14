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
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=balloon+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=balloon%20illustration",
        },
      ],
    },
    {
      id: "clock",
      name: "시계",
      category: "사물",
      description: "원형 구조와 숫자 배치 연습에 좋은 기본 일러스트 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=clock+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=clock%20illustration",
        },
      ],
    },
    {
      id: "gift-box",
      name: "선물상자",
      category: "사물",
      description: "리본과 박스 형태를 함께 연습하기 좋은 축하용 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=gift+box+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=gift%20box%20illustration",
        },
      ],
    },
    {
      id: "umbrella",
      name: "우산",
      category: "생활소품",
      description: "비, 날씨, 계절감 표현에 자주 활용되는 기본 소품입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=umbrella+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=umbrella%20illustration",
        },
      ],
    },
    {
      id: "glasses",
      name: "안경",
      category: "생활소품",
      description: "작은 소품이지만 형태감과 캐릭터 포인트 표현에 좋습니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=glasses+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=glasses%20illustration",
        },
      ],
    },
    {
      id: "dog",
      name: "강아지",
      category: "동물",
      description: "표정과 동작이 다양해서 캐릭터화 연습에 좋은 대표 동물입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=dog+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=dog%20illustration",
        },
      ],
    },
    {
      id: "cat",
      name: "고양이",
      category: "동물",
      description: "간결한 실루엣과 다양한 표정 표현이 가능한 인기 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=cat+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=cat%20illustration",
        },
      ],
    },
    {
      id: "rabbit",
      name: "토끼",
      category: "동물",
      description: "귀와 얼굴 비율 표현이 핵심인 귀여운 동물 일러스트 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=rabbit+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=rabbit%20illustration",
        },
      ],
    },
    {
      id: "bear",
      name: "곰",
      category: "동물",
      description: "둥근 형태와 단순화가 쉬워 캐릭터 스타일 연습에 적합합니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=bear+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=bear%20illustration",
        },
      ],
    },
    {
      id: "bird",
      name: "새",
      category: "동물",
      description: "작은 몸체와 날개 구조를 단순하게 표현하기 좋은 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=bird+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=bird%20illustration",
        },
      ],
    },
    {
      id: "tulip",
      name: "튤립",
      category: "식물",
      description: "봄 분위기와 색감 표현에 자주 쓰이는 대표 꽃 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=tulip+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=tulip%20illustration",
        },
      ],
    },
    {
      id: "carnation",
      name: "카네이션",
      category: "기념일/이벤트",
      description: "가족의 날, 어버이날, 감사 표현에 잘 어울리는 꽃 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=carnation+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=carnation%20illustration",
        },
      ],
    },
    {
      id: "sunflower",
      name: "해바라기",
      category: "식물",
      description: "밝고 힘 있는 분위기를 표현할 때 활용하기 좋은 꽃입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=sunflower+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=sunflower%20illustration",
        },
      ],
    },
    {
      id: "leaf",
      name: "잎사귀",
      category: "식물",
      description: "배경 장식, 패턴, 자연 감성 표현에 자주 쓰이는 기본 요소입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=leaf+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=leaf%20illustration",
        },
      ],
    },
    {
      id: "flower-pot",
      name: "화분",
      category: "식물",
      description: "식물과 소품을 함께 표현할 수 있어 실용적인 연습용 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=flower+pot+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=flower%20pot%20illustration",
        },
      ],
    },
    {
      id: "cake",
      name: "케이크",
      category: "음식",
      description: "생일, 축하, 파티 분위기 연출에 자주 쓰이는 대표 디저트입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=cake+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=cake%20illustration",
        },
      ],
    },
    {
      id: "coffee",
      name: "커피",
      category: "음식",
      description: "카페 분위기, 일상 감성, 소품 일러스트에 자주 쓰이는 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=coffee+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=coffee%20illustration",
        },
      ],
    },
    {
      id: "bread",
      name: "빵",
      category: "음식",
      description: "부드러운 형태와 따뜻한 분위기를 표현하기 좋은 음식 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=bread+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=bread%20illustration",
        },
      ],
    },
    {
      id: "ice-cream",
      name: "아이스크림",
      category: "음식",
      description: "색감이 다양하고 여름 분위기 표현에 잘 어울리는 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=ice+cream+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=ice%20cream%20illustration",
        },
      ],
    },
    {
      id: "apple",
      name: "사과",
      category: "음식",
      description: "단순한 형태라 초반 연습용으로 적합한 과일 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=apple+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=apple%20illustration",
        },
      ],
    },
    {
      id: "rainbow",
      name: "무지개",
      category: "계절/날씨",
      description: "밝은 분위기와 단순한 곡선 구성을 연습하기 좋은 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=rainbow+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=rainbow%20illustration",
        },
      ],
    },
    {
      id: "cloud",
      name: "구름",
      category: "계절/날씨",
      description: "배경 장식용으로 활용도가 높고 단순화가 쉬운 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=cloud+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=cloud%20illustration",
        },
      ],
    },
    {
      id: "sun",
      name: "해",
      category: "계절/날씨",
      description: "밝고 경쾌한 분위기의 아이콘성 일러스트에 잘 어울립니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=sun+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=sun%20illustration",
        },
      ],
    },
    {
      id: "snowman",
      name: "눈사람",
      category: "계절/날씨",
      description: "겨울 시즌 카드나 배경용으로 자주 쓰이는 대표 캐릭터입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=snowman+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=snowman%20illustration",
        },
      ],
    },
    {
      id: "rain-boots",
      name: "장화",
      category: "계절/날씨",
      description: "비 오는 날, 아동 감성, 생활 소품 분위기에 잘 맞는 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=rain+boots+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=rain%20boots%20illustration",
        },
      ],
    },
    {
      id: "family-day",
      name: "가족의 날",
      category: "기념일/이벤트",
      description: "가족, 감사, 따뜻한 분위기를 담는 테마형 일러스트 주제입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=family+day+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=family%20day%20illustration",
        },
      ],
    },
    {
      id: "birthday",
      name: "생일",
      category: "기념일/이벤트",
      description: "케이크, 풍선, 선물 등 확장 요소가 많은 대표 행사 주제입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=birthday+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=birthday%20illustration",
        },
      ],
    },
    {
      id: "graduation",
      name: "졸업",
      category: "기념일/이벤트",
      description: "학사모, 꽃다발, 증서 등과 함께 구성하기 좋은 행사 주제입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=graduation+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=graduation%20illustration",
        },
      ],
    },
    {
      id: "party-hat",
      name: "파티 모자",
      category: "기념일/이벤트",
      description: "작지만 분위기 전환이 확실한 축하용 소품입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=party+hat+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=party%20hat%20illustration",
        },
      ],
    },
    {
      id: "bouquet",
      name: "꽃다발",
      category: "기념일/이벤트",
      description: "축하, 감사, 선물 이미지를 표현할 때 활용도 높은 소재입니다.",
      links: [
        {
          label: "구글 이미지",
          url: "https://www.google.com/search?tbm=isch&q=bouquet+illustration",
        },
        {
          label: "핀터레스트",
          url: "https://www.pinterest.com/search/pins/?q=bouquet%20illustration",
        },
      ],
    },
  ];