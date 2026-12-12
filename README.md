# 까라마조프가의 형제들 · 여행자 (The Brothers Karamazov)

도스토옙스키의 장편소설 《까라마조프가의 형제들》을 10개의 핵심 장면으로 엮은 다국어(한국어 · English · Русский) 비주얼 노벨이자 마을 탐험 웹 앱입니다.

## 조작과 구성

- 첫 방문에는 브라우저의 기본 언어가 한국어 또는 러시아어이면 그 언어를 쓰고, 나머지는 영어로 시작합니다. 메뉴에서 직접 고른 언어와 진행 상황은 이 브라우저에 저장됩니다.
- 마을에서 장소나 사람을 누르면 여행자가 걸어갑니다. 아래 목적지 버튼으로 다음 사건을 찾아갈 수 있습니다. JRPG와 쿼터뷰는 마을에서 전환합니다. 첫 조작 후 음악이 시작됩니다.
- **장면 선택**에서 처음부터 열 장면 중 어디로든 이동할 수 있고, 어느 장면에서든 상단의 **마을로** 버튼(또는 `Esc`)을 눌러 바로 마을로 나갈 수 있습니다.
- 데스크탑과 모바일 모두 인물이 위, 대화창이 아래에 배치되는 비주얼 노벨 형식을 따릅니다. 대화창을 누르거나 방향키로 읽고, 왼쪽 위 책을 열면 수첩에서 인용 대사와 지나온 장의 요약을 볼 수 있습니다. 대화 중 **전문 읽기**를 열면 해당 장면에 연결된 소설의 장을 읽을 수 있습니다.
- 단축키 C로 장면 선택, J로 수첩, M으로 마을 지도를 엽니다. [대심문관](https://parkindani.github.io/karamazov-traveler/?chapter=3) · [조시마의 회고](https://parkindani.github.io/karamazov-traveler/?chapter=4) · [이반과 악마](https://parkindani.github.io/karamazov-traveler/?chapter=8) · [재판](https://parkindani.github.io/karamazov-traveler/?chapter=9) 링크는 저장된 진행 상황에 영향을 주지 않는 미리 보기입니다.

Choose a place or person, or tap the destination to walk there. Open **Scenes** to jump to any scene, or tap **Town** (or press `Esc`) from any scene to step straight back out to the town. **Read text** opens complete chapters. Switch between Korean, English and Russian at any line.

Выберите человека или место. Кнопка внизу ведёт к цели главы. В меню «Сцены» можно сразу перейти к любой сцене, а кнопка «В город» (`Esc`) в любой момент возвращает в город. Кнопка «Текст» открывает соответствующие главы романа целиком.

## 판본과 각색

- 10개 장면의 대사와 지문 537개(대심문관 · 조시마의 회고 · 이반과 악마 집중 확장)는 [러시아어 원문](https://ilibrary.ru/text/1199/index.html)과 [콘스턴스 가넷의 영어판](https://www.gutenberg.org/ebooks/28054)을 바탕으로 비주얼 노벨 호흡에 맞게 한국어·영어·러시아어로 새로 다듬고 각색했습니다.
- 별도 읽기 화면(**전문 읽기**)은 장면과 관련된 49개 장을 담았습니다. `reader.js`는 전문을 열 때에만 `assets/books.js`를 불러옵니다.

## 음악

러시아 민요 «Во поле берёза стояла»의 변주와 오케스트라 창작곡을 합쳐 15곡으로 구성했습니다. [S. Christian Collins의 GeneralUser GS](https://github.com/mrbumpy409/GeneralUser-GS) 음색으로 연주해 녹음했으며, 마을과 본편 및 핵심 회고 대목마다 음악이 전환되고 새 곡이 시작되면 제목을 표시합니다.

## 실행

빌드 과정이나 API 키 없이 정적 웹 서버에서 실행합니다. `game.js`와 `style.css`는 진행과 화면을, `world.js`와 `story.js`는 마을과 10개 장면 대본을 담당합니다. 한국어 글꼴은 나눔명조 굵게의 서브셋입니다. [글꼴 라이선스](assets/OFL.txt)
