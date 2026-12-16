import { lv } from '../lv.js';

export default lv(35, 'أعطال البيت', 'تبلّغ عن عطل في البيت وتتفق مع الفني على ميعاد', `
@words
repair | يصلّح / تصليح | 🔧
broken | مكسور / عطلان | 💔
leak | تسريب | 💧
tap | حنفية | 🚰
pipe | ماسورة | 🪠
plumber | سبّاك | 👷
electrician | كهربائي | ⚡
socket | بريزة | 🔌
switch | مفتاح النور | 💡
bulb | لمبة | 💡
fuse | فيوز | ⚡
power cut | قطع الكهربا | 🌑
wall | حيطة | 🧱
ceiling | سقف | 🏠
lock | قفل | 🔒
ladder | سلم متحرك | 🪜
hammer | شاكوش | 🔨
screwdriver | مفك | 🪛
tool | أداة | 🧰
nail | مسمار | 📌
stuck | محشور / عالق | 🧷
blocked | مسدود | 🚫
heater | سخان | ♨️
washing machine | غسالة | 🧺
internet | إنترنت | 🌐
electricity | كهربا | ⚡
turn off | يطفّي | 📴 | turn on
plug | فيشة | 🔌
battery | بطارية | 🔋
landlord | صاحب العمارة | 🏢
@dialogue
Ali: Hello, is this the plumber? | ألو، حضرتك السبّاك؟
Plumber: Yes, how can I help you? | أيوه، أقدر أساعدك إزاي؟
Ali: There is a leak in my kitchen. The tap is broken. | فيه تسريب في المطبخ. الحنفية عطلانة.
Plumber: When did it start? | بدأ إمتى؟
Ali: It started last night. There is water on the floor. | بدأ امبارح بالليل. فيه مية على الأرض.
Plumber: Turn off the water first. | اقفل المية الأول.
Ali: Where do I turn it off? | أقفلها منين؟
Plumber: Look for a small tap near the wall. | دوّر على حنفية صغيرة جنب الحيطة.
Ali: I found it. I turned it off. | لقيتها. قفلتها.
Plumber: Good. Can I come today at five? | كويس. ممكن أجي النهارده الساعة خمسة؟
Ali: Yes, please. Also, the light doesn't work. | أيوه من فضلك. وكمان النور مش شغال.
Plumber: I am not an electrician. Is there a power cut? | أنا مش كهربائي. فيه قطع كهربا؟
Ali: No, I think the bulb is broken. | لأ، أعتقد إن اللمبة بايظة.
Plumber: Try a new bulb. Then check the switch. | جرّب لمبة جديدة. وبعدين شوف مفتاح النور.
Ali: How much is the repair? | التصليح بكام؟
Plumber: Two hundred pounds. See you at five. | مئتين جنيه. أشوفك الساعة خمسة.
@dq
علي بيكلم مين؟ | السبّاك ; الكهربائي ; صاحب العمارة
إيه المشكلة في المطبخ؟ | الحنفية عطلانة وفيه تسريب ; مفيش مية ; الفرن بايظ
المشكلة بدأت إمتى؟ | امبارح بالليل ; النهارده الصبح ; من أسبوع
علي يعمل إيه الأول؟ | يقفل المية ; يتصل بالكهربائي ; يشتري حنفية
الحنفية الصغيرة فين؟ | جنب الحيطة ; تحت الترابيزة ; في الحمام
السبّاك هييجي الساعة كام؟ | 5 ; 3 ; 8
التصليح بكام؟ | 200 جنيه ; 100 جنيه ; 500 جنيه
@grammar
title: بلّغ عن عطل: When did it start? و Can you come today?
= بنقول إيه المشكلة: The tap is broken. The light doesn't work. There is a leak.
= السؤال عن الوقت: When did it start? والجواب بالماضي: It started last night. It stopped yesterday.
= بنطلب فني: Can you come today? Can you come at five? والرد: Yes, I can. أو No, I can't.
= السؤال عن السعر: How much is the repair? والجواب: It is two hundred pounds.
= أوامر الأمان: Turn off the water. Turn off the electricity. Don't touch the plug.
= الأفعال المنتظمة في الماضي بنزود ed: start ← started و stop ← stopped (بنضاعف الـ p) و call ← called.
ex: The tap is broken. | الحنفية عطلانة.
ex: When did it start? | بدأ إمتى؟
ex: It started last night. | بدأ امبارح بالليل.
ex: Can you come today? | ممكن تيجي النهارده؟
ex: How much is the repair? | التصليح بكام؟
ex: Turn off the electricity. | اقفل الكهربا.
q: The tap ___ broken. | is ; are ; does
q: The lights ___ broken. | are ; is ; does
q: The washing machine ___ work. (مش شغالة) | doesn't ; don't ; isn't
q: There ___ a leak in the kitchen. | is ; are ; do
q: There ___ two broken bulbs. | are ; is ; do
q: ___ did it start? (إمتى) | When ; Who ; Where
q: It ___ last night. (بدأ) | started ; start ; starts
q: It ___ yesterday. (وقف) | stopped ; stop ; stoped
q: I ___ the plumber. (كلمت) | called ; call ; calls
q: ___ you come today? | Can ; Do ; Are
q: Can you come at five? — Yes, I ___. | can ; do ; am
q: Can you come now? — No, I ___. | can't ; don't ; isn't
q: ___ is the repair? (بكام) | How much ; How many ; How long
q: ___ off the water. (اقفل) | Turn ; Turns ; Turned
q: ___ touch the plug! (متلمسش) | Don't ; Doesn't ; Not
q: Turn off the ___. (الكهربا) | electricity ; ladder ; tool
q: I need a new ___ for the light. (لمبة) | bulb ; plug ; nail
q: Use the ___ for the light. (مفتاح النور) | switch ; fuse ; lock
q: There is a ___ in the pipe. (تسريب) | leak ; tool ; wall
q: The ___ fixed the tap. (السبّاك) | plumber ; electrician ; landlord
q: The ___ fixed the socket. (الكهربائي) | electrician ; plumber ; landlord
q: Put the clock on the ___. (حيطة) | wall ; ceiling ; heater
q: The light is on the ___. (السقف) | ceiling ; wall ; plug
q: I need a ___ to open the door. (مفتاح) | key ; hammer ; battery
q: Use the ___ for the nail. (الشاكوش) | hammer ; ladder ; screwdriver
q: Use the ___ to open the box. (المفك) | screwdriver ; hammer ; plug
q: The door is ___. (محشورة) | stuck ; blocked ; broken
q: The pipe is ___. (مسدودة) | blocked ; stuck ; clean
q: The ___ is cold. (السخان) | heater ; socket ; fuse
q: The ___ is not strong. (الإنترنت) | internet ; battery ; heater
q: The phone ___ is empty. (بطارية) | battery ; fuse ; lock
q: I call the ___ every month. (صاحب العمارة) | landlord ; electrician ; plumber
@sentences
There is a leak in the kitchen. | فيه تسريب في المطبخ.
The tap is broken. | الحنفية عطلانة.
There is water on the floor. | فيه مية على الأرض.
Turn off the water first. | اقفل المية الأول.
Look for a small tap near the wall. | دوّر على حنفية صغيرة جنب الحيطة.
When did it start? | بدأ إمتى؟
It started last night. | بدأ امبارح بالليل.
It stopped yesterday. | وقف امبارح.
I called the plumber. | كلمت السبّاك.
Can you come today? | ممكن تيجي النهارده؟
Can you come at five? | ممكن تيجي الساعة خمسة؟
Yes, I can. | أيوه، أقدر.
No, I can't. | لأ، مقدرش.
How much is the repair? | التصليح بكام؟
The light doesn't work. | النور مش شغال.
The bulb is broken. | اللمبة بايظة.
Check the switch and the fuse. | شوف مفتاح النور والفيوز.
There is a power cut. | فيه قطع كهربا.
Turn off the electricity. | اقفل الكهربا.
Don't touch the plug! | متلمسش الفيشة!
The socket doesn't work. | البريزة مش شغالة.
I need a hammer and a nail. | محتاج شاكوش ومسمار.
I need a screwdriver. | محتاج مفك.
The ladder is next to the wall. | السلم المتحرك جنب الحيطة.
The door is stuck. | الباب محشور.
The pipe is blocked. | الماسورة مسدودة.
The washing machine doesn't work. | الغسالة مش شغالة.
The internet doesn't work today. | الإنترنت مش شغال النهارده.
The battery is empty. | البطارية فاضية.
I called the landlord about the lock. | كلمت صاحب العمارة بخصوص القفل.
@chat تبلّغ عن عطل
Hello, how can I help you? | There is a leak in my kitchen. ; There are a leak in my kitchen. ; It have a leak in my kitchen.
When did it start? | It started last night. ; It start last night. ; It starting last night.
Is the tap broken? | Yes, the tap is broken. ; Yes, the tap are broken. ; Yes, the tap broken is.
Turn off the water first. | I turned it off. ; I turn it off. ; I turning it off.
Can you come today? | Yes, I can come at five. ; Yes, I can comes at five. ; Yes, I can to come at five.
How much is the repair? | It is two hundred pounds. ; It are two hundred pounds. ; It is two hundred pound.
@chat النور
Hello, the light doesn't work. | Is there a power cut? ; Are there a power cut? ; Is there power cuts are?
No, I think the bulb is broken. | Try a new bulb. ; Trying a new bulb. ; Tries a new bulb.
I tried a new bulb. It doesn't work. | Check the switch and the fuse. ; Checks the switch and the fuse. ; Check the switch and fuse are.
The fuse is broken. | I will send an electrician. ; I will sends an electrician. ; I send will an electrician.
When can he come? | He can come at three. ; He can comes at three. ; He cans come at three.
Thank you. | Don't touch the socket. ; Doesn't touch the socket. ; Not touch the socket.
@chat الغسالة
The washing machine doesn't work. | When did it stop? ; When it did stop? ; When did it stopped?
It stopped yesterday. | Is there water on the floor? ; Are there water on the floor? ; There is water on the floor?
Yes, there is a leak. | Turn off the electricity. ; Turns off the electricity. ; Turn the electricity off are.
I turned it off. | Good. Don't touch the plug. ; Good. Doesn't touch the plug. ; Good. Not touch the plug.
Can you fix it? | Yes, I will bring my tools. ; Yes, I will brings my tools. ; Yes, I bring will my tools.
Thank you very much. | See you at five. ; See you at five are. ; I see you at five am.
@pairs
lock | lack
nail | mail
wall | well
leak | lick
tap | tip
plug | plum
@mission
اكتب مكالمة لسبّاك أو كهربائي: There is a ... When did it start? It started ... Can you come ...? How much is the repair? وبعدين اقراها بصوت عالي.
`);
