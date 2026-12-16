import { lv } from '../lv.js';

export default lv(68, 'البيع والشراء 2', 'تطلب عرض سعر وتقارن العروض وتختار طريقة الدفع وتتأكد من الفاتورة', `
@words
invoice | فاتورة | 🧾
quote | عرض سعر | 💬
payment | دفع | 💳
cash on delivery | دفع عند الاستلام | 💵
bank transfer | تحويل بنكي | 🏦
buyer | مشتري | 🛒
vendor | بائع / مورّد | 🧑‍💼
merchant | تاجر كبير | 🏪
wholesaler | تاجر جملة | 🏭
retailer | تاجر تجزئة | 🏬
trader | تاجر | 📈
warranty | ضمان / كفالة | 🛡️
complaint | شكوى | 📣
defective | معيب | 🛠️
expire | تنتهي صلاحيته | ⌛
expiry date | تاريخ الصلاحية | 📅
best before | يُستهلك قبل | 🗓️
barcode | باركود | ▮▮▮
price tag | سعر مكتوب | 🏷️
subtotal | المجموع الفرعي | ➕
VAT | ضريبة القيمة المضافة | 🧮
compare | يقارن | ⚖️
comparison | مقارنة | 🔍
worth it | يستاهل | 👍
value for money | قيمة مقابل الفلوس | 💎
overpriced | مبالغ في سعره | 🔺
in total | بالإجمالي | ∑
extra | زيادة | ➕
free delivery | توصيل مجاني | 🚚
shopkeeper | صاحب محل | 🏪
@dialogue
Hassan: Ali, could you send me a quote for next month? | يا علي، ممكن تبعتلي عرض سعر للشهر الجاي؟
Ali: Of course. What do you need? | طبعا. محتاج إيه؟
Hassan: Fifty kilos of tomatoes and thirty kilos of potatoes every week. | خمسين كيلو طماطم وتلاتين كيلو بطاطس كل أسبوع.
Ali: I will send the quote today. The prices are in the price list. | هبعت عرض السعر النهارده. الأسعار في قائمة الأسعار.
Hassan: I am comparing your quote with another wholesaler. | أنا بقارن عرضك مع تاجر جملة تاني.
Ali: Please compare. We offer good value for money. | اتفضل قارن. إحنا بنقدم قيمة كويسة مقابل الفلوس.
Hassan: His price is lower, but I think it is overpriced for the quality. | سعره أقل، بس أعتقد إنه مبالغ فيه بالنسبة للجودة.
Ali: Our fruit is worth it. Also, the delivery is free. | فاكهتنا تستاهل. وكمان التوصيل مجاني.
Hassan: How would you like me to pay? | تحب أدفع إزاي؟
Ali: By bank transfer or cash on delivery. The invoice will show the subtotal and the VAT. | بتحويل بنكي أو دفع عند الاستلام. الفاتورة هتوضّح المجموع الفرعي والضريبة.
Hassan: And how much is it in total? | وبالإجمالي كام؟
Ali: Twelve thousand pounds per month, with no extra costs. | اتناشر ألف جنيه في الشهر، من غير تكاليف زيادة.
Hassan: What about the expiry date on the goods? | وإيه موضوع تاريخ الصلاحية على البضاعة؟
Ali: It is on the label. Nothing expires in less than a week. | هو على الملصق. مفيش حاجة بتنتهي صلاحيتها في أقل من أسبوع.
Hassan: If I have a complaint, who do I call? | لو عندي شكوى، أتصل بمين؟
Ali: Call me directly. I want to be your vendor for years. | اتصل بيا مباشرة. أنا عايز أكون المورّد بتاعك من سنين.
Hassan: Good. Send the invoice and I will pay by transfer. | كويس. ابعت الفاتورة وأنا هدفع بتحويل.
@dq
حسن عايز إيه من علي؟ | عرض سعر ; فاتورة ; عينة
حسن محتاج كام كيلو طماطم؟ | خمسين ; تلاتين ; عشرة
حسن بيقارن عرض علي مع مين؟ | تاجر جملة تاني ; صاحب محل ; مزارع
حسن شايف سعر التاني إزاي؟ | أقل بس مبالغ فيه للجودة ; أغلى ; نفس السعر
التوصيل عند علي إزاي؟ | مجاني ; بفلوس ; مفيش
طرق الدفع إيه؟ | تحويل بنكي أو دفع عند الاستلام ; شيك بس ; كاش بس
حسن هيدفع إزاي؟ | بتحويل ; كاش ; بشيك
@grammar
title: الشراء والدفع: by + طريقة و on delivery و Could you send me ...؟
= by + طريقة الدفع: by bank transfer, by cheque, by credit card. وin cash (كاش): I will pay in cash.
= on delivery = عند الاستلام: cash on delivery. وwithin + مدة: within a week.
= Could you send me + حاجة؟ للطلب: Could you send me a quote? Could you send me the invoice?
= How would you like to pay? تحب تدفع إزاي؟ — I would like to pay by transfer. (أحب أدفع...)
= worth + اسم/ing: It is worth the price. It is worth buying. وvalue for money = قيمة مقابل الفلوس.
= المقارنة: compare A with B: I compare your quote with another one. وcomparison بين.
ex: I will pay by bank transfer. | هدفع بتحويل بنكي.
ex: I will pay in cash. | هدفع كاش.
ex: Could you send me a quote? | ممكن تبعتلي عرض سعر؟
ex: How would you like to pay? | تحب تدفع إزاي؟
ex: It is worth the price. | يستاهل السعر.
ex: Let's compare the two quotes. | يلا نقارن العرضين.
q: I will pay ___ bank transfer. | by ; with ; on
q: I will pay ___ cash. | in ; by ; with
q: I will pay ___ cheque. | by ; in ; at
q: Cash ___ delivery. (عند) | on ; at ; by
q: Could you ___ me a quote? (تبعتلي) | send ; sends ; sending
q: How would you ___ to pay? | like ; likes ; liking
q: I would like ___ pay by transfer. | to ; for ; at
q: It is ___ the price. (يستاهل) | worth ; value ; worthy
q: Let's ___ the two quotes. (نقارن) | compare ; comparison ; comparing
q: I want a ___ with another offer. (مقارنة) | comparison ; compare ; complaint
q: Please send me the ___. (فاتورة) | invoice ; barcode ; warranty
q: Please send me a ___. (عرض سعر) | quote ; label ; vendor
q: The ___ shows the VAT. (الفاتورة) | invoice ; barcode ; price tag
q: The ___ is ten thousand pounds. (المجموع الفرعي) | subtotal ; payment ; expiry
q: How much is it in ___? (بالإجمالي) | total ; extra ; cash
q: There are no ___ costs. (زيادة) | extra ; free ; defective
q: The delivery is ___. (مجاني) | free ; extra ; worth
q: This is a good ___ for money. (قيمة) | value ; worth ; price
q: This price is too high. It is ___. (مبالغ فيه) | overpriced ; defective ; worth it
q: This machine is ___. (معيب) | defective ; worth ; extra
q: Check the ___ date. (الصلاحية) | expiry ; barcode ; vendor
q: This milk will ___ on Monday. (تنتهي صلاحيتها) | expire ; compare ; invoice
q: Read the ___ on the label. (يُستهلك قبل) | best before ; price tag ; barcode
q: The ___ shows the price. (السعر المكتوب) | price tag ; invoice ; warranty
q: The ___ has a one year ___. (ضمان) | warranty ; complaint ; retailer
q: I have a ___. (شكوى) | complaint ; payment ; subtotal
q: He is a ___ of fruit. (تاجر جملة) | wholesaler ; barcode ; payment
q: She is a ___. (تاجر تجزئة) | retailer ; wholesaler ; barcode
q: He is a ___. (صاحب محل) | shopkeeper ; vendor ; invoice
q: Look at the ___ at the shop. (باركود) | barcode ; quote ; warranty
q: I am the ___. (المشتري) | buyer ; vendor ; wholesaler
@sentences
Could you send me a quote? | ممكن تبعتلي عرض سعر؟
I will send the quote today. | هبعت عرض السعر النهارده.
I am comparing your quote with another one. | أنا بقارن عرضك مع عرض تاني.
Please compare. | من فضلك قارن.
We offer good value for money. | بنقدم قيمة كويسة مقابل الفلوس.
His price is lower. | سعره أقل.
It is overpriced for the quality. | مبالغ فيه بالنسبة للجودة.
Our fruit is worth it. | فاكهتنا تستاهل.
The delivery is free. | التوصيل مجاني.
How would you like to pay? | تحب تدفع إزاي؟
I will pay by bank transfer. | هدفع بتحويل بنكي.
I will pay in cash. | هدفع كاش.
Cash on delivery is possible. | الدفع عند الاستلام ممكن.
The invoice shows the subtotal and the VAT. | الفاتورة بتوضّح المجموع الفرعي والضريبة.
How much is it in total? | بالإجمالي كام؟
There are no extra costs. | مفيش تكاليف زيادة.
What about the expiry date? | إيه موضوع تاريخ الصلاحية؟
It is on the label. | هو على الملصق.
Nothing expires in less than a week. | مفيش حاجة بتنتهي صلاحيتها في أقل من أسبوع.
Read the best before date. | اقرأ تاريخ الاستهلاك.
If I have a complaint, who do I call? | لو عندي شكوى، أتصل بمين؟
The machine is defective. | الماكينة معيبة.
It has a one year warranty. | ليها ضمان سنة.
Look at the price tag. | بص على السعر المكتوب.
Look at the barcode. | بص على الباركود.
He is a wholesaler. | هو تاجر جملة.
She is a retailer. | هي تاجرة تجزئة.
I am the buyer. | أنا المشتري.
I want to be your vendor for years. | أنا عايز أكون المورّد بتاعك من سنين.
He is a shopkeeper in Cairo. | هو صاحب محل في القاهرة.
@chat عرض السعر
Could you send me a quote? | Of course. What do you need? ; Of course. What you need? ; Of course. What do you needs?
Fifty kilos of tomatoes every week. | I will send the quote today. ; I will sends the quote today. ; I send will the quote today.
Is the delivery free? | Yes, the delivery is free. ; Yes, the delivery are free. ; Yes, the delivery is freely.
Are there extra costs? | No, there are no extra costs. ; No, there is no extra costs. ; No, there are not extra cost.
How much is it in total? | Twelve thousand pounds. ; Twelve thousand pound. ; Twelve thousands pounds.
Good. Send me the invoice. | I will send it now. ; I will sends it now. ; I send will it now.
@chat الدفع
How would you like to pay? | By bank transfer. ; With bank transfer. ; In bank transfer.
Can I pay in cash? | Yes, cash on delivery is possible. ; Yes, cash in delivery is possible. ; Yes, cash on deliver is possible.
What does the invoice show? | The subtotal and the VAT. ; The subtotal and the VATS. ; The subtotals and VAT.
When should I pay? | Within a week. ; In within a week. ; With a week.
Is there a warranty? | Yes, one year. ; Yes, one years. ; Yes, a year one.
Thank you. | You are welcome. ; You are welcomed. ; You welcome.
@chat مقارنة وشكوى
Another wholesaler has a lower price. | Please compare the quality. ; Please compares the quality. ; Please compare quality the.
His price is lower, but it is overpriced. | Our fruit is worth it. ; Our fruit are worth it. ; Our fruit is worthy it.
What about the expiry date? | It is on the label. ; It are on the label. ; It is in the labels.
If I have a complaint? | Call me directly. ; Calls me directly. ; Call to me directly.
Is the machine defective? | I will change it. ; I changed it. ; I will changing it.
Good. I want to be your buyer for years. | Thank you very much. ; Thanks you very much. ; Thank you very.
@pairs
quote | quit
buyer | liar
worth | wealth
invoice | voice
extra | extract
total | toad
@mission
اكتب 5 جمل عن شراء حاجة لشغلك: Could you send me a quote? I will pay by ... Please send the invoice. The price is/isn't worth it. I have a complaint about ... واقراهم بصوت عالي.
`);
