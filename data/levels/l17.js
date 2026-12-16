import { lv } from '../lv.js';

export default lv(17, 'الهوايات والرياضة', 'تتكلم عن هواياتك ورياضتك ووقت فراغك', `
@words
hobby | هواية | 🎯
sport | رياضة | 🏅
football | كورة قدم | ⚽
tennis | تنس | 🎾
basketball | كورة سلة | 🏀
gym | جيم | 🏋️
exercise | يتمرّن / تمرين | 🤸
ball | كورة | ⚽
player | لاعب | 🧑‍⚽
match | ماتش | 🏟️
win | يكسب | 🏆 | lose
lose | يخسر | 😞 | win
enjoy | يستمتع | 😊
hate | يكره | 😠
favorite | مفضّل | ⭐
fun | ممتع / متعة | 🎉
free time | وقت فراغ | 🕐
draw | يرسم | 🎨
garden | جنينة | 🌿
together | مع بعض | 🤝 | alone
alone | لوحده | 🚶 | together
often | كتير (بتكرار) | 🔄
usually | عادةً | 📆
strong | قوي | 💪 | weak
weak | ضعيف | 🥀 | strong
kick | يشوط | 🦶
throw | يرمي | ⚾
weight | ثقل / وزن | ⚖️
lift | يرفع | 🏋️
catch | يمسك / يلقط | 🧤
@dialogue
Omar: What is your hobby, Ali? | هوايتك إيه يا علي؟
Ali: My hobby is football. I play with my friends on Friday. | هوايتي الكورة. بلعب مع صحابي يوم الجمعة.
Omar: Is it fun? | ممتعة؟
Ali: Yes, I enjoy it. We play together in the park. | أيوه، بستمتع بيها. بنلعب مع بعض في الحديقة.
Omar: Is your team good? | فريقك كويس؟
Ali: Yes, we often win. Sometimes we lose. | أيوه، كتير بنكسب. وساعات بنخسر.
Omar: When is the match? | الماتش إمتى؟
Ali: The match is on Friday at five. | الماتش يوم الجمعة الساعة خمسة.
Omar: I don't like football. | أنا مبحبش الكورة.
Ali: What is your favorite sport? | إيه رياضتك المفضلة؟
Omar: I go to the gym. I lift weights. | أنا بروح الجيم. برفع أثقال.
Ali: Is it difficult? | صعب؟
Omar: No, it is easy, but I am not strong. | لأ، سهل، بس أنا مش قوي.
Ali: Do you go every day? | بتروح كل يوم؟
Omar: I usually go on Monday and Thursday. | عادة بروح الاتنين والخميس.
Ali: Good. Come and play football on Friday. | كويس. تعالى العب كورة يوم الجمعة.
Omar: Fine, I am free on Friday. | تمام، أنا فاضي يوم الجمعة.
@dq
هواية علي إيه؟ | كورة القدم ; التنس ; الجيم
علي بيلعب مع مين؟ | صحابه ; أخوه ; لوحده
فريق علي بيكسب؟ | كتير ; مبيكسبش أبدا ; دايما
الماتش إمتى؟ | الجمعة الساعة 5 ; السبت ; الخميس
عمر مبيحبش إيه؟ | الكورة ; الجيم ; الرياضة
عمر بيروح الجيم إمتى؟ | الاتنين والخميس ; كل يوم ; يوم الجمعة
عمر هيعمل إيه يوم الجمعة؟ | هيلعب كورة ; هيروح الجيم ; هيشتغل
@grammar
title: like + فعل ing، وكلمات التكرار: often و usually
= بعد like و love و enjoy و hate بنحط الفعل + ing: I like playing football. She enjoys swimming.
= play مع الألعاب (play football)، وgo مع الأنشطة (go swimming) و (go to the gym).
= often (كتير) و usually (عادةً) و always و sometimes و never بتيجي قبل الفعل: I often play. وبعد am و is و are: He is often late.
= favorite معناها "المفضل": My favorite sport is tennis.
= together معناها "مع بعض"، وalone معناها "لوحدي".
= win معناها "يكسب" وlose معناها "يخسر": We win. He wins. They lose.
ex: I like playing football. | بحب ألعب كورة.
ex: She enjoys swimming. | هي بتستمتع بالسباحة.
ex: I often go to the gym. | كتير بروح الجيم.
ex: He is usually busy. | هو عادة مشغول.
ex: My favorite sport is tennis. | رياضتي المفضلة التنس.
ex: We play together. | بنلعب مع بعض.
q: I like ___ football. (ألعب) | playing ; play ; plays
q: She enjoys ___. (السباحة) | swimming ; swim ; swims
q: He likes ___ books. (قراءة) | reading ; read ; reads
q: I love ___ music. (سماع) | listening to ; listen to ; listens to
q: I hate ___ early. (أصحى) | getting up ; get up ; gets up
q: We enjoy ___ together. (نلعب) | playing ; play ; plays
q: I ___ football on Friday. (بلعب) | play ; plays ; playing
q: She ___ tennis. | plays ; play ; playing
q: I go ___ the gym. | to ; at ; in
q: I often ___ to the gym. | go ; goes ; going
q: He often ___ to the gym. | goes ; go ; going
q: I ___ play football. (عادةً) | usually ; usual ; every
q: She is ___ late. (دايما) | always ; sometimes ; never
q: He ___ goes to the beach. (كتير) | often ; is often ; are often
q: My ___ sport is tennis. (المفضلة) | favorite ; favorites ; first
q: What is your ___? (هواية) | hobby ; sport ; match
q: We ___ the match. (بنكسب) | win ; wins ; winning
q: My team ___. (بتخسر) | loses ; lose ; losing
q: The ___ is very fast. (اللاعب) | player ; ball ; match
q: The ___ is on Saturday. (الماتش) | match ; ball ; gym
q: He kicks the ___. (الكورة) | ball ; gym ; hobby
q: I play ___ with my friends. (كورة قدم) | football ; gym ; weight
q: She plays ___. (تنس) | tennis ; sport ; hobby
q: I lift ___. (أثقال) | weights ; sport ; garden
q: I am ___. (قوي) | strong ; weak ; alone
q: He is ___. (ضعيف) | weak ; strong ; fun
q: We play ___. (مع بعض) | together ; alone ; often
q: I don't play ___. (لوحدي) | alone ; together ; fun
q: It is ___. (ممتع) | fun ; weak ; alone
q: I ___ in my free time. (برسم) | draw ; draws ; drawing
q: I have ___ time on Friday. (فاضي) | free ; many ; much
@sentences
What is your hobby? | هوايتك إيه؟
My hobby is football. | هوايتي كورة القدم.
I like sports. | بحب الرياضة.
I play football with my friends. | بلعب كورة مع صحابي.
We play on Friday. | بنلعب يوم الجمعة.
My brother plays tennis. | أخويا بيلعب تنس.
He plays basketball too. | هو بيلعب كورة سلة كمان.
I go to the gym on Monday and Thursday. | بروح الجيم الاتنين والخميس.
I exercise in the morning. | بتمرّن الصبح.
I lift weights. | برفع أثقال.
I am strong. | أنا قوي.
He is weak. | هو ضعيف.
The ball is in the park. | الكورة في الحديقة.
He kicks the ball. | هو بيشوط الكورة.
She throws the ball. | هي بترمي الكورة.
The player is very fast. | اللاعب سريع جدا.
The match is on Saturday. | الماتش يوم السبت.
My team wins. | فريقي بيكسب.
My team loses. | فريقي بيخسر.
I enjoy football. | بستمتع بكورة القدم.
I hate the traffic. | بكره زحمة المرور.
My favorite sport is tennis. | رياضتي المفضلة التنس.
It is fun. | ده ممتع.
I have free time on Friday. | عندي وقت فراغ يوم الجمعة.
I draw in my free time. | برسم في وقت فراغي.
I like the garden. | بحب الجنينة.
We play together. | بنلعب مع بعض.
I often go to the beach. | كتير بروح الشاطئ.
I usually walk in the evening. | عادةً بمشي بالليل.
I don't play alone. | مبلعبش لوحدي.
@chat هواياتك
What is your hobby? | My hobby is football. ; My hobby are football. ; I am football hobby.
Do you play with your friends? | Yes, we play on Friday. ; Yes, we plays on Friday. ; Yes, we are Friday.
Is your team good? | Yes, we often win. ; Yes, we often wins. ; Yes, we win often are.
Do you enjoy it? | Yes, it is fun. ; Yes, it are fun. ; Yes, I am fun.
When is the match? | It is on Friday at five. ; It are on Friday at five. ; I am Friday five.
Can I play too? | Yes, play with us! ; Yes, play with we! ; Yes, I play with us!
@chat الجيم
Do you go to the gym? | Yes, I go on Monday and Thursday. ; Yes, I goes on Monday and Thursday. ; Yes, I am gym.
Do you lift weights? | Yes, I lift weights. ; Yes, I lifts weights. ; Yes, I am weights.
Are you strong? | Yes, I am strong. ; Yes, I are strong. ; Yes, I strong am.
Do you exercise in the morning? | No, I exercise in the evening. ; No, I exercises in the evening. ; No, I am evening.
Do you go alone? | No, I go with my friend. ; No, I goes with my friend. ; No, I am friend.
That is good! | Yes, we exercise together. ; Yes, we exercises together. ; Yes, we are together exercise.
@chat وقت الفراغ
What do you do in your free time? | I draw and I listen to music. ; I draws and I listens to music. ; I am draw music.
Do you like sports? | Yes, I like playing tennis. ; Yes, I like play tennis. ; Yes, I likes playing tennis.
What is your favorite sport? | My favorite sport is tennis. ; My favorite sport are tennis. ; I am tennis sport.
Do you play often? | Yes, I usually play on Saturday. ; Yes, I usually plays on Saturday. ; Yes, I am Saturday.
Do you win? | Sometimes I win. Sometimes I lose. ; Sometimes I wins. Sometimes I loses. ; Sometimes I am win.
It is fun! | Yes, I enjoy it. ; Yes, I enjoys it. ; Yes, I am enjoy.
@pairs
win | when
ball | bowl
gym | jam
fun | fan
hate | heat
strong | wrong
@mission
اكتب 5 جمل عن هواياتك ورياضتك المفضلة بـ like + ing. مثال: I like playing football. وبعدين اقراهم بصوت عالي.
`);
