/* Electronics problems bank — loaded after banks.js, before main.js */
window.BANKS=window.BANKS||[];
window.BANKS.push({
"key": "prb",
"tab": "المسائل",
"theme": "prob",
"glyph": "Ω",
"kicker": "Problem Bank · Electronics",
"h1": "مسائل الإلكترونيات — خطوة بخطوة",
"en": "Electronics — 54 problems, every solution revealed one step at a time",
"src": "بنك الإلكترونيات (PDF، 28 صفحة) — قسم «3. Solve the following problems»",
"note": "كل مسألة هنا من الملف الأصلي زي ما هي، والحل بيظهر خطوة خطوة. الأشكال الجوهرية منقولة من الـPDF نفسه. فيه مسائل الورقة كاتبة فيها إجابة تقريبية، وده معلَّم بـ⚠ جنب المسألة. زر الصوت بيشغّل شرح المسألة بالعامية.",
"parts": [
{
"k": "power",
"label": "القدرة والتيار المتردد",
"n": 11
},
{
"k": "res",
"label": "مقاومات وتوالي وتوازي",
"n": 20
},
{
"k": "net",
"label": "نظريات الشبكة",
"n": 8
},
{
"k": "ac",
"label": "حث وسعة وممانعة",
"n": 15
}
],
"items": [
{
"id": "p1",
"part": "power",
"n": 1,
"q": "Find the frequency and the RMS voltage value for a waveform that has a 50 V peak and a time per cycle of 0.25 seconds.",
"ans": "f = 4 Hz، V<sub>rms</sub> = 35.36 V",
"audio": "assets/audio/prb-01.mp3",
"steps": [
{
"t": "التردد من زمن الدورة",
"l": [
"T = 0.25 s",
"f = 1 / T = 1 / 0.25 = 4 Hz"
]
},
{
"t": "القيمة الفعالة RMS",
"l": [
"V<sub>rms</sub> = V<sub>peak</sub> / √2 = 0.707 × V<sub>peak</sub>",
"V<sub>rms</sub> = 0.707 × 50 = 35.36 V"
]
}
],
"say": "المسألة الأولى: موجة قمتها خمسين فولت، وزمن الدورة ربع ثانية. التردد يساوي واحد على زمن الدورة، يعني واحد على ربع، بأربعة هرتز. والقيمة الفعالة تساوي القمة على جذر اثنين، يعني خمسين على واحد فاصلة أربعة واحد، بتساوي خمسة وتلاتين فاصلة ستة وتلاتين فولت.",
"kind": "steps"
},
{
"id": "p2",
"part": "power",
"n": 2,
"q": "A relay causes a breaker to operate to clear a line fault after 25 cycles. How long does the fault current exist before the breaker opens, assuming the system is operating at 60 Hz?",
"ans": "t = 0.4 s",
"audio": "assets/audio/prb-02.mp3",
"steps": [
{
"t": "الزمن = عدد الدورات × زمن الدورة",
"l": [
"T = 1 / f = 1 / 60 = 0.0167 s",
"t = 25 × T = 25 × 0.0167 = 0.4167 s ≈ 0.4 s"
]
}
],
"say": "المسألة التانية: القاطع بيفتح بعد خمسة وعشرين دورة، والتردد ستين هرتز. زمن الدورة واحد على ستين، يعني واحد فاصلة ستة سبعة مللي ثانية. نضرب في خمسة وعشرين دورة، يطلع حوالي صفر فاصلة أربعة ثانية.",
"kind": "steps"
},
{
"id": "p3",
"part": "power",
"n": 3,
"q": "A stereo receiver applies a peak AC voltage of 34 volts to a speaker that behaves approximately as if it had a resistance of 8.0 ohms. Determine the (a) rms voltage, (b) rms current and (c) average power for this circuit.",
"ans": "V<sub>rms</sub> = 24 V، I<sub>rms</sub> = 3 A، P = 72 W",
"audio": "assets/audio/prb-03.mp3",
"steps": [
{
"t": "(a) القيمة الفعالة للجهد",
"l": [
"V<sub>rms</sub> = 0.707 × 34 = 24 V"
]
},
{
"t": "(b) القيمة الفعالة للتيار",
"l": [
"I<sub>rms</sub> = V<sub>rms</sub> / R = 24 / 8 = 3 A"
]
},
{
"t": "(c) القدرة المتوسطة",
"l": [
"P = V<sub>rms</sub> × I<sub>rms</sub> = 24 × 3 = 72 W",
"أو P = I<sub>rms</sub><sup>2</sup> R = 9 × 8 = 72 W"
]
}
],
"say": "المسألة التالتة: جهد قمته أربعة وتلاتين فولت على مقاومة ثمانية أوم. أول حاجة القيمة الفعالة للجهد: صفر فاصلة سبعة صفر سبعة في أربعة وتلاتين، بأربعة وعشرين فولت. التيار الفعال: أربعة وعشرين على تمانية، بتلاتة أمبير. والقدرة المتوسطة: الجهد في التيار، أربعة وعشرين في تلاتة، باثنين وسبعين وات.",
"kind": "steps"
},
{
"id": "p4",
"part": "power",
"n": 4,
"q": "What is the power delivered to an iron that has a resistance of 24 ohms and is plugged into a 120 volt outlet?",
"ans": "P = 600 W",
"audio": "assets/audio/prb-04.mp3",
"steps": [
{
"t": "قانون القدرة",
"l": [
"P = V<sup>2</sup> / R",
"P = 120<sup>2</sup> / 24 = 14400 / 24 = 600 W"
]
}
],
"say": "المسألة الرابعة: مكواة مقاومتها أربعة وعشرين أوم على مصدر مية وعشرين فولت. القدرة تساوي الجهد تربيع على المقاومة، يعني مية وعشرين تربيع على أربعة وعشرين، تساوي ستمية وات.",
"kind": "steps"
},
{
"id": "p5",
"part": "power",
"n": 5,
"q": "What is the energy consumed by a 100 watt light bulb in 5 hours?",
"ans": "E = 1,800,000 J = 0.5 kWh",
"audio": "assets/audio/prb-05.mp3",
"steps": [
{
"t": "الطاقة = القدرة × الزمن",
"l": [
"E = P × t = 100 × 5 = 500 Wh = 0.5 kWh"
]
},
{
"t": "بالجول",
"l": [
"t = 5 × 3600 = 18000 s",
"E = 100 × 18000 = 1,800,000 J"
]
}
],
"say": "المسألة الخامسة: لمبة مية وات شغالة خمس ساعات. الطاقة تساوي القدرة في الزمن، مية في خمسة، بخمسمية وات ساعة، يعني نص كيلو وات ساعة. وبالجول: نحول الزمن لثواني، خمس ساعات في ستين في ستين، وبعدين نضرب في المية، يطلع مليون وتمنميت ألف جول.",
"kind": "steps"
},
{
"id": "p6",
"part": "power",
"n": 6,
"q": "If you used an average power of 1440 watts for 30 days (a) what would your energy consumption be and (b) at a cost of $0.12 per kWh what would your monthly bill be?",
"ans": "E = 1036.8 kWh، الفاتورة = $124.416",
"audio": "assets/audio/prb-06.mp3",
"steps": [
{
"t": "(a) الاستهلاك الشهري",
"l": [
"t = 30 × 24 = 720 h",
"E = P × t = 1440 × 720 = 1,036,800 Wh = 1036.8 kWh"
]
},
{
"t": "(b) الفاتورة",
"l": [
"Cost = E × price = 1036.8 × 0.12 = $124.416"
]
}
],
"say": "المسألة السادسة: قدرة متوسطة ألف وأربعمية وأربعين وات لمدة تلاتين يوم. الزمن بال ساعات: تلاتين في أربعة وعشرين، بسبعمية وعشرين ساعة. الاستهلاك: ألف وأربعمية وأربعين في سبعمية وعشرين، بمليون وستة وتلاتين ألف وتمنميت وات ساعة، يعني ألف وستة وتلاتين فاصلة تمانية كيلو وات ساعة. نضرب في صفر فاصلة اتناشر دولار، تطلع الفاتورة مية وأربعة وعشرين دولار وأربعمية وستاشر سنت.",
"kind": "steps"
},
{
"id": "p7",
"part": "power",
"n": 7,
"q": "Vs = 15 V and R1 = 680 Ω, R2 = 820 Ω and R3 = 1 kΩ in series connection. Find I(t) and draw the circuit.",
"ans": "R<sub>T</sub> = 2.5 kΩ، I = 6 mA",
"audio": "assets/audio/prb-07.mp3",
"steps": [
{
"t": "المقاومة الكلية (توالي)",
"l": [
"R<sub>T</sub> = R<sub>1</sub> + R<sub>2</sub> + R<sub>3</sub>",
"R<sub>T</sub> = 680 + 820 + 1000 = 2500 Ω = 2.5 kΩ"
]
},
{
"t": "التيار (قانون أوم)",
"l": [
"I = V<sub>s</sub> / R<sub>T</sub> = 15 / 2500 = 0.006 A = 6 mA"
]
}
],
"say": "المسألة السابعة: تلات مقاومات على التوالي، ستمنميت وتمنميت وعشرين وألف أوم، على مصدر خمستاشر فولت. في التوالي بنجمع المقاومات: ألفين وخمسمية أوم. والتيار يساوي الجهد على المقاومة الكلية: خمستاشر على ألفين وخمسمية، بستة مللي أمبير.",
"kind": "steps"
},
{
"id": "p8",
"part": "power",
"n": 8,
"q": "Vs = 15 V and R1 = 680 Ω, R2 = 820 Ω and R3 = 1 kΩ in parallel connection. Find I(t) and draw the circuit.",
"ans": "R<sub>T</sub> ≈ 271 Ω، I ≈ 55 mA",
"audio": "assets/audio/prb-08.mp3",
"steps": [
{
"t": "المقاومة الكلية (توازي)",
"l": [
"1/R<sub>T</sub> = 1/680 + 1/820 + 1/1000",
"1/R<sub>T</sub> = 0.00147 + 0.00122 + 0.001 = 0.00369 S",
"R<sub>T</sub> = 1 / 0.00369 = 271 Ω"
]
},
{
"t": "التيار",
"l": [
"I = V<sub>s</sub> / R<sub>T</sub> = 15 / 271 = 0.0553 A ≈ 55 mA"
]
}
],
"flag": "الورقة كاتبة 0.05 A. الحساب الدقيق: 1/R<sub>T</sub> = 1/680 + 1/820 + 1/1000 = 0.00369، يعني R<sub>T</sub> ≈ 271 Ω و I ≈ 0.055 A (الفرق تقريب في الورقة).",
"say": "المسألة التامنة: نفس المقاومات بس على التوازي. في التوازي بنجمع المقلوبات: واحد على ستمنميت زائد واحد على تمنميت وعشرين زائد واحد على ألف، يساوي صفر فاصلة صفر صفر تلاتة تسعة. يعني المقاومة الكلية حوالي مية وواحد وسبعين أوم. والتيار خمستاشر على مية وواحد وسبعين، حوالي خمسة وخمسين مللي أمبير.",
"kind": "steps"
},
{
"id": "p9",
"part": "power",
"n": 9,
"q": "Vs = 10 V connected to R1 = 820 Ω in series, and R1 is connected to R2 = 680 Ω and R3 = 680 Ω, since R2 and R3 are connected in parallel. Find R(t), I(t) and I1, I2 and draw the circuit.",
"ans": "R<sub>T</sub> = 1160 Ω، I = 8.6 mA، I<sub>2</sub> = I<sub>3</sub> = 4.3 mA",
"audio": "assets/audio/prb-09.mp3",
"steps": [
{
"t": "توازي R2 و R3",
"l": [
"R<sub>23</sub> = (R<sub>2</sub> × R<sub>3</sub>) / (R<sub>2</sub> + R<sub>3</sub>)",
"R<sub>23</sub> = (680 × 680) / (680 + 680) = 340 Ω"
]
},
{
"t": "المقاومة الكلية",
"l": [
"R<sub>T</sub> = R<sub>1</sub> + R<sub>23</sub> = 820 + 340 = 1160 Ω"
]
},
{
"t": "التيار الكلي وتوزيعه",
"l": [
"I = V<sub>s</sub> / R<sub>T</sub> = 10 / 1160 = 0.0086 A",
"I<sub>1</sub> = I = 8.6 mA (كل التيار بيمر في R<sub>1</sub>)",
"I<sub>2</sub> = I<sub>3</sub> = I / 2 = 0.0043 A = 4.3 mA"
]
}
],
"say": "المسألة التاسعة: عشرة فولت على مقاومة تمنميت وعشرين على التوالي، وبعدها مقاومتين ستمنميت وتمنميت وعشرين على التوازي. الأول نحسب التوازي: ستة تمانية في ستة تمانية على مجموعهم، بتمنميت وأربعين أوم. المقاومة الكلية: تمنميت وعشرين زائد تمنميت وأربعين، بألف ومية وستين أوم. التيار الكلي عشرة على ألف ومية وستين، بتمانية فاصلة ستة مللي أمبير. وبما إن المقاومتين متساويتين، التيار بيتقسم بالتساوي: أربعة فاصلة تلاتة مللي لكل واحدة.",
"kind": "steps"
},
{
"id": "p10",
"part": "power",
"n": 10,
"q": "Vs = 15 V connected in series with R1 = 820 Ω which is connected in series with R2 = 680 Ω. Find V1 and V2, and draw the circuit.",
"ans": "V<sub>1</sub> = 8.2 V، V<sub>2</sub> = 6.8 V",
"audio": "assets/audio/prb-10.mp3",
"steps": [
{
"t": "المقاومة الكلية والتيار",
"l": [
"R<sub>T</sub> = 820 + 680 = 1500 Ω",
"I = 15 / 1500 = 0.01 A"
]
},
{
"t": "الجهد على كل مقاومة",
"l": [
"V<sub>1</sub> = I R<sub>1</sub> = 0.01 × 820 = 8.2 V",
"V<sub>2</sub> = I R<sub>2</sub> = 0.01 × 680 = 6.8 V",
"التحقق: 8.2 + 6.8 = 15 V ✓"
]
}
],
"say": "المسألة العاشرة: مقاومتين على التوالي، تمنميت وعشرين وستمنميت وعشرين، على خمستاشر فولت. المقاومة الكلية ألف وخمسمية أوم، والتيار عشرة مللي أمبير. الجهد على كل مقاومة بتيار في مقاومتها: تمنية فاصلة اتنين وستة فاصلة تمانية، ومجموعهم خمستاشر فولت، صح.",
"kind": "steps"
},
{
"id": "p11",
"part": "power",
"n": 11,
"q": "An AC circuit is supplied by a 120 volt source and contains a resistance of 20 ohms. If this is a purely resistive circuit, what is the energy consumed in 10 hours?",
"ans": "E = 25,920,000 J = 7.2 kWh",
"audio": "assets/audio/prb-11.mp3",
"steps": [
{
"t": "القدرة",
"l": [
"P = V<sup>2</sup> / R = 120<sup>2</sup> / 20 = 14400 / 20 = 720 W"
]
},
{
"t": "الطاقة في 10 ساعات",
"l": [
"t = 10 × 3600 = 36,000 s",
"E = P × t = 720 × 36,000 = 25,920,000 J",
"= 7.2 kWh"
]
}
],
"say": "المسألة الحداشر: دايرة مقاومية بحتة، مية وعشرين فولت على عشرين أوم. القدرة مية وعشرين تربيع على عشرين، بسبعمية وعشرين وات. الطاقة في عشر ساعات: نحول الزمن لستة وتلاتين ألف ثانية، ونضرب في سبعمية وعشرين، تطلع خمسة وعشرين مليون وتسعمية وعشرين ألف جول، يعني سبعة فاصلة اتنين كيلو وات ساعة.",
"kind": "steps"
},
{
"id": "p12",
"part": "res",
"n": 12,
"q": "Find R total in the circuit if all R are equal = 3 Ω.",
"ans": "R<sub>T</sub> = 4.875 Ω ≈ 4.7 Ω",
"figs": [
"assets/figs/prb-12.jpg"
],
"audio": "assets/audio/prb-12.mp3",
"steps": [
{
"t": "نبدأ من أقصى اليمين: R5 و R6 على التوالي",
"l": [
"R<sub>56</sub> = R<sub>5</sub> + R<sub>6</sub> = 3 + 3 = 6 Ω"
]
},
{
"t": "الـ 6 Ω دي على التوازي مع R4",
"l": [
"R<sub>456</sub> = (6 × 3) / (6 + 3) = 18 / 9 = 2 Ω"
]
},
{
"t": "نضيف R3 على التوالي",
"l": [
"R<sub>3456</sub> = R<sub>3</sub> + 2 = 3 + 2 = 5 Ω"
]
},
{
"t": "الـ 5 Ω دي على التوازي مع R2",
"l": [
"R<sub>B</sub> = (5 × 3) / (5 + 3) = 15 / 8 = 1.875 Ω"
]
},
{
"t": "وأخيرًا R1 على التوالي",
"l": [
"R<sub>T</sub> = R<sub>1</sub> + R<sub>B</sub> = 3 + 1.875 = 4.875 Ω"
]
}
],
"flag": "الورقة كاتبة 4.7 Ω. الحساب من الرسم بالظبط بيطلع 4.875 Ω، والفرق تقريب في الورقة.",
"say": "المسألة الاتناشر: كل المقاومات تلاتة أوم، والمطلوب المقاومة الكلية. بنبدأ من أقصى اليمين: خمسة وستة على التوالي، ستة أوم. دي على التوازي مع أربعة، تبقى اتنين أوم. نضيف تلاتة على التوالي، خمسة أوم. دي على التوازي مع اتنين، واحد فاصلة تمنية سبعة خمسة. نضيف واحد على التوالي، تطلع أربعة فاصلة تمنية سبعة خمسة أوم.",
"kind": "steps"
},
{
"id": "p13",
"part": "res",
"n": 13,
"q": "Find R total in the circuit if all R are equal = 3 Ω.",
"ans": "R<sub>T</sub> = 3 Ω",
"figs": [
"assets/figs/prb-13.jpg"
],
"audio": "assets/audio/prb-13.mp3",
"steps": [
{
"t": "فرعين على التوازي، كل فرع مقاومتين على التوالي",
"l": [
"الفرع الشمال: R<sub>1</sub> + R<sub>2</sub> = 3 + 3 = 6 Ω",
"الفرع اليمين: R<sub>3</sub> + R<sub>4</sub> = 3 + 3 = 6 Ω"
]
},
{
"t": "الفرعين على التوازي",
"l": [
"R<sub>T</sub> = (6 × 6) / (6 + 6) = 36 / 12 = 3 Ω"
]
}
],
"say": "المسألة التلاتاشر: دايرة فيها فرعين على التوازي، وكل فرع مقاومتين على التوالي. كل فرع ستة أوم. ستة على التوازي مع ستة، تلاتة أوم.",
"kind": "steps"
},
{
"id": "p14",
"part": "res",
"n": 14,
"q": "Find the voltage needed so that a current of 10 A will flow through the series circuit shown in Fig. 1.a.",
"ans": "V<sub>T</sub> = 100 V",
"figs": [
"assets/figs/prb-14.jpg"
],
"audio": "assets/audio/prb-14.mp3",
"steps": [
{
"t": "المقاومة الكلية",
"l": [
"R<sub>T</sub> = R<sub>1</sub> + R<sub>2</sub> + R<sub>3</sub> = 2 + 3 + 5 = 10 Ω"
]
},
{
"t": "الجهد المطلوب (قانون أوم)",
"l": [
"V<sub>T</sub> = I R<sub>T</sub> = 10 × 10 = 100 V"
]
}
],
"say": "المسألة الأربعتاشر: عايزين تيار عشرة أمبير يعدي في دايرة توالي مقاوماتها اتنين وتلاتة وخمسة أوم. الأول نجمع: المقاومة الكلية عشرة أوم. الجهد المطلوب تيار في مقاومة، عشرة في عشرة، بمية فولت.",
"kind": "steps"
},
{
"id": "p15",
"part": "res",
"n": 15,
"q": "Find the voltage across each resistor in the circuit of Fig. 1.a. Show that the sum of the voltage drops equals the applied voltage of 100 V.",
"ans": "V<sub>1</sub> = 20 V، V<sub>2</sub> = 30 V، V<sub>3</sub> = 50 V، والمجموع 100 V",
"figs": [
"assets/figs/prb-14.jpg"
],
"audio": "assets/audio/prb-15.mp3",
"steps": [
{
"t": "الجهد على كل مقاومة (I = 10 A)",
"l": [
"V<sub>1</sub> = I R<sub>1</sub> = 10 × 2 = 20 V",
"V<sub>2</sub> = I R<sub>2</sub> = 10 × 3 = 30 V",
"V<sub>3</sub> = I R<sub>3</sub> = 10 × 5 = 50 V"
]
},
{
"t": "التحقق: مجموع الهبوطات = الجهد المؤثر",
"l": [
"V<sub>1</sub> + V<sub>2</sub> + V<sub>3</sub> = V<sub>T</sub>",
"20 + 30 + 50 = 100 V ✓"
]
}
],
"note": "علامات + و − جنب المقاومات بتدل على اتجاه هبوط الجهد، مش على اتجاه التيار.",
"say": "المسألة الخمستاشر: نفس الدايرة، والتيار عشرة أمبير. الجهد على كل مقاومة تيار في مقاومتها: عشرين وتلاتين وخمسين فولت. ومجموعهم مية فولت، يعني مساوي للجهد المؤثر، وده التحقق.",
"kind": "steps"
},
{
"id": "p16",
"part": "res",
"n": 16,
"q": "What is the total resistance of three 20 Ω resistors connected in series?",
"ans": "R<sub>T</sub> = 60 Ω",
"audio": "assets/audio/prb-16.mp3",
"steps": [
{
"t": "توالي = جمع مباشر",
"l": [
"R<sub>T</sub> = 20 + 20 + 20 = 60 Ω"
]
}
],
"say": "المسألة الستاشر: تلات مقاومات عشرين أوم على التوالي. في التوالي بنجمع على طول، ستين أوم.",
"kind": "steps"
},
{
"id": "p17",
"part": "res",
"n": 17,
"q": "A 3 Ω, a 5 Ω and a 4 Ω resistor are connected in series across a battery. The voltage drop across the 3 Ω resistor is 6 V. What is the battery voltage?",
"ans": "V<sub>T</sub> = 24 V",
"audio": "assets/audio/prb-17.mp3",
"steps": [
{
"t": "التيار من المقاومة المعلومة",
"l": [
"I = V<sub>1</sub> / R<sub>1</sub> = 6 / 3 = 2 A"
]
},
{
"t": "المقاومة الكلية ثم الجهد",
"l": [
"R<sub>T</sub> = 3 + 5 + 4 = 12 Ω",
"V<sub>T</sub> = I R<sub>T</sub> = 2 × 12 = 24 V"
]
}
],
"say": "المسألة السبعتاشر: تلات مقاومات توالي، تلاتة وخمسة وأربعة أوم، والجهد على التلاتة ستة فولت. التيار ستة على تلاتة، باتنين أمبير. المقاومة الكلية اتناشر أوم، والجهد الكلي اتنين في اتناشر، بأربعة وعشرين فولت.",
"kind": "steps"
},
{
"id": "p18",
"part": "res",
"n": 18,
"q": "If three resistors are connected in series across a 12 V battery and the voltage drop across one resistor is 3 V and the voltage drop across the second resistor is 7 V, what is the voltage drop across the third resistor?",
"ans": "V<sub>3</sub> = 2 V",
"audio": "assets/audio/prb-18.mp3",
"steps": [
{
"t": "مجموع الهبوطات = جهد المصدر",
"l": [
"V<sub>T</sub> = V<sub>1</sub> + V<sub>2</sub> + V<sub>3</sub>",
"12 = 3 + 7 + V<sub>3</sub>",
"V<sub>3</sub> = 12 − 10 = 2 V"
]
}
],
"say": "المسألة التمنتاشر: تلات مقاومات على التوالي على بطارية اتناشر فولت، والهبوط على الأولى تلاتة وعلى التانية سبعة. مجموع الهبوطات لازم يساوي المصدر، يعني التالتة اتناشر ناقص عشرة، باتنين فولت.",
"kind": "steps"
},
{
"id": "p19",
"part": "res",
"n": 19,
"q": "A lamp using 10 V, a 10 Ω resistor drawing 4 A, and a 24 V motor are connected in series. Find the total voltage and the total resistance.",
"ans": "V<sub>T</sub> = 74 V، R<sub>T</sub> = 18.5 Ω",
"audio": "assets/audio/prb-19.mp3",
"steps": [
{
"t": "التيار واحد في التوالي",
"l": [
"I = 4 A (التيار اللي في المقاومة هو نفس تيار الدايرة)"
]
},
{
"t": "الجهد الكلي = مجموع الجهود",
"l": [
"V<sub>T</sub> = 10 + (4 × 10) + 24 = 10 + 40 + 24 = 74 V"
]
},
{
"t": "المقاومة الكلية",
"l": [
"R<sub>T</sub> = V<sub>T</sub> / I = 74 / 4 = 18.5 Ω"
]
}
],
"say": "المسألة التسعتاشر: لمبة عشرة فولت، ومقاومة عشرة أوم بيعدي فيها أربعة أمبير، وموتور أربعة وعشرين فولت، كلهم على التوالي. التيار واحد في الكل، أربعة أمبير. الجهد الكلي مجموع الجهود: عشرة زائد أربعين زائد أربعة وعشرين، بأربعة وسبعين فولت. والمقاومة الكلية أربعة وسبعين على أربعة، بتمنتاشر فاصلة خمسة أوم.",
"kind": "steps"
},
{
"id": "p20",
"part": "res",
"n": 20,
"q": "Find I, V1, V2, P2 and R2 in the circuit shown.",
"ans": "I = 4 A، V<sub>1</sub> = 20 V، V<sub>2</sub> = 100 V، P<sub>2</sub> = 400 W، R<sub>2</sub> = 25 Ω",
"figs": [
"assets/figs/prb-20.jpg"
],
"audio": "assets/audio/prb-20.mp3",
"steps": [
{
"t": "الخطوة 1: التيار من قانون القدرة",
"l": [
"P<sub>1</sub> = I<sub>1</sub><sup>2</sup> R<sub>1</sub>",
"I<sub>1</sub><sup>2</sup> = P<sub>1</sub> / R<sub>1</sub> = 80 / 5 = 16",
"I<sub>1</sub> = 4 A، وفي التوالي I = I<sub>1</sub> = 4 A"
]
},
{
"t": "الخطوة 2: الجهد على كل مقاومة",
"l": [
"V<sub>1</sub> = I R<sub>1</sub> = 4 × 5 = 20 V",
"V<sub>2</sub> = V<sub>T</sub> − V<sub>1</sub> = 120 − 20 = 100 V"
]
},
{
"t": "الخطوة 3: قدرة ومقاومة R2",
"l": [
"P<sub>2</sub> = V<sub>2</sub> I = 100 × 4 = 400 W",
"R<sub>2</sub> = V<sub>2</sub> / I = 100 / 4 = 25 Ω"
]
}
],
"say": "المسألة العشرين: دايرة توالي، المصدر مية وعشرين فولت، ومقاومة واحد خمسة أوم وقدرتها تمنين وات، والمقاومة التانية مجهولة. من قانون القدرة: التيار تربيع يساوي القدرة على المقاومة، تمنين على خمسة، ستاشر، يعني التيار أربعة أمبير. الجهد على الأولى أربعة في خمسة، عشرين فولت. والتانية مية وعشرين ناقص عشرين، بمية فولت. قدرة التانية مية في أربعة، بأربعمية وات، ومقاومتها مية على أربعة، بخمسة وعشرين أوم.",
"kind": "steps"
},
{
"id": "p21",
"part": "res",
"n": 21,
"q": "Two branches R1 and R2 across a 110 V power line draw a total line current of 20 A. Branch R1 takes 12 A. What is the current I2 in branch R2?",
"ans": "I<sub>2</sub> = 8 A",
"figs": [
"assets/figs/prb-21.jpg"
],
"audio": "assets/audio/prb-21.mp3",
"steps": [
{
"t": "قانون كيرشوف للتيار عند العقدة",
"l": [
"I<sub>T</sub> = I<sub>1</sub> + I<sub>2</sub>",
"I<sub>2</sub> = I<sub>T</sub> − I<sub>1</sub> = 20 − 12 = 8 A"
]
}
],
"say": "المسألة الواحد وعشرين: خط مية وعشرة فولت، فرعين، التيار الكلي عشرين أمبير والفرع الأول واخد اتناشر. الفرع التاني عشرين ناقص اتناشر، بتمانية أمبير.",
"kind": "steps"
},
{
"id": "p22",
"part": "res",
"n": 22,
"q": "A parallel circuit consists of a coffee maker, a toaster, and a frying pan plugged into a kitchen appliance circuit on a 120 V line. What currents will flow in each branch of the circuit and what is the total current drawn by all the appliances?",
"ans": "I<sub>T</sub> = 26 A",
"figs": [
"assets/figs/prb-22.jpg"
],
"audio": "assets/audio/prb-22.mp3",
"steps": [
{
"t": "تيار كل فرع (الجهد واحد على الكل)",
"l": [
"I<sub>1</sub> = V / R<sub>1</sub> = 120 / 15 = 8 A",
"I<sub>2</sub> = V / R<sub>2</sub> = 120 / 15 = 8 A",
"I<sub>3</sub> = V / R<sub>3</sub> = 120 / 12 = 10 A"
]
},
{
"t": "التيار الكلي",
"l": [
"I<sub>T</sub> = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub> = 8 + 8 + 10 = 26 A"
]
}
],
"say": "المسألة الاتنين وعشرين: تلات أجهزة على التوازي على خط مية وعشرين فولت، مقاوماتهم خمستاشر وخمستاشر واتناشر أوم. الجهد واحد على الكل، فكل تيار جهده على مقاومته: تمانية وتمانية وعشرة أمبير. والمجموع ستة وعشرين أمبير.",
"kind": "steps"
},
{
"id": "p23",
"part": "res",
"n": 23,
"q": "Find the total resistance of a 2 Ω, a 4 Ω, and an 8 Ω resistor in parallel.",
"ans": "R<sub>T</sub> = 8/7 = 1.14 Ω",
"figs": [
"assets/figs/prb-23.jpg"
],
"audio": "assets/audio/prb-23.mp3",
"steps": [
{
"t": "نكتب قانون التوازي للتلات مقاومات",
"l": [
"1/R<sub>T</sub> = 1/R<sub>1</sub> + 1/R<sub>2</sub> + 1/R<sub>3</sub>",
"1/R<sub>T</sub> = 1/2 + 1/4 + 1/8 = 4/8 + 2/8 + 1/8 = 7/8"
]
},
{
"t": "نقلب الطرفين",
"l": [
"R<sub>T</sub> = 8/7 = 1.14 Ω"
]
}
],
"say": "المسألة التلاتة وعشرين: تلات مقاومات على التوازي، اتنين وأربعة وتمانية أوم. بنجمع المقلوبات بتوحيد المقام تمنية: أربعة على تمنية زائد اتنين على تمنية زائد واحد على تمنية، سبعة على تمنية. نقلب، تطلع تمنية على سبعة، يعني واحد فاصلة أربعتاشر أوم.",
"kind": "steps"
},
{
"id": "p24",
"part": "res",
"n": 24,
"q": "Find the total resistance of a 6 Ω and an 18 Ω resistor in parallel. Given are R1 = 6 Ω and R2 = 18 Ω.",
"ans": "R<sub>T</sub> = 4.5 Ω",
"audio": "assets/audio/prb-24.mp3",
"steps": [
{
"t": "قانون مقاومتين على التوازي",
"l": [
"R<sub>T</sub> = (R<sub>1</sub> R<sub>2</sub>) / (R<sub>1</sub> + R<sub>2</sub>)",
"R<sub>T</sub> = (6 × 18) / (6 + 18) = 108 / 24 = 4.5 Ω"
]
}
],
"say": "المسألة الأربعة وعشرين: ستة أوم وتمنتاشر أوم على التوازي. حاصل الضرب على المجموع: ستة في تمنتاشر، مية وتمانية، على أربعة وعشرين، بأربعة فاصلة خمسة أوم.",
"kind": "steps"
},
{
"id": "p25",
"part": "res",
"n": 25,
"q": "Find the branch currents I1 and I2 for the circuit shown in Fig. Given are IT = 18 A, R1 = 3 Ω, and R2 = 6 Ω.",
"ans": "I<sub>1</sub> = 12 A، I<sub>2</sub> = 6 A",
"figs": [
"assets/figs/prb-25.jpg"
],
"audio": "assets/audio/prb-25.mp3",
"steps": [
{
"t": "قاعدة توزيع التيار لفرع R1",
"l": [
"I<sub>1</sub> = [R<sub>2</sub> / (R<sub>1</sub> + R<sub>2</sub>)] I<sub>T</sub>",
"I<sub>1</sub> = [6 / (3 + 6)] × 18 = (6/9) × 18 = 12 A"
]
},
{
"t": "فرع R2",
"l": [
"I<sub>2</sub> = [R<sub>1</sub> / (R<sub>1</sub> + R<sub>2</sub>)] I<sub>T</sub>",
"I<sub>2</sub> = (3/9) × 18 = 6 A"
]
},
{
"t": "أو بالطرح",
"l": [
"I<sub>2</sub> = I<sub>T</sub> − I<sub>1</sub> = 18 − 12 = 6 A ✓"
]
}
],
"say": "المسألة الخمسة وعشرين: التيار الكلي تمنتاشر أمبير بيتقسم على مقاومتين، تلاتة وستة أوم. قاعدة توزيع التيار: الفرع بياخد تيار الكلي في مقاومة الفرع التاني على مجموع المقاومتين. الأول: ستة على تسعة في تمنتاشر، باتناشر أمبير. والتاني: تلاتة على تسعة في تمنتاشر، بستة أمبير.",
"kind": "steps"
},
{
"id": "p26",
"part": "res",
"n": 26,
"q": "A spotlight of unknown resistance is placed in parallel with an automobile cigarette lighter of 75 Ω resistance (Fig.). If a current of 0.8 A flows when a voltage of 12 V is applied, find the resistance of the spotlight.",
"ans": "R<sub>x</sub> ≈ 18.8 Ω",
"figs": [
"assets/figs/prb-26.jpg"
],
"audio": "assets/audio/prb-26.mp3",
"steps": [
{
"t": "المقاومة الكلية من قانون أوم",
"l": [
"R<sub>T</sub> = V / I<sub>T</sub> = 12 / 0.8 = 15 Ω"
]
},
{
"t": "المقاومة المجهولة من قانون التوازي",
"l": [
"R<sub>x</sub> = (R R<sub>T</sub>) / (R − R<sub>T</sub>)",
"R<sub>x</sub> = (75 × 15) / (75 − 15) = 1125 / 60 = 18.8 Ω"
]
},
{
"t": "طريقة تانية: توزيع التيار",
"l": [
"I<sub>lighter</sub> = 12 / 75 = 0.16 A",
"I<sub>spot</sub> = 0.8 − 0.16 = 0.64 A",
"R<sub>spot</sub> = 12 / 0.64 = 18.75 ≈ 18.8 Ω ✓"
]
}
],
"say": "المسألة الستة وعشرين: كشاف مقاومته مجهولة على التوازي مع ولاعة عربية مقاومتها خمسة وسبعين أوم، والجهد اتناشر فولت والتيار الكلي صفر فاصلة تمانية أمبير. المقاومة الكلية اتناشر على صفر فاصلة تمانية، بخمستاشر أوم. وبعدين من قانون التوازي: سبعة وخمسين في خمستاشر على سبعة وخمسين ناقص خمستاشر، بأتمنتاشر فاصلة تمانية أوم. وفيه طريقة تانية: تيار الولاعة صفر فاصلة واحد ستة، وتيار الكشاف صفر فاصلة أربعة وستين، ومقاومته اتناشر على صفر فاصلة أربعة وستين.",
"kind": "steps"
},
{
"id": "p27",
"part": "res",
"n": 27,
"q": "Two resistances are arranged in parallel (as shown in Figure). Find the current in each resistance. IT = 30 mA, R1 = 72 kΩ, R2 = 18 kΩ.",
"ans": "I<sub>1</sub> = 6 mA، I<sub>2</sub> = 24 mA",
"figs": [
"assets/figs/prb-27.jpg"
],
"audio": "assets/audio/prb-27.mp3",
"steps": [
{
"t": "قاعدة توزيع التيار",
"l": [
"I<sub>1</sub> = [R<sub>2</sub> / (R<sub>1</sub> + R<sub>2</sub>)] I<sub>T</sub>",
"I<sub>1</sub> = [18 / (18 + 72)] × 30 = (18/90) × 30 = 6 mA"
]
},
{
"t": "الفرع التاني",
"l": [
"I<sub>2</sub> = [R<sub>1</sub> / (R<sub>1</sub> + R<sub>2</sub>)] I<sub>T</sub>",
"I<sub>2</sub> = (72/90) × 30 = 24 mA"
]
},
{
"t": "التحقق",
"l": [
"I<sub>T</sub> = I<sub>1</sub> + I<sub>2</sub> = 6 + 24 = 30 mA ✓"
]
}
],
"say": "المسألة السبعة وعشرين: تيار تلاتين مللي أمبير بيتقسم بين اتنين وسبعين كيلو أوم وتمنتاشر كيلو أوم. الفرع الأول: تمنتاشر على تسعين في تلاتين، بستة مللي. والتاني: اتنين وسبعين على تسعين في تلاتين، بأربعة وعشرين مللي. ومجموعهم تلاتين، صح.",
"kind": "steps"
},
{
"id": "p28",
"part": "res",
"n": 28,
"q": "Write the equation for current I1 for part a and part b of the figure below.",
"ans": "(a) I<sub>1</sub> = I<sub>2</sub> + I<sub>3</sub>، (b) I<sub>1</sub> = I<sub>2</sub> + I<sub>3</sub> + I<sub>4</sub>",
"figs": [
"assets/figs/prb-28.jpg"
],
"audio": "assets/audio/prb-28.mp3",
"steps": [
{
"t": "القاعدة: المجموع الجبري للتيارات عند العقدة = صفر، الداخل + والخارج −",
"l": [
"Σ I = 0"
]
},
{
"t": "(a) عقدة P",
"l": [
"+I<sub>1</sub> − I<sub>2</sub> − I<sub>3</sub> = 0",
"I<sub>1</sub> = I<sub>2</sub> + I<sub>3</sub>"
]
},
{
"t": "(b) عقدة P",
"l": [
"+I<sub>1</sub> − I<sub>2</sub> − I<sub>3</sub> − I<sub>4</sub> = 0",
"I<sub>1</sub> = I<sub>2</sub> + I<sub>3</sub> + I<sub>4</sub>"
]
}
],
"say": "المسألة التمانية وعشرين: عايزين معادلة التيار واحد عند العقدة. القاعدة إن المجموع الجبري للتيارات عند أي عقدة بصفر، الداخل بإشارة موجب والخارج بإشارة سالب. في الشكل أ: واحد ناقص اتنين ناقص تلاتة بصفر، يعني واحد يساوي اتنين زائد تلاتة. وفي ب: واحد يساوي اتنين زائد تلاتة زائد أربعة.",
"kind": "steps"
},
{
"id": "p29",
"part": "res",
"n": 29,
"q": "Find I3 and I4.",
"ans": "I<sub>4</sub> = 18 A، I<sub>3</sub> = 8 A",
"figs": [
"assets/figs/prb-29.jpg"
],
"audio": "assets/audio/prb-29.mp3",
"steps": [
{
"t": "كيرشوف للتيار عند العقدة a",
"l": [
"30 − 12 − I<sub>4</sub> = 0",
"I<sub>4</sub> = 30 − 12 = 18 A"
]
},
{
"t": "كيرشوف للتيار عند العقدة b",
"l": [
"18 − 10 − I<sub>3</sub> = 0",
"I<sub>3</sub> = 18 − 10 = 8 A"
]
},
{
"t": "التحقق",
"l": [
"I<sub>T</sub> = I<sub>1</sub> + I<sub>2</sub> + I<sub>3</sub> = 12 + 10 + 8 = 30 A ✓"
]
}
],
"say": "المسألة التسعة وعشرين: التيار الكلي تلاتين أمبير داخل، وفرعين معلومين اتناشر وعشرة. عند العقدة أ: تلاتين ناقص اتناشر ناقص أربعة بصفر، يعني أربعة بتمنتاشر أمبير. عند العقدة ب: تمنتاشر ناقص عشرة ناقص تلاتة بصفر، يعني تلاتة بتمانية. والتحقق: اتناشر زائد عشرة زائد تمانية، تلاتين.",
"kind": "steps"
},
{
"id": "p30",
"part": "res",
"n": 30,
"q": "An unknown resistance is to be measured by the Wheatstone bridge. If the ratio of R1/R2 is 1/200 and R2 is 800 Ω when the bridge is balanced, find the value of the unknown resistance.",
"ans": "R<sub>x</sub> = 4 Ω",
"figs": [
"assets/figs/prb-30.jpg"
],
"audio": "assets/audio/prb-30.mp3",
"steps": [
{
"t": "شرط اتزان قنطرة ويتستون",
"l": [
"R<sub>x</sub> = (R<sub>1</sub>/R<sub>2</sub>) R<sub>3</sub>",
"R<sub>x</sub> = (1/200) × 800 = 4 Ω"
]
}
],
"note": "الورقة بتكتب R2 = 800 Ω، بس الحل بيستخدم الـ800 كـ R3 في قانون القنطرة R<sub>x</sub> = (R<sub>1</sub>/R<sub>2</sub>) R<sub>3</sub>. الرقم اللي في الحل هو 4 Ω.",
"say": "المسألة التلاتين: قنطرة ويتستون متزنة، والنسبة واحد على ميتين، والمقاومة التالتة تمنميت أوم. المقاومة المجهولة النسبة في المقاومة التالتة، يعني واحد على ميتين في تمنميت، بأربعة أوم.",
"kind": "steps"
},
{
"id": "p31",
"part": "res",
"n": 31,
"q": "Determine the voltage V<sub>B</sub>.",
"ans": "V<sub>B</sub> = 4 V",
"figs": [
"assets/figs/prb-31.jpg"
],
"audio": "assets/audio/prb-31.mp3",
"steps": [
{
"t": "قاعدة الإشارات: الصعود + والهبوط −",
"l": [
"V<sub>A</sub> − V<sub>1</sub> − V<sub>2</sub> − V<sub>B</sub> − V<sub>3</sub> = 0"
]
},
{
"t": "نحل لـ V<sub>B</sub>",
"l": [
"V<sub>B</sub> = V<sub>A</sub> − V<sub>1</sub> − V<sub>2</sub> − V<sub>3</sub>",
"V<sub>B</sub> = 15 − 3 − 6 − 2 = 4 V"
]
}
],
"note": "V<sub>B</sub> طلعت موجبة، يعني اتجاه التيار المفروض هو الاتجاه الفعلي.",
"say": "المسألة الواحد وتلاتين: مطلوب الجهد ب. بنلف على الدايرة ونطبق قاعدة الإشارات: الصعود موجب والهبوط سالب. خمستاشر ناقص تلاتة ناقص ستة ناقص ب ناقص اتنين بصفر، يعني ب يساوي خمستاشر ناقص تلاتة ناقص ستة ناقص اتنين، بأربعة فولت.",
"kind": "steps"
},
{
"id": "p32",
"part": "net",
"n": 32,
"q": "Find branch currents I1, I2, and I3 by the superposition theorem (Fig. 9-6a).",
"ans": "I<sub>1</sub> = 0.5 A، I<sub>2</sub> = 2 A، I<sub>3</sub> = 2.5 A",
"figs": [
"assets/figs/prb-32.jpg"
],
"audio": "assets/audio/prb-32.mp3",
"steps": [
{
"t": "الخطوة 1: مصدر V<sub>1</sub> لوحده (نقصّر V<sub>2</sub>)",
"l": [
"R<sub>4</sub> = R<sub>1</sub> + (R<sub>2</sub> R<sub>3</sub>)/(R<sub>2</sub> + R<sub>3</sub>) = 1 + (1×1)/(1+1) = 1 + 0.5 = 1.5 Ω",
"I<sub>1,V1</sub> = V<sub>1</sub> / R<sub>4</sub> = 3 / 1.5 = 2 A",
"التيار بيتقسم بالتساوي عند a (المقاومتان متساويتان): I<sub>2,V1</sub> = −½ × 2 = −1 A، I<sub>3,V1</sub> = ½ × 2 = 1 A"
],
"f": "assets/figs/prb-32b.jpg"
},
{
"t": "الخطوة 2: مصدر V<sub>2</sub> لوحده (نقصّر V<sub>1</sub>)",
"l": [
"R<sub>5</sub> = R<sub>2</sub> + (R<sub>1</sub> R<sub>3</sub>)/(R<sub>1</sub> + R<sub>3</sub>) = 1 + 0.5 = 1.5 Ω",
"I<sub>2,V2</sub> = V<sub>2</sub> / R<sub>5</sub> = 4.5 / 1.5 = 3 A",
"I<sub>3,V2</sub> = ½ × 3 = 1.5 A، I<sub>1,V2</sub> = −½ × 3 = −1.5 A"
]
},
{
"t": "الخطوة 3: نجمع جبريًا",
"l": [
"I<sub>1</sub> = I<sub>1,V1</sub> + I<sub>1,V2</sub> = 2 − 1.5 = 0.5 A",
"I<sub>2</sub> = I<sub>2,V1</sub> + I<sub>2,V2</sub> = −1 + 3 = 2 A",
"I<sub>3</sub> = I<sub>3,V1</sub> + I<sub>3,V2</sub> = 1 + 1.5 = 2.5 A"
],
"f": "assets/figs/prb-32c.jpg"
}
],
"note": "الإشارة السالبة معناها إن التيار فعليًا بيخرج من العقدة a مش بيدخلها زي ما افترضنا.",
"say": "المسألة الاتنين وتلاتين: نظرية التراكب. بنشتغل كل مصدر لوحده وبعدين نجمع جبريًا. أول حاجة نقصر المصدر التاني: المقاومة الكلية واحد زائد واحد على اتنين، بواحد فاصلة خمسة أوم، والتيار الرئيسي اتنين أمبير، وبيتقسم بالتساوي، فواحد واحد موجب وواحد سالب. بعدين المصدر التاني لوحده: نفس المقاومة، والتيار الرئيسي تلاتة أمبير، وبيروح للتاني تلاتة، والأول سالب واحد فاصلة خمسة. نجمع: التيار الأول نص أمبير، والتاني اتنين، والتالت اتنين فاصلة خمسة.",
"kind": "steps"
},
{
"id": "p33",
"part": "net",
"n": 33,
"q": "Find the Thevenin equivalent to the circuit at terminals a and b.",
"ans": "R<sub>Th</sub> = 2.4 Ω، V<sub>Th</sub> = 6 V",
"figs": [
"assets/figs/prb-33.jpg"
],
"audio": "assets/audio/prb-33.mp3",
"steps": [
{
"t": "الخطوة 1: مقاومة ثيفنن (نقصّر المصدر)",
"l": [
"R<sub>Th</sub> = (R<sub>1</sub> R<sub>2</sub>) / (R<sub>1</sub> + R<sub>2</sub>)",
"R<sub>Th</sub> = (4 × 6) / (4 + 6) = 24 / 10 = 2.4 Ω"
]
},
{
"t": "الخطوة 2: جهد ثيفنن = الجهد على R<sub>2</sub>",
"l": [
"I = V / (R<sub>1</sub> + R<sub>2</sub>) = 10 / (4 + 6) = 1 A",
"V<sub>Th</sub> = V<sub>2</sub> = I R<sub>2</sub> = 1 × 6 = 6 V"
]
}
],
"say": "المسألة التلاتة وتلاتين: مكافئ ثيفنن بين الطرفين أ و ب. أول حاجة مقاومة ثيفنن: بنقصّر المصدر فتبقى المقاومتين على التوازي، أربعة في ستة على عشرة، باتنين فاصلة أربعة أوم. تاني حاجة جهد ثيفنن: هو الجهد على المقاومة التانية، والتيار عشرة على عشرة بواحد أمبير، فالجهد ستة فولت.",
"kind": "steps"
},
{
"id": "p34",
"part": "net",
"n": 34,
"q": "Add a resistor load R<sub>L</sub> of 3.6 Ω and find the current I<sub>L</sub> through the load and the voltage V<sub>L</sub> across the load.",
"ans": "I<sub>L</sub> = 1 A، V<sub>L</sub> = 3.6 V",
"figs": [
"assets/figs/prb-34.jpg"
],
"audio": "assets/audio/prb-34.mp3",
"steps": [
{
"t": "نستخدم مكافئ ثيفنن اللي طلعنا في المسألة 33",
"l": [
"V<sub>Th</sub> = 6 V، R<sub>Th</sub> = 2.4 Ω، R<sub>L</sub> = 3.6 Ω"
]
},
{
"t": "التيار في الحمل",
"l": [
"I<sub>L</sub> = V<sub>Th</sub> / (R<sub>Th</sub> + R<sub>L</sub>)",
"I<sub>L</sub> = 6 / (2.4 + 3.6) = 6 / 6 = 1 A"
]
},
{
"t": "الجهد على الحمل",
"l": [
"V<sub>L</sub> = I<sub>L</sub> R<sub>L</sub> = 1 × 3.6 = 3.6 V"
],
"f": "assets/figs/prb-34b.jpg"
}
],
"say": "المسألة الأربعة وتلاتين: بنضيف حمل تلاتة فاصلة ستة أوم، ونستخدم مكافئ ثيفنن من المسألة اللي فاتت: ستة فولت واتنين فاصلة أربعة أوم. التيار في الحمل ستة على مجموع الاتنين، ستة على ستة، بواحد أمبير. والجهد على الحمل واحد في تلاتة فاصلة ستة، بتلاتة فاصلة ستة فولت.",
"kind": "steps"
},
{
"id": "p35",
"part": "net",
"n": 35,
"q": "If a 10 V battery has an internal resistance of Ri = 5 Ω, what is the maximum power that can be delivered to the load resistor?",
"ans": "R<sub>L</sub> = 5 Ω، P<sub>max</sub> = 5 W",
"figs": [
"assets/figs/prb-35.jpg"
],
"audio": "assets/audio/prb-35.mp3",
"steps": [
{
"t": "شرط أقصى قدرة: الحمل = المقاومة الداخلية",
"l": [
"R<sub>L</sub> = R<sub>i</sub> = 5 Ω"
]
},
{
"t": "التيار عند أقصى قدرة",
"l": [
"I = V / (R<sub>i</sub> + R<sub>L</sub>) = 10 / (5 + 5) = 10 / 10 = 1 A"
]
},
{
"t": "أقصى قدرة",
"l": [
"P<sub>L</sub> = I<sup>2</sup> R<sub>L</sub> = 1<sup>2</sup> × 5 = 5 W"
]
}
],
"say": "المسألة الخمسة وتلاتين: بطارية عشرة فولت ومقاومة داخلية خمسة أوم. أقصى قدرة بتتحول للحمل لما الحمل يساوي المقاومة الداخلية، يعني خمسة أوم. التيار عشرة على عشرة، بواحد أمبير. والقدرة واحد تربيع في خمسة، بخمسة وات.",
"kind": "steps"
},
{
"id": "p36",
"part": "net",
"n": 36,
"q": "Given VA = 58 V, VB = 10 V, R1 = 4 Ω, R2 = 3 Ω, and R3 = 2 Ω, find all mesh currents and voltage drops in the circuit.",
"ans": "I<sub>1</sub> = 10 A، I<sub>2</sub> = 4 A، V<sub>1</sub> = 40 V، V<sub>2</sub> = 18 V، V<sub>3</sub> = 8 V",
"figs": [
"assets/figs/prb-36.jpg"
],
"audio": "assets/audio/prb-36.mp3",
"steps": [
{
"t": "حلقة 1 (abcda)",
"l": [
"+58 − 4I<sub>1</sub> − 3I<sub>1</sub> + 3I<sub>2</sub> = 0",
"7I<sub>1</sub> − 3I<sub>2</sub> = 58   (1)"
]
},
{
"t": "حلقة 2 (adefa)",
"l": [
"3I<sub>1</sub> − 3I<sub>2</sub> − 2I<sub>2</sub> − 10 = 0",
"3I<sub>1</sub> − 5I<sub>2</sub> = 10   (2)"
]
},
{
"t": "حل المعادلتين معًا",
"l": [
"نضرب (1) في 5 و(2) في 3:",
"35I<sub>1</sub> − 15I<sub>2</sub> = 290   (1a)",
"9I<sub>1</sub> − 15I<sub>2</sub> = 30   (2a)",
"بالطرح: 26I<sub>1</sub> = 260 ⟵ I<sub>1</sub> = 10 A"
]
},
{
"t": "نعوّض في (1) لـ I<sub>2</sub>",
"l": [
"7(10) − 3I<sub>2</sub> = 58",
"−3I<sub>2</sub> = 58 − 70",
"I<sub>2</sub> = 4 A"
]
},
{
"t": "التيار في الفرع da والهبوطات",
"l": [
"I<sub>da</sub> = I<sub>1</sub> − I<sub>2</sub> = 10 − 4 = 6 A",
"V<sub>1</sub> = I<sub>1</sub> R<sub>1</sub> = 10 × 4 = 40 V",
"V<sub>2</sub> = (I<sub>1</sub> − I<sub>2</sub>) R<sub>2</sub> = 6 × 3 = 18 V",
"V<sub>3</sub> = I<sub>2</sub> R<sub>3</sub> = 4 × 2 = 8 V"
]
}
],
"say": "المسألة الستة وتلاتين: تحليل الحلقات. الحلقة الأولى: ثمانية وخمسين ناقص أربعة في واحد ناقص تلاتة في واحد زائد تلاتة في اتنين بصفر، يعني سبعة في واحد ناقص تلاتة في اتنين بثمانية وخمسين. الحلقة التانية: تلاتة في واحد ناقص خمسة في اتنين بعشرة. نحل المعادلتين: نضرب الأولى في خمسة والتانية في تلاتة ونطرح، يطلع ستة وعشرين في واحد بميتين وستين، يعني واحد بعشرة أمبير. نعوض، اتنين بأربعة أمبير. التيار في فرع د ا ستة أمبير، والهبوطات: أربعين وتمنتاشر وتمانية فولت.",
"kind": "steps"
},
{
"id": "p37",
"part": "net",
"n": 37,
"q": "Solve the two-mesh circuit for all mesh currents.",
"ans": "I<sub>1</sub> = 4 A، I<sub>2</sub> = 9 A",
"figs": [
"assets/figs/prb-37.jpg"
],
"audio": "assets/audio/prb-37.mp3",
"steps": [
{
"t": "حلقة 1",
"l": [
"85 − 10I<sub>1</sub> − 45 = 0",
"10I<sub>1</sub> = 40",
"I<sub>1</sub> = 4 A"
]
},
{
"t": "حلقة 2",
"l": [
"45 − 5I<sub>2</sub> = 0",
"5I<sub>2</sub> = 45",
"I<sub>2</sub> = 9 A"
]
}
],
"say": "المسألة السبعة وتلاتين: حلقتين، وكل حلقة مستقلة عن التانية هنا. الحلقة الأولى: تمانية وخمسين... خمسة وتمانية ناقص عشرة في واحد ناقص خمسة وأربعين بصفر، يعني عشرة في واحد بأربعين، فواحد بأربعة أمبير. والتانية: خمسة وأربعين ناقص خمسة في اتنين بصفر، يعني اتنين بتسعة أمبير.",
"kind": "steps"
},
{
"id": "p38",
"part": "net",
"n": 38,
"q": "Find all mesh currents and voltage drops for the two-mesh circuit shown in Fig.",
"ans": "I<sub>1</sub> = −6 A، I<sub>2</sub> = 4 A، V<sub>1</sub> = 30 V، V<sub>2</sub> = 50 V، V<sub>3</sub> = 60 V، V<sub>4</sub> = 80 V",
"figs": [
"assets/figs/prb-38.jpg"
],
"audio": "assets/audio/prb-38.mp3",
"steps": [
{
"t": "حلقة 1 (abcda)",
"l": [
"110 − 5I<sub>1</sub> − 190 − 5I<sub>1</sub> + 5I<sub>2</sub> = 0",
"−10I<sub>1</sub> + 5I<sub>2</sub> = 80   (1)"
]
},
{
"t": "حلقة 2 (adefa)",
"l": [
"5I<sub>1</sub> − 5I<sub>2</sub> + 190 − 15I<sub>2</sub> − 20I<sub>2</sub> = 0",
"5I<sub>1</sub> − 40I<sub>2</sub> = −190   (2)"
]
},
{
"t": "نضرب (2) في 2 ونجمع مع (1)",
"l": [
"−10I<sub>1</sub> + 5I<sub>2</sub> = 80   (1)",
"10I<sub>1</sub> − 80I<sub>2</sub> = −380   (2a)",
"−75I<sub>2</sub> = −300 ⟵ I<sub>2</sub> = 4 A"
]
},
{
"t": "نعوّض لـ I<sub>1</sub>",
"l": [
"−10I<sub>1</sub> + 5(4) = 80",
"−10I<sub>1</sub> = 60",
"I<sub>1</sub> = −6 A"
]
},
{
"t": "الهبوطات",
"l": [
"V<sub>1</sub> = I<sub>1</sub> R<sub>1</sub> = 6 × 5 = 30 V",
"V<sub>2</sub> = (I<sub>1</sub> + I<sub>2</sub>) R<sub>2</sub> = 10 × 5 = 50 V",
"V<sub>3</sub> = I<sub>2</sub> R<sub>3</sub> = 4 × 15 = 60 V",
"V<sub>4</sub> = I<sub>2</sub> R<sub>4</sub> = 4 × 20 = 80 V"
]
}
],
"note": "إشارة I<sub>1</sub> سالبة معناها إن اتجاهه الحقيقي عكس الاتجاه المفروض في الرسم.",
"say": "المسألة التمانية وتلاتين: حلقتين، ومعادلتين. الأولى: مية وعشرة ناقص خمسة في واحد ناقص مية وتسعين ناقص خمسة في واحد زائد خمسة في اتنين بصفر، يعني سالب عشرة في واحد زائد خمسة في اتنين بتمنين. التانية: خمسة في واحد ناقص أربعين في اتنين بسالب مية وتسعين. نضرب التانية في اتنين ونجمع، يطلع اتنين بأربعة أمبير، وبالتعويض واحد بسالب ستة أمبير. والهبوطات: تلاتين وخمسين وستين وتمنين فولت.",
"kind": "steps"
},
{
"id": "p39",
"part": "net",
"n": 39,
"q": "The circuit of Fig. Solve by node-voltage analysis.",
"ans": "V<sub>N</sub> = 18 V، I<sub>1</sub> = 10 A، I<sub>2</sub> = −4 A، I<sub>3</sub> = 6 A",
"figs": [
"assets/figs/prb-39.jpg"
],
"audio": "assets/audio/prb-39.mp3",
"steps": [
{
"t": "كيرشوف للتيار عند العقدة N",
"l": [
"V<sub>N</sub>/R<sub>2</sub> = (V<sub>A</sub> − V<sub>N</sub>)/R<sub>1</sub> + (V<sub>B</sub> − V<sub>N</sub>)/R<sub>3</sub>",
"V<sub>N</sub>/3 = (58 − V<sub>N</sub>)/4 + (10 − V<sub>N</sub>)/2"
]
},
{
"t": "نضرب كل الحدود في 12 للتخلص من المقامات",
"l": [
"4V<sub>N</sub> = 3(58 − V<sub>N</sub>) + 6(10 − V<sub>N</sub>)",
"4V<sub>N</sub> = 174 − 3V<sub>N</sub> + 60 − 6V<sub>N</sub>",
"13V<sub>N</sub> = 234",
"V<sub>N</sub> = 18 V"
]
},
{
"t": "الهبوطات والتيارات",
"l": [
"V<sub>1</sub> = V<sub>A</sub> − V<sub>N</sub> = 58 − 18 = 40 V",
"V<sub>2</sub> = V<sub>N</sub> = 18 V",
"V<sub>3</sub> = V<sub>B</sub> − V<sub>N</sub> = 10 − 18 = −8 V"
]
},
{
"t": "التيارات",
"l": [
"I<sub>1</sub> = V<sub>1</sub>/R<sub>1</sub> = 40/4 = 10 A",
"I<sub>2</sub> = V<sub>3</sub>/R<sub>3</sub> = −8/2 = −4 A",
"I<sub>3</sub> = I<sub>1</sub> + I<sub>2</sub> = 10 − 4 = 6 A",
"التحقق: I<sub>3</sub> = V<sub>2</sub>/R<sub>2</sub> = 18/3 = 6 A ✓"
]
}
],
"note": "V<sub>3</sub> سالب، يعني I<sub>2</sub> فعليًا ماشي عكس الاتجاه المفروض في الرسم.",
"say": "المسألة التسعة وتلاتين: تحليل العقد. عند العقدة N: التيار الخارج يساوي مجموع التيارات الداخلة، يعني V على تلاتة يساوي ثمانية وخمسين ناقص V على أربعة زائد عشرة ناقص V على اتنين. نضرب في اتناشر: أربعة V يساوي تلاتة في ثمانية وخمسين ناقص V زائد ستة في عشرة ناقص V. نجمع: تلاتاشر V بميتين وأربعة وتلاتين، يعني V بتمنتاشر فولت. بعدها الهبوطات: أربعين وتمنتاشر وسالب تمانية، والتيارات: عشرة وسالب أربعة وستة.",
"kind": "steps"
},
{
"id": "p40",
"part": "ac",
"n": 40,
"q": "What is the value of inductance of a coil that induces 20 V when the current through the coil changes from 12 to 20 A in 2 s?",
"ans": "L = 5 H",
"audio": "assets/audio/prb-40.mp3",
"steps": [
{
"t": "المعطيات",
"l": [
"v<sub>L</sub> = 20 V",
"Δi = 20 − 12 = 8 A",
"Δt = 2 s"
]
},
{
"t": "معدل تغير التيار",
"l": [
"Δi/Δt = 8 / 2 = 4 A/s"
]
},
{
"t": "الحث من قانون فاراداي",
"l": [
"L = v<sub>L</sub> / (Δi/Δt)",
"L = 20 / 4 = 5 H"
]
}
],
"say": "المسألة الأربعين: ملف بيولد عشرين فولت لما التيار يتغير من اتناشر لعشرين أمبير في ثانيتين. التغير في التيار تمانية أمبير، ومعدل التغير تمانية على اتنين، أربعة أمبير في الثانية. الحث الجهد على معدل التغير: عشرين على أربعة، بخمسة هنري.",
"kind": "steps"
},
{
"id": "p41",
"part": "ac",
"n": 41,
"q": "A coil has an inductance of 50 μH. What voltage is induced across the coil when the rate of change of the current is 10 000 A/s?",
"ans": "v<sub>L</sub> = 0.5 V",
"audio": "assets/audio/prb-41.mp3",
"steps": [
{
"t": "قانون فاراداي",
"l": [
"v<sub>L</sub> = L (Δi/Δt)",
"v<sub>L</sub> = (50 × 10<sup>−6</sup>) × (10<sup>4</sup>) = 0.5 V"
]
}
],
"say": "المسألة الواحد وأربعين: ملف حثه خمسين ميكروهنري، ومعدل تغير التيار عشرة آلاف أمبير في الثانية. الجهد الحث في معدل التغير: خمسين في عشرة أس سالب ستة، في عشرة أس أربعة، بنص فولت.",
"kind": "steps"
},
{
"id": "p42",
"part": "ac",
"n": 42,
"q": "A resonant tank circuit consists of a 20 mH coil operating at a frequency of 950 kHz. What is the inductive reactance of the coil?",
"ans": "X<sub>L</sub> = 119,300 Ω",
"audio": "assets/audio/prb-42.mp3",
"steps": [
{
"t": "قانون المفاعلة الحثية",
"l": [
"X<sub>L</sub> = 6.28 f L",
"f = 950 × 10<sup>3</sup> Hz، L = 20 × 10<sup>−3</sup> H"
]
},
{
"t": "بالتعويض",
"l": [
"X<sub>L</sub> = 6.28 × (950 × 10<sup>3</sup>) × (20 × 10<sup>−3</sup>)",
"X<sub>L</sub> = 11.93 × 10<sup>4</sup> = 119,300 Ω"
]
}
],
"say": "المسألة الاتنين وأربعين: دايرة رنين، ملف عشرين مللي هنري على تردد تسعمية وخمسين كيلو هرتز. المفاعلة الحثية ستة فاصلة اتنين تمانية في التردد في الحث. بالتعويض: ستة فاصلة اتنين تمانية في تسعمية وخمسين ألف في عشرين في عشرة أس سالب تلاتة، تطلع مية وتسعتاشر ألف وتلاتمية أوم.",
"kind": "steps"
},
{
"id": "p43",
"part": "ac",
"n": 43,
"q": "What must the inductance of a coil be in order that it have a reactance of 942 Ω at a frequency of 60 kHz?",
"ans": "L = 2.5 mH",
"audio": "assets/audio/prb-43.mp3",
"steps": [
{
"t": "نرتب القانون لـ L",
"l": [
"X<sub>L</sub> = 6.28 f L  ⟵  L = X<sub>L</sub> / (6.28 f)"
]
},
{
"t": "بالتعويض",
"l": [
"L = 942 / (6.28 × 60 × 10<sup>3</sup>)",
"L = 2.5 × 10<sup>−3</sup> H = 2.5 mH"
]
}
],
"say": "المسألة التلاتة وأربعين: عايزين حث الملف اللي مفاعلته تسعمية واتنين وأربعين أوم على تردد ستين كيلو هرتز. الحث يساوي المفاعلة على ستة فاصلة اتنين تمانية في التردد: تسعمية واتنين وأربعين على ستة فاصلة اتنين تمانية في ستين ألف، باتنين فاصلة خمسة مللي هنري.",
"kind": "steps"
},
{
"id": "p44",
"part": "ac",
"n": 44,
"q": "A tuning coil in a radio transmitter has an inductance of 300 μH. At what frequency will it have an inductive reactance of 3768 Ω?",
"ans": "f = 2 MHz",
"audio": "assets/audio/prb-44.mp3",
"steps": [
{
"t": "نرتب القانون لـ f",
"l": [
"f = X<sub>L</sub> / (6.28 L)"
]
},
{
"t": "بالتعويض",
"l": [
"f = 3768 / (6.28 × 300 × 10<sup>−6</sup>)",
"f = 2 × 10<sup>6</sup> Hz = 2 MHz"
]
}
],
"say": "المسألة الأربعة وأربعين: ملف تتنغ حثه تلاتمية ميكروهنري ومفاعلته تلاتة آلاف وسبعمية وتمانية وستين أوم. التردد يساوي المفاعلة على ستة فاصلة اتنين تمانية في الحث، يطلع اتنين في عشرة أس ستة هرتز، يعني اتنين ميجاهرتز.",
"kind": "steps"
},
{
"id": "p45",
"part": "ac",
"n": 45,
"q": "The primary coil of a power transformer has an inductance of 30 mH with negligible resistance. Find its inductive reactance at a frequency of 60 Hz and the current it will draw from a 120 V line.",
"ans": "X<sub>L</sub> = 11.3 Ω، I<sub>L</sub> = 10.6 A",
"audio": "assets/audio/prb-45.mp3",
"steps": [
{
"t": "المفاعلة الحثية",
"l": [
"X<sub>L</sub> = 6.28 f L = 6.28 × 60 × (30 × 10<sup>−3</sup>) = 11.3 Ω"
]
},
{
"t": "التيار المسحوب",
"l": [
"I<sub>L</sub> = V<sub>L</sub> / X<sub>L</sub> = 120 / 11.3 = 10.6 A"
]
}
],
"say": "المسألة الخمسة وأربعين: ملف ابتدائي حثه تلاتين مللي هنري ومقاومته مهملة، على ستين هرتز. المفاعلة ستة فاصلة اتنين تمانية في ستين في تلاتين في عشرة أس سالب تلاتة، بحادي عشر فاصلة تلاتة أوم. والتيار مية وعشرين على حداشر فاصلة تلاتة، بعشرة فاصلة ستة أمبير.",
"kind": "steps"
},
{
"id": "p46",
"part": "ac",
"n": 46,
"q": "A 10 H and a 12 H choke used to limit current in a circuit are connected in series. Initially they are spaced far apart. What is the total inductance?",
"ans": "L<sub>T</sub> = 22 H",
"audio": "assets/audio/prb-46.mp3",
"steps": [
{
"t": "بعيدين عن بعض: مفيش تأثير متبادل",
"l": [
"L<sub>T</sub> = L<sub>1</sub> + L<sub>2</sub>",
"L<sub>T</sub> = 10 + 12 = 22 H"
]
}
],
"say": "المسألة الستة وأربعين: ملفين على التوالي، عشرة واتناشر هنري، وبعيدين عن بعض فمفيش حث متبادل. الحث الكلي مجموعهم، اتنين وعشرين هنري.",
"kind": "steps"
},
{
"id": "p47",
"part": "ac",
"n": 47,
"q": "The two chokes of the last example are moved close together so that they are coupled by a mutual inductance of 7 H. What are the total inductances if (a) the coils are wound in the same direction and (b) the coils are wound in opposing directions?",
"ans": "(a) 36 H، (b) 8 H",
"audio": "assets/audio/prb-47.mp3",
"steps": [
{
"t": "(a) توافق (Series-aiding)",
"l": [
"L<sub>T</sub> = L<sub>1</sub> + L<sub>2</sub> + 2L<sub>M</sub>",
"L<sub>T</sub> = 10 + 12 + 2(7) = 22 + 14 = 36 H"
]
},
{
"t": "(b) تعارض (Series-opposing)",
"l": [
"L<sub>T</sub> = L<sub>1</sub> + L<sub>2</sub> − 2L<sub>M</sub>",
"L<sub>T</sub> = 10 + 12 − 2(7) = 22 − 14 = 8 H"
]
}
],
"say": "المسألة السبعة وأربعين: نفس الملفين بس قربوا من بعض، والحث المتبادل سبعة هنري. لو اللف في نفس الاتجاه بنجمع مرتين الحث المتبادل: اتنين وعشرين زائد أربعتاشر، بستة وتلاتين هنري. ولو اللف متعارض بنطرح: اتنين وعشرين ناقص أربعتاشر، بتمانية هنري.",
"kind": "steps"
},
{
"id": "p48",
"part": "ac",
"n": 48,
"q": "An RL series ac circuit has a current of 1 A peak with R = 50 Ω and X<sub>L</sub> = 50 Ω. Calculate V<sub>R</sub>, V<sub>L</sub>, V<sub>T</sub>, and θ.",
"ans": "V<sub>R</sub> = 50 V، V<sub>L</sub> = 50 V، V<sub>T</sub> = 70.7 V، θ = 45°",
"audio": "assets/audio/prb-48.mp3",
"steps": [
{
"t": "الخطوة 1: الجهود والمقاومة الكلية",
"l": [
"V<sub>R</sub> = I R = 1 × 50 = 50 V peak",
"V<sub>L</sub> = I X<sub>L</sub> = 1 × 50 = 50 V peak"
]
},
{
"t": "الجهد الكلي (جمع اتجاهي)",
"l": [
"V<sub>T</sub> = √(V<sub>R</sub><sup>2</sup> + V<sub>L</sub><sup>2</sup>)",
"V<sub>T</sub> = √(50<sup>2</sup> + 50<sup>2</sup>) = √5000 = 70.7 V peak"
]
},
{
"t": "زاوية الطور",
"l": [
"θ = arctan(V<sub>L</sub>/V<sub>R</sub>) = arctan(50/50) = arctan 1 = 45°"
]
},
{
"t": "الخطوة 2: نفس الطريقة على أرقام المثال التاني (Z = 86 Ω)",
"l": [
"I = V<sub>T</sub>/Z = 120/86 = 1.40 A",
"V<sub>R</sub> = I R = 1.40 × 50 = 70.0 V",
"V<sub>L</sub> = I X<sub>L</sub> = 1.40 × 70 = 98.0 V",
"V<sub>T</sub> = √(70<sup>2</sup> + 98<sup>2</sup>) = √14504 ≈ 120 V"
]
}
],
"flag": "الخطوة 2 في الورقة بتستخدم Z = 86 Ω و X<sub>L</sub> = 70 Ω، وده مش متسق مع المعطيات فوق (R = 50، X<sub>L</sub> = 50 اللي بتدي Z = 70.7 Ω). الخطوة 2 شكلها من مثال تاني في الكتاب، فخدها كتوضيح للطريقة بس.",
"say": "المسألة التمانية وأربعين: دايرة مقاومة وملف على التوالي، التيار واحد أمبير، والمقاومة خمسين أوم، والمفاعلة الحثية خمسين أوم. الجهد على المقاومة خمسين فولت، وعلى الملف خمسين فولت. الجهد الكلي بيجمع اتجاهيًا بجذر مجموع المربعات، يطلع سبعين فاصلة سبعة فولت. وزاوية الطور أركتان خمسين على خمسين، بخمسة وأربعين درجة. الخطوة التانية في الورقة بتستخدم مقاومة كلية ستة وتمنين أوم، وهي من مثال تاني، فخدها كطريقة حساب بس.",
"kind": "steps"
},
{
"id": "p49",
"part": "ac",
"n": 49,
"q": "An RL parallel circuit has 100 V peak applied across R = 20 Ω and X<sub>L</sub> = 20 Ω. Find I<sub>R</sub>, I<sub>L</sub>, I<sub>T</sub>, and θ.",
"ans": "I<sub>R</sub> = 5 A، I<sub>L</sub> = 5 A، I<sub>T</sub> = 7.07 A، θ = −45°",
"audio": "assets/audio/prb-49.mp3",
"steps": [
{
"t": "تيار كل فرع",
"l": [
"I<sub>R</sub> = V<sub>T</sub>/R = 100/20 = 5 A peak",
"I<sub>L</sub> = V<sub>T</sub>/X<sub>L</sub> = 100/20 = 5 A peak"
]
},
{
"t": "التيار الكلي",
"l": [
"I<sub>T</sub> = √(I<sub>R</sub><sup>2</sup> + I<sub>L</sub><sup>2</sup>)",
"I<sub>T</sub> = √(5<sup>2</sup> + 5<sup>2</sup>) = √50 = 7.07 A peak"
]
},
{
"t": "زاوية الطور",
"l": [
"θ = arctan(−I<sub>L</sub>/I<sub>R</sub>)",
"θ = arctan(−5/5) = arctan(−1) = −45°"
]
}
],
"say": "المسألة التسعة وأربعين: دايرة توازي، مقاومة وملف، مية فولت على كل فرع، والاتنين عشرين أوم. التيار في المقاومة خمسة أمبير، وفي الملف خمسة أمبير. التيار الكلي جذر خمسة وعشرين زائد خمسة وعشرين، بسبعة فاصلة صفر سبعة أمبير. والزاوية أركتان سالب واحد، بسالب خمسة وأربعين درجة.",
"kind": "steps"
},
{
"id": "p50",
"part": "ac",
"n": 50,
"q": "What is the impedance Z<sub>T</sub> of a 200 Ω R in parallel with a 400 Ω X<sub>L</sub>? Assume 400 V for the applied voltage V<sub>T</sub>.",
"ans": "Z<sub>T</sub> = 178.6 Ω",
"audio": "assets/audio/prb-50.mp3",
"steps": [
{
"t": "تيارات الفرعين",
"l": [
"I<sub>R</sub> = V<sub>T</sub>/R = 400/200 = 2 A",
"I<sub>L</sub> = V<sub>T</sub>/X<sub>L</sub> = 400/400 = 1 A"
]
},
{
"t": "التيار الكلي",
"l": [
"I<sub>T</sub> = √(2<sup>2</sup> + 1<sup>2</sup>) = √5 = 2.24 A"
]
},
{
"t": "المقاومة الكلية (الممانعة)",
"l": [
"Z<sub>T</sub> = V<sub>T</sub>/I<sub>T</sub> = 400/2.24 = 178.6 Ω"
]
}
],
"say": "المسألة الخمسين: ممانعة مقاومة ميتين أوم على التوازي مع مفاعلة حثية أربعمية أوم، والجهد المفروض أربعمية فولت. تيار المقاومة اتنين أمبير، وتيار الملف واحد أمبير. التيار الكلي جذر خمسة، باتنين فاصلة اتنين أربعة. والممانعة أربعمية على اتنين فاصلة اتنين أربعة، بمية وتمانية وسبعين فاصلة ستة أوم.",
"kind": "steps"
},
{
"id": "p51",
"part": "ac",
"n": 51,
"q": "What is the capacitive reactance of a 0.001 F capacitor at 60 Hz?",
"ans": "X<sub>C</sub> = 2.65 Ω",
"audio": "assets/audio/prb-51.mp3",
"steps": [
{
"t": "قانون المفاعلة السعوية",
"l": [
"X<sub>C</sub> = 0.159 / (f C)",
"X<sub>C</sub> = 0.159 / (60 × 0.001) = 2.65 Ω"
]
}
],
"say": "المسألة الواحد وخمسين: مكثف ملي فاراد على ستين هرتز. المفاعلة السعوية تساوي صفر فاصلة واحد خمسة تسعة على التردد في السعة، يعني على ستين في صفر فاصلة صفر صفر واحد، باتنين فاصلة ستة خمسة أوم.",
"kind": "steps"
},
{
"id": "p52",
"part": "ac",
"n": 52,
"q": "A capacitor in a telephone circuit has a capacitance of 3 μF. What current flows through it when 15 V at 800 Hz is impressed across it?",
"ans": "I<sub>C</sub> = 226 mA",
"figs": [
"assets/figs/prb-52.jpg"
],
"audio": "assets/audio/prb-52.mp3",
"steps": [
{
"t": "المفاعلة السعوية",
"l": [
"X<sub>C</sub> = 0.159 / (f C)",
"X<sub>C</sub> = 0.159 / (800 × 3 × 10<sup>−6</sup>) = 66.25 Ω"
]
},
{
"t": "التيار بقانون أوم",
"l": [
"I<sub>C</sub> = V<sub>C</sub> / X<sub>C</sub>",
"I<sub>C</sub> = 15 / 66.25 = 0.226 A = 226 mA"
]
}
],
"say": "المسألة الاتنين وخمسين: مكثف تلاتة ميكروفاراد في دايرة تليفون، عليه خمستاشر فولت بتردد تمنمية هرتز. المفاعلة السعوية صفر فاصلة واحد خمسة تسعة على تمنمية في تلاتة في عشرة أس سالب ستة، بستة وستين فاصلة خمسة وعشرين أوم. والتيار خمستاشر على ستة وستين فاصلة خمسة وعشرين، بزيرو فاصلة اتنين اتنين ستة أمبير، يعني ميتين وستة وعشرين مللي.",
"kind": "steps"
},
{
"id": "p53",
"part": "ac",
"n": 53,
"q": "An RC series ac circuit has a current of 1 A peak with R = 50 Ω and X<sub>C</sub> = 120 Ω. Calculate V<sub>R</sub>, V<sub>C</sub>, V<sub>T</sub>, and θ.",
"ans": "V<sub>R</sub> = 50 V، V<sub>C</sub> = 120 V، V<sub>T</sub> = 130 V، θ = −67.4°",
"audio": "assets/audio/prb-53.mp3",
"steps": [
{
"t": "الجهود",
"l": [
"V<sub>R</sub> = I R = 1 × 50 = 50 V peak",
"V<sub>C</sub> = I X<sub>C</sub> = 1 × 120 = 120 V peak"
]
},
{
"t": "الجهد الكلي",
"l": [
"V<sub>T</sub> = √(V<sub>R</sub><sup>2</sup> + V<sub>C</sub><sup>2</sup>)",
"V<sub>T</sub> = √(50<sup>2</sup> + 120<sup>2</sup>) = √16900 = 130 V peak"
]
},
{
"t": "زاوية الطور",
"l": [
"θ = arctan(−V<sub>C</sub>/V<sub>R</sub>)",
"θ = arctan(−120/50) = arctan(−2.4) = −67.4°"
]
}
],
"say": "المسألة التلاتة وخمسين: دايرة مقاومة ومكثف على التوالي، التيار واحد أمبير، المقاومة خمسين أوم، والمفاعلة السعوية مية وعشرين أوم. الجهد على المقاومة خمسين فولت، وعلى المكثف مية وعشرين. الجهد الكلي جذر ألفين وخمسمية زائد أربعتاشر ألف وأربعمية، يعني جذر ستة عشر ألف وتسعمية، بمية وتلاتين فولت. والزاوية أركتان سالب اتنين فاصلة أربعة، بسالب سبعة وستين فاصلة أربعة درجة.",
"kind": "steps"
},
{
"id": "p54",
"part": "ac",
"n": 54,
"q": "A 40 Ω X<sub>C</sub> and a 30 Ω R are in series across. Calculate Z.",
"ans": "Z = 50 Ω",
"audio": "assets/audio/prb-54.mp3",
"steps": [
{
"t": "الممانعة في التوالي",
"l": [
"Z = √(R<sup>2</sup> + X<sub>C</sub><sup>2</sup>)",
"Z = √(30<sup>2</sup> + 40<sup>2</sup>) = √2500 = 50 Ω"
]
}
],
"say": "المسألة الأربعة وخمسين: مقاومة تلاتين أوم على التوالي مع مفاعلة سعوية أربعين أوم. الممانعة جذر تلاتين تربيع زائد أربعين تربيع، يعني جذر ألفين وخمسمية، بخمسين أوم.",
"kind": "steps"
}
]
});
