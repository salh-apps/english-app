import { lv } from '../lv.js';

export default lv(9, 'الجسم والصحة', 'تقول إيه اللي بيوجعك وتتكلم مع الدكتور', `
@words
head | راس | 🗣️
hair | شعر | 💇
face | وش | 🙂
eye | عين | 👁️
ear | ودن | 👂
nose | مناخير / أنف | 👃
mouth | بقّ / فم | 👄
tooth | سنة / ضرس | 🦷
hand | إيد | ✋
arm | دراع | 💪
leg | رجل | 🦵
foot | قدم | 🦶
back | ضهر | 🔙
stomach | بطن / معدة | 🤢
body | جسم | 🧍
doctor | دكتور | 👨‍⚕️
medicine | دوا | 💊
sick | تعبان / عيّان | 🤒 | well
well | كويس / بخير | 🙂 | sick
hurt | يوجع | 🤕
headache | صداع | 🤕
tired | مرهق / تعبان | 😴
feel | يحس | 💭
need | يحتاج | 🙏
should | المفروض | ☝️
fever | سخونية / حرارة | 🌡️
cough | كحة | 😷
rest | يرتاح / راحة | 🛌
better | أحسن | 📈
healthy | صحي | 🥗
@dialogue
Doctor: Good morning, Ali! How do you feel today? | صباح الخير يا علي! حاسس بإيه النهارده؟
Ali: I don't feel well. I am sick. | مش حاسس إني كويس. أنا تعبان.
Doctor: What hurts? | إيه اللي بيوجعك؟
Ali: My head and my stomach hurt. | راسي وبطني بيوجعوني.
Doctor: Do you have a fever? | عندك سخونية؟
Ali: Yes, I have a fever and a cough. | أيوه، عندي سخونية وكحة.
Doctor: Open your mouth, please. | افتح بقك من فضلك.
Ali: Am I very sick? | أنا تعبان أوي؟
Doctor: No, you are not very sick. You have a cold. | لأ، مش تعبان أوي. عندك برد.
Doctor: You should drink water and rest. | المفروض تشرب مية وترتاح.
Ali: Do I need medicine? | محتاج دوا؟
Doctor: Yes, this medicine is for the headache. | أيوه، الدوا ده للصداع.
Ali: When do I drink it? | أشربه إمتى؟
Doctor: Drink it in the morning and in the evening. | اشربه الصبح وبالليل.
Ali: Thank you, doctor. | شكرا يا دكتور.
Doctor: Sleep early tonight and rest tomorrow. | نام بدري الليلة وارتاح بكرة.
Ali: Yes, doctor. Goodbye! | حاضر يا دكتور. مع السلامة!
@dq
علي حاسس بإيه؟ | تعبان ; كويس ; فاضي
إيه اللي بيوجع علي؟ | راسه وبطنه ; رجليه ; سنانه
علي عنده سخونية؟ | أيوه ; لأ ; مش معروف
الدكتور قال إن علي عنده إيه؟ | برد ; كحة بس ; مفيش حاجة
الدوا ده لإيه؟ | للصداع ; للبطن ; للسنان
علي المفروض يعمل إيه؟ | يشرب مية ويرتاح ; يشتغل ; يلعب
الدوا بيتشرب إمتى؟ | الصبح وبالليل ; الضهر ; مرة واحدة بس
@grammar
title: My head hurts، وfeel و need و should
= للألم نقول: My head hurts. أو I have a headache. ومع الجمع بنقول hurt من غير s: My legs hurt.
= feel + صفة: I feel tired. I feel well. وفي he و she: She feels sick.
= should معناها "المفروض"، وبيجي بعدها الفعل من غير s: You should rest. He should rest.
= need معناها "محتاج": I need a doctor. She needs medicine.
= I have a cold معناها "عندي برد". وكلمة cold قبل كده كانت "ساقع": The tea is cold.
ex: My head hurts. | راسي بتوجعني.
ex: My legs hurt. | رجليا بتوجعني.
ex: I feel tired. | حاسس بتعب.
ex: You should rest. | المفروض ترتاح.
ex: She needs a doctor. | هي محتاجة دكتور.
ex: I have a fever. | عندي سخونية.
q: My head ___. (بتوجعني) | hurts ; hurt ; hurting
q: My legs ___. (بتوجعني) | hurt ; hurts ; hurting
q: My eyes ___. (بتوجعني) | hurt ; hurts ; hurting
q: My stomach ___. | hurts ; hurt ; hurting
q: I ___ a headache. | have ; has ; am
q: She ___ a fever. | has ; have ; is
q: I ___ tired. (حاسس) | feel ; feels ; feeling
q: He ___ sick. (حاسس) | feels ; feel ; feeling
q: You ___ rest. (المفروض) | should ; shoulds ; are
q: He ___ go to the doctor. | should ; shoulds ; is
q: You should ___ water. | drink ; drinks ; drinking
q: She should ___ early. | sleep ; sleeps ; sleeping
q: I ___ a doctor. (محتاج) | need ; needs ; needing
q: He ___ medicine. (محتاج) | needs ; need ; needing
q: Do you ___ a doctor? | need ; needs ; needing
q: Does he ___ rest? | need ; needs ; needing
q: I don't ___ well. (حاسس) | feel ; feels ; feeling
q: She doesn't ___ medicine. | need ; needs ; needing
q: Wash your ___. (وشك) | face ; faces ; a face
q: Open your ___. (بقك) | mouth ; mouths ; a mouth
q: I see with my ___. (بشوف بـ) | eyes ; ears ; hands
q: My ___ is small. (مناخيري) | nose ; noses ; eyes
q: The ___ is good. (الدكتور) | doctor ; medicine ; fever
q: This ___ is for the headache. (الدوا) | medicine ; doctor ; hair
q: I am ___ today. (تعبان) | sick ; feel ; need
q: I feel ___ now. (أحسن) | better ; sick ; head
q: She is very ___. (صحية) | healthy ; hurt ; doctor
q: My mother is ___. (كويسة) | well ; hurt ; cough
q: I have a ___. (كحة) | cough ; face ; arm
q: I need to ___. (أرتاح) | rest ; rests ; resting
@sentences
My head hurts. | راسي بتوجعني.
I have a headache. | عندي صداع.
My stomach hurts. | بطني بتوجعني.
My tooth hurts. | سناني بتوجعني.
My back hurts. | ضهري بيوجعني.
I am sick today. | أنا تعبان النهارده.
I feel tired. | حاسس بتعب.
I don't feel well. | مش حاسس إني كويس.
I feel better now. | حاسس إني أحسن دلوقتي.
I need a doctor. | محتاج دكتور.
You should go to the doctor. | المفروض تروح للدكتور.
You should rest. | المفروض ترتاح.
You should sleep early. | المفروض تنام بدري.
You should drink water. | المفروض تشرب مية.
This medicine is for the headache. | الدوا ده للصداع.
I have a fever. | عندي سخونية.
She has a cough. | عندها كحة.
I have a cold. | عندي برد.
My eyes and ears are good. | عيوني ودانّي كويسين.
My hand and my arm hurt. | إيدي ودراعي بيوجعوني.
My legs and my feet hurt. | رجليا وقدميا بيوجعوني.
Wash your face and your hands. | اغسل وشك وإيديك.
His hair is black. | شعره أسود.
Open your mouth, please. | افتح بقك من فضلك.
My nose is small. | مناخيري صغيرة.
The doctor is very good. | الدكتور كويس جدا.
Eat fruit and vegetables. | كل فاكهة وخضار.
Is your mother well? | أمك كويسة؟
No, she is sick. | لأ، تعبانة.
What do you need? | محتاج إيه؟
@chat عند الدكتور
Good morning! How do you feel? | I don't feel well. ; I doesn't feel well. ; I am feel well not.
What hurts? | My head hurts. ; My head hurt. ; I am head hurts.
Do you have a fever? | Yes, I have a fever. ; Yes, I has a fever. ; Yes, I am fever.
Open your mouth, please. | Yes, doctor. ; Yes, mouth open. ; I am your mouth.
You should rest and drink water. | Thank you, doctor. ; Thank you, I should rests. ; Rest water I am.
Do you need medicine? | Yes, please. ; Yes, I am please. ; No, I needs.
@chat صاحبك تعبان
Hello! You look tired. | Yes, I feel very tired. ; Yes, I feels very tired. ; Yes, I am look tired.
Are you sick? | Yes, I have a cold. ; Yes, I has a cold. ; Yes, I am a cold.
Do you have a cough? | Yes, and my head hurts. ; Yes, and my head hurt. ; Yes, and I am head.
You should go to the doctor. | Yes, I need a doctor. ; Yes, I needs a doctor. ; Yes, I am doctor.
You should sleep early too. | Yes, I sleep early tonight. ; Yes, I sleeps early tonight. ; Yes, I am sleep tonight.
Feel better soon! | Thank you, my friend. ; Thank you, my feel. ; I am better soon.
@chat الصحة
Do you eat fruit every day? | Yes, I eat fruit every day. ; Yes, I eats fruit every day. ; Yes, I am fruit every day.
Do you drink water? | Yes, I drink a lot of water. ; Yes, I drinks a lot of water. ; Yes, I am a lot water.
Do you sleep early? | Yes, I sleep at ten. ; Yes, I sleeps at ten. ; Yes, I am ten.
Do you play every week? | Yes, I play on Friday. ; Yes, I plays on Friday. ; Yes, I am Friday.
You are very healthy! | Thank you. I want a healthy body. ; Thank you. I wants a healthy body. ; Thank you. I am body healthy.
What should I do? | You should rest and sleep early. ; You should rests and sleeps early. ; You are rest early.
@pairs
sick | thick
ear | year
nose | rose
hair | air
back | bag
hand | and
@mission
افتح يوتيوب وابحث عن "English body parts" واتفرج على فيديو قصير. بعدها اكتب 5 جمل: My ... hurts. I have a ... واقراهم بصوت عالي.
`);
