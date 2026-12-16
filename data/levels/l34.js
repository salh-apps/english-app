import { lv } from '../lv.js';

export default lv(34, 'الدكتور والدوا', 'تشرح للدكتور بتشتكي من إيه وتفهم النصيحة والدوا', `
@words
throat | زور | 🗣️
sore throat | التهاب في الزور | 🤒
flu | برد شديد (إنفلونزا) | 🤧
pain | وجع | 😣
stomach ache | وجع بطن | 🤢
toothache | وجع سنان | 🦷
tablet | قرص | 💊
syrup | شراب دوا | 🧴
injection | حقنة | 💉
prescription | روشتة | 📝
patient | مريض | 🛌
clinic | عيادة | 🏥
emergency | طوارئ | 🚨
ambulance | إسعاف | 🚑
bandage | رباط (شاش) | 🩹
cream | كريم / مرهم | 🧴
dizzy | دايخ | 😵
allergy | حساسية | 🌼
sneeze | يعطس | 🤧
advice | نصيحة | 💡
recover | يتعافى | 💪
swollen | ورمان | 🎈
itchy | بيهرش | 🐜
matter | مشكلة / أمر | ❓
infection | عدوى / التهاب | 🦠
shouldn't | لا يجب / متـ...ش | 🚫
blood pressure | ضغط الدم | 🩸
test | تحليل / اختبار | 🧪
examine | يكشف على | 🩺
check-up | كشف دوري | 📋
@dialogue
Doctor: Good morning. What is the matter? | صباح الخير. إيه المشكلة؟
Ali: I have a sore throat and a fever. | عندي التهاب في الزور وحرارة.
Doctor: When did it begin? | بدأ إمتى؟
Ali: It began two days ago. | بدأ من يومين.
Doctor: Do you have a cough? | عندك كحة؟
Ali: Yes, and my head hurts. | أيوه، وراسي بتوجعني.
Doctor: Let me examine you. Open your mouth, please. | خليني أكشف عليك. افتح بقك من فضلك.
Ali: Is it dangerous? | هل ده خطير؟
Doctor: No, it is not dangerous. I think you have the flu. | لأ، مش خطير. أعتقد إنك عندك برد شديد.
Ali: Do I need medicine? | محتاج دوا؟
Doctor: Yes. Take this tablet three times a day. | أيوه. خد القرص ده تلات مرات في اليوم.
Ali: Before or after food? | قبل الأكل ولا بعده؟
Doctor: After food. And you should drink a lot of water. | بعد الأكل. ولازم تشرب مية كتير.
Ali: Should I go to work? | أروح الشغل؟
Doctor: No, you shouldn't. You should rest for three days. | لأ، متروحش. ارتاح تلات أيام.
Ali: Thank you, doctor. | شكرا يا دكتور.
Doctor: Come back on Friday for a check-up. | تعالى يوم الجمعة للكشف.
@dq
علي عنده إيه؟ | التهاب زور وحرارة ; وجع بطن ; وجع سنان
المرض بدأ إمتى؟ | من يومين ; من أسبوع ; النهارده
الدكتور شخّص إيه؟ | برد شديد ; حساسية ; عدوى
الدوا إزاي؟ | قرص تلات مرات في اليوم ; شراب ; حقنة
الدوا قبل ولا بعد الأكل؟ | بعد الأكل ; قبل الأكل ; مش مهم
علي يروح الشغل؟ | لأ، يرتاح تلات أيام ; أيوه ; يوم واحد بس
علي يرجع للدكتور إمتى؟ | يوم الجمعة ; بكرة ; بعد شهر
@grammar
title: عند الدكتور: What is the matter? و My ... hurts و You should ...
= الدكتور بيسأل: What is the matter? أو Where does it hurt? وإنت بتجاوب: My head hurts. My stomach hurts.
= الأمراض بنقول معاها have: I have a fever. I have the flu. I have a sore throat.
= النصيحة بـ should: You should rest. You should drink water. والفعل بعدها من غير s.
= النهي في النصيحة بـ shouldn't: You shouldn't go to work.
= السؤال: Should I take the tablet? والجواب: Yes, you should. أو No, you shouldn't.
= المرات: Take it three times a day. يعني تلات مرات في اليوم. وبعد وقبل: before food و after food.
ex: What is the matter? | إيه المشكلة؟
ex: My head hurts. | راسي بتوجعني.
ex: I have the flu. | عندي برد شديد.
ex: You should rest. | لازم ترتاح.
ex: You shouldn't go to work. | متروحش الشغل.
ex: Take it three times a day. | خدّه تلات مرات في اليوم.
q: What is the ___? (المشكلة) | matter ; pain ; test
q: My head ___. (بتوجعني) | hurts ; hurt ; hurting
q: My legs ___. (بتوجعني) | hurt ; hurts ; hurting
q: I ___ a fever. | have ; has ; am
q: She ___ the flu. | has ; have ; is
q: You ___ rest. (لازم) | should ; should to ; shoulds
q: He should ___ water. (يشرب) | drink ; drinks ; drank
q: You should ___ at home. (تفضل) | stay ; stays ; stayed
q: You ___ go to work. (متروحش) | shouldn't ; don't should ; not should
q: ___ I take the tablet? | Should ; Do ; Am
q: Should I rest? — Yes, you ___. | should ; do ; are
q: Should I work? — No, you ___. | shouldn't ; don't ; aren't
q: Take it three ___ a day. | times ; time ; many
q: Take it ___ food. (بعد) | after ; before ; at
q: Take it ___ food. (قبل) | before ; after ; for
q: Come back ___ Friday. | on ; at ; in
q: I have a ___ throat. (التهاب) | sore ; swollen ; dizzy
q: I have a ___ in my stomach. (وجع) | pain ; test ; clinic
q: I have a ___ in my tooth. (وجع سنان) | toothache ; sneeze ; symptom
q: I need a ___ for the medicine. (روشتة) | prescription ; patient ; injection
q: Take this ___. (قرص) | tablet ; syrup ; bandage
q: The nurse gave me an ___. (حقنة) | injection ; ambulance ; advice
q: Put this ___ on your hand. (كريم) | cream ; tablet ; syrup
q: Call the ___! (إسعاف) | ambulance ; clinic ; patient
q: This is an ___. (طوارئ) | emergency ; infection ; allergy
q: I feel ___. (دايخ) | dizzy ; swollen ; itchy
q: My hand is ___. (ورمانة) | swollen ; dizzy ; dirty
q: I have an ___ to milk. (حساسية) | allergy ; infection ; injection
q: Please ___ me, doctor. (اكشف) | examine ; recover ; sneeze
q: He will ___ in three days. (يتعافى) | recover ; examine ; sneeze
q: Thank you for your ___. (نصيحة) | advice ; symptom ; treatment
@sentences
What is the matter? | إيه المشكلة؟
I have a sore throat. | عندي التهاب في الزور.
I have a fever and a cough. | عندي حرارة وكحة.
My head hurts. | راسي بتوجعني.
My stomach hurts. | بطني بتوجعني.
I have a stomach ache. | عندي وجع بطن.
I have a toothache. | عندي وجع سنان.
It began two days ago. | بدأ من يومين.
Let me examine you. | خليني أكشف عليك.
Open your mouth, please. | افتح بقك من فضلك.
I think you have the flu. | أعتقد إنك عندك برد شديد.
It is not dangerous. | مش خطير.
You should rest at home. | لازم ترتاح في البيت.
You should drink a lot of water. | لازم تشرب مية كتير.
You shouldn't go to work. | متروحش الشغل.
Should I take the medicine? | آخد الدوا؟
Take this tablet three times a day. | خد القرص ده تلات مرات في اليوم.
Take it after food. | خده بعد الأكل.
Take the syrup before food. | خد الشراب قبل الأكل.
Here is your prescription. | اتفضل الروشتة.
The nurse gave me an injection. | الممرضة إدتني حقنة.
Put the cream on your hand. | حط الكريم على إيدك.
Put a bandage on your hand. | حط رباط على إيدك.
I feel dizzy. | حاسس بدوخة.
My hand is swollen and itchy. | إيدي ورمانة وبتهرش.
I have an allergy. | عندي حساسية.
Call the ambulance! | كلّم الإسعاف!
The patient is in the clinic. | المريض في العيادة.
Come back on Friday for a check-up. | تعالى يوم الجمعة للكشف.
Thank you for your advice, doctor. | شكرا على نصيحتك يا دكتور.
@chat عند الدكتور
What is the matter? | I have a sore throat and a fever. ; I has a sore throat and a fever. ; I am sore throat and fever.
When did it begin? | It began two days ago. ; It begin two days ago. ; It begins two days ago.
Do you have a cough? | Yes, and my head hurts. ; Yes, and my head hurt. ; Yes, and my head is hurts.
Open your mouth, please. | Yes. Is it dangerous? ; Yes. It is dangerous? ; Yes. Does dangerous?
No, you have the flu. | Do I need medicine? ; Need I medicine? ; Do I needs medicine?
Yes. Take this tablet. | Before or after food? ; Before or after foods? ; Before and after food?
@chat نصيحة
I have a stomach ache. | You should rest. ; You should to rest. ; You shoulds rest.
Should I go to work? | No, you shouldn't. ; No, you don't should. ; No, you shouldn't to.
Should I drink tea? | Yes, you should. ; Yes, you shoulds. ; Yes, you do.
Should I eat a lot? | No, you shouldn't eat a lot. ; No, you shouldn't eats a lot. ; No, you don't should eat a lot.
How long should I rest? | You should rest for three days. ; You should rests for three days. ; You rest should for three days.
Thank you, doctor. | Come back on Friday. ; Comes back on Friday. ; Come back at Friday.
@chat الصيدلية
Can I help you? | Yes, I need some medicine. ; Yes, I needs some medicine. ; Yes, I am need medicine.
What is the matter? | I have a headache and a cough. ; I has a headache and a cough. ; I am headache and a cough.
Do you have a prescription? | Yes, here it is. ; Yes, here is it. ; Yes, here they is.
Take this tablet twice a day. | After food? ; After foods? ; Afters food?
Yes, after food. | Thank you very much. ; Thank you very many. ; Thanks you very much.
Have a good day! | Thank you. ; Thank you, have. ; Thanking you.
@pairs
tablet | table
cream | dream
pain | pan
test | text
clinic | click
sneeze | freeze
@mission
اكتب 5 جمل بتقول فيها لدكتور إيه المشكلة: I have a ... My ... hurts. It began ... ago. وبعدين اكتب 3 نصايح بـ should لصاحبك التعبان.
`);
