import { lv } from '../lv.js';

export default lv(24, 'الماضي: سؤال ونفي', 'تسأل وتنفي في الماضي بـ did و didn\'t', `
@words
didn't | معملش / مـ...ش | 🚫
heard | سمع (hear) | 👂
began | بدأ (begin) | ▶️
won | كسب (win) | 🏆
taught | درّس (teach) | 👩‍🏫
caught | لحق / مسك (catch) | 🧤
threw | رمى (throw) | ⚾
swam | سبح (swim) | 🏊
sang | غنّى (sing) | 🎤
flew | طار (fly) | ✈️
wore | لبس (wear) | 👔
chose | اختار (choose) | 👆
forgot | نسي (forget) | 🫥
spoke | اتكلم (speak) | 🗣️
built | بنى (build) | 🏗️
sent | بعت (send) | 📤
kept | احتفظ (keep) | 🔒
rode | ركب (ride) | 🚴
fell | وقع (fall) | 🍂
grew | كبر / زرع (grow) | 🌱
drew | رسم (draw) | ✏️
held | مسك (hold) | 🤲
hit | ضرب (hit) | 🥊
shut | قفل (shut) | 🚪
let | سمح (let) | ✅
understood | فهم (understand) | 💡
became | بقى (become) | 🦋
brought | جاب (bring) | 🛍️
cut | قطع (cut) | ✂️
lent | سلّف (lend) | 🤲
@dialogue
Sara: What did you do yesterday, Ali? | عملت إيه امبارح يا علي؟
Ali: I went to work. Then I played football. | رحت الشغل. وبعدين لعبت كورة.
Sara: Did you win? | كسبتوا؟
Ali: Yes, we did. We won the match. | أيوه. كسبنا الماتش.
Sara: Who played well? | مين لعب كويس؟
Ali: Omar played very well. | عمر لعب كويس جدا.
Sara: Did Omar come to work? | عمر جه الشغل؟
Ali: No, he didn't. He was sick. | لأ. كان تعبان.
Sara: Did he go to the doctor? | راح للدكتور؟
Ali: Yes, he did. He took medicine. | أيوه. أخد دوا.
Sara: What did you eat? | أكلت إيه؟
Ali: I ate chicken and rice. I didn't eat fish. | أكلت فراخ ورز. ماكلتش سمك.
Sara: Where did you eat? | أكلت فين؟
Ali: At home. My mother cooked. | في البيت. أمي طبخت.
Sara: Did you sleep early? | نمت بدري؟
Ali: No, I didn't. I watched a movie. | لأ. اتفرجت على فيلم.
Sara: What did you watch? | اتفرجت على إيه؟
Ali: I don't know. I forgot the name. | معرفش. نسيت الاسم.
@dq
علي عمل إيه امبارح؟ | راح الشغل ولعب كورة ; سافر ; فضل في البيت
الفريق كسب؟ | أيوه ; لأ ; مش معروف
مين لعب كويس؟ | عمر ; علي ; سارة
عمر جه الشغل؟ | لأ، كان تعبان ; أيوه ; مش معروف
علي أكل إيه؟ | فراخ ورز ; سمك ; سلطة بس
مين طبخ؟ | أمه ; هو ; سارة
علي نام بدري؟ | لأ، اتفرج على فيلم ; أيوه ; مش معروف
@grammar
title: الماضي: السؤال والنفي بـ did و didn't
= السؤال بـ Did والفعل بعدها بيرجع لشكله الأصلي من غير ed: Did you go? (مش Did you went).
= النفي بـ didn't والفعل برضه بشكله الأصلي: I didn't go. She didn't eat.
= الإجابة القصيرة: Yes, I did. أو No, I didn't.
= كلمات السؤال قبل did: What did you do? Where did you go? When did you wake up? Who did you meet? Why did you stay?
= did بنفس الشكل مع كل الضمائر (I و he و they).
= was و were بيشتغلوا من غير did: Were you late? (مش Did you were).
ex: Did you go to work? | رحت الشغل؟
ex: Yes, I did. | أيوه.
ex: No, I didn't. | لأ.
ex: What did you do? | عملت إيه؟
ex: I didn't eat breakfast. | مفطرتش.
ex: Where did she go? | هي راحت فين؟
q: ___ you go to work? | Did ; Do ; Does
q: ___ she come home? | Did ; Does ; Do
q: ___ they eat dinner? | Did ; Do ; Are
q: Did you ___ to work? (رحت) | go ; went ; going
q: Did she ___ home? (جت) | come ; came ; comes
q: Did he ___ the match? (شاف) | see ; saw ; sees
q: Did they ___ breakfast? (أكلوا) | eat ; ate ; eats
q: What did you ___? (عملت) | do ; did ; does
q: Where did she ___? (راحت) | go ; went ; goes
q: I ___ go to work. (مرحتش) | didn't ; don't ; wasn't
q: She ___ eat breakfast. (مفطرتش) | didn't ; doesn't ; isn't
q: We ___ see the match. | didn't ; don't ; aren't
q: They ___ know the answer. | didn't ; doesn't ; weren't
q: He didn't ___ well. (نام) | sleep ; slept ; sleeps
q: I didn't ___ the answer. (عرفت) | know ; knew ; knows
q: Did you win? — Yes, I ___. | did ; do ; was
q: Did he come? — No, he ___. | didn't ; don't ; wasn't
q: ___ were you yesterday? (فين) | Where ; Who ; Why
q: ___ did you meet? (مين) | Who ; Where ; When
q: ___ did you wake up? (إمتى) | When ; Who ; Why
q: ___ did you stay at home? (ليه) | Why ; Who ; Where
q: I ___ a song. (سمعت) | heard ; hear ; hearing
q: The meeting ___ at nine. (بدأ) | began ; begin ; begun
q: My team ___ the match. (كسب) | won ; win ; wins
q: She ___ English. (دَرّست) | taught ; teached ; teach
q: I ___ the bus. (لحقت) | caught ; catched ; catch
q: He ___ the ball. (رمى) | threw ; throwed ; throw
q: We ___ in the sea. (سبحنا) | swam ; swimmed ; swim
q: She ___ a song. (غنّت) | sang ; singed ; sing
q: I ___ a white shirt. (لبست) | wore ; weared ; wear
q: I ___ the blue one. (اخترت) | chose ; choosed ; choose
q: I ___ my keys. (نسيت) | forgot ; forgeted ; forget
q: He ___ Arabic. (اتكلم) | spoke ; speaked ; speak
q: They ___ a big house. (بنوا) | built ; builded ; build
q: I ___ a photo. (بعت) | sent ; sended ; send
q: We ___ the receipt. (احتفظنا) | kept ; keeped ; keep
@sentences
Did you go to work yesterday? | رحت الشغل امبارح؟
Yes, I did. | أيوه.
No, I didn't. | لأ.
Did she come home early? | هي جت البيت بدري؟
What did you do last night? | عملت إيه الليلة اللي فاتت؟
Where did you go? | رحت فين؟
When did you wake up? | صحيت إمتى؟
Who did you meet? | قابلت مين؟
How did you go to work? | رحت الشغل إزاي؟
Why did you stay at home? | ليه فضلت في البيت؟
I didn't go to work. | مرحتش الشغل.
She didn't eat breakfast. | هي مفطرتش.
We didn't see the match. | مشفناش الماتش.
They didn't know the answer. | معرفوش الإجابة.
He didn't sleep well. | منامش كويس.
I heard a song. | سمعت أغنية.
The meeting began at nine. | الاجتماع بدأ الساعة تسعة.
My team won the match. | فريقي كسب الماتش.
She taught English. | هي درّست إنجليزي.
I caught the bus. | لحقت الأتوبيس.
He threw the ball. | هو رمى الكورة.
We swam in the sea. | سبحنا في البحر.
She sang a song. | هي غنّت أغنية.
I wore a white shirt. | لبست قميص أبيض.
I chose the blue one. | اخترت الأزرق.
I forgot my keys. | نسيت مفاتيحي.
He spoke Arabic. | هو اتكلم عربي.
They built a big house. | بنوا بيت كبير.
I sent a photo. | بعت صورة.
We kept the receipt. | احتفظنا بالإيصال.
@chat امبارح
What did you do yesterday? | I went to work. ; I goed to work. ; I did went to work.
Did you finish early? | Yes, I did. ; Yes, I done. ; Yes, I finished did.
Where did you go after work? | I went to the gym. ; I goed to the gym. ; I did go to gym.
Did you lift weights? | Yes, I did. ; Yes, I lifted did. ; Yes, I do.
When did you come home? | I came home at nine. ; I comed home at nine. ; I did come home at nine yesterday am.
Did you eat dinner? | No, I didn't. I was tired. ; No, I didn't ate. I was tired. ; No, I don't. I was tired.
@chat الأكل
Did you have breakfast? | Yes, I had eggs and tea. ; Yes, I haved eggs and tea. ; Yes, I did had eggs.
Where did you eat lunch? | I ate at a restaurant. ; I eated at a restaurant. ; I did ate at a restaurant.
What did you order? | I ordered chicken and rice. ; I did ordered chicken and rice. ; I order chicken and rice yesterday.
Did you like it? | Yes, it was delicious. ; Yes, it were delicious. ; Yes, I did liked it.
Did you pay by card? | No, I paid cash. ; No, I payed cash. ; No, I didn't paid cash.
How much did you pay? | I paid fifty pounds. ; I payed fifty pounds. ; I did pay fifty pounds yesterday.
@chat الشغل
Did you meet the manager? | Yes, I did. ; Yes, I met did. ; Yes, I do.
Who spoke in the meeting? | The manager spoke. ; The manager speaked. ; The manager did speak speak.
Did the meeting start on time? | No, it didn't. ; No, it doesn't. ; No, it wasn't began.
What did you learn? | I learned a new word. ; I did learned a new word. ; I learn a new word yesterday.
Did you send the order? | Yes, I sent it. ; Yes, I sended it. ; Yes, I did sent it.
Why didn't you go home? | I didn't finish my work. ; I don't finish my work. ; I didn't finished my work.
@pairs
heard | hard
sang | sing
swam | swim
wore | war
built | belt
taught | thought
@mission
اسأل نفسك 5 أسئلة بـ did عن امبارح وجاوب عليها: Did you go to work? Yes, I did. What did you eat? I ate ... وبعدين اقراهم بصوت عالي.
`);
