world.blurb =
  "표도르의 집에 세 아들이 모였다. 유산과 사랑을 둘러싼 다툼 끝에 아버지가 죽고, 세 형제는 저마다 다른 방식으로 책임을 묻는다.|Three brothers gather at Fyodor’s house. A quarrel over love and money ends in their father’s death. Each brother must reckon with his share of guilt.|В доме Фёдора Павловича собрались трое сыновей. Спор о деньгах и любви кончается гибелью отца. Каждому брату предстоит ответить за свою долю вины.";
world.note =
  "러시아어 원문 발췌와 콘스턴스 가넷의 영어 번역, 이 작품을 위해 옮긴 한국어 번역에는 출처 표시가 붙습니다. 나머지는 여행자의 시점에서 재구성했습니다. 음악은 러시아 민요 편곡과 창작곡입니다.|Marked passages use the Russian text, Constance Garnett’s English translation and a new Korean translation. The rest is adapted for the traveller. Music includes a Russian folk arrangement and an original score.|Отмеченные реплики — цитаты из романа, перевод Констанс Гарнетт и новый корейский перевод. Остальное — адаптация для путника. Звучат обработка русской народной песни и авторская музыка.";
world.locals = [
  [
    "south",
    1,
    37,
    0,
    "아직 갈 길이 남았어요.|There is still a road ahead.|Впереди ещё дорога.",
  ],
  [
    "bridge",
    11,
    27,
    0,
    "다리 난간에 기대지 마세요. 판자가 흔들려요.|Don’t lean on that railing. The boards wobble.|Не облокачивайтесь на перила. Доски шатаются.",
  ],
  [
    "inn",
    12,
    34,
    0,
    "주전자 하나 더 올려야겠군.|Time for another pot of tea.|Пора ставить ещё один самовар.",
  ],
  [
    "house",
    13,
    21,
    0,
    "대문은 해가 지면 잠급니다.|The gate is locked at dusk.|В сумерках ворота запирают.",
  ],
  [
    "car",
    8,
    29,
    0,
    "마차를 불러 주시겠어요? 잠깐, 조금만 더 기다리죠.|Will you call a carriage? Wait, give me another moment.|Позовите экипаж. Нет, подождём ещё минуту.",
  ],
];
const chapters = [];
function scene(to, song, season, descr, script) {
  const [title, time, intro, hint, summary] = descr.trim().split("\n");
  const lines = script
    .trim()
    .split("\n")
    .map((r) => {
      const [keys, ...rest] = r.split(" ");
      const [id, bg, l, rgt, src, track] = keys.split(",").map(Number);
      return [id, rest.join(" "), bg, l, rgt, src, track];
    });
  chapters.push({ to, song, season, title, time, intro, hint, summary, lines });
}
scene(
  "abbey",
  1,
  0,
  `
어울리지 않는 모임|An Unseemly Gathering|Неуместное собрание
8월 말 · 아침|Late August · Morning|Конец августа · Утро
마차에서 내리자 수도원의 종이 울렸다. 우물가의 젊은 수도사가 내게 길을 비켜 주었다.|As I stepped down from the coach, the monastery bell rang. A young novice made way for me by the well.|Я сошёл с экипажа. Ударил монастырский колокол. Молодой послушник у колодца уступил мне дорогу.
수도원으로 오세요. 오늘은 제 형들과 아버지가 조시마 장로님을 뵙는 날이에요.|Come to the monastery. My brothers and father are meeting Father Zosima today.|Приходите в монастырь. Сегодня мои братья и отец у старца Зосимы.
조시마는 아버지에게 달려드는 드미트리 앞에 절한다.|Zosima bows before Dmitri as he rails at his father.|Зосима кланяется Дмитрию, обличающему отца.
`,
  `
20,1,4,5 장로의 암자. 표도르는 장남 드미트리와 유산 문제를 의논하러 와서는 줄곧 익살만 부린다.|In the elder’s cell Fyodor plays the clown. He was meant to settle an inheritance dispute with his eldest son Dmitri.|В келье старца Фёдор Павлович паясничает. А пришёл уладить спор о наследстве со старшим сыном Дмитрием.
5,1,4,5,8 무엇보다도 자기 자신에게 거짓말을 하지 마십시오.|Above all, don’t lie to yourself.|Главное, самому себе не лгите.
4,1,4,2 저 녀석은 약혼녀를 두고도 그루셴카를 쫓아다닙니다. 제게 돈까지 요구하면서요!|He has a fiancée, yet he runs after Grushenka. And he demands money from me!|У него невеста, а он за Грушенькой бегает. Да ещё с меня денег требует!
20,1,4,2 아버지 역시 그루셴카를 기다린다. 그녀에게 주려고 따로 봉해 둔 돈이 삼천 루블이다.|The father too is waiting for Grushenka. He has sealed three thousand roubles in an envelope for her.|Отец и сам ждёт Грушеньку. Для неё он запечатал в конверт три тысячи рублей.
2,1,4,2,12 이런 인간이 왜 살아 있는 거야!|Why is such a man alive?|Зачем живет такой человек!
20,1,5,2 장로가 비틀거리며 일어선다. 드미트리의 발치에 이마가 닿는다. 아무도 웃지 않는다.|The elder staggers to his feet, then bows until his forehead touches the floor at Dmitri’s feet. Nobody laughs.|Старец с трудом встаёт и кланяется Дмитрию в ноги до земли. Никто не смеётся.
`,
);
scene(
  "poor",
  5,
  0,
  `
구겨진 지폐|The Crumpled Notes|Смятые деньги
이튿날 · 낮|Next day · Noon|Назавтра · Полдень
작은 다리에서 소년들이 돌을 던졌다. 혼자 여섯을 상대하던 일류샤가 알료샤의 손가락을 물었다.|Boys threw stones by the bridge. Ilyusha, alone against six, bit Alyosha’s finger.|У мостика мальчики бросались камнями. Илюша, один против шестерых, укусил Алёшу за палец.
스네기료프 대위의 셋방으로 가 보세요. 그 아이 아버지예요.|Visit Captain Snegiryov at his lodgings. He’s the boy’s father.|Зайдите к капитану Снегирёву. Он отец мальчика.
일류샤의 아버지는 모욕의 대가처럼 느껴지는 돈을 짓밟는다.|Ilyusha’s father tramples the money that seems to put a price on his humiliation.|Отец Илюши топчет деньги, словно ими можно оплатить его позор.
`,
  `
9,5,1,9 댁의 형이 내 수염을 쥐고 주점에서 끌어냈지요. 아들 녀석이 그 손에 입을 맞추며 날 놓아 달라고 빌었습니다.|Your brother dragged me out of the tavern by my beard. My little son kissed his hand and begged him to let me go.|Ваш брат за бороду выволок меня из трактира. Сын целовал ему руку, просил отпустить меня.
1,5,1,9 카테리나 이바노브나가 보냈습니다. 이백 루블입니다.|Katerina Ivanovna sent me. Two hundred roubles.|Меня прислала Катерина Ивановна. Вот двести рублей.
9,11,1,9 이거면 검은 말 한 필을 사고도 남겠소. 아이를 마부석에 앉히고, 나는 옆에서 걸어가고…|Enough for a little black horse, and more. The boy could drive. I’d walk beside him…|Хватит на вороную лошадку, ещё и останется. Мальчик будет править, а я пешком рядом…
20,11,1,9 마을 끝 들판. 대위는 웃는 얼굴로 두 장의 지폐를 구겨 땅바닥에 내동댕이친다.|At the edge of town, the captain smiles, crushes both notes and flings them down.|За городом капитан с улыбкой комкает обе бумажки и швыряет на землю.
9,11,1,9,32 당신을 보낸 분께 이 수세미가 제 명예를 팔지는 않는다고 전해 주십시오!|Tell those who sent you that the wisp of tow does not sell his honor|Доложите пославшим вас, что мочалка чести своей не продает-с!
`,
);
scene(
  "inn",
  2,
  0,
  `
대심문관|The Grand Inquisitor|Великий инквизитор
같은 날 · 오후|That afternoon|В тот же день · После полудня
주점 이층 창에서 누가 알료샤를 불렀다. 모스크바로 떠난다던 둘째 형 이반이다.|Someone called to Alyosha from the tavern window. Ivan, the middle brother, was about to leave for Moscow.|Из окна трактира окликнули Алёшу. Средний брат Иван собирался ехать в Москву.
수도 주점에서 이반 형이 기다려요. 형이 쓴 시를 들려준대요.|Ivan is waiting in the Metropolis tavern. He has a poem to tell me.|Иван ждёт в трактире «Столичный». Хочет рассказать мне свою поэму.
이반은 아이들의 고통 위에 세운 조화를 거부한다. 알료샤는 그의 이야기 속 그리스도처럼 대답한다.|Ivan refuses harmony bought with children’s suffering. Alyosha answers as Christ does in the poem.|Иван отвергает гармонию ценой детских страданий. Алёша отвечает, как Христос в поэме.
`,
  `
3,3,1,3 마지막에 온 세상이 화해한다 해도, 그걸 위해 울어야 했던 아이의 눈물은 누가 감히 용서할 수 있겠니?|Even if the world is reconciled in the end, who dares forgive the tears a child shed to pay for it?|Пусть в конце всё примирится. Но кто смеет простить слёзы ребёнка, которыми заплачено за гармонию?
3,3,1,3,36 알료샤, 내가 받아들이지 않는 건 신이 아니야. 다만 그분께 입장권을 더없이 공손히 돌려드리는 거야.|It’s not God that I don’t accept, Alyosha, only I most respectfully return Him the ticket.|Не бога я не принимаю, Алеша, я только билет ему почтительнейше возвращаю.
20,13,18,19 이반의 서사시. 16세기 세비야에 돌아온 그리스도는 그날 밤 아흔 살 대심문관의 감옥에 갇힌다.|In Ivan’s poem Christ returns to sixteenth-century Seville. That night He is a prisoner of the ninety-year-old Inquisitor.|В поэме Ивана Христос возвращается в Севилью XVI века. К ночи Он в темнице девяностолетнего инквизитора.
19,13,18,19,37 어찌하여 우리를 방해하러 오셨소?|Why, then, art Thou come to hinder us?|Зачем же ты пришел нам мешать?
19,13,18,19 돌을 빵으로 만들지 않으셨지. 배고픈 사람에게 빵을 주고 그 양심까지 맡아 줄 자가 누가 되겠소?|You refused to turn stones to bread. Who will feed the hungry now and take charge of their conscience?|Ты не обратил камни в хлебы. Кто же накормит голодных и возьмёт на себя их совесть?
19,13,18,19,37 인간의 자유를 거두기는커녕 그대는 그 자유를 더 크게 만들었소!|Instead of taking men’s freedom from them, Thou didst make it greater than ever!|вместо того чтоб овладеть свободой людей, ты увеличил им ее еще больше!
19,13,18,19 기적과 신비와 권위. 그대가 거절한 셋을 우리는 받아들였소. 내일 나는 그대를 불태울 것이오.|Miracle, mystery and authority. We took up all three things You refused. Tomorrow I shall burn You.|Чудо, тайна и авторитет. Мы приняли всё, что ты отверг. Завтра я сожгу тебя.
20,13,18,19 죄수는 침묵한 채 노인의 핏기 없는 입술에 가만히 입을 맞춘다. 노인이 감옥 문을 열어 준다.|The prisoner silently kisses the old man’s bloodless lips. The old man opens the prison door.|Узник молча целует бескровные губы старика. Старик открывает дверь темницы.
1,3,1,3,37 그럼 노인은요?|And the old man?|А старик?
3,3,1,3,37 입맞춤은 노인의 가슴속에서 불타고 있지만, 노인은 여전히 제 생각을 고수하지.|The kiss glows in his heart, but the old man adheres to his idea.|Поцелуй горит на его сердце, но старик остается в прежней идее.
20,3,1,3 알료샤는 자리에서 일어나 형의 입술에 입을 맞춘다. 이반이 웃음을 터뜨린다.|Alyosha rises and kisses his brother on the lips. Ivan bursts out laughing.|Алёша встаёт и целует брата в губы. Иван разражается смехом.
`,
);
scene(
  "abbey",
  1,
  0,
  `
조시마의 젊은 날|Zosima’s Youth|Юность Зосимы
저녁 · 수도원|Evening · Monastery|Вечер · Монастырь
장로의 마지막 밤이 다가왔다. 알료샤는 머리맡에서 들은 이야기를 훗날 글로 남겼다.|The elder’s last night drew near. Alyosha would write down the story he heard at the bedside.|Приближалась последняя ночь старца. Алёша позднее записал рассказ, услышанный у его постели.
수도원에 서둘러 가세요. 장로님이 아직 장교였을 때 이야기를 하세요.|Hurry to the monastery. The elder is speaking of his life as an officer.|Спешите в монастырь. Старец рассказывает, как был офицером.
결투를 포기한 젊은 조시마에게 한 신사가 14년 전의 살인을 고백한다.|After Zosima renounces a duel, a visitor confesses a murder committed fourteen years earlier.|После отказа Зосимы от дуэли гость признаётся ему в убийстве четырнадцатилетней давности.
`,
  `
5,1,1,5 내 속명이 지노비였을 때의 일이네. 사랑하던 여자가 결혼했다는 걸 알고 그 남편에게 결투를 신청했지.|My name was Zinovy then. When I learnt the woman I loved had married, I challenged her husband.|Тогда меня звали Зиновием. Я узнал, что любимая женщина замужем, и вызвал её мужа на дуэль.
20,10,16 새벽. 새들이 노래한다. 장교는 어제 자신이 때린 당번병 아파나시의 꼿꼿한 뒷모습을 떠올린다.|Dawn. Birds sing. The young officer remembers his orderly Afanasy standing stiffly as he struck him yesterday.|Рассвет. Поют птицы. Офицер вспоминает, как навытяжку стоял вчера Афанасий, когда он его бил.
16,10,16 아파나시, 어제 내가 자네 뺨을 두 번이나 때렸어. 나를 용서해 주게.|Afanasy, yesterday I struck you twice in the face. Forgive me.|Афанасий, вчера я дважды ударил тебя по лицу. Прости меня.
20,11,16 부하의 발 앞에 엎드렸던 그는 숲으로 달려간다. 상대의 첫발이 뺨을 스친다. 지노비는 자기 차례를 포기한다.|From his servant’s feet he hurries to the clearing. His opponent’s shot grazes his cheek. Zinovy refuses his turn.|Поклонившись слуге в ноги, он спешит на поляну. Пуля задевает щёку. Зиновий отказывается от своего выстрела.
16,11,16,0,41 저 자신이 당신보다 열 배는 못한 인간입니다. 어쩌면 그보다 더할 겁니다.|I am ten times worse than you and more, maybe.|Сам я хуже вас в десять крат, а пожалуй, еще и того больше.
20,12,16,17,0,2 마을에서 그 결투가 화제가 되자 존경받는 가장 미하일이 밤마다 찾아왔다. 한 달째 되던 날 그는 문득 말이 끊겼다.|As talk of the duel spreads, Mikhail, a respected family man, visits every night. A month passes. One evening he breaks off mid-sentence.|О дуэли заговорили в городе. Уважаемый отец семейства Михаил стал приходить каждый вечер. Через месяц он вдруг прервал разговор.
17,12,16,17,41 저는… 아십니까… 제가… 사람을 죽였습니다.|I ... do you know ... I murdered some one.|Я... знаете ли вы... я... человека убил.
16,12,16,17,41 무슨 말씀이십니까?|What are you saying?|Что вы это?
20,12,16,17 십사 년 전, 그는 사랑하던 여인을 죽였다. 혐의를 받은 하인은 재판을 받기도 전에 병으로 죽었다.|Fourteen years ago he killed the woman he loved. A servant fell under suspicion and died of illness before trial.|Четырнадцать лет назад он убил любимую женщину. Заподозрили слугу. Тот умер от болезни до суда.
17,12,16,17 자수하면 내 아이들은 평생 살인자의 자식이 됩니다. 나는 그 아이들에게 어떤 기억을 남기겠습니까?|If I confess, my children will forever be a murderer’s children. How will they remember me?|Если я признаюсь, дети навек останутся детьми убийцы. Какую память я им оставлю?
16,12,16,17,41 모든 것은 지나가고 진실 하나만 남습니다. 아이들도 자라면 그 위대한 결심이 얼마나 고결한 것이었는지 알 겁니다.|Everything passes, only the truth remains. Your children will understand, when they grow up, the nobility of your resolution.|Всё минется, одна правда останется. Дети поймут, когда вырастут, сколько в великой решимости вашей было великодушия.
17,12,16,17,41 십사 년을 지옥에서 살았습니다. 고통을 겪고 싶습니다. 고통을 받아들이고 살기 시작하겠습니다.|Fourteen years I’ve been in hell. I want to suffer. I will take my punishment and begin to live.|Четырнадцать лет был во аде. Пострадать хочу. Приму страдание и жить начну.
16,12,16,17,41 가서 고백하십시오.|Go and confess|Идите и объявите
20,12,16,17 그는 자정에 다시 왔다가 말없이 떠났다. 이튿날 축하객들 앞에서 범행을 밝혔다. 사람들은 그가 병들어 헛소리를 한다고 여겼다.|At midnight he returned and left again. Next day he confessed before his guests. They put it down to illness.|В полночь он вернулся и снова ушёл. Назавтра он признался перед гостями. Все сочли его больным.
17,12,16,17,41 제가 왜 다시 찾아왔는지 아십니까? 당신을 죽이러 왔던 겁니다!|You know what I came back for? I came to kill you!|Знаешь ли, для чего я входил? Я ведь убить тебя приходил!
5,1,1,5 그 말은 그가 죽기 전 병상에서 내게 해 준 말일세. 내 앞에서만큼은 더 숨을 곳이 없었다는 거야.|He told me that on his deathbed. In my presence he had nowhere left to hide.|Это он открыл мне на смертном одре. От меня одного он уже не мог скрыться.
`,
);
scene(
  "grush",
  5,
  0,
  `
파 한 뿌리|An Onion|Луковка
장로가 죽은 날 · 밤|Night of the elder’s death|Ночь после кончины старца
장로의 시신에서 예상보다 일찍 냄새가 났다. 기적을 바라던 사람들은 수군댔다. 알료샤는 수도원을 나섰다.|The elder’s body began to smell sooner than expected. Those hoping for a miracle whispered. Alyosha left the monastery.|От тела старца слишком скоро пошёл запах. Ждавшие чуда зашептались. Алёша вышел из монастыря.
그루셴카의 집에 불이 켜졌어요. 오늘은 저도 거기로 갈까 합니다.|There’s a light at Grushenka’s house. I think I’ll go there too.|У Грушеньки горит свет. Пожалуй, я тоже туда пойду.
상심한 알료샤와 그루셴카는 서로의 작은 친절로 위안을 얻는다.|Alyosha and Grushenka console one another with small acts of kindness.|Алёша и Грушенька утешают друг друга малой добротой.
`,
  `
20,4,1,7 알료샤를 유혹해 보겠다던 그루셴카가 장로의 부음을 듣자 얼른 무릎에서 내려와 성호를 긋는다.|Grushenka, who had meant to tempt Alyosha, slips off his knee and crosses herself at the news of the elder’s death.|Грушенька хотела соблазнить Алёшу. Но, услышав о смерти старца, она сходит с его колен и крестится.
7,4,1,7 평생 딱 한 번 거지에게 파 한 뿌리를 준 여자가 있었어. 천사가 그 파를 내밀어 불못에서 여자를 건져 올렸지.|A woman once gave a beggar an onion. It was her only kindness. An angel held it out to pull her from the lake of fire.|Баба раз подала нищенке луковку. Вот и всё её добро. Ангел протянул ей луковку, чтобы вытащить из огненного озера.
7,4,1,7 다른 사람들이 매달리자 여자는 발로 걷어찼어. “내 파야!” 그 순간 파가 뚝 끊어졌지.|When others clung to her, she kicked them away. “It’s mine!” At that instant the onion snapped.|За неё ухватились другие. Она стала брыкаться. «Моя!» И тут луковка оборвалась.
1,4,1,7,45 내가 당신에게 뭘 해 드렸나요?|What have I done to you?|Что я тебе такого сделал?
1,4,1,7,45 파 한 뿌리를 드렸을 뿐이에요. 아주 조그만 파 한 뿌리, 그게 다예요!|I only gave you an onion, nothing but a tiny little onion, that was all!|луковку я тебе подал, одну самую малую луковку, только, только!..
20,7,1,5,0,1 암자로 돌아온 알료샤는 선잠 속에서 가나의 혼인 잔치를 본다. 장로가 웃으며 그를 부른다. 밖으로 뛰어나온 그는 별 아래 땅에 입을 맞춘다.|Back at the cell, Alyosha dreams of the wedding at Cana. The elder beckons him, smiling. Outside, under the stars, he kisses the earth.|В келье Алёше снится свадьба в Кане. Улыбаясь, старец зовёт его. Выбежав под звёзды, Алёша целует землю.
`,
);
scene(
  "house",
  4,
  0,
  `
열린 문|The Open Door|Открытая дверь
그날 밤 · 자정 무렵|Near midnight|Около полуночи
담장 너머로 소란이 들렸다. 그루셴카가 아버지에게 갔다고 여긴 드미트리가 정원으로 뛰어들었다.|A noise behind the fence. Convinced Grushenka had gone to his father, Dmitri rushed into the garden.|За забором шум. Решив, что Грушенька у отца, Дмитрий бросился в сад.
아버지 집에 가 주세요. 정원 쪽 창문에 불이 켜져 있어요.|Please go to Father’s house. The garden window is lit.|Прошу вас, зайдите к отцу. В окне со стороны сада свет.
표도르가 살해된다. 모크로예에서 체포된 드미트리는 아버지를 죽이지 않았다고 호소한다.|Fyodor is murdered. Arrested in Mokroye, Dmitri denies killing his father.|Фёдор Павлович убит. В Мокром арестован Дмитрий. Он отрицает отцеубийство.
`,
  `
20,6 드미트리는 창가에서 아버지를 보았다. 잠시 뒤 담을 넘다가 뒤쫓아 온 늙은 하인 그리고리를 쓰러뜨렸다.|Dmitri saw his father at the window. Moments later, scaling the fence, he struck down the old servant Grigory, who had followed him.|Дмитрий увидел отца в окне. Перелезая через забор, он сразил ударом старого слугу Григория, который его настиг.
20,0 표도르가 숨진 채 발견됐다. 그루셴카의 이름이 적힌 봉투는 비어 있었다. 삼천 루블이 사라졌다.|Fyodor was found dead. The envelope bearing Grushenka’s name lay empty. Three thousand roubles had vanished.|Фёдора Павловича нашли мёртвым. Конверт с именем Грушеньки пуст. Три тысячи рублей исчезли.
20,3,2,7 모크로예의 여관. 옛 애인에게 환멸을 느낀 그루셴카는 마침내 드미트리에게 사랑을 고백한다. 그때 관리들이 들이닥친다.|An inn at Mokroye. Disenchanted with her former lover, Grushenka declares her love for Dmitri. Officials burst in.|Трактир в Мокром. Разочаровавшись в прежнем возлюбленном, Грушенька признаётся Дмитрию в любви. Входят следователи.
2,3,2,7,57 하지만 늙은 아버지를 죽인 죄는 없습니다! 터무니없는 생각입니다!|But of the murder of my old father I’m not guilty. That’s a wild idea.|Но в убийстве старика отца — не виновен! Это дикая мысль!
2,3,2,7 내 돈은 천오백 루블이었소! 카테리나가 맡긴 돈의 절반을 헝겊에 꿰매 목에 걸고 다녔단 말이오.|I had fifteen hundred! Half the money Katerina entrusted to me. I sewed it in a rag and wore it round my neck.|У меня было полторы тысячи! Половину денег Катерины я зашил в тряпку и носил на шее.
20,3,2,7 조사관은 믿지 않았다. 날이 밝자 마차가 드미트리를 태우고 떠났다.|The investigators did not believe him. At daybreak a carriage took Dmitri away.|Следователи не поверили. На рассвете Дмитрия увезли.
`,
);
scene(
  "room",
  3,
  1,
  `
세 번째 방문|The Third Visit|Третье свидание
11월 · 재판 전날|November · Eve of trial|Ноябрь · Накануне суда
두 달이 지나고 첫눈이 장터를 휩쓸었다. 재판을 앞둔 이반이 전직 요리사 스메르댜코프의 셋방을 다시 찾았다.|Two months passed. The first snow swept through the market. Ivan went again to the lodgings of Smerdyakov, the former cook.|Прошло два месяца. По рынку закружился первый снег. Иван вновь направился на квартиру бывшего повара Смердякова.
골목 셋방을 찾아보세요. 이반 형이 벌써 세 번째로 찾아가는 길이에요.|Try the rented room down the lane. It’s Ivan’s third visit.|Загляните в комнату в переулке. Иван идёт туда уже в третий раз.
스메르댜코프는 돈을 내놓고 살인을 시인한다. 그는 이반의 출발을 허락으로 여겼다.|Smerdyakov produces the money and confesses. He took Ivan’s departure for consent.|Смердяков отдаёт деньги и признаётся. Отъезд Ивана он принял за согласие.
`,
  `
20,5,3,6 이반은 그날 자신이 집을 떠난 이유를 생각한다. 위험을 눈치채고도 왜 떠났는가. 스메르댜코프가 지폐 뭉치를 꺼낸다.|Ivan tries to remember why he left that day. He sensed the danger. Why did he go? Smerdyakov produces a roll of notes.|Иван думает о своём отъезде. Чувствовал опасность. Почему же уехал? Смердяков достаёт пачку денег.
3,5,3,6,78 들어 봐. 너 혼자 죽였어? 형이 도왔어, 안 도왔어?|Listen. Did you kill him alone? With my brother’s help or without?|Слушай: ты один убил? Без брата или с братом?
6,5,3,6,78 오직 나리하고 함께였지요. 나리와 함께 죽였습니다. 드미트리 표도로비치는 완전히 결백하십니다.|It was only with you, with your help, I killed him, and Dmitri Fyodorovitch is quite innocent.|Всего только вместе с вами-с; с вами вместе убил-с, а Дмитрий Федорович как есть безвинны-с.
6,5,3,6 나리께선 모든 게 허용된다고 하셨지요. 제 말을 듣고도 떠나셨을 때, 저는 허락을 받은 줄 알았습니다.|You told me everything was permitted. When you went away after what I’d told you, I understood I had your leave.|Вы говорили, что всё позволено. А как уехали после моих слов, я понял, что вы разрешили.
3,5,3,6,78 왜, 어째서 내가 살인자란 말이냐? 오, 하느님!|Why, why, am I a murderer? Oh, God!|Почему, почему я убийца? О боже!
20,5,3,6 이반은 삼천 루블을 챙긴다. 내일 법정에서 자신이 아버지의 죽음을 바랐다는 것까지 밝히기로 한다.|Ivan takes the three thousand. In court tomorrow he will admit even his own wish for his father’s death.|Иван берёт три тысячи. Завтра в суде он признается даже в том, что желал смерти отца.
`,
);
scene(
  "blue",
  2,
  1,
  `
이반과 악마|Ivan and the Devil|Чёрт. Кошмар Ивана
같은 밤 · 늦은 시각|Late that night|Поздно ночью
이반은 집에 돌아와 차를 따르고 한 모금도 마시지 않았다. 맞은편 소파 한쪽이 묘하게 꺼져 있었다.|Home again, Ivan poured tea and never tasted it. A cushion on the opposite sofa sagged oddly.|Дома Иван налил чай и не притронулся к нему. Подушка на диване напротив странно просела.
이반 형의 숙소로 가 주세요. 열이 심한데 문을 열어 주지 않아요.|Go to Ivan’s rooms. He’s feverish and won’t open the door.|Идите к Ивану. У него жар, а дверь он не открывает.
이반은 자신의 생각을 되풀이하는 악마와 논쟁한다. 알료샤가 스메르댜코프의 죽음을 알린다.|Ivan argues with a devil who repeats his thoughts. Alyosha brings news of Smerdyakov’s death.|Иван спорит с чёртом, повторяющим его мысли. Алёша сообщает о смерти Смердякова.
`,
  `
20,14,3,15 쉰이 다 된 신사다. 재단이 좋은 갈색 웃옷은 낡았고 흰 모자는 철이 지났다. 그는 차를 권하기만 기다리는 사람처럼 앉아 있다.|A gentleman nearly fifty. His well-cut brown jacket is worn, his white hat out of season. He sits as if waiting to be offered tea.|Господину под пятьдесят. Коричневый пиджак хорошего покроя поношен, белая шляпа не по сезону. Сидит, словно ждёт приглашения к чаю.
3,14,3,15,79 너는 나야. 바로 나 자신인데 낯짝만 다른 거야. 넌 내가 이미 생각한 것만 말하지… 새로운 말은 한마디도 할 수 없어!|you are myself, myself, only with a different face. You just say what I am thinking ... and are incapable of saying anything new!|ты — я, сам я, только с другою рожей. Ты именно говоришь то, что я уже мыслю... и ничего не в силах сказать мне нового!
15,14,3,15,79 자네와 내 생각이 일치한다면 그야 내게 영광일 따름이지.|If I am like you in my way of thinking, it’s all to my credit|Если я схожусь с тобою в мыслях, то это делает мне только честь
3,14,3,15,79 너는 어리석고 천박해. 지독하게 어리석어.|You are stupid and vulgar. You are awfully stupid.|Ты глуп и пошл. Ты ужасно глуп.
15,14,3,15,79 이보게, 난 어쨌든 신사로 행동하고 싶고 또 그렇게 대접받고 싶다네.|My dear friend, above all things I want to behave like a gentleman and to be recognized as such|Друг мой, я все-таки хочу быть джентльменом и чтобы меня так и принимали
15,14,3,15,79 나는 인간을 진심으로 사랑하네. 아, 사람들이 나를 얼마나 모함했던가!|I love men genuinely, I’ve been greatly calumniated!|Я людей люблю искренно — о, меня во многом оклеветали!
15,14,3,15,79 비판이 없으면 그저 ‘호산나’만 남지. 하지만 호산나만으로는 삶에 부족해. 그 호산나가 의심의 도가니를 거쳐야 한다네. 뭐 그런 식이지.|Without criticism it would be nothing but one ‘hosannah.’ But nothing but hosannah is not enough for life, the hosannah must be tried in the crucible of doubt and so on, in the same style.|Без критики будет одна «осанна». Но для жизни мало одной «осанны», надо, чтоб «осанна»-то эта переходила через горнило сомнений, ну и так далее, в этом роде.
20,14,3,15 손님이 이반의 옛 사상까지 들춰내자 이반은 찻잔을 집어 던진다.|When the visitor dredges up Ivan’s old theories, Ivan flings his glass of tea at him.|Гость припоминает старые мысли Ивана. Иван швыряет в него стакан с чаем.
15,14,3,15,79 자기가 나를 꿈이라고 여기면서 꿈한테 유리잔을 집어 던지는군!|He takes me for a dream and throws glasses at a dream!|Сам же меня считает за сон и кидается стаканами в сон!
20,14,3 창을 두드리는 소리. 소파가 비었다. 방금 던진 유리잔이 멀쩡히 탁자 위에 있다.|A knock at the window. The sofa is empty. The glass he has just thrown stands on the table, intact.|Стук в окно. Диван пуст. Только что брошенный стакан цел и стоит на столе.
1,14,3,1 형, 스메르댜코프가 스스로 목숨을 끊었어. 조금 전에 소식을 들었어.|Ivan, Smerdyakov has taken his own life. I’ve only just heard.|Иван, Смердяков покончил с собой. Я только что узнал.
`,
);
scene(
  "court",
  4,
  1,
  `
오심|A Miscarriage of Justice|Судебная ошибка
이튿날 · 재판|Next day · Trial|На другой день · Суд
법원 앞에 마차가 늘어섰다. 재판을 구경하러 수도에서 온 사람들도 있었다.|Carriages lined the courthouse. Some had come from the capital to watch the trial.|У суда выстроились экипажи. На процесс приехали даже из столицы.
법원에 들어가 보세요. 이반 형이 증언하러 왔어요.|Come into court. Ivan is here to testify.|Заходите в суд. Иван пришёл давать показания.
카테리나가 내민 편지가 이반의 증언을 뒤집는다. 드미트리는 시베리아 유형과 20년의 강제노동을 선고받는다.|Katerina’s letter undoes Ivan’s testimony. Dmitri is sentenced to twenty years of hard labour in Siberia.|Письмо Катерины перевешивает показания Ивана. Дмитрий осуждён на двадцать лет каторги в Сибири.
`,
  `
20,2,3,2 이반이 삼천 루블을 재판장에게 건넨다. 피고석에서 드미트리가 몸을 일으킨다.|Ivan hands the court three thousand roubles. Dmitri rises in the dock.|Иван передаёт суду три тысячи рублей. Дмитрий встаёт со скамьи подсудимых.
3,2,3,2,85 아버지를 죽인 건 그자입니다. 형이 아닙니다. 그가 죽였고 제가 죽이라고 가르쳤습니다… 누가 아버지의 죽음을 바라지 않습니까?|It was he, not my brother, killed our father. He murdered him and I incited him to do it ... Who doesn’t desire his father’s death?|Убил отца он, а не брат. Он убил, а я его научил убить... Кто не желает смерти отца?..
20,2,3,8 열에 들뜬 이반이 끌려 나간다. 그를 지키려던 카테리나는 드미트리가 술에 취해 쓴 편지를 꺼낸다.|Ivan is led out delirious. To protect him, Katerina produces a letter Dmitri wrote when drunk.|Ивана в бреду уводят. Защищая его, Катерина достаёт письмо, написанное Дмитрием в пьяном виде.
8,2,2,8 여기, 아버지를 죽여서라도 삼천 루블을 갚겠다고 썼어요. 그이의 글씨예요.|Here. He wrote that he would repay the three thousand even if he had to kill his father. His own hand.|Вот. Он писал, что вернёт три тысячи, даже если придётся убить отца. Это его рука.
20,2 검사는 편지 속 예고와 돈을 하나로 엮었다. 변호인은 그 돈이 애초에 봉투에 있었는지 물었다. 자정이 지나 배심원들이 돌아왔다.|The prosecutor tied the threat to the money. The defence asked whether the envelope had ever held it. After midnight the jury returned.|Обвинитель связал угрозу с деньгами. Защитник спросил, были ли они в конверте. За полночь вернулись присяжные.
14,2,2,0,94 예, 유죄입니다!|Yes, guilty!|Да, виновен!
2,2,2,7,94 하느님과 그분의 최후의 심판을 두고 맹세합니다. 아버지의 피에 저는 죄가 없습니다! 카탸, 당신을 용서하오! 형제들, 친구들이여, 저 다른 여인에게 자비를 베푸시오!|I swear by God and the dreadful Day of Judgment I am not guilty of my father’s blood! Katya, I forgive you! Brothers, friends, have pity on the other woman!|Клянусь богом и Страшным судом его, в крови отца моего не виновен! Катя, прощаю тебе! Братья, други, пощадите другую!
`,
);
scene(
  "stone",
  5,
  1,
  `
바위 곁에서|By the Stone|У камня
재판 며칠 뒤 · 아침|Days later · Morning|Через несколько дней · Утро
드미트리에게 시베리아에서의 20년이 선고됐다. 탈출 계획이 오가는 사이, 다리에서 돌을 던지던 일류샤가 세상을 떠났다.|Dmitri faced twenty years in Siberia. While plans were made for his escape, Ilyusha, the boy from the bridge, died.|Дмитрию дали двадцать лет каторги. Пока обсуждали его побег, умер Илюша, тот мальчик с мостика.
아이들이 큰 바위 곁에 모였어요. 함께 가 주시겠어요?|The boys have gathered by the stone. Will you come with me?|Мальчики собрались у камня. Пойдёте со мной?
알료샤와 소년들은 일류샤를 기억하기로 약속한다.|Alyosha and the boys promise to remember Ilyusha.|Алёша и мальчики обещают помнить Илюшу.
`,
  `
20,9,1,11 아이들이 죽은 친구의 무덤에 빵 부스러기를 뿌렸다. 참새가 오면 심심하지 않을 거라고, 일류샤가 부탁했단다.|The boys scatter crumbs on their friend’s grave. Ilyusha asked for them. With sparrows visiting, he wouldn’t be lonely.|Мальчики крошат хлеб на могилу друга. Илюша просил об этом. С воробьями ему будет веселее.
1,9,1,11 다리 곁에서 우리가 이 아이에게 돌을 던졌다는 것도, 그 뒤로 얼마나 사랑하게 됐는지도 잊지 말자.|Let’s remember how we threw stones at him by the bridge, and how dearly we came to love him.|Запомним, как у моста бросали в него камни и как потом полюбили его.
1,9,1,11,97 마음속에 좋은 기억이 단 하나만 남아 있어도, 언젠가 그 기억이 우리를 구원할 수 있단다.|if one has only one good memory left in one’s heart, even that may sometime be the means of saving us.|И даже если и одно только хорошее воспоминание при нас останется в нашем сердце, то и то может послужить когда-нибудь нам во спасение.
11,9,1,11 우리가 정말 다시 살아나서 모두 만나게 될까요? 일류샤도요?|Will we really rise and see each other again? Ilyusha too?|Правда, мы все встанем из мёртвых и увидим друг друга? И Илюшечку?
1,9,1,11,97 반드시 다시 살아나고, 반드시 다시 만나서, 즐겁고 기쁘게 서로에게 있었던 일을 모두 이야기하게 될 거야.|Certainly we shall all rise again, certainly we shall see each other and shall tell each other with joy and gladness all that has happened!|Непременно восстанем, непременно увидим и весело, радостно расскажем друг другу всё, что было
11,9,1,11,97 언제나 이렇게, 평생 손에 손을 잡고! 까라마조프 만세!|And always so, all our lives hand in hand! Hurrah for Karamazov!|И вечно так, всю жизнь рука в руку! Ура Карамазову!
20,9 아이들은 손을 잡고 추도 식사에 가려고 길을 나섰다. 나는 수첩을 덮었다. 그제야 마을을 떠날 수 있을 것 같았다.|Hand in hand, the boys set off for the funeral meal. I closed my notebook. Now, at last, I could leave the town.|Взявшись за руки, мальчики пошли на поминки. Я закрыл тетрадь. Теперь я мог покинуть город.
`,
);

[
  "",
  "day",
  "amber",
  "dusk",
  "night",
  "night",
  "dusk",
  "night",
  "day",
  "",
].forEach((v, i) => (chapters[i].lighting = v));
