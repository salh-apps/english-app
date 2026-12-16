import { lv } from '../lv.js';

export default lv(21, 'امبارح', 'تحكي عن امبارح وعن الماضي القريب بـ was و were', `
@words
yesterday | امبارح | ⏮️ | tomorrow
ago | من (من زمان) | ⏪
was | كان / كنت | 🔙
were | كانوا / كنت (إنت) | 🔙
wasn't | مكانش | 🚫
weren't | مكانوش | 🚫
last night | الليلة اللي فاتت | 🌙
last week | الأسبوع اللي فات | 📆
last month | الشهر اللي فات | 🗓️
last year | السنة اللي فاتت | 🎆
born | اتولد | 👶
party | حفلة | 🎉
wedding | فرح | 💒
meeting | اجتماع | 🤝
happy | سعيد / مبسوط | 😊 | sad
sad | زعلان / حزين | 😢 | happy
angry | غضبان | 😠
afraid | خايف | 😨
once | مرة | ☝️
twice | مرتين | ✌️
grandfather | جد | 👴
grandmother | جدة | 👵
uncle | عم / خال | 👨
aunt | عمة / خالة | 👩
cousin | ابن عم / ابن خال | 🧑
wife | زوجة | 👰
husband | زوج | 🤵
guest | ضيف | 🙋
gift | هدية | 🎁
invite | يعزم | ✉️
@dialogue
Mona: Where were you yesterday, Ali? | كنت فين امبارح يا علي؟
Ali: I was at my cousin's wedding. | كنت في فرح ابن عمي.
Mona: Was it a big wedding? | كان فرح كبير؟
Ali: Yes, there were many guests. | أيوه، كان فيه ضيوف كتير.
Mona: Were your uncle and aunt there? | عمك ومرات عمك كانوا هناك؟
Ali: Yes, they were there. They were very happy. | أيوه كانوا هناك. كانوا سعداء جدا.
Mona: Was your grandfather there too? | وجدك كان هناك كمان؟
Ali: Yes, he was. He was tired, but happy. | أيوه. كان تعبان بس مبسوط.
Mona: Was the food good? | الأكل كان كويس؟
Ali: Yes, the food was delicious. | أيوه، الأكل كان لذيذ.
Mona: And the weather? | والجو؟
Ali: It was warm and sunny. | كان دافي ومشمس.
Mona: I was not at the wedding. I was sick. | أنا مكنتش في الفرح. كنت تعبانة.
Ali: Last week you were sick too. | الأسبوع اللي فات كنتي تعبانة برضه.
Mona: Yes, but now I am better. | أيوه، بس دلوقتي أحسن.
Ali: Good! The next wedding is next month. | كويس! الفرح الجاي الشهر الجاي.
Mona: I want to come. | عايزة أجي.
@dq
علي كان فين امبارح؟ | في فرح ابن عمه ; في الشغل ; في البيت
الفرح كان كبير؟ | أيوه، ضيوف كتير ; لأ، صغير ; مش معروف
عم علي ومرات عمه كانوا إزاي؟ | سعداء جدا ; تعبانين ; زعلانين
جد علي كان إزاي؟ | تعبان بس مبسوط ; زعلان ; مش موجود
الأكل كان إزاي؟ | لذيذ ; وحش ; بارد
الجو كان إزاي؟ | دافي ومشمس ; ممطر ; برد
ليه منى مكانتش في الفرح؟ | كانت تعبانة ; كانت مشغولة ; كانت مسافرة
@grammar
title: الماضي مع be: was و were
= was و were هم الماضي بتاع am و is و are: I was و he was و she was و it was. وyou were و we were و they were.
= النفي: was not (wasn't) و were not (weren't): I wasn't late. They weren't here.
= السؤال بنقدّم الفعل: Was he at home? Were you tired? والرد: Yes, he was. أو No, he wasn't.
= there was لواحد، وthere were لكتير: There was a party. There were many guests.
= كلمات الماضي: yesterday و last night و last week و last month و last year. وago بعد الوقت: two days ago.
= once معناها "مرة"، وtwice معناها "مرتين".
ex: I was at home yesterday. | كنت في البيت امبارح.
ex: They were tired. | كانوا تعبانين.
ex: Was he at the party? | كان في الحفلة؟
ex: I wasn't late. | مكنتش متأخر.
ex: There were many guests. | كان فيه ضيوف كتير.
ex: Two days ago it was cold. | من يومين الجو كان برد.
q: I ___ at home yesterday. | was ; were ; am
q: She ___ tired. | was ; were ; is
q: We ___ at the beach. | were ; was ; are
q: They ___ busy. | were ; was ; are
q: You ___ late. | were ; was ; are
q: He ___ in the office. | was ; were ; is
q: The food ___ delicious. | was ; were ; is
q: The guests ___ happy. | were ; was ; are
q: It ___ cold last night. | was ; were ; is
q: ___ you at home yesterday? | Were ; Was ; Are
q: ___ he at the party? | Was ; Were ; Is
q: ___ they at the wedding? | Were ; Was ; Are
q: ___ the food good? | Was ; Were ; Is
q: Was she tired? — Yes, she ___. | was ; were ; is
q: Were you late? — No, I ___. | wasn't ; weren't ; isn't
q: I ___ late. (مكنتش) | wasn't ; weren't ; wasn
q: They ___ at home. (مكانوش) | weren't ; wasn't ; aren't
q: She ___ happy. (مكانتش) | wasn't ; weren't ; isn't
q: There ___ a party at my house. | was ; were ; are
q: There ___ many guests. | were ; was ; is
q: I was sick two days ___. (من) | ago ; last ; yesterday
q: Yesterday ___ Monday. | was ; were ; is
q: ___ night I was tired. (الليلة اللي فاتت) | Last ; Ago ; Next
q: Last ___ we were in Cairo. (الشهر) | month ; ago ; once
q: I was ___ in Egypt. (اتولدت) | born ; bear ; bore
q: There was a ___ at my house. (حفلة) | party ; meeting ; gift
q: My grandmother was ___. (سعيدة) | happy ; sad ; angry
q: My cousin was ___. (غضبان) | angry ; happy ; afraid
q: He was ___. (خايف) | afraid ; happy ; angry
q: We were at the wedding ___. (مرتين) | twice ; once ; ago
q: I invite many ___ to the party. (ضيوف) | guests ; guest ; gift
@sentences
Yesterday I was at home. | امبارح كنت في البيت.
Yesterday was Monday. | امبارح كان الاتنين.
Where were you yesterday? | كنت فين امبارح؟
I was at work. | كنت في الشغل.
We were at the beach. | كنا في الشاطئ.
She was tired. | كانت تعبانة.
They were busy. | كانوا مشغولين.
He was not at home. | مكانش في البيت.
I wasn't late. | مكنتش متأخر.
We weren't hungry. | مكناش جعانين.
The weather was bad. | الجو كان وحش.
The food was delicious. | الأكل كان لذيذ.
Last night I was very tired. | الليلة اللي فاتت كنت تعبان جدا.
Last week I was sick. | الأسبوع اللي فات كنت تعبان.
Last month we were in Cairo. | الشهر اللي فات كنا في القاهرة.
Last year my brother was in school. | السنة اللي فاتت أخويا كان في المدرسة.
I was born in Egypt. | أنا اتولدت في مصر.
Ten years ago I was a student. | من عشر سنين كنت طالب.
Two days ago it was cold. | من يومين الجو كان برد.
There was a party at my house. | كان فيه حفلة في بيتي.
There were many guests. | كان فيه ضيوف كتير.
My uncle and my aunt were there. | عمي ومرات عمي كانوا هناك.
My grandfather was happy. | جدي كان سعيد.
My grandmother was not sad. | جدتي مكانتش زعلانة.
My cousin was angry. | ابن عمي كان غضبان.
The wedding was on Friday. | الفرح كان يوم الجمعة.
The meeting was long. | الاجتماع كان طويل.
My wife was at the party. | زوجتي كانت في الحفلة.
We invite many guests. | بنعزم ضيوف كتير.
The gift was beautiful. | الهدية كانت جميلة.
@chat كنت فين؟
Where were you yesterday? | I was at work. ; I were at work. ; I am at work yesterday.
Were you busy? | Yes, I was very busy. ; Yes, I were very busy. ; Yes, I am very busy.
Was your colleague at work too? | No, she was sick. ; No, she were sick. ; No, she is sick yesterday.
Was the manager there? | Yes, he was. ; Yes, he were. ; Yes, he is.
Were you tired last night? | Yes, I was tired. ; Yes, I were tired. ; Yes, I am tired.
Were you at home at ten? | Yes, I was at home. ; Yes, I were at home. ; Yes, I am at home.
@chat الفرح
Were you at the wedding? | Yes, I was there. ; Yes, I were there. ; Yes, I am there.
Was it big? | Yes, there were many guests. ; Yes, there was many guests. ; Yes, there are many guests.
Were your uncle and aunt there? | Yes, they were there. ; Yes, they was there. ; Yes, they are there.
Was your grandfather happy? | Yes, he was very happy. ; Yes, he were very happy. ; Yes, he is very happy.
Was the food good? | Yes, it was delicious. ; Yes, it were delicious. ; Yes, it is delicious.
Was the weather nice? | Yes, it was sunny. ; Yes, it were sunny. ; Yes, it is sunny.
@chat من زمان
Where were you born? | I was born in Egypt. ; I were born in Egypt. ; I am born in Egypt.
Were you a student ten years ago? | Yes, I was a student. ; Yes, I were a student. ; Yes, I am a student.
Where was your father last year? | He was in Cairo. ; He were in Cairo. ; He is in Cairo.
Were you happy there? | Yes, we were happy. ; Yes, we was happy. ; Yes, we are happy.
Was it a long trip? | No, it wasn't long. ; No, it weren't long. ; No, it isn't long.
Were you at the party last week? | No, I wasn't. I was sick. ; No, I weren't. I was sick. ; No, I isn't. I was sick.
@pairs
was | wash
wife | wipe
gift | give
guest | guess
sad | said
born | barn
@mission
احكي عن امبارح: كنت فين وكنت عامل إيه؟ اكتب 5 جمل بـ was و were: Yesterday I was ... My friend was ... وبعدين اقراهم بصوت عالي.
`);
