import { lv } from '../lv.js';

export default lv(52, 'الموضة والمقاسات', 'تشتري هدوم وتسأل عن المقاس واللون وتجرّب وتغيّر', `
@words
jacket | جاكيت | 🧥
t-shirt | تيشيرت | 👕
trousers | بنطلون | 👖
skirt | جيبة | 👗
suit | بدلة | 🤵
tie | كرافتة | 👔
belt | حزام | 🪢
scarf | وشاح | 🧣
cap | كاب | 🧢
pocket | جيب | 👝
sleeve | كُم | 💪
cotton | قطن | ☁️
leather | جلد | 🐄
wool | صوف | 🐑
fashion | موضة | 💃
style | ستايل | ✨
stylish | شيك | 😎
comfortable | مريح | 🛋️
tight | ضيق | 🤏
loose | واسع | 🫧
medium | وسط | Ⓜ️
large | كبير (مقاس) | 🅻
pair | زوج | 👟
try on | يجرّب لبس | 🪞
changing room | غرفة قياس | 🚪
plain | سادة | ⬜
pattern | نقش | 🔶
colorful | ملوّن | 🌈
brand | ماركة | 🏷️
boots | بوت | 🥾
@dialogue
Sara: Hello. I am looking for a jacket. | أهلا. أنا بدوّر على جاكيت.
Seller: What size are you? | مقاسك إيه؟
Sara: I think I am medium. | أعتقد إني ميديوم.
Seller: What color do you like? | بتحبي أي لون؟
Sara: I like plain colors. Black or blue. | بحب الألوان السادة. أسود أو أزرق.
Seller: How about this one? It is cotton and very comfortable. | إيه رأيك في ده؟ قطن ومريح جدا.
Sara: It is nice. Can I try it on? | حلو. ممكن أجرّبه؟
Seller: Of course. The changing room is over there. | طبعا. غرفة القياس هناك.
Sara: It is too tight. Do you have a bigger size? | ضيق أوي. عندك مقاس أكبر؟
Seller: Yes. Try this large one. | أيوه. جرّبي ده الكبير.
Sara: This one is too loose. | ده واسع أوي.
Seller: Let me bring the medium in blue. | خليني أجيب الوسط باللون الأزرق.
Sara: Perfect! It fits me and it looks good. How much is it? | تمام! مظبوط عليا وشكله حلو. بكام؟
Seller: It is four hundred pounds, but we have a discount today. | بأربعتمية جنيه، بس عندنا خصم النهارده.
Sara: Good. I will take it. Can I exchange it later? | حلو. هاخده. ممكن أبدّله بعدين؟
Seller: Yes, for one week. Keep the receipt. | أيوه، في خلال أسبوع. احتفظي بالفاتورة.
@dq
سارة بتدوّر على إيه؟ | جاكيت ; حذاء ; جيبة
مقاس سارة إيه؟ | وسط ; كبير ; صغير
أول جاكيت كان إيه؟ | ضيق أوي ; واسع أوي ; غالي
سارة طلبت مقاس إيه؟ | أكبر ; أصغر ; نفس المقاس
الجاكيت اللي اشترته لونه إيه؟ | أزرق ; أسود ; أحمر
فيه إيه النهارده في المحل؟ | خصم ; هدية ; إغلاق
تقدر تبدّل خلال قد إيه؟ | أسبوع ; يوم ; شهر
@grammar
title: شراء الهدوم: one و ones و Do you have it in ...؟
= one بتحل محل اسم مفرد اتقال قبل كده: I like the blue one. (الأزرق) / this one / that one.
= ones للجمع: I like the black ones. These ones are cheap. (الأسود دول)
= Do you have it in a bigger size? / in another color? معناها "عندك منه بمقاس أكبر؟ بلون تاني؟"
= too + صفة (أكتر من اللازم): It is too tight. These are too loose. وnot + صفة + enough: It is not big enough.
= look + صفة: It looks good. You look stylish. وfit بمعنى "مظبوط عليا": It fits me.
= Can I try it on? معناها "ممكن أجرّبه؟" وCan I exchange it? "ممكن أبدّله؟"
ex: I like the blue one. | بحب الأزرق.
ex: These are too tight. | دول ضيقين أوي.
ex: Do you have it in a bigger size? | عندك منه بمقاس أكبر؟
ex: Can I try it on? | ممكن أجرّبه؟
ex: It looks good on you. | شكله حلو عليكي.
ex: It fits me. | مظبوط عليا.
q: I like the blue ___. (الأزرق) | one ; ones ; it
q: I like the black ___. (الأسود - جمع) | ones ; one ; it
q: Do you have it ___ a bigger size? | in ; on ; at
q: Do you have it in another ___? (لون) | color ; style ; pair
q: Can I ___ it on? (أجرّبه) | try ; tries ; trying
q: Can I ___ it? (أبدّله) | exchange ; exchanges ; exchanging
q: The jacket is ___ tight. (ضيق أوي) | too ; enough ; very much
q: The trousers are not long ___. (كفاية) | enough ; too ; so
q: It ___ good on you. (شكله) | looks ; look ; looking
q: It ___ me. (مظبوط عليا) | fits ; fit ; fitting
q: You look ___. (شيك) | stylish ; style ; fashion
q: The room is over ___. (هناك) | there ; their ; here
q: I wear a ___ size. (وسط) | medium ; loose ; plain
q: This jacket is ___. (مريح) | comfortable ; comfort ; comfortably
q: I need a ___ of shoes. (زوج) | pair ; pocket ; belt
q: This shirt is made of ___. (قطن) | cotton ; leather ; wool
q: These boots are made of ___. (جلد) | leather ; cotton ; scarf
q: In winter I wear ___. (صوف) | wool ; tie ; cap
q: He wears a ___ and a tie. (بدلة) | suit ; skirt ; sleeve
q: She wears a long ___. (جيبة) | skirt ; belt ; scarf
q: I put my phone in my ___. (جيب) | pocket ; sleeve ; brand
q: This shirt has long ___. (كم) | sleeves ; pockets ; belts
q: I like ___ colors. (سادة) | plain ; tight ; large
q: This shirt has a nice ___. (نقش) | pattern ; pair ; brand
q: I like ___ clothes. (ملوّنة) | colorful ; colors ; color
q: This ___ is very expensive. (ماركة) | brand ; suit ; pair
q: Wear a ___ in winter. (وشاح) | scarf ; belt ; boots
q: Put on a ___ in the sun. (كاب) | cap ; tie ; skirt
q: Try the shirt in the ___ room. (غرفة القياس) | changing ; wearing ; trying
q: She loves ___. (الموضة) | fashion ; fashions ; fashionable
q: He has a good ___. (ستايل) | style ; stylish ; pair
@sentences
I am looking for a jacket. | أنا بدوّر على جاكيت.
What size are you? | مقاسك إيه؟
I think I am medium. | أعتقد إني ميديوم.
I like plain colors. | بحب الألوان السادة.
I like the blue one. | بحب الأزرق.
Can I try it on? | ممكن أجرّبه؟
The changing room is over there. | غرفة القياس هناك.
It is too tight. | ضيق أوي.
This one is too loose. | ده واسع أوي.
Do you have it in a bigger size? | عندك منه بمقاس أكبر؟
Do you have it in another color? | عندك منه بلون تاني؟
It fits me. | مظبوط عليا.
It looks good on you. | شكله حلو عليكي.
You look stylish. | شكلك شيك.
This jacket is very comfortable. | الجاكيت ده مريح جدا.
It is made of cotton. | ده مصنوع من القطن.
These boots are made of leather. | البوت ده مصنوع من الجلد.
I wear wool in winter. | بلبس صوف في الشتا.
He wears a suit and a tie. | هو بيلبس بدلة وكرافتة.
She wears a long skirt. | هي بتلبس جيبة طويلة.
I put my phone in my pocket. | بحط موبايلي في جيبي.
This shirt has long sleeves. | القميص ده كمّه طويل.
This shirt has a nice pattern. | القميص ده نقشته حلوة.
I like colorful clothes. | بحب الهدوم الملونة.
I need a pair of boots. | محتاج بوت.
He wears a cap in the sun. | هو بيلبس كاب في الشمس.
This brand is very expensive. | الماركة دي غالية جدا.
Can I exchange it? | ممكن أبدّله؟
Keep the receipt. | احتفظ بالفاتورة.
She loves fashion. | هي بتحب الموضة.
@chat في محل هدوم
Hello. Can I help you? | Yes, I am looking for a jacket. ; Yes, I am look for a jacket. ; Yes, I looking for a jacket.
What size are you? | I think I am medium. ; I think I medium. ; I think I am a medium size of.
What color do you like? | I like plain colors. ; I likes plain colors. ; I like plain color of.
How about this one? | It is nice. Can I try it on? ; It is nice. Can I trying it on? ; It nice. Can I try on it?
It is over there. The changing room. | Thank you. ; Thanks you. ; Thank to you.
It is too tight. | Do you have a bigger size? ; Do you has a bigger size? ; Have you a bigger size?
@chat المقاس واللون
Does it fit you? | Yes, it fits me. ; Yes, it fit me. ; Yes, it fits to me.
Do you like the color? | Yes, I like the blue one. ; Yes, I like the blue ones. ; Yes, I like the blue it.
Is it too loose? | No, it looks good on me. ; No, it look good on me. ; No, it looks good in me.
Is it made of cotton? | Yes, it is very comfortable. ; Yes, it are very comfortable. ; Yes, it is very comfort.
How much is it? | It is four hundred pounds. ; It are four hundred pounds. ; It is four hundred pound.
Can I exchange it? | Yes, keep the receipt. ; Yes, keeps the receipt. ; Yes, keeping the receipt.
@chat في الحفلة
You look stylish today! | Thank you. I like fashion. ; Thanks you. I like fashion. ; Thank you. I likes fashion.
Is that a new suit? | Yes, it is cotton. ; Yes, it are cotton. ; Yes, it cotton.
Where did you buy it? | I bought it at the new shop. ; I buyed it at the new shop. ; I buy it at the new shop.
Do you like my tie? | Yes, the colorful one is nice. ; Yes, the colorful ones is nice. ; Yes, the colorful it is nice.
Is it a famous brand? | Yes, but it was not expensive. ; Yes, but it not was expensive. ; Yes, but it were not expensive.
I like your style! | Thank you very much. ; Thank you very much of. ; Thanks you very much.
@pairs
tie | tea
cap | cup
belt | built
suit | soot
wool | wall
boots | boost
@mission
اكتب 5 جمل عن لبسك النهارده: I am wearing ... It is made of ... It is too/not ... enough. I like the ... one. واقراهم بصوت عالي.
`);
