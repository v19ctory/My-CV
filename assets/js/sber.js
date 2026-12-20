// --- ДАННЫЕ ДЛЯ ИНТЕРАКТИВНЫХ КОМПОНЕНТОВ ---

// 1. Данные по навыкам по категориям
const skillsData = {
    all: {
        labels: ['SQL & Greenplum', 'Power BI / BI-системы', 'Корп. финансы (P&L/CF)', 'DWH & OLAP-кубы', 'Data Quality & AI-агенты', 'HR-аналитика & Метрики', 'Python & REST API'],
        values: [96, 98, 95, 94, 91, 90, 86],
        cards: [
            { name: 'SQL (DDL/DML, Window, CTE)', level: 'Продвинутый', desc: 'Incremental Load, партиционирование, ключи распределения, Query Tuning' },
            { name: 'Greenplum / PostgreSQL / ClickHouse', level: 'Продвинутый', desc: 'Проектирование витрин (Data Marts), миграция 700+ объектов' },
            { name: 'Power BI / DataLens / Навигатор', level: 'Эксперт', desc: 'DAX, Power Query, кастомные геокарты, алертинг, 60+ дашбордов' },
            { name: 'AI-агенты & Data Quality (DQ)', level: 'Продвинутый', desc: 'Кодогенерация SQL, реинжиниринг формул, 400+ автотестов DQ' },
            { name: 'Корп. финансы и HR-аналитика', level: 'Эксперт', desc: 'P&L, CF, бюджетирование, HR-метрики и HR-дашборды в Power BI' },
            { name: 'Python & REST API', level: 'Уверенный', desc: 'Автоматизация ETL, синтетические датасеты, скоринг, парсинг' }
        ]
    },
    dwh: {
        labels: ['Модульный SQL (DDL/DML)', 'Greenplum (MPP DWH)', 'OLAP & Semantic Layer', 'Incremental Load & Tuning', 'PostgreSQL', 'dbt & Apache Airflow', 'ClickHouse'],
        values: [97, 95, 94, 93, 90, 82, 80],
        cards: [
            { name: 'Greenplum & MPP-архитектура', level: 'Продвинутый', desc: 'Распределение ключей, полиморфное партиционирование, оптимизация витрин' },
            { name: 'SQL DDL/DML & Git', level: 'Эксперт', desc: 'Сложные CTE, оконные функции, рефакторинг, версионирование кода' },
            { name: 'OLAP-кубы & Semantic Layer', level: 'Продвинутый', desc: 'Модели фактов и измерений, справочники НСИ, ускорение загрузки в 2–3 раза' },
            { name: 'ETL/ELT, Airflow & dbt', level: 'Уверенный', desc: 'Оркестрация пайплайнов, инкрементальные загрузки (0% ошибок)' }
        ]
    },
    bi: {
        labels: ['UX/UI Архитектура дашбордов', 'Power BI (DAX / Power Query)', 'BI-платформа «Навигатор»', 'Yandex DataLens', 'Проактивный алертинг', 'CustDev & R&D платформ'],
        values: [98, 97, 96, 92, 94, 90],
        cards: [
            { name: 'Power BI (DAX, Power Query)', level: 'Эксперт', desc: '30+ дашбордов с нуля (P&L, CF, HR-дашборды), сложные меры на DAX' },
            { name: 'Enterprise BI & ТОП-менеджмент', level: 'Эксперт', desc: 'Аудитория MAU ~ 4 000, CSAT 99,4%, кастомные геокарты, алертинг' },
            { name: 'Yandex DataLens', level: 'Продвинутый', desc: 'Сертификация Яндекс.Практикум (2025), аналитические витрины' },
            { name: 'R&D & Импортозамещение', level: 'Продвинутый', desc: 'Сравнительный анализ 10+ российских BI-систем и вывод демо на B2B' }
        ]
    },
    ai: {
        labels: ['AI-агенты для кодогенерации', 'Автоматизация Data Quality', 'Генерация синтетических данных', 'Python (ETL / Аналитика)', 'REST API & Postman', 'Git & CI/CD практики'],
        values: [94, 95, 92, 86, 88, 87],
        cards: [
            { name: 'AI-агенты & LLM', level: 'Продвинутый', desc: 'Генерация SQL-кода и реинжиниринг сложных расчетных формул' },
            { name: 'Data Quality Фреймворк', level: 'Продвинутый', desc: '400+ автотестов валидации при миграции, снижение ручного труда на 70%' },
            { name: 'Python & Синтетика', level: 'Уверенный', desc: 'Подготовка обезличенных датасетов для B2B-демо и тестирование' },
            { name: 'REST API & Интеграции', level: 'Уверенный', desc: 'Выгрузка и валидация данных из ERP/CRM и внешних источников' }
        ]
    },
    fin: {
        labels: ['Управленческий учет (P&L, CF)', 'Финансовое моделирование', 'Бюджетирование и План-факт', 'Ценообразование контрактов', 'HR-аналитика и HR-дашборды', 'SAP / 1С БитФинанс / Excel'],
        values: [98, 97, 96, 94, 90, 95],
        cards: [
            { name: 'Отчетность P&L, CF, BS', level: 'Эксперт', desc: 'Автоматизация закрытия периода с 5 дней до 1–2 часов' },
            { name: 'HR-аналитика и HR-метрики', level: 'Продвинутый', desc: 'Построение HR-дашбордов (текучесть, ФОТ, загрузка, KPI команд)' },
            { name: 'Защита контрактов (600+ млн ₽)', level: 'Эксперт', desc: '100+ расчетно-калькуляционных материалов для крупных заказчиков' },
            { name: 'ERP и Казначейство', level: 'Продвинутый', desc: 'SAP, 1С БитФинанс, динамический платежный календарь' }
        ]
    }
};

// 2. Данные кейсов для модального окна
const casesData = [
    {
        id: 0,
        category: 'dwh',
        badge: 'DWH & AI-автоматизация',
        badgeColor: 'bg-blue-500/15 text-blue-500',
        metric: '700+ объектов • 0% ошибок',
        title: 'Бесшовная миграция DWH и 400+ AI-тестов Data Quality',
        company: 'ПАО Сбербанк • Greenplum, SQL DDL/DML, AI-агенты, Git',
        task: 'Перенести критически важную управленческую отчетность и кодовую базу на новые сервисы обработки данных без остановки бизнеса и риска искажения цифр для ТОП-менеджмента банка.',
        solution: 'Провела миграцию свыше 700 элементов (схем, таблиц и Views), выполнила рефакторинг SQL-кода и очистку репозиториев. Разработала AI-агентов для генерации SQL и создала более 400 файлов автотестов Data Quality на синтетических датасетах.',
        result: 'Нулевая частота ошибок при миграции, достоверность отчетности ~100%, рост производительности в 2–3 раза и сокращение доли ручного труда на валидацию и кодогенерацию на 70%.',
        tags: ['Greenplum', 'SQL DDL/DML', 'AI-агенты', 'Data Quality', 'Git']
    },
    {
        id: 1,
        category: 'dwh',
        badge: 'ETL & OLAP Оптимизация',
        badgeColor: 'bg-emerald-500/15 text-emerald-500',
        metric: '3 дня → 15 минут',
        title: 'Ускорение плановой управленческой отчетности в 20+ раз',
        company: 'ПАО Сбербанк • ETL, OLAP-кубы, DWH',
        task: 'Сбор и консолидация управленческих данных во время плановой кампании занимали 3 рабочих дня ручного труда, что тормозило принятие решений и создавало риск человеческого фактора.',
        solution: 'Разработала специализированный ETL-инструмент, перестроила логику выгрузки из OLAP-кубов и внедрила оптимизированную расчетную модель в системе планирования, устранив избыточные шаги.',
        result: 'Time-to-market управленческих данных сократился с 3 рабочих дней до 15 минут полностью автоматизированной работы с 0% ошибок.',
        tags: ['ETL/ELT', 'OLAP-кубы', 'Моделирование расчетов', 'Автоматизация']
    },
    {
        id: 2,
        category: 'bi',
        badge: 'BI & ТОП-менеджмент',
        badgeColor: 'bg-purple-500/15 text-purple-500',
        metric: 'MAU ~ 4 000 • CSAT 99,4%',
        title: 'Экосистема из 30+ дашбордов с нуля для ТОП-менеджмента банка',
        company: 'ПАО Сбербанк • Enterprise BI, UX/UI, Алертинг',
        task: 'Обеспечить руководителей 10+ функциональных и региональных подразделений, а также ТОП-менеджмент банка оперативной аналитикой и проактивными оповещениями.',
        solution: 'Спроектировала и вывела в пром 30+ дашбордов с нуля (>90% кастомных виджетов, геокарты, сквозная кросс-фильтрация, рассылка алертов ТОП-менеджменту банка). Провела реинжиниринг еще 20+ отчетов и передала продукты в сопровождение по документации в Confluence.',
        result: 'Суммарная активная аудитория достигла ~4 000 пользователей в месяц (MAU), точность данных доведена до 100%, а удовлетворенность пользователей (CSAT) выросла до 99,4%.',
        tags: ['30+ дашбордов', 'ТОП-менеджмент банка', 'UX/UI BI', 'Геокарты', 'Confluence']
    },
    {
        id: 3,
        category: 'bi',
        badge: 'Product BI & B2B Рынок',
        badgeColor: 'bg-amber-500/15 text-amber-500',
        metric: '10+ отраслевых демо • B2B',
        title: 'Вывод BI-сервиса «Навигатор» на внешний рынок и R&D',
        company: 'ПАО Сбербанк • CustDev, Синтетические данные, R&D',
        task: 'Повысить коммерческую привлекательность корпоративной BI-платформы «Навигатор» для крупных внешних заказчиков из разных секторов экономики и оценить альтернативы на рынке.',
        solution: 'Провела серию CustDev-интервью, подготовила синтетические датасеты и собрала 10+ отраслевых демо-дашбордов (образование, туризм, строительство, медицина) с демо-презентацией. Параллельно провела R&D-исследование 10+ российских BI-платформ.',
        result: 'Сформирован готовый продуктовый портфель для пресейла крупным корпоративным клиентам и подготовлена экспертная база по выбору целевого BI-стека.',
        tags: ['CustDev', 'B2B Pre-sale', 'Синтетические данные', 'R&D BI-платформ']
    },
    {
        id: 4,
        category: 'fin',
        badge: 'Финансы, HR & Power BI',
        badgeColor: 'bg-cyan-500/15 text-cyan-500',
        metric: '5 дней → 1–2 часа',
        title: 'Сквозная финансовая и HR-аналитика в Power BI (30+ дашбордов)',
        company: 'Группа IT-компаний «ОРБИТА» • Power BI, DAX, HR-метрики, REST API',
        task: 'Ежемесячное закрытие управленческой отчетности (P&L и CF) требовало до 5 рабочих дней ручной сводки из ERP и CRM, а руководству не хватало прозрачной аналитики по HR-метрикам и загрузке команд.',
        solution: 'Спроектировала сквозной BI-дашборд P&L/CF с автозагрузкой из ERP и через REST API (Power Query, DAX). Построила интерактивные HR-дашборды на базе ключевых HR-метрик (численность, текучесть, ФОТ, утилизация персонала) и более 30 дашбордов KPI.',
        result: 'Срок подготовки финансовой отчетности сократился с 5 рабочих дней до 1–2 часов автоматической работы (~0% ошибок), а бизнес получил прозрачный мониторинг как финансов, так и HR-показателей.',
        tags: ['Power BI', 'DAX & Power Query', 'P&L / CF', 'HR-дашборды', 'REST API']
    },
    {
        id: 5,
        category: 'dwh',
        badge: 'OLAP & Архитектура витрин',
        badgeColor: 'bg-indigo-500/15 text-indigo-500',
        metric: 'Ускорение загрузки в 2–3 раза',
        title: 'Реинжиниринг OLAP-кубов и семантического слоя DWH в Greenplum',
        company: 'ПАО Сбербанк • Greenplum, OLAP-кубы, DDL/SQL Tuning',
        task: 'Тяжелые запросы при построении многомерных отчетов по большим массивам данных требовали оптимизации структуры хранения, справочников и семантического слоя.',
        solution: 'Спроектировала два OLAP-куба, провела реинжиниринг слоя витрин (Data Marts) и семантического слоя DWH: оптимизировала DDL/SQL-структуру таблиц фактов, измерений и справочников в Greenplum, провела функциональное и нагрузочное тестирование.',
        result: 'Точность данных повышена до 100%, скорость загрузки кубов и отчетов выросла в несколько раз, а индекс удовлетворенности пользователей достиг 99,4%.',
        tags: ['OLAP-кубы', 'Data Marts', 'Greenplum', 'Нагрузочное тестирование']
    }
];

// --- ИНИЦИАЛИЗАЦИЯ ГРАФИКОВ CHART.JS ---
let radarChartInstance = null;
let barChartInstance = null;

function getChartColors() {
    const isDark = document.documentElement.classList.contains('dark');
    return {
        text: isDark ? '#cbd5e1' : '#334155',
        grid: isDark ? 'rgba(148, 163, 184, 0.12)' : 'rgba(15, 23, 42, 0.08)',
        angleLines: isDark ? 'rgba(148, 163, 184, 0.18)' : 'rgba(15, 23, 42, 0.12)'
    };
}

function initCharts() {
    const colors = getChartColors();

    // 1. Radar Chart (T-Shaped профиль)
    const radarCtx = document.getElementById('radarChart').getContext('2d');
    if (radarChartInstance) radarChartInstance.destroy();
    radarChartInstance = new Chart(radarCtx, {
        type: 'radar',
        data: {
            labels: [
                'DWH & Greenplum',
                'BI & Визуализация',
                'Корп. финансы (P&L)',
                'AI-агенты & DQ',
                'HR-аналитика & KPI',
                'Product & ТОП-менеджмент'
            ],
            datasets: [{
                label: 'Уровень экспертизы (%)',
                data: [95, 98, 95, 91, 90, 93],
                backgroundColor: 'rgba(59, 130, 246, 0.22)',
                borderColor: '#3b82f6',
                pointBackgroundColor: '#10b981',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#3b82f6',
                borderWidth: 2.5,
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#0f172a',
                    titleColor: '#f8fafc',
                    bodyColor: '#38bdf8',
                    padding: 10,
                    cornerRadius: 8,
                    callbacks: {
                        label: (ctx) => ` Уровень: ${ctx.raw}%`
                    }
                }
            },
            scales: {
                r: {
                    min: 50,
                    max: 100,
                    ticks: { display: false, stepSize: 10 },
                    grid: { color: colors.grid },
                    angleLines: { color: colors.angleLines },
                    pointLabels: {
                        color: colors.text,
                        font: { size: 11, weight: '600', family: 'Inter' }
                    }
                }
            }
        }
    });

    // 2. Bar Chart (Уровень владения инструментами)
    updateSkillsChart('all');
}

function updateSkillsChart(category) {
    const colors = getChartColors();
    const data = skillsData[category];
    const barCtx = document.getElementById('skillsBarChart').getContext('2d');

    if (barChartInstance) barChartInstance.destroy();
    barChartInstance = new Chart(barCtx, {
        type: 'bar',
        data: {
            labels: data.labels,
            datasets: [{
                label: 'Глубина владения (%)',
                data: data.values,
                backgroundColor: [
                    'rgba(59, 130, 246, 0.85)',
                    'rgba(16, 185, 129, 0.85)',
                    'rgba(139, 92, 246, 0.85)',
                    'rgba(6, 182, 212, 0.85)',
                    'rgba(245, 158, 11, 0.85)',
                    'rgba(99, 102, 241, 0.85)',
                    'rgba(20, 184, 166, 0.85)'
                ],
                borderRadius: 8,
                barThickness: 20
            }]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    backgroundColor: '#0f172a',
                    padding: 10,
                    cornerRadius: 8,
                    callbacks: {
                        label: (ctx) => ` Уровень владения: ${ctx.raw}%`
                    }
                }
            },
            scales: {
                x: {
                    min: 0,
                    max: 100,
                    grid: { color: colors.grid },
                    ticks: { color: colors.text, font: { size: 11 } }
                },
                y: {
                    grid: { display: false },
                    ticks: { color: colors.text, font: { size: 11, weight: '600' } }
                }
            }
        }
    });
}

// --- ИНТЕРАКТИВНЫЕ ФУНКЦИИ UI ---

// Переключение вкладок стека
function filterSkills(category) {
    document.querySelectorAll('.skill-tab').forEach(btn => {
        btn.classList.remove('bg-blue-600', 'text-white');
        btn.classList.add('text-slate-600', 'dark:text-slate-300');
    });
    const activeBtn = document.getElementById(`skill-tab-${category}`);
    activeBtn.classList.add('bg-blue-600', 'text-white');
    activeBtn.classList.remove('text-slate-600', 'dark:text-slate-300');

    updateSkillsChart(category);

    const grid = document.getElementById('skills-grid');
    const cards = skillsData[category].cards;
    grid.innerHTML = cards.map(card => `
        <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200/70 dark:border-slate-800 hover:border-blue-500/40 transition">
            <div class="flex items-center justify-between gap-2 mb-1">
                <span class="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">${card.name}</span>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-500 shrink-0">${card.level}</span>
            </div>
            <p class="text-xs text-slate-500 dark:text-slate-400 leading-snug">${card.desc}</p>
        </div>
    `).join('');
}

// Раскрытие карточек опыта работы
function selectJob(index) {
    for (let i = 0; i < 4; i++) {
        const card = document.getElementById(`job-card-${i}`);
        const details = document.getElementById(`job-details-${i}`);
        if (i === index) {
            card.classList.add('border-2', 'border-blue-500', 'bg-blue-500/5', 'dark:bg-blue-500/10');
            card.classList.remove('border', 'border-slate-200', 'dark:border-slate-800');
            details.classList.remove('hidden');
        } else {
            card.classList.remove('border-2', 'border-blue-500', 'bg-blue-500/5', 'dark:bg-blue-500/10');
            card.classList.add('border', 'border-slate-200', 'dark:border-slate-800');
            details.classList.add('hidden');
        }
    }
}

// Отрисовка и фильтрация кейсов
function filterCases(filter) {
    document.querySelectorAll('.case-filter-btn').forEach(btn => {
        btn.classList.remove('bg-blue-600', 'text-white');
        btn.classList.add('bg-white', 'dark:bg-slate-900', 'text-slate-600', 'dark:text-slate-300');
    });
    const activeBtn = document.getElementById(`case-filter-${filter}`);
    activeBtn.classList.add('bg-blue-600', 'text-white');
    activeBtn.classList.remove('bg-white', 'dark:bg-slate-900', 'text-slate-600', 'dark:text-slate-300');

    const filtered = filter === 'all' ? casesData : casesData.filter(c => c.category === filter);
    const grid = document.getElementById('cases-grid');
    grid.innerHTML = filtered.map(c => `
        <div data-action="open-case" data-value="${c.id}" class="cursor-pointer group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 rounded-2xl p-5 shadow-sm transition flex flex-col justify-between">
            <div>
                <div class="flex items-center justify-between gap-2 mb-3">
                    <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold ${c.badgeColor}">${c.badge}</span>
                    <span class="text-xs font-extrabold text-emerald-500">${c.metric}</span>
                </div>
                <h3 class="font-bold text-base group-hover:text-blue-500 transition mb-2">${c.title}</h3>
                <p class="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">${c.result}</p>
            </div>
            <div class="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span class="text-slate-400">${c.company.split('•')[0]}</span>
                <span class="font-semibold text-blue-500 group-hover:translate-x-1 transition-transform">Подробнее →</span>
            </div>
        </div>
    `).join('');
}

// Модальное окно кейса
function openCaseModal(id) {
    const c = casesData.find(item => item.id === id);
    if (!c) return;

    const badgeEl = document.getElementById('modal-badge');
    badgeEl.className = `inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mb-3 ${c.badgeColor}`;
    badgeEl.textContent = `${c.badge} • ${c.metric}`;

    document.getElementById('modal-title').textContent = c.title;
    document.getElementById('modal-company').textContent = c.company;
    document.getElementById('modal-task').textContent = c.task;
    document.getElementById('modal-solution').textContent = c.solution;
    document.getElementById('modal-result').textContent = c.result;

    document.getElementById('modal-tags').innerHTML = c.tags.map(t =>
        `<span class="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${t}</span>`
    ).join('');

    const modal = document.getElementById('case-modal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
}

function closeCaseModal() {
    const modal = document.getElementById('case-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}

// Переключатель линзы просмотра (Весь профиль / HR / IT Тимлид)
function setAudienceMode(mode) {
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.remove('bg-blue-600', 'text-white', 'shadow-sm');
        btn.classList.add('text-slate-600', 'dark:text-slate-300');
    });
    const active = document.getElementById(`btn-mode-${mode}`);
    active.classList.add('bg-blue-600', 'text-white', 'shadow-sm');
    active.classList.remove('text-slate-600', 'dark:text-slate-300');

    const summary = document.getElementById('dynamic-summary');
    const kpis = document.querySelectorAll('.kpi-card');

    if (mode === 'all') {
        summary.innerHTML = `Строю полный цикл аналитики: от проектирования витрин данных и семантического слоя в <span class="font-semibold text-blue-500">Greenplum</span> до дашбордов для ТОП-менеджмента банка (<span class="font-semibold text-emerald-500">MAU ~ 4 000</span>) и автоматизации <span class="font-semibold text-purple-500">Data Quality</span> на базе AI-агентов. Сочетаю 5+ лет инженерной аналитики с глубокой экспертизой в корпоративных финансах и HR-метриках (P&L, CF, бюджетирование; общий стаж — 8 лет 3 мес.).`;
        kpis.forEach(card => card.classList.remove('role-highlight', 'role-dimmed'));
    } else if (mode === 'hr') {
        summary.innerHTML = `<span class="text-emerald-500 font-semibold">[Фокус HR & Бизнес]</span> Эксперт (Топ 1% рейтинга НИУ ВШЭ) с 8+ годами опыта: закрываю задачи под ключ без микроменеджмента, выступаю мостом между ТОП-менеджментом банка и разработкой. Охват дашбордов — <span class="font-semibold text-emerald-500">~4 000 пользователей (CSAT 99,4%)</span>, опыт построения финансовых (P&L/CF) и HR-дашбордов.`;
        kpis.forEach(card => {
            const aud = card.getAttribute('data-audience');
            if (aud.includes('hr')) {
                card.classList.add('role-highlight');
                card.classList.remove('role-dimmed');
            } else {
                card.classList.remove('role-highlight');
                card.classList.add('role-dimmed');
            }
        });
        filterSkills('bi');
    } else if (mode === 'lead') {
        summary.innerHTML = `<span class="text-blue-500 font-semibold">[Фокус IT Тимлида]</span> Hands-on Analytics Engineer / BI Developer: пишу модульный <span class="font-semibold text-blue-500">SQL DDL/DML в Greenplum</span> (Incremental Load, партиционирование, ключи распределения), версионирую в Git, проектирую семантический слой OLAP-кубов и внедряю <span class="font-semibold text-purple-500">AI-агентов для автотестов Data Quality</span>.`;
        kpis.forEach(card => {
            const aud = card.getAttribute('data-audience');
            if (aud.includes('lead')) {
                card.classList.add('role-highlight');
                card.classList.remove('role-dimmed');
            } else {
                card.classList.remove('role-highlight');
                card.classList.add('role-dimmed');
            }
        });
        filterSkills('dwh');
    }
}

// Копирование контактов в буфер обмена (с fallback через execCommand)
function copyContact(text, msg) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
        document.execCommand('copy');
        showToast(msg);
    } catch (err) {
        showToast('Не удалось скопировать: ' + text);
    }
    document.body.removeChild(tempInput);
}

function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').textContent = message;
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 2600);
}

// Переключение светлой и темной темы
function toggleTheme() {
    document.documentElement.classList.toggle('dark');
    initCharts();
}

// Закрытие модалки по клику вне карточки или по Escape
document.getElementById('case-modal').addEventListener('click', function(e) {
    if (e.target === this) closeCaseModal();
});
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeCaseModal();
});

// Инициализация при загрузке страницы
window.onload = function() {
    initCharts();
    filterSkills('all');
    filterCases('all');
};

const clickActions = {
    'close-case': closeCaseModal,
    'toggle-theme': toggleTheme,
    'set-audience': element => setAudienceMode(element.dataset.value),
    'filter-skills': element => filterSkills(element.dataset.value),
    'filter-cases': element => filterCases(element.dataset.value),
    'select-job': element => selectJob(Number(element.dataset.value)),
    'open-case': element => openCaseModal(Number(element.dataset.value)),
    'copy-contact': element => copyContact(element.dataset.copyText, element.dataset.copyMessage),
};

document.addEventListener('click', event => {
    const element = event.target.closest('[data-action]');
    if (element) clickActions[element.dataset.action](element);
});
