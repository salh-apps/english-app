import { lv } from '../lv.js';

export default lv(29, 'السوق والخضار', 'تسأل عن الأسعار والكميات وتشتري خضار وفاكهة', `
@words
cucumber | خيار | 🥒
carrot | جزر | 🥕
lemon | ليمون | 🍋
grape | عنب | 🍇
strawberry | فراولة | 🍓
watermelon | بطيخ | 🍉
lettuce | خس | 🥬
garlic | توم | 🧄
pepper | فلفل | 🌶️
eggplant | باذنجان | 🍆
cabbage | كرنب | 🥬
spinach | سبانخ | 🥬
parsley | بقدونس | 🌿
mango | مانجو | 🥭
peach | خوخ | 🍑
melon | شمام | 🍈
fresh | طازة | ✨ | rotten
ripe | ناضج | 🍎 | unripe
rotten | بايظ | 🤢 | fresh
box | صندوق | 📦
crate | قفص | 🧺
supplier | مورّد | 🚚
wholesale | جملة | 🏭
quantity | كمية | 🔢
stock | مخزون | 📚
a few | شوية (عدّاد) | 🤏
a little | شوية (غير عدّاد) | 🤏
plenty | كتير كفاية | 🙌
bunch | حزمة | 💐
heavy | تقيل | ⚖️
@dialogue
Buyer: Good morning. I need vegetables for my restaurant. | صباح الخير. محتاج خضار للمطعم بتاعي.
Supplier: Hello! What do you need? | أهلا! محتاج إيه؟
Buyer: How much are the tomatoes? | الطماطم بكام؟
Supplier: Ten pounds a kilo. They are very fresh. | عشرة جنيه الكيلو. طازة جدا.
Buyer: I need twenty kilos. And how much are the cucumbers? | محتاج عشرين كيلو. والخيار بكام؟
Supplier: Eight pounds a kilo. How many boxes do you want? | تمانية جنيه الكيلو. عايز كام صندوق؟
Buyer: I want a few boxes of cucumbers and a little parsley. | عايز كام صندوق خيار وشوية بقدونس.
Supplier: Do you want lemons too? They are ripe and cheap. | عايز ليمون كمان؟ ناضج ورخيص.
Buyer: Yes, five kilos. Are the strawberries fresh? | أيوه، خمس كيلو. الفراولة طازة؟
Supplier: Yes, they are. But the grapes are not ripe. | أيوه. بس العنب مش ناضج.
Buyer: Please don't give me rotten fruit. | من فضلك متدّينيش فاكهة بايظة.
Supplier: Never! I sell only fresh fruit. Look at this box. | أبدا! أنا ببيع فاكهة طازة بس. بص على الصندوق ده.
Buyer: It is very good. How much is everything? | ده كويس جدا. الحساب كله كام؟
Supplier: Four hundred pounds. | أربعمية جنيه.
Buyer: Can you deliver it tomorrow morning? | ممكن توصّله بكرة الصبح؟
Supplier: Yes, my driver will bring it at seven. | أيوه، السواق هيجيبه الساعة سبعة.
Buyer: Thank you. I will pay cash. | شكرا. هدفع كاش.
@dq
المشتري محتاج الخضار لإيه؟ | لمطعمه ; لبيته ; للسوق
الطماطم بكام؟ | 10 جنيه الكيلو ; 8 جنيه الكيلو ; 20 جنيه الكيلو
المشتري محتاج كام كيلو طماطم؟ | 20 ; 5 ; 10
إيه اللي مش ناضج؟ | العنب ; الليمون ; الفراولة
الفراولة إزاي؟ | طازة ; بايظة ; غالية
الحساب كله كام؟ | 400 جنيه ; 40 جنيه ; 4000 جنيه
التوصيل هيبقى إمتى؟ | بكرة الساعة 7 ; النهارده ; بعد بكرة
@grammar
title: الكمية: How much و How many و a few و a little
= How many للحاجات اللي بنعدّها: How many boxes? How many eggs? والجواب: a few boxes.
= How much للحاجات اللي مش بنعدّها (مية، رز، فلوس)، وللسعر: How much is it? How much rice?
= a few + اسم جمع (a few lemons)، وa little + اسم مش بنعدّه (a little water).
= plenty of معناها "كتير كفاية": We have plenty of fruit.
= too many أو too much معناها "أكتر من اللازم"، وenough معناها "كفاية": That is enough.
= السعر بالكيلو: Ten pounds a kilo. يعني الكيلو بعشرة جنيه.
ex: How many boxes do you want? | عايز كام صندوق؟
ex: How much is the rice? | الرز بكام؟
ex: I want a few lemons. | عايز كام ليمونة.
ex: I need a little water. | محتاج شوية مية.
ex: We have plenty of fruit. | عندنا فاكهة كتير.
ex: That is enough, thank you. | كده كفاية، شكرا.
q: How ___ boxes do you want? | many ; much ; more
q: How ___ rice do you need? | much ; many ; few
q: How ___ are the tomatoes? (بكام) | much ; many ; long
q: How many ___ do you want? | boxes ; rice ; water
q: How much ___ do you need? | water ; boxes ; lemons
q: I need a few ___. | lemons ; water ; rice
q: I need a little ___. | water ; lemons ; boxes
q: We have ___ of fruit. (كتير كفاية) | plenty ; many ; few
q: I have too ___ boxes. | many ; much ; little
q: He drinks too ___ tea. | much ; many ; few
q: That is ___. (كفاية) | enough ; plenty ; many
q: Ten pounds a ___. (كيلو) | kilo ; bunch ; box
q: The ___ are fresh. (الخيار) | cucumbers ; carrots ; lemons
q: I want a ___ of parsley. (حزمة) | bunch ; box ; kilo
q: I want a kilo of ___. (جزر) | carrots ; lemons ; grapes
q: Do you want ___? (ليمون) | lemons ; grapes ; carrots
q: These ___ are sweet. (عنب) | grapes ; lemons ; cabbages
q: The ___ is heavy. (البطيخة) | watermelon ; peach ; parsley
q: I like ___ in my salad. (خس) | lettuce ; mango ; watermelon
q: I put ___ in the soup. (توم) | garlic ; peach ; melon
q: She bought an ___. (باذنجانة) | eggplant ; lemon ; carrot
q: Don't buy that fruit. It is ___. (بايظة) | rotten ; fresh ; ripe
q: These mangoes are ___. (ناضجة) | ripe ; rotten ; wholesale
q: I want ___ fruit. (طازة) | fresh ; rotten ; heavy
q: The ___ brings fruit to the market. (المورّد) | supplier ; quantity ; stock
q: We buy ___. (جملة) | wholesale ; supplier ; stock
q: The ___ is big. (الكمية) | quantity ; supplier ; crate
q: We need more ___. (مخزون) | stock ; box ; crate
q: Put the fruit in a ___. (قفص) | crate ; pepper ; melon
q: How ___ is the box? (تقيل) | heavy ; heavily ; weight
q: I eat a ___ every day. (خوخة) | peach ; carrot ; lemon
@sentences
How much are the tomatoes? | الطماطم بكام؟
Ten pounds a kilo. | عشرة جنيه الكيلو.
How many boxes do you want? | عايز كام صندوق؟
I want a few boxes of cucumbers. | عايز كام صندوق خيار.
I need a little parsley. | محتاج شوية بقدونس.
I want a bunch of parsley. | عايز حزمة بقدونس.
The lemons are ripe and cheap. | الليمون ناضج ورخيص.
The strawberries are fresh. | الفراولة طازة.
The grapes are not ripe. | العنب مش ناضج.
Please don't give me rotten fruit. | من فضلك متدّينيش فاكهة بايظة.
I sell only fresh fruit. | أنا ببيع فاكهة طازة بس.
We have plenty of carrots. | عندنا جزر كتير.
This watermelon is very heavy. | البطيخة دي تقيلة جدا.
I like lettuce and cucumber in my salad. | بحب الخس والخيار في السلطة.
I put garlic in the soup. | بحط توم في الشوربة.
Do you want pepper? | عايز فلفل؟
She bought an eggplant and a cabbage. | هي اشترت باذنجانة وكرنبة.
Spinach is good for you. | السبانخ كويسة ليك.
I eat a peach every day. | باكل خوخة كل يوم.
I like mango very much. | بحب المانجو جدا.
We sell fruit in wholesale boxes. | بنبيع فاكهة في صناديق جملة.
Put the fruit in a crate. | حط الفاكهة في قفص.
The supplier brings the fruit at six. | المورّد بيجيب الفاكهة الساعة ستة.
What is the quantity? | الكمية كام؟
We need more stock. | محتاجين مخزون أكتر.
That is enough, thank you. | كده كفاية، شكرا.
I have too many boxes. | عندي صناديق كتير أوي.
Can you deliver it tomorrow morning? | ممكن توصّله بكرة الصبح؟
How much is everything? | الحساب كله كام؟
I will pay cash. | هدفع كاش.
@chat في سوق الخضار
Good morning. What do you need? | I need vegetables for my restaurant. ; I need vegetable for my restaurant. ; I am need vegetables restaurant.
How many kilos of tomatoes? | Twenty kilos, please. ; Twenty how many, please. ; Twenty much, please.
Do you want cucumbers too? | Yes, a few boxes. ; Yes, a few water. ; Yes, a little boxes.
How much parsley? | A little, please. ; A few, please parsleys. ; A little boxes, please.
Are they fresh? | Yes, they are very fresh. ; Yes, they is very fresh. ; Yes, they very fresh are.
How much is everything? | Four hundred pounds. ; Four hundred pound is. ; Four hundred many.
@chat الجودة
Look at these grapes. | They are not ripe. ; They is not ripe. ; They are not ripes.
Don't give me rotten fruit. | Never! I sell only fresh fruit. ; Never! I selling only fresh fruit. ; Never! I sells only fresh fruit.
How much is this watermelon? | Fifty pounds. It is very heavy. ; Fifty pounds. It are very heavy. ; Fifty pound. It is very heavily.
Do you have mangoes? | Yes, we have plenty. ; Yes, we have plenty of. ; Yes, we have many plenty.
Are they ripe? | Yes, they are ripe and sweet. ; Yes, they is ripe and sweet. ; Yes, they ripe and sweet are.
I will take five kilos. | Good. Is that enough? ; Good. Is that enoughs? ; Good. Are that enough?
@chat التسليم
Can you deliver tomorrow? | Yes, my driver will bring it at seven. ; Yes, my driver bring it at seven will. ; Yes, my driver brings will it.
How many boxes will you bring? | I will bring ten boxes. ; I will bring ten box. ; I bring will ten boxes.
Is there too much? | No, it is enough. ; No, it are enough. ; No, it enough is.
Can I pay later? | Yes, you can pay cash tomorrow. ; Yes, you can pays cash tomorrow. ; Yes, you pay can cash tomorrow.
What about stock for next week? | We have plenty of stock. ; We have plenty stock of. ; We has plenty of stock.
Thank you! | See you tomorrow! ; See you tomorrows! ; I see you tomorrow am!
@pairs
lemon | melon
pepper | paper
peach | beach
grape | great
crate | create
fresh | flash
@mission
اتخيل إنك بتشتري خضار وفاكهة من السوق. اكتب 5 جمل: How much are the ...? How many ... do you want? I want a few ... وبعدين اقراهم بصوت عالي.
`);
