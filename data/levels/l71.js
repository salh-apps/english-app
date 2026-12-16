import { lv } from '../lv.js';

export default lv(71, 'الفواتير والحسابات', 'تراجع كشف حساب وفواتير مستحقة وتصحّح غلطة وتتفق على الدفع', `
@words
statement | كشف حساب | 📄
balance due | الرصيد المستحق | ⚖️
outstanding | متبقي / غير مسدد | ⏳
overdue | متأخر السداد | 🔴
paid in full | مدفوع بالكامل | ✅
partial payment | دفعة جزئية | ➗
credit note | إشعار دائن | 🧾
due date | تاريخ الاستحقاق | 📅
due | مستحق | ⏰
reminder | تذكير | 🔔
ledger | دفتر الحسابات | 📒
record | سجل | 🗂️
entry | قيد | ✍️
deduct | يخصم | ➖
sum | مجموع | ∑
calculate | يحسب | 🧮
calculation | عملية حسابية | 🔢
correction | تصحيح | ✏️
bookkeeping | مسك الدفاتر | 📚
advance payment | دفعة مقدمة | ⏩
late fee | غرامة تأخير | ⚠️
pay off | يسدّد بالكامل | 🏁
cash flow | تدفق نقدي | 🌊
revenue | إيراد | 📈
unit price | سعر الوحدة | 🏷️
payment terms | شروط الدفع | 📋
end of the month | آخر الشهر | 🗓️
make a payment | يدفع دفعة | 💳
invoice number | رقم الفاتورة | #️⃣
total amount | المبلغ الإجمالي | 💰
@dialogue
Sara: Good morning, Ali. I have your statement for this month. | صباح الخير يا علي. معايا كشف حسابك للشهر ده.
Ali: Good morning, Sara. What is the balance due? | صباح الخير يا سارة. إيه الرصيد المستحق؟
Sara: The total amount is eighteen thousand pounds. Two invoices are overdue. | المبلغ الإجمالي ثمانية عشر ألف جنيه. فاتورتين متأخرين.
Ali: Which invoice numbers? | أنهي أرقام فواتير؟
Sara: Number one hundred and twelve, and number one hundred and fifteen. | رقم مية واتناشر، ورقم مية وخمستاشر.
Ali: Let me check my ledger. I see a mistake in invoice one hundred and twelve. | خليني أراجع دفتر الحسابات. شايف غلطة في فاتورة مية واتناشر.
Sara: What is wrong? | إيه الغلط؟
Ali: The unit price is wrong. It should be ten pounds, not twelve. | سعر الوحدة غلط. المفروض عشرة جنيه، مش اتناشر.
Sara: Let me calculate again. Yes, you are right. Please send a correction. | خليني أحسب تاني. أيوه، معاك حق. ابعت تصحيح من فضلك.
Ali: I will send a credit note too, for the damaged goods last week. | هبعت إشعار دائن كمان، عن البضاعة التالفة الأسبوع اللي فات.
Sara: Thank you. We will deduct it from the total. | شكرا. هنخصمه من الإجمالي.
Ali: Can you make a partial payment today? | تقدري تدفعي دفعة جزئية النهارده؟
Sara: Yes, ten thousand now, and the rest at the end of the month. | أيوه، عشرة آلاف دلوقتي، والباقي آخر الشهر.
Ali: Good. What are your payment terms? | كويس. إيه شروط الدفع عندكم؟
Sara: Thirty days from the invoice. I will send a reminder to the accountant. | تلاتين يوم من الفاتورة. هبعت تذكير للمحاسب.
Ali: Perfect. When the invoice is paid in full, please send a receipt. | تمام. لما الفاتورة تتدفع بالكامل، ابعتي إيصال.
Sara: Of course. | طبعا.
@dq
سارة معاها إيه؟ | كشف حساب ; عقد ; فاتورة جديدة
المبلغ الإجمالي كام؟ | ثمانية عشر ألف ; اتناشر ألف ; عشرة آلاف
كام فاتورة متأخرة؟ | اتنين ; واحدة ; تلاتة
الغلط كان في إيه؟ | سعر الوحدة ; الكمية ; التاريخ
السعر الصح كام؟ | عشرة جنيه ; اتناشر جنيه ; خمسة جنيه
علي هيبعت إيه عن البضاعة التالفة؟ | إشعار دائن ; فاتورة جديدة ; هدية
سارة هتدفع كام النهارده؟ | عشرة آلاف ; ثمانية عشر ألف ; خمسة آلاف
@grammar
title: الحسابات: due on / by و There is a mistake in ... و How much is ...?
= due on / by + تاريخ: The invoice is due on the first of the month. Please pay by Friday. (مستحقة يوم / ادفع قبل)
= There is a mistake in + اسم: There is a mistake in invoice one hundred and twelve. (فيه غلطة في)
= How much is + اسم؟ و What is + اسم؟: How much is the balance due? What is the total amount?
= It should be + رقم، not + رقم: It should be ten pounds, not twelve. (المفروض)
= We will + فعل (وعد): We will deduct it. I will send a correction. I will send a reminder.
= when + جملة، will + فعل: When the invoice is paid in full, please send a receipt.
ex: The invoice is due on the first of the month. | الفاتورة مستحقة أول الشهر.
ex: Please pay by Friday. | ادفع قبل يوم الجمعة.
ex: There is a mistake in the invoice. | فيه غلطة في الفاتورة.
ex: It should be ten pounds, not twelve. | المفروض عشرة جنيه، مش اتناشر.
ex: We will deduct it from the total. | هنخصمه من الإجمالي.
ex: How much is the balance due? | الرصيد المستحق كام؟
q: The invoice is due ___ the first of the month. | on ; in ; at
q: Please pay ___ Friday. (قبل) | by ; on ; since
q: There is a mistake ___ the invoice. | in ; on ; at
q: It should be ten pounds, ___ twelve. (مش) | not ; no ; don't
q: How ___ is the balance due? | much ; many ; long
q: What ___ the total amount? | is ; are ; do
q: We ___ deduct it from the total. (هنخصم) | will ; are ; do
q: I will ___ a correction. (أبعت) | send ; sends ; sending
q: Please ___ again. (احسب) | calculate ; calculation ; calculates
q: Let me check the ___. (دفتر الحسابات) | ledger ; reminder ; entry
q: Please send me the ___. (كشف الحساب) | statement ; sum ; record
q: What is the ___ due? (الرصيد) | balance ; revenue ; ledger
q: The invoice is ___. (متأخرة) | overdue ; due date ; paid
q: The ___ is ten thousand pounds. (غير المسدد) | outstanding ; reminder ; entry
q: The invoice is ___ in full. (مدفوعة) | paid ; pay ; paying
q: This is a ___ payment. (جزئية) | partial ; advance ; full
q: This is an ___ payment. (مقدمة) | advance ; partial ; late
q: Please send a credit ___. (إشعار) | note ; fee ; sum
q: The ___ date is the first of May. (الاستحقاق) | due ; late ; end
q: I will send a ___. (تذكير) | reminder ; record ; ledger
q: Please keep a ___ of all payments. (سجل) | record ; reminder ; fee
q: The ___ shows eight pounds. (قيد) | entry ; sum ; revenue
q: We will ___ ten percent. (نخصم) | deduct ; calculate ; pay off
q: The ___ of these numbers is fifty. (مجموع) | sum ; ledger ; record
q: There is a mistake in the ___. (العملية الحسابية) | calculation ; ledger ; reminder
q: This invoice needs a ___. (تصحيح) | correction ; calculation ; revenue
q: She works in ___. (مسك الدفاتر) | bookkeeping ; revenue ; ledger
q: There is a ___ for late payment. (غرامة تأخير) | late fee ; credit note ; statement
q: I want to ___ my debt. (أسدّد) | pay off ; calculate ; deduct
q: Good ___ flow is important. (التدفق النقدي) | cash ; due ; late
q: Our ___ is high this month. (الإيراد) | revenue ; ledger ; statement
q: What is the ___ price? (سعر الوحدة) | unit ; sum ; total
q: What are your payment ___? (شروط) | terms ; entry ; fee
q: I will pay at the ___ of the month. (آخر) | end ; due ; sum
q: Please ___ a payment today. (ادفع) | make ; makes ; making
q: What is the ___ number? (رقم الفاتورة) | invoice ; ledger ; sum
q: The total ___ is five thousand pounds. (المبلغ) | amount ; reminder ; entry
@sentences
I have your statement for this month. | معايا كشف حسابك للشهر ده.
What is the balance due? | إيه الرصيد المستحق؟
The total amount is eighteen thousand pounds. | المبلغ الإجمالي ثمانية عشر ألف جنيه.
Two invoices are overdue. | فاتورتين متأخرين.
What is the invoice number? | رقم الفاتورة كام؟
Let me check my ledger. | خليني أراجع دفتر الحسابات.
There is a mistake in the invoice. | فيه غلطة في الفاتورة.
The unit price is wrong. | سعر الوحدة غلط.
It should be ten pounds, not twelve. | المفروض عشرة جنيه، مش اتناشر.
Let me calculate again. | خليني أحسب تاني.
Please send a correction. | ابعت تصحيح من فضلك.
I will send a credit note too. | هبعت إشعار دائن كمان.
We will deduct it from the total. | هنخصمه من الإجمالي.
Can you make a partial payment today? | تقدر تدفع دفعة جزئية النهارده؟
Ten thousand now and the rest at the end of the month. | عشرة آلاف دلوقتي والباقي آخر الشهر.
What are your payment terms? | إيه شروط الدفع عندكم؟
The invoice is due on the first of the month. | الفاتورة مستحقة أول الشهر.
Please pay by Friday. | ادفع قبل يوم الجمعة.
I will send a reminder. | هبعت تذكير.
The invoice is paid in full. | الفاتورة اتدفعت بالكامل.
Please send a receipt. | ابعت إيصال من فضلك.
The outstanding amount is five thousand pounds. | المبلغ غير المسدد خمسة آلاف جنيه.
There is a late fee for overdue invoices. | فيه غرامة تأخير للفواتير المتأخرة.
Please keep a record of all payments. | احتفظ بسجل لكل الدفعات.
The sum of these numbers is fifty. | مجموع الأرقام دي خمسين.
Our revenue is high this month. | إيرادنا عالي الشهر ده.
Good cash flow is important. | التدفق النقدي الكويس مهم.
I work in bookkeeping. | أنا شغال في مسك الدفاتر.
I want to pay off my debt. | عايز أسدّد دينـي.
I will make an advance payment. | هعمل دفعة مقدمة.
@chat كشف الحساب
What is the balance due? | The total amount is eighteen thousand pounds. ; The total amount are eighteen thousand pounds. ; The total amounts is eighteen thousand pounds.
Are there overdue invoices? | Yes, two invoices are overdue. ; Yes, two invoices is overdue. ; Yes, two invoice are overdue.
Which invoice numbers? | Number one hundred and twelve. ; Number one hundred twelve and. ; Numbers one hundred and twelve.
Is there a mistake? | Yes, the unit price is wrong. ; Yes, the unit price are wrong. ; Yes, the unit prices is wrong.
What should it be? | It should be ten pounds, not twelve. ; It should is ten pounds, not twelve. ; It should be ten pounds, no twelve.
Please send a correction. | I will send it today. ; I will sends it today. ; I send will it today.
@chat الدفع
Can you make a partial payment? | Yes, ten thousand now. ; Yes, ten thousands now. ; Yes, ten thousand know.
When will you pay the rest? | At the end of the month. ; In the end of month. ; At the end the month.
What are your payment terms? | Thirty days from the invoice. ; Thirty day from the invoice. ; Thirty days since the invoice.
Is there a late fee? | Yes, for overdue invoices. ; Yes, to overdue invoices. ; Yes, for overdue invoice.
Please send a receipt. | Of course, when it is paid in full. ; Of course, when it paid in full. ; Of course, when it is pay in full.
Thank you. | You are welcome. ; You are welcomed. ; You welcome.
@chat حسابات الشركة
How is the cash flow? | It is good this month. ; It are good this month. ; It is goods this month.
How much is the revenue? | It is high this month. ; It are high this month. ; It is height this month.
Do you keep a record of all payments? | Yes, in the ledger. ; Yes, on the ledgers. ; Yes, in ledger the.
Who does the bookkeeping? | The accountant does. ; The accountant do. ; The accountants does.
Do you send reminders? | Yes, I will send one today. ; Yes, I will sends one today. ; Yes, I send will one today.
Good. | Thank you. ; Thanks you. ; Thank to you.
@pairs
due | dune
sum | sun
entry | enter
record | reward
fee | free
ledger | ladder
@mission
اكتب 5 جمل عن فاتورة أو حساب: The invoice is due on ... The total amount is ... There is a mistake in ... Please send a ... I will make a partial payment. واقراهم بصوت عالي.
`);
