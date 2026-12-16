import { lv } from '../lv.js';

export default lv(8, 'الألوان واللبس', 'تقول الألوان وتسأل عن اللبس والمقاس', `
@words
red | أحمر | ❤️
blue | أزرق | 🔵
green | أخضر | 🟢
yellow | أصفر | 🟡
black | أسود | ⚫ | white
white | أبيض | ⚪ | black
brown | بني | 🟤
grey | رمادي | 🩶
orange | برتقالي / برتقالة | 🟠
color | لون | 🎨
shirt | قميص | 👕
pants | بنطلون | 👖
dress | فستان | 👗
shoes | جزمة / جزم | 👟
hat | طاقية / برنيطة | 🧢
coat | جاكت / معطف | 🧥
socks | شرابات | 🧦
clothes | هدوم | 👚
wear | يلبس | 👔
size | مقاس | 📏
long | طويل | 📏 | short
short | قصير | ✂️ | long
light | فاتح | 💡 | dark
dark | غامق | 🌑 | light
these | دول / دي (قريب) | 👇
those | دول / دي (بعيد) | 👉
look | يبان / يبص | 👀
see | يشوف | 👁️
beautiful | جميل / حلو | 🌸
which | أنهي | 🤔
@dialogue
Mona: Good morning! Which color do you like? | صباح الخير! أنهي لون بتحبي؟
Sara: I like green and blue. | بحب الأخضر والأزرق.
Mona: Look at this dress. It is green and very beautiful. | بصي على الفستان ده. أخضر وحلو جدا.
Sara: Yes, I like it. What size is it? | أيوه عجبني. مقاسه كام؟
Mona: It is a small size. | مقاس صغير.
Sara: It is too small. I want a big size. | ده صغير أوي. عايزة مقاس كبير.
Mona: This is a big size. Here you are. | ده مقاس كبير. اتفضلي.
Sara: It is long. Do you have a short dress? | ده طويل. عندك فستان قصير؟
Mona: Yes, this dress is short and light. | أيوه، الفستان ده قصير وفاتح.
Sara: How much is it? | بكام؟
Mona: It is two hundred pounds. | بمتين جنيه.
Sara: That is a lot of money! | ده فلوس كتير!
Mona: This one is cheap. It is only one hundred pounds. | ده رخيص. بمية جنيه بس.
Sara: Good! I want these shoes too. | كويس! وعايزة الجزمة دي كمان.
Mona: They are black and new. | هي سودا وجديدة.
Sara: Thank you. I pay now. | شكرا. هدفع دلوقتي.
@dq
سارة عايزة تشتري إيه في الأول؟ | فستان ; قميص ; جاكت
سارة بتحب أنهي ألوان؟ | الأخضر والأزرق ; الأحمر والأسود ; الأبيض والبني
الفستان الأخضر مقاسه إيه؟ | صغير ; كبير ; طويل
سارة عايزة مقاس إيه؟ | كبير ; صغير ; مش عارفة
الفستان القصير سعره كام؟ | 200 جنيه ; 100 جنيه ; 50 جنيه
الفستان الرخيص سعره كام؟ | 100 جنيه ; 200 جنيه ; 50 جنيه
سارة عايزة تشتري إيه كمان؟ | جزمة ; طاقية ; شنطة
@grammar
title: this و these و that و those، والصفة قبل الاسم
= this للحاجة القريبة (واحدة): this shirt. و these للقريبة (كتير): these shoes.
= that للحاجة البعيدة (واحدة): that bag. و those للبعيدة (كتير): those socks.
= الصفة بتيجي قبل الاسم ومبتتغيرش: a red shirt و red shirts. مش shirt red.
= wear معناها "يلبس": I wear a hat. وفي he و she نزود s: She wears a dress.
= look + صفة معناها "شكله": You look nice. وwhich معناها "أنهي": Which color do you like?
ex: This shirt is blue. | القميص ده أزرق.
ex: These shoes are black. | الجزمة دي سودا.
ex: That bag is big. | الشنطة دي كبيرة.
ex: Those socks are old. | الشرابات دي قديمة.
ex: She wears a red dress. | هي بتلبس فستان أحمر.
ex: You look beautiful. | شكلك حلو.
q: ___ shirt is blue. (ده - قريب) | This ; These ; Those
q: ___ shoes are black. (دي - قريب) | These ; This ; That
q: ___ bag is big. (دي - بعيدة) | That ; Those ; These
q: ___ socks are old. (دي - بعيد) | Those ; That ; This
q: ___ clothes are new. (دي - قريب) | These ; This ; That
q: I like ___ hat. (الطاقية دي) | this ; these ; those
q: Look at ___ cars. (العربيات دي - بعيد) | those ; that ; this
q: ___ is my coat. (ده) | This ; These ; Those
q: I have a ___. (قميص أزرق) | blue shirt ; shirt blue ; shirt a blue
q: She has a ___. (فستان أحمر) | red dress ; dress red ; dress a red
q: I wear ___ socks. (سودا) | black ; a black ; blacks
q: He ___ a hat. (بيلبس) | wears ; wear ; wearing
q: I ___ a coat. (بلبس) | wear ; wears ; wearing
q: She ___ a green dress. | wears ; wear ; wearing
q: ___ color do you like? (أنهي) | Which ; Who ; Where
q: What ___ is it? (مقاس) | size ; color ; hat
q: What ___ is this? (لون) | color ; size ; coat
q: You ___ beautiful. (شكلك) | look ; looks ; looking
q: She ___ very nice. (شكلها) | looks ; look ; looking
q: Look ___ that bag. | at ; on ; in
q: I ___ a red car. (شايف) | see ; sees ; seeing
q: The dress is ___. (طويل) | long ; short ; light
q: The coat is ___. (قصير) | short ; long ; dark
q: I like ___ colors. (غامقة) | dark ; light ; long
q: The color is ___. (فاتح) | light ; dark ; short
q: ___ are my shoes. (دول) | These ; This ; That
q: These ___ are cheap. (هدوم) | clothes ; clothe ; a clothes
q: I have a white ___ and a black coat. | shirt ; shoes ; socks
q: Those ___ are brown. (جزم) | shoes ; shoe ; a shoe
q: My father ___ a white shirt. | wears ; wear ; wearing
@sentences
What color is this? | ده لونه إيه؟
It is red. | أحمر.
My shirt is blue. | قميصي أزرق.
The shoes are black. | الجزمة سودا.
I wear a white shirt. | بلبس قميص أبيض.
She wears a green dress. | هي بتلبس فستان أخضر.
He wears a brown coat. | هو بيلبس جاكت بني.
I like this hat. | عجبتني الطاقية دي.
These shoes are new. | الجزم دي جديدة.
Those socks are old. | الشرابات دي قديمة.
Which color do you like? | أنهي لون بتحبه؟
I like yellow and orange. | بحب الأصفر والبرتقالي.
What size is it? | مقاسه كام؟
It is a small size. | مقاس صغير.
This shirt is too big. | القميص ده كبير أوي.
The coat is long. | الجاكت طويل.
The dress is short. | الفستان قصير.
The color is light. | اللون فاتح.
I like dark colors. | بحب الألوان الغامقة.
You look beautiful today. | شكلك حلو النهارده.
You look very nice. | شكلك لطيف جدا.
I see a red car. | شايف عربية حمرا.
Look at that bag. | بص على الشنطة دي.
My father wears a hat. | أبويا بيلبس طاقية.
My mother has a beautiful dress. | أمي عندها فستان حلو.
These clothes are cheap. | الهدوم دي رخيصة.
Those clothes are expensive. | الهدوم دي غالية.
I want a black coat. | عايز جاكت أسود.
What do you wear every day? | بتلبس إيه كل يوم؟
I wear grey pants. | بلبس بنطلون رمادي.
@chat في محل الهدوم
Good morning! Which color do you want? | I want a blue shirt, please. ; I want blue a shirt, please. ; I am a blue shirt.
What size do you want? | A big size, please. ; Big a size, please. ; I am big size.
Look at this shirt. | I like it. How much is it? ; I like it. How many is it? ; I am it. How much?
It is one hundred pounds. | That is a lot of money. ; That are a lot of money. ; That is much many.
This shirt is cheaper. | Good, I want this one. ; Good, I want these one. ; Good, I am this one.
Do you want more? | Yes, those black shoes, please. ; Yes, that black shoes, please. ; Yes, black those shoe, please.
@chat لبس النهارده
What do you wear to work? | I wear a white shirt and black pants. ; I wears a white shirt and black pants. ; I am a white shirt.
Do you wear a hat? | No, I don't wear a hat. ; No, I doesn't wear a hat. ; No, I am not hat wear.
What color is your coat? | My coat is brown. ; My coat are brown. ; I am a brown coat.
Is it long or short? | It is long. ; It are long. ; I am long.
You look very nice today! | Thank you! ; Thank you, you look me. ; I am look nice.
Do you like my dress? | Yes, it is very beautiful. ; Yes, it are very beautiful. ; Yes, I am beautiful dress.
@chat الألوان
Which color do you like? | I like green. ; I likes green. ; I am green.
Do you like dark colors or light colors? | I like light colors. ; I likes light colors. ; I am light color.
What color is your car? | My car is black. ; My car are black. ; I am black car.
And what color is your house? | My house is white. ; My house are white. ; I am white house.
Do you see that car? | Yes, I see it. ; Yes, I sees it. ; Yes, I am see.
What color is it? | It is red. ; It are red. ; I am red.
@pairs
black | block
hat | hot
wear | fair
look | luck
shoes | choose
white | wide
@mission
افتح موقع ملابس بالإنجليزي أو بص على صورة فيها ناس، واكتب 5 جمل عن لبسهم: He wears a blue shirt. She wears a white dress... واقراهم بصوت عالي.
`);
