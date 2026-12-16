import { lv } from '../lv.js';

export default lv(16, 'بتعمل إيه دلوقتي', 'تقول إيه اللي بيحصل دلوقتي', `
@words
sit | يقعد | 🪑 | stand
stand | يقف | 🧍 | sit
run | يجري | 🏃
jump | يقفز | 🤸
swim | يسبح | 🏊
dance | يرقص | 💃
sing | يغني | 🎤
laugh | يضحك | 😂 | cry
cry | يعيّط | 😢 | laugh
talk | يتكلم مع | 💬
think | يفكر | 💭
send | يبعت | 📤
stay | يفضل / يقعد | 🏠
give | يدي | 🎁
put | يحط | 📥
find | يلاقي | 🔍
bring | يجيب | 🛍️
right now | دلوقتي حالا | ⌚
at the moment | في اللحظة دي | ⏰
photo | صورة | 📷
music | موسيقى | 🎵
movie | فيلم | 🎬
TV | تلفزيون | 📺
game | لعبة | 🎮
song | أغنية | 🎶
computer | كمبيوتر | 💻
me | أنا (مفعول) | 🙋
him | هو (مفعول) | 👨
us | إحنا (مفعول) | 👥
them | هم (مفعول) | 👫
@dialogue
Ali: Hello, Sara! What are you doing now? | أهلا يا سارة! بتعملي إيه دلوقتي؟
Sara: I am cooking. And you? | أنا بطبخ. وإنت؟
Ali: I am sitting at home. I am watching a movie. | أنا قاعد في البيت. بتفرج على فيلم.
Sara: What is Omar doing? | وعمر بيعمل إيه؟
Ali: He is working in the office. | بيشتغل في المكتب.
Sara: And your mother and father? | وأمك وأبوك؟
Ali: They are sleeping. | نايمين.
Sara: Are the children playing outside? | الأولاد بيلعبوا برّه؟
Ali: Yes, they are running in the park. | أيوه، بيجروا في الحديقة.
Sara: Is it sunny? | الجو مشمس؟
Ali: Yes, it is sunny and warm. | أيوه، مشمس ودافي.
Sara: I am listening to music now. | أنا بسمع موسيقى دلوقتي.
Ali: Send me a photo of your food. | ابعتيلي صورة لأكلك.
Sara: Yes, I am sending it now. | أيوه، بابعتها دلوقتي.
Ali: Thank you! Bring some food tomorrow. | شكرا! هاتي شوية أكل بكرة.
Sara: Fine. Goodbye! | تمام. مع السلامة!
@dq
سارة بتعمل إيه؟ | بتطبخ ; بتتفرج على فيلم ; نايمة
علي بيعمل إيه؟ | قاعد بيتفرج على فيلم ; بيشتغل ; بيطبخ
عمر بيعمل إيه؟ | بيشتغل في المكتب ; نايم ; بيلعب
أم علي وأبوه بيعملوا إيه؟ | نايمين ; بيطبخوا ; بيشتغلوا
الأولاد بيعملوا إيه؟ | بيجروا في الحديقة ; نايمين ; بيتفرجوا على فيلم
الجو عامل إزاي؟ | مشمس ودافي ; ممطر ; برد
علي طلب من سارة إيه؟ | صورة لأكلها ; فلوس ; كتاب
@grammar
title: المضارع المستمر: am / is / are + فعل + ing
= لما حاجة بتحصل دلوقتي: am أو is أو are + الفعل + ing: I am reading. She is cooking. They are playing.
= am مع I، وis مع he و she و it، وare مع you و we و they.
= الفعل اللي بينتهي بـ e بنشيل الـ e: write ← writing. dance ← dancing.
= بعض الأفعال بنكرر آخرها: run ← running. sit ← sitting. swim ← swimming.
= السؤال: Are you reading? Is she cooking? والنفي: I am not reading. He is not working.
= الضمير بعد الفعل: me و him و us و them: Send it to me. Give it to him.
ex: I am reading a book. | أنا بقرا كتاب دلوقتي.
ex: She is cooking now. | هي بتطبخ دلوقتي.
ex: They are playing outside. | هم بيلعبوا برّه.
ex: Are you watching TV? | بتتفرج على التلفزيون؟
ex: He is not working today. | هو مش بيشتغل النهارده.
ex: Send it to me. | ابعتها ليا.
q: I ___ reading a book. | am ; is ; are
q: She ___ cooking. | is ; am ; are
q: They ___ playing. | are ; is ; am
q: We ___ working now. | are ; is ; am
q: He ___ sleeping. | is ; are ; am
q: You ___ watching TV. | are ; is ; am
q: The baby ___ crying. | is ; are ; am
q: The children ___ running. | are ; is ; am
q: I am ___ a book. (بقرا) | reading ; read ; reads
q: She is ___ food. (بتطبخ) | cooking ; cook ; cooks
q: He is ___ in the park. (بيجري) | running ; runing ; runs
q: They are ___ in the sea. (بيسبحوا) | swimming ; swiming ; swims
q: I am ___ on the chair. (قاعد) | sitting ; siting ; sits
q: She is ___ music. (بتسمع) | listening to ; listening ; listens to
q: He is ___ a movie. (بيتفرج) | watching ; watch ; watches
q: She is ___ a song. (بتغني) | singing ; sing ; sings
q: We are ___. (بنرقص) | dancing ; danceing ; dances
q: The baby is ___. (بيضحك) | laughing ; laugh ; laughs
q: ___ you working now? | Are ; Is ; Am
q: ___ she cooking? | Is ; Are ; Am
q: ___ they playing? | Are ; Is ; Am
q: I am ___ working today. (مش) | not ; no ; don't
q: He is not ___. (بيشتغل) | working ; work ; works
q: Send it to ___. (ليا) | me ; I ; my
q: Give it to ___. (ليه) | him ; he ; his
q: Bring ___ here. (هاتهم) | them ; they ; their
q: Stay with ___. (معانا) | us ; we ; our
q: Are you watching TV? — Yes, I ___. | am ; is ; are
q: Is she singing? — No, she ___ not. | is ; are ; am
q: What are you ___? (بتعمل) | doing ; do ; does
q: I am ___ my friend. (بتكلم) | talking to ; talk to ; talks to
@sentences
What are you doing now? | بتعمل إيه دلوقتي؟
I am reading a book. | أنا بقرا كتاب دلوقتي.
I am working right now. | أنا بشتغل دلوقتي.
She is cooking food. | هي بتطبخ أكل دلوقتي.
He is watching a movie. | هو بيتفرج على فيلم.
They are playing a game. | هم بيلعبوا لعبة.
We are listening to music. | إحنا بنسمع موسيقى.
The children are sleeping. | الأطفال نايمين.
My father is sitting in the kitchen. | أبويا قاعد في المطبخ.
The boy is standing at the door. | الولد واقف عند الباب.
He is running in the park. | هو بيجري في الحديقة.
They are swimming in the sea. | هم بيسبحوا في البحر.
She is dancing and singing. | هي بترقص وبتغني.
The baby is laughing. | الطفل بيضحك.
The baby is crying. | الطفل بيعيّط.
I am talking to my friend. | بتكلم مع صاحبي.
What are you thinking? | بتفكر في إيه؟
I am sending a photo. | بابعت صورة.
Send it to me. | ابعتها ليا.
Give it to him. | اديه ليه.
Bring them here. | هاتهم هنا.
Put it on the table. | حطها على الترابيزة.
I am looking for my keys. | بدوّر على مفاتيحي.
Are you watching TV? | بتتفرج على التلفزيون؟
No, I am working on the computer. | لأ، أنا بشتغل على الكمبيوتر.
Is she singing a song? | هي بتغني أغنية؟
Yes, she is. | أيوه.
No, they are not. | لأ، مش بيعملوا كده.
Stay here with us. | خليك هنا معانا.
We are at home at the moment. | إحنا في البيت دلوقتي.
@chat مكالمة
Hello! What are you doing? | I am watching a movie. ; I watching a movie. ; I is watching a movie.
Is your father at home? | Yes, he is sleeping. ; Yes, he sleeping. ; Yes, he are sleeping.
And your mother? | She is cooking. ; She cooking. ; She are cook.
What are the children doing? | They are playing outside. ; They playing outside. ; They is play outside.
Is it sunny? | Yes, it is sunny and warm. ; Yes, it sunny and warm. ; Yes, it are sunny.
Send me a photo! | Yes, I am sending it now. ; Yes, I sending it now. ; Yes, I am send now.
@chat في الحديقة
Look! What is that boy doing? | He is running. ; He running. ; He are run.
And that girl? | She is sitting. ; She sitting. ; She are sit.
What are those people doing? | They are dancing. ; They dancing. ; They is dance.
Are they singing too? | Yes, they are singing. ; Yes, they is singing. ; Yes, they singing are.
Is the baby crying? | No, the baby is laughing. ; No, the baby laughing. ; No, the baby are laugh.
It is a nice day! | Yes, I like the park. ; Yes, I am like the park. ; Yes, I likes the park.
@chat في الشغل
Are you busy now? | Yes, I am working. ; Yes, I working. ; Yes, I are work.
What are you doing? | I am talking to a customer. ; I talking to a customer. ; I is talk customer.
Is the manager here? | No, he is not here. ; No, he not here. ; No, he are not here.
What is he doing? | He is sending the order. ; He sending the order. ; He is send order.
Is your colleague working too? | Yes, she is working. ; Yes, she working. ; Yes, she are work.
Fine, goodbye! | Goodbye! ; Hello! ; Yes, goodbye are.
@pairs
sing | sink
cry | dry
stand | sand
swim | slim
think | thing
send | sent
@mission
بص حواليك واكتب 5 جمل عن اللي بيحصل دلوقتي: I am sitting. I am drinking tea. My mother is cooking... وبعدين اقراهم بصوت عالي.
`);
