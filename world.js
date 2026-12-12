const world={
 key:"k-travel-v1",title:"까라마조프가의 형제들|The Brothers Karamazov|Братья Карамазовы",town:"스코토프리고니예프스크|Skotoprigonyevsk|Скотопригоньевск",
 walkers:[0,1,11,8,12,13],
 maps:[["village","quarter"],["frost","cold"]],start:"well",
 // Coordinates in a 1200 × 800 world. Each route is shared between the two views.
 nodes:{
 west:[15,464,25,410],fork:[192,461,142,391],turn:[242,454,212,384],house:[143,355,198,366],gate:[204,392,199,375],bridge:[359,460,338,391],bank:[444,465,453,374],stall:[545,477,523,350],well:[632,489,581,344],south:[676,499,674,349],car:[752,474,711,380],cross:[879,454,714,324],court:[800,396,872,427],inn:[1029,455,792,541],lane:[934,372,833,287],tree:[979,261,945,211],abbey:[1004,184,1019,167],bend:[182,542,150,524],poor:[121,634,145,610],stone:[109,759,153,730],blue:[817,618,576,587],cottage:[691,632,739,571],room:[680,713,787,633],end:[710,794,853,776],east:[1152,458,998,434],grush:[997,613,1002,520],back:[520,657,509,632],brook:[342,654,362,630],trail:[210,658,251,651],orchard:[595,661,444,606]},
 paths:["west fork turn bridge bank stall well south car cross","turn gate house","fork bend poor stone","poor trail brook back orchard cottage","cross lane tree abbey","cross court","cross inn","south cottage blue grush","cottage room end","court east grush"],
 // node: [location, background, speaker, ambient line, label offset (optional)]
 places:{
 house:["까라마조프 저택|Karamazov house|Дом Карамазовых",0,0,"저 회색 집의 주인은 표도르 파블로비치. 아들 셋을 남의 손에 맡겨 키웠다고 한다.|Fyodor Pavlovich owns the grey house. He left his three sons to be raised by others.|В сером доме живёт Фёдор Павлович. Трое его сыновей выросли на чужих руках.",74],
 abbey:["수도원|Monastery|Монастырь",1,0,"문지방이 반들반들하다. 무슨 말을 하려고 이 많은 사람들이 여기까지 걸어왔을까.|The threshold is worn smooth. What did so many people walk all this way to say?|Порог истёрт до блеска. Что хотели сказать все те, кто проделал такой путь?",68],
 inn:["수도 주점|Metropolis tavern|Трактир «Столичный»",3,12,"길손이시군. 창가에 앉으시오. 차는 진하게 내 드리지.|A traveller, eh? Sit by the window. I’ll make the tea strong.|Проезжий? Садитесь у окна. Чаю покрепче заварю.",79],
 court:["법원|Courthouse|Суд",2,0,"방청석에 앉아 보니 피고가 서는 자리가 손을 뻗으면 닿을 듯 가깝다.|From the gallery I could almost reach out and touch the dock.|Со скамьи для публики до скамьи подсудимых рукой подать.",80],
 bridge:["작은 다리|Little bridge|Мостик",-1,0,"다리 밑에 책가방 단추만 한 돌멩이들이 쌓여 있다.|Stones the size of a schoolbag button lie under the bridge.|Под мостом камешки величиной с пуговицу школьного ранца.",35],
 poor:["대위의 셋방|Captain’s lodgings|Жильё капитана",5,0,"반으로 가른 방. 창가에 연 하나가 접혀 있다. 꼬리는 아직 달지 못했다.|A divided room. A folded kite by the window still needs its tail.|Комната за перегородкой. У окна лежит змей, ещё без хвоста.",57],
 blue:["이반의 숙소|Ivan’s rooms|Квартира Ивана",14,0,"소파 맞은편 탁자에 물이 반쯤 든 유리잔이 놓여 있다.|A glass of water stands half full opposite the sofa.|На столе напротив дивана стоит полстакана воды.",64],
 grush:["그루셴카의 집|Grushenka’s|Дом Грушеньки",4,0,"하녀가 문을 열어 주었다. 벽 한쪽에는 누군가를 기다리듯 마차 시간표가 걸려 있다.|A maid lets me in. A coach timetable hangs on the wall as if someone were expected.|Служанка впускает меня. На стене расписание экипажей, будто здесь кого-то ждут.",63],
 room:["골목 셋방|Rented room|Комната в переулке",5,0,"낮은 천장 밑이 숨막히게 덥다. 칸막이 너머로 찻잔 소리가 들린다.|The low room is stifling. A teacup rattles behind the partition.|Под низким потолком душно. За перегородкой звякнула чашка.",30],
 stone:["큰 바위|The stone|У камня",9,0,"아이들이 놀다 간 자리다. 바위 옆에 작은 발자국이 남아 있다.|Children have been playing here. There are small footprints by the stone.|Здесь играли дети. У камня остались маленькие следы.",45]
 },
 people:["여행자|Traveller|Путник","알료샤|Alyosha|Алёша","드미트리|Dmitri|Дмитрий","이반|Ivan|Иван","표도르|Fyodor|Фёдор","조시마 장로|Elder Zosima|Старец Зосима","스메르댜코프|Smerdyakov|Смердяков","그루셴카|Grushenka|Грушенька","카테리나|Katerina|Катерина","스네기료프 대위|Captain Snegiryov|Капитан Снегирёв","일류샤|Ilyusha|Илюша","콜랴|Kolya|Коля","주점 주인|Innkeeper|Трактирщик","그리고리|Grigory|Григорий","배심원 대표|Foreman|Старшина","악마|The Devil|Чёрт","젊은 조시마|Young Zosima|Молодой Зосима","미하일|Mikhail|Михаил","그리스도|Christ|Христос","대심문관|Grand Inquisitor|Великий инквизитор","여행자의 기록|Travel journal|Записки путника"],
 sprites:[null,0,2,1,4,3,5,6,12,10,null,11,null,null,15,"visitor",8,9,13,14],
 // [sheet, columns, rows, tile index, tile aspect ratio]
 backgrounds:[...Array.from({length:6},(_,i)=>["rooms",2,3,i,8/3]),...["scenes","memory"].flatMap(file=>Array.from({length:4},(_,i)=>[file,2,2,i,1]))],
 songs:["자작나무 · 러시아 민요|The Birch Tree · Russian folk song|Во поле берёза стояла","종소리|Bells|Колокола","입장권|The ticket|Билет","겨울밤|Winter night|Зимняя ночь","행렬|Procession|Шествие","회상|Remembrance|Память"],
 sources:["https://ilibrary.ru/text/1199/index.html","https://www.gutenberg.org/ebooks/28054"]
};

world.backgrounds.push(["study",1,1,0,16/9]);
