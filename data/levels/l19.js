import { lv } from '../lv.js';

export default lv(19, 'المطعم والطلبات', 'تطلب أكل بأدب وتدفع الحساب', `
@words
menu | منيو | 📋
waiter | جرسون | 🧑‍🍳
would | (بأدب) would like = أحب | 🙏
bill | حساب / فاتورة | 🧾
soup | شوربة | 🍲
salad | سلطة | 🥗
sandwich | ساندويتش | 🥪
pizza | بيتزا | 🍕
pasta | مكرونة | 🍝
steak | ستيك | 🥩
fries | بطاطس مقلية | 🍟
sauce | صلصة | 🥫
dessert | تحلية | 🍰
cake | كيك | 🎂
ice cream | آيس كريم | 🍦
cup | كوباية (فنجان) | ☕
glass | كوباية (زجاج) | 🥛
plate | طبق | 🍽️
spoon | معلقة | 🥄
fork | شوكة | 🍴
knife | سكينة | 🔪
breakfast | فطار | 🥞
lunch | غدا | 🥘
dinner | عشا | 🍽️
delicious | لذيذ | 😋
else | تاني / غير كده | 🙋
sweet | حلو (سكر) | 🍬
spicy | حرّاق | 🌶️
serve | يقدّم | 🛎️
burger | برجر | 🍔
@dialogue
Waiter: Good evening! A table for two? | مساء الخير! ترابيزة لاتنين؟
Ali: Yes, please. Can I have the menu? | أيوه من فضلك. ممكن المنيو؟
Waiter: Here you are. What would you like? | اتفضل. تحب تاخد إيه؟
Ali: I would like a soup and a salad. | عايز شوربة وسلطة.
Sara: I would like chicken and rice. | وأنا عايزة فراخ ورز.
Waiter: Anything else? Something to drink? | أي حاجة تانية؟ حاجة تشربوها؟
Ali: A glass of water and a cup of tea. | كوباية مية وكوباية شاي.
Sara: Juice for me, please. | عصير ليا من فضلك.
Waiter: Wait, please. The food is coming. | استنوا من فضلكم. الأكل جاي.
Ali: Excuse me, can I have a spoon? | لو سمحت، ممكن معلقة؟
Waiter: Yes, here you are. | أيوه، اتفضل.
Sara: The chicken is delicious! | الفراخ لذيذة!
Ali: The soup is hot and spicy. | الشوربة سخنة وحرّاقة.
Waiter: Do you want dessert? | تحبوا تحلية؟
Sara: Yes, I would like ice cream. | أيوه، عايزة آيس كريم.
Ali: Can I have the bill, please? | ممكن الحساب من فضلك؟
@dq
علي وسارة عايزين ترابيزة لكام واحد؟ | اتنين ; تلاتة ; واحد
علي طلب إيه؟ | شوربة وسلطة ; فراخ ورز ; ستيك
سارة طلبت إيه؟ | فراخ ورز ; شوربة ; سلطة
سارة عايزة تشرب إيه؟ | عصير ; شاي ; مية
علي طلب إيه كمان؟ | معلقة ; شوكة ; سكينة
الشوربة عاملة إزاي؟ | سخنة وحرّاقة ; باردة ; حلوة
سارة طلبت إيه للتحلية؟ | آيس كريم ; كيك ; مفيش
@grammar
title: would like: الطلب بأدب
= I would like ... معناها "أنا عايز ..." بأدب: I would like a soup. وwant أخف وأقل أدب.
= السؤال: What would you like? والطلب: Can I have the menu, please?
= would like بتيجي بنفس الشكل مع الكل ومن غير s: She would like a salad.
= بنعد المشروبات والأكل بالوعاء: a cup of tea و a glass of water و a piece of cake.
= Anything else? معناها "أي حاجة تانية؟" والرد: No, that is all.
= الوجبات: breakfast و lunch و dinner، وبنقول at مع الميعاد: Lunch is at two.
ex: I would like a soup. | عايز شوربة.
ex: What would you like? | تحب تاخد إيه؟
ex: She would like a salad. | هي عايزة سلطة.
ex: A cup of tea, please. | كوباية شاي من فضلك.
ex: Can I have the bill, please? | ممكن الحساب من فضلك؟
ex: Anything else? | أي حاجة تانية؟
q: I ___ like a soup. | would ; wants ; am
q: She ___ like a salad. | would ; woulds ; is
q: What ___ you like? (تحب تاخد) | would ; does ; is
q: They would ___ two pizzas. | like ; likes ; liking
q: We would like ___ pizzas. (اتنين) | two ; second ; much
q: ___ I have the menu, please? | Can ; Do ; Am
q: ___ I have the bill? | Can ; Does ; Is
q: A ___ of tea, please. (كوباية) | cup ; piece ; kilo
q: A ___ of water, please. (كوباية زجاج) | glass ; kilo ; knife
q: A ___ of cake, please. (حتة) | piece ; cup ; glass
q: I eat soup with a ___. (معلقة) | spoon ; knife ; plate
q: I eat chicken with a ___ and a knife. (شوكة) | fork ; spoon ; cup
q: The ___ is clean. (الطبق) | plate ; menu ; bill
q: Can I have the ___? (المنيو) | menu ; bill ; waiter
q: Can I have the ___? (الحساب) | bill ; menu ; waiter
q: The ___ brings the food. (الجرسون) | waiter ; plate ; dinner
q: I eat ___ at seven. (فطار) | breakfast ; dinner ; menu
q: We eat ___ at two. (غدا) | lunch ; breakfast ; dinner
q: ___ is at eight in the evening. (عشا) | Dinner ; Breakfast ; Lunch
q: The food is ___. (لذيذ) | delicious ; hungry ; full
q: The soup is ___. (حرّاق) | spicy ; sweet ; cold
q: The cake is ___. (حلو بالسكر) | sweet ; spicy ; hot
q: I am ___. (شبعان) | full ; hungry ; thirsty
q: I am ___. (جعان) | hungry ; full ; spicy
q: Anything ___? (تانية) | else ; other ; another
q: No, that is ___. (كده بس) | all ; every ; each
q: I want ice cream for ___. (تحلية) | dessert ; breakfast ; dinner
q: I would like ___ and rice. (فراخ) | chicken ; pizza ; cake
q: I would like a ___ with fries. (ستيك) | steak ; cup ; spoon
q: The waiter ___ the food. (بيقدّم) | serves ; serve ; serving
q: Wait, please. The food is ___. (جاي) | coming ; come ; comes
@sentences
A table for two, please. | ترابيزة لاتنين من فضلك.
Can I have the menu, please? | ممكن المنيو من فضلك؟
What would you like? | تحب تاخد إيه؟
I would like a soup. | عايز شوربة.
I would like chicken and rice. | عايز فراخ ورز.
She would like a salad. | هي عايزة سلطة.
We would like two pizzas. | عايزين اتنين بيتزا.
Do you have sandwiches? | عندكم ساندويتشات؟
I want a burger with fries. | عايز برجر مع بطاطس مقلية.
The steak is delicious. | الستيك لذيذ.
The soup is hot. | الشوربة سخنة.
The food is spicy. | الأكل حرّاق.
The cake is sweet. | الكيك حلو.
I want a cup of tea. | عايز كوباية شاي.
A glass of water, please. | كوباية مية من فضلك.
Can I have a spoon? | ممكن معلقة؟
I need a fork and a knife. | محتاج شوكة وسكينة.
The plate is clean. | الطبق نضيف.
I eat breakfast at seven. | باكل الفطار الساعة سبعة.
We eat lunch at two. | بناكل الغدا الساعة اتنين.
Dinner is at eight. | العشا الساعة تمانية.
Anything else? | أي حاجة تانية؟
No, that is all, thank you. | لأ، كده بس، شكرا.
Can I have the bill, please? | ممكن الحساب من فضلك؟
How much is the bill? | الحساب كام؟
Wait, please. The food is coming. | استنى من فضلك. الأكل جاي.
The waiter serves the food. | الجرسون بيقدّم الأكل.
The waiter brings the menu. | الجرسون بيجيب المنيو.
I am full. | أنا شبعان.
I want ice cream for dessert. | عايز آيس كريم للتحلية.
@chat في المطعم
Good evening! A table for two? | Yes, please. ; Yes, I am please. ; Yes, two am I.
Here is the menu. What would you like? | I would like a soup, please. ; I would likes a soup, please. ; I am a soup, please.
Anything else? | A salad, please. ; A salad am I. ; I am a salad please.
Something to drink? | A glass of water, please. ; A glass water of, please. ; I am glass of water.
Here is your food. | Thank you. It is delicious. ; Thank you. It are delicious. ; Thank I. It delicious am.
Do you want dessert? | Yes, I would like ice cream. ; Yes, I would likes ice cream. ; Yes, I am ice cream.
@chat الحساب
Do you like the food? | Yes, it is very good. ; Yes, it are very good. ; Yes, I am good.
Anything else? | No, that is all, thank you. ; No, that are all, thank you. ; No, I am all.
Can I help you? | Can I have the bill, please? ; Can I has the bill, please? ; I am the bill, please.
Here is the bill. It is two hundred pounds. | That is a lot of money. ; That are a lot of money. ; That I am money.
Do you want to pay by card? | Yes, by card, please. ; Yes, on card, please. ; Yes, I am card.
Thank you. Goodbye! | Goodbye! ; Hello! ; Yes, I am goodbye.
@chat الفطار
What do you eat for breakfast? | I eat eggs and bread. ; I eats eggs and bread. ; I am eggs bread.
Do you drink tea or coffee? | I drink tea with milk. ; I drinks tea with milk. ; I am tea milk.
What time do you eat lunch? | I eat lunch at two. ; I eats lunch at two. ; I am lunch two.
What do you eat for dinner? | I eat chicken and salad. ; I eats chicken and salad. ; I am chicken salad.
Do you like spicy food? | Yes, I like spicy food. ; Yes, I likes spicy food. ; Yes, I am spicy food.
And sweet food? | Yes, I like cake. ; Yes, I likes cake. ; Yes, I am cake.
@pairs
soup | soap
cup | cap
glass | grass
plate | plane
bill | bell
sweet | sweat
@mission
اكتب أوردر ليك ولصاحبك في مطعم بالإنجليزي (5 جمل): I would like ... She would like ... وبعدين اقراه بصوت عالي كأنك بتطلب من الجرسون.
`);
