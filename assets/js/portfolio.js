const skillsData = {
    all: {
        cards: [
            { name: 'SQL: Window, CTE, подзапросы', level: 'Продвинутый', desc: 'ROW_NUMBER, RANK, LAG/LEAD, PARTITION BY, рекурсивные CTE, коррелированные подзапросы, EXISTS / LATERAL JOIN, DDL/DML' },
            { name: 'Greenplum / PostgreSQL / ClickHouse', level: 'Продвинутый', desc: 'DDL-проектирование витрин (Data Marts), партиционирование, DISTRIBUTED BY, EXPLAIN ANALYZE, Incremental Load' },
            { name: 'Power BI / DataLens / BI-платформа', level: 'Эксперт', desc: 'DAX, Power Query, кастомные геокарты, алертинг, 60+ дашбордов (MAU ~4 000, CSAT 99,4%)' },
            { name: 'Python для данных и аналитики', level: 'Уверенный', desc: 'pandas, numpy, scipy, sqlalchemy, psycopg2, requests, openpyxl, faker, matplotlib/seaborn, plotly' },
            { name: 'AI-агенты & Data Quality (DQ)', level: 'Продвинутый', desc: 'AI-платформа, кодогенерация SQL/Python, 600+ файлов контроля качества данных (DQ), автотесты миграции (-70% рутины)' },
            { name: 'Корп. финансы и HR-аналитика', level: 'Эксперт', desc: 'P&L, CF, бюджетирование, HR-метрики и HR-дашборды в Power BI' }
        ]
    },
    dwh: {
        cards: [
            { name: 'SQL-ядро: Window, CTE, Subqueries', level: 'Продвинутый', desc: 'Оконные функции (ROW_NUMBER, RANK, DENSE_RANK, LAG/LEAD), многоуровневые CTE, EXISTS / LATERAL JOIN' },
            { name: 'DDL / DML и архитектура схем', level: 'Продвинутый', desc: 'CREATE/ALTER/DROP, Views & Materialized Views, индексы, версионирование скриптов в Git' },
            { name: 'Greenplum & Оптимизация запросов', level: 'Продвинутый', desc: 'DISTRIBUTED BY, партиционирование, устранение Data Skew, EXPLAIN ANALYZE, Incremental Load' },
            { name: 'OLAP-кубы & Semantic Layer', level: 'Продвинутый', desc: 'Проектирование фактов и измерений, справочников НСИ, ускорение загрузки витрин в 2–3 раза' }
        ]
    },
    bi: {
        cards: [
            { name: 'Power BI (DAX, Power Query)', level: 'Эксперт', desc: '30+ дашбордов с нуля (P&L, CF, HR-дашборды), сложные меры на DAX' },
            { name: 'Enterprise BI & ТОП-менеджмент', level: 'Эксперт', desc: 'Аудитория MAU ~ 4 000, CSAT 99,4%, кастомные геокарты, алертинг' },
            { name: 'Yandex DataLens', level: 'Продвинутый', desc: 'Сертификация Яндекс.Практикум (2025), аналитические витрины' },
            { name: 'R&D & Импортозамещение', level: 'Продвинутый', desc: 'Сравнительный анализ 10+ российских BI-систем и вывод демо на B2B' }
        ]
    },
    ai: {
        cards: [
            { name: 'pandas, numpy, scipy', level: 'Уверенный', desc: 'Векторизованная трансформация датафреймов, агрегации, очистка аномалий, скоринг' },
            { name: 'sqlalchemy, psycopg2, requests', level: 'Уверенный', desc: 'Прямые коннекторы к Greenplum/PostgreSQL, параметризованные SQL-запросы, REST API' },
            { name: 'openpyxl, faker, json', level: 'Уверенный', desc: 'Автогенерация Excel-отчетов, синтетические обезличенные датасеты для UAT и B2B-демо' },
            { name: 'AI-агенты & Data Quality (AI-платформа)', level: 'Продвинутый', desc: 'Генерация SQL/Python кода и 600+ скриптов контроля качества данных (DQ), -70% рутины' }
        ]
    },
    fin: {
        cards: [
            { name: 'Отчетность P&L, CF, BS', level: 'Эксперт', desc: 'Автоматизация закрытия периода с 5 дней до 1–2 часов' },
            { name: 'HR-аналитика и HR-метрики', level: 'Продвинутый', desc: 'Построение HR-дашбордов (текучесть, ФОТ, загрузка, KPI команд)' },
            { name: 'Защита контрактов (600+ млн ₽)', level: 'Эксперт', desc: '100+ расчетно-калькуляционных материалов для крупных заказчиков' },
            { name: 'ERP и Казначейство', level: 'Продвинутый', desc: 'SAP, 1С БитФинанс, динамический платежный календарь' }
        ]
    }
};

const casesData = [
    {
        id: 0, category: 'ai', badge: 'DWH & AI-автоматизация', badgeColor: 'bg-blue-500/15 text-blue-500',
        metric: '10+ схем • 600+ DQ-файлов',
        title: 'Бесшовная миграция DWH и 600+ файлов контроля качества (AI-платформа)',
        company: 'ПАО Сбербанк • 3 кв. 2026 • SQL, Python, Greenplum, Оркестратор, Метаданные',
        task: 'Выполнить миграцию данных и схем в новую систему без потери целостности и остановки отчетности, а также очистить репозиторий от архивных файлов.',
        solution: 'Перенесла 10+ схем и 100+ таблиц данных с помощью SQL, Python и Greenplum. Сгенерировала 600+ файлов для контроля качества данных (DQ) через AI-платформу, подготовила тестовые датасеты и очистила репозиторий.',
        result: 'Нулевая частота ошибок при миграции, достоверность отчетности ~100%, обновление ускорено в 3 раза. Бизнес продолжил работу без простоя.',
        tags: ['Greenplum', 'Python', 'AI-платформа', '600+ DQ']
    },
    {
        id: 1, category: 'dwh', badge: 'ETL & Бизнес-процессы', badgeColor: 'bg-emerald-500/15 text-emerald-500',
        metric: '3 дня → 15 минут',
        title: 'Ускорение плановой кампании и оптимизация модели расчетов',
        company: 'ПАО Сбербанк • 2024 • ETL, OLAP-кубы, DWH',
        task: 'Оптимизировать процесс работы с данными во время плановой кампании, где ручная обработка занимала 3 рабочих дня.',
        solution: 'Перестроила процесс внутри системы, адаптировала модель расчета под нужды бизнеса, провела реинжиниринг формул и удалила архивные сущности.',
        result: 'Время обработки данных снизилось с 3 рабочих дней до 15 минут (0% ошибок). ТОП-менеджмент получает плановые цифры в тот же день.',
        tags: ['ETL/ELT', 'Реинжиниринг формул', 'Плановая кампания']
    },
    {
        id: 2, category: 'bi', badge: 'BI & ТОП-менеджмент', badgeColor: 'bg-purple-500/15 text-purple-500',
        metric: '80+ визуализаций за 1 мес.',
        title: 'Экспресс-запуск дашбордов для отрасли образования и отрасли медицины',
        company: 'ПАО Сбербанк • 3 кв. 2026 • Корпоративная BI-система',
        task: 'В сжатые сроки (1 календарный месяц) с нуля спроектировать и вывести в продакшн аналитические дашборды.',
        solution: 'Создала 2 дашборда в корпоративной BI-системе, настроила 80+ визуализаций и сквозных связей. Провела 2 итерации UAT и учла 30+ замечаний.',
        result: 'Оба продукта переданы в промышленную эксплуатацию ровно за 1 месяц.',
        tags: ['Корпоративный BI', '80+ визуализаций', 'UAT']
    },
    {
        id: 3, category: 'bi', badge: 'Ключевой BI-проект', badgeColor: 'bg-amber-500/15 text-amber-500',
        metric: '>90% виджетов с нуля',
        title: 'Дашборд для отрасли туризма для высшего руководства',
        company: 'ПАО Сбербанк • 2 кв. 2026 • Конструктор виджетов, Геокарты',
        task: 'Создать и перестроить масштабный BI-проект для отрасли туризма для отслеживания ключевых метрик высшим руководством.',
        solution: 'Спроектировала связи виджетов и геокарт, сложные схемы взаимодействия. Свыше 90% визуализаций разработано с нуля.',
        result: 'Единый инструмент мониторинга ключевых метрик отрасли туризма без ручной сборки презентаций.',
        tags: ['ТОП-менеджмент банка', 'Геокарты', 'UX/UI BI']
    },
    {
        id: 4, category: 'bi', badge: 'Инвестиционная аналитика & ТОП-600', badgeColor: 'bg-rose-500/15 text-rose-500',
        metric: 'Рассылка для ТОП-600',
        title: 'Инвестиционный дашборд с котировками и фундаментальным анализом компаний и обзора рынка ценных бумаг in real time',
        company: 'ПАО Сбербанк • 1 кв. 2026 • Контроль качества данных, Confluence, Виджеты',
        task: 'Переработать инвестиционный дашборд и создать инструмент обзора рынка ценных бумаг с котировками, фундаментальным анализом компаний и автоматической проверкой и рассылкой данных.',
        solution: 'Переписала код внутри виджетов, создала новые экраны, разработала инструмент контроля качества данных (DQ) и настроила рассылку котировок для ТОП-600 руководителей.',
        result: 'ТОП-600 руководителей ежедневно получают выверенные рыночные данные автоматически.',
        tags: ['Инвестиционный дашборд', 'ТОП-600', 'Confluence']
    },
    {
        id: 5, category: 'bi', badge: 'Портфель из 10+ продуктов', badgeColor: 'bg-indigo-500/15 text-indigo-500',
        metric: '10+ дашбордов • Алертинг',
        title: 'Линейка дашбордов для разных подразделений и внешнего рынка: образование, туризм и HoReCa',
        company: 'ПАО Сбербанк • 4 кв. 2025 • SQL, Сводные таблицы, Алертинг',
        task: 'Закрыть аналитические потребности разных подразделений банка и внешнего рынка — от региональных метрик до образования, туризма и HoReCa.',
        solution: 'Разработала MVP и аналитические дашборды с интегральными показателями на SQL для различных подразделений и внешних отраслей. Настроила алертинг.',
        result: 'Создано свыше 10 дашбордов. Проактивный алертинг сигнализирует об отклонениях автоматически.',
        tags: ['SQL', 'Интегральные метрики', 'Алертинг']
    },
    {
        id: 6, category: 'dwh', badge: 'OLAP & Архитектура витрин', badgeColor: 'bg-sky-500/15 text-sky-500',
        metric: 'CSAT 99,4% • Кратное ускорение',
        title: 'Кубы и отчеты для бизнес-подразделений и филиальной сети на OLAP-движке в Greenplum',
        company: 'ПАО Сбербанк • 2 кв. 2025 • Greenplum, DDL, Оптимизация кода',
        task: 'Обеспечить полный цикл развития кубов и отчетов для бизнес-подразделений и филиальной сети на OLAP-движке с большими массивами данных в Greenplum.',
        solution: 'Сбор требований, разработка, тестирование, создание DDL и оптимизация SQL-кода в репозитории.',
        result: 'Производительность выросла в несколько раз, CSAT пользователей достиг 99,4%.',
        tags: ['Greenplum', 'OLAP-кубы', 'CSAT 99,4%']
    },
    {
        id: 7, category: 'bi', badge: 'Product BI & B2B Рынок', badgeColor: 'bg-teal-500/15 text-teal-500',
        metric: 'Внешний рынок • B2B Демо',
        title: 'Вывод демо-дашбордов корпоративной BI-системы на внешний рынок',
        company: 'ПАО Сбербанк • 1 кв. 2025 • CustDev, Синтетические датасеты',
        task: 'Повысить привлекательность BI-системы и привлечь новых клиентов на внешнем B2B-рынке.',
        solution: 'Провела CustDev, создала синтетические датасеты, разработала отраслевые дашборды (Образование, Гостиницы, Рестораны / HoReCa).',
        result: 'Готовый продуктовый портфель для продаж и демонстрации новым B2B-заказчикам.',
        tags: ['CustDev', 'Синтетические данные', 'HoReCa & EdTech']
    },
    {
        id: 8, category: 'ai', badge: 'AI-инженерия & Сообщество', badgeColor: 'bg-violet-500/15 text-violet-500',
        metric: '30+ с нуля • 20+ реинжиниринг',
        title: 'Внедрение AI-агентов (AI-платформа) и полный data-цикл',
        company: 'ПАО Сбербанк • 2024–2026 • SQL, ETL, DQ, AI-агенты',
        task: 'Ускорить разработку, проверку качества данных и обновление отчетности для бизнес-подразделений.',
        solution: 'Полный data-цикл (источники → ETL → валидация DQ → витрины), создание ИИ-агентов и использование AI-платформы.',
        result: 'Время обновления сокращено в 3 раза. Отмечена грамотой благодарности Сбера.',
        tags: ['AI-агенты', 'AI-платформа', 'Грамота Сбера']
    },
    {
        id: 9, category: 'fin', badge: 'Финансы, HR & Power BI', badgeColor: 'bg-cyan-500/15 text-cyan-500',
        metric: '5 дней → 1–2 часа',
        title: 'Сквозная финансовая и HR-аналитика в Power BI (30+ дашбордов)',
        company: 'Группа IT-компаний «ОРБИТА» • Power BI, DAX, HR-метрики, REST API',
        task: 'Ежемесячное закрытие P&L и CF занимало до 5 рабочих дней, не хватало прозрачной аналитики по HR-метрикам.',
        solution: 'Сквозной BI-дашборд P&L/CF с автозагрузкой из ERP через REST API и HR-дашборды на базе ключевых HR-метрик.',
        result: 'Срок подготовки отчетности сократился с 5 рабочих дней до 1–2 часов (~0% ошибок).',
        tags: ['Power BI', 'DAX & Power Query', 'P&L / CF', 'HR-дашборды']
    }
];

function setViewMode(mode) {
    document.body.classList.remove('mode-full', 'mode-minimal', 'mode-fox');
    document.body.classList.add(`mode-${mode}`);
    document.documentElement.classList.toggle('dark', mode === 'full');
    document.querySelectorAll('.view-btn').forEach(button => {
        const active = button.id === `btn-view-${mode}`;
        button.setAttribute('aria-pressed', String(active));
        button.className = 'view-btn px-3 py-1.5 rounded-lg text-xs font-semibold transition ' + (active
            ? 'bg-blue-600 text-white shadow-sm'
            : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white');
    });
    document.getElementById('btn-view-fox').setAttribute('aria-pressed', String(mode === 'fox'));
}

function filterSkills(category) {
    document.querySelectorAll('.skill-tab').forEach(btn => {
        btn.classList.remove('bg-blue-600', 'text-white');
        btn.classList.add('text-slate-600', 'dark:text-slate-300');
    });
    const activeBtn = document.getElementById(`skill-tab-${category}`);
    activeBtn.classList.add('bg-blue-600', 'text-white');
    activeBtn.classList.remove('text-slate-600', 'dark:text-slate-300');
    document.getElementById('skills-grid').innerHTML = skillsData[category].cards.map(card => `
        <div class="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-850 border border-slate-200/70 dark:border-slate-800 hover:border-blue-500/40 transition">
            <div class="flex items-center justify-between gap-2 mb-1">
                <span class="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">${card.name}</span>
                <span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-blue-500/10 text-blue-500 shrink-0">${card.level}</span>
            </div>
            <p class="text-xs text-slate-500 dark:text-slate-400 leading-snug">${card.desc}</p>
        </div>
    `).join('');
}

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

function filterCases(filter) {
    document.querySelectorAll('.case-filter-btn').forEach(btn => {
        btn.classList.remove('bg-blue-600', 'text-white');
        btn.classList.add('bg-white', 'dark:bg-slate-900', 'text-slate-600', 'dark:text-slate-300');
    });
    const activeBtn = document.getElementById(`case-filter-${filter}`);
    activeBtn.classList.add('bg-blue-600', 'text-white');
    activeBtn.classList.remove('bg-white', 'dark:bg-slate-900', 'text-slate-600', 'dark:text-slate-300');
    const filtered = filter === 'all' ? casesData : casesData.filter(c => c.category === filter);
    document.getElementById('cases-grid').innerHTML = filtered.map(c => `
        <button type="button" data-action="open-case" data-value="${c.id}" class="case-card min-flat cursor-pointer group bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-500 rounded-2xl p-5 shadow-sm transition flex flex-col justify-between text-left">
            <span class="case-main block w-full">
                <span class="case-meta flex items-center justify-between gap-2 mb-3">
                    <span class="case-category px-2.5 py-1 rounded-lg text-[11px] font-bold ${c.badgeColor}">${c.badge}</span>
                    <span class="case-metric text-xs font-extrabold text-emerald-500">${c.metric}</span>
                </span>
                <span class="case-title block min-text-dark font-bold text-base group-hover:text-blue-500 transition mb-2">${c.title}</span>
                <span class="case-preview block min-text-muted text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">${c.result}</span>
            </span>
            <span class="case-footer w-full mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span class="case-company text-slate-400">${c.company.split('•')[0]}</span>
                <span class="case-open font-semibold text-blue-500 group-hover:translate-x-1 transition-transform"><span class="case-open-label">Подробнее </span><span aria-hidden="true">→</span></span>
            </span>
        </button>
    `).join('');
}

function openCaseModal(id) {
    const c = casesData.find(item => item.id === id);
    if (!c) return;
    document.getElementById('modal-badge').className = `inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mb-3 ${c.badgeColor}`;
    document.getElementById('modal-badge').textContent = `${c.badge} • ${c.metric}`;
    document.getElementById('modal-title').textContent = c.title;
    document.getElementById('modal-company').textContent = c.company;
    document.getElementById('modal-task').textContent = c.task;
    document.getElementById('modal-solution').textContent = c.solution;
    document.getElementById('modal-result').textContent = c.result;
    document.getElementById('modal-tags').innerHTML = c.tags.map(t => `<span class="px-2.5 py-1 rounded-lg text-xs font-medium bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">${t}</span>`).join('');
    document.getElementById('case-modal').classList.remove('hidden');
    document.getElementById('case-modal').classList.add('flex');
}

function closeCaseModal() {
    document.getElementById('case-modal').classList.add('hidden');
    document.getElementById('case-modal').classList.remove('flex');
}
function openTShapeModal() {
    document.getElementById('tshape-modal').classList.remove('hidden');
    document.getElementById('tshape-modal').classList.add('flex');
}
function closeTShapeModal() {
    document.getElementById('tshape-modal').classList.add('hidden');
    document.getElementById('tshape-modal').classList.remove('flex');
}
function openAboutModal() {
    document.getElementById('about-modal').classList.remove('hidden');
    document.getElementById('about-modal').classList.add('flex');
}
function closeAboutModal() {
    document.getElementById('about-modal').classList.add('hidden');
    document.getElementById('about-modal').classList.remove('flex');
}

function setAudienceMode(mode) {
    document.querySelectorAll('.mode-btn').forEach(btn => {
        btn.classList.remove('bg-blue-600', 'text-white', 'shadow-sm');
        btn.classList.add('text-slate-600', 'dark:text-slate-300');
    });
    const active = document.getElementById(`btn-mode-${mode}`);
    active.classList.add('bg-blue-600', 'text-white', 'shadow-sm');
    active.classList.remove('text-slate-600', 'dark:text-slate-300');
    const summary = document.getElementById('dynamic-summary');
    const foxSummary = document.getElementById('fox-summary');
    const kpis = document.querySelectorAll('.kpi-card');
    if (mode === 'all') {
        summary.innerHTML = `Фокус на <span class="font-semibold text-emerald-500">аналитику и BI-разработку</span> полного цикла: от проектирования витрин данных и семантического слоя (<span class="font-semibold text-blue-500">Greenplum, ClickHouse, dbt, Apache Airflow</span>) до интерактивных дашбордов для ТОП-менеджмента банка (<span class="font-semibold text-emerald-500">MAU ~ 4 000, CSAT 99,4%</span>) и автоматизации <span class="font-semibold text-purple-500">Data Quality</span> на базе AI-агентов. Сочетаю 5+ лет BI-разработки и инженерной аналитики с глубокой экспертизой в корпоративных финансах и HR-метриках (P&L, CF, бюджетирование; общий стаж — 8 лет 3 мес.).`;
        foxSummary.textContent = 'Фыр-фыр! Я лисичка, которая чует данные за версту. 🦊 Уже больше пяти лет собираю лапками витрины в Greenplum, ClickHouse и dbt, превращаю их в пушистые BI-дашборды для 4 000 пользователей и выслеживаю ошибки с помощью AI-агентов. Мой хвост доволен результатом: CSAT 99,4%! Люблю финансы, HR-аналитику и хитрые SQL-запросы.';
        kpis.forEach(card => card.classList.remove('role-highlight', 'role-dimmed'));
    } else if (mode === 'hr') {
        summary.innerHTML = `<span class="text-emerald-500 font-semibold">[Фокус HR & Бизнес]</span> Senior-эксперт (Топ 1% рейтинга НИУ ВШЭ) с 8+ годами опыта: закрываю задачи под ключ без микроменеджмента, выступаю мостом между ТОП-менеджментом банка и разработкой. Охват дашбордов — <span class="font-semibold text-emerald-500">~4 000 пользователей (CSAT 99,4%)</span>, опыт построения финансовых (P&L/CF) и HR-дашбордов.`;
        foxSummary.textContent = 'Фыр-фыр, бизнес-лисята! 🦊 Я опытная лисичка с 8+ годами стажа и хвостиком в топ 1% рейтинга НИУ ВШЭ. Сама довожу задачки до результата, помогаю бизнесу и разработчикам понять друг друга, строю финансовые и HR-дашборды для ~4 000 пользователей. CSAT 99,4% — заслуженная вкусняшка!';
        kpis.forEach(card => card.getAttribute('data-audience').includes('hr') ? (card.classList.add('role-highlight'), card.classList.remove('role-dimmed')) : (card.classList.remove('role-highlight'), card.classList.add('role-dimmed')));
        filterSkills('bi');
    } else if (mode === 'lead') {
        summary.innerHTML = `<span class="text-blue-500 font-semibold">[Фокус IT Тимлида]</span> Hands-on Analytics Engineer / BI Developer: пишу модульный <span class="font-semibold text-blue-500">SQL DDL/DML в Greenplum</span> (Window, CTE, Subqueries, Incremental Load, партиционирование, ключи распределения), версионирую в Git, проектирую семантический слой OLAP-кубов и внедряю <span class="font-semibold text-purple-500">AI-агентов для автотестов Data Quality</span>.`;
        foxSummary.textContent = 'Технический фыр! 🦊 В моей норке живут SQL DDL/DML, Greenplum, оконные функции и CTE. Ловкими лапками строю OLAP-кубы, настраиваю инкрементальные загрузки, храню код в Git и выпускаю AI-лисят на охоту за ошибками Data Quality.';
        kpis.forEach(card => card.getAttribute('data-audience').includes('lead') ? (card.classList.add('role-highlight'), card.classList.remove('role-dimmed')) : (card.classList.remove('role-highlight'), card.classList.add('role-dimmed')));
        filterSkills('dwh');
    }
}

function copyContact(text, msg) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => showToast(msg)).catch(() => fallbackCopy(text, msg));
    } else {
        fallbackCopy(text, msg);
    }
}
function fallbackCopy(text, msg) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    try { document.execCommand('copy'); showToast(msg); } catch (err) { showToast(text); }
    document.body.removeChild(tempInput);
}
function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').textContent = message;
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => toast.classList.add('translate-y-20', 'opacity-0'), 2600);
}
function toggleTheme() {
    document.documentElement.classList.toggle('dark');
}

document.getElementById('case-modal').addEventListener('click', e => { if (e.target === e.currentTarget) closeCaseModal(); });
document.getElementById('tshape-modal').addEventListener('click', e => { if (e.target === e.currentTarget) closeTShapeModal(); });
document.getElementById('about-modal').addEventListener('click', e => { if (e.target === e.currentTarget) closeAboutModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeCaseModal(); closeTShapeModal(); closeAboutModal(); } });

window.onload = function() {
    filterSkills('all');
    filterCases('all');
};

const clickActions = {
    'close-case': closeCaseModal,
    'close-tshape': closeTShapeModal,
    'close-about': closeAboutModal,
    'open-tshape': openTShapeModal,
    'open-about': openAboutModal,
    'toggle-theme': toggleTheme,
    'set-view': element => setViewMode(element.dataset.value),
    'set-audience': element => setAudienceMode(element.dataset.value),
    'filter-skills': element => filterSkills(element.dataset.value),
    'filter-cases': element => filterCases(element.dataset.value),
    'select-job': element => selectJob(Number(element.dataset.value)),
    'open-case': element => openCaseModal(Number(element.dataset.value)),
    'copy-contact': element => copyContact(element.dataset.copyText, element.dataset.copyMessage),
    'show-fox': () => {
        setViewMode('fox');
        window.scrollTo(0, 0);
    },
};

document.addEventListener('click', event => {
    const element = event.target.closest('[data-action]');
    if (element) clickActions[element.dataset.action](element);
});
