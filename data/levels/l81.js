import { lv } from '../lv.js';

export default lv(81, 'المبني للمجهول ١', 'تقول إن حاجة اتعملت من غير ما تقول مين عملها: is made / was grown / are packed', `
@words
product | منتج | 📦
produce | ينتج | 🏭
plant | يزرع | 🌱
crop | محصول | 🌾
soil | تربة | 🟫
greenhouse | صوبة زراعية | 🏡
seed | بذرة | 🌰
fertilizer | سماد | 🧪
irrigation | ري | 💧
warehouse | مخزن كبير | 🏬
shipment | شحنة | 🚚
transport | ينقل | 🚛
load | يحمّل | ⬆️
unload | يفرّغ | ⬇️
route | مسار / طريق | 🗺️
port | ميناء | ⚓
ship | سفينة / يشحن | 🚢
border | حدود | 🛂
permit | تصريح | 📜
certificate | شهادة | 🎖️
regulation | لائحة تنظيمية | 📘
hygiene | نظافة صحية | 🧼
shelf | رف | 🗄️
frozen | مجمّد | 🧊
thrown | مرمي | 🗑️
bottle | زجاجة | 🍼
jar | برطمان | 🫙
grown | مزروع | 🌿
process | عملية | ⚙️
control | رقابة | 🎛️
@dialogue
Mona: Hassan, this farm is very big. How are the crops grown? | يا حسن، المزرعة دي كبيرة جدا. المحاصيل بتتزرع إزاي؟
Hassan: The seeds are planted in good soil in October. | البذور بتتزرع في تربة كويسة في أكتوبر.
Mona: And the water? | والمية؟
Hassan: Irrigation is done every morning. Fertilizer is added once a week. | الري بيتعمل كل صباح. السماد بيتضاف مرة في الأسبوع.
Mona: Are the tomatoes grown in a greenhouse? | الطماطم بتتزرع في صوبة؟
Hassan: Yes. They were planted last month and they are checked every day. | أيوه. اتزرعت الشهر اللي فات وبتتفحص كل يوم.
Mona: What about the quality control process? | وإيه عن عملية رقابة الجودة؟
Hassan: Every box is inspected. Bad fruit is thrown away. | كل صندوق بيتفحص. الفاكهة الوحشة بتترمي.
Mona: Where is the fruit packed? | الفاكهة بتتعبّى فين؟
Hassan: It is packed in the warehouse, and it is kept cold on a shelf. | بتتعبّى في المخزن، وبتتحفظ باردة على رف.
Mona: How is the shipment sent to the port? | الشحنة بتتبعت للميناء إزاي؟
Hassan: It is loaded on a truck and transported along a route. | بتتحمّل على عربية وبتتنقل في مسار معين.
Mona: Was the certificate given to you? | الشهادة اتدّتلك؟
Hassan: Yes, it was given last year. A permit is needed at the border. | أيوه، اتدّتلي السنة اللي فاتت. التصريح مطلوب عند الحدود.
Mona: Hygiene is very important. Are the boxes washed? | النظافة مهمة جدا. الصناديق بتتغسل؟
Hassan: Yes, all the boxes are washed and dried. | أيوه، كل الصناديق بتتغسل وبتتنشف.
Mona: I am happy. Are frozen goods made here? | أنا مبسوطة. البضاعة المجمّدة بتتعمل هنا؟
@dq
المحاصيل بتتزرع في إيه؟ | تربة كويسة ; مية بس ; رمل
الري بيتعمل إمتى؟ | كل صباح ; كل شهر ; كل سنة
السماد بيتضاف كام مرة؟ | مرة في الأسبوع ; كل يوم ; مرة في السنة
الفاكهة الوحشة بيحصلها إيه؟ | بتترمي ; بتتباع ; بتتاكل
الفاكهة بتتحفظ فين؟ | في المخزن على رف ; في البيت ; في العربية
إيه المطلوب عند الحدود؟ | تصريح ; بطاقة ; فلوس
الصناديق بيحصلها إيه؟ | بتتغسل وبتتنشف ; بتتحرق ; بتتباع
@grammar
title: المبني للمجهول (١): is / are / was / were + الفعل التالت
= الشكل: be + الفعل التالت (past participle). The fruit is packed. The boxes are washed.
= الحاضر: is / are + الفعل التالت: Irrigation is done every morning. The boxes are inspected.
= الماضي: was / were + الفعل التالت: The seeds were planted last month. The certificate was given last year.
= السلبي: is not / are not / was not: The fruit is not frozen. The boxes were not washed.
= السؤال: Is the fruit packed? Are the boxes washed? Was it sent?
= by + الفاعل لو مهم: The fruit is picked by the workers. ولو مش مهم نسيبه.
ex: The fruit is packed in the warehouse. | الفاكهة بتتعبّى في المخزن.
ex: The boxes are washed every day. | الصناديق بتتغسل كل يوم.
ex: The seeds were planted last month. | البذور اتزرعت الشهر اللي فات.
ex: The certificate was given last year. | الشهادة اتدّتلك السنة اللي فاتت.
ex: Is the fruit packed here? | الفاكهة بتتعبّى هنا؟
ex: The fruit is picked by the workers. | الفاكهة بيقطفها العمال.
q: The fruit ___ in the warehouse. | is packed ; packs ; is packing
q: The boxes ___ every day. | are washed ; wash ; is washed
q: The seeds ___ last month. | were planted ; are planted ; planted
q: The certificate ___ last year. | was given ; is given ; gave
q: Irrigation ___ every morning. | is done ; does ; is doing
q: Fertilizer ___ once a week. | is added ; adds ; are added
q: Bad fruit ___ away. | is thrown ; throws ; is throw
q: Every box ___. | is inspected ; inspects ; are inspected
q: The fruit ___ on a shelf. | is kept ; keeps ; are kept
q: The shipment ___ to the port. | is sent ; sends ; are sent
q: The goods ___ on a truck. | are loaded ; loads ; is load
q: ___ the boxes washed? | Are ; Is ; Do
q: ___ the fruit packed here? | Is ; Are ; Does
q: ___ it sent yesterday? | Was ; Were ; Did
q: The fruit is ___ frozen. (مش) | not ; no ; don't
q: The boxes ___ not washed. | were ; was ; did
q: The permit ___ needed at the border. | is ; are ; do
q: The tomatoes ___ in a greenhouse. | are grown ; grows ; is grown
q: The crops ___ by the farmers. | are grown ; grow ; is grow
q: The fruit is picked ___ the workers. | by ; from ; with
q: The goods are ___ along a route. (بتتنقل) | transported ; transport ; transports
q: The goods are ___ on the truck. (بتتحمّل) | loaded ; loads ; load
q: The truck is ___ at the port. (بيتفرّغ) | unloaded ; unload ; unloads
q: Frozen goods ___ in the fridge. | are kept ; keeps ; keep
q: The ___ is checked every day. (الشحنة) | shipment ; soil ; jar
q: The ___ is very good. (التربة) | soil ; tractor ; border
q: Water for the crops is ___ by irrigation. (بتتعمل) | made ; make ; making
q: A ___ is needed at the border. (تصريح) | permit ; shelf ; bottle
q: The jars are ___ with water. (بتتغسل) | washed ; wash ; washes
q: The fruit is stored ___ a cold room. | in ; at ; by
@sentences
How are the crops grown? | المحاصيل بتتزرع إزاي؟
The seeds are planted in good soil. | البذور بتتزرع في تربة كويسة.
Irrigation is done every morning. | الري بيتعمل كل صباح.
Fertilizer is added once a week. | السماد بيتضاف مرة في الأسبوع.
The tomatoes are grown in a greenhouse. | الطماطم بتتزرع في صوبة.
They were planted last month. | اتزرعت الشهر اللي فات.
Every box is inspected. | كل صندوق بيتفحص.
Bad fruit is thrown away. | الفاكهة الوحشة بتترمي.
The fruit is packed in the warehouse. | الفاكهة بتتعبّى في المخزن.
It is kept cold on a shelf. | بتتحفظ باردة على رف.
The shipment is sent to the port. | الشحنة بتتبعت للميناء.
It is loaded on a truck. | بتتحمّل على عربية.
The goods are transported along a route. | البضاعة بتتنقل في مسار معين.
The truck is unloaded at the port. | العربية بتتفرّغ في الميناء.
The goods are sent by ship. | البضاعة بتتبعت بالسفينة.
A permit is needed at the border. | التصريح مطلوب عند الحدود.
The certificate was given last year. | الشهادة اتدّتلنا السنة اللي فاتت.
Hygiene is very important. | النظافة الصحية مهمة جدا.
The boxes are washed and dried. | الصناديق بتتغسل وبتتنشف.
The jars are washed with water. | البرطمانات بتتغسل بالمية.
The bottles were not washed. | الزجاجات ماتغسلتش.
Is the fruit packed here? | الفاكهة بتتعبّى هنا؟
Are the goods frozen? | البضاعة مجمّدة؟
The fruit is not frozen. | الفاكهة مش مجمّدة.
Fruit is picked by the workers. | الفاكهة بيقطفها العمال.
This box was made in Egypt. | الصندوق ده اتعمل في مصر.
The warehouse was cleaned yesterday. | المخزن اتنضّف امبارح.
Some goods are thrown away. | شوية بضاعة بتترمي.
The control process is very good. | عملية الرقابة كويسة جدا.
The regulation is checked every year. | اللائحة بتتراجع كل سنة.
@chat جولة في المزرعة
How are the crops grown? | They are grown in good soil. ; They grow in good soil by. ; They are grow in good soil.
When were the seeds planted? | They were planted last month. ; They was planted last month. ; They planted last month.
How often is irrigation done? | It is done every morning. ; It does every morning. ; It is doing every morning.
What happens to bad fruit? | It is thrown away. ; It throws away. ; It is throw away.
Where is the fruit packed? | It is packed in the warehouse. ; It packed in the warehouse. ; It is packing in the warehouse.
Great farm. | Thank you very much. ; Thanks you very much. ; Thank you very.
@chat الشحن والنقل
How is the shipment sent? | It is sent by ship. ; It sends by ship. ; It is send by ship.
Is it loaded on a truck? | Yes, it is loaded on a truck. ; Yes, it loaded on a truck. ; Yes, it is loading on a truck.
What is needed at the border? | A permit is needed. ; A permit needs. ; A permit are needed.
Was the certificate given? | Yes, it was given last year. ; Yes, it were given last year. ; Yes, it gave last year.
Are the goods frozen? | No, they are not frozen. ; No, they not frozen. ; No, they are not freeze.
Okay. | Thank you. ; Thanks you. ; Thank you very.
@chat النظافة والمخزن
Are the boxes washed? | Yes, they are washed every day. ; Yes, they washed every day. ; Yes, they are wash every day.
Was the warehouse cleaned? | Yes, it was cleaned yesterday. ; Yes, it were cleaned yesterday. ; Yes, it cleaned yesterday.
Is the fruit kept cold? | Yes, it is kept cold on a shelf. ; Yes, it keeps cold on a shelf. ; Yes, it is keep cold on a shelf.
Is hygiene important? | Yes, it is very important. ; Yes, it important very. ; Yes, it is very importance.
Were the bottles washed? | No, they were not washed. ; No, they was not washed. ; No, they did not washed.
Good. | Thank you. ; Thanks you. ; Thank you very.
@pairs
soil | soap
plant | plan
route | root
shelf | self
jar | jam
freeze | free
@mission
شوف حاجة في بيتك واكتب 6 جمل بالمبني للمجهول عن إزاي اتعملت أو بتتعمل: It is made of ... It was made in ... It is sold in ... واقراهم بصوت عالي.
`);
