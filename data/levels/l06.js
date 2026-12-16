import { lv } from '../lv.js';

export default lv(6, 'الأرقام والأسعار', 'تسأل عن السعر وتدفع وتعدّ الفلوس', `
@words
price | سعر | 🏷️
money | فلوس | 💵
pound | جنيه | 💷
cost | يكلّف / سعره | 🧾
pay | يدفع | 💳
change | الباقي / الفكة | 🔄
total | الإجمالي | ➕
cheap | رخيص | 🪙 | expensive
expensive | غالي | 💎 | cheap
free | مجاني / فاضي | 🆓
many | كتير (للمعدود) | 🔢
much | كتير (لغير المعدود) | 🌊
more | أكتر | ➕ | less
less | أقل | ➖ | more
all | كل / الكل | 🌐
only | بس / فقط | 1️⃣
kilo | كيلو | ⚖️
piece | قطعة | 🧩
half | نص | ½
first | الأول | 🥇
second | التاني | 🥈
third | التالت | 🥉
thousand | ألف | 🔟
a lot | كتير جدا | 🙌
enough | كفاية | ✅
how much | بكام / كام (غير معدود) | 💲
how many | كام (معدود) | 🔢
each | كل واحد | 👆
count | يعدّ | 🧮
number | رقم | #️⃣
@dialogue
Ali: Good morning! How much are the tomatoes? | صباح الخير! الطماطم بكام؟
Mona: They are ten pounds a kilo. | بعشرة جنيه الكيلو.
Ali: That is cheap! I want two kilos. | ده رخيص! عايز اتنين كيلو.
Mona: Two kilos, twenty pounds. Do you want more? | اتنين كيلو، عشرين جنيه. عايز أكتر؟
Ali: Yes. How much are the potatoes? | أيوه. البطاطس بكام؟
Mona: Eight pounds a kilo. | تمانية جنيه الكيلو.
Ali: One kilo of potatoes, please. | كيلو بطاطس من فضلك.
Mona: How many onions do you want? | عايز كام بصلة؟
Ali: Half a kilo, please. | نص كيلو من فضلك.
Mona: Here you are. The total is thirty-two pounds. | اتفضل. الإجمالي اتنين وتلاتين جنيه.
Ali: I pay fifty pounds. | هدفع خمسين جنيه.
Mona: Here is your change, eighteen pounds. | اتفضل الباقي، تمانتاشر جنيه.
Ali: Thank you. The fruit is very good here. | شكرا. الفاكهة حلوة جدا هنا.
Mona: Yes, and it is not expensive. | أيوه، وهي مش غالية.
Ali: I always buy fruit and vegetables here. | دايما بشتري فاكهة وخضار من هنا.
Mona: Come tomorrow, please! | تعالى بكرة من فضلك!
Ali: Yes, goodbye! | حاضر، مع السلامة!
@dq
الطماطم بكام الكيلو؟ | 10 جنيه ; 8 جنيه ; 20 جنيه
علي اشترى كام كيلو طماطم؟ | اتنين كيلو ; كيلو واحد ; نص كيلو
البطاطس بكام الكيلو؟ | 8 جنيه ; 10 جنيه ; 6 جنيه
علي اشترى كام من البصل؟ | نص كيلو ; كيلو ; اتنين كيلو
الإجمالي كام؟ | 32 جنيه ; 50 جنيه ; 18 جنيه
الباقي كام؟ | 18 جنيه ; 32 جنيه ; 10 جنيه
علي بيشتري منين دايما؟ | من عند منى ; من البيت ; من المطعم
@grammar
title: How much و How many، وكلمتين much و many
= How much للسعر ولأي حاجة مش بتتعد: How much is the tea? و How much water?
= How many للحاجات اللي بتتعد: How many apples? و How many books?
= many مع الجمع: many books. وmuch مع اللي مش بتتعد: much money. وفي الإثبات بنقول a lot of: I eat a lot of fruit.
= الترتيب: first و second و third. بنقول the first day أو the second room.
= الفعل cost معناه "سعره": The tomatoes cost ten pounds. وفي he و she و it بنقول costs: The tea costs five pounds.
ex: How much is the fish? | السمك بكام؟
ex: How many apples do you want? | عايز كام تفاحة؟
ex: I don't have much money. | معنديش فلوس كتير.
ex: We have many books. | عندنا كتب كتير.
ex: I eat a lot of fruit. | باكل فاكهة كتير.
ex: The tea costs five pounds. | الشاي سعره خمسة جنيه.
q: ___ is the tea? (بكام) | How much ; How many ; How old
q: ___ apples do you want? | How many ; How much ; How
q: ___ money do you have? | How much ; How many ; How are
q: ___ books do you have? | How many ; How much ; How is
q: I don't have ___ money. | much ; many ; first
q: We have ___ books. (كتير) | many ; much ; one
q: I eat a lot ___ fruit. | of ; in ; at
q: The tomatoes ___ ten pounds. (سعرها) | cost ; costs ; pay
q: The tea ___ five pounds. | costs ; cost ; pay
q: This is the ___ day. (الأول) | first ; second ; third
q: The ___ door is open. (التالت) | third ; first ; second
q: One ___ of rice, please. (كيلو) | kilo ; piece ; half
q: Five ___ of bread, please. (قطع) | pieces ; piece ; kilo
q: This car is very ___. (غالية) | expensive ; cheap ; free
q: This phone is ___. (رخيص) | cheap ; expensive ; first
q: The water is ___. (مجانية) | free ; much ; many
q: I ___ twenty pounds. (هدفع) | pay ; pays ; paying
q: She ___ fifty pounds. | pays ; pay ; paying
q: Here is your ___. (الباقي) | change ; total ; price
q: The ___ is thirty pounds. (الإجمالي) | total ; change ; piece
q: What is the ___ of the fish? (سعر) | price ; count ; piece
q: ___ the apples, please. (عدّ) | Count ; Counts ; Counting
q: ___ apple is two pounds. (كل) | Each ; All ; Many
q: ___ the books are new. (كل) | All ; Each ; Much
q: I want ___ bread. (أكتر) | more ; many ; first
q: I want ___ sugar. (أقل) | less ; more ; many
q: This is ___. (كفاية) | enough ; many ; every
q: It is ___ ten pounds. (بس) | only ; each ; all
q: One ___ pounds is a lot of money. (ألف) | thousand ; hundred ; ten
q: How ___ is this? (بكام) | much ; many ; are
@sentences
How much is this? | ده بكام؟
How much is the tea? | الشاي بكام؟
It is ten pounds. | بعشرة جنيه.
The tomatoes cost twelve pounds. | الطماطم سعرها اتناشر جنيه.
It is very cheap. | رخيص جدا.
This car is very expensive. | العربية دي غالية جدا.
How many apples do you want? | عايز كام تفاحة؟
I want five apples. | عايز خمس تفاحات.
One kilo of rice, please. | كيلو رز من فضلك.
Half a kilo of onions, please. | نص كيلو بصل من فضلك.
I pay twenty pounds. | هدفع عشرين جنيه.
Here is your change. | اتفضل الباقي.
The total is fifty pounds. | الإجمالي خمسين جنيه.
Is it free? | ده مجاني؟
Yes, the water is free. | أيوه، المية مجانية.
I don't have much money. | معنديش فلوس كتير.
We have many books. | عندنا كتب كتير.
I want more bread, please. | عايز عيش أكتر من فضلك.
I want less sugar. | عايز سكر أقل.
This is enough. | ده كفاية.
Only ten pounds. | عشرة جنيه بس.
I eat a lot of fruit. | باكل فاكهة كتير.
The first day is good. | أول يوم حلو.
This is the second room. | دي الأوضة التانية.
The third door is open. | الباب التالت مفتوح.
One thousand pounds is a lot of money. | ألف جنيه فلوس كتير.
Count the apples, please. | عدّ التفاح من فضلك.
Each apple is two pounds. | كل تفاحة بجنيهين.
What is the price of the fish? | سعر السمك كام؟
Five pieces of bread, please. | خمس حتت عيش من فضلك.
@chat في السوق
Good morning! What do you want? | I want some tomatoes, please. ; I tomatoes want please. ; I am tomatoes, please.
How many kilos? | Two kilos, please. ; Two kilo much, please. ; I am two kilos.
Here you are. That is ten pounds. | Thank you. Here is twenty pounds. ; Thank you. I pay you change. ; Yes, you are ten pounds.
Here is your change. | Thank you very much. ; Thank you, it is change. ; I have change much.
Do you want more? | Yes, one kilo of potatoes, please. ; Yes, I want more much. ; No, I am potatoes.
The total is thirty pounds. | Here is fifty pounds. ; Here are fifty pound total. ; I am fifty pounds.
@chat أسعار
Is this phone cheap or expensive? | It is expensive. ; It are expensive. ; It is much expensive.
How much is it? | It is two thousand pounds. ; It are two thousand pounds. ; I am two thousand pounds.
That is a lot of money! | Yes, it is very expensive. ; Yes, it is very free. ; Yes, I am money.
Do you have a cheap phone? | Yes, this phone is only five hundred pounds. ; Yes, this phone are only five hundred. ; Yes, I am a cheap.
Five hundred pounds? That is good! | Yes, it is cheap and new. ; Yes, it is cheap and enough much. ; Yes, I am phone.
Do you want more phones? | Yes, I want many phones. ; Yes, I want much phones. ; Yes, I am many.
@chat بتحسب الفلوس
How much money do you have? | I have fifty pounds. ; I have fifty pound much. ; I am fifty pounds.
Is that enough? | Yes, it is enough. ; Yes, it is enoughs. ; Yes, I enough is.
How many books do you want? | I want three books. ; I want three book much. ; I want books many.
Each book is twenty pounds. | The total is sixty pounds. ; The change is sixty books. ; I am sixty pounds.
That is a lot of money. | Yes, and they are good books. ; Yes, and they is good books. ; Yes, and I am books.
Do you want to pay now? | Yes, I pay now. ; Yes, I paying now. ; Yes, pay I now.
@pairs
ten | tan
pay | bay
cheap | chip
price | prize
much | match
free | three
@mission
افتح موقع أو تطبيق بيبيع حاجات (أو اتفرج على محل حقيقي)، واختار 5 حاجات واكتب سعر كل واحدة بالإنجليزي: How much is ...؟ It is ... pounds. وبعدين اقرا الأسعار بصوت عالي.
`);
