// 한 줄 = 단어 1개. 줄을 맨 아래에 추가하면 일차가 자동으로 늘어난다.
// 엄마: 히라가나|한자·표기|한글발음|뜻|예문|예문발음|예문뜻
// 아빠·나: 단어|뜻|예문|예문뜻
const WORDS = {
mom: `
こんにちは||콘니치와|안녕하세요 (낮 인사)|みなさん、こんにちは。|미나상, 콘니치와|여러분, 안녕하세요.
ありがとう||아리가토-|고마워요|いつも ありがとう。|이츠모 아리가토-|늘 고마워요.
すみません||스미마셍|실례합니다, 죄송합니다|すみません、みず ください。|스미마셍, 미즈 쿠다사이|실례합니다, 물 주세요.
はい||하이|네|はい、そうです。|하이, 소-데스|네, 그렇습니다.
いいえ||이-에|아니요|いいえ、ちがいます。|이-에, 치가이마스|아니요, 아닙니다.
おはよう||오하요-|좋은 아침|おかあさん、おはよう。|오카-상, 오하요-|엄마, 좋은 아침.
こんばんは||콤방와|안녕하세요 (저녁 인사)|せんせい、こんばんは。|센세-, 콤방와|선생님, 안녕하세요.
おやすみ||오야스미|잘 자|おやすみ、また あした。|오야스미, 마타 아시타|잘 자, 내일 봐.
さようなら||사요-나라|안녕히 가세요|みなさん、さようなら。|미나상, 사요-나라|여러분, 안녕히 가세요.
ごめんなさい||고멘나사이|미안해요|おそく なって ごめんなさい。|오소쿠 낫테 고멘나사이|늦어서 미안해요.
みず|水|미즈|물|みず ください。|미즈 쿠다사이|물 주세요.
おちゃ|お茶|오챠|차 (마시는 차)|おちゃを のみます。|오챠오 노미마스|차를 마십니다.
ごはん|ご飯|고항|밥|ごはんを たべます。|고항오 타베마스|밥을 먹습니다.
パン||팡|빵|パンが すきです。|팡가 스키데스|빵을 좋아합니다.
さかな|魚|사카나|생선, 물고기|さかなは おいしいです。|사카나와 오이시-데스|생선은 맛있습니다.
わたし|私|와타시|나, 저|わたしは かんこくじんです。|와타시와 캉코쿠진데스|저는 한국인입니다.
ともだち|友達|토모다치|친구|ともだちに あいます。|토모다치니 아이마스|친구를 만납니다.
おかあさん|お母さん|오카-상|어머니|おかあさんは げんきです。|오카-상와 겡키데스|어머니는 건강합니다.
おとうさん|お父さん|오토-상|아버지|おとうさんは うちに います。|오토-상와 우치니 이마스|아버지는 집에 있습니다.
こども|子供|코도모|아이|こどもが ふたり います。|코도모가 후타리 이마스|아이가 둘 있습니다.
いち|一|이치|1, 일|いちから はじめます。|이치카라 하지메마스|1부터 시작합니다.
に|二|니|2, 이|に ばんめです。|니 밤메데스|두 번째입니다.
さん|三|상|3, 삼|さんじに あいましょう。|산지니 아이마쇼-|3시에 만납시다.
よん|四|용|4, 사|よんかいに あります。|용카이니 아리마스|4층에 있습니다.
ご|五|고|5, 오|ごふん まって ください。|고훙 맛테 쿠다사이|5분 기다려 주세요.
ろく|六|로쿠|6, 육|ろくじに おきます。|로쿠지니 오키마스|6시에 일어납니다.
なな|七|나나|7, 칠|ななばんの バスです。|나나반노 바스데스|7번 버스입니다.
はち|八|하치|8, 팔|はちじに ねます。|하치지니 네마스|8시에 잡니다.
きゅう|九|큐-|9, 구|きゅうかいです。|큐-카이데스|9층입니다.
じゅう|十|쥬-|10, 십|じゅっぷん かかります。|쥽풍 카카리마스|10분 걸립니다.
これ||코레|이것|これ ください。|코레 쿠다사이|이거 주세요.
それ||소레|그것|それは なんですか。|소레와 난데스카|그건 뭐예요?
あれ||아레|저것|あれを みて ください。|아레오 미테 쿠다사이|저것을 보세요.
どこ||도코|어디|えきは どこですか。|에키와 도코데스카|역은 어디예요?
いくら||이쿠라|얼마|これは いくらですか。|코레와 이쿠라데스카|이건 얼마예요?
きょう|今日|쿄-|오늘|きょうは いい てんきです。|쿄-와 이- 텡키데스|오늘은 날씨가 좋습니다.
あした|明日|아시타|내일|あした いきます。|아시타 이키마스|내일 갑니다.
きのう|昨日|키노-|어제|きのう みました。|키노- 미마시타|어제 봤습니다.
いま|今|이마|지금|いま なんじですか。|이마 난지데스카|지금 몇 시예요?
あさ|朝|아사|아침|あさ はやく おきます。|아사 하야쿠 오키마스|아침 일찍 일어납니다.
おおきい|大きい|오-키-|크다|おおきい いえです。|오-키- 이에데스|큰 집입니다.
ちいさい|小さい|치-사이|작다|ちいさい いぬです。|치-사이 이누데스|작은 개입니다.
おいしい|美味しい|오이시-|맛있다|とても おいしいです。|토테모 오이시-데스|아주 맛있습니다.
たかい|高い|타카이|비싸다, 높다|すこし たかいです。|스코시 타카이데스|조금 비쌉니다.
やすい|安い|야스이|싸다|この みせは やすいです。|코노 미세와 야스이데스|이 가게는 쌉니다.
えき|駅|에키|역|えきまで あるきます。|에키마데 아루키마스|역까지 걷습니다.
でんしゃ|電車|덴샤|전철|でんしゃに のります。|덴샤니 노리마스|전철을 탑니다.
くるま|車|쿠루마|자동차|くるまで いきます。|쿠루마데 이키마스|차로 갑니다.
みち|道|미치|길|みちが わかりません。|미치가 와카리마셍|길을 모르겠습니다.
トイレ||토이레|화장실|トイレは どこですか。|토이레와 도코데스카|화장실은 어디예요?
いく|行く|이쿠|가다|にほんに いきます。|니혼니 이키마스|일본에 갑니다.
くる|来る|쿠루|오다|ともだちが きます。|토모다치가 키마스|친구가 옵니다.
たべる|食べる|타베루|먹다|りんごを たべます。|링고오 타베마스|사과를 먹습니다.
のむ|飲む|노무|마시다|コーヒーを のみます。|코-히-오 노미마스|커피를 마십니다.
みる|見る|미루|보다|テレビを みます。|테레비오 미마스|텔레비전을 봅니다.
かう|買う|카우|사다|おみやげを かいます。|오미야게오 카이마스|선물을 삽니다.
ねる|寝る|네루|자다|はやく ねます。|하야쿠 네마스|일찍 잡니다.
おきる|起きる|오키루|일어나다|ろくじに おきます。|로쿠지니 오키마스|6시에 일어납니다.
きく|聞く|키쿠|듣다, 묻다|おんがくを ききます。|옹가쿠오 키키마스|음악을 듣습니다.
はなす|話す|하나스|말하다|にほんごで はなします。|니홍고데 하나시마스|일본어로 말합니다.
あつい|暑い|아츠이|덥다|きょうは あついです。|쿄-와 아츠이데스|오늘은 덥습니다.
さむい|寒い|사무이|춥다|ふゆは さむいです。|후유와 사무이데스|겨울은 춥습니다.
あめ|雨|아메|비|あめが ふります。|아메가 후리마스|비가 옵니다.
ゆき|雪|유키|눈 (내리는 눈)|ゆきが きれいです。|유키가 키레-데스|눈이 예쁩니다.
はな|花|하나|꽃|はなが さきました。|하나가 사키마시타|꽃이 피었습니다.
にく|肉|니쿠|고기|にくを やきます。|니쿠오 야키마스|고기를 굽습니다.
やさい|野菜|야사이|채소|やさいを たくさん たべます。|야사이오 탁상 타베마스|채소를 많이 먹습니다.
たまご|卵|타마고|달걀|たまごを ふたつ ください。|타마고오 후타츠 쿠다사이|달걀 두 개 주세요.
りんご||링고|사과|りんごは あかいです。|링고와 아카이데스|사과는 빨갛습니다.
ビール||비-루|맥주|ビールを いっぽん ください。|비-루오 입퐁 쿠다사이|맥주 한 병 주세요.
あかい|赤い|아카이|빨갛다|あかい はなです。|아카이 하나데스|빨간 꽃입니다.
あおい|青い|아오이|파랗다|そらが あおいです。|소라가 아오이데스|하늘이 파랗습니다.
しろい|白い|시로이|하얗다|しろい くつです。|시로이 쿠츠데스|하얀 신발입니다.
くろい|黒い|쿠로이|검다|くろい かばんです。|쿠로이 카반데스|검은 가방입니다.
きれい||키레-|예쁘다, 깨끗하다|へやが きれいです。|헤야가 키레-데스|방이 깨끗합니다.
あたま|頭|아타마|머리|あたまが いたいです。|아타마가 이타이데스|머리가 아픕니다.
おなか|お腹|오나카|배 (신체)|おなかが すきました。|오나카가 스키마시타|배가 고픕니다.
て|手|테|손|てを あらいます。|테오 아라이마스|손을 씻습니다.
め|目|메|눈 (신체)|めが おおきいです。|메가 오-키-데스|눈이 큽니다.
いたい|痛い|이타이|아프다|ここが いたいです。|코코가 이타이데스|여기가 아픕니다.
いえ|家|이에|집|いえに かえります。|이에니 카에리마스|집에 돌아갑니다.
へや|部屋|헤야|방|へやは ひろいです。|헤야와 히로이데스|방은 넓습니다.
みせ|店|미세|가게|あの みせに はいりましょう。|아노 미세니 하이리마쇼-|저 가게에 들어갑시다.
びょういん|病院|뵤-잉|병원|びょういんに いきます。|뵤-인니 이키마스|병원에 갑니다.
ホテル||호테루|호텔|ホテルは ちかいです。|호테루와 치카이데스|호텔은 가깝습니다.
みぎ|右|미기|오른쪽|みぎに まがって ください。|미기니 마갓테 쿠다사이|오른쪽으로 도세요.
ひだり|左|히다리|왼쪽|ひだりに あります。|히다리니 아리마스|왼쪽에 있습니다.
うえ|上|우에|위|つくえの うえに あります。|츠쿠에노 우에니 아리마스|책상 위에 있습니다.
した|下|시타|아래|いすの したに います。|이스노 시타니 이마스|의자 아래에 있습니다.
なか|中|나카|안, 속|かばんの なかに あります。|카반노 나카니 아리마스|가방 안에 있습니다.
すき|好き|스키|좋아하다|はなが すきです。|하나가 스키데스|꽃을 좋아합니다.
たのしい|楽しい|타노시-|즐겁다|りょこうは たのしいです。|료코-와 타노시-데스|여행은 즐겁습니다.
うれしい|嬉しい|우레시-|기쁘다|あえて うれしいです。|아에테 우레시-데스|만나서 기쁩니다.
げんき|元気|겡키|건강함, 잘 지냄|おげんきですか。|오겡키데스카|잘 지내세요?
だいじょうぶ|大丈夫|다이죠-부|괜찮다|わたしは だいじょうぶです。|와타시와 다이죠-부데스|저는 괜찮습니다.
りょこう|旅行|료코-|여행|かぞくと りょこうします。|카조쿠토 료코-시마스|가족과 여행합니다.
しゃしん|写真|샤싱|사진|しゃしんを とりましょう。|샤싱오 토리마쇼-|사진을 찍읍시다.
おかね|お金|오카네|돈|おかねが ありません。|오카네가 아리마셍|돈이 없습니다.
でんわ|電話|뎅와|전화|あとで でんわします。|아토데 뎅와시마스|나중에 전화하겠습니다.
かぞく|家族|카조쿠|가족|かぞくは さんにんです。|카조쿠와 산닌데스|가족은 세 명입니다.
`,
dad: `
appointment|예약, 약속|I have a doctor's appointment at three.|3시에 병원 예약이 있어요.
available|시간이 되는, 이용 가능한|Are you available tomorrow?|내일 시간 되세요?
borrow|빌리다|Can I borrow your pen?|펜 좀 빌릴 수 있을까요?
busy|바쁜|I'm a little busy right now.|지금 조금 바빠요.
favor|부탁|Can you do me a favor?|부탁 하나 들어줄래요?
forget|잊다|Don't forget your umbrella.|우산 잊지 마세요.
hungry|배고픈|I'm getting hungry.|슬슬 배고파요.
late|늦은|Sorry, I'm late.|늦어서 미안해요.
ready|준비된|Are you ready to go?|갈 준비 됐어요?
thirsty|목마른|I'm really thirsty.|정말 목말라요.
menu|메뉴판|Could I see the menu, please?|메뉴판 좀 볼 수 있을까요?
order|주문하다|I'd like to order now.|지금 주문할게요.
recommend|추천하다|What do you recommend?|뭘 추천하세요?
bill|계산서|Can we have the bill, please?|계산서 주시겠어요?
spicy|매운|Is this dish spicy?|이 요리 매운가요?
delicious|맛있는|This soup is delicious.|이 수프 맛있네요.
allergic|알레르기가 있는|I'm allergic to peanuts.|저는 땅콩 알레르기가 있어요.
takeout|포장 음식|Let's get takeout tonight.|오늘 밤은 포장해서 먹어요.
reservation|(식당·숙소) 예약|I have a reservation for two.|두 명 예약했어요.
dessert|후식|Would you like some dessert?|후식 드시겠어요?
straight|똑바로, 곧장|Go straight for two blocks.|두 블록 곧장 가세요.
corner|모퉁이|Turn left at the corner.|모퉁이에서 왼쪽으로 도세요.
nearby|근처에|Is there a bank nearby?|근처에 은행 있나요?
far|먼|Is it far from here?|여기서 먼가요?
lost|길을 잃은|I think I'm lost.|길을 잃은 것 같아요.
subway|지하철|Where is the subway station?|지하철역이 어디예요?
crowded|붐비는|The bus is always crowded.|그 버스는 항상 붐벼요.
arrive|도착하다|What time do we arrive?|우리 몇 시에 도착해요?
leave|떠나다, 출발하다|The train leaves at noon.|기차는 정오에 출발해요.
traffic|교통량, 차 막힘|The traffic is terrible today.|오늘 차가 정말 막히네요.
airport|공항|How do I get to the airport?|공항에 어떻게 가나요?
passport|여권|May I see your passport?|여권 보여주시겠어요?
luggage|짐, 수하물|My luggage hasn't come out yet.|제 짐이 아직 안 나왔어요.
flight|항공편|My flight was delayed.|제 비행기가 지연됐어요.
departure|출발|Please check your departure time.|출발 시간을 확인하세요.
window seat|창가 자리|I'd like a window seat.|창가 자리로 주세요.
customs|세관|We went through customs quickly.|세관을 빨리 통과했어요.
vacation|휴가|I'm here on vacation.|휴가로 왔어요.
souvenir|기념품|I bought some souvenirs.|기념품을 좀 샀어요.
sightseeing|관광|We went sightseeing in the city.|시내 관광을 했어요.
price|가격|What's the price of this shirt?|이 셔츠 가격이 얼마예요?
discount|할인|Can I get a discount?|할인 받을 수 있나요?
receipt|영수증|I need a receipt, please.|영수증 주세요.
refund|환불|I'd like a refund.|환불하고 싶어요.
exchange|교환하다|Can I exchange this for a bigger size?|더 큰 사이즈로 바꿀 수 있나요?
try on|입어보다|Can I try this on?|이거 입어봐도 돼요?
fit|(크기가) 맞다|These pants don't fit me.|이 바지는 저한테 안 맞아요.
expensive|비싼|That's too expensive.|너무 비싸요.
cheap|값싼|I'm looking for a cheap watch.|싼 시계를 찾고 있어요.
cash|현금|Do you take cash?|현금 받으세요?
weather|날씨|How's the weather there?|거기 날씨 어때요?
sunny|화창한|It's sunny today.|오늘 화창해요.
cloudy|흐린|It will be cloudy this afternoon.|오늘 오후엔 흐릴 거예요.
humid|습한|Summer in Korea is humid.|한국 여름은 습해요.
freezing|몹시 추운|It's freezing outside.|밖이 엄청 추워요.
umbrella|우산|Take an umbrella with you.|우산 가져가세요.
forecast|예보|The forecast says it will snow.|예보에서 눈이 온대요.
season|계절|What's your favorite season?|어떤 계절을 제일 좋아하세요?
warm|따뜻한|It's nice and warm in here.|여기 안은 참 따뜻하네요.
storm|폭풍|A storm is coming tonight.|오늘 밤 폭풍이 와요.
headache|두통|I have a headache.|머리가 아파요.
fever|열|My son has a fever.|아들이 열이 나요.
cough|기침|I can't stop coughing.|기침이 멈추질 않아요.
medicine|약|Take this medicine after meals.|이 약을 식후에 드세요.
hurt|아프다, 다치게 하다|My back hurts.|허리가 아파요.
pharmacy|약국|Where is the nearest pharmacy?|가장 가까운 약국이 어디예요?
exercise|운동하다|I exercise every morning.|매일 아침 운동해요.
tired|피곤한|You look tired today.|오늘 피곤해 보여요.
rest|쉬다|You should rest for a few days.|며칠 쉬셔야 해요.
healthy|건강한|I try to eat healthy food.|건강한 음식을 먹으려고 해요.
glad|기쁜, 반가운|I'm glad to see you.|만나서 반가워요.
worried|걱정하는|I'm worried about the test.|시험이 걱정돼요.
excited|신난, 들뜬|I'm excited about the trip.|여행 갈 생각에 신나요.
bored|지루한|I'm so bored at home.|집에 있으니 너무 지루해요.
angry|화난|Why are you angry with me?|왜 나한테 화났어요?
surprised|놀란|I was surprised by the news.|그 소식에 놀랐어요.
nervous|긴장한|I always get nervous on stage.|무대에 서면 늘 긴장돼요.
proud|자랑스러운|I'm proud of my family.|우리 가족이 자랑스러워요.
lonely|외로운|He feels lonely sometimes.|그는 가끔 외로워해요.
disappointed|실망한|I was disappointed with the food.|음식에 실망했어요.
neighbor|이웃|My neighbor is very kind.|제 이웃은 아주 친절해요.
relative|친척|We visit relatives on holidays.|명절에 친척을 방문해요.
wedding|결혼식|I went to a wedding last week.|지난주에 결혼식에 갔어요.
birthday|생일|When is your birthday?|생일이 언제예요?
married|결혼한|We've been married for 30 years.|우리는 결혼한 지 30년 됐어요.
retire|은퇴하다|My friend retired last year.|제 친구는 작년에 은퇴했어요.
introduce|소개하다|Let me introduce my wife.|제 아내를 소개할게요.
invite|초대하다|Thank you for inviting me.|초대해 줘서 고마워요.
visit|방문하다|Come visit us anytime.|언제든 놀러 오세요.
gift|선물|This is a small gift for you.|작은 선물이에요.
breakfast|아침 식사|What did you have for breakfast?|아침으로 뭐 드셨어요?
laundry|빨래|I do the laundry on Sundays.|일요일마다 빨래를 해요.
dishes|설거지거리, 그릇|I'll wash the dishes.|설거지는 내가 할게요.
trash|쓰레기|Please take out the trash.|쓰레기 좀 내다 버려 주세요.
fix|고치다|Can you fix this chair?|이 의자 고칠 수 있어요?
broken|고장 난, 부서진|The elevator is broken.|엘리베이터가 고장 났어요.
turn off|끄다|Please turn off the light.|불 좀 꺼 주세요.
turn on|켜다|Can you turn on the TV?|TV 좀 켜 줄래요?
clean|청소하다|I cleaned the house yesterday.|어제 집을 청소했어요.
key|열쇠|I can't find my key.|열쇠를 못 찾겠어요.
understand|이해하다|Sorry, I don't understand.|죄송해요, 이해를 못 했어요.
explain|설명하다|Could you explain that again?|다시 설명해 주시겠어요?
repeat|반복하다|Can you repeat that, please?|다시 말씀해 주시겠어요?
slowly|천천히|Please speak slowly.|천천히 말씀해 주세요.
mean|의미하다|What does this word mean?|이 단어는 무슨 뜻이에요?
agree|동의하다|I agree with you.|당신 말에 동의해요.
decide|결정하다|I haven't decided yet.|아직 결정 못 했어요.
guess|추측하다|Can you guess my age?|제 나이 맞혀 볼래요?
remember|기억하다|Do you remember me?|저 기억하세요?
promise|약속하다|I promise I'll call you.|꼭 전화할게요, 약속해요.
answer|대답하다|He didn't answer the phone.|그는 전화를 받지 않았어요.
practice|연습하다|I practice English every day.|매일 영어를 연습해요.
hobby|취미|My hobby is fishing.|제 취미는 낚시예요.
hiking|등산|Let's go hiking this weekend.|이번 주말에 등산 가요.
prefer|더 좋아하다|I prefer tea to coffee.|커피보다 차를 더 좋아해요.
favorite|가장 좋아하는|This is my favorite song.|제가 제일 좋아하는 노래예요.
enjoy|즐기다|Did you enjoy the movie?|영화 재미있게 봤어요?
relax|느긋하게 쉬다|I just want to relax at home.|그냥 집에서 느긋하게 쉬고 싶어요.
interesting|흥미로운|That's an interesting story.|흥미로운 이야기네요.
weekend|주말|How was your weekend?|주말 어떻게 보냈어요?
join|함께하다|Would you like to join us?|우리랑 같이 할래요?
ticket|표|I bought two tickets.|표 두 장을 샀어요.
early|일찍|I woke up early today.|오늘 일찍 일어났어요.
already|이미, 벌써|I've already eaten.|벌써 먹었어요.
yet|아직|I'm not finished yet.|아직 안 끝났어요.
soon|곧|See you soon.|곧 봐요.
until|~까지|The store is open until ten.|그 가게는 10시까지 열어요.
during|~ 동안|I slept during the flight.|비행 중에 잤어요.
usually|보통|I usually get up at six.|보통 6시에 일어나요.
sometimes|가끔|I sometimes cook dinner.|가끔 저녁을 요리해요.
never|절대 ~않다|I never drink coffee at night.|밤에는 절대 커피를 안 마셔요.
recently|최근에|Have you seen him recently?|최근에 그를 봤어요?
hurry|서두르다|Hurry up, or we'll miss the bus.|서둘러요, 안 그러면 버스 놓쳐요.
wait|기다리다|Please wait a moment.|잠시만 기다려 주세요.
follow|따라가다|Follow me, please.|저를 따라오세요.
carry|들고 가다, 나르다|Can you help me carry this?|이거 드는 것 좀 도와줄래요?
drop|떨어뜨리다|You dropped your wallet.|지갑 떨어뜨리셨어요.
pick up|데리러 가다, 집어 들다|I'll pick you up at seven.|7시에 데리러 갈게요.
put|놓다, 두다|Put it on the table.|탁자 위에 놓으세요.
throw away|버리다|Don't throw away that box.|그 상자 버리지 마세요.
bring|가져오다|Bring your jacket.|재킷 가져오세요.
return|돌려주다, 돌아오다|I need to return this book.|이 책을 반납해야 해요.
charge|충전하다|I need to charge my phone.|휴대폰을 충전해야 해요.
battery|배터리|My battery is almost dead.|배터리가 거의 다 됐어요.
message|메시지|I sent you a message.|메시지 보냈어요.
password|비밀번호|What's the Wi-Fi password?|와이파이 비밀번호가 뭐예요?
photo|사진|Could you take a photo of us?|저희 사진 좀 찍어 주시겠어요?
search|찾다, 검색하다|I searched for it online.|인터넷으로 검색해 봤어요.
download|내려받다|Download the app first.|먼저 앱을 내려받으세요.
call back|다시 전화하다|I'll call you back later.|나중에 다시 전화할게요.
address|주소|What's your address?|주소가 어떻게 되세요?
delivery|배달|The delivery came this morning.|배달이 오늘 아침에 왔어요.
help|돕다|Can you help me?|도와주시겠어요?
emergency|응급 상황|Call 911 in an emergency.|응급 상황에는 911에 전화하세요.
careful|조심하는|Be careful on the stairs.|계단에서 조심하세요.
dangerous|위험한|It's dangerous to swim here.|여기서 수영하는 건 위험해요.
accident|사고|There was a car accident.|교통사고가 있었어요.
stolen|도난당한|My bag was stolen.|가방을 도난당했어요.
police|경찰|Please call the police.|경찰을 불러 주세요.
safe|안전한|Is this area safe at night?|이 지역은 밤에 안전한가요?
fire|불, 화재|The fire started in the kitchen.|불이 부엌에서 시작됐어요.
insurance|보험|Do you have travel insurance?|여행자 보험 있으세요?
hotel|호텔|Our hotel is near the beach.|우리 호텔은 해변 근처예요.
check in|체크인하다, 투숙 수속을 하다|I'd like to check in.|체크인하고 싶어요.
towel|수건|Could we get more towels?|수건 좀 더 주시겠어요?
floor|층, 바닥|My room is on the fifth floor.|제 방은 5층에 있어요.
noisy|시끄러운|The next room is too noisy.|옆방이 너무 시끄러워요.
quiet|조용한|Do you have a quiet room?|조용한 방 있나요?
empty|비어 있는|This seat is empty.|이 자리는 비어 있어요.
include|포함하다|Is breakfast included?|아침 식사가 포함인가요?
extra|추가의|Is there an extra charge?|추가 요금이 있나요?
view|전망|The room has a great view.|방 전망이 아주 좋아요.
maybe|아마도|Maybe we can meet on Friday.|아마 금요일에 만날 수 있을 거예요.
probably|아마, 십중팔구|It will probably rain.|아마 비가 올 거예요.
actually|사실은|Actually, I've been here before.|사실 여기 와 본 적 있어요.
exactly|정확히|That's exactly what I wanted.|바로 그게 제가 원한 거예요.
especially|특히|I love fruit, especially pears.|과일을 좋아해요, 특히 배요.
enough|충분한|We have enough time.|시간은 충분해요.
almost|거의|We're almost there.|거의 다 왔어요.
together|함께|Let's have lunch together.|같이 점심 먹어요.
instead|대신에|Let's walk instead.|대신 걸어가요.
anyway|어쨌든|Thanks anyway.|어쨌든 고마워요.
important|중요한|Health is the most important thing.|건강이 제일 중요해요.
difficult|어려운|English is difficult but fun.|영어는 어렵지만 재미있어요.
easy|쉬운|This recipe is easy.|이 요리법은 쉬워요.
different|다른|These two are different.|이 둘은 달라요.
same|같은|We're the same age.|우리는 동갑이에요.
possible|가능한|Is it possible to change the date?|날짜를 바꾸는 게 가능한가요?
wrong|잘못된, 틀린|Something is wrong with my phone.|제 휴대폰이 뭔가 이상해요.
sure|확신하는|Are you sure about that?|그거 확실해요?
perfect|완벽한|Your timing is perfect.|타이밍이 완벽해요.
useful|유용한|This map is very useful.|이 지도 아주 유용하네요.
save|절약하다, 저장하다|I'm trying to save money.|돈을 아끼려고 해요.
spend|(돈·시간을) 쓰다|I spent too much money today.|오늘 돈을 너무 많이 썼어요.
share|나누다, 함께 쓰다|Let's share this pizza.|이 피자 나눠 먹어요.
choose|고르다|You can choose any color.|아무 색이나 고르세요.
change|바꾸다, 잔돈|Keep the change.|잔돈은 가지세요.
finish|끝내다|What time do you finish work?|몇 시에 일이 끝나요?
matter|중요하다, 문제|It doesn't matter.|상관없어요.
wish|바라다|I wish you good luck.|행운을 빌어요.
`,
me: `
agenda|안건, 의제|Let's go over the agenda first.|먼저 안건을 훑어보죠.
attendee|참석자|All attendees received the slides.|모든 참석자가 슬라이드를 받았습니다.
brief|간단히 보고하다|I'll brief the team tomorrow.|내일 팀에 간단히 보고하겠습니다.
clarify|명확히 하다|Could you clarify your last point?|마지막 말씀을 명확히 해 주시겠어요?
conclude|마무리하다, 결론짓다|Let's conclude the meeting here.|회의는 여기서 마무리하죠.
consensus|합의|We reached a consensus on pricing.|가격에 대해 합의에 이르렀습니다.
facilitate|원활하게 진행하다|She will facilitate the workshop.|그분이 워크숍을 진행할 겁니다.
follow up|후속 조치하다|I'll follow up by email.|이메일로 후속 연락드리겠습니다.
minutes|회의록|Please share the meeting minutes.|회의록을 공유해 주세요.
objective|목표|Our main objective is growth.|우리의 주된 목표는 성장입니다.
postpone|연기하다|We had to postpone the call.|통화를 연기해야 했습니다.
reschedule|일정을 다시 잡다|Can we reschedule for Thursday?|목요일로 일정을 다시 잡을 수 있을까요?
summarize|요약하다|Let me summarize the key points.|핵심을 요약하겠습니다.
takeaway|핵심 교훈, 요점|The key takeaway is speed.|핵심 요점은 속도입니다.
wrap up|마무리하다|Let's wrap up in five minutes.|5분 안에 마무리합시다.
attach|첨부하다|I've attached the report.|보고서를 첨부했습니다.
acknowledge|수신을 확인하다, 인정하다|Please acknowledge this email.|이 메일의 수신을 확인해 주세요.
regarding|~에 관하여|I'm writing regarding your order.|귀하의 주문과 관련해 연락드립니다.
inquiry|문의|Thank you for your inquiry.|문의해 주셔서 감사합니다.
prompt|신속한|Thanks for your prompt reply.|신속한 회신 감사합니다.
forward|전달하다|I'll forward the message to HR.|그 메시지를 인사팀에 전달하겠습니다.
notify|통지하다|We will notify you of any changes.|변경 사항이 있으면 알려드리겠습니다.
confirm|확인하다, 확정하다|Please confirm the delivery date.|납기일을 확정해 주세요.
request|요청하다|The client requested a sample.|고객이 샘플을 요청했습니다.
respond|응답하다|Please respond by Friday.|금요일까지 답변해 주세요.
apologize|사과하다|We apologize for the delay.|지연에 대해 사과드립니다.
inconvenience|불편|Sorry for the inconvenience.|불편을 드려 죄송합니다.
appreciate|감사히 여기다|I appreciate your support.|지원해 주셔서 감사합니다.
at your convenience|편하실 때|Call me at your convenience.|편하실 때 전화 주세요.
as per|~에 따라|As per our agreement, payment is due today.|합의에 따라 대금 지급일은 오늘입니다.
deadline|마감 기한|The deadline is next Monday.|마감은 다음 주 월요일입니다.
milestone|주요 단계|We hit our first milestone.|첫 번째 주요 단계를 달성했습니다.
deliverable|결과물, 산출물|List every deliverable in the plan.|계획에 모든 산출물을 적으세요.
prioritize|우선순위를 정하다|We need to prioritize urgent tasks.|급한 업무에 우선순위를 둬야 합니다.
assign|배정하다|I was assigned to a new project.|새 프로젝트에 배정됐습니다.
delegate|위임하다|Good managers delegate well.|좋은 관리자는 위임을 잘합니다.
on track|순조롭게 진행 중인|The project is on track.|프로젝트는 순조롭습니다.
behind schedule|일정보다 늦은|We are two days behind schedule.|일정보다 이틀 늦었습니다.
implement|시행하다|We will implement the plan in May.|5월에 그 계획을 시행합니다.
coordinate|조율하다|I coordinate with the design team.|저는 디자인팀과 조율합니다.
oversee|감독하다|She oversees three teams.|그분은 세 팀을 감독합니다.
scope|범위|That is outside the project scope.|그건 프로젝트 범위 밖입니다.
resource|자원, 인력|We don't have enough resources.|자원이 충분하지 않습니다.
workload|업무량|My workload doubled this month.|이번 달 업무량이 두 배가 됐습니다.
feasible|실현 가능한|Is this timeline feasible?|이 일정이 실현 가능한가요?
revenue|매출, 수익|Revenue grew by ten percent.|매출이 10% 늘었습니다.
profit|이익|We made a profit this quarter.|이번 분기에 이익을 냈습니다.
expense|비용, 경비|Submit your travel expenses.|출장 경비를 제출하세요.
budget|예산|We are over budget.|예산을 초과했습니다.
invoice|청구서, 송장|I'll send the invoice today.|오늘 청구서를 보내겠습니다.
margin|이윤 폭, 마진|Our margin is getting smaller.|마진이 줄어들고 있습니다.
quarter|분기|Sales rose last quarter.|지난 분기에 판매가 올랐습니다.
fiscal year|회계연도|Our fiscal year ends in March.|저희 회계연도는 3월에 끝납니다.
overhead|간접비, 고정비|We need to cut overhead.|고정비를 줄여야 합니다.
reimburse|(비용을) 환급하다|The company will reimburse you.|회사가 비용을 환급해 줄 겁니다.
asset|자산|Data is our biggest asset.|데이터는 우리의 가장 큰 자산입니다.
liability|부채, 법적 책임|The firm reduced its liabilities.|그 회사는 부채를 줄였습니다.
audit|감사|We passed the annual audit.|연례 감사를 통과했습니다.
break even|손익분기점에 이르다|We will break even next year.|내년에 손익분기점에 도달합니다.
cash flow|현금 흐름|Cash flow is a concern.|현금 흐름이 걱정입니다.
negotiate|협상하다|We negotiated a better price.|더 좋은 가격으로 협상했습니다.
contract|계약(서)|Both sides signed the contract.|양측이 계약서에 서명했습니다.
terms|조건|We can't accept these terms.|이 조건은 받아들일 수 없습니다.
compromise|타협하다|Both sides had to compromise.|양측 모두 타협해야 했습니다.
proposal|제안(서)|I'll review your proposal.|제안서를 검토하겠습니다.
counteroffer|역제안|They made a counteroffer.|그들이 역제안을 했습니다.
clause|(계약) 조항|This clause needs revision.|이 조항은 수정이 필요합니다.
mutual|상호의|We ended it by mutual agreement.|상호 합의로 종료했습니다.
binding|구속력 있는|This agreement is legally binding.|이 계약은 법적 구속력이 있습니다.
renew|갱신하다|They renewed the contract.|그들은 계약을 갱신했습니다.
terminate|종료하다, 해지하다|Either party may terminate the deal.|어느 쪽이든 거래를 해지할 수 있습니다.
breach|위반|That is a breach of contract.|그것은 계약 위반입니다.
leverage|활용하다, 지렛대|We can leverage our network.|우리 인맥을 활용할 수 있습니다.
concession|양보|We made a small concession.|작은 양보를 했습니다.
finalize|최종 확정하다|Let's finalize the details today.|오늘 세부 사항을 확정합시다.
client|고객사, 의뢰인|I'm meeting a client at two.|2시에 고객사를 만납니다.
prospect|잠재 고객|He is calling new prospects.|그는 새 잠재 고객에게 전화하고 있습니다.
lead|영업 기회, 유망 고객 정보|This ad brought in fifty leads.|이 광고로 유망 고객 50건을 얻었습니다.
quota|할당량|She met her sales quota.|그분은 영업 할당량을 채웠습니다.
pitch|(설득용) 발표|Our pitch lasted ten minutes.|우리 발표는 10분이었습니다.
quote|견적|Could you send me a quote?|견적을 보내 주시겠어요?
retain|유지하다|It's hard to retain customers.|고객을 유지하기는 어렵습니다.
churn|고객 이탈|We want to reduce churn.|고객 이탈을 줄이고자 합니다.
close a deal|거래를 성사시키다|We closed the deal last night.|어젯밤 거래를 성사시켰습니다.
upsell|상위 상품을 권해 팔다|Try to upsell existing clients.|기존 고객에게 상위 상품을 권해 보세요.
referral|소개, 추천|Most clients come by referral.|고객 대부분은 소개로 옵니다.
loyalty|충성도|Good service builds loyalty.|좋은 서비스가 충성도를 만듭니다.
complaint|불만, 항의|We received a complaint today.|오늘 불만이 접수됐습니다.
satisfaction|만족도|Customer satisfaction is up.|고객 만족도가 올랐습니다.
account|거래처, 계정|He manages our largest account.|그는 최대 거래처를 관리합니다.
supplier|공급업체|We switched to a new supplier.|새 공급업체로 바꿨습니다.
inventory|재고|Inventory is running low.|재고가 줄어들고 있습니다.
shipment|배송품, 선적|The shipment arrived on time.|배송품이 제때 도착했습니다.
warehouse|창고|The goods are in the warehouse.|상품은 창고에 있습니다.
logistics|물류|Logistics costs keep rising.|물류비가 계속 오르고 있습니다.
fulfillment|주문 처리|Fulfillment takes two days.|주문 처리에 이틀 걸립니다.
procurement|조달, 구매|Procurement handles all orders.|구매팀이 모든 주문을 처리합니다.
bulk|대량|We buy paper in bulk.|종이를 대량으로 구매합니다.
out of stock|품절된|That item is out of stock.|그 상품은 품절입니다.
lead time|준비 소요 시간|The lead time is three weeks.|준비 소요 시간은 3주입니다.
vendor|판매업체|We compared five vendors.|판매업체 다섯 곳을 비교했습니다.
distribute|유통하다, 배포하다|They distribute goods across Asia.|그들은 아시아 전역에 상품을 유통합니다.
defect|결함|We found a defect in the product.|제품에서 결함을 발견했습니다.
track|추적하다|You can track your order online.|온라인으로 주문을 추적할 수 있습니다.
expedite|신속히 처리하다|Can you expedite the process?|절차를 신속히 처리해 주실 수 있나요?
target audience|목표 고객층|Who is our target audience?|우리의 목표 고객층은 누구인가요?
brand awareness|브랜드 인지도|The ad raised brand awareness.|그 광고가 브랜드 인지도를 높였습니다.
campaign|캠페인|The campaign starts next week.|캠페인은 다음 주에 시작합니다.
launch|출시하다|We launch the app in June.|6월에 앱을 출시합니다.
competitor|경쟁사|Our competitor cut its prices.|경쟁사가 가격을 내렸습니다.
market share|시장 점유율|We gained market share.|시장 점유율을 늘렸습니다.
demand|수요|Demand is higher than supply.|수요가 공급보다 많습니다.
trend|추세|This trend will continue.|이 추세는 계속될 겁니다.
survey|설문조사|We ran a customer survey.|고객 설문조사를 했습니다.
segment|세분화하다, 구분|We segment users by age.|사용자를 연령별로 구분합니다.
conversion rate|전환율|The conversion rate doubled.|전환율이 두 배가 됐습니다.
engagement|참여(도)|Short videos get more engagement.|짧은 영상이 참여도가 더 높습니다.
promote|홍보하다, 승진시키다|We promote it on social media.|소셜 미디어에서 홍보합니다.
differentiate|차별화하다|How do we differentiate ourselves?|우리를 어떻게 차별화할까요?
niche|틈새시장|They found a profitable niche.|그들은 수익성 있는 틈새시장을 찾았습니다.
hire|채용하다|We plan to hire two people.|두 명을 채용할 계획입니다.
candidate|지원자, 후보자|We interviewed six candidates.|지원자 여섯 명을 면접했습니다.
resume|이력서|Please send your resume.|이력서를 보내 주세요.
qualification|자격 요건|She has the right qualifications.|그분은 알맞은 자격을 갖췄습니다.
onboarding|신입 적응 교육|Onboarding takes one week.|신입 적응 교육은 일주일 걸립니다.
probation|수습 기간|He is still on probation.|그는 아직 수습 기간입니다.
promotion|승진|She got a promotion in March.|그분은 3월에 승진했습니다.
salary|급여, 연봉|The salary is negotiable.|연봉은 협의 가능합니다.
benefits|복리후생|The job offers good benefits.|그 일자리는 복리후생이 좋습니다.
resign|사임하다|The director resigned yesterday.|이사가 어제 사임했습니다.
lay off|(경영상) 해고하다|They laid off fifty workers.|그들은 직원 50명을 해고했습니다.
performance review|인사 평가|My performance review is today.|오늘 제 인사 평가가 있습니다.
turnover|이직률|Staff turnover is high here.|여기는 직원 이직률이 높습니다.
colleague|동료|I asked a colleague for help.|동료에게 도움을 청했습니다.
supervisor|상사, 관리자|Talk to your supervisor first.|먼저 상사와 이야기하세요.
analyze|분석하다|We analyzed last year's data.|작년 데이터를 분석했습니다.
metric|측정 지표|Which metric matters most?|어떤 지표가 가장 중요한가요?
benchmark|비교 기준|We use last year as a benchmark.|작년을 비교 기준으로 씁니다.
insight|통찰|The report offers useful insights.|그 보고서는 유용한 통찰을 줍니다.
estimate|추산하다|We estimate a cost of $500.|비용을 500달러로 추산합니다.
projection|예상치|Sales beat our projections.|매출이 예상치를 넘었습니다.
decline|감소하다|Sales declined in August.|8월에 매출이 감소했습니다.
increase|증가하다|Costs increased by five percent.|비용이 5% 증가했습니다.
fluctuate|변동하다|Prices fluctuate every day.|가격은 매일 변동합니다.
steady|꾸준한|We see steady growth.|꾸준한 성장을 보이고 있습니다.
significant|상당한|There was a significant change.|상당한 변화가 있었습니다.
approximately|대략|It costs approximately $100.|대략 100달러가 듭니다.
accurate|정확한|The numbers must be accurate.|숫자는 정확해야 합니다.
compare|비교하다|Compare this month with last month.|이번 달과 지난달을 비교하세요.
exceed|초과하다|Results exceeded expectations.|결과가 기대를 뛰어넘었습니다.
strategy|전략|We need a clear strategy.|명확한 전략이 필요합니다.
initiative|새로운 계획, 주도권|This initiative saves energy.|이 계획은 에너지를 절약합니다.
expand|확장하다|We plan to expand overseas.|해외로 확장할 계획입니다.
merger|합병|The merger was approved.|합병이 승인됐습니다.
acquire|인수하다|They acquired a small startup.|그들은 작은 스타트업을 인수했습니다.
stakeholder|이해관계자|We informed all stakeholders.|모든 이해관계자에게 알렸습니다.
shareholder|주주|Shareholders voted yes.|주주들이 찬성표를 던졌습니다.
partnership|제휴, 동업|We announced a new partnership.|새 제휴를 발표했습니다.
subsidiary|자회사|It is a subsidiary of Samsung.|그곳은 삼성의 자회사입니다.
headquarters|본사|Our headquarters is in Seoul.|저희 본사는 서울에 있습니다.
branch|지점|We opened a branch in Busan.|부산에 지점을 열었습니다.
restructure|구조를 개편하다|The company will restructure.|회사는 구조를 개편할 것입니다.
outsource|외부에 위탁하다|We outsource our payroll.|급여 업무를 외부에 위탁합니다.
sustainable|지속 가능한|We need sustainable growth.|지속 가능한 성장이 필요합니다.
long-term|장기적인|Think about the long-term effects.|장기적인 영향을 생각하세요.
approve|승인하다|My manager approved the budget.|제 상사가 예산을 승인했습니다.
reject|거절하다|The board rejected the plan.|이사회가 계획을 거절했습니다.
authorize|권한을 부여하다|I'm not authorized to sign.|저는 서명할 권한이 없습니다.
comply|준수하다|We must comply with the law.|법을 준수해야 합니다.
regulation|규정, 규제|New regulations begin in July.|새 규정은 7월에 시작됩니다.
policy|방침, 정책|It's against company policy.|그건 회사 방침에 어긋납니다.
confidential|기밀의|This file is confidential.|이 파일은 기밀입니다.
submit|제출하다|Submit the form by noon.|정오까지 양식을 제출하세요.
document|문서화하다|Please document every step.|모든 단계를 문서화해 주세요.
signature|서명|We need your signature here.|여기에 서명이 필요합니다.
valid|유효한|The offer is valid until Friday.|그 제안은 금요일까지 유효합니다.
expire|만료되다|My license expires next month.|제 면허는 다음 달 만료됩니다.
mandatory|의무적인|The training is mandatory.|그 교육은 의무입니다.
permission|허가|You need permission to enter.|들어가려면 허가가 필요합니다.
procedure|절차|Follow the safety procedure.|안전 절차를 따르세요.
issue|문제, 쟁점|We have a technical issue.|기술적 문제가 있습니다.
resolve|해결하다|We resolved the problem quickly.|문제를 빠르게 해결했습니다.
root cause|근본 원인|We found the root cause.|근본 원인을 찾았습니다.
bottleneck|병목 구간|Approval is the bottleneck.|승인 단계가 병목입니다.
workaround|임시 해결책|Is there a workaround?|임시 해결책이 있나요?
risk|위험|Every plan has some risk.|모든 계획에는 위험이 있습니다.
mitigate|완화하다|How can we mitigate the risk?|위험을 어떻게 완화할 수 있을까요?
contingency plan|비상 대책|We need a contingency plan.|비상 대책이 필요합니다.
escalate|상부에 보고하다, 확대되다|Please escalate this to the manager.|이 건을 관리자에게 올려 주세요.
urgent|긴급한|I have an urgent request.|긴급한 요청이 있습니다.
obstacle|장애물|Cost is the biggest obstacle.|비용이 가장 큰 장애물입니다.
alternative|대안|Do we have an alternative?|대안이 있나요?
troubleshoot|문제를 진단해 고치다|IT will troubleshoot the printer.|IT팀이 프린터 문제를 고칠 겁니다.
prevent|예방하다|This will prevent future errors.|이것이 앞으로의 오류를 예방할 겁니다.
impact|영향|The impact on sales was small.|매출에 미친 영향은 작았습니다.
presentation|발표|My presentation is at ten.|제 발표는 10시입니다.
outline|개요를 설명하다|I'll outline our plan.|계획의 개요를 설명하겠습니다.
emphasize|강조하다|I want to emphasize quality.|품질을 강조하고 싶습니다.
illustrate|(예로) 보여주다|This chart illustrates the trend.|이 차트가 추세를 보여줍니다.
elaborate|자세히 설명하다|Could you elaborate on that?|그 점을 자세히 설명해 주시겠어요?
handout|유인물|Please look at the handout.|유인물을 봐 주세요.
draft|초안|This is only a first draft.|이건 초안일 뿐입니다.
revise|수정하다|I revised the second page.|두 번째 페이지를 수정했습니다.
proofread|교정하다|Can you proofread this for me?|이것 좀 교정해 주시겠어요?
concise|간결한|Keep your emails concise.|이메일은 간결하게 쓰세요.
overview|개괄|Here is a quick overview.|간단히 개괄하겠습니다.
persuade|설득하다|We persuaded them to invest.|그들이 투자하도록 설득했습니다.
relevant|관련 있는|Include only relevant data.|관련 있는 데이터만 넣으세요.
refer to|참조하다|Please refer to page three.|3페이지를 참조해 주세요.
feedback|피드백, 의견|Thank you for your feedback.|피드백 감사합니다.
collaborate|협업하다|Our teams collaborate often.|저희 팀들은 자주 협업합니다.
contribute|기여하다|Everyone contributed ideas.|모두가 아이디어를 냈습니다.
initiate|착수하다|We initiated talks last month.|지난달 논의에 착수했습니다.
accomplish|성취하다|We accomplished our goal.|우리는 목표를 달성했습니다.
responsibility|책임, 담당 업무|What are your responsibilities?|담당 업무가 무엇인가요?
accountable|책임을 지는|Managers are accountable for results.|관리자는 결과에 책임을 집니다.
expertise|전문 지식|We need your expertise.|당신의 전문 지식이 필요합니다.
flexible|유연한|My schedule is flexible.|제 일정은 유연합니다.
reliable|믿을 만한|He is a reliable partner.|그는 믿을 만한 파트너입니다.
efficient|효율적인|This method is more efficient.|이 방법이 더 효율적입니다.
productive|생산적인|It was a productive meeting.|생산적인 회의였습니다.
motivate|동기를 부여하다|Good leaders motivate people.|좋은 리더는 사람들에게 동기를 부여합니다.
mentor|조언자, 멘토|My mentor gave me advice.|제 멘토가 조언해 주었습니다.
morale|사기, 의욕|Team morale is high.|팀 사기가 높습니다.
conflict|갈등, 일정 겹침|I have a schedule conflict.|일정이 겹칩니다.
invest|투자하다|They invested in new equipment.|그들은 새 장비에 투자했습니다.
return on investment|투자 수익률|What is the return on investment?|투자 수익률이 얼마인가요?
interest rate|금리|Interest rates went up again.|금리가 또 올랐습니다.
loan|대출|We applied for a bank loan.|은행 대출을 신청했습니다.
currency|통화, 화폐|Which currency do you use?|어떤 통화를 쓰시나요?
tax|세금|The price includes tax.|가격에 세금이 포함됩니다.
deposit|보증금, 예치금|We paid a 10% deposit.|10% 보증금을 냈습니다.
installment|할부금|You can pay in installments.|할부로 낼 수 있습니다.
overdue|기한이 지난|Your payment is overdue.|결제 기한이 지났습니다.
transaction|거래|Each transaction is recorded.|모든 거래는 기록됩니다.
balance|잔액|Check your account balance.|계좌 잔액을 확인하세요.
bankruptcy|파산|The firm filed for bankruptcy.|그 회사는 파산을 신청했습니다.
funding|자금 지원|We secured new funding.|새 자금을 확보했습니다.
allocate|배분하다|We allocated funds to marketing.|마케팅에 자금을 배분했습니다.
cost-effective|비용 대비 효율적인|It's a cost-effective solution.|비용 대비 효율적인 해결책입니다.
innovation|혁신|Innovation drives our business.|혁신이 우리 사업을 이끕니다.
prototype|시제품|We tested the prototype.|시제품을 시험했습니다.
feature|기능, 특징|Users love the new feature.|사용자들이 새 기능을 좋아합니다.
upgrade|개선하다, 업그레이드하다|We upgraded the system.|시스템을 업그레이드했습니다.
compatible|호환되는|Is it compatible with Windows?|윈도우와 호환되나요?
automate|자동화하다|We automated the report.|보고서를 자동화했습니다.
integrate|통합하다|We integrated the two systems.|두 시스템을 통합했습니다.
maintenance|유지보수|The site is under maintenance.|사이트가 유지보수 중입니다.
user-friendly|사용하기 쉬운|The app is user-friendly.|그 앱은 사용하기 쉽습니다.
specification|사양, 명세|Send me the specifications.|사양을 보내 주세요.
patent|특허|We applied for a patent.|특허를 출원했습니다.
optimize|최적화하다|Let's optimize the page speed.|페이지 속도를 최적화합시다.
state-of-the-art|최첨단의|It's a state-of-the-art facility.|최첨단 시설입니다.
scalable|확장 가능한|We need a scalable system.|확장 가능한 시스템이 필요합니다.
obsolete|구식의, 쓸모없어진|This software is obsolete.|이 소프트웨어는 구식입니다.
business trip|출장|I'm on a business trip.|저는 출장 중입니다.
itinerary|여행 일정표|Here is your itinerary.|여기 일정표입니다.
accommodation|숙소|We will arrange accommodation.|저희가 숙소를 마련하겠습니다.
exhibition|전시회|We have a booth at the exhibition.|전시회에 저희 부스가 있습니다.
networking|인맥 쌓기|Networking helps your career.|인맥 쌓기는 경력에 도움이 됩니다.
venue|행사 장소|The venue holds 200 people.|그 장소는 200명을 수용합니다.
register|등록하다|Register for the event online.|온라인으로 행사에 등록하세요.
representative|대표자, 담당자|A sales representative will call you.|영업 담당자가 전화드릴 겁니다.
host|주최하다|We host a seminar every year.|매년 세미나를 주최합니다.
keynote|기조연설|The CEO gave the keynote.|CEO가 기조연설을 했습니다.
arrange|마련하다, 준비하다|I'll arrange a meeting.|회의를 마련하겠습니다.
accompany|동행하다|I'll accompany the visitors.|제가 방문객과 동행하겠습니다.
hospitality|환대|Thank you for your hospitality.|환대해 주셔서 감사합니다.
courtesy|예의, 호의|It's common courtesy to reply.|답장하는 것은 기본 예의입니다.
in advance|미리|Please book in advance.|미리 예약해 주세요.
touch base|잠깐 연락해 상황을 나누다|Let's touch base next week.|다음 주에 잠깐 이야기 나눕시다.
get back to|나중에 답을 주다|I'll get back to you soon.|곧 답변드리겠습니다.
keep in the loop|계속 상황을 공유하다|Please keep me in the loop.|저에게도 계속 공유해 주세요.
on the same page|같은 생각인|Are we on the same page?|우리 같은 생각인 거죠?
ballpark figure|어림잡은 수치|Give me a ballpark figure.|대략적인 수치를 알려 주세요.
bottom line|핵심, 최종 결론|The bottom line is we need more time.|결론은 시간이 더 필요하다는 겁니다.
win-win|양쪽 모두 이득인|It's a win-win situation.|모두에게 이득인 상황입니다.
think outside the box|틀을 깨고 생각하다|Let's think outside the box.|틀을 깨고 생각해 봅시다.
hands-on|직접 해 보는|I have hands-on experience.|실무 경험이 있습니다.
in charge of|~을 담당하는|I'm in charge of sales.|저는 영업을 담당합니다.
due to|~ 때문에|It was canceled due to snow.|눈 때문에 취소됐습니다.
in terms of|~의 관점에서|It's best in terms of cost.|비용 면에서는 최고입니다.
look into|조사하다, 살펴보다|I'll look into the matter.|그 문제를 살펴보겠습니다.
carry out|수행하다|We carried out a test.|테스트를 수행했습니다.
figure out|알아내다|We'll figure out a solution.|해결책을 알아내겠습니다.
assess|평가하다|We need to assess the damage.|피해를 평가해야 합니다.
criteria|평가 기준들|What are the selection criteria?|선정 기준이 무엇인가요?
guarantee|보장하다|We guarantee next-day delivery.|익일 배송을 보장합니다.
warranty|품질 보증(서)|It has a two-year warranty.|2년 품질 보증이 됩니다.
wholesale|도매의|We offer wholesale prices.|도매가를 제공합니다.
retail|소매의|The retail price is $30.|소매가는 30달러입니다.
exclusive|독점적인|They have exclusive rights.|그들이 독점권을 갖고 있습니다.
incentive|장려금, 유인책|Sellers get a cash incentive.|판매자는 현금 장려금을 받습니다.
commission|판매 수수료|I earn a five percent commission.|저는 5% 수수료를 받습니다.
subscription|정기 구독|Your subscription ends today.|구독이 오늘 끝납니다.
capacity|수용력, 생산 능력|The factory is at full capacity.|공장은 최대로 가동 중입니다.
adjust|조정하다|We adjusted the price.|가격을 조정했습니다.
anticipate|예상하다|We anticipate strong demand.|강한 수요를 예상합니다.
maintain|지속하다, 유지하다|We maintain high standards.|높은 기준을 유지합니다.
reputation|평판|They have a good reputation.|그들은 평판이 좋습니다.
`
};
