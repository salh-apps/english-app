import { lv } from '../lv.js';

export default lv(53, 'البنك والفلوس', 'تفتح حساب وتحوّل فلوس وتسأل عن القرض والفايدة والرصيد', `
@words
spend | يصرف | 💸
loan | قرض | 🏦
interest | فايدة | 📈
transfer | يحوّل فلوس | 🔁
balance | رصيد | ⚖️
withdraw | يسحب | 🏧
dollar | دولار | 💵
euro | يورو | 💶
debt | دين | 📉
owe | مديون بـ | 🤝
income | دخل | 💰
expense | مصروف | 🧾
worth | قيمته | 💎
charge | رسوم / يحاسب | 🧮
PIN | الرقم السري | 🔢
form | استمارة | 📄
fill out | يملا استمارة | ✍️
secure | آمن | 🔒
rate | سعر / معدل | 📊
amount | مبلغ | 🔟
monthly | شهري | 📅
yearly | سنوي | 🗓️
percent | في المية | %
invest | يستثمر | 🌱
profit | ربح | 🤑
savings | مدخرات | 🐷
account number | رقم الحساب | #️⃣
receive | يستلم | 📥
cheque | شيك | 📝
installment | قسط | 🧩
@dialogue
Clerk: Good morning. How can I help you? | صباح الخير. أقدر أساعدك إزاي؟
Ali: I want to open a savings account. | عايز أفتح حساب توفير.
Clerk: Please fill out this form. I need your name and your phone number. | من فضلك املا الاستمارة دي. محتاج اسمك ورقم تليفونك.
Ali: Here you are. Is there a monthly charge? | اتفضل. فيه رسوم شهرية؟
Clerk: No, there is no charge. The interest is two percent a year. | لا، مفيش رسوم. الفايدة اتنين في المية في السنة.
Ali: That is good. Can I get a card? | ده كويس. ممكن آخد كارت؟
Clerk: Yes. You will receive it in a week, with your PIN. | أيوه. هتستلمه بعد أسبوع، ومعاه الرقم السري.
Ali: I also want to transfer money to my brother. | وكمان عايز أحوّل فلوس لأخويا.
Clerk: What is his account number? | رقم حسابه كام؟
Ali: Here it is. The amount is five thousand pounds. | ده هو. المبلغ خمسة آلاف جنيه.
Clerk: Done. Your balance is now twelve thousand pounds. | تمّ. رصيدك دلوقتي اتناشر ألف جنيه.
Ali: Can I withdraw some cash? | ممكن أسحب كاش؟
Clerk: Yes, but not more than two thousand pounds today. | أيوه، بس مش أكتر من ألفين جنيه النهارده.
Ali: What about a loan? How much is the installment? | وإيه رأيك في القرض؟ القسط كام؟
Clerk: It is about three thousand a month. | حوالي تلات آلاف في الشهر.
Ali: Thank you. I will think about it. | شكرا. هفكر فيه.
@dq
علي عايز يفتح إيه؟ | حساب توفير ; قرض ; كارت بس
الفايدة كام؟ | اتنين في المية في السنة ; خمسة في المية ; مفيش
هيستلم الكارت إمتى؟ | بعد أسبوع ; النهارده ; بعد شهر
علي هيحوّل لمين؟ | لأخوه ; لصاحبه ; للبنك
المبلغ كام؟ | خمسة آلاف جنيه ; ألفين جنيه ; اتناشر ألف جنيه
رصيده بعد التحويل كام؟ | اتناشر ألف جنيه ; خمسة آلاف ; ألفين
أقصى سحب النهارده كام؟ | ألفين جنيه ; خمسة آلاف ; ألف جنيه
@grammar
title: الفلوس: spend / pay و lend / borrow و owe
= spend money on + حاجة: I spend a lot of money on food. (بصرف على الأكل)
= pay for + حاجة: I pay for the card. وpay back معناها يرجّع: I will pay you back.
= lend لما "أنت تدّي سلفة" وborrow لما "أنت تاخد سلفة": I lend him money. He borrows money from me.
= owe معناها "مديون بـ": I owe him five hundred pounds. She owes the bank money.
= worth معناها "قيمته": This watch is worth a lot. This car is worth two hundred thousand pounds.
= monthly / yearly + اسم: a monthly charge / the yearly interest. وper month / a year.
ex: I spend a lot of money on food. | بصرف فلوس كتير على الأكل.
ex: I will pay you back. | هرجّعلك فلوسك.
ex: Can you lend me some money? | ممكن تسلّفني شوية فلوس؟
ex: He borrows money from me. | هو بيستلف مني فلوس.
ex: I owe him five hundred pounds. | أنا مديون له بخمسمية جنيه.
ex: This watch is worth a lot. | الساعة دي قيمتها كبيرة.
q: I ___ a lot of money on food. (بصرف) | spend ; spends ; spent
q: I spend money ___ clothes. | on ; for ; in
q: I will ___ you back. (هرجّع فلوسك) | pay ; paid ; paying
q: Can you ___ me some money? (تسلّفني) | lend ; borrow ; lent
q: Can I ___ your pen? (أستلف) | borrow ; lend ; owe
q: I ___ him five hundred pounds. (مديون) | owe ; lend ; spend
q: She ___ the bank money. (مديونة) | owes ; owe ; owing
q: This watch is ___ a lot. (قيمتها) | worth ; cost ; price
q: I want to ___ cash from the ATM. (أسحب) | withdraw ; deposit ; transfer
q: I want to ___ money to my brother. (أحوّل) | transfer ; borrow ; owe
q: What is your ___ number? (رقم الحساب) | account ; amount ; interest
q: What is the ___? (المبلغ) | amount ; income ; balance
q: What is my ___? (رصيدي) | balance ; loan ; form
q: There is a monthly ___. (رسوم) | charge ; rate ; PIN
q: Please fill ___ this form. (املا) | out ; on ; at
q: Write your ___ on the card. (الرقم السري) | PIN ; loan ; debt
q: The bank pays two ___ interest. (في المية) | percent ; amount ; rate
q: The ___ is two percent a year. (الفايدة) | interest ; installment ; form
q: I pay the ___ every month. (القسط) | installment ; profit ; euro
q: I want to take a ___ from the bank. (قرض) | loan ; debt ; profit
q: He has a lot of ___. (دين) | debt ; savings ; income
q: I have good ___ at the bank. (مدخرات) | savings ; debts ; loans
q: My ___ is five thousand pounds a month. (دخل) | income ; expense ; rate
q: The biggest ___ is rent. (مصروف) | expense ; income ; profit
q: The exchange ___ is very high today. (سعر) | rate ; amount ; form
q: One ___ is about fifty pounds. (دولار) | dollar ; euro ; percent
q: She wants to ___ in a small shop. (تستثمر) | invest ; spend ; owe
q: We made a ___ this year. (ربح) | profit ; debt ; loan
q: Is this app ___? (آمن) | secure ; worth ; yearly
q: You will ___ the card in a week. (تستلم) | receive ; transfer ; withdraw
q: This is a ___ plan. (سنوي) | yearly ; PIN ; secure
@sentences
I want to open a savings account. | عايز أفتح حساب توفير.
Please fill out this form. | من فضلك املا الاستمارة دي.
Is there a monthly charge? | فيه رسوم شهرية؟
The interest is two percent a year. | الفايدة اتنين في المية في السنة.
You will receive the card in a week. | هتستلم الكارت بعد أسبوع.
Write your PIN on a card. | اكتب الرقم السري على كارت.
I want to transfer money to my brother. | عايز أحوّل فلوس لأخويا.
What is his account number? | رقم حسابه كام؟
The amount is five thousand pounds. | المبلغ خمسة آلاف جنيه.
Your balance is twelve thousand pounds. | رصيدك اتناشر ألف جنيه.
Can I withdraw some cash? | ممكن أسحب كاش؟
How much is the installment? | القسط كام؟
The amount is big. | المبلغ كبير.
I want to take a loan from the bank. | عايز آخد قرض من البنك.
I spend a lot of money on food. | بصرف فلوس كتير على الأكل.
I will pay you back. | هرجّعلك فلوسك.
Can you lend me some money? | ممكن تسلّفني شوية فلوس؟
He borrows money from me. | هو بيستلف مني فلوس.
I owe him five hundred pounds. | أنا مديون له بخمسمية جنيه.
This watch is worth a lot. | الساعة دي قيمتها كبيرة.
The biggest expense is rent. | أكبر مصروف هو الإيجار.
My income is five thousand pounds a month. | دخلي خمسة آلاف جنيه في الشهر.
He has a lot of debt. | هو عليه ديون كتير.
She has good savings at the bank. | هي عندها مدخرات كويسة في البنك.
The exchange rate is high today. | سعر الصرف عالي النهارده.
One dollar is about fifty pounds. | الدولار بحوالي خمسين جنيه.
I will pay by cheque. | هدفع بشيك.
She wants to invest in a small shop. | هي عايزة تستثمر في محل صغير.
We made a profit this year. | حققنا ربح السنة دي.
Is this app secure? | التطبيق ده آمن؟
@chat في البنك
Good morning. How can I help you? | I want to open a savings account. ; I want open a savings account. ; I wants to open a savings account.
Please fill out this form. | Here you are. ; Here are you. ; Here you is.
Is there a monthly charge? | No, there is no charge. ; No, there are no charge. ; No, it is no charge.
What is the interest? | Two percent a year. ; Two percents a year. ; Two percent in a years.
Can I get a card? | Yes, you will receive it in a week. ; Yes, you will receives it in a week. ; Yes, you receive will it in a week.
Thank you very much. | You are welcome. ; You are welcomed. ; You welcome.
@chat تحويل وسحب
I want to transfer money. | What is the account number? ; What is account the number? ; What are the account number?
It is on this card. | How much is the amount? ; How much are the amount? ; How many is the amount?
Five thousand pounds. | Done. Your balance is twelve thousand. ; Done. Your balance are twelve thousand. ; Done. Your balances is twelve thousand.
Can I withdraw cash today? | Yes, but not more than two thousand. ; Yes, but no more than two thousand. ; Yes, but not more two thousand.
Is the ATM secure? | Yes, don't tell your PIN. ; Yes, doesn't tell your PIN. ; Yes, not tell your PIN.
Good idea. | Have a nice day. ; Has a nice day. ; Having a nice day.
@chat مع صاحبي
Can you lend me some money? | How much do you need? ; How much you need? ; How many do you need?
I need two thousand pounds. | I can lend you one thousand. ; I can lend you one thousands. ; I can lends you one thousand.
Thank you. I will pay you back. | When? ; When are? ; When will?
Next month, after my salary. | Yes. Don't forget. ; Yes. Doesn't forget. ; Yes. Not forget.
I owe you a lot. | You are my friend. ; You is my friend. ; You are friend my.
Thanks. I will not forget. | Good. See you soon. ; Good. See you soons. ; Goods. See you soon.
@pairs
loan | learn
lend | land
owe | ore
fee | fear
rate | late
bank | bunk
@mission
اكتب 5 جمل عن فلوسك (مش لازم تكون حقيقية): My income is ... I spend money on ... I want to save ... I owe ... واقراهم بصوت عالي.
`);
