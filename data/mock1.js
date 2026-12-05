window.MOCKS = window.MOCKS || []; window.MOCKS.push({
 "id": "mock1",
 "title": "Mock Test 1",
 "sections": [
  {
   "name": "Structure",
   "groups": [
    {
     "type": "error",
     "instr": "Choose the ONE underlined word or phrase that must be changed to make the sentence correct.",
     "items": [
      {
       "type": "error",
       "q": "The results of the clinical trial, which {A|was conducted} over three years, {B|show} that the new drug {C|reduce} the risk of stroke {D|significantly}.",
       "ans": 2,
       "fix": "reduces",
       "exp": "ประธานของ that-clause คือ the new drug (เอกพจน์) กริยาต้องเติม s → reduces ส่วน which was conducted ถูกแล้วเพราะ which หมายถึง the trial (เอกพจน์) และ show ถูกเพราะประธานหลักคือ The results (พหูพจน์)",
       "tag": "sv-agreement"
      },
      {
       "type": "error",
       "q": "Many of the bridges in the province {A|built} in the 1960s and are now {B|in urgent need} of repair, {C|according to} a report {D|released} last week.",
       "ans": 0,
       "fix": "were built",
       "exp": "ประโยคนี้ขาดกริยาแท้ตัวแรก สะพาน 'ถูกสร้าง' จึงต้องเป็น passive were built ให้ขนานกับ and are now ... ส่วน released last week เป็น V3 ย่อจาก which was released ถูกแล้ว",
       "tag": "passive"
      },
      {
       "type": "error",
       "q": "The report recommended {A|raising} taxes on sugary drinks, {B|restricting} advertising aimed {C|at} children, and {D|to improve} school meals.",
       "ans": 3,
       "fix": "improving",
       "exp": "สิ่งที่แนะนำมี 3 อย่างเชื่อมด้วย and ต้องเป็นรูปเดียวกัน (parallel): raising, restricting, improving ดังนั้น to improve ผิด ส่วน recommend + V-ing ถูก และ aimed at = มุ่งเป้าไปที่ ถูกแล้ว",
       "tag": "parallel"
      },
      {
       "type": "error",
       "q": "The rapid growth of online shopping {A|over the past decade} {B|forcing} many small retailers {C|to rethink} how they {D|attract} customers.",
       "ans": 1,
       "fix": "has forced",
       "exp": "ประธานคือ The rapid growth (of online shopping) แต่ไม่มีกริยาแท้เลย forcing เป็นแค่ V-ing จึงต้องแก้เป็นกริยาแท้ has forced (มี over the past decade → ใช้ present perfect) ส่วน force + คน + to V ถูกแล้ว",
       "tag": "sentence-structure"
      },
      {
       "type": "error",
       "q": "{A|Despite} the factory had installed new filters, residents continued {B|to complain} about the smell {C|coming} from {D|its} chimneys.",
       "ans": 0,
       "fix": "Although",
       "exp": "หลัง Despite ต้องตามด้วยคำนาม/V-ing เท่านั้น แต่ตรงนี้ตามด้วยประโยคเต็ม (the factory had installed...) จึงต้องใช้ Although ส่วน continue to V และ coming (ที่ลอยมาจาก) ถูกแล้ว",
       "tag": "connector"
      },
      {
       "type": "error",
       "q": "Doctors are studying a group of patients {A|whose} symptoms {B|disappeared} after a treatment {C|who} was originally {D|developed} for cancer.",
       "ans": 2,
       "fix": "which (หรือ that)",
       "exp": "a treatment (การรักษา) เป็นสิ่งของ ไม่ใช่คน จึงต้องใช้ which หรือ that ไม่ใช่ who ส่วน whose symptoms (อาการของผู้ป่วยเหล่านั้น) ถูกแล้ว",
       "tag": "relative"
      },
      {
       "type": "error",
       "q": "{A|Located} on the coast, the city attracts visitors {B|who} enjoy its beaches, but many residents find the summer crowds {C|extremely} {D|annoyed}.",
       "ans": 3,
       "fix": "annoying",
       "exp": "ฝูงชน (the crowds) เป็นตัว 'ทำให้' คนรำคาญ จึงใช้ V-ing → annoying ถ้าเป็น annoyed แปลว่าฝูงชนรู้สึกรำคาญเอง ซึ่งไม่ตรงความหมาย ส่วน Located (ตั้งอยู่) เป็น V3 ถูกแล้ว",
       "tag": "participle"
      },
      {
       "type": "error",
       "q": "The new policy has been {A|widely} criticised for its {B|complexly} rules, which {C|make} it difficult for small firms {D|to comply}.",
       "ans": 1,
       "fix": "complex",
       "exp": "หน้าคำนาม rules ต้องใช้คำคุณศัพท์ (adjective) complex ไม่ใช่ adverb complexly ส่วน widely ขยายกริยา criticised ถูกแล้ว และ which make ถูกเพราะ which หมายถึง rules (พหูพจน์)",
       "tag": "word-form"
      },
      {
       "type": "error",
       "q": "Since the government {A|introduces} the new tax in 2019, sales of cigarettes {B|have fallen} {C|by} nearly a third, {D|according to} official figures.",
       "ans": 0,
       "fix": "introduced",
       "exp": "in 2019 เป็นเวลาในอดีตที่จบแล้ว ประโยคหลัง Since ต้องใช้ past simple → introduced ส่วนประโยคหลักใช้ have fallen (present perfect) ถูกตามสูตร Since + อดีต, S + have V3 และ fall by = ลดลงเป็นจำนวน",
       "tag": "tense"
      },
      {
       "type": "error",
       "q": "One of the most serious problems {A|facing} coastal cities {B|are} the rising sea level, {C|which} threatens homes {D|and} infrastructure.",
       "ans": 1,
       "fix": "is",
       "exp": "ประธานจริงคือ One (หนึ่งใน...) เป็นเอกพจน์ กริยาต้องเป็น is ไม่ใช่ are อย่าหลงไปดูคำว่า problems ส่วน facing (ที่เผชิญ) ย่อมาจาก which face ถูกแล้ว",
       "tag": "sv-agreement"
      },
      {
       "type": "error",
       "q": "It was {A|the} first time that {B|an} university in the country {C|had} offered a degree {D|in} data science.",
       "ans": 1,
       "fix": "a",
       "exp": "university ออกเสียงขึ้นต้นด้วยเสียง 'ยู' (เสียงพยัญชนะ /j/) จึงใช้ a university ไม่ใช่ an ส่วน the first time ต้องมี the เสมอ และ It was the first time ... had V3 ถูกแล้ว",
       "tag": "article"
      },
      {
       "type": "error",
       "q": "The new train is {A|considerably} faster {B|than} the old one, but its tickets are {C|almost} twice as expensive {D|than} bus tickets.",
       "ans": 3,
       "fix": "as",
       "exp": "โครงสร้าง twice as + adj + as (แพงเป็นสองเท่าของ) ต้องใช้ as คู่กัน ไม่ใช่ than ส่วน faster than ถูกแล้ว และ considerably ใช้ขยายขั้นกว่าได้",
       "tag": "comparison"
      },
      {
       "type": "error",
       "q": "The drought {A|has} {B|affected} millions of farmers, and its {C|affects} on food prices {D|are} expected to last for months.",
       "ans": 2,
       "fix": "effects",
       "exp": "หลัง its ต้องเป็นคำนาม → effects (ผลกระทบ) ส่วน affect เป็นกริยา (ส่งผลต่อ) ซึ่งใช้ถูกแล้วใน has affected และ are ถูกเพราะประธานคือ effects (พหูพจน์)",
       "tag": "usage"
      },
      {
       "type": "error",
       "q": "If the warning {A|was issued} earlier, many of the villagers {B|would have had} time {C|to escape} before the flood {D|reached} their homes.",
       "ans": 0,
       "fix": "had been issued",
       "exp": "ประโยคหลังใช้ would have had = เงื่อนไขแบบที่ 3 (สมมติย้อนอดีต) ดังนั้น If-clause ต้องเป็น had V3 และคำเตือน 'ถูกออก' จึงเป็น passive → had been issued",
       "tag": "conditional"
      },
      {
       "type": "error",
       "q": "After months of negotiation, the union {A|finally} demanded that the company {B|immediately} {C|raises} wages for {D|all} factory workers.",
       "ans": 2,
       "fix": "raise",
       "exp": "หลังกริยาเรียกร้อง/แนะนำ เช่น demand, insist, suggest, recommend + that ใช้ subjunctive คือกริยาช่อง 1 ไม่เติม s → the company raise",
       "tag": "subjunctive"
      }
     ]
    },
    {
     "type": "complete",
     "instr": "Choose the word or phrase that best completes the sentence.",
     "items": [
      {
       "q": "Flights were delayed for several hours ____ the thick smoke from forest fires.",
       "opts": [
        "although",
        "despite",
        "because",
        "because of"
       ],
       "ans": 3,
       "exp": "หลังช่องว่างเป็นคำนาม (the thick smoke) และความหมายคือ 'เพราะ' ควันหนา จึงใช้ because of + คำนาม ส่วน because ต้องตามด้วยประโยค และ although/despite แปลว่า 'แม้ว่า' ความหมายขัดกัน",
       "tag": "connector"
      },
      {
       "q": "A study published last month ____ that people who walk at least 7,000 steps a day tend to live longer.",
       "opts": [
        "showed",
        "showing",
        "to show",
        "which showed"
       ],
       "ans": 0,
       "exp": "ประธานคือ A study (published last month เป็นแค่ส่วนขยาย) ประโยคยังไม่มีกริยาแท้ จึงต้องเติม showed ตัวเลือกอื่น (showing, to show, which showed) ไม่ใช่กริยาแท้ ประโยคจะไม่สมบูรณ์",
       "tag": "sentence-structure"
      },
      {
       "q": "____ by years of heavy rain, the old wall finally collapsed.",
       "opts": [
        "Weakening",
        "Weakened",
        "Having weakened",
        "It was weakened"
       ],
       "ans": 1,
       "exp": "กำแพง 'ถูกทำให้อ่อนแอ' โดยฝน (มี by) จึงเป็นความหมาย passive ใช้ V3 → Weakened ส่วน Weakening/Having weakened เป็น active (กำแพงไปทำให้อย่างอื่นอ่อนแอ) และ It was weakened ทำให้เกิดสองประโยคชนกันโดยไม่มีคำเชื่อม",
       "tag": "participle"
      },
      {
       "q": "The hospital ____ my grandfather was treated has recently opened a new cancer centre.",
       "opts": [
        "which",
        "in where",
        "in which",
        "that"
       ],
       "ans": 2,
       "exp": "ประโยคหลัง (my grandfather was treated) สมบูรณ์แล้ว ไม่ขาดกรรม จึงต้องใช้ in which (= where) บอกสถานที่ ส่วน which/that ใช้เมื่อประโยคหลังขาดประธานหรือกรรม และ in where ผิดเพราะ where มีความหมาย in อยู่แล้ว",
       "tag": "relative"
      },
      {
       "q": "The new bridge ____ completed by the end of next year.",
       "opts": [
        "expects to be",
        "is expecting being",
        "expected to",
        "is expected to be"
       ],
       "ans": 3,
       "exp": "สะพาน 'ถูกคาดว่าจะถูกสร้างเสร็จ' ใช้โครงสร้าง S + is expected to be + V3 ส่วน expects to be แปลว่าสะพานคาดหวังเอง (ผิดความหมาย) และ expected to ขาด be ก่อน completed",
       "tag": "passive"
      },
      {
       "q": "The doctor advised that he ____ salt and sugar for at least three months.",
       "opts": [
        "avoids",
        "avoid",
        "avoiding",
        "will avoid"
       ],
       "ans": 1,
       "exp": "advise/suggest/recommend + that + S + กริยาช่อง 1 ไม่เติม s (subjunctive) → he avoid ส่วน avoids เติม s ผิดกฎนี้",
       "tag": "subjunctive"
      },
      {
       "q": "Rarely ____ such a sharp rise in food prices in such a short period.",
       "opts": [
        "have economists seen",
        "economists have seen",
        "economists seeing",
        "seen have economists"
       ],
       "ans": 0,
       "exp": "เมื่อขึ้นต้นประโยคด้วยคำปฏิเสธ เช่น Rarely, Never, Seldom ต้องสลับกริยาช่วยขึ้นหน้าประธาน (inversion) → Rarely have economists seen ส่วน economists have seen เป็นลำดับปกติ ใช้ไม่ได้หลัง Rarely",
       "tag": "inversion"
      },
      {
       "q": "If the city ____ more in public transport ten years ago, traffic would not be so bad today.",
       "opts": [
        "invests",
        "would invest",
        "had invested",
        "has invested"
       ],
       "ans": 2,
       "exp": "ten years ago = อดีต ส่วน today = ปัจจุบัน เป็นเงื่อนไขผสม: If + had V3 (สมมติอดีต), S + would + V1 (ผลในปัจจุบัน) → had invested",
       "tag": "conditional"
      },
      {
       "q": "The success of the campaign depends largely ____ the support of local communities.",
       "opts": [
        "on",
        "in",
        "for",
        "with"
       ],
       "ans": 0,
       "exp": "depend on = ขึ้นอยู่กับ เป็นคู่กริยา+บุพบทที่ตายตัว จำเป็นชุด ส่วน in/for/with ใช้กับ depend ไม่ได้",
       "tag": "preposition"
      },
      {
       "q": "Instead of ____ new roads, the city plans to improve its bus network.",
       "opts": [
        "build",
        "to build",
        "built",
        "building"
       ],
       "ans": 3,
       "exp": "หลังบุพบท (instead of, without, by, before) ต้องใช้ V-ing → Instead of building ส่วน build/to build/built ใช้หลังบุพบทไม่ได้",
       "tag": "gerund-infinitive"
      }
     ]
    }
   ]
  },
  {
   "name": "Vocabulary",
   "groups": [
    {
     "type": "cloze",
     "instr": "Choose the best word for each numbered blank.",
     "title": "The Problem of Food Waste",
     "passage": "Roughly a third of all the food produced in the world is never eaten. It rots in fields, [1] in warehouses during transport, or is thrown away by shops and households. The problem is not only a moral one: when food waste ends up in landfills, it [2] methane, a greenhouse gas far more powerful than carbon dioxide. Experts estimate that if food waste were a country, it would be the third-largest [3] of greenhouse gases after China and the United States.\n\nIn rich countries, most waste [4] at the end of the chain. Supermarkets reject fruit that is the wrong shape, and consumers throw away food that is still perfectly safe because they misunderstand 'best before' labels. In poorer countries, by contrast, the losses happen earlier, mainly because farmers lack the cold storage and roads needed to get crops to market before they go bad.\n\nSome governments are now trying to [5] the problem. France has made it illegal for large supermarkets to destroy unsold food; instead, they must [6] it to charities. Apps that let restaurants sell leftover meals at a discount have also become popular. Such measures will not [7] waste entirely, but they show that small changes in rules and habits can make a substantial difference.",
     "items": [
      {
       "opts": [
        "flourishes",
        "matures",
        "spoils",
        "multiplies"
       ],
       "ans": 2,
       "exp": "spoils = เน่าเสีย เข้ากับบริบทที่พูดถึงอาหารที่เสียไประหว่างขนส่ง (คู่กับ rots ที่อยู่ก่อนหน้า) ส่วน flourishes = เจริญงอกงาม, matures = สุก/โตเต็มที่, multiplies = เพิ่มจำนวน ไม่ใช่ความหมายของการสูญเสีย"
      },
      {
       "opts": [
        "absorbs",
        "emits",
        "conceals",
        "repels"
       ],
       "ans": 1,
       "exp": "emits = ปล่อย (ก๊าซ) ออกมา ขยะอาหารในหลุมฝังกลบปล่อยก๊าซมีเทน ส่วน absorbs = ดูดซับ ความหมายตรงข้าม, conceals = ซ่อน, repels = ขับไล่"
      },
      {
       "opts": [
        "target",
        "victim",
        "barrier",
        "source"
       ],
       "ans": 3,
       "exp": "source of greenhouse gases = แหล่งที่มาของก๊าซเรือนกระจก (ถ้าเป็นประเทศก็จะปล่อยก๊าซมากเป็นอันดับ 3) ส่วน target = เป้าหมาย, victim = เหยื่อ, barrier = สิ่งกีดขวาง ไม่เข้ากับความหมาย"
      },
      {
       "opts": [
        "occurs",
        "prevents",
        "declines",
        "proceeds"
       ],
       "ans": 0,
       "exp": "occurs = เกิดขึ้น 'ขยะส่วนใหญ่เกิดขึ้นที่ปลายทาง' (ร้านค้าและผู้บริโภค ตามตัวอย่างที่ตามมา) ส่วน prevents ต้องมีกรรม, declines = ลดลง และ proceeds = ดำเนินต่อไป ไม่ตรงความหมาย"
      },
      {
       "opts": [
        "postpone",
        "tackle",
        "exaggerate",
        "conceal"
       ],
       "ans": 1,
       "exp": "tackle the problem = จัดการ/แก้ปัญหา ตามด้วยตัวอย่างมาตรการของฝรั่งเศส ส่วน postpone = เลื่อน, exaggerate = พูดเกินจริง, conceal = ปกปิด ขัดกับบริบทที่รัฐบาลพยายามแก้ปัญหา"
      },
      {
       "opts": [
        "deny",
        "charge",
        "borrow",
        "donate"
       ],
       "ans": 3,
       "exp": "donate it to charities = บริจาคให้องค์กรการกุศล เป็นทางเลือกแทนการทำลายอาหาร ส่วน charge = เรียกเก็บเงิน, borrow = ยืม, deny = ปฏิเสธ ไม่เข้ากับ to charities"
      },
      {
       "opts": [
        "generate",
        "maintain",
        "eliminate",
        "stimulate"
       ],
       "ans": 2,
       "exp": "eliminate = กำจัดให้หมด 'มาตรการเหล่านี้คงไม่กำจัดขยะได้ทั้งหมด (entirely)' ส่วน generate = สร้างขึ้น, maintain = รักษาไว้, stimulate = กระตุ้น ล้วนขัดกับเป้าหมายลดขยะ"
      }
     ]
    },
    {
     "type": "cloze",
     "instr": "Choose the best word for each numbered blank.",
     "title": "The Future of Remote Work",
     "passage": "Before 2020, working from home was a [1] enjoyed by a small minority of office workers. The pandemic changed that almost overnight. Within weeks, millions of employees were holding meetings by video and sharing documents online, and many firms discovered that productivity did not fall as [2] as they had feared.\n\nToday, a hybrid model, in which staff spend part of the week at home and part in the office, has become the [3] arrangement in many industries. Supporters argue that it saves commuting time, gives parents more [4], and allows companies to hire talented people who live far from the city. Some firms have even reduced their office space to cut costs.\n\nYet remote work also has its [5]. Managers worry that young employees learn less when they cannot watch experienced colleagues at work, and some studies suggest that people working alone are more [6] to loneliness and burnout. Many bosses are therefore [7] to give up the office altogether. The likely future is neither a full return to the old routine nor a world of empty towers, but a compromise that will vary from one company to the next.",
     "items": [
      {
       "opts": [
        "privilege",
        "burden",
        "penalty",
        "obligation"
       ],
       "ans": 0,
       "exp": "privilege = สิทธิพิเศษ การทำงานที่บ้านเคยเป็นสิ่งที่คนส่วนน้อยได้ 'enjoy' ส่วน burden = ภาระ, penalty = บทลงโทษ, obligation = หน้าที่ ไม่เข้ากับคำว่า enjoyed"
      },
      {
       "opts": [
        "slightly",
        "promptly",
        "sharply",
        "rarely"
       ],
       "ans": 2,
       "exp": "did not fall as sharply as they had feared = ไม่ได้ลดลงอย่างรุนแรงอย่างที่กลัว ส่วน slightly = เล็กน้อย (ไม่มีใครกลัวการลดลงเล็กน้อย), promptly = ทันที, rarely = แทบไม่ ไม่เข้ากับความหมาย"
      },
      {
       "opts": [
        "obsolete",
        "covert",
        "illegal",
        "prevailing"
       ],
       "ans": 3,
       "exp": "prevailing = ที่แพร่หลาย/เป็นที่นิยมอยู่ในปัจจุบัน (Today ... has become the prevailing arrangement) ส่วน obsolete = ล้าสมัย ขัดกับ Today, covert = แอบแฝง, illegal = ผิดกฎหมาย"
      },
      {
       "opts": [
        "flexibility",
        "anxiety",
        "discrimination",
        "constraint"
       ],
       "ans": 0,
       "exp": "flexibility = ความยืดหยุ่น เป็นข้อดีที่ผู้สนับสนุนยกมา (เหมือนข้ออื่นในรายการ) ส่วน anxiety = ความกังวล, discrimination = การเลือกปฏิบัติ, constraint = ข้อจำกัด เป็นข้อเสียทั้งหมด"
      },
      {
       "opts": [
        "benefits",
        "drawbacks",
        "counterparts",
        "incentives"
       ],
       "ans": 1,
       "exp": "Yet = แต่ บอกว่าต่อไปจะพูดเรื่องตรงข้ามกับข้อดี → drawbacks = ข้อเสีย ตามด้วยตัวอย่างปัญหา ส่วน benefits/incentives เป็นด้านดี ขัดกับ Yet และ counterparts = คู่เทียบ ไม่เข้าความหมาย"
      },
      {
       "opts": [
        "immune",
        "indifferent",
        "resistant",
        "vulnerable"
       ],
       "ans": 3,
       "exp": "vulnerable to = เสี่ยงต่อ/เปราะบางต่อ คนทำงานคนเดียวเสี่ยงต่อความเหงาและภาวะหมดไฟมากกว่า ส่วน immune/resistant = มีภูมิต้านทาน ความหมายตรงข้าม และ indifferent = ไม่สนใจ"
      },
      {
       "opts": [
        "eager",
        "optimistic",
        "reluctant",
        "eligible"
       ],
       "ans": 2,
       "exp": "reluctant to = ไม่เต็มใจ เพราะมีข้อเสียข้างต้น (therefore) หัวหน้าจึงไม่อยากเลิกใช้ออฟฟิศ ส่วน eager = กระตือรือร้น/อยากมาก ขัดกับเหตุผล, optimistic = มองโลกในแง่ดี, eligible = มีสิทธิ์"
      }
     ]
    },
    {
     "type": "synonym",
     "instr": "Choose the word or phrase closest in meaning to the word in bold.",
     "items": [
      {
       "q": "Officials hope the new drainage canals will **alleviate** flooding in low-lying districts.",
       "opts": [
        "lessen",
        "monitor",
        "divert",
        "prolong"
       ],
       "ans": 0,
       "exp": "alleviate = บรรเทา ทำให้น้อยลง = lessen ส่วน monitor = เฝ้าติดตาม, divert = เบี่ยงทาง (เข้ากับคลองแต่ความหมายไม่ตรง), prolong = ยืดเวลา",
       "tag": "synonym"
      },
      {
       "q": "Many villages in the region suffer from **chronic** water shortages.",
       "opts": [
        "sudden",
        "long-lasting",
        "severe",
        "seasonal"
       ],
       "ans": 1,
       "exp": "chronic = เรื้อรัง เป็นมานาน = long-lasting ตัวลวง severe (รุนแรง) เข้ากับประโยคได้แต่ความหมายไม่ใช่ 'นาน' ส่วน sudden = กะทันหัน ตรงข้าม",
       "tag": "synonym"
      },
      {
       "q": "Many scientists remain **skeptical** about claims that the supplement can slow ageing.",
       "opts": [
        "doubtful",
        "excited",
        "informed",
        "silent"
       ],
       "ans": 0,
       "exp": "skeptical = สงสัย ไม่ค่อยเชื่อ = doubtful ส่วน excited = ตื่นเต้น, informed = มีข้อมูล, silent = เงียบ เข้ากับประโยคได้แต่ความหมายต่างกัน",
       "tag": "synonym"
      },
      {
       "q": "The central bank raised interest rates to **curb** inflation.",
       "opts": [
        "measure",
        "restrain",
        "predict",
        "trigger"
       ],
       "ans": 1,
       "exp": "curb = ควบคุม ยับยั้ง = restrain ส่วน trigger = กระตุ้นให้เกิด (ตรงข้าม), measure = วัด, predict = คาดการณ์",
       "tag": "synonym"
      },
      {
       "q": "The company will **unveil** its first electric pickup truck at the Bangkok Motor Show.",
       "opts": [
        "test",
        "sell",
        "reveal",
        "repair"
       ],
       "ans": 2,
       "exp": "unveil = เปิดตัว เปิดเผยต่อสาธารณะ = reveal ตัวลวง test/sell เข้ากับบริบทรถยนต์ แต่ความหมายไม่ใช่ 'เปิดตัว'",
       "tag": "synonym"
      },
      {
       "q": "Heavy snow continued to **impede** rescue efforts in the mountains.",
       "opts": [
        "support",
        "hinder",
        "follow",
        "speed"
       ],
       "ans": 1,
       "exp": "impede = ขัดขวาง ทำให้ล่าช้า = hinder ส่วน support = สนับสนุน และ speed = เร่ง ความหมายตรงข้าม",
       "tag": "synonym"
      },
      {
       "q": "Exporting durian to China has become a **lucrative** business for Thai farmers.",
       "opts": [
        "risky",
        "traditional",
        "seasonal",
        "profitable"
       ],
       "ans": 3,
       "exp": "lucrative = ทำกำไรงาม = profitable ตัวลวง risky/seasonal (เสี่ยง/ตามฤดูกาล) ฟังดูเข้ากับธุรกิจทุเรียน แต่ไม่ใช่ความหมายของคำนี้",
       "tag": "synonym"
      },
      {
       "q": "Researchers face **myriad** challenges when studying the deep ocean.",
       "opts": [
        "minor",
        "countless",
        "familiar",
        "unexpected"
       ],
       "ans": 1,
       "exp": "myriad = มากมายนับไม่ถ้วน = countless ส่วน minor = เล็กน้อย, familiar = คุ้นเคย, unexpected = ไม่คาดคิด",
       "tag": "synonym"
      },
      {
       "q": "The new online system is designed to **expedite** visa applications.",
       "opts": [
        "speed up",
        "reject",
        "examine",
        "record"
       ],
       "ans": 0,
       "exp": "expedite = เร่งให้เร็วขึ้น = speed up ตัวลวง examine (ตรวจสอบ) และ record (บันทึก) เข้ากับคำว่า applications แต่ความหมายไม่ตรง",
       "tag": "synonym"
      },
      {
       "q": "Doctors say that regular exercise can **prolong** life even in old age.",
       "opts": [
        "enjoy",
        "risk",
        "shorten",
        "extend"
       ],
       "ans": 3,
       "exp": "prolong = ยืดให้ยาวขึ้น = extend ส่วน shorten = ทำให้สั้นลง ความหมายตรงข้าม และ enjoy/risk ไม่เกี่ยวกับความยาว",
       "tag": "synonym"
      },
      {
       "q": "Elderly people are especially **vulnerable** to heatstroke during the hot season.",
       "opts": [
        "resistant",
        "accustomed",
        "easily affected",
        "indifferent"
       ],
       "ans": 2,
       "exp": "vulnerable to = เปราะบาง เสี่ยงต่อ = easily affected (ได้รับผลกระทบง่าย) ส่วน resistant = ทนทาน ความหมายตรงข้าม, accustomed = เคยชิน, indifferent = ไม่สนใจ",
       "tag": "synonym"
      }
     ]
    }
   ]
  },
  {
   "name": "Reading",
   "groups": [
    {
     "type": "reading",
     "title": "An Old Cure for a New Crisis",
     "passage": "When penicillin entered widespread use in the 1940s, it transformed medicine. Infections that had once been fatal could be cured in days, and surgery became far safer. Eight decades later, however, that victory looks less secure. Bacteria have evolved resistance to almost every antibiotic doctors rely on, and drug-resistant infections are now linked to more than a million deaths a year. Because developing new antibiotics is slow and rarely profitable, few pharmaceutical companies are still working in the field. Some researchers are therefore turning to a remedy that is older than penicillin itself.\n\nThat remedy is the bacteriophage, or 'phage', a virus that infects and destroys bacteria but is harmless to human cells. Phages were identified in the 1910s, and doctors soon began using them to treat cholera and skin infections. In Western Europe and America, interest faded quickly once antibiotics arrived, since a single pill that killed many kinds of bacteria was far more convenient. In the Soviet Union, where access to Western drugs was limited, phage research continued, and clinics in Georgia still use phage preparations today.\n\nThe feature that once made phages unattractive is now regarded as one of their main strengths. Each type of phage attacks only one species of bacteria, and often only certain strains of that species. Antibiotics, by contrast, kill helpful bacteria in the gut along with harmful ones, which can lead to side-effects such as diarrhoea. The drawback of such precision is that doctors must first identify the exact strain causing an infection and then find a phage that matches it, a process that can take days. Bacteria can also develop resistance to phages, although scientists point out that phages, unlike chemical drugs, can evolve in response.\n\nThe biggest obstacles may be regulatory and commercial rather than scientific. Drug-approval systems were designed for chemical compounds whose formula never changes, whereas an effective phage treatment is often a 'cocktail' that must be adjusted for each patient. Moreover, because phages occur naturally in soil and sewage, they are difficult to patent, which makes companies reluctant to fund the expensive clinical trials that regulators require.\n\nEven so, a number of striking recoveries have attracted attention. In several widely reported cases, patients with infections that no antibiotic could clear were given experimental phage therapy under 'compassionate use' rules and survived. Such cases do not prove that the treatment works in general, and larger trials have so far produced mixed results. Most specialists therefore see phages not as a replacement for antibiotics but as a partner to them: a tool to be used when conventional drugs fail, or in combination with them to make resistance less likely to emerge.",
     "items": [
      {
       "q": "What is the passage mainly about?",
       "opts": [
        "Why penicillin replaced earlier medical treatments",
        "The renewed interest in using viruses to fight bacterial infections",
        "The side-effects caused by antibiotics",
        "How the Soviet Union developed its own medicines"
       ],
       "ans": 1,
       "exp": "ทั้งเรื่องพูดถึง phage (ไวรัสที่ฆ่าแบคทีเรีย) ที่กลับมาได้รับความสนใจเพราะเชื้อดื้อยา ย่อหน้า 1 ปิดด้วยการแนะนำ 'remedy that is older than penicillin' แล้วทุกย่อหน้าต่อมาขยายเรื่องนี้ ตัวเลือกอื่นเป็นแค่รายละเอียดย่อย"
      },
      {
       "q": "According to paragraph 1, why are few pharmaceutical companies developing new antibiotics?",
       "opts": [
        "Developing them is slow and rarely profitable.",
        "Governments have banned research on antibiotics.",
        "Phages have already replaced antibiotics.",
        "Most bacteria are no longer dangerous."
       ],
       "ans": 0,
       "exp": "ย่อหน้า 1: 'Because developing new antibiotics is slow and rarely profitable, few pharmaceutical companies are still working in the field' ตรงกับคำตอบ ตัวเลือกอื่นไม่มีในเนื้อเรื่อง"
      },
      {
       "q": "In paragraph 2, the word 'faded' is closest in meaning to",
       "opts": [
        "grew",
        "changed",
        "returned",
        "declined"
       ],
       "ans": 3,
       "exp": "faded = จางลง ลดลง = declined บริบทคือเมื่อยาปฏิชีวนะมาถึง ความสนใจใน phage ก็ลดลงเพราะยาเม็ดสะดวกกว่า ส่วน grew/returned ความหมายตรงข้าม"
      },
      {
       "q": "Why did phage research continue in the Soviet Union?",
       "opts": [
        "Phages were cheaper to produce than vaccines.",
        "Antibiotics had been proven ineffective there.",
        "Doctors there had limited access to Western drugs.",
        "Phages were first discovered in Georgia."
       ],
       "ans": 2,
       "exp": "ย่อหน้า 2: 'In the Soviet Union, where access to Western drugs was limited, phage research continued' ส่วนจอร์เจียเป็นที่ที่ยังใช้ phage อยู่ ไม่ได้บอกว่าค้นพบที่นั่น"
      },
      {
       "q": "In paragraph 3, the word 'it' in 'find a phage that matches it' refers to",
       "opts": [
        "a doctor",
        "the exact strain of bacteria",
        "a side-effect",
        "the gut"
       ],
       "ans": 1,
       "exp": "ย่อหน้า 3: แพทย์ต้องระบุ 'the exact strain causing an infection' ก่อน แล้วหา phage ที่ตรงกับ 'it' คือสายพันธุ์แบคทีเรียนั้น ตัวลวง the gut/side-effect อยู่ในย่อหน้าเดียวกันแต่ไม่ใช่สิ่งที่ phage ต้อง 'match'"
      },
      {
       "q": "According to the passage, all of the following are true of phages EXCEPT that",
       "opts": [
        "they attack only particular species of bacteria",
        "they can evolve when bacteria become resistant",
        "they are easy for companies to patent",
        "they were once used to treat cholera"
       ],
       "ans": 2,
       "exp": "ย่อหน้า 4 บอกว่า phage เกิดเองตามธรรมชาติจึง 'difficult to patent' (จดสิทธิบัตรยาก) ข้อนี้จึงไม่จริง ส่วนตัวเลือกอื่นจริงตามย่อหน้า 2 และ 3"
      },
      {
       "q": "It can be inferred from paragraph 3 that antibiotics",
       "opts": [
        "are less selective than phages about which bacteria they kill",
        "never cause side-effects",
        "attack only one strain of bacteria",
        "take longer to prescribe than phages"
       ],
       "ans": 0,
       "exp": "ย่อหน้า 3: ยาปฏิชีวนะฆ่าแบคทีเรียดีในลำไส้ไปพร้อมกับตัวร้าย (by contrast กับ phage ที่โจมตีแค่ชนิดเดียว) จึงอนุมานได้ว่ายาเลือกเป้าหมายน้อยกว่า ส่วน 'take longer' ผิดเพราะ phage ต่างหากที่ต้องใช้เวลาหลายวันหาให้ตรง"
      },
      {
       "q": "In paragraph 4, the word 'reluctant' is closest in meaning to",
       "opts": [
        "eager",
        "able",
        "forced",
        "unwilling"
       ],
       "ans": 3,
       "exp": "reluctant = ไม่เต็มใจ = unwilling บริบท: phage จดสิทธิบัตรยาก บริษัทจึงไม่อยากออกเงินทำการทดลองราคาแพง ส่วน eager = กระตือรือร้น ความหมายตรงข้าม"
      },
      {
       "q": "Which statement best describes the view of most specialists in the last paragraph?",
       "opts": [
        "Phage therapy has been proven to cure all resistant infections.",
        "Phages are a useful partner to antibiotics rather than a substitute.",
        "Phages should replace antibiotics completely.",
        "Phage therapy is too dangerous to use on patients."
       ],
       "ans": 1,
       "exp": "ย่อหน้าสุดท้าย: 'Most specialists therefore see phages not as a replacement for antibiotics but as a partner to them' ส่วนตัวเลือก 'proven to cure all' ผิดเพราะเรื่องบอกว่าผลการทดลองใหญ่ยัง 'mixed'"
      }
     ]
    },
    {
     "type": "reading",
     "title": "Why Wider Roads Don't Cure Traffic",
     "passage": "For most of the twentieth century, city planners treated traffic congestion as a problem of supply. If roads were crowded, the answer seemed obvious: build more of them, or make existing ones wider. Yet cities that followed this approach often found that, within a few years, the new lanes were as jammed as the old ones. Transport economists have a name for this phenomenon: induced demand.\n\nThe logic is simple once it is explained. When a road is congested, many potential trips are never made. Some people take the train, travel at quieter times, or decide not to go at all. When extra capacity is added, driving becomes faster for a while, and these discouraged travellers return to the road. New housing and shopping centres also spring up along the improved route, generating still more traffic. One widely cited American study found that the number of kilometres driven in a city rose almost exactly in proportion to the length of new road built there.\n\nIf building roads does not solve the problem, what does? A growing number of cities have concluded that the answer is to put a price on road space. Singapore introduced a charge for entering its central district as early as 1975, and London and Stockholm followed in the 2000s. Drivers pay to enter a designated zone during busy hours, and the fee encourages them to share cars, change their schedules or switch to public transport. In Stockholm, traffic across the charging boundary fell by around a fifth after the scheme began, and it has remained lower ever since.\n\nSuch schemes are rarely popular at first. Critics argue that they are unfair to poorer drivers, who may have no practical alternative to their cars. Stockholm's experience is instructive: the charge was introduced as a seven-month trial, and opinion polls showed that most residents opposed it. After they had seen the shorter journeys and cleaner air, however, a majority voted to keep it in a referendum. Supporters also point out that the revenue can be used to improve buses and trains, which are used disproportionately by people on lower incomes.\n\nPricing works best when people have somewhere else to go. A charge without decent public transport merely punishes drivers, whereas a charge combined with frequent, reliable buses offers them a genuine choice. For this reason, many planners now argue that the most effective transport policy is a package rather than a single measure. Bangkok, with its expanding rail network and notoriously slow roads, is one of many Asian cities now debating whether such a package could work there.",
     "items": [
      {
       "q": "Which of the following would be the best title for the passage?",
       "opts": [
        "The Rise of Car Ownership in Asia",
        "The History of Public Transport in London",
        "Why Building More Roads Rarely Ends Congestion",
        "How Singapore Became a Wealthy City"
       ],
       "ans": 2,
       "exp": "ทั้งเรื่องอธิบายว่าการสร้างถนนเพิ่มไม่ช่วยแก้รถติด (induced demand) แล้วเสนอทางแก้อื่น ชื่อเรื่องนี้ครอบคลุมที่สุด ส่วนตัวเลือกอื่นแคบหรือไม่ได้พูดถึง"
      },
      {
       "q": "The term 'induced demand' in paragraph 1 refers to",
       "opts": [
        "the need for more trains in large cities",
        "a fall in driving caused by high fuel prices",
        "the demand for housing near city centres",
        "the tendency of new road space to attract additional traffic"
       ],
       "ans": 3,
       "exp": "ย่อหน้า 1-2: เมื่อขยายถนน ไม่กี่ปีถนนใหม่ก็ติดเหมือนเดิม เพราะคนที่เคยเลี่ยงกลับมาขับรถ และมีบ้าน/ห้างผุดขึ้นสร้างรถเพิ่ม นี่คือ induced demand"
      },
      {
       "q": "According to paragraph 2, which is NOT mentioned as a way people respond to congested roads?",
       "opts": [
        "Buying a second car",
        "Taking the train",
        "Travelling at quieter times",
        "Deciding not to make the trip"
       ],
       "ans": 0,
       "exp": "ย่อหน้า 2: 'Some people take the train, travel at quieter times, or decide not to go at all' ไม่มีการพูดถึงการซื้อรถคันที่สอง"
      },
      {
       "q": "In paragraph 3, the word 'designated' is closest in meaning to",
       "opts": [
        "crowded",
        "specified",
        "private",
        "distant"
       ],
       "ans": 1,
       "exp": "designated zone = พื้นที่ที่ถูกกำหนดไว้ = specified ตัวลวง crowded (แออัด) เข้ากับเรื่องรถติด แต่ไม่ใช่ความหมายของคำ"
      },
      {
       "q": "What happened in Stockholm after the charge began?",
       "opts": [
        "Traffic fell for a short time and then returned to its old level.",
        "The charge was cancelled after seven months.",
        "Most drivers moved to live inside the charging zone.",
        "Traffic across the boundary fell by about a fifth and stayed lower."
       ],
       "ans": 3,
       "exp": "ย่อหน้า 3: 'traffic across the charging boundary fell by around a fifth ... and it has remained lower ever since' (a fifth = หนึ่งในห้า) และย่อหน้า 4 บอกว่าประชาชนโหวตให้คงไว้ ไม่ได้ยกเลิก"
      },
      {
       "q": "In paragraph 4, the word 'they' in 'After they had seen the shorter journeys' refers to",
       "opts": [
        "Stockholm's residents",
        "critics",
        "poorer drivers",
        "opinion polls"
       ],
       "ans": 0,
       "exp": "ย่อหน้า 4: ผลสำรวจบอกว่า 'most residents opposed it' แล้ว 'After they had seen ... a majority voted to keep it' คนที่เห็นผลแล้วโหวตคือชาวสตอกโฮล์ม"
      },
      {
       "q": "Paragraph 4 suggests that public opinion about congestion charges",
       "opts": [
        "is always strongly against them",
        "has no effect on government decisions",
        "can become more favourable once people experience the benefits",
        "depends mainly on drivers from other cities"
       ],
       "ans": 2,
       "exp": "ย่อหน้า 4: ตอนแรกคนส่วนใหญ่ค้าน แต่พอเห็นการเดินทางสั้นลงและอากาศสะอาดขึ้น คนส่วนใหญ่โหวตให้คงไว้ แสดงว่าความเห็นเปลี่ยนเป็นบวกได้ ตัวเลือก 'always against' ผิดเพราะความเห็นเปลี่ยน"
      },
      {
       "q": "Why does the author mention Bangkok in the last paragraph?",
       "opts": [
        "To show that Bangkok has already solved its traffic problem",
        "To give an example of a city considering the approach discussed",
        "To compare Bangkok's rail network with London's",
        "To argue that congestion charges cannot work in Asia"
       ],
       "ans": 1,
       "exp": "ย่อหน้าสุดท้าย: กรุงเทพฯ เป็น 'one of many Asian cities now debating whether such a package could work' คือยกเป็นตัวอย่างเมืองที่กำลังพิจารณาแนวทางนี้ ไม่ได้บอกว่าแก้ได้แล้วหรือใช้ไม่ได้"
      }
     ]
    },
    {
     "type": "reading",
     "title": "Where Does Ocean Plastic Go?",
     "passage": "Every year, millions of tonnes of plastic waste find their way into the sea, carried by rivers, blown from landfills or dumped from ships. Pictures of floating rubbish in the 'Great Pacific Garbage Patch', a region between Hawaii and California where ocean currents concentrate debris, have made the problem familiar around the world. Yet when oceanographers tried to add up how much plastic is actually floating on the surface, they reached a puzzling conclusion: the total was far smaller than the amount thought to have entered the ocean. Most of the plastic, it seemed, was missing.\n\nScientists have since found several places where it goes. A great deal never travels far from land. Much of it is washed back onto beaches or trapped in coastal sediments, sometimes for years, before it is carried out to sea again. Some plastic sinks. Items made of denser materials, such as certain bottles and fishing gear, fall to the seabed almost immediately, and even lighter plastics can become heavy enough to sink once they are coated with algae and other organisms. Deep-sea surveys have found plastic bags and food wrappers in trenches more than ten kilometres below the surface.\n\nThe most troubling destination, however, may be the smallest. Sunlight, waves and salt gradually break larger objects into fragments less than five millimetres across, known as microplastics, and these in turn break into even tinier particles. Because they are so small, microplastics are easily overlooked by surface nets and are extremely difficult to remove. They have been found in Arctic ice, in the stomachs of deep-sea creatures and in the seafood sold in markets. Fish and shellfish mistake them for food, and the particles can then move up the food chain.\n\nWhat this means for human health remains uncertain. Laboratory studies show that microplastics can carry toxic chemicals and cause inflammation in animal tissues, but the doses used in such experiments are often far higher than those people are likely to encounter. Researchers are careful not to exaggerate the risk, yet many argue that waiting for conclusive evidence would be unwise, since plastic already in the ocean cannot practically be recovered.\n\nFor this reason, most experts believe the priority should be to stop plastic from reaching the sea in the first place. A relatively small number of rivers, many of them in Asia, carry a large share of the plastic that enters the oceans, which suggests that better waste collection in a limited number of places could have a disproportionate effect. Clean-up projects that skim rubbish from the surface attract much publicity, but critics note that they can collect only a tiny fraction of the total, and nothing at all of what has sunk or broken apart.",
     "items": [
      {
       "q": "The passage is mainly concerned with",
       "opts": [
        "where plastic in the ocean ends up and why this matters",
        "how the Great Pacific Garbage Patch was discovered",
        "the chemicals used to make plastic bottles",
        "the success of ocean clean-up projects"
       ],
       "ans": 0,
       "exp": "ย่อหน้า 1 ตั้งคำถามว่าพลาสติกส่วนใหญ่ 'หายไปไหน' ย่อหน้า 2-3 ตอบว่าไปที่ไหน (ชายฝั่ง ก้นทะเล ไมโครพลาสติก) และย่อหน้า 4-5 บอกว่าสำคัญอย่างไร ส่วน clean-up projects ถูกวิจารณ์ว่าได้ผลน้อย ไม่ใช่ 'success'"
      },
      {
       "q": "According to paragraph 1, the 'Great Pacific Garbage Patch' is",
       "opts": [
        "a landfill on the coast of California",
        "the place where most ocean plastic sinks",
        "a river that carries plastic into the Pacific",
        "an area where ocean currents gather floating rubbish"
       ],
       "ans": 3,
       "exp": "ย่อหน้า 1: 'a region between Hawaii and California where ocean currents concentrate debris' (concentrate = รวมตัว) คือบริเวณที่กระแสน้ำพาขยะลอยน้ำมารวมกัน"
      },
      {
       "q": "What puzzled oceanographers, according to paragraph 1?",
       "opts": [
        "Plastic was found only near Hawaii.",
        "Rivers were carrying less plastic than before.",
        "The plastic floating on the surface was much less than expected.",
        "Ocean currents were moving faster than predicted."
       ],
       "ans": 2,
       "exp": "ย่อหน้า 1: 'the total was far smaller than the amount thought to have entered the ocean' คือพลาสติกที่ลอยอยู่ผิวน้ำน้อยกว่าที่ควรจะเป็นมาก"
      },
      {
       "q": "According to paragraph 2, lighter plastics may sink because they",
       "opts": [
        "absorb large amounts of salt",
        "become covered with algae and other organisms",
        "are pushed down by strong currents",
        "break into microplastics"
       ],
       "ans": 1,
       "exp": "ย่อหน้า 2: 'even lighter plastics can become heavy enough to sink once they are coated with algae and other organisms' ตัวลวง salt ปรากฏในย่อหน้า 3 แต่เป็นสาเหตุที่พลาสติกแตกตัว ไม่ใช่จม"
      },
      {
       "q": "In paragraph 3, the word 'overlooked' is closest in meaning to",
       "opts": [
        "damaged",
        "collected",
        "studied",
        "missed"
       ],
       "ans": 3,
       "exp": "overlooked = มองข้าม ตรวจไม่พบ = missed เพราะไมโครพลาสติกเล็กมาก ตาข่ายผิวน้ำจึงจับไม่ได้ ส่วน collected = เก็บได้ ความหมายตรงข้าม"
      },
      {
       "q": "In paragraph 3, the word 'them' in 'Fish and shellfish mistake them for food' refers to",
       "opts": [
        "deep-sea creatures",
        "microplastics",
        "markets",
        "surface nets"
       ],
       "ans": 1,
       "exp": "ย่อหน้า 3 ทั้งย่อหน้าพูดถึงไมโครพลาสติก ปลาและหอยเข้าใจผิดว่า 'them' (ไมโครพลาสติก) เป็นอาหาร แล้วอนุภาคก็เคลื่อนขึ้นไปตามห่วงโซ่อาหาร"
      },
      {
       "q": "According to paragraph 3, microplastics have been found in all of the following EXCEPT",
       "opts": [
        "Arctic ice",
        "the stomachs of deep-sea creatures",
        "drinking water from mountain springs",
        "seafood sold in markets"
       ],
       "ans": 2,
       "exp": "ย่อหน้า 3: 'found in Arctic ice, in the stomachs of deep-sea creatures and in the seafood sold in markets' ไม่มีการพูดถึงน้ำดื่มจากภูเขา"
      },
      {
       "q": "What does the author suggest about the health risk of microplastics in paragraph 4?",
       "opts": [
        "It is not yet fully understood, but it should be taken seriously.",
        "It has been clearly proven to be very serious.",
        "It affects only people who eat shellfish.",
        "It is greater in the ocean than in laboratory experiments."
       ],
       "ans": 0,
       "exp": "ย่อหน้า 4: ผลต่อสุขภาพ 'remains uncertain' และนักวิจัยไม่อยากพูดเกินจริง แต่ก็เห็นว่าการรอหลักฐานชัดเจนไม่ฉลาด จึงควรระวังไว้ก่อน ตัวลวงข้อสุดท้ายผิดเพราะเรื่องบอกว่าปริมาณในห้องทดลองสูงกว่าที่คนเจอจริง"
      },
      {
       "q": "Why does the author mention that a small number of rivers carry a large share of ocean plastic?",
       "opts": [
        "To blame Asian countries for all ocean pollution",
        "To show that clean-up projects should focus on rivers rather than the sea",
        "To suggest that improving waste collection in a few places could greatly reduce the problem",
        "To explain why microplastics are found in Arctic ice"
       ],
       "ans": 2,
       "exp": "ย่อหน้า 5: เพราะแม่น้ำไม่กี่สายพาพลาสติกส่วนใหญ่ 'better waste collection in a limited number of places could have a disproportionate effect' คือจัดการขยะดีขึ้นเฉพาะบางจุดก็ได้ผลมาก ไม่ได้กล่าวโทษเอเชียทั้งหมด"
      }
     ]
    },
    {
     "type": "reading",
     "title": "The Power of Doing Nothing",
     "passage": "Traditional economics assumes that people are rational decision-makers who weigh costs and benefits carefully before they act. If saving for retirement is in a worker's long-term interest, the theory goes, the worker will save. In reality, people often behave quite differently. They put off important decisions, are swayed by how choices are presented, and frequently stick with whatever option requires the least effort. Behavioural economics, a field that combines insights from psychology and economics, studies these predictable departures from rationality.\n\nOne of its most influential findings concerns the power of defaults: the option that applies automatically if a person does nothing. In the early 2000s, researchers studied a company that changed its pension plan. Previously, employees had to fill in a form to join; afterwards, new employees were enrolled automatically but could leave the plan at any time. Although the financial incentives were identical, participation among new workers jumped from under half to around nine in ten. Few people actively chose to save; they simply did not bother to opt out.\n\nSimilar effects have been observed in organ donation. In countries where citizens must register if they wish to become donors, the proportion who do so is often low, even when surveys show that most people approve of donation. In countries where everyone is presumed to be a donor unless they object, registration rates are much higher. Critics caution, however, that higher registration does not automatically translate into more transplants, because doctors usually consult families, and the actual number of donations depends on hospital systems as well.\n\nThese findings inspired the idea of the 'nudge', popularised by the economist Richard Thaler and the legal scholar Cass Sunstein. A nudge alters the way choices are presented without forbidding any option or significantly changing financial incentives. Placing fruit at eye level in a school canteen is a nudge; banning sweets is not. Governments were quick to see the appeal of policies that are cheap and leave people free to choose, and several, including Britain's, set up special units to design them.\n\nNudges have not escaped criticism. Some observers regard them as manipulative, arguing that governments should persuade citizens openly rather than exploit their mental shortcuts. Others worry that the approach distracts policymakers from bigger reforms: a nudge may encourage people to save a little more, but it cannot fix a pension system that is fundamentally underfunded. Recent reviews have also found that many nudges produce much smaller effects in the real world than in the original studies. Even so, the central insight, that small details in the design of a choice can have large consequences, is now widely accepted.",
     "items": [
      {
       "q": "Which of the following would be the best title for the passage?",
       "opts": [
        "Why People Should Save More for Retirement",
        "The Complete Failure of Traditional Economics",
        "Organ Donation Around the World",
        "How Small Design Choices Shape Big Decisions"
       ],
       "ans": 3,
       "exp": "ทั้งเรื่องพูดถึงพลังของ default และ nudge และประโยคสุดท้ายสรุปว่า 'small details in the design of a choice can have large consequences' ตัวลวง 'Complete Failure' แรงเกินไป เรื่องไม่ได้บอกว่าเศรษฐศาสตร์ดั้งเดิมล้มเหลวทั้งหมด"
      },
      {
       "q": "According to paragraph 1, traditional economics assumes that people",
       "opts": [
        "usually choose the option that needs the least effort",
        "make careful decisions after weighing costs and benefits",
        "are easily influenced by how choices are presented",
        "often put off important decisions"
       ],
       "ans": 1,
       "exp": "ย่อหน้า 1 ประโยคแรก: 'people are rational decision-makers who weigh costs and benefits carefully' ตัวเลือกที่เหลือคือพฤติกรรม 'In reality' ตามแนวคิด behavioural economics ไม่ใช่สมมติฐานของเศรษฐศาสตร์ดั้งเดิม"
      },
      {
       "q": "According to paragraph 2, why did participation in the pension plan rise sharply?",
       "opts": [
        "New employees were enrolled automatically and few chose to leave.",
        "The company increased the financial rewards for saving.",
        "Employees were no longer allowed to leave the plan.",
        "Workers were required to fill in a form to join."
       ],
       "ans": 0,
       "exp": "ย่อหน้า 2: พนักงานใหม่ถูก 'enrolled automatically' และ 'they simply did not bother to opt out' ส่วนแรงจูงใจทางการเงิน 'were identical' (เท่าเดิม) และยังออกได้ตลอด ('could leave the plan at any time')"
      },
      {
       "q": "In paragraph 1, the word 'swayed' is closest in meaning to",
       "opts": [
        "confused",
        "protected",
        "influenced",
        "rewarded"
       ],
       "ans": 2,
       "exp": "swayed = ถูกโน้มน้าว ถูกชักจูง = influenced คือคนตัดสินใจต่างกันตามวิธีนำเสนอทางเลือก ตัวลวง confused (สับสน) ฟังเข้ากันได้แต่ความหมายไม่ตรง"
      },
      {
       "q": "What can be inferred from paragraph 3 about organ donation?",
       "opts": [
        "Most people disapprove of organ donation.",
        "Doctors never consult families about donation.",
        "A higher registration rate does not necessarily lead to more transplants.",
        "Presumed-donor systems always double the number of transplants."
       ],
       "ans": 2,
       "exp": "ย่อหน้า 3: 'higher registration does not automatically translate into more transplants' เพราะแพทย์มักปรึกษาครอบครัว และขึ้นกับระบบโรงพยาบาลด้วย ส่วน 'most people disapprove' ผิด เพราะผลสำรวจบอกว่าคนส่วนใหญ่ approve"
      },
      {
       "q": "According to paragraph 4, which of the following is an example of a nudge?",
       "opts": [
        "Banning sweets in school canteens",
        "Raising taxes on sugary drinks",
        "Paying people to eat healthy food",
        "Putting fruit where children can easily see it"
       ],
       "ans": 3,
       "exp": "ย่อหน้า 4: 'Placing fruit at eye level in a school canteen is a nudge; banning sweets is not' nudge คือเปลี่ยนวิธีนำเสนอโดยไม่ห้ามและไม่เปลี่ยนแรงจูงใจทางเงิน การขึ้นภาษีหรือจ่ายเงินจึงไม่ใช่"
      },
      {
       "q": "In paragraph 4, the word 'them' in 'set up special units to design them' refers to",
       "opts": [
        "policies that are cheap and leave people free to choose",
        "governments",
        "school canteens",
        "financial incentives"
       ],
       "ans": 0,
       "exp": "ย่อหน้า 4: 'Governments were quick to see the appeal of policies that are cheap and leave people free to choose, and several ... set up special units to design them' หน่วยงานพิเศษถูกตั้งขึ้นเพื่อออกแบบนโยบายแบบ nudge ไม่ใช่ออกแบบรัฐบาล"
      },
      {
       "q": "All of the following are mentioned as criticisms of nudges EXCEPT that they",
       "opts": [
        "may be a form of manipulation",
        "are too expensive for governments to use",
        "may distract policymakers from bigger reforms",
        "often have smaller effects in real life than in studies"
       ],
       "ans": 1,
       "exp": "ย่อหน้า 5 กล่าวถึงข้อวิจารณ์ 3 ข้อ: manipulative, distracts from bigger reforms, smaller effects in the real world ส่วนเรื่องแพง ขัดกับย่อหน้า 4 ที่บอกว่า nudge เป็นนโยบายที่ 'cheap'"
      }
     ]
    },
    {
     "type": "reading",
     "title": "Before and After Gutenberg",
     "passage": "Johannes Gutenberg is often described as the inventor of printing, but that title is misleading. Printing from carved wooden blocks was practised in China by the seventh century, and the oldest surviving dated printed book, a Buddhist text known as the Diamond Sutra, was produced there in 868. Around 1040, a Chinese craftsman named Bi Sheng created movable type from baked clay, and in the thirteenth and fourteenth centuries Korean printers were casting type in metal. What Gutenberg achieved in the German city of Mainz around 1450 was rather a combination of technologies that made printing fast, cheap and suited to European languages.\n\nHis system brought together several elements. He developed a hand mould that allowed individual metal letters to be cast quickly and in identical sizes, an oil-based ink that stuck to metal better than the water-based inks used for wood, and a press adapted from those used to make wine and olive oil. Just as important was the alphabet itself. A Chinese printer needed thousands of different characters, whereas a European printer could set almost any text with fewer than a hundred kinds of type, including capital letters and punctuation. This made movable type far more economical in Europe than it had been in East Asia, where woodblock printing remained dominant for centuries.\n\nThe spread of the new technology was remarkably rapid. By 1500, presses had been established in more than two hundred European towns, and they had produced millions of copies of books. Prices fell sharply. A handwritten manuscript might take a scribe months to copy, while a print shop could produce hundreds of identical copies in the same period. Because every copy was the same, scholars in different cities could refer to the same page and line, and errors could be corrected in later editions rather than multiplied by each new copyist.\n\nHistorians continue to debate how far printing changed European society. Some credit it with making possible the Protestant Reformation, the rise of modern science and the growth of national languages. Martin Luther's pamphlets, for example, were printed and distributed in enormous numbers, reaching readers far faster than church authorities could respond. Other historians caution against such sweeping claims, noting that literacy rates remained low for generations and that most early printed books were religious texts in Latin, the language of an educated minority.\n\nWhat is beyond dispute is that printing altered the relationship between information and power. Before the press, those who controlled the copying of texts, chiefly monasteries and universities, could largely control what was read. Afterwards, ideas could circulate beyond their reach, a development that rulers soon tried to curb through licensing and censorship. Some commentators see a parallel in the arrival of the internet, which has once again made it easier to publish than to control what is published.",
     "items": [
      {
       "q": "What is the author's main point in paragraph 1?",
       "opts": [
        "Printing was invented in Germany in the seventh century.",
        "Korean printers copied their methods from Gutenberg.",
        "Gutenberg combined technologies to make printing practical, rather than inventing printing itself.",
        "Woodblock printing was faster than movable type."
       ],
       "ans": 2,
       "exp": "ย่อหน้า 1 บอกว่าการเรียก Gutenberg ว่าผู้ประดิษฐ์การพิมพ์ 'is misleading' เพราะจีนและเกาหลีพิมพ์มาก่อน สิ่งที่เขาทำคือ 'a combination of technologies' ให้การพิมพ์เร็ว ถูก และเหมาะกับภาษายุโรป"
      },
      {
       "q": "According to the passage, the Diamond Sutra is",
       "opts": [
        "the oldest surviving dated printed book",
        "the first book printed by Gutenberg",
        "a book printed with metal type in Korea",
        "a handwritten manuscript from Mainz"
       ],
       "ans": 0,
       "exp": "ย่อหน้า 1: 'the oldest surviving dated printed book, a Buddhist text known as the Diamond Sutra, was produced there (ในจีน) in 868'"
      },
      {
       "q": "Why was movable type more economical in Europe than in East Asia?",
       "opts": [
        "European printers used water-based ink.",
        "Metal was cheaper in Europe than in Asia.",
        "Chinese printers were not allowed to use presses.",
        "European alphabets needed far fewer kinds of type than Chinese writing."
       ],
       "ans": 3,
       "exp": "ย่อหน้า 2: ช่างพิมพ์จีนต้องใช้ตัวอักษรหลายพันตัว ส่วนยุโรปใช้ไม่ถึงร้อยแบบ 'This made movable type far more economical in Europe' ตัวลวง water-based ink ผิด เพราะ Gutenberg ใช้หมึกน้ำมัน"
      },
      {
       "q": "In paragraph 2, the word 'dominant' is closest in meaning to",
       "opts": [
        "rarely used",
        "most common",
        "expensive",
        "forgotten"
       ],
       "ans": 1,
       "exp": "dominant = หลัก แพร่หลายที่สุด = most common การพิมพ์บล็อกไม้ยังเป็นวิธีหลักในเอเชียตะวันออกอีกหลายร้อยปี ส่วน rarely used/forgotten ความหมายตรงข้าม"
      },
      {
       "q": "According to paragraph 3, one advantage of printed books being identical was that",
       "opts": [
        "scribes could copy them more quickly",
        "they no longer needed to be checked by scholars",
        "each copy could be adapted for local readers",
        "errors could be corrected in later editions"
       ],
       "ans": 3,
       "exp": "ย่อหน้า 3: เพราะทุกเล่มเหมือนกัน นักวิชาการอ้างหน้าและบรรทัดเดียวกันได้ และ 'errors could be corrected in later editions rather than multiplied by each new copyist'"
      },
      {
       "q": "In paragraph 5, the word 'their' in 'beyond their reach' refers to",
       "opts": [
        "ideas",
        "rulers",
        "those who controlled the copying of texts",
        "commentators"
       ],
       "ans": 2,
       "exp": "ย่อหน้า 5: ก่อนมีแท่นพิมพ์ 'those who controlled the copying of texts' (วัดและมหาวิทยาลัย) ควบคุมสิ่งที่คนอ่านได้ หลังจากนั้นความคิดแพร่ไป 'beyond their reach' คือเกินการควบคุมของคนกลุ่มนี้ ไม่ใช่ ideas เอง"
      },
      {
       "q": "Historians who 'caution against such sweeping claims' in paragraph 4 would most likely agree that",
       "opts": [
        "printing caused the rise of modern science on its own",
        "the social effects of printing were limited at first",
        "most Europeans could read by 1500",
        "Latin was spoken by most ordinary people"
       ],
       "ans": 1,
       "exp": "ย่อหน้า 4: นักประวัติศาสตร์กลุ่มนี้ชี้ว่าอัตราการรู้หนังสือยังต่ำอีกหลายชั่วอายุคน และหนังสือส่วนใหญ่เป็นภาษาละตินของคนกลุ่มน้อย จึงน่าจะเห็นว่าผลต่อสังคมในช่วงแรกมีจำกัด"
      },
      {
       "q": "According to the passage, which of the following is NOT true?",
       "opts": [
        "Most early printed books were written in national languages.",
        "Korean printers used metal type before Gutenberg.",
        "Gutenberg's press was adapted from presses used for wine and oil.",
        "By 1500, presses existed in more than two hundred European towns."
       ],
       "ans": 0,
       "exp": "ย่อหน้า 4 บอกว่าหนังสือพิมพ์ยุคแรกส่วนใหญ่เป็น 'religious texts in Latin' ไม่ใช่ภาษาประจำชาติ ข้อนี้จึงไม่จริง ส่วนข้ออื่นจริงตามย่อหน้า 1, 2 และ 3"
      }
     ]
    },
    {
     "type": "reading",
     "title": "Why the Brain Needs Sleep",
     "passage": "Humans spend roughly a third of their lives asleep, yet for most of history the purpose of sleep was a mystery. A sleeping animal cannot find food, care for its young or watch for predators, so evolution would hardly have preserved such a risky habit unless it served a vital function. Over the past two decades, researchers have begun to identify what some of those functions are.\n\nOne of the most striking discoveries concerns the brain's waste disposal. Active brain cells produce chemical by-products, including a protein called beta-amyloid, which forms the sticky deposits found in the brains of people with Alzheimer's disease. In 2013, a team studying mice reported that during sleep the spaces between brain cells expand considerably, allowing fluid to flow through and wash these waste products away far more efficiently than during waking hours. Although the research in humans is still at an early stage, it suggests one reason why chronic poor sleep is associated with a higher risk of dementia later in life.\n\nSleep also plays a crucial role in memory. Experiments show that people who sleep after learning a list of words or a new skill remember it better than those who stay awake for the same period. During deep sleep, the brain appears to replay recent experiences, transferring them from short-term storage in a region called the hippocampus to longer-term storage in the outer layers of the brain. Sleep deprivation, by contrast, impairs attention and judgment; after about seventeen hours without sleep, performance on some tasks is comparable to that of a person who has been drinking alcohol.\n\nThese findings have practical implications, particularly for teenagers. During adolescence, the body's internal clock shifts later, so that many teenagers do not feel sleepy until well after eleven at night. Early school start times therefore force them to wake before they have had enough rest. When some school districts in the United States delayed the start of classes by about an hour, students slept longer, attendance improved, and in some areas the number of car accidents involving teenage drivers fell.\n\nDespite such evidence, adults in many countries are sleeping less than previous generations did, partly because of long working hours and the glowing screens of phones and computers, whose light suppresses melatonin, a hormone that signals the body to prepare for sleep. Health authorities generally recommend that adults get seven to nine hours a night. Many people regard sleep as time that could be used more productively, but scientists increasingly argue that it should be treated like diet and exercise: not as a luxury, but as a basic requirement for good health.",
     "items": [
      {
       "q": "What is the passage mainly about?",
       "opts": [
        "The causes of Alzheimer's disease",
        "The functions of sleep and why it matters for health",
        "How teenagers can study more effectively",
        "The dangers of using mobile phones at night"
       ],
       "ans": 1,
       "exp": "ย่อหน้า 1 ตั้งคำถามว่าการนอนมีไว้ทำไม แล้วย่อหน้าต่อ ๆ มาอธิบายหน้าที่ (กำจัดของเสียในสมอง ความจำ) และผลต่อสุขภาพ ตัวเลือกอื่นเป็นแค่รายละเอียดในบางย่อหน้า"
      },
      {
       "q": "Why does the author mention that a sleeping animal cannot find food or watch for predators?",
       "opts": [
        "To explain why some animals sleep less than humans",
        "To argue that sleep is a waste of time",
        "To describe how predators hunt at night",
        "To show that sleep must serve an important purpose despite its risks"
       ],
       "ans": 3,
       "exp": "ย่อหน้า 1: การนอนเป็น 'risky habit' แต่วิวัฒนาการยังเก็บไว้ จึงต้องมี 'vital function' ผู้เขียนยกตัวอย่างนี้เพื่อชี้ว่าการนอนต้องมีความสำคัญมาก"
      },
      {
       "q": "According to paragraph 2, the 2013 study of mice found that during sleep",
       "opts": [
        "brain cells stop producing beta-amyloid",
        "the brain becomes smaller",
        "waste products are cleared from the brain more efficiently",
        "new brain cells are formed"
       ],
       "ans": 2,
       "exp": "ย่อหน้า 2: ระหว่างหลับช่องว่างระหว่างเซลล์สมองขยาย ให้ของเหลวไหลผ่าน 'wash these waste products away far more efficiently than during waking hours' ไม่ได้บอกว่าเซลล์หยุดผลิต beta-amyloid"
      },
      {
       "q": "In paragraph 3, the word 'impairs' is closest in meaning to",
       "opts": [
        "weakens",
        "improves",
        "measures",
        "delays"
       ],
       "ans": 0,
       "exp": "impairs = ทำให้แย่ลง ทำให้เสื่อม = weakens การอดนอนทำให้สมาธิและการตัดสินใจแย่ลง ส่วน improves ตรงข้าม และ delays (ทำให้ช้า) ไม่ใช่ความหมายของคำ"
      },
      {
       "q": "In paragraph 3, the word 'them' in 'transferring them' refers to",
       "opts": [
        "people",
        "the outer layers of the brain",
        "words",
        "recent experiences"
       ],
       "ans": 3,
       "exp": "ย่อหน้า 3: 'the brain appears to replay recent experiences, transferring them from short-term storage ...' สิ่งที่ถูกย้ายจากความจำระยะสั้นไปยาวคือประสบการณ์ล่าสุด"
      },
      {
       "q": "According to paragraph 4, why do early school start times cause problems for teenagers?",
       "opts": [
        "They spend too much time on homework.",
        "They drive to school too early.",
        "Their internal clock shifts later during adolescence.",
        "They need less sleep than adults."
       ],
       "ans": 2,
       "exp": "ย่อหน้า 4: 'During adolescence, the body's internal clock shifts later' วัยรุ่นจึงยังไม่ง่วงจนเลยห้าทุ่ม การเข้าเรียนเช้าทำให้นอนไม่พอ"
      },
      {
       "q": "All of the following resulted from delaying school start times EXCEPT",
       "opts": [
        "higher examination scores",
        "longer sleep for students",
        "better attendance",
        "fewer car accidents involving teenage drivers in some areas"
       ],
       "ans": 0,
       "exp": "ย่อหน้า 4: ผลที่กล่าวถึงคือ 'students slept longer, attendance improved, and ... car accidents ... fell' ไม่มีการพูดถึงคะแนนสอบ"
      },
      {
       "q": "Which statement best reflects the scientists' view in the last paragraph?",
       "opts": [
        "Sleep is a luxury that busy adults can reduce.",
        "Adults should sleep at least ten hours a night.",
        "Screens are the only reason adults sleep less.",
        "Sleep should be treated as a basic need, like diet and exercise."
       ],
       "ans": 3,
       "exp": "ย่อหน้าสุดท้าย: นักวิทยาศาสตร์เห็นว่าการนอน 'should be treated like diet and exercise: not as a luxury, but as a basic requirement' ส่วนหน้าจอเป็นแค่ 'partly' หนึ่งในสาเหตุ ไม่ใช่สาเหตุเดียว และคำแนะนำคือ 7-9 ชั่วโมง"
      }
     ]
    }
   ]
  }
 ]
});
