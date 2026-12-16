import { lv } from '../lv.js';

export default lv(18, 'التسوق', 'تشتري حاجات وتسأل عن المقاس والخصم', `
@words
sale | تخفيضات | 🏷️
discount | خصم | ➖
offer | عرض | 🎁
mall | مول | 🏬
cashier | كاشير | 🧾
basket | سلة | 🧺
receipt | إيصال | 🧾
card | كارت | 💳
cash | كاش | 💵
quality | جودة | ⭐
try | يجرّب | 🧪
fit | يناسب (مقاس) | 👗
different | مختلف | 🔀 | same
same | نفس / زي بعض | ➡️ | different
other | التاني / الآخر | 👉
another | واحد تاني | ➕
something | حاجة | 🎁
anything | أي حاجة | ❔
nothing | ولا حاجة | 🚫 | everything
everything | كل حاجة | 🌐 | nothing
return | يرجّع | ↩️
exchange | يبدّل | 🔄
choose | يختار | 👆
maybe | يمكن | 🤔
sure | متأكد | 👍
of course | طبعا | ✔️
online | أونلاين | 🌐
delivery | توصيل | 🚚
list | قايمة | 📃
check | يتأكد / يراجع | ✅
@dialogue
Sara: Good morning! Is there a sale today? | صباح الخير! فيه تخفيضات النهارده؟
Mona: Yes, there is a big discount on shirts. | أيوه، فيه خصم كبير على القمصان.
Sara: I want a white shirt. | عايزة قميص أبيض.
Mona: What size do you want? | عايزة أنهي مقاس؟
Sara: A small size, please. | مقاس صغير من فضلك.
Mona: Here you are. Try it. | اتفضلي. جرّبيه.
Sara: It does not fit. It is too big. | مش مناسب. كبير أوي.
Mona: Do you want another size? | عايزة مقاس تاني؟
Sara: Yes, bring the other one. | أيوه، هاتي التاني.
Mona: This one fits. It is the same shirt. | ده مناسب. نفس القميص.
Sara: Yes, it is good. How much is it? | أيوه، حلو. بكام؟
Mona: It is one hundred pounds. | بمية جنيه.
Sara: Maybe I want a different color too. | يمكن عايزة لون مختلف كمان.
Mona: Of course. We have blue and black. | طبعا. عندنا أزرق وأسود.
Sara: I choose the blue one. I pay by card. | هاخد الأزرق. هدفع بالكارت.
Mona: Here is your receipt. Thank you! | اتفضلي الإيصال. شكرا!
@dq
فيه إيه النهارده في المحل؟ | تخفيضات ; مفيش حاجة ; المحل مقفول
سارة عايزة إيه؟ | قميص أبيض ; فستان ; جزمة
القميص الأول كان إيه؟ | كبير أوي ; صغير ; مناسب
سارة جرّبت مقاس تاني؟ | أيوه ; لأ ; مش معروف
سعر القميص كام؟ | 100 جنيه ; 200 جنيه ; 50 جنيه
سارة اختارت لون إيه؟ | الأزرق ; الأسود ; الأبيض
سارة هتدفع إزاي؟ | بالكارت ; كاش ; مش هتدفع
@grammar
title: something و anything و nothing، وCan I ...?
= something للإثبات: I want something. وanything للسؤال والنفي: Do you want anything? I don't want anything.
= nothing معناها "ولا حاجة": I have nothing. وeverything معناها "كل حاجة": I have everything.
= Can I ...? للاستئذان: Can I try it? Can I pay by card?
= same معناها "نفس" وdifferent معناها "مختلف". وanother size معناها "مقاس تاني" (من غير the)، وthe other one معناها "التاني (المعروف)".
= try معناها "يجرّب": Try it. وfit معناها "مناسب مقاس": It fits. It does not fit.
= pay by card (بالكارت) و pay cash (كاش).
ex: I want something. | عايز حاجة.
ex: I don't want anything. | مش عايز أي حاجة.
ex: Can I try this shirt? | أقدر أجرّب القميص ده؟
ex: It does not fit. | مش مناسب.
ex: I want another size. | عايز مقاس تاني.
ex: I pay by card. | هدفع بالكارت.
q: I don't want ___. (أي حاجة) | anything ; something ; nothing
q: I have ___. (ولا حاجة) | nothing ; something ; everything
q: I have ___. (كل حاجة) | everything ; nothing ; anything
q: ___ I try it? | Can ; Do ; Am
q: ___ I pay by card? | Can ; Does ; Are
q: Can I ___ this shirt? (أجرّب) | try ; tries ; trying
q: Can she ___ it? | try ; tries ; trying
q: It ___. (مناسب) | fits ; fit ; fitting
q: They ___. (مناسبين) | fit ; fits ; fitting
q: It does not ___. (مناسب) | fit ; fits ; fitting
q: I pay ___ card. | by ; at ; on
q: I pay ___. (كاش) | cash ; card ; sale
q: This is the ___. (نفس) | same ; different ; other
q: I want a ___ color. (مختلف) | different ; differents ; differently
q: Do you have another ___? (مقاس) | size ; sizes ; sale
q: Bring the ___ one. (التاني) | other ; another ; others
q: I want ___ shirt. (واحد تاني) | another ; other ; others
q: There is a big ___. (خصم) | discount ; receipt ; basket
q: There is a ___ today. (تخفيضات) | sale ; card ; mall
q: The ___ is good. (العرض) | offer ; cashier ; online
q: The ___ is very good. (الجودة) | quality ; basket ; list
q: The ___ is nice. (الكاشير) | cashier ; discount ; receipt
q: Here is your ___. (الإيصال) | receipt ; mall ; offer
q: I go to the ___. (المول) | mall ; sale ; list
q: I want to ___ this shirt. (أرجّع) | return ; choose ; try
q: I ___ this one. (باختار) | choose ; chooses ; choosing
q: ___ I come tomorrow. (يمكن) | Maybe ; Sure ; Delivery
q: We buy ___. (أونلاين) | online ; cash ; quality
q: The ___ is free. (التوصيل) | delivery ; basket ; list
q: I put the fruit in the ___. (السلة) | basket ; receipt ; card
q: Are you ___? (متأكد) | sure ; maybe ; cash
@sentences
We go shopping on Friday. | بنروح نتسوق يوم الجمعة.
I want to go shopping. | عايز أروح أتسوق.
The mall is big. | المول كبير.
Is there a sale today? | فيه تخفيضات النهارده؟
There is a big discount. | فيه خصم كبير.
The offer is good. | العرض حلو.
Do you have this shirt in blue? | عندك القميص ده بالأزرق؟
Can I try it? | أقدر أجرّبه؟
It fits. | مناسب (المقاس).
It does not fit. | مش مناسب (المقاس).
This size is too small. | المقاس ده صغير أوي.
Do you have another size? | عندك مقاس تاني؟
I want a different color. | عايز لون مختلف.
This one is the same. | ده نفس الحاجة.
Bring me the other one. | هاتلي التاني.
What is the price? | السعر كام؟
It is cheap, but the quality is not good. | رخيص بس الجودة مش كويسة.
The quality is very good. | الجودة كويسة جدا.
I choose this one. | هاخد ده.
Maybe I come tomorrow. | يمكن أجي بكرة.
Do you want something? | عايز حاجة؟
I don't want anything. | مش عايز حاجة.
I have nothing. | معنديش حاجة.
I have everything. | عندي كل حاجة.
I pay by card. | هدفع بالكارت.
I pay cash. | هدفع كاش.
Here is your receipt. | اتفضل الإيصال.
The cashier is nice. | الكاشير لطيف.
I want to return this shirt. | عايز أرجّع القميص ده.
We buy online. | بنشتري أونلاين.
@chat في المحل
Good morning! Do you want something? | Yes, I want a shirt. ; Yes, I want a shirt something. ; Yes, I am a shirt.
What size? | A big size, please. ; Big a size please I. ; I am big size, please.
Try this one. | It does not fit. ; It not fit. ; It are not fit.
Do you want another size? | Yes, bring the other one. ; Yes, bring the another one. ; Yes, bring other one the.
This one fits. It is the same shirt. | Good, I choose it. ; Good, I chooses it. ; Good, I am choose.
How do you want to pay? | By card, please. ; On card, please. ; I am card, please.
@chat الأسعار والخصم
Hello! Is there a sale today? | Yes, there is a big discount. ; Yes, there are a big discount. ; Yes, I am a discount.
How much is the discount? | It is twenty pounds. ; It are twenty pounds. ; I am twenty pounds.
Is the quality good? | Yes, the quality is very good. ; Yes, the quality are very good. ; Yes, I am quality.
Is it the same price online? | No, it is different. ; No, it are different. ; No, I am different.
Do you have free delivery? | Yes, delivery is free. ; Yes, delivery are free. ; Yes, I am free.
Good, I want two. | Here you are. ; Here you is. ; I am here you.
@chat ترجيع حاجة
Hello! Can I help you? | Yes, I want to return this shirt. ; Yes, I wants to return this shirt. ; Yes, I am return shirt.
Do you have the receipt? | Yes, here is the receipt. ; Yes, here are the receipt. ; Yes, I am the receipt.
Is it too big? | Yes, it is too big. ; Yes, it are too big. ; Yes, I am too big.
Do you want another size? | Yes, a small size, please. ; Yes, a smalls size, please. ; Yes, I am small.
We have it in blue and black. | I want the blue one. ; I wants the blue one. ; I am the blue.
Here you are. | Thank you very much. ; Thank I very much. ; I am thank you.
@pairs
sale | seal
cash | catch
card | cart
fit | feet
try | tie
mall | call
@mission
افتح موقع تسوق بالإنجليزي (زي Amazon) واختار 3 منتجات، واكتب اسم كل واحد وسعره: This shirt is ... pounds. وبعدين اقرا الأسعار بصوت عالي.
`);
