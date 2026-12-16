import { lv } from '../lv.js';

export default lv(30, 'المطبخ والطبخ', 'تفهم وصفة وتشرح خطوات الطبخ بالترتيب', `
@words
pan | طاسة | 🍳
pot | حلة | 🍲
oven | فرن | 🔥
stove | بوتاجاز | 🔥
fridge | تلاجة | 🧊
boil | يسلق / يغلي | ♨️
fry | يقلي | 🍟
bake | يخبز / يطبخ في الفرن | 🥧
stir | يقلّب | 🥄
chop | يقطّع صغير | 🔪
slice | يقطّع شرايح | 🔪
peel | يقشّر | 🥔
recipe | وصفة | 📖
ingredient | مكوّن | 🧂
salty | مالح | 🧂
sour | حامض | 🍋
bitter | مر | ☕
butter | زبدة | 🧈
oil | زيت | 🛢️
flour | دقيق | 🌾
cheese | جبنة | 🧀
beef | لحمة بقري | 🥩
spice | بهارات | 🌶️
dough | عجين | 🫓
burn | يحرق | 🔥
taste | يدوق / طعم | 👅
serve | يقدّم | 🍽️
heat | يسخّن | 🌡️
raw | نيّ | 🥩 | cooked
cooked | مطبوخ | 🍲 | raw
@dialogue
Sara: Mother, how do you cook rice? | ماما، بتطبخي الرز إزاي؟
Mother: First, wash the rice. | أول حاجة، اغسلي الرز.
Sara: And then? | وبعدين؟
Mother: Heat the oil in a pot. Add the onion. | سخّني الزيت في حلة. حطي البصل.
Sara: How long? | قد إيه؟
Mother: Fry it for five minutes. Stir it. | اقليه خمس دقايق. قلّبيه.
Sara: And the chicken? | والفراخ؟
Mother: Boil the chicken for thirty minutes. | اسلقي الفراخ تلاتين دقيقة.
Sara: Then I put the rice in the pot? | وبعدين أحط الرز في الحلة؟
Mother: Yes. Add the salt and a little spice. Don't add too much salt. | أيوه. حطي الملح وشوية بهارات. متحطيش ملح كتير.
Sara: How much water do I need? | محتاجة مية قد إيه؟
Mother: Two cups of water for one cup of rice. | كوبايتين مية لكوباية رز.
Sara: Do I need the oven? | محتاجة الفرن؟
Mother: No, only the stove. Cook it for twenty minutes. | لأ، البوتاجاز بس. اطبخيه عشرين دقيقة.
Sara: I don't want to burn it! | مش عايزة أحرقه!
Mother: It is fine. Finally, taste it and serve it hot. | متقلقيش. وأخيرا دوقيه وقدّميه سخن.
Sara: It is delicious, Mother! Thank you. | لذيذ يا ماما! شكرا.
@dq
سارة بتسأل عن إيه؟ | وصفة الرز ; وصفة الكيك ; وصفة السمك
أول خطوة إيه؟ | تغسل الرز ; تسخّن الزيت ; تضيف الملح
البصل بيتقلى قد إيه؟ | 5 دقايق ; 30 دقيقة ; 20 دقيقة
الفراخ بتتسلق قد إيه؟ | 30 دقيقة ; 5 دقايق ; ساعة
محتاجين مية قد إيه؟ | كوبايتين لكوباية رز ; كوباية ; 3 كوبايات
سارة محتاجة إيه للطبخ؟ | البوتاجاز ; الفرن ; التلاجة
آخر خطوة إيه؟ | تدوق وتقدّم سخن ; تغسل ; تقلّب
@grammar
title: الوصفة: الأوامر وكلمات الترتيب
= الوصفة بتتكتب بالأمر: الفعل بشكله الأصلي من غير ضمير: Wash the rice. Add the salt. Stir it.
= النهي بـ Don't: Don't burn it. Don't add too much salt.
= كلمات الترتيب: First (أول حاجة) ثم Then أو Next (وبعدين) ثم After that (بعد كده) وآخر حاجة Finally.
= المدة بـ for: Cook it for twenty minutes. Boil it for ten minutes.
= الكمية بـ cup و a little و too much: Add a little salt. Don't add too much oil.
= it بدل الاسم لما نكرره: Fry the onion. Stir it. (it = البصل)
ex: First, wash the rice. | أول حاجة، اغسل الرز.
ex: Then add the oil. | وبعدين حط الزيت.
ex: Cook it for ten minutes. | اطبخه عشر دقايق.
ex: Don't burn it! | متحرقوش!
ex: Add a little salt. | حط شوية ملح.
ex: Finally, serve it hot. | وأخيرا قدّمه سخن.
q: ___ the rice. (اغسل) | Wash ; Washing ; Washed
q: ___ the oil in a pot. (سخّن) | Heat ; Heats ; Heated
q: ___ the onion. (اقلي) | Fry ; Fries ; Frying
q: ___ the water. (اغلي) | Boil ; Boils ; Boiling
q: ___ the rice well. (قلّب) | Stir ; Stirs ; Stirred
q: ___ the vegetables. (قطّع) | Chop ; Chops ; Chopped
q: ___ the potato. (قشّر) | Peel ; Peels ; Peeled
q: ___ it hot. (قدّمه) | Serve ; Serves ; Served
q: ___ burn it! (متحرقوش) | Don't ; Doesn't ; Not
q: Don't ___ too much salt. (تضيف) | add ; adds ; adding
q: First, wash the rice. ___, add the oil. (وبعدين) | Then ; Finally ; First
q: ___, taste it and serve it. (وأخيرا) | Finally ; First ; Then
q: Fry it ___ five minutes. | for ; at ; on
q: Cook it ___ twenty minutes. | for ; in ; at
q: Fry the onion. ___ it. (قلّبه) | Stir ; Stirs ; Stirring
q: Add a ___ salt. (شوية) | little ; few ; many
q: Don't add too ___ oil. | much ; many ; few
q: I put the pan on the ___. (البوتاجاز) | stove ; fridge ; flour
q: Bake the bread in the ___. (الفرن) | oven ; fridge ; pan
q: Put the milk in the ___. (التلاجة) | fridge ; oven ; pot
q: I need a ___ for the soup. (حلة) | pot ; pan ; knife
q: Fry the egg in a ___. (طاسة) | pan ; pot ; oven
q: I need flour and ___. (زبدة) | butter ; beef ; dough
q: The soup is too ___. (مالح) | salty ; sour ; bitter
q: The lemon is ___. (حامض) | sour ; salty ; raw
q: The coffee is ___. (مر) | bitter ; sweet ; cooked
q: Don't eat ___ meat. (نيّة) | raw ; cooked ; salty
q: This ___ is easy. (وصفة) | recipe ; ingredient ; spice
q: I need one more ___. (مكوّن) | ingredient ; recipe ; slice
q: Give me five ___ of cheese. (شرايح) | slices ; slice ; sliced
@sentences
First, wash the rice. | أول حاجة، اغسل الرز.
Then heat the oil in a pot. | وبعدين سخّن الزيت في حلة.
Add the onion and fry it. | حط البصل واقليه.
Stir it for five minutes. | قلّبه خمس دقايق.
Boil the chicken for thirty minutes. | اسلق الفراخ تلاتين دقيقة.
Add the salt and a little spice. | حط الملح وشوية بهارات.
Don't add too much salt. | متحطش ملح كتير.
Don't burn it! | متحرقوش!
Cook it on the stove. | اطبخه على البوتاجاز.
Bake the bread in the oven. | اخبز العيش في الفرن.
Put the milk in the fridge. | حط اللبن في التلاجة.
I need a pan and a pot. | محتاج طاسة وحلة.
Fry the egg in a pan. | اقلي البيضة في طاسة.
Peel the potatoes. | قشّر البطاطس.
Chop the tomatoes. | قطّع الطماطم.
Slice the cheese. | قطّع الجبنة شرايح.
Mix the flour and the butter. | اخلط الدقيق والزبدة.
Make the dough. | اعمل العجينة.
Add a cup of water. | حط كوباية مية.
I need one more ingredient. | محتاج مكوّن كمان.
This recipe is easy. | الوصفة دي سهلة.
The soup is too salty. | الشوربة مالحة أوي.
The lemon is sour. | الليمون حامض.
The coffee is bitter. | القهوة مرّة.
Don't eat raw meat. | متاكلش لحمة نيّة.
Beef is very expensive. | اللحمة غالية جدا.
The food is cooked. | الأكل مطبوخ.
Taste it, please. | دوقه من فضلك.
Finally, serve it hot. | وأخيرا قدّمه سخن.
It is delicious, thank you! | لذيذ، شكرا!
@chat وصفة الرز
How do I cook rice? | First, wash the rice. ; First, washing the rice. ; First, you washes the rice.
Then what? | Heat the oil in a pot. ; Heating the oil in a pot. ; Heat the oil at a pot.
How long do I fry the onion? | Fry it for five minutes. ; Fry it at five minutes. ; Fries it for five minutes.
Do I add salt? | Yes, add a little salt. ; Yes, add a few salt. ; Yes, adds a little salt.
Can I add too much salt? | No, don't add too much salt. ; No, doesn't add too much salt. ; No, not add too many salt.
Is it ready? | Yes. Taste it and serve it hot. ; Yes. Tasting it and serve it hot. ; Yes. Taste it and serving hot.
@chat في المطبخ
What do you need? | I need a pan and some oil. ; I needs a pan and some oil. ; I need a pan and some oils.
Where is the oil? | It is next to the stove. ; It is next at the stove. ; It are next to the stove.
Where is the milk? | It is in the fridge. ; It is on the fridge. ; It are in the fridge.
Can you slice the cheese? | Yes, I will slice it. ; Yes, I will slices it. ; Yes, I slice will it.
Don't burn the food! | I won't. ; I don't will. ; I am not.
Thank you for cooking! | I like cooking. ; I likes cooking. ; I like cook.
@chat المطعم
What do you think of the soup? | It is too salty. ; It are too salty. ; It is too salt.
Do you like the chicken? | Yes, it is delicious. ; Yes, it are delicious. ; Yes, it delicious is.
Is the meat cooked? | No, it is still raw. ; No, it are still raw. ; No, it still is raws.
I think the coffee is bitter. | Add a little sugar. ; Add a little sugars. ; Adds a little sugar.
Is the lemon juice sweet? | No, it is sour. ; No, it are sour. ; No, it sour is.
Please tell the cook. | Of course. I will tell him. ; Of course. I will tells him. ; Of course. I tell will him.
@pairs
pan | pen
boil | bowl
fry | fly
bitter | better
peel | pill
slice | slide
@mission
اختار أكلة بتحبها واكتب وصفتها في 5 خطوات بالإنجليزي: First, ... Then, ... After that, ... Finally, ... وبعدين اقراها بصوت عالي.
`);
