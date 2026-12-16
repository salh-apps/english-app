import { lv } from '../lv.js';

export default lv(50, 'الصحة واللياقة', 'تتكلم عن الرياضة والأكل الصحي وروتين التمرين', `
@words
workout | تمرين | 🏋️
cardio | كارديو | 🏃
stretch | يمدّ العضلات | 🤸
warm up | يسخّن | 🔥
jog | يجري ببطء | 🏃‍♂️
yoga | يوجا | 🧘
push-up | ضغط | 💪
sit-up | بطن | 🧎
squat | سكوات | 🦵
treadmill | سير جري | 🏃
trainer | مدرب | 🧑‍🏫
avoid | يبعد عن | 🚫
fit | لياقة / لايق | 💪
fitness | لياقة بدنية | 🏅
strength | قوة | 🦾
stamina | قدرة تحمل | 🔋
calories | سعرات | 🔥
protein | بروتين | 🍗
carbohydrates | نشويات | 🍞
lose weight | يخس | ⬇️
gain weight | يزيد وزنه | ⬆️
snack | سناك | 🍎
fat | دهون | 🧈
junk food | أكل مضر | 🍔
sweat | يعرق | 💦
repetition | تكرار | 🔁
set | مجموعة تمارين | 🔢
rest day | يوم راحة | 😴
lift | يرفع | 🏋️‍♂️
cool down | يهدّي | ❄️
@dialogue
Trainer: Welcome to the gym, Ali. What is your goal? | أهلا بيك في الجيم يا علي. هدفك إيه؟
Ali: I want to lose weight and get fit. | عايز أخس وأبقى لايق.
Trainer: How often do you exercise? | بتتمرن كل قد إيه؟
Ali: Not often. Maybe once a week. | مش كتير. يمكن مرة في الأسبوع.
Trainer: You had better exercise three times a week. | الأفضل تتمرن تلات مرات في الأسبوع.
Ali: What should I do first? | أعمل إيه الأول؟
Trainer: First, warm up for ten minutes. Then do some cardio on the treadmill. | الأول سخّن عشر دقايق. وبعدين اعمل كارديو على السير.
Ali: How long? | قد إيه؟
Trainer: Twenty minutes. After that, do three sets of push-ups and sit-ups. | عشرين دقيقة. بعد كده اعمل تلات مجموعات ضغط وبطن.
Ali: How many repetitions? | كام تكرار؟
Trainer: Ten repetitions in each set. Don't forget to stretch at the end. | عشرة تكرارات في كل مجموعة. وماتنساش تمدّ العضلات في الآخر.
Ali: What about food? | والأكل؟
Trainer: Eat protein and avoid junk food. Drink a lot of water. | كل بروتين وابعد عن الأكل المضر. واشرب مية كتير.
Ali: Can I eat snacks? | ممكن آكل سناك؟
Trainer: Yes, healthy snacks. Fruit is good for you. | أيوه، سناك صحي. الفاكهة كويسة ليك.
Ali: I am sweating a lot! | أنا بعرق جدا!
Trainer: That is good. It means you are burning calories. | ده كويس. معناه إنك بتحرق سعرات.
Ali: How long until I look fit? | هاخد قد إيه لحد ما أبقى لايق؟
Trainer: Usually two or three months. Keep going! | عادة شهرين أو تلاتة. كمّل!
@dq
هدف علي إيه؟ | يخس ويبقى لايق ; يزود وزنه ; يتعلم سباحة
علي بيتمرن كل قد إيه؟ | مرة في الأسبوع ; كل يوم ; تلات مرات
المدرب بيقول يتمرن كام مرة؟ | 3 مرات في الأسبوع ; مرتين ; كل يوم
الأول يعمل إيه؟ | يسخّن عشر دقايق ; كارديو ; ضغط
كام تكرار في كل مجموعة؟ | 10 ; 20 ; 5
يبعد عن إيه في الأكل؟ | الأكل المضر ; الفاكهة ; البروتين
النتيجة هتظهر بعد إمتى؟ | شهرين أو تلاتة ; أسبوع ; سنة
@grammar
title: الروتين الصحي: How often ...؟ و times a week و try to + فعل
= How often do you ...? معناها "كل قد إيه بتـ...؟" والجواب: once a week (مرة) و twice a week (مرتين) و three times a week (3 مرات) و every day (كل يوم) و never (عمري ما).
= الفعل أو الـ ing كفاعل: Swimming is good for you. Eating junk food is bad. (الفعل ing بيشتغل زي اسم)
= want to و need to و try to + فعل: I want to lose weight. I try to exercise every day.
= good for / bad for + ضمير: Fruit is good for you. Junk food is bad for you.
= to + فعل بعد "علشان": I go to the gym to get fit. (علشان أبقى لايق)
= don't forget to + فعل: Don't forget to stretch. وavoid + فعل ing: Avoid eating junk food.
ex: How often do you exercise? | بتتمرن كل قد إيه؟
ex: I exercise three times a week. | بتمرن تلات مرات في الأسبوع.
ex: Swimming is good for you. | السباحة كويسة ليك.
ex: I go to the gym to get fit. | بروح الجيم علشان أبقى لايق.
ex: Don't forget to stretch. | متنساش تمدّ العضلات.
ex: Avoid eating junk food. | ابعد عن أكل الأكل المضر.
q: ___ often do you exercise? | How ; What ; Which
q: I exercise three ___ a week. | times ; time ; many
q: I run ___ a week. (مرة) | once ; one ; first
q: I swim ___ a week. (مرتين) | twice ; two ; second
q: I go to the gym ___ day. (كل) | every ; all ; each of
q: I ___ eat junk food. (عمري ما) | never ; ever ; not
q: ___ is good for you. (السباحة) | Swimming ; Swim ; Swims
q: ___ junk food is bad for you. (أكل) | Eating ; Eat ; Eats
q: Fruit is good ___ you. | for ; to ; at
q: Junk food is bad ___ you. | for ; to ; of
q: I want ___ lose weight. | to ; for ; at
q: I try ___ exercise every day. | to ; for ; at
q: I go to the gym ___ get fit. (علشان) | to ; for ; at
q: Don't forget ___ stretch. | to ; for ; at
q: Avoid ___ junk food. | eating ; eat ; to eat
q: First, ___ up for ten minutes. (سخّن) | warm ; warms ; warming
q: ___ down at the end. (هدّي) | Cool ; Cools ; Cooling
q: I do cardio on the ___. (سير الجري) | treadmill ; protein ; calories
q: I do three ___ of push-ups. (مجموعات) | sets ; set ; sit-ups
q: Ten ___ in each set. (تكرارات) | repetitions ; coaches ; calories
q: The ___ helps me in the gym. (المدرب) | trainer ; snack ; fat
q: Eat ___ for your muscles. (بروتين) | protein ; fat ; sweat
q: Bread has a lot of ___. (نشويات) | carbohydrates ; protein ; yoga
q: This burger has a lot of ___. (دهون) | fat ; stamina ; strength
q: I eat a healthy ___ at five. (سناك) | snack ; set ; workout
q: Running burns ___. (سعرات) | calories ; yoga ; stamina
q: I want to ___ weight. (أخس) | lose ; loses ; lost
q: He wants to ___ weight. (يزيد) | gain ; gains ; gained
q: I ___ a lot in summer. (بعرق) | sweat ; sweats ; sweating
q: I ___ weights. (برفع) | lift ; lifts ; lifted
q: Sunday is my ___ day. (راحة) | rest ; sweat ; set
q: Yoga is good for your ___. (اللياقة) | fitness ; fat ; set
q: I need more ___ to run far. (قدرة تحمل) | stamina ; protein ; yoga
@sentences
What is your goal? | هدفك إيه؟
I want to lose weight and get fit. | عايز أخس وأبقى لايق.
How often do you exercise? | بتتمرن كل قد إيه؟
I exercise three times a week. | بتمرن تلات مرات في الأسبوع.
I run once a week. | بجري مرة في الأسبوع.
I swim twice a week. | بسبح مرتين في الأسبوع.
I never eat junk food. | عمري ما باكل أكل مضر.
I go to the gym to get fit. | بروح الجيم علشان أبقى لايق.
First, warm up for ten minutes. | الأول سخّن عشر دقايق.
Then do some cardio on the treadmill. | وبعدين اعمل كارديو على السير.
Do three sets of push-ups and sit-ups. | اعمل تلات مجموعات ضغط وبطن.
Ten repetitions in each set. | عشرة تكرارات في كل مجموعة.
Don't forget to stretch. | متنساش تمدّ العضلات.
Cool down at the end. | هدّي في الآخر.
Swimming is good for you. | السباحة كويسة ليك.
Eating junk food is bad for you. | أكل الأكل المضر وحش ليك.
Avoid eating junk food. | ابعد عن أكل الأكل المضر.
Eat protein and drink a lot of water. | كل بروتين واشرب مية كتير.
Bread has a lot of carbohydrates. | العيش فيه نشويات كتير.
This burger has a lot of fat. | البرجر ده فيه دهون كتير.
I eat a healthy snack at five. | باكل سناك صحي الساعة خمسة.
I am sweating a lot. | أنا بعرق كتير.
Running burns calories. | الجري بيحرق سعرات.
I lift weights twice a week. | برفع أوزان مرتين في الأسبوع.
I need more stamina. | محتاج قدرة تحمل أكتر.
He wants to gain weight. | هو عايز يزود وزنه.
My trainer is very good. | المدرب بتاعي كويس جدا.
Sunday is my rest day. | الأحد يوم راحتي.
Yoga is good for your strength. | اليوجا كويسة لقوتك.
How long until I look fit? | هاخد قد إيه لحد ما أبقى لايق؟
@chat في الجيم
What is your goal? | I want to lose weight. ; I want lose weight. ; I wants to lose weight.
How often do you exercise? | Once a week. ; One a week. ; Once week a.
You had better exercise three times a week. | Yes, I will try. ; Yes, I will tries. ; Yes, I try will.
What should I do first? | First, warm up for ten minutes. ; First, warming up for ten minutes. ; First, warms up for ten minutes.
How many repetitions? | Ten in each set. ; Ten on each set. ; Ten in each sets.
Don't forget to stretch! | I won't. ; I don't will. ; I am not.
@chat الأكل الصحي
What should I eat? | Eat protein and fruit. ; Eats protein and fruit. ; Eating protein and fruit.
Is junk food bad for me? | Yes, it is bad for you. ; Yes, it is bad to you. ; Yes, it are bad for you.
Can I eat snacks? | Yes, healthy snacks. ; Yes, health snacks. ; Yes, healthily snacks.
How much water should I drink? | A lot of water. ; Many water. ; A lot waters.
Is bread bad? | No, but it has a lot of carbohydrates. ; No, but it have a lot of carbohydrates. ; No, but it has many carbohydrates of.
Good. I will try. | Keep going! ; Keeps going! ; Keep go!
@chat بعد التمرين
Are you tired? | Yes, I am sweating a lot. ; Yes, I am sweat a lot. ; Yes, I sweating a lot.
Did you stretch? | Yes, and I cooled down. ; Yes, and I cool downed. ; Yes, and I was cool down.
Do you want a snack? | Yes, I will have fruit. ; Yes, I will has fruit. ; Yes, I have will fruit.
When is your rest day? | Sunday is my rest day. ; Sunday are my rest day. ; Sunday is rest my day.
How often do you swim? | Twice a week. ; Two times week. ; Twice a weeks.
It is very good for you! | Yes, I feel stronger. ; Yes, I feel strong more. ; Yes, I feel more strongest.
@pairs
fit | fat
trainer | train
jog | job
yoga | yolk
sweat | sweet
lift | left
@mission
اكتب روتينك الصحي (أو اللي نفسك تعمله) في 5 جمل: I exercise ... times a week. I try to eat ... I never ... Swimming is good for you. واقرأهم بصوت عالي.
`);
