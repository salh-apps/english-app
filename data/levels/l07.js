import { lv } from '../lv.js';

export default lv(7, 'الوقت والأيام', 'تقول الساعة وأيام الأسبوع وتحدد المواعيد', `
@words
Monday | الاتنين | 1️⃣
Tuesday | التلات | 2️⃣
Wednesday | الأربع | 3️⃣
Thursday | الخميس | 4️⃣
Friday | الجمعة | 🕌
Saturday | السبت | 5️⃣
Sunday | الحد | 6️⃣
hour | ساعة (مدة) | ⏳
minute | دقيقة | ⏱️
o'clock | تمام الساعة | 🕐
past | بعد (الساعة) | ↪️
quarter | ربع | 🕒
afternoon | بعد الضهر | 🌤️
evening | المغرب / بالليل | 🌆
noon | الضهر | ☀️
month | شهر | 🗓️
year | سنة | 🎆
weekend | الويك إند | 🏖️
next | الجاي / اللي بعده | ⏭️ | last
last | اللي فات / الأخير | ⏮️ | next
when | إمتى | ❓
soon | قريب | 🔜
start | يبدأ | ▶️ | finish
finish | يخلّص | ⏹️ | start
until | لحد | 🛑
clock | ساعة حيط | 🕰️
date | تاريخ | 📅
midnight | منتصف الليل | 🌌
tonight | الليلة | 🌙
busy | مشغول | 🏃
@dialogue
Sara: What time is it? | الساعة كام؟
Omar: It is a quarter past eight. | الساعة تمانية وربع.
Sara: When do you start work? | بتبدأ الشغل إمتى؟
Omar: I start at nine o'clock. | ببدأ الساعة تسعة.
Sara: And when do you finish? | وبتخلّص إمتى؟
Omar: I finish at five. | بخلّص الساعة خمسة.
Sara: Do you work on Friday? | بتشتغل يوم الجمعة؟
Omar: No, Friday is a free day. | لأ، الجمعة يوم فاضي ليا.
Sara: Do you work on Saturday? | بتشتغل يوم السبت؟
Omar: Yes, I work from Saturday until Thursday. | أيوه، بشتغل من السبت لحد الخميس.
Sara: Are you busy tonight? | إنت مشغول الليلة؟
Omar: Yes, I am busy until midnight. | أيوه، مشغول لحد منتصف الليل.
Sara: And tomorrow? | وبكرة؟
Omar: Tomorrow is Wednesday. I am free in the afternoon. | بكرة الأربع. أنا فاضي بعد الضهر.
Sara: Good! Come at half past two. | كويس! تعالى الساعة اتنين ونص.
Omar: Fine. Goodbye, soon! | تمام. مع السلامة، قريب!
@dq
الساعة كام دلوقتي في الحوار؟ | تمانية وربع ; تسعة ; خمسة
عمر بيبدأ الشغل الساعة كام؟ | تسعة ; تمانية ; خمسة
عمر بيخلّص الشغل الساعة كام؟ | خمسة ; تسعة ; اتنين
يوم الجمعة عمر عامل إيه؟ | فاضي ; بيشتغل ; مشغول
عمر مشغول الليلة لحد إمتى؟ | منتصف الليل ; الصبح ; الضهر
بكرة يوم إيه؟ | الأربع ; الخميس ; السبت
سارة قالت لعمر يجي الساعة كام؟ | اتنين ونص ; تسعة ; خمسة
@grammar
title: الساعة والأيام: at و on و in
= السؤال عن الساعة: What time is it? والرد: It is seven o'clock. أو It is half past nine.
= past معناها "وبعد": ten past three = تلاتة وعشرة. وquarter past eight = تمانية وربع. وhalf past nine = تسعة ونص.
= at مع الساعة: at six. on مع الأيام: on Monday. in مع أجزاء اليوم: in the morning و in the afternoon و in the evening.
= وبنقول at night و at noon و at midnight.
= from ... until ... معناها "من ... لحد ...": I work from Sunday until Thursday.
ex: What time is it? | الساعة كام؟
ex: I start work at nine. | ببدأ الشغل الساعة تسعة.
ex: I am free on Friday. | أنا فاضي يوم الجمعة.
ex: I sleep at midnight. | بنام الساعة 12 بالليل.
ex: I read in the evening. | بقرا بالليل.
ex: I work from Sunday until Thursday. | بشتغل من الحد لحد الخميس.
q: I get up ___ six o'clock. | at ; on ; in
q: I work ___ Monday. | on ; at ; in
q: I sleep ___ the evening. | in ; on ; at
q: We eat ___ noon. | at ; on ; in
q: I am free ___ Friday. | on ; in ; at
q: I wake up ___ the morning. | in ; at ; on
q: The work starts ___ nine. | at ; on ; in
q: I finish work ___ five o'clock. | at ; on ; in
q: ___ time is it? | What ; When ; Where
q: ___ do you start work? (إمتى) | When ; What ; Where
q: It is a quarter ___ eight. (وربع) | past ; to ; at
q: It is half ___ nine. (ونص) | past ; at ; on
q: It is ten ___ three. (وعشرة) | past ; at ; in
q: I work ___ Sunday until Thursday. (من) | from ; at ; on
q: I am busy ___ midnight. (لحد) | until ; on ; at
q: Today is Friday. ___ is Saturday. | Tomorrow ; Today ; Now
q: ___ I am free. (الليلة) | Tonight ; Today ; Tomorrow
q: One ___ is sixty minutes. (ساعة) | hour ; month ; year
q: There are twelve ___ in a year. (شهر) | months ; hours ; days
q: There are seven ___ in a week. | days ; months ; years
q: The ___ is on the table. (ساعة الحيطة) | clock ; date ; hour
q: What is the ___ today? (تاريخ) | date ; clock ; hour
q: I am ___ today. (مشغول) | busy ; soon ; first
q: Come ___ week. (الجاي) | next ; last ; first
q: I work ___ day. (كل) | every ; at ; on
q: The work ___ at nine. (بتبدأ) | starts ; start ; starting
q: She ___ work at five. (بتخلّص) | finishes ; finish ; finishing
q: ___ day is it today? | What ; When ; Where
q: I eat in the ___. (بعد الضهر) | afternoon ; midnight ; noon
@sentences
What time is it? | الساعة كام؟
It is seven o'clock. | الساعة سبعة.
It is a quarter past eight. | الساعة تمانية وربع.
It is half past nine. | الساعة تسعة ونص.
It is a quarter to ten. | الساعة عشرة إلا ربع.
It is ten past three. | الساعة تلاتة وعشرة.
What day is it today? | النهارده يوم إيه؟
Today is Monday. | النهارده الاتنين.
Tomorrow is Tuesday. | بكرة التلات.
I work on Sunday. | بشتغل يوم الحد.
I don't work on Friday. | مبشتغلش يوم الجمعة.
Friday is a good day. | الجمعة يوم حلو.
I wake up at six in the morning. | بصحى الساعة ستة الصبح.
I eat in the afternoon. | باكل بعد الضهر.
I am at home in the evening. | أنا في البيت بالليل.
I sleep at midnight. | بنام الساعة 12 بالليل.
When do you start work? | بتبدأ الشغل إمتى؟
I start work at eight. | ببدأ الشغل الساعة تمانية.
I finish work at five. | بخلّص الشغل الساعة خمسة.
I am busy today. | أنا مشغول النهارده.
I am free on Saturday. | أنا فاضي يوم السبت.
The weekend is Friday and Saturday. | الويك إند الجمعة والسبت.
Come next week. | تعالى الأسبوع الجاي.
I work from Sunday until Thursday. | بشتغل من الحد لحد الخميس.
The new year is soon. | السنة الجديدة قربت.
There are seven days in a week. | فيه سبعة أيام في الأسبوع.
There are twelve months in a year. | فيه اتناشر شهر في السنة.
One hour is sixty minutes. | الساعة ستين دقيقة.
What is the date today? | تاريخ النهارده كام؟
Tonight I sleep early. | الليلة هنام بدري.
@chat الساعة كام
What time is it? | It is half past three. ; It are half past three. ; I am half past.
When do you start work? | I start work at nine. ; I starts work at nine. ; I am start nine.
When do you finish work? | I finish at five o'clock. ; I finishes at five o'clock. ; I am five clock.
Are you busy tonight? | No, I am free tonight. ; No, I are free tonight. ; No, I am tonight busy.
What time do you sleep? | I sleep at midnight. ; I sleeps at midnight. ; I am sleep midnight.
Good night! | Good night! Goodbye until tomorrow. ; Good morning! I am night. ; Goodbye, night is me.
@chat أيام الأسبوع
What day is it today? | Today is Wednesday. ; Today are Wednesday. ; I am Wednesday.
Do you work on Friday? | No, Friday is a free day. ; No, Friday are a free day. ; No, I am Friday.
Do you work on Saturday? | Yes, I work on Saturday. ; Yes, I works on Saturday. ; Yes, I am Saturday.
When is the weekend? | The weekend is Friday and Saturday. ; The weekend are Friday and Saturday. ; I am weekend Friday.
Are you free next week? | Yes, I am free on Monday. ; Yes, I am free in Monday. ; Yes, I free am Monday.
Good! Come on Monday at ten. | Fine, thank you. Goodbye! ; Fine, I am Monday ten. ; Goodbye, I come ten.
@chat ميعاد
Are you free tomorrow? | Yes, I am free in the afternoon. ; Yes, I am free on the afternoon. ; Yes, I free afternoon am.
What time do you finish work? | I finish at one o'clock. ; I finishes at one o'clock. ; I am finish one clock.
Come at two o'clock, please. | Fine, I come at two. ; Fine, I comes at two. ; Fine, I am two come.
Is that soon? | Yes, it is soon. ; Yes, it are soon. ; Yes, I am soon.
Do you want tea or coffee? | Tea, please. ; Tea, I am please. ; Coffee tea is me.
Thank you! Goodbye! | Goodbye! Come tomorrow. ; Good morning, goodbye. ; Yes, I am goodbye.
@pairs
three | free
week | weep
hour | sour
past | pass
noon | moon
start | star
@mission
اكتب جدول أسبوعك بالإنجليزي: لكل يوم، جملة واحدة. مثال: On Monday I work. On Friday I am free. وبعدين اقراه بصوت عالي.
`);
