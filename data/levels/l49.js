import { lv } from '../lv.js';

export default lv(49, 'الأعراض والنصايح', 'تشرح الأعراض بالتفصيل وتفهم نصايح الدكتور', `
@words
X-ray | أشعة | 🩻
diagnosis | تشخيص | 🩺
prescribe | يكتب علاج | 📝
dose | جرعة | 💊
side effect | أثر جانبي | ⚠️
painkiller | مسكّن | 💊
antibiotic | مضاد حيوي | 💊
vitamin | فيتامين | 🍊
diet | نظام غذائي | 🥗
unhealthy | مش صحي | 🍟
balanced | متوازن | ⚖️
stress | ضغط نفسي | 😰
muscle | عضلة | 💪
bone | عظمة | 🦴
joint | مفصل | 🦵
sprain | التواء | 🤕
bruise | كدمة | 🟣
rash | طفح جلدي | 🔴
nausea | غثيان | 🤢
breathe | يتنفس | 🌬️
pulse | نبض | 💓
chest | صدر | 🫁
runny nose | رشح | 🤧
insomnia | أرق | 🌙
heal | يتشافى | 🩹
cure | علاج شافي | 💊
dehydrated | جفاف | 🏜️
symptom | عرض مرضي | 🌡️
had better | الأفضل إنك | ☝️
fracture | كسر | 🦴
@dialogue
Doctor: Good morning, Ali. What happened? | صباح الخير يا علي. حصل إيه؟
Ali: I played football yesterday and fell. My foot hurts. | لعبت كورة امبارح ووقعت. رجلي بتوجعني.
Doctor: Show me. Does it hurt when I touch it? | وريني. بتوجعك لما ألمسها؟
Ali: Yes, it hurts a lot. It is swollen too. | أيوه، بتوجع جدا. وكمان ورمانة.
Doctor: I think it is a sprain. We need an X-ray to check the bone. | أعتقد إنه التواء. محتاجين أشعة نتأكد من العظمة.
Ali: Is it broken? | هي مكسورة؟
Doctor: No, the bone is fine. It is only a sprain. | لأ، العظمة سليمة. ده التواء بس.
Ali: What can I do? | أعمل إيه؟
Doctor: Rest your foot and put a bandage on it. | ريّح رجلك وحط عليها رباط.
Ali: Can I take a painkiller? | ممكن آخد مسكّن؟
Doctor: Yes, but only two tablets a day. Read the dose carefully. | أيوه، بس قرصين في اليوم بس. اقرأ الجرعة كويس.
Ali: Are there any side effects? | فيه أثر جانبي؟
Doctor: Some people feel dizzy, so don't drive. | بعض الناس بيحسوا بدوخة، فمتسوقش.
Ali: Should I do exercise? | أعمل رياضة؟
Doctor: No, not for a week. You had better rest. | لأ، مش لمدة أسبوع. الأفضل إنك ترتاح.
Ali: And what should I eat? | وآكل إيه؟
Doctor: Eat a balanced diet. Why don't you take vitamins? | كُل أكل متوازن. إيه رأيك تاخد فيتامينات؟
Ali: Good idea. How long will it take to heal? | فكرة حلوة. هتاخد قد إيه علشان تتشافى؟
Doctor: About two weeks. Come back on the twentieth for a check-up. | حوالي أسبوعين. تعالى يوم عشرين للكشف.
@dq
علي حصله إيه؟ | وقع وهو بيلعب كورة ; حادثة عربية ; وقع من السلم
التشخيص إيه؟ | التواء ; كسر ; التهاب
العظمة إزاي؟ | سليمة ; مكسورة ; مشروخة
علي ياخد إيه للوجع؟ | مسكّن قرصين في اليوم ; مضاد حيوي ; حقنة
إيه الأثر الجانبي؟ | دوخة ; غثيان ; طفح جلدي
علي يعمل رياضة؟ | لأ، لأسبوع ; أيوه ; كل يوم
الكشف الجاي إمتى؟ | يوم عشرين ; بعد أسبوع ; بكرة
@grammar
title: النصايح: You had better ... و Why don't you ...؟ و It hurts when ...
= had better + الفعل: You had better rest. معناها "الأفضل إنك ترتاح" (نصيحة قوية) والنفي: You had better not drive.
= Why don't you + الفعل؟ معناها "إيه رأيك تـ ...": Why don't you take vitamins? (اقتراح لطيف)
= should و shouldn't للنصيحة العامة: You should eat a balanced diet. You shouldn't eat fast food.
= It hurts when + جملة: It hurts when I walk. (بتوجع لما أمشي) وDoes it hurt when I touch it?
= للألم: My foot hurts. أو I have a pain in my foot. أو My foot is swollen. (ورمانة)
= الأعراض: I feel dizzy. I have nausea. I have a rash. I have a runny nose. I can't sleep (أرق).
ex: You had better rest. | الأفضل إنك ترتاح.
ex: You had better not drive. | الأفضل متسوقش.
ex: Why don't you take vitamins? | إيه رأيك تاخد فيتامينات؟
ex: It hurts when I walk. | بتوجع لما أمشي.
ex: You should eat a balanced diet. | لازم تاكل أكل متوازن.
ex: I have a runny nose. | عندي رشح.
q: You had ___ rest. | better ; best ; good
q: You had better ___ drive. (متسوقش) | not ; no ; don't
q: You had better ___ at home. (تفضل) | stay ; to stay ; staying
q: Why ___ you take vitamins? | don't ; doesn't ; not
q: Why don't you ___ a doctor? (تروح) | see ; sees ; seeing
q: Why don't you ___ some rest? | take ; takes ; taking
q: You ___ eat a balanced diet. (لازم) | should ; had ; are
q: You ___ eat fast food. (متاكلش) | shouldn't ; don't should ; not should
q: It hurts ___ I walk. (لما) | when ; where ; what
q: Does it hurt ___ I touch it? | when ; where ; who
q: My foot ___. (بتوجعني) | hurts ; hurt ; hurting
q: I have a ___ in my back. (وجع) | pain ; rash ; dose
q: My foot is ___. (ورمانة) | swollen ; balanced ; healed
q: I feel ___. (دايخ) | dizzy ; balanced ; unhealthy
q: I have a ___ nose. (رشح) | runny ; running ; run
q: I can't sleep. I have ___. (أرق) | insomnia ; nausea ; rash
q: I feel sick. I have ___. (غثيان) | nausea ; insomnia ; muscle
q: I have a red ___ on my arm. (طفح) | rash ; bone ; joint
q: I have a ___ on my leg. (كدمة) | bruise ; fracture ; pulse
q: The doctor did an ___. (أشعة) | X-ray ; vitamin ; dose
q: The ___ is a sprain. (تشخيص) | diagnosis ; symptom is ; side effect
q: A ___ shows that you are sick. (عرض) | symptom ; diet ; dose
q: The doctor will ___ medicine. (يكتب) | prescribe ; prescribes ; prescribed
q: Take one ___ every morning. (جرعة) | dose ; bone ; chest
q: Some medicine has a ___ effect. (جانبي) | side ; sick ; hurt
q: Take a ___ for the pain. (مسكّن) | painkiller ; vitamin ; diet
q: He needs an ___. (مضاد حيوي) | antibiotic ; X-ray ; diet
q: Eat a ___ diet. (متوازن) | balanced ; unhealthy ; dizzy
q: Fast food is ___. (مش صحي) | unhealthy ; balanced ; healed
q: It is a ___ of the bone. (كسر) | fracture ; sprain ; muscle
q: Breathe slowly. ___ in. (تنفّس) | Breathe ; Breath ; Breathing
q: My ___ is strong. (عضلة) | muscle ; pulse ; chest
q: He felt ___ after the long walk. (جفاف) | dehydrated ; healed ; balanced
@sentences
What happened? | حصل إيه؟
I played football and fell. | لعبت كورة ووقعت.
My foot hurts. | رجلي بتوجعني.
It hurts when I walk. | بتوجع لما أمشي.
Does it hurt when I touch it? | بتوجع لما ألمسها؟
It is swollen. | هي ورمانة.
I think it is a sprain. | أعتقد إنه التواء.
We need an X-ray. | محتاجين أشعة.
The bone is fine. | العظمة سليمة.
It is only a sprain. | ده التواء بس.
The diagnosis is easy. | التشخيص سهل.
You had better rest. | الأفضل إنك ترتاح.
You had better not drive. | الأفضل متسوقش.
Why don't you take vitamins? | إيه رأيك تاخد فيتامينات؟
You should eat a balanced diet. | لازم تاكل أكل متوازن.
You shouldn't eat fast food. | متاكلش أكل سريع.
Fast food is unhealthy. | الأكل السريع مش صحي.
Take a painkiller for the pain. | خد مسكّن للوجع.
Read the dose carefully. | اقرأ الجرعة كويس.
Are there any side effects? | فيه أثر جانبي؟
The doctor will prescribe an antibiotic. | الدكتور هيكتب مضاد حيوي.
I have a runny nose. | عندي رشح.
I can't sleep. I have insomnia. | مش بعرف أنام. عندي أرق.
I feel dizzy and I have nausea. | حاسس بدوخة وغثيان.
I have a red rash on my arm. | عندي طفح أحمر على دراعي.
He has a bruise on his leg. | عنده كدمة في رجله.
Breathe slowly. | تنفّس ببطء.
How long will it take to heal? | هتاخد قد إيه علشان تتشافى؟
Stress is not good for you. | الضغط النفسي مش كويس ليك.
Come back for a check-up. | تعالى للكشف.
@chat الأعراض
What is the matter? | My foot hurts when I walk. ; My foot hurt when I walk. ; My foot hurts when I walking.
Is it swollen? | Yes, it is swollen. ; Yes, it are swollen. ; Yes, it swollen is.
We need an X-ray. | Is it broken? ; It is broken? ; Does it broken?
No, it is a sprain. | What can I do? ; What I can do? ; What do I can do?
You had better rest. | Can I take a painkiller? ; Can I taking a painkiller? ; Can I takes a painkiller?
Yes, but read the dose carefully. | Are there any side effects? ; Is there any side effects? ; Are there any side effect?
@chat نصيحة
I can't sleep at night. | Why don't you drink warm milk? ; Why you don't drink warm milk? ; Why don't you drinking warm milk?
I feel stress at work. | You should rest more. ; You should to rest more. ; You shoulds rest more.
I eat a lot of fast food. | You had better stop. ; You had better to stop. ; You has better stop.
Is fast food unhealthy? | Yes, it is. ; Yes, it are. ; Yes, it does.
What should I eat? | Eat a balanced diet. ; Eats a balanced diet. ; Eating a balanced diet.
Thank you for your advice. | You are welcome. ; You are welcomed. ; You welcome.
@chat عند الصيدلي
I have a runny nose and a cough. | You should take this syrup. ; You should to take this syrup. ; You shoulds take this syrup.
How many times a day? | Three times a day. ; Three time a day. ; Three times day a.
Is it before food? | No, after food. ; No, afters food. ; No, after foods.
Are there any side effects? | You may feel dizzy. ; You may feels dizzy. ; You may be feel dizzy.
Should I drive? | No, you had better not. ; No, you had not better. ; No, you better had not.
How long will it take to heal? | About three days. ; About three day. ; About three days are.
@pairs
bone | born
pulse | police
dose | dice
chest | cheese
stress | dress
muscle | hustle
@mission
اكتب مشكلة صحية خيالية و5 نصايح بـ should و had better و Why don't you: My foot hurts. You had better rest. Why don't you take vitamins? واقرأهم بصوت عالي.
`);
