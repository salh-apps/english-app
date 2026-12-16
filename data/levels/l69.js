import { lv } from '../lv.js';

export default lv(69, 'توريد الخضار والفاكهة', 'تطلب وتورّد أصناف الخضار والفاكهة بالكميات والمواعيد', `
@words
zucchini | كوسة | 🥒
cauliflower | قرنبيط | 🥦
grapes | عنب | 🍇
pear | كمثرى | 🍐
pomegranate | رمان | 🍎
dates | بلح / تمر | 🌴
figs | تين | 🫐
guava | جوافة | 🍈
mint | نعناع | 🌿
coriander | كزبرة | 🌿
dill | شبت | 🌿
molokhia | ملوخية | 🥬
okra | بامية | 🫛
beans | فاصوليا | 🫘
peas | بسلة | 🟢
corn | درة | 🌽
pumpkin | قرع | 🎃
mushrooms | مشروم | 🍄
leek | كرات | 🧅
beetroot | بنجر | 🟣
radish | فجل | 🌰
celery | كرفس | 🌱
broccoli | بروكلي | 🥦
avocado | أفوكادو | 🥑
pineapple | أناناس | 🍍
apricot | مشمش | 🍑
plum | برقوق | 🟣
cherry | كريز | 🍒
kiwi | كيوي | 🥝
tangerine | يوسفي | 🍊
@dialogue
Hassan: Good morning, Ali. This is our weekly order for the hotel kitchen. | صباح الخير يا علي. ده طلبنا الأسبوعي لمطبخ الفندق.
Ali: Good morning, Mr. Hassan. I am ready. | صباح الخير يا أستاذ حسن. أنا جاهز.
Hassan: We need ten kilos of zucchini and five kilos of cauliflower. | محتاجين عشر كيلو كوسة وخمس كيلو قرنبيط.
Ali: Okay. Ten kilos of zucchini and five kilos of cauliflower. | تمام. عشرة كيلو كوسة وخمسة كيلو قرنبيط.
Hassan: And three boxes of mushrooms, two kilos of broccoli and a box of celery. | وتلات صناديق مشروم، وكيلوين بروكلي وصندوق كرفس.
Ali: Do you need anything green? | محتاجين حاجة خضرا؟
Hassan: Yes. Mint, coriander and dill, five kilos of each. | أيوه. نعناع وكزبرة وشبت، خمس كيلو من كل واحد.
Ali: What about fruit? | وبالنسبة للفاكهة؟
Hassan: Ten kilos of grapes, ten of pineapple, and five boxes of pears. | عشر كيلو عنب، وعشرة أناناس، وخمس صناديق كمثرى.
Ali: Do you want guava, plums or apricots? | عايزين جوافة ولا برقوق ولا مشمش؟
Hassan: Apricots are good in season. Please add two crates. | المشمش حلو في موسمه. من فضلك زوّد صندوقين.
Ali: Sure. Do you need molokhia and okra too? | أكيد. محتاجين ملوخية وبامية كمان؟
Hassan: Yes, for the restaurant menu. Three kilos of okra and four bags of molokhia. | أيوه، لمنيو المطعم. تلات كيلو بامية وأربع أكياس ملوخية.
Ali: When do you want the delivery? | عايزين التوصيل إمتى؟
Hassan: Every Monday and Thursday before seven in the morning. | كل اتنين وخميس قبل السبعة الصبح.
Ali: No problem. I will send the invoice by email. | مفيش مشكلة. هبعت الفاتورة بالإيميل.
Hassan: Thank you, Ali. | شكرا يا علي.
@dq
ده طلب لإيه؟ | مطبخ الفندق ; مطعم صغير ; بيت
عايزين كام كيلو كوسة؟ | عشرة ; خمسة ; تلاتة
الأعشاب اللي طلبوها إيه؟ | نعناع وكزبرة وشبت ; بقدونس ; ثوم
الفاكهة اللي طلبوها إيه؟ | عنب وأناناس وكمثرى ; موز ; برتقال
المشمش هيتطلب كام صندوق؟ | اتنين ; خمسة ; واحد
التوصيل إمتى؟ | اتنين وخميس ; كل يوم ; الجمعة
علي هيبعت إيه بالإيميل؟ | الفاتورة ; العينة ; القائمة
@grammar
title: الطلبيات: a kilo of / a box of + اسم، و every ... و before + وقت
= كمية + of + اسم: ten kilos of zucchini, three boxes of mushrooms, a bag of molokhia, two crates of apricots.
= الأسماء اللي ليها s: tomatoes, potatoes, grapes, beans, peas, dates. والأسماء مع of: a kilo of grapes.
= How much / How many: How many kilos do you need? How many boxes do you want?
= every Monday / every week / every day للتكرار: We need it every Monday and Thursday.
= before / after + وقت: before seven in the morning / after lunch.
= We need + كمية + of + اسم: We need five kilos of broccoli. Do you need herbs?
ex: We need ten kilos of zucchini. | محتاجين عشر كيلو كوسة.
ex: Three boxes of mushrooms, please. | تلات صناديق مشروم من فضلك.
ex: How many kilos do you need? | محتاج كام كيلو؟
ex: We need it every Monday. | محتاجينه كل اتنين.
ex: Deliver it before seven in the morning. | وصّله قبل السبعة الصبح.
ex: Add two crates of apricots. | زوّد صندوقين مشمش.
q: We need ten kilos ___ zucchini. | of ; for ; in
q: Three boxes ___ mushrooms, please. | of ; for ; in
q: ___ kilos do you need? (كام) | How many ; How much ; What
q: ___ is a kilo of grapes? (بكام) | How much ; How many ; What
q: We need it ___ Monday. (كل) | every ; each of ; all
q: Deliver it ___ seven in the morning. (قبل) | before ; after ; at since
q: Please ___ two crates of apricots. (زوّد) | add ; adds ; adding
q: We need five kilos of ___. (كوسة) | zucchini ; mint ; grapes
q: I want a ___ of cauliflower. (صندوق) | box ; crate ; bag
q: I need ___ for the soup. (كرفس) | celery ; pineapple ; dates
q: ___ is good for soup. (بروكلي) | Broccoli ; Pineapple ; Dates
q: I want a glass of ___ juice. (أناناس) | pineapple ; mushrooms ; leek
q: ___ are sweet and brown. (بلح) | Dates ; Beans ; Peas
q: ___ are green and small. (بسلة) | Peas ; Dates ; Figs
q: I eat ___ in summer. (عنب) | grapes ; pumpkin ; leek
q: ___ is red and sweet inside. (رمان) | Pomegranate ; Radish ; Celery
q: We need ___ for the tea. (نعناع) | mint ; corn ; beans
q: ___ is green and used in salads. (كزبرة) | Coriander ; Pumpkin ; Dates
q: I like ___ with fish. (شبت) | dill ; plums ; pears
q: I cook ___ with rice. (ملوخية) | molokhia ; kiwi ; pear
q: ___ is a green vegetable. (بامية) | Okra ; Cherry ; Apricot
q: I put ___ in the salad. (درة) | corn ; guava ; plum
q: ___ soup is orange. (قرع) | Pumpkin ; Mushroom ; Celery
q: ___ is red and sweet. (بنجر) | Beetroot ; Radish ; Leek
q: ___ is small and red. (فجل) | Radish ; Pumpkin ; Mango
q: This ___ is green and soft inside. (أفوكادو) | avocado ; plum ; leek
q: This ___ is orange and small. (مشمش) | apricot ; kiwi ; cherry
q: This ___ is round and red. (كريز) | cherry ; leek ; celery
q: This ___ is green and brown. (كيوي) | kiwi ; tangerine ; pear
q: This ___ is sweet and easy to peel. (يوسفي) | tangerine ; leek ; radish
q: This ___ is sweet and yellow. (جوافة) | guava ; leek ; celery
q: ___ are soft and sweet. (تين) | Figs ; Leeks ; Beans
@sentences
This is our weekly order. | ده طلبنا الأسبوعي.
We need ten kilos of zucchini. | محتاجين عشر كيلو كوسة.
We need five kilos of cauliflower. | محتاجين خمس كيلو قرنبيط.
Three boxes of mushrooms, please. | تلات صناديق مشروم من فضلك.
Two kilos of broccoli and a box of celery. | كيلوين بروكلي وصندوق كرفس.
We need mint, coriander and dill. | محتاجين نعناع وكزبرة وشبت.
Ten kilos of grapes and ten of pineapple. | عشر كيلو عنب وعشرة أناناس.
Five boxes of pears. | خمس صناديق كمثرى.
We need fresh fruit every week. | محتاجين فاكهة طازة كل أسبوع.
Apricots are good in season. | المشمش حلو في موسمه.
Add two crates of apricots. | زوّد صندوقين مشمش.
Do you want guava or plums? | عايزين جوافة ولا برقوق؟
We need okra and molokhia. | محتاجين بامية وملوخية.
Three kilos of okra. | تلات كيلو بامية.
Four bags of molokhia. | أربع أكياس ملوخية.
Put corn in the salad. | حط درة في السلطة.
The pumpkin is orange. | القرع برتقالي.
Beetroot is red. | البنجر أحمر.
A radish is small and red. | الفجل صغير وأحمر.
The leek is long and green. | الكرات طويل وأخضر.
An avocado is green and soft. | الأفوكادو أخضر وطري.
A cherry is small and red. | الكريز صغير وأحمر.
The kiwi is green inside. | الكيوي أخضر من جوا.
A tangerine is easy to peel. | اليوسفي سهل في التقشير.
Figs and dates are sweet. | التين والبلح حلوين.
Pomegranate is red. | الرمان أحمر.
Peas and beans are in the box. | البسلة والفاصوليا في الصندوق.
We need it every Monday and Thursday. | محتاجينه كل اتنين وخميس.
Deliver it before seven in the morning. | وصّله قبل السبعة الصبح.
I will send the invoice by email. | هبعت الفاتورة بالإيميل.
@chat الطلبية الأسبوعية
What do you need this week? | We need ten kilos of zucchini. ; We need ten kilo of zucchini. ; We needs ten kilos of zucchini.
Anything else? | Three boxes of mushrooms. ; Three boxes mushrooms. ; Three box of mushrooms.
Do you need anything green? | Yes, mint, coriander and dill. ; Yes, mints, coriander and dill. ; Yes, mint, coriander and dills.
What about fruit? | Ten kilos of grapes, please. ; Ten kilos grapes, please. ; Ten kilo of grape, please.
How many boxes of pears? | Five boxes. ; Five box. ; Fives boxes.
Okay. I will add them. | Thank you. ; Thanks you. ; Thank to you.
@chat المواعيد
When do you want the delivery? | Every Monday and Thursday. ; Every Mondays and Thursdays. ; All Monday and Thursday.
What time? | Before seven in the morning. ; Before seven on the morning. ; After seven in the morning.
Is that possible? | Yes, no problem. ; Yes, no problems. ; Yes, not problem.
Do you want an invoice? | Yes, send it by email. ; Yes, send it with email. ; Yes, sends it by email.
Will you pay by transfer? | Yes, I will pay by transfer. ; Yes, I will pay with transfer. ; Yes, I pay will by transfer.
Thank you. | You are welcome. ; You are welcomed. ; You welcome.
@chat أصناف الفاكهة
Do you have apricots? | Yes, they are in season. ; Yes, they are in seasons. ; Yes, they is in season.
Do you have cherries? | Yes, they are red and sweet. ; Yes, they is red and sweet. ; Yes, they are red and sweets.
What about figs? | Figs and dates are sweet. ; Figs and dates is sweet. ; Fig and date are sweet.
Do you have kiwi? | Yes, it is green inside. ; Yes, it are green inside. ; Yes, it is green in.
How much is a kilo of pomegranate? | Twenty pounds. ; Twenty pound. ; Twenties pounds.
Good. I will take two kilos. | Of course. ; Of courses. ; Off course.
@pairs
pear | peer
dill | dull
mint | mind
corn | horn
plum | plan
peas | peace
@mission
اكتب طلبية أسبوعية لمطبخ (حقيقية أو متخيّلة) من 5 سطور: We need ... kilos of ... Three boxes of ... Every Monday ... Deliver before ... واقراهم بصوت عالي.
`);
