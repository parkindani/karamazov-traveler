world.blurb =
  "표도르의 집에 세 아들이 모였다. 유산과 사랑을 둘러싼 다툼 끝에 아버지가 죽고, 세 형제는 저마다 다른 방식으로 책임을 묻는다.|Three brothers gather at Fyodor’s house. A quarrel over love and money ends in their father’s death. Each brother must reckon with his share of guilt.|В доме Фёдора Павловича собрались трое сыновей. Спор о деньгах и любви кончается гибелью отца. Каждому брату предстоит ответить за свою долю вины.";
world.note =
  "수첩에서 인용 대사의 러시아어 원문과 콘스턴스 가넷의 영어판 출처를 볼 수 있습니다. 한국어 대사는 이 작품을 위해 옮기고 각색했습니다. 음악은 러시아 민요 편곡과 창작곡입니다.|Marked passages use the Russian text, Constance Garnett’s English translation and a new Korean translation. The rest is adapted for the traveller. Music includes a Russian folk arrangement and an original score.|Отмеченные реплики — цитаты из романа, перевод Констанс Гарнетт и новый корейский перевод. Остальное — адаптация для путника. Звучат обработка русской народной песни и авторская музыка.";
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
4,1,4,5 장로님, 제가 이렇게 까부는 게 눈에 거슬리십니까? 어차피 비웃음을 살 테니 제가 먼저 광대가 되는 겁니다.|Does my clowning offend you, Father? They will laugh at me anyway, so I play the fool first.|Вас оскорбляет моё шутовство, старец? Всё равно засмеют, так я уж сам первый стану шутом.
5,1,4,5 집에 계시듯 편히 계십시오. 무엇보다 그리 부끄러워하지 마세요. 괴로움은 거기서 옵니다.|Be at home here. Above all, don’t be so ashamed of yourself. That is the root of your distress.|Будьте как дома. А главное, не стыдитесь так самого себя. От этого и вся беда.
4,1,4,5 그렇다면 제 본모습을 다 보여도 된다는 말씀이군요! 영생을 얻으려면 어떻게 해야 합니까?|So I may show you what I really am! What must I do to gain eternal life?|Так можно мне быть в натуральном виде! Что же мне делать, чтобы получить вечную жизнь?
5,1,4,5,8 무엇보다도 자기 자신에게 거짓말을 하지 마십시오.|Above all, don’t lie to yourself.|Главное, самому себе не лгите.
5,1,4,5 제 거짓말에 귀 기울이다 보면 자신에게서도 남에게서도 진실을 알아보지 못합니다. 그러면 존경도 사랑도 잃지요.|Listen to your own lies long enough and you cease to recognise truth in yourself or in others. Respect goes, and love with it.|Слушая собственную ложь, перестаёшь различать правду и в себе, и в других. Теряешь уважение, а с ним и любовь.
20,1,1,5 노인은 잠시 밖에서 기다리던 여인들을 만난다. 아이를 잃은 어머니는 아들의 작은 신발을 떠올리며 운다.|The elder goes out to the women waiting for him. A mother weeps at the thought of her dead son’s little shoes.|Старец выходит к ожидающим его женщинам. Мать плачет, вспоминая башмачки умершего сына.
5,1,1,5 울도록 두어야 합니다. 슬퍼하던 그 아이를 떠올릴 때마다 언젠가는 고요한 기쁨이 찾아옵니다.|Let her weep. One day the very memory of the child she mourns will bring quiet joy.|Дайте ей выплакаться. Когда-нибудь сама память о ребёнке, о котором она скорбит, принесёт ей тихую радость.
20,1,1,3 암자 안에서는 이반의 논문을 두고 논쟁이 한창이었다. 교회와 국가를 논하던 이야기가 영생과 도덕에 가 닿았다.|Inside, a quarrel over Ivan’s article has shifted from Church and State to immortality and morals.|В келье спорят о статье Ивана. От церкви и государства разговор перешёл к бессмертию и нравственности.
3,1,3,5 영혼의 불멸을 믿지 않는다면 덕도 없다는 말입니다.|I mean that without belief in immortality there is no virtue.|Я говорю, что без веры в бессмертие нет добродетели.
5,1,3,5 그 문제가 아직 마음속에서 풀리지 않았군요. 그래서 당신이 괴로운 겁니다.|The question is still unsettled in your heart. That is why it torments you.|Этот вопрос ещё не решён в вашем сердце. Оттого он вас и мучает.
20,1,4,2 한 시간이나 늦게 도착한 드미트리는 아버지에게 정중히 절했다. 두 사람의 예의는 오래가지 못했다.|An hour late, Dmitri bows formally to his father. The courtesies are short-lived.|Опоздав на час, Дмитрий почтительно кланяется отцу. Вежливости обоих хватает ненадолго.
4,1,4,2 저 녀석은 약혼녀를 두고도 그루셴카를 쫓아다닙니다. 제게 돈까지 요구하면서요!|He has a fiancée, yet he runs after Grushenka. And he demands money from me!|У него невеста, а он за Грушенькой бегает. Да ещё с меня денег требует!
20,1,4,2 아버지 역시 그루셴카를 기다린다. 그녀에게 주려고 따로 봉해 둔 돈이 삼천 루블이다.|The father too is waiting for Grushenka. He has sealed three thousand roubles in an envelope for her.|Отец и сам ждёт Грушеньку. Для неё он запечатал в конверт три тысячи рублей.
2,1,4,2 어머니에게 물려받을 몫을 달라고 한 겁니다. 아버지는 저 여자를 차지하려고 제 빚문서를 사들이기까지 했어요!|I asked for my share of Mother’s estate. He even tried to use my debts to win that woman!|Я требовал свою долю материнского наследства. Он даже моими долгами хотел воспользоваться, чтобы заполучить эту женщину!
4,1,4,2 그럼 술집에서 그 불쌍한 대위를 수염째 끌어낸 게 누구냐? 그 집 어린 아들이 달려와 울었다더구나.|Who dragged that poor captain out of the tavern by the beard? His little son came running and wept.|А кто бедного капитана за бороду из трактира вытащил? Сынишка прибежал, плакал.
2,1,4,2 그 일은 후회합니다. 하지만 그 불행한 사람을 저한테 보낸 건 누구였습니까?|I bitterly regret it. But who sent the poor fellow to me?|Горько каюсь в этом. Но кто ко мне несчастного послал?
2,1,4,2,12 이런 인간이 왜 살아 있는 거야!|Why is such a man alive?|Зачем живет такой человек!
20,1,5,2 장로가 비틀거리며 일어선다. 드미트리의 발치에 이마가 닿는다. 아무도 웃지 않는다.|The elder staggers to his feet, then bows until his forehead touches the floor at Dmitri’s feet. Nobody laughs.|Старец с трудом встаёт и кланяется Дмитрию в ноги до земли. Никто не смеётся.
2,1,5,2 아, 하느님!|Oh, my God!|О господи!
20,1,1,5 드미트리는 얼굴을 가리고 뛰쳐나갔다. 장로는 알료샤에게 자신의 곁을 떠나 형들 곁으로 가라고 일렀다.|Dmitri covers his face and runs out. The elder tells Alyosha to leave him and be with his brothers.|Дмитрий закрывает лицо и выбегает. Старец велит Алёше оставить его и быть с братьями.
`,
);
Object.assign(chapters.at(-1), {
  lighting: "",
  books: [7, 8, 9, 10, 11, 12],
  legacy: [0, 4, 12, 13, 17, 18],
});

scene(
  "poor",
  6,
  0,
  `
구겨진 지폐|The Crumpled Notes|Смятые деньги
이튿날 · 낮|Next day · Noon|Назавтра · Полдень
작은 다리에서 소년들이 돌을 던졌다. 혼자 여섯을 상대하던 일류샤가 알료샤의 손가락을 물었다.|Boys threw stones by the bridge. Ilyusha, alone against six, bit Alyosha’s finger.|У мостика мальчики бросались камнями. Илюша, один против шестерых, укусил Алёшу за палец.
스네기료프 대위의 셋방으로 가 보세요. 그 아이 아버지예요.|Visit Captain Snegiryov at his lodgings. He’s the boy’s father.|Зайдите к капитану Снегирёву. Он отец мальчика.
일류샤의 아버지는 모욕의 대가처럼 느껴지는 돈을 짓밟는다.|Ilyusha’s father tramples the money that seems to put a price on his humiliation.|Отец Илюши топчет деньги, словно ими можно оплатить его позор.
`,
  `
20,5,1,9 비좁은 셋방에 여섯 식구가 산다. 침상 너머에서 알료샤를 물었던 아이가 벌떡 몸을 일으켰다.|Six people live in this cramped room. The boy who bit Alyosha sits bolt upright behind the curtain.|В тесной комнате живут шестеро. За занавеской вскакивает мальчик, укусивший Алёшу.
10,5,1,9 아빠! 아빠를 찾아왔어요! 그 사람한테 무릎 꿇지 마세요!|Papa! He’s come for you! Don’t go down on your knees to him!|Папа! Он к тебе пришёл! Не становись перед ним на колени!
9,5,1,9 제 아들이 손가락을 물었다고요? 그럼 제가 여기서 당장 혼쭐을 내 줄까요?|My son bit your finger? Shall I punish him here and now?|Мой сын вам палец прокусил? Прикажете сейчас же его наказать?
1,5,1,9 그러지 마세요. 제가 먼저 사과드리러 왔습니다. 우리 둘이 밖에서 걸으며 이야기할까요?|Please don’t. I came to ask your forgiveness. Could we take a walk, just the two of us?|Не надо. Я сам пришёл просить у вас прощения. Не пройтись ли нам вдвоём?
9,5,1,9 댁의 형이 내 수염을 쥐고 주점에서 끌어냈지요. 아들 녀석이 그 손에 입을 맞추며 날 놓아 달라고 빌었습니다.|Your brother dragged me out of the tavern by my beard. My little son kissed his hand and begged him to let me go.|Ваш брат за бороду выволок меня из трактира. Сын целовал ему руку, просил отпустить меня.
9,11,1,9 반 아이들이 내 수염을 두고 수세미라고 놀립니다. 아이는 날더러 결투를 하래요. 내가 죽으면 식구들을 누가 먹여 살립니까?|The boys call my beard a wisp of tow. He wants me to fight a duel. Who feeds the family if I die?|Мальчики мою бороду мочалкой прозвали. Сын просит вызвать обидчика на дуэль. А кто накормит семью, если я погибну?
9,11,1,9 어제는 저 돌 옆에서 내 목에 매달리더군요. 아무도 우리를 모르는 마을로 떠나자고요.|Yesterday he put his arms round my neck by that stone. Let’s go somewhere nobody knows us, he said.|Вчера у того камня он обнял меня за шею. Уедем, говорит, туда, где нас никто не знает.
1,11,1,9 형은 대위님이 원하신다면 사람들 앞에서 무릎을 꿇을 겁니다. 그리고 이건 형의 돈이 아닙니다.|My brother would kneel before you in public if you asked. And this money isn’t his.|Брат по вашей просьбе на людях встанет на колени. А деньги эти не его.
1,5,1,9 카테리나 이바노브나가 보냈습니다. 이백 루블입니다.|Katerina Ivanovna sent me. Two hundred roubles.|Меня прислала Катерина Ивановна. Вот двести рублей.
9,11,1,9 이거면 검은 말 한 필을 사고도 남겠소. 아이를 마부석에 앉히고, 나는 옆에서 걸어가고…|Enough for a little black horse, and more. The boy could drive. I’d walk beside him…|Хватит на вороную лошадку, ещё и останется. Мальчик будет править, а я пешком рядом…
9,11,1,9 아내의 약값도, 니노치카의 치료비도… 그런데 잠깐, 선생. 재미있는 재주 하나 보여 드릴까요?|Medicine for my wife, treatment for Nina… But wait, sir. Shall I show you a trick?|И жене на лекарства, и Ниночке на лечение… А постойте, сударь. Показать вам фокус?
20,11,1,9 마을 끝 들판. 대위는 웃는 얼굴로 두 장의 지폐를 구겨 땅바닥에 내동댕이친다.|At the edge of town, the captain smiles, crushes both notes and flings them down.|За городом капитан с улыбкой комкает обе бумажки и швыряет на землю.
9,11,1,9,32 당신을 보낸 분께 이 수세미가 제 명예를 팔지는 않는다고 전해 주십시오!|Tell those who sent you that the wisp of tow does not sell his honor|Доложите пославшим вас, что мочалка чести своей не продает-с!
9,11,1,9 당신에게 수치를 판다면 집에 가서 내 아들에게 뭐라고 하겠소?|If I sold you my shame, what could I say to my son at home?|Если я вам свой стыд продам, что же я дома сыну скажу?
20,11,1 대위는 몸을 숙여 달리다 멀리서 한 번 돌아보았다. 알료샤는 모래 묻은 지폐를 펴서 주머니에 넣었다.|The captain runs off, bent double, looking back once. Alyosha smooths the sandy notes and pockets them.|Капитан убегает согнувшись и раз оглядывается. Алёша расправляет испачканные песком бумажки и прячет их.
`,
);
Object.assign(chapters.at(-1), {
  lighting: "day",
  books: [28, 31, 32],
  legacy: [4, 8, 9, 11, 12],
});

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
3,3,1,3 난 봄에 돋는 끈적끈적한 잎사귀들이 좋아. 삶의 의미를 알기 전부터 삶이 좋단 말이야.|I love the sticky little leaves in spring. I love life before I can make sense of it.|Я люблю клейкие весенние листочки. Люблю жизнь ещё прежде, чем пойму её смысл.
1,3,1,3 형은 벌써 절반을 해낸 거야. 이제 나머지 절반을 위해 애써야지.|That’s half the work done, brother. Now you must try for the other half.|Половина дела уже сделана, брат. Теперь постарайся ради второй половины.
3,3,1,3 난 신이 있다고 치자고 말하는 거야. 다만 신이 만든 이 세상과 화해할 수가 없어. 특히 아이들이 겪는 일을 생각하면.|Let us grant that God exists. I cannot reconcile myself to His world. Especially when I think of the children.|Пусть Бог есть. Но с созданным им миром я примириться не могу. Особенно когда думаю о детях.
3,3,1,3 장군이 사냥개를 다치게 한 어린 농노를 그 어머니가 보는 앞에서 개들에게 내주었어. 그런 사람을 어찌할까?|A general set his dogs on a little serf for hurting a hound. The mother was made to watch. What would you do to that man?|За ушибленную собачью лапу генерал затравил крепостного мальчика на глазах матери. Что с ним сделать?
1,3,1,3 총살해야지! …내가 방금 무슨 말을 한 거지?|Shoot him! …What have I just said?|Расстрелять! …Что же я сейчас сказал?
3,3,1,3 마지막에 온 세상이 화해한다 해도, 그걸 위해 울어야 했던 아이의 눈물은 누가 감히 용서할 수 있겠니?|Even if the world is reconciled in the end, who dares forgive the tears a child shed to pay for it?|Пусть в конце всё примирится. Но кто смеет простить слёзы ребёнка, которыми заплачено за гармонию?
3,3,1,3 네가 인류의 행복을 지을 건축가라면, 그 아이 하나를 괴롭혀야만 주춧돌을 놓을 수 있다면, 그래도 지을 테냐?|If you were the architect of human happiness, and could lay its foundation only by tormenting one child, would you build it?|Если бы ты строил человеческое счастье и для фундамента пришлось бы замучить одного ребёнка, согласился бы ты строить?
1,3,1,3 아니. 동의하지 않겠어.|No. I wouldn’t agree.|Нет. Не согласился бы.
3,3,1,3,36 알료샤, 내가 받아들이지 않는 건 신이 아니야. 다만 그분께 입장권을 더없이 공손히 돌려드리는 거야.|It’s not God that I don’t accept, Alyosha, only I most respectfully return Him the ticket.|Не бога я не принимаю, Алеша, я только билет ему почтительнейше возвращаю.
1,3,1,3 하지만 모두를 용서할 권리를 가진 분을 잊었어. 스스로 죄 없는 피를 흘린 분 말이야.|You’ve forgotten the One entitled to forgive everyone. He gave His own innocent blood.|Ты забыл Того, Кто вправе всех простить. Он сам отдал свою невинную кровь.
3,3,1,3 그분을 잊었겠니? 그분이 나오는 시를 한 편 지어 뒀어. 제목은 대심문관이야.|How could I forget Him? I composed a poem about Him. It’s called The Grand Inquisitor.|Как же я мог забыть Его? Я сочинил о Нём поэму. Она называется «Великий инквизитор».
20,13,18,19 이반의 서사시. 16세기 세비야에 돌아온 그리스도는 그날 밤 아흔 살 대심문관의 감옥에 갇힌다.|In Ivan’s poem Christ returns to sixteenth-century Seville. That night He is a prisoner of the ninety-year-old Inquisitor.|В поэме Ивана Христос возвращается в Севилью XVI века. К ночи Он в темнице девяностолетнего инквизитора.
3,13,18,19 불과 어제 백 명 가까운 이단자가 불탄 거리야. 사람들은 그분을 단번에 알아봤어. 장님이 눈을 뜨고, 관 속 소녀가 일어났지.|Almost a hundred heretics burned here yesterday. The people knew Him at once. A blind man saw. A girl rose from her coffin.|Вчера здесь сожгли чуть не сотню еретиков. Народ сразу узнал Его. Слепой прозрел. Из гроба поднялась девочка.
3,13,18,19 그런데 노인이 손가락질 한 번 하니 그 많은 군중이 갈라지고, 병사들이 그분을 잡아갔어.|Then one gesture from the old man parted that crowd and the guards took Him away.|Но стоило старику указать пальцем, как толпа расступилась и стража увела Его.
19,13,18,19,37 어찌하여 우리를 방해하러 오셨소?|Why, then, art Thou come to hinder us?|Зачем же ты пришел нам мешать?
19,13,18,19 대답하지 마시오. 그대가 이미 말한 것에 단 한마디도 덧붙일 권리가 없으니까. 광야에서 받았던 세 가지 물음을 기억하오?|Don’t answer. You have no right to add a word to what You already said. Remember the three questions in the wilderness?|Не отвечай. Ты не вправе прибавить ни слова к уже сказанному. Помнишь три вопроса в пустыне?
19,13,18,19 돌을 빵으로 만들지 않으셨지. 배고픈 사람에게 빵을 주고 그 양심까지 맡아 줄 자가 누가 되겠소?|You refused to turn stones to bread. Who will feed the hungry now and take charge of their conscience?|Ты не обратил камни в хлебы. Кто же накормит голодных и возьмёт на себя их совесть?
19,13,18,19 빵으로 매수한 순종은 무슨 자유냐고 그대는 묻겠지. 그러나 수백만의 약한 이들이 하늘의 빵을 위해 땅의 빵을 버릴 수 있겠소?|You will say obedience bought with bread is no freedom. But can millions of weak people forgo earthly bread for the bread of heaven?|Ты скажешь, что послушание, купленное хлебом, не свобода. Но могут ли миллионы слабых отказаться от земного хлеба ради небесного?
19,13,18,19,37 인간의 자유를 거두기는커녕 그대는 그 자유를 더 크게 만들었소!|Instead of taking men’s freedom from them, Thou didst make it greater than ever!|вместо того чтоб овладеть свободой людей, ты увеличил им ее еще больше!
19,13,18,19 성전 꼭대기에서도 그대는 뛰어내리지 않았소. 기적으로 강요된 믿음을 원치 않았으니까. 그런데 사람은 신보다 기적을 더 갈구하오.|You would not jump from the Temple. You wanted no faith compelled by a miracle. Yet man craves miracles more than God.|С крыла храма ты не бросился. Не захотел веры по принуждению чуда. А человек жаждет чуда больше, чем Бога.
19,13,18,19 끝으로 그대는 지상의 모든 왕국을 거절했소. 황제의 칼을 받았다면 온 인류가 함께 경배할 대상을 얻었을 텐데.|Last, You refused all the kingdoms of the earth. Had You accepted Caesar’s sword, mankind would have had a single object of worship.|Наконец ты отверг все земные царства. Прими ты меч кесаря, человечество получило бы единую святыню.
19,13,18,19 우리는 그 칼을 받았소. 사람들은 양심을 우리 손에 맡기고 어린아이처럼 행복해질 거요. 비밀을 짊어진 우리만 빼고.|We took that sword. They’ll entrust their consciences to us and be happy as children. Only we who carry the secret will suffer.|Мы взяли меч. Люди вручат нам свою совесть и будут счастливы, как дети. Страдать будем лишь мы, хранящие тайну.
19,13,18,19 기적과 신비와 권위. 그대가 거절한 셋을 우리는 받아들였소. 내일 나는 그대를 불태울 것이오.|Miracle, mystery and authority. We took up all three things You refused. Tomorrow I shall burn You.|Чудо, тайна и авторитет. Мы приняли всё, что ты отверг. Завтра я сожгу тебя.
1,3,1,3 형의 시는 예수님을 찬양하고 있잖아! 형이 의도한 것과 정반대로. 그 노인은 도대체 누굴 믿는 거야?|Your poem praises Christ! The opposite of what you meant. Whom does that old man believe in?|Твоя поэма прославляет Христа! Совсем не то, что ты хотел. В кого же верит этот старик?
3,3,1,3 그게 노인의 비밀이야. 그는 신을 믿지 않아. 그래도 인간을 사랑하는 마음만은 버리지 못했다면 어떨까?|That’s his secret. He has no faith in God. What if he still can’t stop loving humanity?|Вот его тайна. Он в Бога не верит. А если он всё-таки не в силах разлюбить человечество?
1,3,1,3 결말은 어떻게 돼?|How does it end?|Чем же всё кончается?
20,13,18,19 죄수는 침묵한 채 노인의 핏기 없는 입술에 가만히 입을 맞춘다. 노인이 감옥 문을 열어 준다.|The prisoner silently kisses the old man’s bloodless lips. The old man opens the prison door.|Узник молча целует бескровные губы старика. Старик открывает дверь темницы.
1,3,1,3,37 그럼 노인은요?|And the old man?|А старик?
3,3,1,3,37 입맞춤은 노인의 가슴속에서 불타고 있지만, 노인은 여전히 제 생각을 고수하지.|The kiss glows in his heart, but the old man adheres to his idea.|Поцелуй горит на его сердце, но старик остается в прежней идее.
1,3,1,3 형도 그 노인과 같은 생각이야? 그렇게 살면서 어떻게 봄 잎사귀를 사랑할 수 있어?|Are you with that old man too? How will you live and still love your spring leaves?|И ты со стариком? Как же ты будешь жить и любить свои весенние листочки?
3,3,1,3 내겐 까라마조프의 힘이 있지. 이제 너까지 나를 버리면 세상에서 누굴 붙잡아야 할지 모르겠다.|I have the Karamazov strength. But if you abandon me too, I don’t know whom I’ll have left.|У меня карамазовская сила. Но если и ты от меня отступишься, кто у меня останется?
20,3,1,3 알료샤는 자리에서 일어나 형의 입술에 입을 맞춘다. 이반이 웃음을 터뜨린다.|Alyosha rises and kisses his brother on the lips. Ivan bursts out laughing.|Алёша встаёт и целует брата в губы. Иван разражается смехом.
3,3,1,3 표절이야! 내 시에서 훔친 거잖아. …그래도 고맙다.|Plagiarism! You stole that from my poem. …Thank you all the same.|Плагиат! Ты это у меня из поэмы украл. …А всё-таки спасибо.
20,3,1,3 두 사람은 각자 반대쪽으로 걸어가기로 했다. 알료샤는 뒤돌아서서 형의 오른쪽 어깨가 왼쪽보다 처져 있는 것을 보았다.|They agree to go opposite ways. Alyosha turns and notices that Ivan’s right shoulder hangs lower than his left.|Братья условились разойтись в разные стороны. Алёша оглянулся и заметил, что правое плечо Ивана ниже левого.
`,
);
Object.assign(chapters.at(-1), {
  lighting: "amber",
  books: [36, 37],
  legacy: [5, 8, 11, 14, 16, 18, 22, 26, 27, 28, 31],
});

scene(
  "abbey",
  7,
  0,
  `
조시마의 젊은 날|Zosima’s Youth|Юность Зосимы
저녁 · 수도원|Evening · Monastery|Вечер · Монастырь
장로의 마지막 밤이 다가왔다. 알료샤는 머리맡에서 들은 이야기를 훗날 글로 남겼다.|The elder’s last night drew near. Alyosha would write down the story he heard at the bedside.|Приближалась последняя ночь старца. Алёша позднее записал рассказ, услышанный у его постели.
수도원에 서둘러 가세요. 장로님이 아직 장교였을 때 이야기를 하세요.|Hurry to the monastery. The elder is speaking of his life as an officer.|Спешите в монастырь. Старец рассказывает, как был офицером.
결투를 포기한 젊은 조시마에게 한 신사가 14년 전의 살인을 고백한다.|After Zosima renounces a duel, a visitor confesses a murder committed fourteen years earlier.|После отказа Зосимы от дуэли гость признаётся ему в убийстве четырнадцатилетней давности.
`,
  `
1,1,1,5 장로님, 어제 왜 형에게 절하셨어요?|Father, why did you bow to my brother yesterday?|Отче, зачем вы вчера поклонились моему брату?
5,1,1,5 그 애를 기다리는 큰 고통에 절한 걸세. 알렉세이, 형을 찾아가게. 자네 얼굴만 봐도 그 애가 멈출지 모르니.|I bowed to the terrible suffering awaiting him. Go to him, Alexey. The sight of your face may yet hold him back.|Я поклонился великому страданию, что ждёт его. Ступай к нему, Алексей. Может, один твой вид его удержит.
5,1,1,5 자네는 열일곱에 세상을 떠난 내 형 마르켈을 닮았어. 죽음을 앞둔 형은 새들에게까지 용서를 청했지.|You remind me of my brother Markel, who died at seventeen. As he lay dying, he begged forgiveness even of the birds.|Ты напоминаешь мне брата Маркела. Он умер семнадцати лет. Перед смертью даже у птиц просил прощения.
5,1,1,5 형은 우리 모두가 다른 모든 사람에게 죄가 있다고 했네. 그리고 그중에서도 자기가 가장 큰 죄인이라고.|He said each of us is guilty before everyone, and he more than any other.|Он говорил, что каждый из нас перед всеми виноват, а он больше всех.
5,1,1,5 내 속명이 지노비였을 때의 일이네. 사랑하던 여자가 결혼했다는 걸 알고 그 남편에게 결투를 신청했지.|My name was Zinovy then. When I learnt the woman I loved had married, I challenged her husband.|Тогда меня звали Зиновием. Я узнал, что любимая женщина замужем, и вызвал её мужа на дуэль.
20,10,16 새벽. 새들이 노래한다. 장교는 어제 자신이 때린 당번병 아파나시의 꼿꼿한 뒷모습을 떠올린다.|Dawn. Birds sing. The young officer remembers his orderly Afanasy standing stiffly as he struck him yesterday.|Рассвет. Поют птицы. Офицер вспоминает, как навытяжку стоял вчера Афанасий, когда он его бил.
16,10,16 그 청년은 차렷 자세로 내 앞에 서서 눈 하나 깜박이지 않았다. 어머니가 낳아 기른 사람을 내가 왜 마음대로 때려도 된단 말인가?|He stood at attention without blinking. A mother gave birth to him and raised him. What gave me the right to strike him?|Он стоял навытяжку и не моргнул. Мать родила его, вырастила. Кто дал мне право бить его?
16,10,16 아파나시, 어제 내가 자네 뺨을 두 번이나 때렸어. 나를 용서해 주게.|Afanasy, yesterday I struck you twice in the face. Forgive me.|Афанасий, вчера я дважды ударил тебя по лицу. Прости меня.
20,11,16 부하의 발 앞에 엎드렸던 그는 숲으로 달려간다. 상대의 첫발이 뺨을 스친다. 지노비는 자기 차례를 포기한다.|From his servant’s feet he hurries to the clearing. His opponent’s shot grazes his cheek. Zinovy refuses his turn.|Поклонившись слуге в ноги, он спешит на поляну. Пуля задевает щёку. Зиновий отказывается от своего выстрела.
16,11,16,0,41 저 자신이 당신보다 열 배는 못한 인간입니다. 어쩌면 그보다 더할 겁니다.|I am ten times worse than you and more, maybe.|Сам я хуже вас в десять крат, а пожалуй, еще и того больше.
20,11,16 입회인들이 군복의 명예를 더럽혔다며 소리쳤다. 지노비는 미리 사직서를 냈다고 답했다.|The seconds shout that he has disgraced the uniform. Zinovy tells them he has already resigned.|Секунданты кричат, что он опозорил мундир. Зиновий отвечает, что уже подал в отставку.
16,11,16 사람을 죽이는 건 명예롭고 잘못을 인정하는 일은 수치스럽다니요. 이 풀과 하늘을 좀 보십시오. 오늘은 살아 있다는 게 참 좋습니다.|Honour in killing a man and shame in admitting a wrong? Look at this grass, this sky. What a joy to be alive today.|Убить человека — честь, а признать вину — позор? Посмотрите на траву, на небо. Как хорошо сегодня жить!
20,12,16,17 마을에서 그 결투가 화제가 되자 존경받는 가장 미하일이 밤마다 찾아왔다. 한 달째 되던 날 그는 문득 말이 끊겼다.|As talk of the duel spreads, Mikhail, a respected family man, visits every night. A month passes. One evening he breaks off mid-sentence.|О дуэли заговорили в городе. Уважаемый отец семейства Михаил стал приходить каждый вечер. Через месяц он вдруг прервал разговор.
17,12,16,17 용서를 청하던 바로 그 순간, 남들이 비웃을까 두렵지 않으셨습니까?|At the very instant you asked forgiveness, weren’t you afraid they’d laugh?|Когда вы просили прощения, вам не было страшно, что над вами засмеются?
16,12,16,17 당번병 앞에 엎드린 뒤였으니까요. 거기까지 가는 게 어려웠지, 그다음부터는 쉬웠습니다.|I had already knelt before my orderly. That was the hard part. After that it was easy.|Я уже поклонился своему денщику. Вот это было трудно. А потом легко.
17,12,16,17 낙원은 우리 각자의 마음에 있습니다. 다만 어째서 그 낙원으로 들어가는 일이 이리 힘든지.|Paradise is hidden in each of us. Why is it so hard to enter it?|Рай скрыт в каждом из нас. Но как трудно в него войти!
17,12,16,17,41 저는… 아십니까… 제가… 사람을 죽였습니다.|I ... do you know ... I murdered some one.|Я... знаете ли вы... я... человека убил.
16,12,16,17,41 무슨 말씀이십니까?|What are you saying?|Что вы это?
20,12,16,17 십사 년 전, 그는 사랑하던 여인을 죽였다. 혐의를 받은 하인은 재판을 받기도 전에 병으로 죽었다.|Fourteen years ago he killed the woman he loved. A servant fell under suspicion and died of illness before trial.|Четырнадцать лет назад он убил любимую женщину. Заподозрили слугу. Тот умер от болезни до суда.
17,12,16,17 일이 바쁘면 잊을 줄 알았지요. 결혼을 하고 아이를 낳았습니다. 아이의 뺨에 입을 맞추려는데 그 피가 생각났습니다.|I thought work would make me forget. I married, I had children. I went to kiss a child’s cheek and remembered the blood.|Я думал забыться в трудах. Женился, родились дети. Наклонился поцеловать ребёнка и вспомнил кровь.
17,12,16,17 자수하면 내 아이들은 평생 살인자의 자식이 됩니다. 나는 그 아이들에게 어떤 기억을 남기겠습니까?|If I confess, my children will forever be a murderer’s children. How will they remember me?|Если я признаюсь, дети навек останутся детьми убийцы. Какую память я им оставлю?
16,12,16,17,41 모든 것은 지나가고 진실 하나만 남습니다. 아이들도 자라면 그 위대한 결심이 얼마나 고결한 것이었는지 알 겁니다.|Everything passes, only the truth remains. Your children will understand, when they grow up, the nobility of your resolution.|Всё минется, одна правда останется. Дети поймут, когда вырастут, сколько в великой решимости вашей было великодушия.
17,12,16,17,41 십사 년을 지옥에서 살았습니다. 고통을 겪고 싶습니다. 고통을 받아들이고 살기 시작하겠습니다.|Fourteen years I’ve been in hell. I want to suffer. I will take my punishment and begin to live.|Четырнадцать лет был во аде. Пострадать хочу. Приму страдание и жить начну.
20,12,16,17 두 주가 넘도록 그는 저녁마다 결심을 바꿨다. 마침내 지노비가 요한복음에서 한 구절을 짚어 주었다.|For over a fortnight he changes his mind every evening. Finally Zinovy points to a passage in the Gospel of John.|Больше двух недель он каждый вечер меняет решение. Наконец Зиновий указывает ему строку из Евангелия от Иоанна.
16,12,16,17 한 알의 밀이 땅에 떨어져 죽지 않으면 한 알 그대로 남지만, 죽으면 많은 열매를 맺습니다.|A grain of wheat that falls to the ground remains alone unless it dies. If it dies, it bears much fruit.|Если пшеничное зерно, упав в землю, не умрёт, оно останется одно. Если умрёт, принесёт много плода.
17,12,16,17 책 한 권을 내미는 건 쉽겠지요. 내일 아침 저 집 문턱을 넘어야 하는 건 접니다.|It’s easy to hand me a book. I am the one who must cross that threshold tomorrow morning.|Легко вам подать книгу. А завтра утром переступить порог придётся мне.
16,12,16,17,41 가서 고백하십시오.|Go and confess|Идите и объявите
20,12,16,17 그는 자정에 다시 왔다가 말없이 떠났다. 이튿날 축하객들 앞에서 범행을 밝혔다. 사람들은 그가 병들어 헛소리를 한다고 여겼다.|At midnight he returned and left again. Next day he confessed before his guests. They put it down to illness.|В полночь он вернулся и снова ушёл. Назавтра он признался перед гостями. Все сочли его больным.
20,12,16,17 증거로 내민 장신구와 편지조차 사람들을 설득하지 못했다. 병석에 누운 그는 지노비를 마지막으로 불렀다.|Even the jewels and letters he produced failed to persuade them. On his sickbed he calls for Zinovy one last time.|Даже драгоценности и письма никого не убедили. Больной в последний раз зовёт Зиновия.
17,12,16,17 이제야 아이들의 얼굴을 똑바로 보며 사랑할 수 있소. 그런데 마지막 비밀 하나가 더 남았습니다.|At last I can look my children in the face and love them. Yet I have one last secret.|Теперь я могу смотреть детям в глаза и любить их. Но у меня осталась последняя тайна.
17,12,16,17,41 제가 왜 다시 찾아왔는지 아십니까? 당신을 죽이러 왔던 겁니다!|You know what I came back for? I came to kill you!|Знаешь ли, для чего я входил? Я ведь убить тебя приходил!
17,12,16,17 나를 묶어 두는 사람이 당신 하나뿐이라고 생각했지요. 그런데 당신을 껴안고는 그냥 나왔습니다. 그날 하느님이 이기셨어요.|I thought you were the one person binding me. Instead I embraced you and left. God prevailed that night.|Мне казалось, вы один связываете меня. А я обнял вас и ушёл. В ту ночь Бог победил.
5,1,1,5 그 말은 그가 죽기 전 병상에서 내게 해 준 말일세. 내 앞에서만큼은 더 숨을 곳이 없었다는 거야.|He told me that on his deathbed. In my presence he had nowhere left to hide.|Это он открыл мне на смертном одре. От меня одного он уже не мог скрыться.
5,1,1,5 일주일 뒤 그는 세상을 떠났네. 나는 수도원에 들어갔고, 오늘까지 하루도 빠짐없이 미하일을 위해 기도했어.|He died a week later. I entered the monastery. To this day I pray for Mikhail every day.|Через неделю он умер. Я ушёл в монастырь и с тех пор каждый день молюсь за Михаила.
`,
);
Object.assign(chapters.at(-1), {
  lighting: "dusk",
  books: [40, 41],
  legacy: [4, 5, 7, 8, 9, 12, 16, 17, 18, 20, 21, 22, 26, 27, 30, 32],
});

scene(
  "grush",
  8,
  0,
  `
파 한 뿌리|An Onion|Луковка
장로가 죽은 날 · 밤|Night of the elder’s death|Ночь после кончины старца
장로의 시신에서 예상보다 일찍 냄새가 났다. 기적을 바라던 사람들은 수군댔다. 알료샤는 수도원을 나섰다.|The elder’s body began to smell sooner than expected. Those hoping for a miracle whispered. Alyosha left the monastery.|От тела старца слишком скоро пошёл запах. Ждавшие чуда зашептались. Алёша вышел из монастыря.
그루셴카의 집에 불이 켜졌어요. 오늘은 저도 거기로 갈까 합니다.|There’s a light at Grushenka’s house. I think I’ll go there too.|У Грушеньки горит свет. Пожалуй, я тоже туда пойду.
상심한 알료샤와 그루셴카는 서로의 작은 친절로 위안을 얻는다.|Alyosha and Grushenka console one another with small acts of kindness.|Алёша и Грушенька утешают друг друга малой добротой.
`,
  `
20,1,1 장로의 관 곁에서 파이시 신부가 복음서를 읽었다. 밖에서는 장로를 시기하던 사람들의 목소리가 점점 커졌다.|Father Paissy reads beside the coffin. Outside, the voices of those who envied the elder grow louder.|У гроба отец Паисий читает Евангелие. Снаружи всё громче голоса завистников старца.
1,1,1 기적을 요구할 생각은 없었어. 하지만 세상에서 가장 의로운 분이 어째서 이렇게 모욕을 당하셔야 하지?|I didn’t mean to demand a miracle. But why should the most righteous man I know suffer this humiliation?|Я не требовал чуда. Но отчего самый праведный человек должен терпеть такое унижение?
20,4,1,7 라키틴은 그를 그루셴카에게 데려갔다. 그녀는 오 년 전 자신을 버린 장교의 전갈을 기다리던 참이었다.|Rakitin takes him to Grushenka. She is waiting for word from the officer who deserted her five years ago.|Ракитин приводит его к Грушеньке. Она ждёт вестей от офицера, бросившего её пять лет назад.
20,4,1,7 알료샤를 유혹해 보겠다던 그루셴카가 장로의 부음을 듣자 얼른 무릎에서 내려와 성호를 긋는다.|Grushenka, who had meant to tempt Alyosha, slips off his knee and crosses herself at the news of the elder’s death.|Грушенька хотела соблазнить Алёшу. Но, услышав о смерти старца, она сходит с его колен и крестится.
1,4,1,7 내게는 지금 누이 같은 사람이 필요했어요. 당신이 나를 가엾이 여겨 줬어요.|I needed a sister just now. You had compassion for me.|Мне сейчас нужна была сестра. Ты пожалела меня.
7,4,1,7 내가? 난 널 데려오라고 라키틴한테 이십오 루블이나 주겠다고 한 사람이야. 나를 좋은 사람으로 만들지 마.|Me? I promised Rakitin twenty-five roubles to bring you here. Don’t turn me into a saint.|Я? Да я Ракитину за тебя двадцать пять рублей обещала. Не делай из меня святую.
7,4,1,7 평생 딱 한 번 거지에게 파 한 뿌리를 준 여자가 있었어. 천사가 그 파를 내밀어 불못에서 여자를 건져 올렸지.|A woman once gave a beggar an onion. It was her only kindness. An angel held it out to pull her from the lake of fire.|Баба раз подала нищенке луковку. Вот и всё её добро. Ангел протянул ей луковку, чтобы вытащить из огненного озера.
7,4,1,7 다른 사람들이 매달리자 여자는 발로 걷어찼어. “내 파야!” 그 순간 파가 뚝 끊어졌지.|When others clung to her, she kicked them away. “It’s mine!” At that instant the onion snapped.|За неё ухватились другие. Она стала брыкаться. «Моя!» И тут луковка оборвалась.
7,4,1,7 내가 바로 그 여자야. 그런데 너는 나를 누이라고 불렀어. 나를 용서해 주는구나.|I’m that very woman. Yet you called me your sister. You forgive me.|Это я и есть та баба. А ты меня сестрой назвал. Ты меня простил.
1,4,1,7,45 내가 당신에게 뭘 해 드렸나요?|What have I done to you?|Что я тебе такого сделал?
1,4,1,7,45 파 한 뿌리를 드렸을 뿐이에요. 아주 조그만 파 한 뿌리, 그게 다예요!|I only gave you an onion, nothing but a tiny little onion, that was all!|луковку я тебе подал, одну самую малую луковку, только, только!..
20,4,1,7 편지가 도착했다. 옛 연인이 모크로예에서 기다린다. 그루셴카는 드미트리에게 자신이 한 시간만큼은 그를 사랑했다고 전해 달라 한다.|A letter arrives. Her old lover waits at Mokroye. Grushenka asks them to tell Dmitri that for one hour, at least, she loved him.|Пришло письмо. Прежний возлюбленный ждёт в Мокром. Грушенька просит передать Дмитрию, что хоть один час она его любила.
20,7,1,5 암자로 돌아온 알료샤는 선잠 속에서 가나의 혼인 잔치를 본다. 장로가 웃으며 그를 부른다.|Back at the cell, Alyosha dreams of the wedding at Cana. The elder beckons him, smiling.|В келье Алёше снится свадьба в Кане. Улыбаясь, старец зовёт его.
5,7,1,5 어서 오게. 나도 파 한 뿌리를 건네고 이 잔치에 왔어. 저분은 우리의 기쁨을 기뻐하신단다.|Come in. I too gave away an onion and came to the feast. He rejoices in our joy.|Входи. И я подал луковку и попал на пир. Он радуется нашей радости.
20,1,1 밖으로 뛰어나온 알료샤는 별이 가득한 하늘 아래 엎드려 땅에 입을 맞췄다. 눈물이 뺨을 타고 흙으로 떨어졌다.|Outside, under the stars, Alyosha falls to the ground and kisses the earth. Tears run down his cheeks into the soil.|Выбежав под звёзды, Алёша падает и целует землю. Слёзы с его щёк падают в землю.
20,1,1 사흘 뒤 알료샤는 장로의 당부를 따라 수도원을 떠났다. 사람들 속에서 살기 위해서였다.|Three days later Alyosha leaves the monastery as the elder wished, to live among people.|Через три дня Алёша по завету старца выходит из монастыря, чтобы жить среди людей.
`,
);
Object.assign(chapters.at(-1), {
  lighting: "night",
  books: [43, 44, 45, 46],
  legacy: [3, 6, 7, 9, 10, 12],
});

scene(
  "house",
  9,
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
20,6,2 그는 도망치다가 되돌아왔다. 쓰러진 노인의 머리를 손수건으로 닦아 주고는 손에 묻은 피를 보았다.|He runs, then turns back. He wipes the old man’s head with his handkerchief and sees the blood on his hands.|Он бежит и возвращается. Вытирает платком голову старика и видит кровь на своих руках.
2,6,2 내가 그 노인을 죽인 건가? 어릴 때 나를 씻겨 주던 그리고리를?|Have I killed the old man? Grigory, who used to wash me as a child?|Неужели я убил старика? Григория, который меня маленького мыл?
20,4,2 그루셴카의 하녀 페냐에게서 모크로예 이야기를 들은 그는 마차를 불렀다. 방금까지 빈털터리였던 그의 손에 갑자기 지폐 뭉치가 보였다.|Grushenka’s maid Fenya tells him of Mokroye. He calls a carriage. The man who was penniless now carries a roll of banknotes.|Феня сообщает ему о Мокром. Он зовёт экипаж. У человека, ещё недавно бывшего без гроша, в руке пачка денег.
20,0 표도르가 숨진 채 발견됐다. 그루셴카의 이름이 적힌 봉투는 비어 있었다. 삼천 루블이 사라졌다.|Fyodor was found dead. The envelope bearing Grushenka’s name lay empty. Three thousand roubles had vanished.|Фёдора Павловича нашли мёртвым. Конверт с именем Грушеньки пуст. Три тысячи рублей исчезли.
20,3,2,7 모크로예의 여관. 옛 애인에게 환멸을 느낀 그루셴카는 마침내 드미트리에게 사랑을 고백한다.|An inn at Mokroye. Disenchanted with her former lover, Grushenka declares her love for Dmitri.|Трактир в Мокром. Разочаровавшись в прежнем возлюбленном, Грушенька признаётся Дмитрию в любви.
7,3,2,7 오 년 동안 그 사람이 돌아오기만 기다렸어. 그런데 막상 앞에 앉은 걸 보니 내가 사랑한 사람은 어디에도 없어.|Five years I waited for him. Then he sat there before me, and the man I loved was nowhere to be found.|Пять лет я ждала его. А сел он передо мной, и нет того, кого я любила.
2,3,2,7 난 그저 널 한 번만 더 보러 왔어. 그다음은 아무래도 좋았어.|I came only to see you one last time. I didn’t care what came after.|Я приехал хоть ещё раз на тебя взглянуть. А после мне было всё равно.
7,3,2,7 이제 내가 당신과 함께 갈게. 어디로 가든.|Now I’ll go with you. Wherever you go.|Теперь я пойду с тобой. Куда бы ты ни пошёл.
20,3,2,7 그때 관리들이 들이닥쳤다. 드미트리 표도로비치, 당신을 아버지 살해 혐의로 체포합니다.|Officials burst in. Dmitri Fyodorovich, you are under arrest for the murder of your father.|Входят следователи. Дмитрий Фёдорович, вы арестованы по обвинению в убийстве вашего отца.
2,3,2,7,57 하지만 늙은 아버지를 죽인 죄는 없습니다! 터무니없는 생각입니다!|But of the murder of my old father I’m not guilty. That’s a wild idea.|Но в убийстве старика отца — не виновен! Это дикая мысль!
20,3,2 관리들이 그리고리가 살아 있다고 알려 주자 드미트리는 의자에서 튀어 오르며 성호를 그었다.|When the officials tell him Grigory lives, Dmitri leaps from his chair and crosses himself.|Услышав, что Григорий жив, Дмитрий вскакивает и крестится.
2,3,2 그럼 이제 다 말씀드리죠. …하나만 빼고. 그건 살인자라는 소리보다 더 견디기 힘든 수치입니다.|Then I’ll tell you everything. Except one thing. That shame is harder to bear than being called a murderer.|Тогда всё расскажу. Кроме одного. Этот позор мне тяжелее, чем слыть убийцей.
2,3,2,7 내 돈은 천오백 루블이었소! 카테리나가 맡긴 돈의 절반을 헝겊에 꿰매 목에 걸고 다녔단 말이오.|I had fifteen hundred! Half the money Katerina entrusted to me. I sewed it in a rag and wore it round my neck.|У меня было полторы тысячи! Половину денег Катерины я зашил в тряпку и носил на шее.
2,3,2 그 절반을 돌려줄 수 있는 동안은 비열한 놈일지라도 도둑은 아니라고 스스로에게 말할 수 있었어요.|While I could still return half, I could tell myself I was a scoundrel but no thief.|Пока я мог вернуть половину, я говорил себе, что подлец, но не вор.
20,3,2 조사관은 왜 그 돈을 숨겼느냐고 되물었다. 증인들은 먼저 번 잔치에 삼천 루블을 전부 썼다고 기억했다.|Why conceal the money, the investigator asks. The witnesses remember him spending all three thousand at the earlier feast.|Следователь спрашивает, зачем было скрывать деньги. Свидетели помнят, что в прошлый раз он истратил все три тысячи.
20,3,2 잠깐 잠든 그는 불탄 마을과 젖을 먹지 못해 우는 아기를 보았다. 깨어 보니 누군가 머리 밑에 베개를 받쳐 놓았다.|In a brief sleep he sees a burnt village and a hungry baby crying. He wakes to find that someone has slipped a pillow beneath his head.|Задремав, он видит сгоревшую деревню и плачущее от голода дитё. Проснувшись, замечает, что кто-то подложил подушку под голову.
2,3,2,7 왜 아기가 울어야 합니까? 어째서 누구도 품에 안고 먹여 줄 수 없는 겁니까?|Why must the baby cry? Why can’t anyone hold it and give it food?|Отчего плачет дитё? Отчего никто не может взять его на руки и накормить?
7,3,2,7 어디까지든 따라갈 거예요. 당신을 혼자 두지 않겠어요.|I’ll follow you all the way. You won’t be alone.|Я пойду за тобой до конца. Одного тебя не оставлю.
20,3,2,7 조사관은 믿지 않았다. 날이 밝자 마차가 드미트리를 태우고 떠났다.|The investigators did not believe him. At daybreak a carriage took Dmitri away.|Следователи не поверили. На рассвете Дмитрия увезли.
`,
);
Object.assign(chapters.at(-1), {
  lighting: "night",
  books: [50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63],
  legacy: [0, 4, 5, 10, 13, 19],
});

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
3,5,3,6 그게 무슨 돈이지? …손을 치워 봐.|What money is that? Take your hand away.|Что это за деньги? Убери руку.
6,5,3,6 아버님께서 그루셴카를 위해 준비해 두셨던 바로 그 삼천 루블입니다. 세어 보시지요.|The very three thousand your father put aside for Grushenka. Count them.|Те самые три тысячи, что ваш батюшка приготовил для Грушеньки. Сосчитайте.
3,5,3,6,78 들어 봐. 너 혼자 죽였어? 형이 도왔어, 안 도왔어?|Listen. Did you kill him alone? With my brother’s help or without?|Слушай: ты один убил? Без брата или с братом?
6,5,3,6,78 오직 나리하고 함께였지요. 나리와 함께 죽였습니다. 드미트리 표도로비치는 완전히 결백하십니다.|It was only with you, with your help, I killed him, and Dmitri Fyodorovitch is quite innocent.|Всего только вместе с вами-с; с вами вместе убил-с, а Дмитрий Федорович как есть безвинны-с.
3,5,3,6 넌 그날 발작을 일으켰잖아. 다들 네가 의식을 잃었다고 했어.|But you had a fit that day. Everyone said you were unconscious.|У тебя же был припадок. Все говорили, что ты был без сознания.
6,5,3,6 처음 것은 꾸몄습니다. 나중에 진짜 발작이 왔지요. 드미트리 도련님이 사라진 뒤 아버님께 간 사람은 접니다.|The first was feigned. The real fit came later. After Dmitri left, it was I who went to your father.|Первый я разыграл. Настоящий случился позже. После ухода Дмитрия Фёдоровича к вашему отцу пошёл я.
6,5,3,6 나리께선 모든 게 허용된다고 하셨지요. 제 말을 듣고도 떠나셨을 때, 저는 허락을 받은 줄 알았습니다.|You told me everything was permitted. When you went away after what I’d told you, I understood I had your leave.|Вы говорили, что всё позволено. А как уехали после моих слов, я понял, что вы разрешили.
3,5,3,6,78 왜, 어째서 내가 살인자란 말이냐? 오, 하느님!|Why, why, am I a murderer? Oh, God!|Почему, почему я убийца? О боже!
6,5,3,6 그날 나리께서 떠나지 않았다면 감히 못 했을 겁니다. 나리도 아버님이 돌아가시길 바라셨잖습니까?|I would never have dared if you had stayed. Didn’t you want your father dead too?|Останься вы тогда, я бы не посмел. Разве и вы не хотели смерти отца?
3,5,3,6 내가 속으로 그렇게 바랐을 수도 있어. 하지만 그 마음 하나가 내 전부는 아니야. 내일 법정에서 함께 말하자.|Perhaps I secretly wished it. That wish wasn’t all there was to me. We’ll speak together in court tomorrow.|Может, я втайне этого желал. Но я не весь в этом желании. Завтра вместе скажем на суде.
6,5,3,6 나리는 안 가실 겁니다. 돈을 가져가셔도 제가 한 말을 증명할 사람은 없어요.|You won’t go. Even with the money, nobody can prove what I said.|Вы не пойдёте. Хоть и деньги возьмёте, доказать мои слова некому.
20,5,3,6 이반은 삼천 루블을 챙긴다. 내일 법정에서 자신이 아버지의 죽음을 바랐다는 것까지 밝히기로 한다.|Ivan takes the three thousand. In court tomorrow he will admit even his own wish for his father’s death.|Иван берёт три тысячи. Завтра в суде он признается даже в том, что желал смерти отца.
20,5,3 가는 길에 이반은 아까 자신이 밀쳐 눈밭에 쓰러뜨린 농부를 찾아냈다. 그를 따뜻한 곳으로 옮기고 의사를 불러 주느라 한 시간이 지났다.|On the way back Ivan finds the peasant he shoved into the snow earlier. He spends an hour getting the man to shelter and calling a doctor.|На обратном пути Иван находит мужика, которого сам толкнул в снег. Целый час он хлопочет об укрытии и докторе.
`,
);
Object.assign(chapters.at(-1), {
  lighting: "dusk",
  books: [78],
  legacy: [0, 3, 4, 7, 8, 12],
});

scene(
  "blue",
  10,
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
15,14,3,15 이보게, 카테리나 이바노브나에 관해 물으려고 스메르댜코프에게 가서는 정작 그 일은 잊어버렸더군.|You went to Smerdyakov to ask about Katerina Ivanovna and quite forgot to ask.|Ты ведь к Смердякову ходил узнать о Катерине Ивановне, да так и забыл спросить.
3,14,3,15 입 다물어. 네가 보인다는 게 내 병의 증거야. 내 안에서도 가장 추하고 우스운 부분만 골라서 나타난 거야.|Be quiet. Seeing you proves I’m ill. You embody the ugliest, most ridiculous part of me.|Молчи. Раз я тебя вижу, я болен. Ты воплощаешь самое мерзкое и смешное во мне.
3,14,3,15,79 너는 나야. 바로 나 자신인데 낯짝만 다른 거야. 넌 내가 이미 생각한 것만 말하지… 새로운 말은 한마디도 할 수 없어!|you are myself, myself, only with a different face. You just say what I am thinking ... and are incapable of saying anything new!|ты — я, сам я, только с другою рожей. Ты именно говоришь то, что я уже мыслю... и ничего не в силах сказать мне нового!
15,14,3,15,79 자네와 내 생각이 일치한다면 그야 내게 영광일 따름이지.|If I am like you in my way of thinking, it’s all to my credit|Если я схожусь с тобою в мыслях, то это делает мне только честь
3,14,3,15,79 너는 어리석고 천박해. 지독하게 어리석어.|You are stupid and vulgar. You are awfully stupid.|Ты глуп и пошл. Ты ужасно глуп.
15,14,3,15,79 이보게, 난 어쨌든 신사로 행동하고 싶고 또 그렇게 대접받고 싶다네.|My dear friend, above all things I want to behave like a gentleman and to be recognized as such|Друг мой, я все-таки хочу быть джентльменом и чтобы меня так и принимали
15,14,3,15,79 나는 인간을 진심으로 사랑하네. 아, 사람들이 나를 얼마나 모함했던가!|I love men genuinely, I’ve been greatly calumniated!|Я людей люблю искренно — о, меня во многом оклеветали!
15,14,3,15 나도 사람이 되어 보고 싶어. 시장에 가서 장을 보고, 목욕탕에 가고, 감기에 걸리는 그런 생활 말이지. 그런데 지난번엔 정말 류머티즘에 걸렸다네.|I’d like to be human. Go to market, take a steam bath, catch cold. Last time I really did get rheumatism.|Я хотел бы стать человеком. Ходить на рынок, в баню, простужаться. А в тот раз и вправду схватил ревматизм.
3,14,3,15 희극은 집어치워. 네가 있다면 신도 있나? 한마디로 대답해.|Enough of the comedy. If you exist, does God exist? Give me a straight answer.|Довольно комедии. Если ты есть, есть ли Бог? Отвечай прямо.
15,14,3,15 나도 자네처럼 가설에 매달려 살지. 내가 맡은 일은 부정하는 거야. 잡지에 비평란이 필요하듯 세상에도 내가 필요하다는군.|Like you I live by hypotheses. My assignment is to deny. They say the world needs me as a journal needs a column of criticism.|Я, как и ты, живу гипотезами. Моё дело отрицать. Говорят, я нужен миру, как журналу отдел критики.
15,14,3,15,79 비판이 없으면 그저 ‘호산나’만 남지. 하지만 호산나만으로는 삶에 부족해. 그 호산나가 의심의 도가니를 거쳐야 한다네. 뭐 그런 식이지.|Without criticism it would be nothing but one ‘hosannah.’ But nothing but hosannah is not enough for life, the hosannah must be tried in the crucible of doubt and so on, in the same style.|Без критики будет одна «осанна». Но для жизни мало одной «осанны», надо, чтоб «осанна»-то эта переходила через горнило сомнений, ну и так далее, в этом роде.
15,14,3,15 어떤 철학자가 죽어서 저세상이 있다는 걸 알았어. 자기 원칙에 어긋난다며 항의했지. 벌로 어둠 속에서 천조 킬로미터를 걸어야 했어.|A philosopher died and discovered the afterlife. He objected on principle. His sentence was to walk a quadrillion kilometres in the dark.|Философ умер и обнаружил загробную жизнь. Запротестовал из принципа. Его приговорили пройти во тьме квадриллион километров.
3,14,3,15 그래서, 걸었나?|Well, did he walk?|Ну, пошёл он?
15,14,3,15 길에 드러누워 버렸지. 그러다 천 년을 버티고 일어나 걸었어. 낙원에 도착하고 딱 이 초가 지나자 뭐라고 했게?|He lay down across the road. A thousand years later he got up and walked. Two seconds after arriving in paradise, guess what he said.|Он лёг поперёк дороги. Через тысячу лет встал и пошёл. И знаешь, что сказал через две секунды в раю?
15,14,3,15 그 이 초를 위해서라면 그보다 헤아릴 수 없이 더 먼 길도 걸을 가치가 있다는 거야.|Those two seconds were worth walking that distance countless times over.|Ради этих двух секунд стоило пройти этот путь несчётное число раз.
3,14,3,15 잡았다! 그건 내가 열일곱 살에 지어낸 얘기야. 모스크바에서 같은 반 코로프킨에게 해 줬어. 잊은 줄 알았는데 꿈에서 되살아난 거야!|Caught you! I invented that at seventeen. I told Korovkin at school in Moscow. I thought I’d forgotten it, but it came back in a dream!|Попался! Это я в семнадцать лет придумал. Ещё в Москве рассказал товарищу Коровкину. Думал, забыл, а во сне вспомнил!
15,14,3,15 내 존재를 부정하려고 자네가 쏟는 정성만 봐도 벌써 조금은 나를 믿는 것 같군.|You put such energy into denying my existence that I suspect you believe in me a little already.|Ты отрицаешь меня с таким жаром, что, сдаётся мне, уже немножко в меня веришь.
15,14,3,15 나도 한 번은 하늘의 합창에 끼어 호산나를 외치려 했지. 그런데 내가 그러면 세상에서 의심이 사라져 버리잖나. 직무상 참았어.|Once I nearly joined the heavenly choir in singing hosanna. But then doubt would vanish from the world. Duty held me back.|Однажды и я чуть не запел осанну вместе с небесным хором. Но тогда из мира исчезло бы сомнение. Долг удержал меня.
15,14,3,15 자네가 말한 인간신을 기억하나? 신도 불멸도 없다면 인간이 신이 된다고. 그렇다면 그 사람에게는 이미 모든 게 허용되는 건가?|Remember your man-god? Without God or immortality, man would become a god. Would everything already be lawful for such a man?|Помнишь своего человекобога? Нет Бога и бессмертия, и человек сам станет богом. Стало быть, ему уже теперь всё позволено?
20,14,3,15 손님이 이반의 옛 사상까지 들춰내자 이반은 찻잔을 집어 던진다.|When the visitor dredges up Ivan’s old theories, Ivan flings his glass of tea at him.|Гость припоминает старые мысли Ивана. Иван швыряет в него стакан с чаем.
15,14,3,15,79 자기가 나를 꿈이라고 여기면서 꿈한테 유리잔을 집어 던지는군!|He takes me for a dream and throws glasses at a dream!|Сам же меня считает за сон и кидается стаканами в сон!
15,14,3,15 누가 창을 두드리는데. 열어 주지 그래? 자네 아우 알료샤가 놀라운 소식을 가져왔을걸.|Someone is knocking. Why not open the window? I’ll bet your brother Alyosha brings astonishing news.|В окно стучат. Отворил бы! Бьюсь об заклад, брат Алёша принёс удивительную новость.
20,14,3 창을 두드리는 소리. 소파가 비었다. 방금 던진 유리잔이 멀쩡히 탁자 위에 있다.|A knock at the window. The sofa is empty. The glass he has just thrown stands on the table, intact.|Стук в окно. Диван пуст. Только что брошенный стакан цел и стоит на столе.
1,14,3,1 형, 스메르댜코프가 스스로 목숨을 끊었어. 조금 전에 소식을 들었어.|Ivan, Smerdyakov has taken his own life. I’ve only just heard.|Иван, Смердяков покончил с собой. Я только что узнал.
3,14,3,1 알고 있었어. 그자가 내일 내가 법정에 가려는 것도 허영 때문이라고 했어. 내 희생에 모두가 박수를 쳐 주기를 바란다고.|I knew. He said it was vanity taking me to court tomorrow. That I want applause for my sacrifice.|Я знал. Он сказал, что завтра я пойду на суд из тщеславия. Что я жду рукоплесканий за свою жертву.
1,14,3,1 형, 누가 한 말이든 그 생각을 혼자 견디지 마. 내가 여기 있을게.|Ivan, whoever said it, don’t bear that thought alone. I’ll stay.|Иван, кто бы это ни сказал, не оставайся с этой мыслью один. Я побуду здесь.
20,14,3,1 이반은 정신을 잃었다. 이마에 젖은 수건을 갈아 주던 알료샤는 새벽까지 형을 위해 기도했다.|Ivan loses consciousness. Alyosha changes the wet cloth on his forehead and prays for him until dawn.|Иван теряет сознание. Алёша меняет мокрое полотенце на его лбу и до рассвета молится за брата.
`,
);
Object.assign(chapters.at(-1), {
  lighting: "night",
  books: [79, 80],
  legacy: [0, 3, 4, 5, 6, 7, 11, 20, 21, 23, 24],
});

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
20,2,2 해가 채 높이 뜨기 전에 방청석이 가득 찼다. 증거물 탁자에는 피 묻은 셔츠와 빈 봉투, 분홍 리본이 놓여 있었다.|The gallery fills early. On the evidence table lie a bloodstained shirt, an empty envelope and a pink ribbon.|С утра зал полон. На столе вещественных доказательств окровавленная рубашка, пустой конверт и розовая лента.
2,2,2 술에 취해 방탕하게 살았고 빚도 갚지 못했습니다. 하지만 아버지를 죽이지도, 그분의 돈을 훔치지도 않았습니다.|I drank, I lived wildly, I failed to pay my debts. But I did not kill my father or take his money.|Я пил, кутил, не заплатил долгов. Но я не убивал отца и денег его не брал.
20,2,2 그리고리는 정원 쪽 문이 열린 것을 똑똑히 보았다고 증언했다. 변호인은 그날 노인이 마신 약술에 무엇이 들었는지 물었다.|Grigory swears the garden door stood open. Counsel asks what was in the medicinal spirit the old man drank that night.|Григорий клянётся, что дверь в сад была открыта. Защитник спрашивает, что за настойку старик пил в тот вечер.
20,2,2 의사 셋이 서로 다른 감정을 내렸다. 늙은 의사 헤르첸슈투베가 문득 아무도 돌보지 않던 어린 미탸에게 호두를 사 준 이야기를 했다.|Three doctors disagree. Old Herzenstube suddenly remembers buying a pound of nuts for the neglected little Mitya.|Мнения трёх врачей разошлись. Старик Герценштубе вспомнил, как купил фунт орехов маленькому заброшенному Мите.
2,2,2 그때 그 호두를 지금도 기억합니다, 선생님!|I remember those nuts to this day, doctor!|Я и теперь помню те орехи, доктор!
1,2,1,2 형은 가슴을 치며 오명을 씻을 방법이 여기 있다고 했습니다. 그때는 심장인 줄 알았어요. 지금 보니 목에 걸었던 돈을 가리켰던 겁니다.|He struck his chest and said the means to clear his name was there. I thought he meant his heart. Now I see he meant the money round his neck.|Брат ударил себя в грудь и сказал, что здесь средство спасти честь. Я подумал, он о сердце. Теперь вижу, он указывал на деньги на шее.
8,2,8,2 제가 곤경에 빠졌을 때 그는 아무 대가도 바라지 않고 큰돈을 내주었습니다. 그 사실을 증언하러 왔습니다.|When I was in trouble he gave me a large sum and asked nothing in return. I came to testify to that.|Однажды в беде он дал мне большую сумму, ничего не потребовав взамен. Об этом я и пришла свидетельствовать.
20,2,8,2 배심원들의 눈빛이 누그러졌다. 바로 그때 이반의 이름이 불렸다.|The jurors’ faces soften. Then Ivan’s name is called.|Лица присяжных смягчились. Тут вызвали Ивана.
20,2,3,2 이반이 삼천 루블을 재판장에게 건넨다. 피고석에서 드미트리가 몸을 일으킨다.|Ivan hands the court three thousand roubles. Dmitri rises in the dock.|Иван передаёт суду три тысячи рублей. Дмитрий встаёт со скамьи подсудимых.
3,2,3,2,85 아버지를 죽인 건 그자입니다. 형이 아닙니다. 그가 죽였고 제가 죽이라고 가르쳤습니다… 누가 아버지의 죽음을 바라지 않습니까?|It was he, not my brother, killed our father. He murdered him and I incited him to do it ... Who doesn’t desire his father’s death?|Убил отца он, а не брат. Он убил, а я его научил убить... Кто не желает смерти отца?..
3,2,3,2 증거요? 이제 그자가 저세상에서 영수증을 보내 줄 수는 없겠지요.|Proof? I doubt he can send you a receipt from the next world.|Доказательства? Вряд ли он пришлёт вам расписку с того света.
20,2,3,8 열에 들뜬 이반이 끌려 나간다. 그를 지키려던 카테리나는 드미트리가 술에 취해 쓴 편지를 꺼낸다.|Ivan is led out delirious. To protect him, Katerina produces a letter Dmitri wrote when drunk.|Ивана в бреду уводят. Защищая его, Катерина достаёт письмо, написанное Дмитрием в пьяном виде.
8,2,2,8 여기, 아버지를 죽여서라도 삼천 루블을 갚겠다고 썼어요. 그이의 글씨예요.|Here. He wrote that he would repay the three thousand even if he had to kill his father. His own hand.|Вот. Он писал, что вернёт три тысячи, даже если придётся убить отца. Это его рука.
20,2,8,2 방금 전까지 드미트리의 고결함을 이야기하던 사람이 이번에는 그가 얼마나 자신을 모욕했는지 울며 말했다.|Moments ago she testified to Dmitri’s generosity. Now, weeping, she speaks of his humiliations.|Только что она говорила о великодушии Дмитрия. Теперь сквозь слёзы рассказывает об унижениях.
21,2,2 이 집안에서 아버지는 무엇을 가르쳤습니까? 큰아들은 탐욕을, 둘째는 불신을, 막내는 이상을 물려받았습니다. 오늘 우리는 장남의 행위를 심판합니다.|What did this father teach his family? The eldest son lives by appetite, the second by doubt, the youngest by an ideal. Today we judge the acts of the eldest.|Чему научил этот отец сыновей? Старший живёт страстью, второй сомнением, младший идеалом. Сегодня мы судим поступки старшего.
21,2,2 피고는 돈의 액수를 알았고 아버지를 죽이겠다고 공언했습니다. 그날 밤 그에게 갑자기 돈이 생겼습니다. 이 모두가 우연입니까?|The accused knew the sum and publicly threatened his father’s life. That night he suddenly had money. Is all this coincidence?|Подсудимый знал сумму и при всех грозил убить отца. В ту ночь у него вдруг появились деньги. Неужели всё это случайность?
22,2,2 심리학은 양날의 칼입니다. 돌아와 그리고리를 살핀 것이 증인의 죽음을 확인하기 위해서였다면, 왜 자기 손수건을 피에 적셔 가며 상처를 닦았겠습니까?|Psychology cuts both ways. If he went back to make sure the witness was dead, why bloody his own handkerchief tending the wound?|Психология — палка о двух концах. Если он вернулся убедиться в смерти свидетеля, зачем пачкать кровью свой платок, обтирая рану?
22,2,2 빈 봉투는 보셨지요. 그러나 사건 당일 그 안의 돈을 본 사람은 누굽니까? 피고가 썼다는 돈과 없어졌다는 돈이 같다는 증거는 어디 있습니까?|You have seen the empty envelope. Who saw the money in it that day? What proves the money spent was the money missing?|Вы видели пустой конверт. Кто видел в нём деньги в тот день? Где доказательство, что истрачены именно пропавшие деньги?
22,2,2 아버지라는 이름을 피고에게만 들이대기 전에, 그 아버지는 아들에게 무엇이었는지 생각해 주십시오.|Before invoking the sacred name of father against my client, ask what kind of father this man was to him.|Прежде чем укорять подсудимого святым именем отца, спросите, каким отцом был ему этот человек.
2,2,2 판결을 받겠습니다. 다만 제 안에 새로 생겨난 사람을 잃지 않도록, 저를 불쌍히 여겨 주십시오.|I will accept your verdict. Have mercy on me, that I may not lose the new man within me.|Я приму ваш приговор. Пощадите меня, чтобы я не потерял нового человека в себе.
20,2 검사는 편지 속 예고와 돈을 하나로 엮었다. 변호인은 그 돈이 애초에 봉투에 있었는지 물었다. 자정이 지나 배심원들이 돌아왔다.|The prosecutor tied the threat to the money. The defence asked whether the envelope had ever held it. After midnight the jury returned.|Обвинитель связал угрозу с деньгами. Защитник спросил, были ли они в конверте. За полночь вернулись присяжные.
14,2,2,0,94 예, 유죄입니다!|Yes, guilty!|Да, виновен!
20,2,2 관용을 베풀겠다는 단서조차 없었다. 모든 물음에 같은 답이 돌아오자 방청석이 얼어붙었다.|No recommendation of mercy. The same answer to every question. The gallery falls silent.|Ни слова о снисхождении. На каждый вопрос один ответ. Зал замер.
2,2,2,7,94 하느님과 그분의 최후의 심판을 두고 맹세합니다. 아버지의 피에 저는 죄가 없습니다! 카탸, 당신을 용서하오! 형제들, 친구들이여, 저 다른 여인에게 자비를 베푸시오!|I swear by God and the dreadful Day of Judgment I am not guilty of my father’s blood! Katya, I forgive you! Brothers, friends, have pity on the other woman!|Клянусь богом и Страшным судом его, в крови отца моего не виновен! Катя, прощаю тебе! Братья, други, пощадите другую!
20,2,2,7 방청석 맨 뒤에서 그루셴카의 비명이 들렸다. 사람들이 드미트리를 데려갔다.|A scream from Grushenka at the back of the gallery. Dmitri is led away.|В глубине зала вскрикнула Грушенька. Дмитрия увели.
`,
);
Object.assign(chapters.at(-1), {
  lighting: "day",
  books: [81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94],
  legacy: [8, 9, 11, 12, 20, 21, 23],
});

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
20,5,9,11 작고 푸른 관에 흰 꽃들이 놓였다. 아이의 어머니가 꽃 한 송이를 달라고 하자 대위는 한 송이도 줄 수 없다고 소리쳤다.|White flowers cover a little blue coffin. When the boy’s mother asks for a flower, the captain cries that he cannot give away a single one.|На маленьком синем гробике белые цветы. Мать просит один цветок. Капитан кричит, что не отдаст ни одного.
9,5,9,11 그 애가 좋아한 큰 바위 곁에 묻어 줍시다. 제발, 거기라야 내가 저녁마다 찾아가지요.|Bury him by the big stone he loved. Please. I could visit him there every evening.|Похороните его у большого камня, который он любил. Прошу вас. Я каждый вечер буду туда ходить.
20,9,9,11 관은 교회 묘지로 향했다. 대위가 갑자기 빵 껍질을 잊었다며 당황하자 아이들이 그의 주머니를 가리켰다.|They carry the coffin to the churchyard. When the captain cries out that he forgot the crust, the boys point to his pocket.|Гроб понесли к церковной ограде. Капитан всполошился, что забыл корочку хлеба. Мальчики показали на его карман.
20,9,1,11 아이들이 죽은 친구의 무덤에 빵 부스러기를 뿌렸다. 참새가 오면 심심하지 않을 거라고, 일류샤가 부탁했단다.|The boys scatter crumbs on their friend’s grave. Ilyusha asked for them. With sparrows visiting, he wouldn’t be lonely.|Мальчики крошат хлеб на могилу друга. Илюша просил об этом. С воробьями ему будет веселее.
20,5,9 집에 돌아온 대위는 어머니에게 줄 꽃을 품에서 꺼냈다. 그러고는 벽 옆에 놓인 작은 장화를 발견하고 그 위로 쓰러졌다.|At home the captain takes out flowers saved for the mother. Then he sees the little boots by the wall and crumples over them.|Дома капитан достал цветы для матери. Потом увидел у стены маленькие сапожки и упал над ними.
20,9,1,11 소년들이 큰 바위 앞에 멈춰 섰다. 알료샤는 떠나기 전 한 가지 약속을 하자고 했다.|The boys stop by the stone. Before leaving, Alyosha asks them for a promise.|Мальчики остановились у камня. Перед отъездом Алёша предлагает дать друг другу слово.
1,9,1,11 다리 곁에서 우리가 이 아이에게 돌을 던졌다는 것도, 그 뒤로 얼마나 사랑하게 됐는지도 잊지 말자.|Let’s remember how we threw stones at him by the bridge, and how dearly we came to love him.|Запомним, как у моста бросали в него камни и как потом полюбили его.
1,9,1,11,97 마음속에 좋은 기억이 단 하나만 남아 있어도, 언젠가 그 기억이 우리를 구원할 수 있단다.|if one has only one good memory left in one’s heart, even that may sometime be the means of saving us.|И даже если и одно только хорошее воспоминание при нас останется в нашем сердце, то и то может послужить когда-нибудь нам во спасение.
1,9,1,11 언젠가 우리가 못된 사람이 되어 남의 눈물을 비웃을지도 몰라. 그래도 이날을 떠올리면, 한때는 내가 착하고 용감했다고 스스로에게 말할 수 있을 거야.|One day we may turn cruel and laugh at someone’s tears. Remembering today, we’ll still be able to say that once we were kind and brave.|Может, мы станем злыми и будем смеяться над чужими слезами. Но, вспомнив этот день, скажем себе, что когда-то были добры и смелы.
11,9,1,11 일류샤를 잊지 않겠습니다! 우리를 이렇게 친구로 만들어 준 건 그 아이예요.|We won’t forget Ilyusha! He was the one who made us friends.|Мы не забудем Илюшу! Это он нас всех подружил.
1,9,1,11 얘들아, 삶을 두려워하지 말자. 선하고 올바른 일을 할 때 삶이 얼마나 좋은지 생각해 봐.|Boys, don’t be afraid of life. Think how good it is when we do something kind and right.|Мальчики, не бойтесь жизни. Как хорошо жить, когда делаешь что-нибудь доброе и правдивое.
11,9,1,11 우리가 정말 다시 살아나서 모두 만나게 될까요? 일류샤도요?|Will we really rise and see each other again? Ilyusha too?|Правда, мы все встанем из мёртвых и увидим друг друга? И Илюшечку?
1,9,1,11,97 반드시 다시 살아나고, 반드시 다시 만나서, 즐겁고 기쁘게 서로에게 있었던 일을 모두 이야기하게 될 거야.|Certainly we shall all rise again, certainly we shall see each other and shall tell each other with joy and gladness all that has happened!|Непременно восстанем, непременно увидим и весело, радостно расскажем друг другу всё, что было
1,9,1,11 이제 추도 식사에 가자. 이런 날 블린을 먹는다고 이상하게 생각하지 마. 오래된 풍습인데, 거기에도 좋은 점이 있단다. 손을 잡자.|Let’s go to the funeral meal. Don’t be surprised at the pancakes. It’s an old custom and there’s something good in it. Let’s join hands.|Пойдём на поминки. Не смущайтесь, что будем есть блины. Обычай старый, и в нём есть что-то хорошее. Возьмёмся за руки.
11,9,1,11,97 언제나 이렇게, 평생 손에 손을 잡고! 까라마조프 만세!|And always so, all our lives hand in hand! Hurrah for Karamazov!|И вечно так, всю жизнь рука в руку! Ура Карамазову!
20,9 아이들은 손을 잡고 추도 식사에 가려고 길을 나섰다. 나는 수첩을 덮었다. 그제야 마을을 떠날 수 있을 것 같았다.|Hand in hand, the boys set off for the funeral meal. I closed my notebook. Now, at last, I could leave the town.|Взявшись за руки, мальчики пошли на поминки. Я закрыл тетрадь. Теперь я мог покинуть город.
`,
);
Object.assign(chapters.at(-1), {
  lighting: "",
  books: [97],
  legacy: [3, 6, 7, 11, 12, 14, 15],
});
