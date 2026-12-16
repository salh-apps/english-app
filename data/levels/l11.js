import { lv } from '../lv.js';

export default lv(11, 'الأماكن في المدينة', 'تقول فين الأماكن في المدينة وتسأل عنها', `
@words
city | مدينة | 🏙️
town | بلد / بلدة | 🏘️
village | قرية | 🌾
place | مكان | 📍
shop | محل | 🏪
market | سوق | 🛒
supermarket | سوبرماركت | 🏬
bank | بنك | 🏦
hospital | مستشفى | 🏥
pharmacy | صيدلية | 💊
mosque | جامع | 🕌
park | حديقة | 🌳
restaurant | مطعم | 🍽️
hotel | فندق | 🏨
office | مكتب | 🏢
station | محطة | 🚉
airport | مطار | ✈️
building | عمارة / مبنى | 🏢
road | طريق | 🛣️
corner | ناصية / ركن | 📐
near | قريب | 📌 | far
far | بعيد | 🔭 | near
behind | ورا | 🔙
between | بين | ↔️
next to | جنب | 🤝
in front of | قدّام | ⬆️
opposite | قدّام (في الناحية التانية) | ↔️
people | ناس | 👥
visit | يزور | 🚪
know | يعرف | 🧠
@dialogue
Omar: Hello, Sara! Do you know this city? | أهلا يا سارة! تعرفي المدينة دي؟
Sara: Yes, I live here. What do you want? | أيوه، أنا عايشة هنا. عايز إيه؟
Omar: I want a bank. Is there a bank near here? | عايز بنك. فيه بنك قريب من هنا؟
Sara: Yes, the bank is next to the supermarket. | أيوه، البنك جنب السوبرماركت.
Omar: And where is the supermarket? | وفين السوبرماركت؟
Sara: It is in front of the station. | قدّام المحطة.
Omar: Is the station far? | المحطة بعيدة؟
Sara: No, it is not far. It is near the park. | لأ، مش بعيدة. قريبة من الحديقة.
Omar: Is there a pharmacy here? | فيه صيدلية هنا؟
Sara: Yes, the pharmacy is between the bank and the hotel. | أيوه، الصيدلية بين البنك والفندق.
Omar: Is the hospital near? | المستشفى قريبة؟
Sara: The hospital is behind the park. | المستشفى ورا الحديقة.
Omar: And the restaurant? | والمطعم؟
Sara: The restaurant is opposite the mosque, on the corner. | المطعم قدّام الجامع، على الناصية.
Omar: Thank you very much. This is a beautiful city. | شكرا جدا. دي مدينة جميلة.
Sara: Yes, and the people are nice. | أيوه، والناس لطاف.
Omar: Goodbye! | مع السلامة!
Sara: Goodbye! | مع السلامة!
@dq
عمر بيدور على إيه في الأول؟ | بنك ; صيدلية ; مطعم
البنك فين؟ | جنب السوبرماركت ; قدّام المحطة ; ورا الحديقة
السوبرماركت فين؟ | قدّام المحطة ; جنب البنك ; ورا المستشفى
المحطة بعيدة ولا قريبة؟ | قريبة من الحديقة ; بعيدة ; مش معروف
الصيدلية فين؟ | بين البنك والفندق ; جنب الجامع ; ورا الحديقة
المستشفى فين؟ | ورا الحديقة ; قدّام المطعم ; جنب البنك
المطعم فين؟ | قدّام الجامع على الناصية ; جنب المحطة ; بين البنك والفندق
@grammar
title: فين المكان: next to و behind و between
= Where is ...? بنسأل بيها عن المكان. والرد بيكون in أو on أو next to أو near.
= next to معناها "جنب". near معناها "قريب من". far معناها "بعيد". behind معناها "ورا". in front of معناها "قدّام". between ... and ... معناها "بين ... و ...". opposite معناها "قدّام من الناحية التانية".
= there is لواحد، وthere are لكتير: There is a bank. There are two banks.
= للسؤال: Is there a pharmacy here? والرد: Yes, there is. أو No, there is not.
= know معناها "يعرف": I know the bank. وفي he و she: She knows the city.
ex: Where is the bank? | فين البنك؟
ex: The bank is next to the shop. | البنك جنب المحل.
ex: The park is behind the school. | الحديقة ورا المدرسة.
ex: The hotel is between the bank and the market. | الفندق بين البنك والسوق.
ex: Is there a pharmacy here? | فيه صيدلية هنا؟
ex: I know this place. | أنا عارف المكان ده.
q: ___ is the bank? | Where ; Who ; How
q: The bank is ___ to the shop. (جنب) | next ; near ; behind
q: The hospital is ___ my house. (قريبة من) | near ; far ; between
q: The airport is ___. (بعيد) | far ; near ; next
q: The park is ___ the school. (ورا) | behind ; between ; near
q: The hotel is in ___ of the station. (قدّام) | front ; back ; next
q: The pharmacy is ___ the bank and the market. (بين) | between ; behind ; near
q: The restaurant is ___ the mosque. (قدّام من الناحية التانية) | opposite ; behind ; between
q: There ___ a park near my house. | is ; are ; am
q: There ___ many shops here. | are ; is ; am
q: ___ there a bank here? | Is ; Are ; Am
q: ___ there two hotels? | Are ; Is ; Am
q: Is there a pharmacy? — Yes, there ___. | is ; are ; am
q: Are there two banks? — Yes, there ___. | are ; is ; am
q: I ___ this place. (عارف) | know ; knows ; knowing
q: She ___ the city. | knows ; know ; knowing
q: Do you ___ the hotel? | know ; knows ; knowing
q: I don't ___ the bank. | know ; knows ; knowing
q: We ___ the market every week. (بنزور) | visit ; visits ; visiting
q: He ___ his family on Friday. | visits ; visit ; visiting
q: I live in a big ___. (مدينة) | city ; park ; road
q: My ___ is small. (قريتي) | village ; building ; station
q: The ___ is open. (السوبرماركت) | supermarket ; hospital ; hotel
q: The ___ is long. (الطريق) | road ; corner ; people
q: Many ___ are in the street. (ناس) | people ; person ; peoples
q: The pharmacy is on the ___. (الناصية) | corner ; road ; place
q: My office is in a big ___. (عمارة) | building ; village ; town
q: The doctor works in a ___. (مستشفى) | hospital ; pharmacy ; park
q: I buy medicine at the ___. (صيدلية) | pharmacy ; bank ; school
q: I need money. I go to the ___. | bank ; park ; mosque
@sentences
Where is the bank? | فين البنك؟
The bank is next to the shop. | البنك جنب المحل.
The hospital is near my house. | المستشفى قريبة من بيتي.
The airport is far. | المطار بعيد.
The park is behind the school. | الحديقة ورا المدرسة.
The hotel is in front of the station. | الفندق قدّام المحطة.
The pharmacy is between the bank and the market. | الصيدلية بين البنك والسوق.
The restaurant is opposite the mosque. | المطعم قدّام الجامع.
I live in a big city. | أنا عايش في مدينة كبيرة.
My village is small. | قريتي صغيرة.
This town is beautiful. | البلد دي حلوة.
There are many shops in the street. | فيه محلات كتير في الشارع.
There is a park near my house. | فيه حديقة قريبة من بيتي.
Is there a pharmacy here? | فيه صيدلية هنا؟
Yes, there is a pharmacy on the corner. | أيوه، فيه صيدلية على الناصية.
My office is in a big building. | مكتبي في عمارة كبيرة.
The road is long. | الطريق طويل.
I know this place. | أنا عارف المكان ده.
Do you know the hotel? | تعرف الفندق؟
I don't know the bank. | معرفش البنك.
We visit the market every week. | بنزور السوق كل أسبوع.
I visit my family on Friday. | بزور عيلتي يوم الجمعة.
Many people are in the street. | ناس كتير في الشارع.
The supermarket is open. | السوبرماركت مفتوح.
The station is not far. | المحطة مش بعيدة.
The school is near the park. | المدرسة قريبة من الحديقة.
The hospital is behind the bank. | المستشفى ورا البنك.
My house is between the school and the shop. | بيتي بين المدرسة والمحل.
I work in an office near the airport. | بشتغل في مكتب قريب من المطار.
The mosque is next to the market. | الجامع جنب السوق.
@chat بتسأل عن مكان
Hello! What do you want? | Where is the bank, please? ; Where are the bank, please? ; I am the bank, please.
The bank is next to the market. | Is it far? ; Is it far from? ; Am it far?
No, it is near. | Thank you. Is there a pharmacy here? ; Thank you. Are there a pharmacy here? ; Thank you. There pharmacy is here?
Yes, it is behind the bank. | Good, thank you very much. ; Good, thank I very much. ; Good, I am the bank.
Do you know the hospital? | Yes, I know it. ; Yes, I knows it. ; Yes, I am know.
It is opposite the park. | Thank you. Goodbye! ; Thank I. Goodbye! ; I am park. Goodbye!
@chat مدينتك
Where do you live? | I live in a big city. ; I lives in a big city. ; I am big city live.
Is it far from here? | Yes, it is far. ; Yes, it are far. ; Yes, I am far.
Are there many shops? | Yes, there are many shops. ; Yes, there is many shops. ; Yes, I am many.
Is there a park? | Yes, there is a park near my house. ; Yes, there are a park near my house. ; Yes, I am park.
Do you know a good restaurant? | Yes, it is opposite the mosque. ; Yes, it are opposite the mosque. ; Yes, I am restaurant.
Do you visit it every week? | Yes, I visit it on Friday. ; Yes, I visits it on Friday. ; Yes, I am Friday.
@chat حي صاحبك
Is your house near the station? | Yes, it is near. ; Yes, it are near. ; Yes, I am near.
Is your house in a building? | Yes, it is a big building. ; Yes, it are a big building. ; Yes, I am a building.
Is there a supermarket near your house? | Yes, there is a supermarket next to the bank. ; Yes, there are a supermarket next to bank. ; Yes, I am supermarket.
Where is your school? | My school is behind the park. ; My school are behind the park. ; I am school behind.
Is it far? | No, it is not far. ; No, it not far. ; No, I am far.
Do you know my village? | No, I don't know it. ; No, I doesn't know it. ; No, I am know village.
@pairs
bank | bang
park | bark
far | fur
shop | ship
road | load
place | plays
@mission
افتح خريطة (زي Google Maps) على منطقتك، واكتب 5 جمل بالإنجليزي عن أماكن حواليك: The bank is next to ... The park is behind ... وبعدين اقراهم بصوت عالي.
`);
