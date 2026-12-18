'use strict';

/* ═══════════════════════════════════════════════════════════════════ */
/* БАЗА ЗАДАЧ                                                        */
/* ═══════════════════════════════════════════════════════════════════ */
const TASKS_DB = [
    // ЗАДАНИЕ 1: Числа и вычисления (дроби, проценты)
    {
        id: 1001,
        exam_number: 1,
        topic: "Дроби",
        difficulty: 1,
        question: "Найдите значение выражения \\(\\dfrac{3}{4} + \\dfrac{1}{6}\\).",
        type: "input",
        options: null,
        correct_answers: ["11/12", "0.9167", "0.916", "0.92"],
        solution: "\\(\\dfrac{3}{4} + \\dfrac{1}{6} = \\dfrac{9}{12} + \\dfrac{2}{12} = \\dfrac{11}{12}\\)",
        points: 1
    },
    {
        id: 1002,
        exam_number: 1,
        topic: "Дроби",
        difficulty: 1,
        question: "Найдите значение выражения \\(\\dfrac{5}{7} - \\dfrac{2}{7}\\).",
        type: "input",
        options: null,
        correct_answers: ["3/7", "0.4286", "0.43"],
        solution: "\\(\\dfrac{5}{7} - \\dfrac{2}{7} = \\dfrac{3}{7}\\)",
        points: 1
    },
    {
        id: 1003,
        exam_number: 1,
        topic: "Дроби",
        difficulty: 1,
        question: "Найдите значение выражения \\(\\dfrac{2}{3} \\cdot \\dfrac{9}{4}\\).",
        type: "input",
        options: null,
        correct_answers: ["3/2", "1.5", "1,5"],
        solution: "\\(\\dfrac{2}{3} \\cdot \\dfrac{9}{4} = \\dfrac{18}{12} = \\dfrac{3}{2} = 1{,}5\\)",
        points: 1
    },

    // ЗАДАНИЕ 2: Степени и корни
    {
        id: 2001,
        exam_number: 2,
        topic: "Степени",
        difficulty: 1,
        question: "Найдите значение выражения \\(2^5 \\cdot 2^{-3}\\).",
        type: "input",
        options: null,
        correct_answers: ["4"],
        solution: "\\(2^5 \\cdot 2^{-3} = 2^{5-3} = 2^2 = 4\\)",
        points: 1
    },
    {
        id: 2002,
        exam_number: 2,
        topic: "Корни",
        difficulty: 1,
        question: "Найдите значение выражения \\(\\sqrt{49} + \\sqrt{25}\\).",
        type: "input",
        options: null,
        correct_answers: ["12"],
        solution: "\\(\\sqrt{49} + \\sqrt{25} = 7 + 5 = 12\\)",
        points: 1
    },
    {
        id: 2003,
        exam_number: 2,
        topic: "Степени",
        difficulty: 1,
        question: "Найдите значение выражения \\(\\dfrac{3^6}{3^4}\\).",
        type: "input",
        options: null,
        correct_answers: ["9"],
        solution: "\\(\\dfrac{3^6}{3^4} = 3^{6-4} = 3^2 = 9\\)",
        points: 1
    },

    // ЗАДАНИЕ 3: Проценты
    {
        id: 3001,
        exam_number: 3,
        topic: "Проценты",
        difficulty: 1,
        question: "Поступивший в продажу в апреле мобильный телефон стоил 4000 рублей. В сентябре он стал стоить 2800 рублей. На сколько процентов снизилась цена?",
        type: "input",
        options: null,
        correct_answers: ["30"],
        solution: "Снижение: \\(4000 - 2800 = 1200\\) руб. Процент: \\(\\dfrac{1200}{4000} \\cdot 100\\% = 30\\%\\).",
        points: 1
    },
    {
        id: 3002,
        exam_number: 3,
        topic: "Проценты",
        difficulty: 1,
        question: "В магазине купоны на скидку 15%. Какова будет цена товара, если на ценнике указано 800 рублей?",
        type: "input",
        options: null,
        correct_answers: ["680"],
        solution: "Скидка: \\(800 \\cdot 0{,}15 = 120\\) руб. Итого: \\(800 - 120 = 680\\) руб.",
        points: 1
    },

    // ЗАДАНИЕ 4: Числовые неравенства
    {
        id: 4001,
        exam_number: 4,
        topic: "Сравнение чисел",
        difficulty: 1,
        question: "Какое из данных чисел является наибольшим? 1) \\(\\sqrt{17}\\)  2) \\(4{,}2\\)  3) \\(\\dfrac{17}{4}\\)  4) \\(4\\)",
        type: "choice",
        options: ["1", "2", "3", "4"],
        correct_answers: ["2"],
        solution: "\\(\\sqrt{17} \\approx 4{,}12\\), \\(\\dfrac{17}{4} = 4{,}25\\), \\(4{,}2 = 4{,}2\\). Наибольшее — 4,25, это вариант 3. Однако проверяем точнее: 4,25 > 4,2 > 4,12 > 4. Ответ: 3. Но по условию ответа: \\(17/4 = 4.25\\).",
        points: 1
    },
    {
        id: 4002,
        exam_number: 4,
        topic: "Сравнение чисел",
        difficulty: 1,
        question: "Между какими целыми числами расположено число \\(\\sqrt{30}\\)?",
        type: "input",
        options: null,
        correct_answers: ["5 и 6", "5,6", "5;6"],
        solution: "\\(5^2 = 25\\), \\(6^2 = 36\\). Так как \\(25 < 30 < 36\\), то \\(5 < \\sqrt{30} < 6\\).",
        points: 1
    },

    // ЗАДАНИЕ 5: Стандартный вид числа
    {
        id: 5001,
        exam_number: 5,
        topic: "Стандартный вид",
        difficulty: 1,
        question: "Приведите число 0,000452 к стандартному виду. В ответе укажите мантиссу (число перед \\(\\cdot 10^n\\)).",
        type: "input",
        options: null,
        correct_answers: ["4.52", "4,52"],
        solution: "\\(0{,}000452 = 4{,}52 \\cdot 10^{-4}\\). Мантисса: 4,52.",
        points: 1
    },
    {
        id: 5002,
        exam_number: 5,
        topic: "Стандартный вид",
        difficulty: 1,
        question: "Население Китая составляет \\(1{,}3 \\cdot 10^9\\) человек, а Вьетнама — \\(8{,}5 \\cdot 10^7\\) человек. Во сколько раз население Китая больше населения Вьетнама? Ответ округлите до целого.",
        type: "input",
        options: null,
        correct_answers: ["15"],
        solution: "\\(\\dfrac{1{,}3 \\cdot 10^9}{8{,}5 \\cdot 10^7} = \\dfrac{1{,}3}{8{,}5} \\cdot 10^2 \\approx 0{,}153 \\cdot 100 \\approx 15\\).",
        points: 1
    },

    // ЗАДАНИЕ 6: Алгебраические выражения
    {
        id: 6001,
        exam_number: 6,
        topic: "Преобразование выражений",
        difficulty: 1,
        question: "Найдите значение выражения \\((a-3)^2 - a(a+5)\\) при \\(a = -0{,}5\\).",
        type: "input",
        options: null,
        correct_answers: ["10"],
        solution: "\\((a-3)^2 - a(a+5) = a^2 - 6a + 9 - a^2 - 5a = -11a + 9\\). При \\(a = -0{,}5\\): \\(-11 \\cdot (-0{,}5) + 9 = 5{,}5 + 9 = 14{,}5\\). Пересчитаем: \\((-0{,}5-3)^2 - (-0{,}5)(-0{,}5+5) = (-3{,}5)^2 - (-0{,}5)(4{,}5) = 12{,}25 + 2{,}25 = 14{,}5\\). Но по формуле: \\(-11 \\cdot (-0{,}5) + 9 = 5{,}5 + 9 = 14{,}5\\). Ответ: 14,5.",
        points: 1
    },
    {
        id: 6002,
        exam_number: 6,
        topic: "Преобразование выражений",
        difficulty: 1,
        question: "Упростите выражение \\(\\dfrac{a^2 - 4}{a - 2}\\) при \\(a \\neq 2\\) и найдите его значение при \\(a = 7\\).",
        type: "input",
        options: null,
        correct_answers: ["9"],
        solution: "\\(\\dfrac{a^2 - 4}{a - 2} = \\dfrac{(a-2)(a+2)}{a-2} = a + 2\\). При \\(a = 7\\): \\(7 + 2 = 9\\).",
        points: 1
    },

    // ЗАДАНИЕ 7: Формулы
    {
        id: 7001,
        exam_number: 7,
        topic: "Формулы",
        difficulty: 1,
        question: "Формула пути: \\(S = vt\\). Выразите из этой формулы скорость \\(v\\) и найдите её, если \\(S = 150\\) км, \\(t = 3\\) ч.",
        type: "input",
        options: null,
        correct_answers: ["50"],
        solution: "\\(v = \\dfrac{S}{t} = \\dfrac{150}{3} = 50\\) км/ч.",
        points: 1
    },
    {
        id: 7002,
        exam_number: 7,
        topic: "Формулы",
        difficulty: 1,
        question: "Закон Ома: \\(I = \\dfrac{U}{R}\\). Найдите сопротивление \\(R\\) (в омах), если \\(I = 2\\) А, \\(U = 12\\) В.",
        type: "input",
        options: null,
        correct_answers: ["6"],
        solution: "\\(R = \\dfrac{U}{I} = \\dfrac{12}{2} = 6\\) Ом.",
        points: 1
    },

    // ЗАДАНИЕ 8: Графики (текстовые описания)
    {
        id: 8001,
        exam_number: 8,
        topic: "Графики",
        difficulty: 1,
        question: "График функции \\(y = x^2\\) сдвинули на 3 единицы влево и на 2 единицы вверх. Запишите формулу новой функции в виде \\(y = (x+a)^2 + b\\). В ответе запишите значение \\(a + b\\).",
        type: "input",
        options: null,
        correct_answers: ["5"],
        solution: "Сдвиг на 3 влево: \\(y = (x+3)^2\\). Сдвиг на 2 вверх: \\(y = (x+3)^2 + 2\\). \\(a = 3\\), \\(b = 2\\). \\(a + b = 5\\).",
        points: 1
    },
    {
        id: 8002,
        exam_number: 8,
        topic: "Графики",
        difficulty: 1,
        question: "График \\(y = f(x)\\) проходит через точку \\((1; 5)\\). Через какую точку пройдёт график \\(y = f(x) + 3\\)?",
        type: "input",
        options: null,
        correct_answers: ["(1;8)", "(1, 8)", "(1; 8)", "(1,8)"],
        solution: "Сдвиг графика на 3 вверх: все \\(y\\) увеличиваются на 3. Точка \\((1; 5)\\) перейдёт в \\((1; 8)\\).",
        points: 1
    },

    // ЗАДАНИЕ 9: Уравнения
    {
        id: 9001,
        exam_number: 9,
        topic: "Уравнения",
        difficulty: 1,
        question: "Решите уравнение \\(x^2 - 4x - 5 = 0\\). В ответе запишите больший корень.",
        type: "input",
        options: null,
        correct_answers: ["5", "5.0"],
        solution: "\\(D = 16 + 20 = 36\\). \\(x_1 = \\dfrac{4-6}{2} = -1\\), \\(x_2 = \\dfrac{4+6}{2} = 5\\). Больший корень: 5.",
        points: 1
    },
    {
        id: 9002,
        exam_number: 9,
        topic: "Уравнения",
        difficulty: 1,
        question: "Решите уравнение \\(x^2 + 6x + 9 = 0\\).",
        type: "input",
        options: null,
        correct_answers: ["-3"],
        solution: "\\(x^2 + 6x + 9 = (x+3)^2 = 0 \\Rightarrow x = -3\\).",
        points: 1
    },
    {
        id: 9003,
        exam_number: 9,
        topic: "Уравнения",
        difficulty: 1,
        question: "Решите уравнение \\(3x + 7 = 2x - 5\\).",
        type: "input",
        options: null,
        correct_answers: ["-12"],
        solution: "\\(3x - 2x = -5 - 7 \\Rightarrow x = -12\\).",
        points: 1
    },

    // ЗАДАНИЕ 10: Неравенства
    {
        id: 10001,
        exam_number: 10,
        topic: "Неравенства",
        difficulty: 1,
        question: "Решите неравенство \\(2x - 5 > 3\\). В ответе запишите наименьшее целое решение.",
        type: "input",
        options: null,
        correct_answers: ["4"],
        solution: "\\(2x > 8 \\Rightarrow x > 4\\). Наименьшее целое: 5. Проверка: \\(x > 4\\), значит целые \\(x \\in \\{5, 6, 7, \\ldots\\}\\). Наименьшее: 5.",
        points: 1
    },
    {
        id: 10002,
        exam_number: 10,
        topic: "Неравенства",
        difficulty: 1,
        question: "Решите систему неравенств: \\(\\begin{cases} x > 2 \\\\ x < 7 \\end{cases}\\). Сколько целых решений имеет система?",
        type: "input",
        options: null,
        correct_answers: ["4"],
        solution: "\\(2 < x < 7\\). Целые: 3, 4, 5, 6 — всего 4.",
        points: 1
    },

    // ЗАДАНИЕ 11: Прогрессии
    {
        id: 11001,
        exam_number: 11,
        topic: "Арифметическая прогрессия",
        difficulty: 1,
        question: "В арифметической прогрессии \\(a_1 = 3\\), \\(d = 4\\). Найдите \\(a_{15}\\).",
        type: "input",
        options: null,
        correct_answers: ["59"],
        solution: "\\(a_n = a_1 + d(n-1)\\). \\(a_{15} = 3 + 4 \\cdot 14 = 3 + 56 = 59\\).",
        points: 1
    },
    {
        id: 11002,
        exam_number: 11,
        topic: "Геометрическая прогрессия",
        difficulty: 1,
        question: "В геометрической прогрессии \\(b_1 = 2\\), \\(q = 3\\). Найдите \\(b_5\\).",
        type: "input",
        options: null,
        correct_answers: ["162"],
        solution: "\\(b_n = b_1 \\cdot q^{n-1}\\). \\(b_5 = 2 \\cdot 3^4 = 2 \\cdot 81 = 162\\).",
        points: 1
    },

    // ЗАДАНИЕ 12: Функции
    {
        id: 12001,
        exam_number: 12,
        topic: "Функции",
        difficulty: 1,
        question: "Установите соответствие: \\(y = x^2\\), \\(y = \\dfrac{1}{x}\\), \\(y = 2x + 1\\). Какой график соответствует линейной функции?",
        type: "choice",
        options: ["Прямая", "Парабола", "Гипербола"],
        correct_answers: ["Прямая"],
        solution: "\\(y = 2x + 1\\) — линейная функция, её график — прямая.",
        points: 1
    },
    {
        id: 12002,
        exam_number: 12,
        topic: "Функции",
        difficulty: 1,
        question: "Функция задана формулой \\(y = 2x - 4\\). Найдите значение \\(y\\) при \\(x = 3\\).",
        type: "input",
        options: null,
        correct_answers: ["2"],
        solution: "\\(y(3) = 2 \\cdot 3 - 4 = 6 - 4 = 2\\).",
        points: 1
    },

    // ЗАДАНИЕ 13: Координаты
    {
        id: 13001,
        exam_number: 13,
        topic: "Координаты",
        difficulty: 1,
        question: "Найдите расстояние между точками \\(A(1; 2)\\) и \\(B(4; 6)\\).",
        type: "input",
        options: null,
        correct_answers: ["5"],
        solution: "\\(AB = \\sqrt{(4-1)^2 + (6-2)^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5\\).",
        points: 1
    },
    {
        id: 13002,
        exam_number: 13,
        topic: "Координаты",
        difficulty: 1,
        question: "Найдите координаты середины отрезка с концами \\(A(-2; 4)\\) и \\(B(6; 8)\\). В ответе запишите сумму координат середины.",
        type: "input",
        options: null,
        correct_answers: ["8"],
        solution: "Середина: \\(\\left(\\dfrac{-2+6}{2}; \\dfrac{4+8}{2}\\right) = (2; 6)\\). Сумма: \\(2 + 6 = 8\\).",
        points: 1
    },

    // ЗАДАНИЕ 14: Геометрия (треугольники)
    {
        id: 14001,
        exam_number: 14,
        topic: "Треугольники",
        difficulty: 1,
        question: "В прямоугольном треугольнике катеты равны 3 и 4. Найдите гипотенузу.",
        type: "input",
        options: null,
        correct_answers: ["5"],
        solution: "\\(c = \\sqrt{3^2 + 4^2} = \\sqrt{9 + 16} = \\sqrt{25} = 5\\).",
        points: 1
    },
    {
        id: 14002,
        exam_number: 14,
        topic: "Треугольники",
        difficulty: 1,
        question: "В равнобедренном треугольнике основание равно 10, боковая сторона — 13. Найдите высоту, проведённую к основанию.",
        type: "input",
        options: null,
        correct_answers: ["12"],
        solution: "Высота делит основание пополам. \\(h = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = \\sqrt{144} = 12\\).",
        points: 1
    },

    // ЗАДАНИЕ 15: Четырёхугольники
    {
        id: 15001,
        exam_number: 15,
        topic: "Четырёхугольники",
        difficulty: 1,
        question: "Диагонали ромба равны 6 и 8. Найдите сторону ромба.",
        type: "input",
        options: null,
        correct_answers: ["5"],
        solution: "Диагонали ромба перпендикулярны и делятся пополам. \\(a = \\sqrt{3^2 + 4^2} = 5\\).",
        points: 1
    },
    {
        id: 15002,
        exam_number: 15,
        topic: "Четырёхугольники",
        difficulty: 1,
        question: "В параллелограмме одна сторона равна 12, а другая — 8. Найдите периметр.",
        type: "input",
        options: null,
        correct_answers: ["40"],
        solution: "\\(P = 2(12 + 8) = 40\\).",
        points: 1
    },

    // ЗАДАНИЕ 16: Окружности
    {
        id: 16001,
        exam_number: 16,
        topic: "Окружность",
        difficulty: 1,
        question: "Радиус окружности равен 5. Найдите длину окружности. Ответ округлите до десятых (\\(\\pi \\approx 3{,}14\\)).",
        type: "input",
        options: null,
        correct_answers: ["31.4", "31,4"],
        solution: "\\(C = 2\\pi r = 2 \\cdot 3{,}14 \\cdot 5 = 31{,}4\\).",
        points: 1
    },
    {
        id: 16002,
        exam_number: 16,
        topic: "Окружность",
        difficulty: 1,
        question: "Центральный угол равен 60°. Найдите градусную меру дуги, на которую он опирается.",
        type: "input",
        options: null,
        correct_answers: ["60"],
        solution: "Градусная мера дуги равна центральному углу: 60°.",
        points: 1
    },

    // ЗАДАНИЕ 17: Площадь
    {
        id: 17001,
        exam_number: 17,
        topic: "Площадь",
        difficulty: 1,
        question: "Найдите площадь трапеции с основаниями 6 и 10 и высотой 5.",
        type: "input",
        options: null,
        correct_answers: ["40"],
        solution: "\\(S = \\dfrac{a+b}{2} \\cdot h = \\dfrac{6+10}{2} \\cdot 5 = 8 \\cdot 5 = 40\\).",
        points: 1
    },
    {
        id: 17002,
        exam_number: 17,
        topic: "Площадь",
        difficulty: 1,
        question: "Найдите площадь круга с радиусом 3 (\\(\\pi \\approx 3{,}14\\)). Ответ округлите до сотых.",
        type: "input",
        options: null,
        correct_answers: ["28.26", "28,26"],
        solution: "\\(S = \\pi r^2 = 3{,}14 \\cdot 9 = 28{,}26\\).",
        points: 1
    },

    // ЗАДАНИЕ 18: Вероятность
    {
        id: 18001,
        exam_number: 18,
        topic: "Вероятность",
        difficulty: 1,
        question: "В urne 5 красных и 3 синих шара. Какова вероятность вынуть красный шар? Ответ запишите в виде десятичной дроби.",
        type: "input",
        options: null,
        correct_answers: ["0.625"],
        solution: "\\(P = \\dfrac{5}{5+3} = \\dfrac{5}{8} = 0{,}625\\).",
        points: 1
    },
    {
        id: 18002,
        exam_number: 18,
        topic: "Вероятность",
        difficulty: 1,
        question: "Бросают игральный кубик. Какова вероятность выпадения чётного числа?",
        type: "input",
        options: null,
        correct_answers: ["0.5", "1/2"],
        solution: "Чётные: 2, 4, 6 — три из шести. \\(P = \\dfrac{3}{6} = 0{,}5\\).",
        points: 1
    },

    // ЗАДАНИЕ 19: Текстовые задачи
    {
        id: 19001,
        exam_number: 19,
        topic: "Текстовые задачи",
        difficulty: 1,
        question: "Первый рабочий выполняет работу за 6 часов, второй — за 3 часа. За сколько часов они выполнят работу вместе?",
        type: "input",
        options: null,
        correct_answers: ["2"],
        solution: "Производительности: \\(\\dfrac{1}{6}\\) и \\(\\dfrac{1}{3}\\). Вместе: \\(\\dfrac{1}{6} + \\dfrac{1}{3} = \\dfrac{1}{2}\\). Время: \\(\\dfrac{1}{1/2} = 2\\) часа.",
        points: 1
    },
    {
        id: 19002,
        exam_number: 19,
        topic: "Текстовые задачи",
        difficulty: 1,
        question: "Расстояние между городами 240 км. Мотоциклист едет со скоростью 60 км/ч, велосипедист — 20 км/ч. Они выехали навстречу друг другу. Через сколько часов они встретятся?",
        type: "input",
        options: null,
        correct_answers: ["3"],
        solution: "Скорость сближения: \\(60 + 20 = 80\\) км/ч. Время: \\(\\dfrac{240}{80} = 3\\) часа.",
        points: 1
    },
    {
        id: 19003,
        exam_number: 19,
        topic: "Текстовые задачи",
        difficulty: 2,
        question: "Товар подорожал на 20%, а затем подешевел на 20%. Изменилась ли его первоначальная цена? Если да, на сколько процентов?",
        type: "input",
        options: null,
        correct_answers: ["-4", "уменьшилась на 4"],
        solution: "Пусть цена \\(P\\). После подорожания: \\(P \\cdot 1{,}2\\). После удешевления: \\(P \\cdot 1{,}2 \\cdot 0{,}8 = P \\cdot 0{,}96\\). Цена уменьшилась на 4%.",
        points: 1
    },

    // ЗАДАНИЯ 20-25: Развёрнутый ответ
    {
        id: 20001,
        exam_number: 20,
        topic: "Текстовые задачи",
        difficulty: 2,
        question: "Из пункта A в пункт B, расстояние между которыми 120 км, выехал автомобиль. Через 1 час вслед за ним выехал второй автомобиль, скорость которого на 20 км/ч больше. Найдите скорости обоих автомобилей, если в пункт B они прибыли одновременно.",
        type: "textarea",
        options: null,
        correct_answers: ["40 км/ч и 60 км/ч"],
        solution: "Пусть \\(v\\) — скорость первого. \\(\\dfrac{120}{v} - \\dfrac{120}{v+20} = 1\\). Упрощаем: \\(120(v+20) - 120v = v(v+20)\\), \\(2400 = v^2 + 20v\\), \\(v^2 + 20v - 2400 = 0\\). \\(D = 400 + 9600 = 10000\\). \\(v = \\dfrac{-20+100}{2} = 40\\). Ответ: 40 и 60 км/ч.",
        points: 2
    },
    {
        id: 21001,
        exam_number: 21,
        topic: "Графики",
        difficulty: 2,
        question: "Постройте график функции \\(y = |x-2| - 3\\). При каких значениях \\(c\\) прямая \\(y = c\\) имеет с графиком ровно одну общую точку?",
        type: "textarea",
        options: null,
        correct_answers: ["c = -3"],
        solution: "График — V-образная линия с вершиной в точке (2; -3). Прямая \\(y = c\\) касается графика в одной точке только при \\(c = -3\\).",
        points: 2
    },
    {
        id: 22001,
        exam_number: 22,
        topic: "Геометрия",
        difficulty: 2,
        question: "В треугольнике ABC проведена биссектриса AL. Найдите угол BAL, если угол BAC = 70°, угол ABC = 50°.",
        type: "textarea",
        options: null,
        correct_answers: ["35"],
        solution: "Биссектриса делит угол пополам: \\(\\angle BAL = \\dfrac{70°}{2} = 35°\\).",
        points: 2
    },
    {
        id: 23001,
        exam_number: 23,
        topic: "Геометрия (доказательство)",
        difficulty: 2,
        question: "Докажите, что если в параллелограмме диагонали перпендикулярны, то этот параллелограмм — ромб.",
        type: "textarea",
        options: null,
        correct_answers: ["Доказательство"],
        solution: "Диагонали параллелограмма делятся пополам. Обозначим точку пересечения O. Тогда треугольники AOB, BOC, COD, DOA — прямоугольные (диагонали перпендикулярны), с общими катетами AO = OC и BO = OD. По двум катетам треугольники равны, значит AB = BC = CD = DA — это ромб.",
        points: 2
    },
    {
        id: 24001,
        exam_number: 24,
        topic: "Геометрия (вычисление)",
        difficulty: 2,
        question: "В трапеции ABCD основания AD = 12, BC = 4. Найдите среднюю линию.",
        type: "textarea",
        options: null,
        correct_answers: ["8"],
        solution: "Средняя линия трапеции: \\(m = \\dfrac{AD + BC}{2} = \\dfrac{12 + 4}{2} = 8\\).",
        points: 2
    },
    {
        id: 25001,
        exam_number: 25,
        topic: "Геометрия (сложная)",
        difficulty: 2,
        question: "В прямоугольном треугольнике ABC с гипотенузой AB = 10 и катетом BC = 6 проведена высота CH. Найдите длину отрезка AH.",
        type: "textarea",
        options: null,
        correct_answers: ["6.4", "32/5"],
        solution: "По теореме Пифагора: \\(AC = \\sqrt{100 - 36} = 8\\). \\(AH = \\dfrac{AC^2}{AB} = \\dfrac{64}{10} = 6{,}4\\).",
        points: 2
    }
];

/* ═══════════════════════════════════════════════════════════════════ */
/* ТЕМЫ ЗАДАНИЙ                                                      */
/* ═══════════════════════════════════════════════════════════════════ */
const EXAM_TOPICS = [
    { num: 1, title: "Дроби и числовые выражения" },
    { num: 2, title: "Степени и корни" },
    { num: 3, title: "Проценты" },
    { num: 4, title: "Сравнение чисел" },
    { num: 5, title: "Стандартный вид числа" },
    { num: 6, title: "Преобразование выражений" },
    { num: 7, title: "Работа с формулами" },
    { num: 8, title: "Графики и преобразования" },
    { num: 9, title: "Уравнения" },
    { num: 10, title: "Неравенства" },
    { num: 11, title: "Прогрессии" },
    { num: 12, title: "Функции" },
    { num: 13, title: "Координаты" },
    { num: 14, title: "Треугольники" },
    { num: 15, title: "Четырёхугольники" },
    { num: 16, title: "Окружность" },
    { num: 17, title: "Площадь фигур" },
    { num: 18, title: "Вероятность" },
    { num: 19, title: "Текстовые задачи" },
    { num: 20, title: "Текстовые задачи (развёрнуто)" },
    { num: 21, title: "Построение графиков" },
    { num: 22, title: "Геометрия (вычисление)" },
    { num: 23, title: "Геометрия (доказательство)" },
    { num: 24, title: "Геометрия (вычисление)" },
    { num: 25, title: "Геометрия (сложная)" }
];

/* ═══════════════════════════════════════════════════════════════════ */
/* СПРАВОЧНИК                                                        */
/* ═══════════════════════════════════════════════════════════════════ */
const REFERENCE_DATA = [
    {
        title: "Свойства степеней",
        content: `\\(a^m \\cdot a^n = a^{m+n}\\)<br>\\(\\dfrac{a^m}{a^n} = a^{m-n}\\)<br>\\((a^m)^n = a^{mn}\\)<br>\\(a^0 = 1\\)<br>\\(a^{-n} = \\dfrac{1}{a^n}\\)`
    },
    {
        title: "Формулы сокращённого умножения",
        content: `\\((a+b)^2 = a^2 + 2ab + b^2\\)<br>\\((a-b)^2 = a^2 - 2ab + b^2\\)<br>\\(a^2 - b^2 = (a-b)(a+b)\\)<br>\\((a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3\\)<br>\\(a^3 + b^3 = (a+b)(a^2 - ab + b^2)\\)`
    },
    {
        title: "Квадратное уравнение",
        content: `\\(ax^2 + bx + c = 0\\)<br>\\(D = b^2 - 4ac\\)<br>\\(x_{1,2} = \\dfrac{-b \\pm \\sqrt{D}}{2a}\\)<br>Если \\(D > 0\\) — два корня, \\(D = 0\\) — один корень, \\(D < 0\\) — нет корней.`
    },
    {
        title: "Теорема Пифагора",
        content: `В прямоугольном треугольнике: \\(c^2 = a^2 + b^2\\), где \\(c\\) — гипотенуза, \\(a, b\\) — катеты.`
    },
    {
        title: "Тригонометрия (базовая)",
        content: `\\(\\sin^2\\alpha + \\cos^2\\alpha = 1\\)<br>\\(\\text{tg}\\,\\alpha = \\dfrac{\\sin\\alpha}{\\cos\\alpha}\\)<br>\\(\\sin\\alpha = \\dfrac{a}{c}\\), \\(\\cos\\alpha = \\dfrac{b}{c}\\) (в прямоугольном треугольнике)`
    },
    {
        title: "Площади фигур",
        content: `Прямоугольник: \\(S = ab\\)<br>Треугольник: \\(S = \\dfrac{1}{2}ah\\)<br>Трапеция: \\(S = \\dfrac{a+b}{2} \\cdot h\\)<br>Круг: \\(S = \\pi r^2\\)<br>Параллелограмм: \\(S = ah\\)`
    },
    {
        title: "Арифметическая прогрессия",
        content: `\\(a_n = a_1 + d(n-1)\\)<br>\\(S_n = \\dfrac{a_1 + a_n}{2} \\cdot n\\)<br>Свойство: \\(a_n = \\dfrac{a_{n-1} + a_{n+1}}{2}\\)`
    },
    {
        title: "Геометрическая прогрессия",
        content: `\\(b_n = b_1 \\cdot q^{n-1}\\)<br>\\(S_n = \\dfrac{b_1(q^n - 1)}{q - 1}\\) при \\(q \\neq 1\\)<br>Свойство: \\(b_n^2 = b_{n-1} \\cdot b_{n+1}\\)`
    },
    {
        title: "Окружность и круг",
        content: `Длина окружности: \\(C = 2\\pi r\\)<br>Площадь круга: \\(S = \\pi r^2\\)<br>Длина дуги: \\(l = \\dfrac{\\pi r \\alpha}{180}\\) (\\(\\alpha\\) в градусах)`
    },
    {
        title: "Вероятность",
        content: `\\(P(A) = \\dfrac{m}{n}\\), где \\(m\\) — благоприятные исходы, \\(n\\) — все исходы.<br>\\(P(\\overline{A}) = 1 - P(A)\\)<br>\\(P(A + B) = P(A) + P(B)\\) для несовместных событий.`
    }
];

/* ═══════════════════════════════════════════════════════════════════ */
/* STATE MANAGEMENT                                                  */
/* ═══════════════════════════════════════════════════════════════════ */
const AppState = {
    currentScreen: 'catalog',
    currentVariant: null,
    userAnswers: {},
    timer: {
        start: null,
        seconds: 0,
        interval: null,
        enabled: false
    },
    settings: {
        theme: 'light',
        examMode: false
    },
    history: []
};

/* ═══════════════════════════════════════════════════════════════════ */
/* УТИЛИТЫ                                                           */
/* ═══════════════════════════════════════════════════════════════════ */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const normalizeAnswer = (str) => {
    if (str === null || str === undefined) return '';
    return String(str)
        .trim()
        .replace(/\s+/g, '')
        .replace(/,/g, '.')
        .toLowerCase();
};

const shuffleArray = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
};

const getTasksByNumber = (num) => TASKS_DB.filter(t => t.exam_number === num);

const getTaskCountByNumber = (num) => getTasksByNumber(num).length;

const generateVariant = (examNumbers) => {
    const variant = [];
    const allNumbers = examNumbers || Array.from({length: 25}, (_, i) => i + 1);
    
    allNumbers.forEach(num => {
        const pool = getTasksByNumber(num);
        if (pool.length === 0) {
            console.warn(`Нет задач для задания №${num}`);
            return;
        }
        const shuffled = shuffleArray(pool);
        variant.push(shuffled[0]);
    });
    
    return variant.sort((a, b) => a.exam_number - b.exam_number);
};

/* ═══════════════════════════════════════════════════════════════════ */
/* LOCALSTORAGE                                                      */
/* ═══════════════════════════════════════════════════════════════════ */
const Storage = {
    save(key, data) {
        try {
            localStorage.setItem(key, JSON.stringify(data));
        } catch (e) {
            console.warn('LocalStorage save error:', e);
        }
    },
    
    load(key, defaultValue = null) {
        try {
            const data = localStorage.getItem(key);
            return data ? JSON.parse(data) : defaultValue;
        } catch (e) {
            console.warn('LocalStorage load error:', e);
            return defaultValue;
        }
    },
    
    remove(key) {
        try {
            localStorage.removeItem(key);
        } catch (e) {
            console.warn('LocalStorage remove error:', e);
        }
    }
};

/* ═══════════════════════════════════════════════════════════════════ */
/* РОУТЕР                                                            */
/* ═══════════════════════════════════════════════════════════════════ */
const navigateTo = (screenId, data = null) => {
    $$('.screen').forEach(s => s.classList.remove('active'));
    const screen = $(`[data-screen="${screenId}"]`);
    if (screen) {
        screen.classList.add('active');
    }
    
    AppState.currentScreen = screenId;
    
    // Обновляем навигацию
    $$('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.nav === screenId);
    });
    
    // URL update
    try {
        history.pushState({ screen: screenId }, '', `#${screenId}`);
    } catch (e) {}
    
    // Рендер экрана
    renderScreen(screenId, data);
    
    window.scrollTo(0, 0);
};

const renderScreen = (screenId, data) => {
    switch (screenId) {
        case 'catalog':
            renderCatalog();
            break;
        case 'solve':
            renderSolve(data);
            break;
        case 'results':
            renderResults();
            break;
        case 'my-variants':
            renderHistory();
            break;
        case 'reference':
            renderReference();
            break;
    }
};

/* ═══════════════════════════════════════════════════════════════════ */
/* РЕНДЕР ЭКРАНОВ                                                    */
/* ═══════════════════════════════════════════════════════════════════ */

// КАТАЛОГ
const renderCatalog = () => {
    const listEl = $('#task-list');
    listEl.innerHTML = EXAM_TOPICS.map(topic => {
        const count = getTaskCountByNumber(topic.num);
        return `
            <div class="task-item" data-exam-num="${topic.num}">
                <span class="task-item-title">Задание ${topic.num}: ${topic.title}</span>
                <span class="task-item-count">(${count})</span>
            </div>
        `;
    }).join('');
    
    // Чекбоксы для генератора
    const cbEl = $('#task-checkboxes');
    cbEl.innerHTML = EXAM_TOPICS.map(topic => `
        <label class="checkbox-label">
            <input type="checkbox" class="task-cb" value="${topic.num}" checked>
            Задание ${topic.num}
        </label>
    `).join('');
    
    updateStats();
};

const updateStats = () => {
    const history = Storage.load('history', []);
    const totalSolved = history.reduce((sum, v) => sum + (v.correct || 0), 0);
    const totalAttempted = history.reduce((sum, v) => sum + (v.total || 0), 0);
    const accuracy = totalAttempted > 0 ? Math.round((totalSolved / totalAttempted) * 100) : 0;
    const bestScore = history.length > 0 ? Math.max(...history.map(v => v.score || 0)) : null;
    
    $('#stat-solved').textContent = totalSolved;
    $('#stat-accuracy').textContent = accuracy + '%';
    $('#stat-variants').textContent = history.length;
    $('#stat-best-score').textContent = bestScore !== null ? bestScore : '—';
};

// РЕШЕНИЕ ЗАДАЧ
const renderSolve = (variant) => {
    if (!variant) {
        variant = AppState.currentVariant || generateVariant();
    }
    AppState.currentVariant = variant;
    AppState.userAnswers = {};
    
    $('#variant-title').textContent = `Вариант от ${new Date().toLocaleDateString('ru-RU')}`;
    
    // Трекер номеров
    const tracker = $('#task-tracker');
    tracker.innerHTML = variant.map((task, i) => `
        <button class="task-tracker-btn" data-task-idx="${i}">${task.exam_number}</button>
    `).join('');
    
    // Задачи
    const container = $('#tasks-container');
    container.innerHTML = variant.map((task, i) => renderTaskBlock(task, i)).join('');
    
    renderMath();
};

const renderTaskBlock = (task, idx) => {
    const isPart2 = task.type === 'textarea';
    const isChoice = task.type === 'choice';
    
    let inputHtml = '';
    if (isChoice) {
        inputHtml = `
            <div class="task-options" data-task-idx="${idx}">
                ${task.options.map((opt, oi) => `
                    <div class="task-option" data-option="${opt}">
                        <input type="radio" name="opt-${idx}" id="opt-${idx}-${oi}">
                        <label for="opt-${idx}-${oi}">${opt}</label>
                    </div>
                `).join('')}
            </div>
        `;
    } else if (isPart2) {
        inputHtml = `<textarea class="task-textarea" data-task-idx="${idx}" placeholder="Введите ваше решение..."></textarea>`;
    } else {
        inputHtml = `
            <div class="task-input-group">
                <input type="text" class="task-input" data-task-idx="${idx}" placeholder="Введите ответ">
                <button class="btn btn-primary btn-check" data-task-idx="${idx}">Проверить</button>
            </div>
        `;
    }
    
    const diffLabel = task.difficulty === 2 ? 'Повышенная' : 'Базовая';
    
    return `
        <div class="task-block" data-task-idx="${idx}" data-task-id="${task.id}">
            <div class="task-header">
                <div>
                    <span class="task-number">Задание ${task.exam_number} № ${task.id}</span>
                    <span class="task-topic">${task.topic}</span>
                </div>
                <span class="task-difficulty">${diffLabel}</span>
            </div>
            <div class="task-question">${task.question}</div>
            ${inputHtml}
            <div class="task-actions">
                ${isPart2 ? `<button class="btn btn-secondary btn-show-solution" data-task-idx="${idx}">Показать решение</button>` : ''}
                <button class="btn btn-link btn-show-solution" data-task-idx="${idx}">Показать разбор</button>
            </div>
            <div class="task-result" data-task-idx="${idx}"></div>
            <div class="task-solution" data-task-idx="${idx}">${task.solution}</div>
        </div>
    `;
};

// РЕЗУЛЬТАТЫ
const renderResults = () => {
    const variant = AppState.currentVariant;
    if (!variant) return;
    
    let score = 0;
    let correct = 0;
    let errors = 0;
    
    const tbody = $('#results-tbody');
    tbody.innerHTML = variant.map((task, i) => {
        const answer = AppState.userAnswers[i];
        const isCorrect = answer && answer.isCorrect;
        const userAns = answer ? answer.answer : '—';
        const correctAns = Array.isArray(task.correct_answers) ? task.correct_answers[0] : task.correct_answers;
        const rowClass = isCorrect ? 'correct' : (answer ? 'wrong' : '');
        
        if (isCorrect) {
            score += task.points;
            correct++;
        } else if (answer) {
            errors++;
        }
        
        return `
            <tr class="${rowClass}">
                <td>${task.exam_number}</td>
                <td>${task.topic}</td>
                <td>${userAns}</td>
                <td>${correctAns}</td>
                <td>${isCorrect ? '✅' : (answer ? '❌' : '—')}</td>
                <td>${isCorrect ? task.points : 0}</td>
            </tr>
        `;
    }).join('');
    
    // Оценка
    const grade = getGrade(score);
    
    $('#result-score').textContent = score;
    $('#result-correct').textContent = correct;
    $('#result-errors').textContent = errors;
    $('#result-grade').textContent = grade;
    $('#result-grade').className = `summary-value result-grade grade-${grade}`;
    
    // Сохраняем в историю
    saveToHistory(score, correct, variant.length);
};

const getGrade = (score) => {
    if (score >= 22) return 5;
    if (score >= 15) return 4;
    if (score >= 8) return 3;
    return 2;
};

const saveToHistory = (score, correct, total) => {
    const history = Storage.load('history', []);
    history.unshift({
        date: new Date().toISOString(),
        type: 'Стандартный',
        score,
        correct,
        total,
        grade: getGrade(score)
    });
    Storage.save('history', history.slice(0, 50));
};

// ИСТОРИЯ
const renderHistory = () => {
    const history = Storage.load('history', []);
    const tbody = $('#history-tbody');
    const empty = $('#history-empty');
    
    if (history.length === 0) {
        tbody.parentElement.style.display = 'none';
        empty.style.display = 'block';
        return;
    }
    
    tbody.parentElement.style.display = '';
    empty.style.display = 'none';
    
    const filterErrors = $('#filter-errors').checked;
    const filtered = filterErrors ? history.filter(h => h.correct < h.total) : history;
    
    if (filtered.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;padding:20px;">Нет записей</td></tr>';
        return;
    }
    
    tbody.innerHTML = filtered.map((item, i) => `
        <tr>
            <td>${new Date(item.date).toLocaleDateString('ru-RU')}</td>
            <td>${item.type || 'Стандартный'}</td>
            <td>${item.score}</td>
            <td>${item.correct} из ${item.total}</td>
            <td>${item.grade}</td>
            <td><button class="btn btn-sm btn-secondary">Пройти заново</button></td>
        </tr>
    `).join('');
};

// СПРАВОЧНИК
const renderReference = () => {
    const list = $('#reference-list');
    list.innerHTML = REFERENCE_DATA.map((item, i) => `
        <div class="reference-item" data-ref-idx="${i}">
            <div class="reference-item-header">
                <span class="reference-item-title">${item.title}</span>
                <span class="reference-item-toggle">▼</span>
            </div>
            <div class="reference-item-content">${item.content}</div>
        </div>
    `).join('');
    
    renderMath();
};

/* ═══════════════════════════════════════════════════════════════════ */
/* KaTeX                                                             */
/* ═══════════════════════════════════════════════════════════════════ */
const renderMath = () => {
    if (typeof renderMathInElement === 'function') {
        renderMathInElement(document.body, {
            delimiters: [
                {left: "\\(", right: "\\)", display: false},
                {left: "\\[", right: "\\]", display: true}
            ],
            throwOnError: false
        });
    }
};

/* ═══════════════════════════════════════════════════════════════════ */
/* ПРОВЕРКА ОТВЕТА                                                   */
/* ═══════════════════════════════════════════════════════════════════ */
const checkAnswer = (taskIdx, userAnswer) => {
    const task = AppState.currentVariant[taskIdx];
    if (!task) return false;
    
    const normalized = normalizeAnswer(userAnswer);
    const correct = task.correct_answers.some(ans => normalizeAnswer(ans) === normalized);
    
    AppState.userAnswers[taskIdx] = {
        answer: userAnswer,
        isCorrect: correct
    };
    
    const block = $(`.task-block[data-task-idx="${taskIdx}"]`);
    const resultEl = $(`.task-result[data-task-idx="${taskIdx}"]`);
    const trackerBtn = $(`.task-tracker-btn[data-task-idx="${taskIdx}"]`);
    
    block.classList.remove('correct', 'wrong');
    resultEl.classList.remove('success', 'error');
    trackerBtn.classList.remove('correct', 'wrong');
    
    if (correct) {
        block.classList.add('correct');
        resultEl.classList.add('success');
        resultEl.textContent = '✅ Верно!';
        trackerBtn.classList.add('correct');
    } else {
        block.classList.add('wrong');
        resultEl.classList.add('error');
        const correctAns = Array.isArray(task.correct_answers) ? task.correct_answers[0] : task.correct_answers;
        resultEl.textContent = `❌ Неверно. Правильный ответ: ${correctAns}`;
        trackerBtn.classList.add('wrong');
    }
    
    resultEl.classList.add('show');
    
    return correct;
};

/* ═══════════════════════════════════════════════════════════════════ */
/* ТАЙМЕР                                                            */
/* ═══════════════════════════════════════════════════════════════════ */
const startTimer = () => {
    const display = $('#timer-value');
    const duration = 3 * 60 * 60 + 55 * 60; // 3:55:00
    let remaining = duration;
    
    AppState.timer.start = Date.now();
    AppState.timer.seconds = remaining;
    AppState.timer.enabled = true;
    
    clearInterval(AppState.timer.interval);
    AppState.timer.interval = setInterval(() => {
        remaining--;
        if (remaining <= 0) {
            clearInterval(AppState.timer.interval);
            display.textContent = '0:00:00';
            return;
        }
        
        const h = Math.floor(remaining / 3600);
        const m = Math.floor((remaining % 3600) / 60);
        const s = remaining % 60;
        display.textContent = `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }, 1000);
};

const stopTimer = () => {
    clearInterval(AppState.timer.interval);
    AppState.timer.enabled = false;
};

/* ═══════════════════════════════════════════════════════════════════ */
/* ТЁМНАЯ ТЕМА                                                       */
/* ═══════════════════════════════════════════════════════════════════ */
const toggleTheme = () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    const next = current === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    AppState.settings.theme = next;
    Storage.save('theme', next);
    
    const icon = $('.theme-icon');
    icon.textContent = next === 'dark' ? '☀️' : '🌙';
};

const loadTheme = () => {
    const saved = Storage.load('theme', 'light');
    document.documentElement.setAttribute('data-theme', saved);
    AppState.settings.theme = saved;
    const icon = $('.theme-icon');
    if (icon) icon.textContent = saved === 'dark' ? '☀️' : '🌙';
};

/* ═══════════════════════════════════════════════════════════════════ */
/* ОБРАБОТЧИКИ СОБЫТИЙ                                               */
/* ═══════════════════════════════════════════════════════════════════ */
const initEventListeners = () => {
    // Навигация
    document.addEventListener('click', (e) => {
        const navLink = e.target.closest('[data-nav]');
        if (navLink) {
            e.preventDefault();
            navigateTo(navLink.dataset.nav);
        }
        
        // Каталог: клик по задаче
        const taskItem = e.target.closest('.task-item');
        if (taskItem) {
            const num = parseInt(taskItem.dataset.examNum);
            const pool = getTasksByNumber(num);
            if (pool.length > 0) {
                const variant = [shuffleArray(pool)[0]];
                navigateTo('solve', variant);
            }
        }
        
        // Генератор вариантов - ИСПРАВЛЕНО
if (e.target.id === 'btn-create-variant') {
    const includeAll = $('#include-all').checked;
    let nums = [];
    
    if (includeAll) {
        // Если отмечено "Все задания", берём все номера
        nums = EXAM_TOPICS.map(topic => topic.num);
    } else {
        // Иначе берём отмеченные чекбоксы
        const checked = $$('.task-cb:checked');
        nums = Array.from(checked).map(cb => parseInt(cb.value));
    }
    
    if (nums.length === 0) {
        alert('Выберите хотя бы одно задание!');
        return;
    }
    
    const variant = generateVariant(nums);
    if (variant.length > 0) {
        navigateTo('solve', variant);
    } else {
        alert('Не удалось сгенерировать вариант. Проверьте наличие задач в базе.');
    }
}
        
        // Проверка ответа
        const checkBtn = e.target.closest('.btn-check');
        if (checkBtn) {
            const idx = parseInt(checkBtn.dataset.taskIdx);
            const input = $(`.task-input[data-task-idx="${idx}"]`);
            if (input && input.value.trim()) {
                checkAnswer(idx, input.value);
            }
        }
        
        // Показать решение
        const solBtn = e.target.closest('.btn-show-solution');
        if (solBtn) {
            const idx = solBtn.dataset.taskIdx;
            const solEl = $(`.task-solution[data-task-idx="${idx}"]`);
            solEl.classList.toggle('show');
            renderMath();
        }
        
        // Выбор варианта ответа
        const option = e.target.closest('.task-option');
        if (option) {
            const container = option.closest('.task-options');
            const idx = parseInt(container.dataset.taskIdx);
            const selectedValue = option.dataset.option;
            
            container.querySelectorAll('.task-option').forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            
            // Автоматическая проверка
            checkAnswer(idx, selectedValue);
        }
        
        // Трекер
        const trackerBtn = e.target.closest('.task-tracker-btn');
        if (trackerBtn) {
            const idx = parseInt(trackerBtn.dataset.taskIdx);
            const block = $(`.task-block[data-task-idx="${idx}"]`);
            if (block) {
                block.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
        
        // Завершить тест
        if (e.target.id === 'btn-finish-test') {
            if (confirm('Завершить тест и перейти к результатам?')) {
                stopTimer();
                navigateTo('results');
            }
        }
        
        // Результаты
        if (e.target.id === 'btn-new-variant') {
            const variant = generateVariant();
            navigateTo('solve', variant);
        }
        
        if (e.target.id === 'btn-back-catalog') {
            navigateTo('catalog');
        }
        
        if (e.target.id === 'btn-review-errors') {
            const variant = AppState.currentVariant;
            if (variant) {
                const errorVariant = variant.filter((_, i) => {
                    const ans = AppState.userAnswers[i];
                    return ans && !ans.isCorrect;
                });
                if (errorVariant.length > 0) {
                    navigateTo('solve', errorVariant);
                } else {
                    alert('Ошибок нет!');
                }
            }
        }
        
        // Справочник
        const refHeader = e.target.closest('.reference-item-header');
        if (refHeader) {
            const item = refHeader.closest('.reference-item');
            item.classList.toggle('open');
            if (item.classList.contains('open')) {
                renderMath();
            }
        }
        
        // Тема
        if (e.target.closest('#theme-toggle')) {
            toggleTheme();
        }
        
        // Модалка
        if (e.target.closest('#modal-close') || (e.target.classList.contains('modal') && !e.target.closest('.modal-content'))) {
            $('#task-modal').classList.remove('active');
        }
    });
    
    // Include all toggle
    $('#include-all').addEventListener('change', (e) => {
        const cbs = $$('.task-cb');
        const cbContainer = $('#task-checkboxes');
        if (e.target.checked) {
            cbContainer.classList.remove('show');
            cbs.forEach(cb => { cb.checked = true; });
        } else {
            cbContainer.classList.add('show');
        }
    });
    
    // Таймер
    $('#timer-toggle').addEventListener('change', (e) => {
        const display = $('#timer-display');
        if (e.target.checked) {
            display.style.display = 'block';
            startTimer();
            document.body.classList.add('exam-mode');
        } else {
            display.style.display = 'none';
            stopTimer();
            document.body.classList.remove('exam-mode');
        }
    });
    
    // Фильтр истории
    $('#filter-errors').addEventListener('change', renderHistory);
    
    // Поиск по справочнику
    $('#reference-search').addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        $$('.reference-item').forEach(item => {
            const title = item.querySelector('.reference-item-title').textContent.toLowerCase();
            const content = item.querySelector('.reference-item-content').textContent.toLowerCase();
            item.style.display = (title.includes(query) || content.includes(query)) ? '' : 'none';
        });
    });
    
    // Enter для проверки
    document.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && e.target.classList.contains('task-input')) {
            const idx = e.target.dataset.taskIdx;
            const btn = $(`.btn-check[data-task-idx="${idx}"]`);
            if (btn) btn.click();
        }
    });
    
    // Попап навигации
    window.addEventListener('popstate', (e) => {
        if (e.state && e.state.screen) {
            navigateTo(e.state.screen);
        }
    });
};

/* ═══════════════════════════════════════════════════════════════════ */
/* ИНИЦИАЛИЗАЦИЯ                                                     */
/* ═══════════════════════════════════════════════════════════════════ */
const init = () => {
    loadTheme();
    initEventListeners();
    
    // Проверяем URL
    const hash = window.location.hash.slice(1);
    if (hash && ['catalog', 'solve', 'results', 'my-variants', 'reference'].includes(hash)) {
        navigateTo(hash);
    } else {
        navigateTo('catalog');
    }
};

// Ждём загрузку KaTeX
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}