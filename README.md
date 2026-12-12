# 까라마조프가의 형제들

[게임 시작 · Play · Играть](https://parkindani.github.io/karamazov-traveler/)

스코토프리고니예프스크에 도착한 여행자의 눈으로 도스토예프스키의 소설을 따라가는 비주얼 노벨입니다. 가족 회합부터 일류샤의 장례식까지 열 장면으로 구성했습니다. 살인, 사별, 자살에 대한 언급이 있습니다.

## 조작

- 첫 방문에는 브라우저의 기본 언어가 한국어 또는 러시아어이면 그 언어를 쓰고, 나머지는 영어로 시작합니다. 메뉴에서 직접 고른 언어와 진행 상황은 이 브라우저에 저장됩니다.
- 마을에서 장소나 사람을 누르면 여행자가 걸어갑니다. 아래 목적지 버튼으로 다음 사건을 찾아갈 수 있습니다. JRPG와 쿼터뷰는 마을에서 전환합니다. 첫 조작 후 음악이 시작됩니다.
- **장면 선택**에서 처음부터 열 장면 중 어디로든 이동할 수 있습니다. 대화창을 누르거나 방향키로 읽고, 왼쪽 위 책을 열면 수첩에서 인용 대사와 지나온 장의 요약을 볼 수 있습니다. 대화 중 **전문 읽기**를 열면 그 장면에 해당하는 소설의 장을 읽을 수 있습니다.
- 단축키 C로 장면 선택, J로 수첩, M으로 마을 지도를 엽니다. [대심문관](https://parkindani.github.io/karamazov-traveler/?chapter=3) · [조시마의 회고](https://parkindani.github.io/karamazov-traveler/?chapter=4) · [이반과 악마](https://parkindani.github.io/karamazov-traveler/?chapter=8) · [재판](https://parkindani.github.io/karamazov-traveler/?chapter=9) 링크는 저장된 진행 상황에 영향을 주지 않는 미리 보기입니다.

Choose a place or person, or tap the destination to walk there. Open **Scenes** to jump to any scene. **Read text** opens complete chapters. Switch between Korean, English and Russian at any line. The browser remembers your choice and progress.

Выберите человека или место. Кнопка внизу ведёт к цели главы. В меню «Сцены» можно сразу перейти к любой сцене. Кнопка «Текст» открывает соответствующие главы романа целиком. Язык можно сменить в любой момент. Игра сохраняется в браузере.

## 판본과 각색

- 대사와 지문 223개 중 34개는 [러시아어 원문](https://ilibrary.ru/text/1199/index.html)과 [콘스턴스 가넷의 영어판](https://www.gutenberg.org/ebooks/28054)에서 인용했습니다. 한국어 대사는 게임용으로 옮겼습니다. 그 밖의 대화와 여행자의 기록은 원작을 바탕으로 각색했고 사건의 배열과 지리는 압축했습니다.
- 별도 읽기 화면은 장면과 관련된 49개 장을 담았습니다. 러시아어와 영어는 위 판본을 사용합니다. 한국어 전문은 가넷의 영어판을 [Helsinki-NLP의 OPUS-MT](https://huggingface.co/Helsinki-NLP/opus-mt-tc-big-en-ko)로 자동 번역한 뒤 일부 교정한 참고용입니다. 오역 및 이름 표기 오류가 있을 수 있어 문단마다 영어를 대조할 수 있습니다.
- 마을은 러시아 민요 «Во поле берёза стояла»를 바탕으로 한 변주곡을 사용합니다. 장면별로 창작 배경 음악 열 곡을 합성해 녹음했습니다. 인물과 배경은 이미지 생성 도구로 제작했습니다. 한국어 글꼴은 나눔명조 굵게의 서브셋입니다. [글꼴 라이선스](assets/OFL.txt)
- 빌드 과정이나 API 키 없이 정적 웹 서버로 실행합니다. game.js와 style.css는 진행과 화면을, world.js와 story.js는 작품 데이터를 담당합니다. reader.js는 전문을 열 때에만 assets/books.js를 읽어옵니다.
