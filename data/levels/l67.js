import { lv } from '../lv.js';

export default lv(67, 'البيع والشراء 1', 'تعرض بضاعتك وتوصف جودتها وسعرها وطريقة التوصيل', `
@words
special offer | عرض خاص | 🎁
bulk | بالجملة | 📦
pack | يعبّي | 🧺
weigh | يوزن | ⚖️
scale | ميزان | 🪙
grade | درجة / جودة | 🥇
organic | عضوي | 🌱
imported | مستورد | 🚢
import | يستورد | ⬇️
export | يصدّر | ⬆️
in season | في موسمه | 🍅
harvest | حصاد | 🌾
grower | مزارع | 🧑‍🌾
branch | فرع | 🏬
truck | عربية نقل | 🚚
cold storage | تخزين مبرّد | 🧊
price list | قائمة الأسعار | 📋
catalogue | كتالوج | 📘
variety | تشكيلة | 🎨
select | يختار | 👆
juicy | عصيري | 🧃
unripe | لسه أخضر | 🍏
firm | متماسك | 🪨
soft | طري | 🧸
damaged | تالف | 💥
spoiled | فاسد | 🤢
label | ملصق | 🏷️
per kilo | للكيلو | ⚖️
negotiable | قابل للتفاوض | 🤝
thick | سميك | 📏
@dialogue
Ali: Welcome to our branch, Mr. Hassan. Please look at our price list. | أهلا بيك في فرعنا يا أستاذ حسن. اتفضل بص على قائمة الأسعار.
Hassan: Thank you. What varieties of tomatoes do you have? | شكرا. إيه تشكيلة الطماطم عندكم؟
Ali: We have local tomatoes and imported ones. | عندنا طماطم محلية ومستوردة.
Hassan: Which one is better? | أنهي أحسن؟
Ali: The local ones are first grade. They are fresh, firm and very juicy. | المحلية درجة أولى. طازة ومتماسكة وعصيرية جدا.
Hassan: Are they in season? | هي في موسمها؟
Ali: Yes, the harvest is now. That is why the price is good. | أيوه، الحصاد دلوقتي. علشان كده السعر كويس.
Hassan: How much is it per kilo? | بكام الكيلو؟
Ali: Ten pounds per kilo, and the price is negotiable for bulk orders. | عشرة جنيه للكيلو، والسعر قابل للتفاوض للطلبات بالجملة.
Hassan: Do you have organic vegetables too? | عندكم خضار عضوي كمان؟
Ali: Yes, from a small grower. Please select what you like. | أيوه، من مزارع صغير. اتفضل اختار اللي يعجبك.
Hassan: These ones are soft. I want the firm ones. | دول طريين. أنا عايز المتماسكين.
Ali: No problem. We will weigh them on the scale and pack them. | مفيش مشكلة. هنوزنهم على الميزان ونعبّيهم.
Hassan: How do you keep them fresh? | بتخلوها طازة إزاي؟
Ali: We use cold storage, and our truck is cold too. | بنستخدم تخزين مبرّد، والعربية بتاعتنا مبرّدة كمان.
Hassan: And if some are damaged? | ولو بعضها تالف؟
Ali: I will change them. We never send spoiled goods. | هغيّرها. عمرنا ما بنبعت بضاعة فاسدة.
Hassan: Good. I will take a special offer for ten kilos of everything. | كويس. هاخد عرض خاص عشرة كيلو من كل حاجة.
@dq
حسن بيبص على إيه؟ | قائمة الأسعار ; الكتالوج ; العقد
أنهي طماطم أحسن؟ | المحلية ; المستوردة ; العضوية
ليه السعر كويس؟ | لأن الحصاد دلوقتي ; لأنها قديمة ; لأنها صغيرة
السعر للكيلو كام؟ | عشرة جنيه ; خمسة عشر ; سبعة جنيه
حسن عايز الطماطم إزاي؟ | متماسكة ; طرية ; خضرا
علي بيحافظ على الخضار إزاي؟ | تخزين مبرّد وعربية مبرّدة ; ثلج ; بسرعة
لو فيه حاجة تالفة علي هيعمل إيه؟ | يغيّرها ; يرجّع الفلوس ; مفيش
@grammar
title: عرض البضاعة: We have ... / I can offer you ... / It is ... per kilo
= We have + نوع: We have local tomatoes and imported ones. (ones بدل الاسم)
= I can offer you + حاجة: I can offer you a special price. وWe can deliver + وقت: We can deliver tomorrow.
= السعر: ten pounds per kilo = ten pounds a kilo = للكيلو. وHow much is it per kilo?
= وصف الجودة بصفات: fresh, firm, juicy, soft, ripe, unripe, damaged, spoiled. وfirst grade (درجة أولى).
= which one / which ones للاختيار: Which one is better? / Which ones do you want? (أنهي واحد / أنهي مجموعة)
= الأمر بأدب: Please select what you like. / Please weigh them. (من فضلك)
ex: We have local tomatoes and imported ones. | عندنا طماطم محلية ومستوردة.
ex: I can offer you a special price. | أقدر أعرض عليك سعر خاص.
ex: It is ten pounds per kilo. | بعشرة جنيه للكيلو.
ex: These are first grade. | دول درجة أولى.
ex: Which one is better? | أنهي أحسن؟
ex: Please select what you like. | اختار اللي يعجبك.
q: We have local tomatoes and imported ___. | ones ; one ; it
q: I can ___ you a special price. (أعرض) | offer ; offers ; offered
q: We can ___ tomorrow. (نوصّل) | deliver ; delivers ; delivering
q: It is ten pounds ___ kilo. (للكيلو) | per ; for ; in
q: ___ is better, this one or that one? (أنهي) | Which ; What ; Who
q: ___ ones do you want? | Which ; What ; Where
q: Please ___ what you like. (اختار) | select ; selects ; selecting
q: These are first ___. (درجة) | grade ; scale ; label
q: The tomatoes are ___ and fresh. (متماسكة) | firm ; spoiled ; unripe
q: The oranges are very ___. (عصيرية) | juicy ; damaged ; thick
q: These bananas are ___. (لسه خضرا) | unripe ; ripe ; spoiled
q: This fruit is ___. (طري) | soft ; firm ; thick
q: This box is ___. (تالف) | damaged ; juicy ; negotiable
q: This milk is ___. (فاسد) | spoiled ; juicy ; organic
q: The price is ___. (قابل للتفاوض) | negotiable ; imported ; firm
q: Please ___ the tomatoes. (وزّن) | weigh ; weighs ; weighing
q: Put them on the ___. (الميزان) | scale ; label ; branch
q: Please ___ them in boxes. (عبّي) | pack ; packs ; packing
q: This is a ___ offer. (عرض خاص) | special ; branch ; thick
q: We sell in ___. (بالجملة) | bulk ; scale ; season
q: Tomatoes are ___ now. (في موسمها) | in season ; unripe ; imported
q: The ___ is in June. (الحصاد) | harvest ; label ; variety
q: This fruit is ___. (مستورد) | imported ; local ; fresh
q: We ___ fruit from Paris. (نستورد) | import ; export ; select
q: We ___ oranges to Dubai. (نصدّر) | export ; import ; weigh
q: He is a small ___. (مزارع) | grower ; branch ; truck
q: We have a new ___ in Alexandria. (فرع) | branch ; label ; scale
q: The ___ is cold. (عربية النقل) | truck ; price list ; scale
q: We use cold ___. (تخزين) | storage ; truck ; grade
q: Please read the ___ on the box. (الملصق) | label ; scale ; harvest
q: We have a wide ___ of fruit. (تشكيلة) | variety ; catalogue ; season
q: Look at our ___. (الكتالوج) | catalogue ; variety ; harvest
q: Please look at the ___. (قائمة الأسعار) | price list ; scale ; grower
@sentences
Welcome to our branch. | أهلا بيك في فرعنا.
Please look at our price list. | اتفضل بص على قائمة الأسعار.
What varieties of tomatoes do you have? | إيه تشكيلة الطماطم عندكم؟
We have local tomatoes and imported ones. | عندنا طماطم محلية ومستوردة.
Which one is better? | أنهي أحسن؟
The local ones are first grade. | المحلية درجة أولى.
They are fresh, firm and very juicy. | طازة ومتماسكة وعصيرية جدا.
Are they in season? | هي في موسمها؟
The harvest is now. | الحصاد دلوقتي.
How much is it per kilo? | بكام الكيلو؟
It is ten pounds per kilo. | بعشرة جنيه للكيلو.
The price is negotiable for bulk orders. | السعر قابل للتفاوض للطلبات بالجملة.
We have organic vegetables too. | عندنا خضار عضوي كمان.
They are from a small grower. | هم من مزارع صغير.
Please select what you like. | اختار اللي يعجبك.
These ones are soft. | دول طريين.
I want the firm ones. | عايز المتماسكين.
We will weigh them on the scale. | هنوزنهم على الميزان.
We will pack them in boxes. | هنعبّيهم في صناديق.
We use cold storage. | بنستخدم تخزين مبرّد.
Our truck is cold too. | العربية بتاعتنا مبرّدة كمان.
Some of them are damaged. | بعضهم تالف.
We never send spoiled goods. | عمرنا ما بنبعت بضاعة فاسدة.
I will change them. | هغيّرهم.
These bananas are unripe. | الموز ده لسه أخضر.
Read the label on the box. | اقرأ الملصق على الصندوق.
We import fruit and export oranges. | بنستورد فاكهة وبنصدّر برتقال.
I can offer you a special offer. | أقدر أعرض عليك عرض خاص.
I will take ten kilos of everything. | هاخد عشرة كيلو من كل حاجة.
Look at our catalogue. | بص على الكتالوج بتاعنا.
@chat عرض البضاعة
What varieties do you have? | We have local and imported ones. ; We have local and imported one. ; We has local and imported ones.
Which one is better? | The local ones are first grade. ; The local one are first grade. ; The local ones is first grade.
Are they fresh? | Yes, they are fresh and juicy. ; Yes, they is fresh and juicy. ; Yes, they are fresh and juice.
How much is it per kilo? | Ten pounds per kilo. ; Ten pound per kilo. ; Ten pounds for kilo.
Is the price negotiable? | Yes, for bulk orders. ; Yes, for bulks orders. ; Yes, to bulk orders.
Good. I will take ten kilos. | I will weigh them and pack them. ; I will weighs them and pack them. ; I will weigh them and packing them.
@chat جودة الخضار
Are these in season? | Yes, the harvest is now. ; Yes, the harvest are now. ; Yes, the harvests is now.
These ones are soft. | I will change them. ; I will changing them. ; I will changes them.
I want the firm ones. | Please select what you like. ; Please selects what you like. ; Please select what you likes.
Are there any damaged ones? | No, we never send spoiled goods. ; No, we never sends spoiled goods. ; No, we not never send spoiled goods.
How do you keep them fresh? | We use cold storage. ; We uses cold storage. ; We use cold storages.
Good. | Thank you. ; Thanks you. ; Thank to you.
@chat تعامل مع الفرع
Do you have a branch in Alexandria? | Yes, we have a new branch. ; Yes, we has a new branch. ; Yes, we have new branches a.
Do you import fruit? | Yes, and we export oranges. ; Yes, and we exports oranges. ; Yes, and we export orange.
Can I see your catalogue? | Of course. Here it is. ; Of course. Here is it. ; Of course. Here it are.
Do you have a price list? | Yes, please look at it. ; Yes, please looking at it. ; Yes, please look it.
Can you deliver tomorrow? | Yes, our truck is cold. ; Yes, our trucks is cold. ; Yes, our truck are cold.
Good. I will take a special offer. | Thank you very much. ; Thanks you very much. ; Thank you very.
@pairs
grade | trade
scale | scare
soft | sort
firm | farm
label | table
pack | back
@mission
اكتب 5 جمل تعرض بيها بضاعة (حقيقية أو متخيّلة): We have ... They are first grade. The price is ... per kilo. We can deliver ... واقراهم بصوت عالي.
`);
