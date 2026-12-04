import type { PublishedLocale } from './seo';

type VisitPlan = Record<PublishedLocale, { entrance: string; plan: string }> & { next: string };

export const visitPlans: Record<string, VisitPlan> = {
  "military-history-museum": {
    "next": "national-anthropological-museum",
    "zh": {
      "entrance": "切尔科夫纳街 92 号，找博物馆入口。",
      "plan": "先看露天飞机和车辆，再进馆看常设年代展。只看室外时，购票前选露天展区票。"
    },
    "en": {
      "entrance": "92 Cherkovna Street, at the museum entrance.",
      "plan": "Start with aircraft and vehicles in the yard, then go indoors for the chronological galleries. Choose the outdoor-only ticket if you are skipping the indoor displays."
    },
    "bg": {
      "entrance": "Ул. „Черковна“ 92, при входа на музея.",
      "plan": "Започнете със самолетите и машините в двора, после влезте в хронологичните зали. За разходка само навън изберете билет за откритата експозиция."
    }
  },
  "borisova-garden": {
    "next": "ariana-lake",
    "zh": {
      "entrance": "鹰桥一侧的公园步道。",
      "plan": "走主路至湖岸，再按时间决定是否往林荫区走。折返时以湖边或体育场为集合点。"
    },
    "en": {
      "entrance": "Use the park paths on the Eagles’ Bridge side.",
      "plan": "Take a main path to the lake, then decide how far to go into the woods. Use the lake or stadium side as a meeting point on the return."
    },
    "bg": {
      "entrance": "По алеите откъм Орлов мост.",
      "plan": "Минете по главна алея до езерото и решете колко навътре да продължите. На връщане се срещнете край езерото или стадиона."
    }
  },
  "ariana-lake": {
    "next": "borisova-garden",
    "zh": {
      "entrance": "从鹰桥靠公园一侧沿步道到湖岸。",
      "plan": "短停就走到能正对湖中小岛的地方。要继续散步，沿靠体育场的一侧接上花园主路。"
    },
    "en": {
      "entrance": "Follow the park-side path from Eagles’ Bridge to the shore.",
      "plan": "For a short stop, walk to a point opposite the island. To extend the walk, join the garden’s main paths towards the stadium."
    },
    "bg": {
      "entrance": "По алеята откъм Орлов мост до брега.",
      "plan": "За кратка спирка стигнете срещу острова. За по-дълга разходка се включете в главните алеи откъм стадиона."
    }
  },
  "eagles-bridge": {
    "next": "ariana-lake",
    "zh": {
      "entrance": "从佩尔洛夫斯卡河旁的人行道到桥头。",
      "plan": "先在一个桥头看铜鹰和栏杆，再沿指定过街设施去公园侧，接着走到阿丽亚娜湖。"
    },
    "en": {
      "entrance": "Approach the bridge from the pavement beside the Perlovska River.",
      "plan": "Look at the eagles and railings from one end, then use the designated crossing to reach the park side and continue to the lake."
    },
    "bg": {
      "entrance": "Подходете по тротоара покрай Перловската река.",
      "plan": "Огледайте орлите и парапетите от единия край, пресечете на обозначеното място и продължете към езерото."
    }
  },
  "museum-of-socialist-art": {
    "next": "muzeiko",
    "zh": {
      "entrance": "拉切扎尔·斯坦切夫街 7 号，找雕塑园分馆入口。",
      "plan": "先绕雕塑园找原党大厦红星，再去临时展厅。想看档案影片，入馆时先看放映安排。"
    },
    "en": {
      "entrance": "Use the sculpture park entrance at 7 Lachezar Stanchev Street.",
      "plan": "Look for the former Party House star in the garden, then see the temporary exhibition. Check screening times on arrival if you want to watch an archival film."
    },
    "bg": {
      "entrance": "Входът за скулптурния парк е на ул. „Лъчезар Станчев“ 7.",
      "plan": "Първо потърсете звездата от бившия Партиен дом, после разгледайте временната изложба. Ако искате архивен филм, проверете прожекциите при пристигане."
    }
  },
  "kokolandia": {
    "next": "borisova-garden",
    "zh": {
      "entrance": "涅扎布拉夫卡街 1 号，以巴巴雅加小屋辨认入口。",
      "plan": "先在地面观察一圈，再到售票处按每个人的身高选路线。把买票、穿戴装备和讲解算进行程。"
    },
    "en": {
      "entrance": "Use the Baba Yaga House at 1 Nezabravka Street as the entrance landmark.",
      "plan": "Watch one circuit from ground level, then choose routes at the desk by each person’s height. Allow time for tickets, equipment and the briefing."
    },
    "bg": {
      "entrance": "Ориентир за входа е Къщата на Баба Яга на ул. „Незабравка“ 1.",
      "plan": "Огледайте един кръг от земята, после изберете трасе според ръста на всеки. Предвидете време за билети, екипировка и инструктаж."
    }
  },
  "muzeiko": {
    "next": "museum-of-socialist-art",
    "zh": {
      "entrance": "博扬·卡梅诺夫教授街 3 号，找彩色体块旁的科学馆入口。",
      "plan": "到场先确认入场时段和当日活动，每层留一个想重复操作的展项，最后留时间取回存放物品。"
    },
    "en": {
      "entrance": "Use the entrance beside the colourful building forms at 3 Prof. Boyan Kamenov Street.",
      "plan": "Check your time slot and the day’s programme. Pick one exhibit per floor to try twice and leave time to collect anything from the lockers."
    },
    "bg": {
      "entrance": "Потърсете входа до цветните обеми на ул. „Проф. Боян Каменов“ 3.",
      "plan": "Проверете часовия интервал и дневната програма. Изберете по един експонат на етаж за повторен опит и оставете време за вземане на багажа."
    }
  },
  "national-anthropological-museum": {
    "next": "military-history-museum",
    "zh": {
      "entrance": "察里格勒大道 73 号，过街后核对门牌。",
      "plan": "先读年代展的开头，再找两尊相隔较远时期的复原像。对比面貌后，回头看标签上的遗址与研究方法。"
    },
    "en": {
      "entrance": "Use the street number at 73 Tsarigradsko Shose after crossing.",
      "plan": "Read the start of the timeline, then compare two reconstructions from different periods. Check their findspots and research methods on the labels."
    },
    "bg": {
      "entrance": "След пресичане проверете номера на бул. „Цариградско шосе“ 73.",
      "plan": "Започнете от началото на хронологията, после сравнете две възстановки от различни периоди. Прочетете за находището и методите на изследване."
    }
  },
  "technomagicland": {
    "next": "national-anthropological-museum",
    "zh": {
      "entrance": "察里格勒大道 111B 号，科技园人行天桥可接到场馆。",
      "plan": "入场先办手环，把第一段时间留给光影实验。结束时回接待处退手环，别把退还步骤留到赶车时。"
    },
    "en": {
      "entrance": "The Tech Park footbridge leads towards the venue at 111B Tsarigradsko Shose.",
      "plan": "Collect the wristband first and begin with optics. Return it at reception before leaving rather than rushing back when your transport is due."
    },
    "bg": {
      "entrance": "Пешеходният мост води към обекта на бул. „Цариградско шосе“ 111Б.",
      "plan": "Вземете гривната и започнете с оптика. Върнете я на рецепцията преди тръгване, без да оставяте това за последната минута."
    }
  },
  "kvadrat-500": {
    "next": "museum-of-christian-art",
    "zh": {
      "entrance": "二月十九日街 1 号，大教堂广场侧常设展入口。",
      "plan": "先选保加利亚馆藏，再挑一组国际艺术。只有一小时就专注两组展厅，把另售的沉浸展安排在另一段时间。"
    },
    "en": {
      "entrance": "Enter the permanent galleries at 1 19th February Street, on the cathedral square side.",
      "plan": "Choose Bulgarian art and one international collection. With an hour, stick to two groups of rooms and set aside separate time for the immersive exhibit."
    },
    "bg": {
      "entrance": "Входът за постоянната експозиция е на ул. „19 февруари“ 1 откъм площада.",
      "plan": "Изберете българската колекция и една международна. За час се ограничете до две групи зали и планирайте потапящата изложба отделно."
    }
  },
  "national-museum-of-natural-history": {
    "next": "national-gallery-the-palace",
    "zh": {
      "entrance": "沙皇解放者大道 1 号，沿大道找博物馆门口。",
      "plan": "矿物展适合做第一站，再上楼看鸟类或化石。带孩子时每组选一件标本读标签，回程留出上下楼的时间。"
    },
    "en": {
      "entrance": "Find the museum door at 1 Tsar Osvoboditel Boulevard.",
      "plan": "Begin with minerals and go upstairs for birds or fossils. With children, read one label per room and leave time for the stairs on the way out."
    },
    "bg": {
      "entrance": "Входът е на бул. „Цар Освободител“ 1.",
      "plan": "Започнете с минералите, после се качете при птиците или вкаменелостите. С деца прочетете по един надпис в зала и предвидете време за стълбите."
    }
  },
  "museum-of-sport": {
    "next": "ariana-lake",
    "zh": {
      "entrance": "沿体育场博物馆标识，从埃夫洛吉与赫里斯托·格奥尔基耶维大道 38 号进展厅。",
      "plan": "半小时优先看奖牌、一张老照片和一种器材。若到达恰逢午休，先走湖岸再回体育场。"
    },
    "en": {
      "entrance": "At 38 Evlogi and Hristo Georgievi Boulevard, follow museum signs inside the stadium.",
      "plan": "With half an hour, choose a medal, a historic photograph and a piece of equipment. If you arrive during the break, walk by the lake first."
    },
    "bg": {
      "entrance": "На бул. „Евлоги и Христо Георгиеви“ 38 следвайте указателите в стадиона.",
      "plan": "За половин час изберете медал, стара снимка и спортен уред. Ако пристигнете в обедната почивка, първо се разходете край езерото."
    }
  },
  "national-gallery-the-palace": {
    "next": "national-ethnographic-museum",
    "zh": {
      "entrance": "亚历山大一世广场 1 号，找王宫美术馆分馆标识。",
      "plan": "选一场临时展，换厅时观察门洞、楼梯和原宫廷厅室。出馆后沿广场去东北翼的民族志博物馆。"
    },
    "en": {
      "entrance": "At 1 Knyaz Alexander I Square, follow the signs for the Palace gallery.",
      "plan": "Choose one temporary exhibition and look at the doors, stairs and former palace rooms between displays. Then walk across the square towards the ethnographic museum’s wing."
    },
    "bg": {
      "entrance": "На площад „Княз Александър I“ 1 следвайте обозначенията за галерията в Двореца.",
      "plan": "Изберете временна изложба и огледайте вратите, стълбището и бившите дворцови зали. После се насочете през площада към крилото на Етнографския музей."
    }
  },
  "museum-of-christian-art": {
    "next": "st-sophia-basilica-archaeological-level",
    "zh": {
      "entrance": "在亚历山大·涅夫斯基大教堂外找地下圣像展馆的指示牌。",
      "plan": "把圣像、壁画和手稿各选一件。想看砖墓和教堂基础，出馆后再走到广场旁圣索菲亚红砖教堂的地下遗址。"
    },
    "en": {
      "entrance": "Follow signs outside Alexander Nevsky Cathedral for the crypt museum.",
      "plan": "Choose an icon, a fresco and a manuscript. For brick tombs and church foundations, continue to the separate underground site beneath St Sophia Basilica."
    },
    "bg": {
      "entrance": "Отвън при „Св. Александър Невски“ следвайте указателите за музея в криптата.",
      "plan": "Изберете икона, стенопис и ръкопис. За тухлени гробници и църковни основи продължете към отделния обект под базиликата „Св. София“."
    }
  },
  "national-ethnographic-museum": {
    "next": "national-gallery-the-palace",
    "zh": {
      "entrance": "旧王宫东北翼，从广场找民族志博物馆标识。",
      "plan": "选一件服饰和一件日常用品，看材料、用途与地区。继续逛同一栋楼时，到美术馆入口另买票。"
    },
    "en": {
      "entrance": "Find the ethnographic museum signs at the former palace’s northeastern wing.",
      "plan": "Compare a garment and a household object by material, use and region. For the gallery in the same building, go to its own entrance and ticket desk."
    },
    "bg": {
      "entrance": "Потърсете указателите за Етнографския музей при североизточното крило на Двореца.",
      "plan": "Съпоставете дреха и всекидневна вещ по материал, употреба и район. За галерията в същата сграда използвайте отделния вход и каса."
    }
  },
  "national-archaeological-museum": {
    "next": "ancient-serdica-complex",
    "zh": {
      "entrance": "萨博尔纳街 2 号，沿旧清真寺建筑找博物馆入口。",
      "plan": "先看中央展厅的穹顶，再挑史前展或珍宝展。出馆去塞尔迪卡遗址时，把展柜里的器物和遗址里保留的街道对照着看。"
    },
    "en": {
      "entrance": "Use the entrance at 2 Saborna Street in the former mosque building.",
      "plan": "Start with the domes of the central hall, then choose prehistory or the Treasury. Continue to Serdica to put objects from the museum alongside surviving streets."
    },
    "bg": {
      "entrance": "Входът е на ул. „Съборна“ 2 в сградата на бившата джамия.",
      "plan": "Започнете от куполите на централната зала, после изберете Праисторията или Трезора. В Сердика съпоставете музейните предмети със запазените улици."
    }
  },
  "sofia-regional-history-museum": {
    "next": "ancient-serdica-complex",
    "zh": {
      "entrance": "班斯基广场 1 号，旧矿泉浴场主入口下。",
      "plan": "先拍广场侧的彩色立面，再进馆选一段城市史。出馆步行到塞尔迪卡，便能把博物馆和地面下的罗马街道接起来。"
    },
    "en": {
      "entrance": "Use the main entrance of the former baths at 1 Banski Square.",
      "plan": "Photograph the banded façade, then choose one period of city history inside. Walk to Serdica afterwards to connect the museum with the Roman streets below ground."
    },
    "bg": {
      "entrance": "Използвайте главния вход на бившата баня на пл. „Бански“ 1.",
      "plan": "Снимайте цветната фасада, после изберете един период от градската история. След това отидете пеша до римските улици на Сердика."
    }
  },
  "sofia-city-art-gallery": {
    "next": "national-gallery-the-palace",
    "zh": {
      "entrance": "门牌是古尔科将军街 1 号，访客从巴滕贝格亲王街一侧进。",
      "plan": "按当期展览挑两组作品，先拉开距离看整体，再回到展签前。出来沿市立花园步行到旧王宫。"
    },
    "en": {
      "entrance": "The address is 1 Gen. Gurko Street. Enter from Knyaz Alexander Battenberg Street.",
      "plan": "Choose two groups of works in the current show. Take in the room first, then read the labels. Afterwards walk through the City Garden towards the Palace."
    },
    "bg": {
      "entrance": "Адресът е ул. „Ген. Гурко“ 1. Влезте откъм ул. „Княз Александър Батенберг“.",
      "plan": "Изберете две групи творби от текущата изложба. Първо огледайте залата, после прочетете надписите. Накрая минете през Градската градина към Двореца."
    }
  },
  "ancient-serdica-complex": {
    "next": "sofia-regional-history-museum",
    "zh": {
      "entrance": "公共区从独立广场旁下去，售票区找玛丽亚·路易莎大道 2 号。",
      "plan": "先走免费公共区的罗马街道。再进售票展区看马赛克，最后回地面去班斯基广场。"
    },
    "en": {
      "entrance": "Descend beside Independence Square for the public Largo. Use 2 Maria Luiza Boulevard for the ticketed exhibition.",
      "plan": "Follow the Roman street through the free public area first. Then see the mosaic in the ticketed section and return above ground for Banski Square."
    },
    "bg": {
      "entrance": "За свободната зона слезте при пл. „Независимост“. Билетната експозиция е на бул. „Княгиня Мария Луиза“ 2.",
      "plan": "Започнете по римската улица в свободната зона. После вижте мозайката в платената експозиция и се качете към площад „Бански“."
    }
  },
  "st-sophia-basilica-archaeological-level": {
    "next": "museum-of-christian-art",
    "zh": {
      "entrance": "巴黎街 2 号，认准圣索菲亚红砖教堂的地下考古入口。",
      "plan": "下楼先看砖砌拱顶与石棺，再看早期教堂墙基。回到广场可继续到大教堂地下的圣像博物馆。"
    },
    "en": {
      "entrance": "At 2 Paris Street, find the archaeology entrance of red-brick St Sophia Basilica.",
      "plan": "Look first at the brick vaults and sarcophagi, then at the early church foundations. Back on the square, continue to the icon museum in the cathedral crypt."
    },
    "bg": {
      "entrance": "На ул. „Париж“ 2 потърсете входа за археологическото ниво на червената базилика „Св. София“.",
      "plan": "Започнете с тухлените сводове и саркофазите, после вижте ранните църковни основи. На площада можете да продължите към музея на иконите в катедралната крипта."
    }
  }
};
