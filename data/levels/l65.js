import { lv } from '../lv.js';

export default lv(65, 'لو حصل كذا', 'تتفاوض وتقول لو حصل كذا هيحصل كذا (الشرط الأول)', `
@words
if | لو | ❓
unless | إلا لو | 🚷
might | ممكن / يمكن | 🌗
otherwise | وإلا | ↪️
in case | تحسبا لـ | 🛟
whenever | كل ما | 🔔
as long as | طالما | ⛓️
depend on | يعتمد على | ⚖️
condition | شرط | 📜
negotiate | يتفاوض | 🗣️
increase | يزيد | 📈
reduce | يقلل | 📉
lower | يخفّض | ⬇️
penalty | غرامة | 🚫
guarantee | ضمان | 🛡️
terms | شروط | 📋
in advance | مقدما | ⏩
in time | في الوقت المناسب | ⏰
in stock | متوفر | 📦
out of stock | خلص من المخزن | ❌
minimum | الحد الأدنى | 🔻
maximum | الحد الأقصى | 🔺
at least | على الأقل | ☝️
retail | قطاعي | 🛍️
sample | عينة | 🧪
kilogram | كيلوجرام | ⚖️
ton | طن | 🏋️
place an order | يعمل طلب | 📝
special price | سعر خاص | 🏷️
full price | السعر الكامل | 💲
@dialogue
Ali: Mr. Hassan, I have a special price for you. | أستاذ حسن، عندي سعر خاص ليك.
Hassan: What is the price? | السعر كام؟
Ali: One kilogram of tomatoes is ten pounds. If you order a ton, I will lower the price. | كيلو الطماطم بعشرة جنيه. لو طلبت طن، هخفّض السعر.
Hassan: How much will it be if I order a ton? | هيبقى كام لو طلبت طن؟
Ali: It will be eight pounds per kilogram. | هيبقى تمانية جنيه للكيلو.
Hassan: Is there a minimum order? | فيه حد أدنى للطلب؟
Ali: Yes, at least fifty kilograms. | أيوه، خمسين كيلو على الأقل.
Hassan: If I pay in advance, will you give me a discount? | لو دفعت مقدما، هتديني خصم؟
Ali: Yes. If you pay in advance, I will give you five percent off. | أيوه. لو دفعت مقدما، هديك خمسة في المية خصم.
Hassan: What if the tomatoes are not fresh? | وإيه لو الطماطم مش طازة؟
Ali: I guarantee the quality. If they are not fresh, I will change them. | أنا بضمن الجودة. لو مش طازة، هغيّرها.
Hassan: And if you are late? | ولو اتأخرت؟
Ali: We will deliver in time. Otherwise, we will pay a penalty. | هنوصّل في الميعاد. وإلا هندفع غرامة.
Hassan: Good. Can I have a sample first? | كويس. ممكن آخد عينة الأول؟
Ali: Of course. I will bring it tomorrow. | طبعا. هجيبها بكرة.
Hassan: If the sample is good, I will place an order. | لو العينة كويسة، هعمل طلب.
Ali: Thank you. Those are our terms. | شكرا. دي شروطنا.
@dq
سعر كيلو الطماطم كام؟ | عشرة جنيه ; تمانية ; خمسة عشر
لو طلب طن هيبقى السعر كام؟ | تمانية جنيه ; عشرة ; ستة
الحد الأدنى للطلب كام؟ | خمسين كيلو ; طن ; عشرة كيلو
لو دفع مقدما هياخد إيه؟ | خصم خمسة في المية ; هدية ; عينة
لو الطماطم مش طازة هيحصل إيه؟ | هيغيّرها ; هيرجّع الفلوس ; مفيش
لو علي اتأخر هيحصل إيه؟ | هيدفع غرامة ; هيلغي الطلب ; مفيش
علي هيجيب إيه بكرة؟ | عينة ; فاتورة ; عقد
@grammar
title: الشرط الأول: If + مضارع، will + فعل
= If + present simple, will + فعل: If you order today, we will deliver tomorrow. (لو طلبت النهارده، هنوصّل بكرة)
= الجملة ممكن تبدأ بـ will: We will deliver tomorrow if you order today. (من غير فاصلة)
= unless = if ... not: Unless you pay in advance, we won't send it. (إلا لو دفعت مقدما، مش هنبعته)
= might + فعل = ممكن / احتمال: It might rain. I might be late.
= in case + مضارع = تحسبا لـ: Take a jacket in case it is cold. وotherwise = وإلا: Hurry, otherwise you will be late.
= as long as = طالما: As long as the quality is good, I will buy it. وwhenever = كل ما: Whenever I order, he delivers on time.
ex: If you order today, we will deliver tomorrow. | لو طلبت النهارده، هنوصّل بكرة.
ex: We will deliver tomorrow if you order today. | هنوصّل بكرة لو طلبت النهارده.
ex: Unless you pay, we won't send it. | إلا لو دفعت، مش هنبعته.
ex: It might rain tomorrow. | ممكن تمطر بكرة.
ex: Hurry, otherwise you will be late. | استعجل وإلا هتتأخر.
ex: As long as it is fresh, I will buy it. | طالما طازة، هشتريه.
q: ___ you order today, we will deliver tomorrow. | If ; Unless ; When
q: If I pay in advance, you ___ give me a discount. | will ; are ; do
q: If it rains, I ___ stay home. | will ; am ; do
q: If you ___ today, we will deliver tomorrow. (تطلب) | order ; will order ; ordered
q: If the sample ___ good, I will place an order. (يبقى) | is ; will be ; was
q: If they are late, we ___ pay a penalty. | will ; are ; did
q: We will deliver tomorrow ___ you order today. | if ; unless ; since
q: ___ you pay, we won't send it. (إلا لو) | Unless ; If ; Since
q: Hurry, ___ you will be late. (وإلا) | otherwise ; unless ; in case
q: Take a jacket ___ it is cold. (تحسبا) | in case ; unless ; as long
q: It ___ rain tomorrow. (ممكن) | might ; will not ; do
q: I ___ be late. (ممكن) | might ; am ; do
q: ___ the quality is good, I will buy it. (طالما) | As long as ; Whenever ; Unless
q: ___ I order, he delivers on time. (كل ما) | Whenever ; Unless ; Otherwise
q: It ___ on the price. (يعتمد) | depends ; depend ; depended
q: Let's ___ the price. (نتفاوض) | negotiate ; increase ; guarantee
q: Prices ___ every year. (بتزيد) | increase ; lower ; negotiate
q: Please ___ the price. (قلل) | reduce ; increase ; raise
q: I will ___ the price. (أخفّض) | lower ; raise ; increase
q: We pay a ___ if we are late. (غرامة) | penalty ; sample ; terms
q: There is a one year ___. (ضمان) | guarantee ; penalty ; condition
q: Those are our ___. (شروطنا) | terms ; samples ; tons
q: Please pay in ___. (مقدما) | advance ; time ; stock
q: We will deliver in ___. (في الميعاد) | time ; advance ; stock
q: The tomatoes are in ___. (متوفر) | stock ; time ; case
q: The tomatoes are out of ___. (خلصت) | stock ; time ; order
q: The ___ order is fifty kilograms. (الحد الأدنى) | minimum ; maximum ; retail
q: The ___ is two tons. (الحد الأقصى) | maximum ; minimum ; sample
q: We need ___ ten kilograms. (على الأقل) | at least ; in case ; as long
q: This is a ___ price. (قطاعي) | retail ; special ; full
q: Can I have a ___ first? (عينة) | sample ; ton ; terms
@sentences
I have a special price for you. | عندي سعر خاص ليك.
One kilogram is ten pounds. | الكيلو بعشرة جنيه.
If you order a ton, I will lower the price. | لو طلبت طن، هخفّض السعر.
It will be eight pounds per kilogram. | هيبقى تمانية جنيه للكيلو.
Is there a minimum order? | فيه حد أدنى للطلب؟
The minimum is fifty kilograms. | الحد الأدنى خمسين كيلو.
The maximum is two tons. | الحد الأقصى طنين.
If I pay in advance, will you give me a discount? | لو دفعت مقدما، هتديني خصم؟
If you pay in advance, I will give you five percent off. | لو دفعت مقدما، هديك خصم خمسة في المية.
I guarantee the quality. | أنا بضمن الجودة.
If they are not fresh, I will change them. | لو مش طازة، هغيّرها.
We will deliver in time. | هنوصّل في الميعاد.
Otherwise, we will pay a penalty. | وإلا هندفع غرامة.
Can I have a sample first? | ممكن آخد عينة الأول؟
If the sample is good, I will place an order. | لو العينة كويسة، هعمل طلب.
Those are our terms. | دي شروطنا.
Unless you pay, we won't send it. | إلا لو دفعت، مش هنبعته.
It might rain tomorrow. | ممكن تمطر بكرة.
Take a jacket in case it is cold. | خد جاكيت تحسبا لو البرد.
Hurry, otherwise you will be late. | استعجل وإلا هتتأخر.
As long as the quality is good, I will buy it. | طالما الجودة كويسة، هشتريه.
Whenever I order, he delivers on time. | كل ما أطلب، بيوصّل في الميعاد.
It depends on the price. | ده بيعتمد على السعر.
Let's negotiate the price. | يلا نتفاوض على السعر.
The prices increase every year. | الأسعار بتزيد كل سنة.
We want to reduce the cost. | عايزين نقلل التكلفة.
This is a retail price. | ده سعر قطاعي.
This is the full price. | ده السعر الكامل.
The tomatoes are in stock. | الطماطم متوفرة.
The potatoes are out of stock. | البطاطس خلصت.
@chat تفاوض على السعر
What is your price? | One kilogram is ten pounds. ; One kilogram are ten pounds. ; One kilograms is ten pounds.
If I order a ton, what will the price be? | I will lower it to eight pounds. ; I lower it to eight pounds. ; I will lowering it to eight pounds.
Is there a minimum order? | Yes, at least fifty kilograms. ; Yes, at least fifty kilogram. ; Yes, at last fifty kilograms.
If I pay in advance, will you give me a discount? | Yes, five percent off. ; Yes, five percents off. ; Yes, five percent of.
What if the goods are not fresh? | I will change them. ; I changed them. ; I will changing them.
Good. Can I have a sample first? | Of course. I will bring it tomorrow. ; Of course. I will brings it tomorrow. ; Of course. I bring will it tomorrow.
@chat لو حصل كذا
If it rains tomorrow, what will you do? | I will stay at home. ; I stay will at home. ; I will stays at home.
If you are free, will you come? | Yes, I will come. ; Yes, I come will. ; Yes, I will comes.
What if you are late? | Hurry, otherwise I will be late. ; Hurry, other I will be late. ; Hurry, otherwise I be late.
Do you have a jacket? | Yes, in case it is cold. ; Yes, in case it will cold. ; Yes, in cases it is cold.
Will you buy it? | As long as it is fresh. ; As long it is fresh. ; As long as it fresh.
That is a good plan. | Thank you. ; Thanks you. ; Thank you very.
@chat البضاعة
Are the tomatoes in stock? | Yes, they are in stock. ; Yes, they are in stocks. ; Yes, they is in stock.
What about the potatoes? | They are out of stock. ; They are out stock. ; They is out of stock.
When will they be in stock? | They might be in stock tomorrow. ; They might in stock tomorrow. ; They might are in stock tomorrow.
Will you deliver in time? | Yes, we will deliver in time. ; Yes, we will delivers in time. ; Yes, we deliver will in time.
Unless I pay, will you send them? | No, we won't send them. ; No, we don't will send them. ; No, we not will send them.
Those are our terms. | I understand. ; I understanding. ; I understands.
@pairs
if | of
might | night
tons | tones
lower | lover
terms | turns
sample | simple
@mission
اكتب 5 جمل شرطية عن شغلك أو حياتك: If I order ..., I will ... Unless ..., ... Whenever ..., ... As long as ..., ... Hurry, otherwise ... واقراهم بصوت عالي.
`);
