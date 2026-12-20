const data = {
  sber: {
    title: "ПАО Сбербанк (Москва) 💚",
    sub: "Senior Data Engineer / BI & OLAP Фея // 11.2023 — н.в.",
    items: [
      "<strong>Data Engineering &amp; ETL/ELT с ~100% достоверностью:</strong> выстроила полный цикл подготовки данных в Greenplum (MPP) — от сбора из источников и Data Quality до витрин (Data Marts) и OLAP-кубов! Модульный SQL (DDL/DML), Incremental Load, партиционирование, ключи распределения, GitFlow и AI-агенты для кодогенерации (-70% ручного труда)! 🤖💅",
      "<strong>Разработка кода и миграция 700+ объектов:</strong> провела бесшовный перенос схем, таблиц и Views, рефакторинг DDL/DML и очистку Git от legacy-кода! Наколдовала с AI-агентом 400+ автотестов DQ и синтетических датасетов — 0 ошибок и ускорение в 2–3 раза! 🧚‍♀️✨",
      "<strong>Аналитические отчёты в OLAP-системе &amp; семантический слой:</strong> спроектировала 2 многомерных OLAP-куба, справочники и метамодели (инфосервисы / Semantic Layer) на корпоративной BI-платформе — точность 100%, CSAT пользователей 99,4%! 🧊👑",
      "<strong>Ускорение ETL с 3 дней до 15 минут (0% ошибок):</strong> разработала новый ETL-инструмент, переработала логику выгрузки из OLAP-кубов и внедрила оптимизированную расчётную модель в системе планирования и консолидации! ⏱️💖",
      "<strong>30+ дашбордов с нуля — полный цикл от сырых данных до сказочной визуализации (MAU ~ 4 000):</strong> кастомные геокарты, кросс-фильтрация (>90% виджетов с нуля), алертинг и рассылки для C-level + реинжиниринг 20+ дашбордов и 10+ B2B-демо! 🌸"
    ]
  },
  orbita: {
    title: "Группа IT-компаний «ОРБИТА» (Москва) 💜",
    sub: "BI-аналитик / Финансовая принцесса // 12.2022 — 11.2023",
    items: [
      "Автоматизировала ETL-выгрузку и сборку P&amp;L и CF с 5 рабочих дней до 1–2 часов (~0% ошибок) из 1С БитФинанс! 💅✨",
      "Создала с нуля 30+ дашбордов в Power BI (Power Query, сложные меры DAX) — руководство было в восторге! 📊💖",
      "Настроила интеграцию данных через REST API из внешних источников и CRM прямо в Power BI и Excel! 🌸"
    ]
  },
  shvabe: {
    title: "ООО «Швабе» — ГК РОСТЕХ (Москва) 💗",
    sub: "Экономист / Финансовый аналитик // 11.2021 — 11.2022",
    items: [
      "Защитила маржинальность 100+ контрактов на сумму свыше 600 млн рублей — сделала удобный инструментарий пересчёта на базе финмодели! 💎💅",
      "Внедрила динамический платёжный календарь и 50+ красивых моделей в Excel для план-факт бюджетирования и контроля поставок! ✨"
    ]
  },
  early: {
    title: "Ранний опыт: финансы и первые победы 🌸",
    sub: "MODIS | ФИНАМ | FinTech | Фриланс // 09.2018 — 11.2021",
    items: [
      "MODIS (09–11.2021): контролировала бюджетные лимиты и корректировки в SAP, строила скользящие прогнозы! 🎀",
      "ФИНАМ (04–07.2021): фундаментальный анализ акций и прототип алгоритма на Python для подбора портфеля! 🐍✨",
      "FinTech-стартап (02.2020–07.2021): MVP скоринга акций (REST API, парсинг); финалистка «Преактум» и «Дальневосточный старт»! 👑",
      "Фриланс (09.2018–02.2021): собирала финмодели и P&amp;L/BS/CF в Excel для малого и среднего бизнеса! 💖"
    ]
  }
};

function showExp(key) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.exp === key));
  const d = data[key];
  document.getElementById('expBox').innerHTML = `
    <div class="exp-title">${d.title}</div>
    <div class="exp-sub">${d.sub}</div>
    <ul class="list">${d.items.map(i => `<li>${i}</li>`).join('')}</ul>
  `;
}

function copyText(text, msg) {
  navigator.clipboard.writeText(text).then(() => {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.style.display = 'block';
    setTimeout(() => t.style.display = 'none', 2000);
  });
}

showExp('sber');

const clickActions = {
    'show-experience': element => showExp(element.dataset.exp),
    'copy-contact': element => copyText(element.dataset.copyText, element.dataset.copyMessage),
};

document.addEventListener('click', event => {
    const element = event.target.closest('[data-action]');
    if (element) clickActions[element.dataset.action](element);
});
