import { lv } from '../lv.js';

export default lv(37, 'وصف الناس والأماكن', 'توصف شكل الناس وطباعهم والأماكن بتفاصيل', `
@words
handsome | وسيم | 😎
pretty | حلوة / جميلة | 🌸
thin | نحيف | 🧍
kind | طيب | 🤗
polite | مؤدب | 🙏 | rude
rude | وقح | 😠 | polite
friendly | ودود | 😊
shy | خجول | 🙈
funny | دمه خفيف | 😂
serious | جدّي | 😐
clever | ذكي | 🧠
lazy | كسول | 🦥
generous | كريم | 🎁
honest | أمين / صادق | 🤝
brave | شجاع | 🦁
curly | كيرلي (شعر) | 🌀
beard | دقن | 🧔
glasses | نضارة | 👓
bald | أصلع | 👨‍🦲
huge | ضخم | 🐘 | tiny
tiny | صغير جدا | 🐜 | huge
modern | حديث | 🏙️
peaceful | هادي ومريح | 🕊️
lovely | جميل / لطيف | 💖
ugly | وحش (الشكل) | 👹
narrow | ضيق | ↔️ | wide
wide | واسع | ↔️ | narrow
round | مدوّر | ⚪
describe | يوصف | 🗒️
personality | شخصية / طبع | 🎭
@dialogue
Sara: Ali, who is the new manager? | يا علي، مين المدير الجديد؟
Ali: His name is Hassan. | اسمه حسن.
Sara: What does he look like? | شكله إيه؟
Ali: He is tall and thin. He has a beard and glasses. | هو طويل ونحيف. عنده دقن ونضارة.
Sara: How old is he? | عنده كام سنة؟
Ali: He looks about forty. | شكله حوالي أربعين.
Sara: What is he like? Is he friendly? | طبعه إيه؟ هو ودود؟
Ali: Yes, he is very kind and polite. | أيوه، هو طيب ومؤدب جدا.
Sara: Is he serious? | هو جدّي؟
Ali: At work, yes. But he is also funny. | في الشغل أيوه. بس هو كمان دمه خفيف.
Sara: Good. And his office? | كويس. ومكتبه؟
Ali: It is modern, and the view is lovely. | حديث، والمنظر جميل.
Sara: Is it big? | كبير؟
Ali: Yes, it is huge. But the street is narrow and noisy. | أيوه، ضخم. بس الشارع ضيق ومزعج.
Sara: And his wife? | ومراته؟
Ali: She is pretty and very generous. She has curly hair. | هي حلوة وكريمة جدا. عندها شعر كيرلي.
Sara: I want to meet them! | عايزة أقابلهم!
@dq
المدير الجديد اسمه إيه؟ | حسن ; عمر ; أحمد
شكل المدير إزاي؟ | طويل ونحيف وعنده دقن ونضارة ; قصير وأصلع ; شاب ومن غير نضارة
عمره حوالي كام؟ | 40 ; 30 ; 60
طبعه إزاي؟ | طيب ومؤدب ; وقح ; كسول
في الشغل هو إزاي؟ | جدّي ; كسول ; خجول
المكتب إزاي؟ | حديث وضخم ; قديم وصغير ; ضيق
الشارع إزاي؟ | ضيق ومزعج ; هادي ; واسع
@grammar
title: وصف الناس: What does he look like? و has و looks
= السؤال عن الشكل: What does he look like? والجواب: He is tall and thin. He has a beard.
= السؤال عن الطبع: What is he like? والجواب: He is kind and funny.
= has مع he و she: He has a beard. She has curly hair. وhave مع I و you و we و they.
= look + صفة معناها "شكله": He looks young. She looks tired. وlook like + اسم: He looks like his father.
= السن: How old is he? He is forty. أو He looks about forty.
= ترتيب الوصف: a tall thin man (حجم ثم شكل) / a lovely modern house.
ex: What does he look like? | شكله إيه؟
ex: He is tall and thin. | هو طويل ونحيف.
ex: She has curly hair. | عندها شعر كيرلي.
ex: He looks young. | شكله صغير في السن.
ex: What is she like? | طبعها إيه؟
ex: She is kind and funny. | هي طيبة ودمها خفيف.
q: What does he ___ like? | look ; looks ; looking
q: What ___ she like? (طبعها) | is ; does ; has
q: He ___ a beard. | has ; have ; is
q: She ___ curly hair. | has ; have ; is
q: They ___ glasses. | have ; has ; is
q: I ___ a small nose. | have ; has ; am
q: He ___ young. (شكله) | looks ; look ; looking
q: She ___ tired. (شكلها) | looks ; look ; is look
q: He looks ___ his father. (زي) | like ; as ; at
q: How ___ is he? (سنه) | old ; long ; tall
q: He is ___ forty. (حوالي) | about ; at ; on
q: He is tall ___ thin. (و) | and ; or ; but
q: He is a ___ man. (وسيم) | handsome ; pretty ; bald
q: She is a ___ girl. (حلوة) | pretty ; handsome ; bald
q: He is tall but not heavy. He is ___. (نحيف) | thin ; huge ; round
q: He gives money to everyone. He is ___. (كريم) | generous ; shy ; rude
q: You can believe her. She is ___. (أمينة) | honest ; lazy ; ugly
q: He says "please" and "thank you". He is ___. (مؤدب) | polite ; rude ; lazy
q: He doesn't say "thank you". He is ___. (وقح) | rude ; polite ; kind
q: She doesn't want to work. She is ___. (كسولة) | lazy ; clever ; brave
q: He helps everyone. He is ___. (طيب) | kind ; rude ; bald
q: He makes us laugh. He is ___. (دمه خفيف) | funny ; serious ; shy
q: She doesn't talk much. She is ___. (خجولة) | shy ; friendly ; funny
q: He is not afraid of anything. He is ___. (شجاع) | brave ; shy ; tiny
q: She has a lot of friends. She is ___. (ودودة) | friendly ; rude ; bald
q: He knows the answer to everything. He is ___. (ذكي) | clever ; lazy ; ugly
q: He has no hair. He is ___. (أصلع) | bald ; thin ; shy
q: I wear ___ because I can't see well. (نضارة) | glasses ; a beard ; a ball
q: The building is very big. It is ___. (ضخم) | huge ; tiny ; narrow
q: The street is not wide. It is ___. (ضيق) | narrow ; wide ; modern
q: The city is old. The new building is ___. (حديث) | modern ; ugly ; narrow
q: The village is quiet. It is ___. (هادي ومريح) | peaceful ; noisy ; huge
q: ___ the man in the photo. (وصف) | Describe ; Describes ; Described
q: His ___ is very nice. (شخصيته) | personality ; beard ; glasses
@sentences
What does he look like? | شكله إيه؟
He is tall and thin. | هو طويل ونحيف.
He has a beard and glasses. | عنده دقن ونضارة.
She has curly hair. | عندها شعر كيرلي.
He is bald. | هو أصلع.
He is a handsome man. | هو راجل وسيم.
She is a pretty girl. | هي بنت حلوة.
How old is he? | عنده كام سنة؟
He looks about forty. | شكله حوالي أربعين.
He looks like his father. | شكله زي أبوه.
What is she like? | طبعها إيه؟
She is kind and polite. | هي طيبة ومؤدبة.
He is very friendly. | هو ودود جدا.
She is shy. | هي خجولة.
He is funny. | هو دمه خفيف.
He is serious at work. | هو جدّي في الشغل.
She is clever and honest. | هي ذكية وأمينة.
He is lazy. | هو كسول.
He is rude to the waiter. | هو وقح مع الجرسون.
She is very generous. | هي كريمة جدا.
He is brave. | هو شجاع.
The office is modern. | المكتب حديث.
The office is huge. | المكتب ضخم.
The street is narrow and noisy. | الشارع ضيق ومزعج.
The road is wide. | الطريق واسع.
The village is peaceful. | القرية هادية ومريحة.
The view is lovely. | المنظر جميل.
The table is round. | الترابيزة مدوّرة.
Can you describe him? | ممكن توصفه؟
He has a nice personality. | هو عنده شخصية حلوة.
@chat وصف شخص
Who is the new manager? | His name is Hassan. ; His name are Hassan. ; He name is Hassan.
What does he look like? | He is tall and thin. ; He tall and thin. ; He are tall and thin.
Does he have a beard? | Yes, he has a beard. ; Yes, he have a beard. ; Yes, he is a beard.
How old is he? | He looks about forty. ; He look about forty. ; He looks about forty years old he.
What is he like? | He is very kind and polite. ; He are very kind and polite. ; He is very kinds and polite.
Is he funny? | Yes, and he is clever too. ; Yes, and he are clever too. ; Yes, and he is cleverly too.
@chat وصف مكان
Where is your office? | It is in a modern building. ; It are in a modern building. ; It is in modern a building.
Is it big? | Yes, it is huge. ; Yes, it are huge. ; Yes, it huge is.
What is the street like? | It is narrow and noisy. ; It are narrow and noisy. ; It is narrows and noisy.
What is the view like? | It is lovely. ; It are lovely. ; It lovely is.
And your village? | It is quiet and peaceful. ; It are quiet and peaceful. ; It is quietly and peaceful.
Is it far? | No, it is near. ; No, it are near. ; No, it near is.
@chat وصف صاحبك
What does your friend look like? | He is short and thin. ; He short and thin. ; He are short and thin.
Does he wear glasses? | Yes, he wears glasses. ; Yes, he wear glasses. ; Yes, he is glasses.
What is he like? | He is shy but friendly. ; He are shy but friendly. ; He is shyly but friendly.
Is he lazy? | No, he is very hard working. ; No, he are very hard working. ; No, he is very hard-work.
Is he brave? | Yes, he is brave and honest. ; Yes, he are brave and honest. ; Yes, he is bravely and honest.
He is a good man! | Yes, he is a good friend. ; Yes, he are a good friend. ; Yes, he is a good friends.
@pairs
shy | she
bald | ball
beard | bird
tiny | tidy
huge | hug
round | ground
@mission
وصّف شخص بتعرفه (شكله وطبعه) في 5 جمل: He is ... He has ... He looks ... What is he like? He is ... واقراهم بصوت عالي.
`);
