import { lv } from '../lv.js';

export default lv(10, 'الجو والفصول', 'تتكلم عن الجو والفصول وتحدد خطتك', `
@words
weather | الجو | ☁️
sun | شمس | ☀️
sunny | مشمس | 🌞
rain | مطر / يمطر | 🌧️
rainy | ممطر | ☔
wind | هوا | 💨
windy | فيه هوا | 🌬️
cloud | سحابة | ☁️
cloudy | غايم | 🌥️
snow | تلج | ❄️
warm | دافي | 🌤️ | cool
cool | معتدل / بارد خفيف | 🍃 | warm
summer | الصيف | 🏖️ | winter
winter | الشتا | ⛄ | summer
spring | الربيع | 🌸
autumn | الخريف | 🍂
season | فصل | 🗓️
degree | درجة | 🌡️
temperature | درجة الحرارة | 🌡️
sky | السما | 🌌
umbrella | شمسية | ☂️
sea | بحر | 🌊
beach | شاطئ | 🏖️
outside | برّه | 🚪 | inside
inside | جوه | 🏠 | outside
bad | وحش | 👎 | good
wet | مبلول | 💦 | dry
dry | ناشف | 🏜️ | wet
storm | عاصفة | ⛈️
but | بس / لكن | 🔀
@dialogue
Ali: Good morning, Sara! What is the weather like today? | صباح الخير يا سارة! الجو عامل إزاي النهارده؟
Sara: It is sunny, but it is cold. | مشمس بس برد.
Ali: Is it windy outside? | فيه هوا برّه؟
Sara: Yes, it is very windy. You need a coat. | أيوه، فيه هوا جامد. محتاج جاكت.
Ali: What is the temperature? | درجة الحرارة كام؟
Sara: It is twelve degrees. | اتناشر درجة.
Ali: That is cold! I don't like winter. | ده برد! مبحبش الشتا.
Sara: I like winter, but I don't like summer. | أنا بحب الشتا، بس مبحبش الصيف.
Ali: I like summer. We go to the beach on Friday. | أنا بحب الصيف. بنروح الشاطئ يوم الجمعة.
Sara: The sea is nice in summer, but it is very hot. | البحر حلو في الصيف بس الجو حر جدا.
Ali: Which season do you like? | أنهي فصل بتحبي؟
Sara: I like spring. It is warm and beautiful. | بحب الربيع. دافي وحلو.
Ali: Is it rainy tomorrow? | هيمطر بكرة؟
Sara: No, tomorrow is cloudy. | لأ، بكرة غايم.
Ali: Good, I don't need an umbrella. | كويس، مش محتاج شمسية.
Sara: You need a coat, please! | محتاج جاكت من فضلك!
Ali: Yes, thank you. Goodbye! | حاضر، شكرا. مع السلامة!
@dq
الجو عامل إزاي النهارده؟ | مشمس وبرد ; ممطر ; حر
درجة الحرارة كام؟ | 12 ; 20 ; 30
علي محتاج إيه النهارده؟ | جاكت ; شمسية ; مية
سارة بتحب إيه؟ | الشتا والربيع ; الصيف ; الخريف
علي بيحب إيه؟ | الصيف ; الشتا ; الربيع
علي وأصحابه بيروحوا فين يوم الجمعة؟ | الشاطئ ; المدرسة ; الشغل
بكرة الجو عامل إزاي؟ | غايم ; ممطر ; مشمس
@grammar
title: الجو: It is ... وكلمة but
= للجو بنقول It is + صفة: It is sunny. It is cold. It is rainy.
= السؤال: What is the weather like? والرد: It is hot.
= but معناها "بس / لكن" بتربط جملتين مختلفتين: It is sunny, but it is cold.
= in مع الفصل: in summer و in winter. وبنقول on Friday و at the beach.
= There are four seasons: spring و summer و autumn و winter.
ex: What is the weather like? | الجو عامل إزاي؟
ex: It is sunny, but it is cold. | مشمس بس برد.
ex: It is hot in summer. | حر في الصيف.
ex: I need an umbrella. | محتاج شمسية.
ex: There are four seasons. | فيه أربع فصول.
ex: It is not windy today. | مفيش هوا النهارده.
q: What is the ___ like? (الجو) | weather ; season ; sky
q: It ___ sunny today. | is ; are ; am
q: It is hot ___ summer. | in ; on ; at
q: It is cold ___ winter. | in ; on ; at
q: It is sunny, ___ it is cold. (بس) | but ; and ; or
q: I like tea, ___ I don't like coffee. | but ; or ; at
q: It is rainy. I need an ___. (شمسية) | umbrella ; cloud ; storm
q: I see many clouds in the ___. | sky ; sea ; beach
q: We go to the ___ in summer. (الشاطئ) | beach ; rain ; wind
q: It is ___ today. (مشمس) | sunny ; sun ; suns
q: There are many ___. (سحب) | clouds ; cloud ; a cloud
q: It is ___ outside. (فيه هوا) | windy ; wind ; winds
q: It is ___. (بتمطر) | rainy ; rain ; rains
q: It is not ___. (غايم) | cloudy ; cloud ; clouds
q: The street is ___. (مبلولة) | wet ; dry ; hot
q: The street is ___. (ناشفة) | dry ; wet ; cold
q: The weather is ___ today. (وحش) | bad ; good ; nice
q: It is thirty ___. (درجة) | degrees ; degree ; seasons
q: What is the ___? (درجة الحرارة) | temperature ; weather ; season
q: How many ___ are there? (فصول) | seasons ; season ; weather
q: ___ is hot in summer. | It ; He ; She
q: The sea is ___ in summer. (دافي) | warm ; cool ; cold
q: It is ___ in autumn. (معتدل) | cool ; warm ; hot
q: I am ___ the house. (جوه) | inside ; outside ; beach
q: The car is ___. (برّه) | outside ; inside ; wet
q: Do you like ___? (التلج) | snow ; snows ; a snow
q: ___ is beautiful. (الربيع) | Spring ; Springs ; A spring
q: Is it ___ today? (حر) | hot ; hots ; heat
q: It is cold. You need a ___. (جاكت) | coat ; sun ; sea
q: I ___ the beach. (بحب) | like ; likes ; liking
@sentences
What is the weather like today? | الجو عامل إزاي النهارده؟
It is sunny today. | النهارده الجو مشمس.
It is hot in summer. | الجو حر في الصيف.
It is cold in winter. | الجو برد في الشتا.
It is windy outside. | فيه هوا برّه.
It is cloudy and cool. | الجو غايم ومعتدل.
It is rainy today. | النهارده بتمطر.
I need an umbrella. | محتاج شمسية.
The sky is blue. | السما زرقا.
There are many clouds in the sky. | فيه سحب كتير في السما.
It is a nice day, but it is cold. | يوم حلو بس الجو برد.
The sea is warm in summer. | البحر دافي في الصيف.
I like the beach. | بحب الشاطئ.
We go to the beach on Friday. | بنروح الشاطئ يوم الجمعة.
The weather is bad today. | الجو وحش النهارده.
It is wet outside. | الدنيا مبلولة برّه.
The street is dry. | الشارع ناشف.
We are inside the house. | إحنا جوه البيت.
Spring is beautiful. | الربيع حلو.
Autumn is cool. | الخريف معتدل.
How many seasons are there? | فيه كام فصل؟
There are four seasons. | فيه أربع فصول.
What is the temperature? | درجة الحرارة كام؟
It is thirty degrees. | تلاتين درجة.
It is not cold today. | مش برد النهارده.
The storm is here. | العاصفة هنا.
The sun is hot. | الشمس حارة.
I don't like snow. | مبحبش التلج.
My season is summer. | فصلي الصيف.
Is it sunny tomorrow? | هيبقى مشمس بكرة؟
@chat الجو
What is the weather like today? | It is sunny and warm. ; It are sunny and warm. ; I am sunny warm.
Is it windy? | No, it is not windy. ; No, it not windy. ; No, I am not wind.
What is the temperature? | It is twenty-five degrees. ; It are twenty-five degree. ; I am twenty-five.
Do you need a coat? | No, I don't need a coat. ; No, I doesn't need a coat. ; No, I am coat.
Is it rainy tomorrow? | No, it is cloudy. ; No, it are cloudy. ; No, I am cloudy.
Good! We go to the beach on Friday. | Yes, I like the beach. ; Yes, I likes the beach. ; Yes, I am beach.
@chat الفصول
Which season do you like? | I like spring. ; I likes spring. ; I am spring.
Is spring warm? | Yes, it is warm and beautiful. ; Yes, it are warm and beautiful. ; Yes, I am warm.
Do you like summer? | No, it is hot. ; No, it are hot. ; No, I am hot summer.
Do you like winter? | Yes, but it is cold. ; Yes, but it are cold. ; Yes, but I am cold.
How many seasons are there? | There are four seasons. ; There is four seasons. ; I am four season.
Do you like autumn? | Yes, autumn is cool. ; Yes, autumn are cool. ; Yes, I am autumn.
@chat خطة الشاطئ
Is it sunny today? | Yes, it is very sunny. ; Yes, it are very sunny. ; Yes, I am sunny.
Is the sea warm? | Yes, it is warm. ; Yes, it are warm. ; Yes, I am warm.
Do you want to go to the beach? | Yes, I want to go on Friday. ; Yes, I wants to go on Friday. ; Yes, I go want Friday.
Is Friday sunny? | No, Friday is cloudy. ; No, Friday are cloudy. ; No, I am cloudy.
Do we need an umbrella? | No, it is not rainy. ; No, it not rainy. ; No, I am umbrella.
Good! Come at nine o'clock. | Fine, thank you! ; Fine, thank I! ; Fine, I am nine.
@pairs
sun | run
sea | she
weather | feather
cloud | loud
wet | vet
hot | hat
@mission
افتح تطبيق الجو في موبايلك أو موقع طقس بالإنجليزي، واكتب جو النهارده وجو بكرة في 4 جمل بالإنجليزي، واقراهم بصوت عالي.
`);
