import { lv } from '../lv.js';

export default lv(20, 'أسئلة وربط الكلام', 'تسأل بكل أنواع الأسئلة وتربط جملك بـ because و so', `
@words
why | ليه | ❓
because | علشان | 🔗
so | فـ / علشان كده | ➡️
while | وأنا / في نفس الوقت | ⏳
both | الاتنين | ✌️
about | عن | ℹ️
without | من غير | 🚫 | with
just | بس / لسه | 👌
still | لسه (مستمر) | 🔄
already | خلاص / بالفعل | ✅
yet | لسه (في النفي) | ⏳
really | فعلا | 💯
a little | شوية (غير معدود) | 🤏
a few | شوية (معدود) | 🤏
everyone | الكل | 👥 | nobody
someone | حد | 🧑
nobody | ولا حد | 🚫 | everyone
how old | عندك كام سنة | 🎂
how far | بعيد قد إيه | 📏
how often | كل قد إيه | 🔄
wrong | غلط | ❌ | true
true | صح / حقيقي | ✔️ | wrong
important | مهم | ⭐
special | مميز | 🌟
problem | مشكلة | ⚠️
idea | فكرة | 💡
reason | سبب | 🧐
example | مثال | 📌
anywhere | أي مكان | 🗺️
everywhere | كل مكان | 🌍
@dialogue
Sara: Why are you late today, Ali? | ليه إنت متأخر النهارده يا علي؟
Ali: I am late because the bus is slow. | أنا متأخر علشان الأتوبيس بطيء.
Sara: How far is your house? | بيتك بعيد قد إيه؟
Ali: It is ten kilometers. | عشرة كيلومتر.
Sara: How often do you take the bus? | بتاخد الأتوبيس كل قد إيه؟
Ali: I take it every day. | باخده كل يوم.
Sara: That is a problem. Why do you not drive? | دي مشكلة. ليه مبتسوقش؟
Ali: I can't drive, so I take the bus. | مقدرش أسوق، فباخد الأتوبيس.
Sara: How old are you? | عندك كام سنة؟
Ali: I am thirty years old. | عندي تلاتين سنة.
Sara: You should learn to drive. It is important. | المفروض تتعلم تسوق. ده مهم.
Ali: That is a good idea. Who teaches? | فكرة كويسة. مين بيدرّس؟
Sara: My brother teaches. He is a good teacher. | أخويا بيدرّس. هو مدرس كويس.
Ali: Is it difficult? | صعب؟
Sara: No, it is easy, but you need practice. | لأ سهل، بس محتاج تمرين.
Ali: Is the exam difficult? | الامتحان صعب؟
Sara: A little. | شوية.
Ali: Thank you for the idea. | شكرا على الفكرة.
@dq
ليه علي متأخر؟ | علشان الأتوبيس بطيء ; علشان نام ; علشان تعبان
بيت علي بعيد قد إيه؟ | 10 كيلومتر ; 10 متر ; 5 كيلومتر
علي بياخد الأتوبيس كل قد إيه؟ | كل يوم ; كل أسبوع ; ساعات
ليه علي مبيسوقش؟ | مبيعرفش يسوق ; بيكره العربية ; عربيته عطلانة
علي عنده كام سنة؟ | 30 ; 20 ; 40
سارة قالت إن علي المفروض يعمل إيه؟ | يتعلم يسوق ; يشتري عربية ; يسافر
مين بيدرّس السواقة؟ | أخو سارة ; أبوها ; سارة
@grammar
title: ليه وعلشان: why و because و so
= Why معناها "ليه": Why are you late? والرد بـ because معناها "علشان": I am late because the bus is slow.
= so معناها "فـ / علشان كده": The bus is slow, so I am late. (because للسبب، وso للنتيجة)
= and للإضافة، وbut للمعارضة، وor للاختيار: tea or coffee? وwhile معناها "وأنا ... / في نفس الوقت".
= كلمات السؤال: who (مين) و what (إيه) و where (فين) و when (إمتى) و why (ليه) و how (إزاي) و which (أنهي) و how old و how far و how often.
= still معناها "لسه (مستمر)" وalready معناها "خلاص / بالفعل" وyet معناها "لسه" في النفي: I do not know yet.
= a little مع اللي مبيتعدش: a little water. وa few مع اللي بيتعد: a few friends.
ex: Why are you late? | ليه إنت متأخر؟
ex: I am late because the bus is slow. | أنا متأخر علشان الأتوبيس بطيء.
ex: The bus is slow, so I am late. | الأتوبيس بطيء، فأنا متأخر.
ex: How old are you? | عندك كام سنة؟
ex: I do not know yet. | معرفش لسه.
ex: I have a few friends. | عندي شوية أصحاب.
q: ___ are you late? (ليه) | Why ; Who ; When
q: I am late ___ the bus is slow. (علشان) | because ; so ; but
q: The bus is slow, ___ I am late. (فـ) | so ; because ; or
q: I like tea ___ I don't like coffee. | but ; so ; because
q: Do you want tea ___ coffee? | or ; but ; so
q: I am tired ___ I work a lot. | because ; so ; or
q: I am tired, ___ I sleep early. | so ; because ; or
q: ___ do you study English? (ليه) | Why ; Where ; Who
q: ___ old are you? | How ; What ; Who
q: ___ far is the station? | How ; What ; Who
q: ___ often do you go to the gym? | How ; What ; When
q: ___ is your teacher? (مين) | Who ; What ; Where
q: ___ is your name? | What ; Who ; Where
q: ___ is the bank? | Where ; When ; Who
q: ___ is the match? (إمتى) | When ; Where ; Who
q: ___ color do you like? (أنهي) | Which ; Who ; When
q: I eat ___ I watch TV. (وأنا) | while ; because ; so
q: I like tea ___ sugar. (من غير) | without ; with ; while
q: I know ___ your job. (عن) | about ; without ; both
q: ___ of us are students. (الاتنين) | Both ; Everyone ; Nobody
q: ___ is here. (الكل) | Everyone ; Both ; A little
q: ___ is at home. (مفيش حد) | Nobody ; Everyone ; Both
q: ___ is at the door. (فيه حد) | Someone ; Nobody ; Everyone
q: I am ___ at work. (لسه) | still ; yet ; already
q: I ___ know the answer. (بالفعل) | already ; yet ; still
q: I do not know ___. (لسه) | yet ; already ; just
q: I speak ___ English. (شوية) | a little ; a few ; many
q: I have ___ friends. (شوية) | a few ; a little ; much
q: It is ___. (غلط) | wrong ; true ; special
q: Is it ___? (حقيقي) | true ; wrong ; problem
q: English is ___. (مهم) | important ; special ; true
q: I have a ___. (مشكلة) | problem ; reason ; example
@sentences
Why are you late? | ليه إنت متأخر؟
I am late because the bus is slow. | أنا متأخر علشان الأتوبيس بطيء.
The bus is slow, so I am late. | الأتوبيس بطيء، فأنا متأخر.
I am tired because I work a lot. | أنا تعبان علشان بشتغل كتير.
Why do you study English? | ليه بتذاكر إنجليزي؟
I study English because it is important. | بذاكر إنجليزي علشان مهم.
I have a problem. | عندي مشكلة.
What is the problem? | إيه المشكلة؟
That is a good idea. | دي فكرة كويسة.
What is the reason? | إيه السبب؟
Give me an example, please. | هاتلي مثال من فضلك.
How old are you? | عندك كام سنة؟
I am thirty years old. | عندي تلاتين سنة.
How far is the station? | المحطة بعيدة قد إيه؟
How often do you go to the gym? | كل قد إيه بتروح الجيم؟
I eat while I watch TV. | باكل وأنا بتفرج على التلفزيون.
Both of us are students. | إحنا الاتنين طلاب.
I like tea without sugar. | بحب الشاي من غير سكر.
I want to know about your job. | عايز أعرف عن شغلك.
I am just a student. | أنا مجرد طالب.
I am still at work. | أنا لسه في الشغل.
I already know the answer. | أنا عارف الإجابة بالفعل.
I do not know yet. | معرفش لسه.
Is it true? | ده حقيقي؟
No, it is wrong. | لأ، غلط.
Everyone is here. | الكل هنا.
Nobody is at home. | مفيش حد في البيت.
Someone is at the door. | فيه حد على الباب.
I speak a little English. | بتكلم شوية إنجليزي.
I have a few friends. | عندي شوية أصحاب.
@chat ليه؟
Why are you late? | I am late because the bus is slow. ; I am late so the bus is slow. ; I late because bus slow is.
Why do you take the bus? | I can't drive, so I take the bus. ; I can't drive, because I take the bus. ; I can't drive so I am bus.
How far is your house? | It is ten kilometers. ; It are ten kilometers. ; I am ten kilometers.
How often do you take the bus? | I take it every day. ; I takes it every day. ; I am take every day.
That is a problem. | Yes, it is. I need a good idea. ; Yes, it are. I need a good idea. ; Yes, I am. I need a idea good.
You should learn to drive. | Yes, that is important. ; Yes, that are important. ; Yes, I am important.
@chat بتسأل عن حد
Who is that man? | He is my teacher. ; He are my teacher. ; I am his teacher.
How old is he? | He is forty years old. ; He are forty years old. ; He is forty year old.
Where does he work? | He works at a school. ; He work at a school. ; He is work school.
When does he start work? | He starts at eight. ; He start at eight. ; He is eight start.
Is he nice? | Yes, he is very nice. ; Yes, he are very nice. ; Yes, I am nice.
Which class does he teach? | He teaches English. ; He teach English. ; He is teach English.
@chat إنت تعبان
You look tired. Why? | I am tired because I work a lot. ; I am tired so I work a lot. ; I tired because work.
Are you still at work? | Yes, I am still at work. ; Yes, I still am at work. ; Yes, I am at work still am.
Do you have a problem? | No, I am just tired. ; No, I am only tired just. ; No, I tired just am.
You should rest. | Yes, that is a good idea. ; Yes, that are a good idea. ; Yes, I am a good idea.
Everyone is at home. | Yes, I go home now. ; Yes, I goes home now. ; Yes, I am home go.
Goodbye! | Goodbye! ; Hello! ; Yes, I am goodbye.
@pairs
wrong | long
true | tree
both | boat
reason | raisin
special | spatial
still | steel
@mission
اسأل نفسك 5 أسئلة بالإنجليزي (Why ...? How old ...? How often ...?) وجاوب عليها بجمل فيها because أو so. مثال: Why do you study English? I study English because ... واقرا الأسئلة والإجابات بصوت عالي.
`);
