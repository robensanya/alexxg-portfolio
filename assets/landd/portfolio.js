const select = selector => document.querySelector(selector);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const skills = ['От идеи до запуска', 'Проектирую курсы', 'Собираю лендинги', 'Создаю тренажёры', 'Работаю с AI'];
let skill = 0;
select('.deck').onclick = () => {
  skill = (skill + 1) % skills.length;
  select('.deck span').textContent = skills[skill];
};

document.querySelectorAll('.visual video').forEach(video => {
  const button = video.parentElement;
  function play() {
    if (reducedMotion.matches) return;
    video.play().catch(() => {});
  }
  function stop() {
    video.pause();
    if (video.readyState) video.load();
  }
  button.onpointerenter = event => { if (event.pointerType === 'mouse') play(); };
  button.onfocus = () => { if (button.matches(':focus-visible')) play(); };
  button.onpointerleave = button.onblur = stop;
});

const projects = [
  { id: 'sales-onboarding', back: 'flare', front: 'chat', type: 'Курсы', title: 'Первые звонки',
    description: 'Стажёры учатся выявлять потребности и отвечать на возражения. Внутри — диалоги, задания с разбором и чек-листы.' },
  { id: 'korpuniver-landing', back: 'rings', front: 'cap', type: 'Лендинги', title: 'Корпоративный университет Skyeng',
    description: 'Объединила обучающие продукты компании на одном сайте с навигацией по направлениям.' },
  { id: 'ejm', back: 'loop', front: 'pin', type: 'Интерактивы', title: 'Путь сотрудника',
    description: 'Собрала карту с поиском, фильтрами и задачами на каждом этапе, от найма до развития.' },
  { id: 'ai-first', back: 'asterisk', front: 'spark', type: 'Курсы', title: 'AI в работе',
    description: 'Три модуля с практикой. Сотрудники учатся составлять запросы и выбирают задачи, которые можно поручить AI.' },
  { id: 'yandex360', back: 'spring', front: 'ring', type: 'Лендинги', title: 'Переход на Яндекс 360',
    description: 'Сделала лендинг-курс, который помогает команде освоить новый набор рабочих инструментов.' },
  { id: 'may-fun-table', back: 'flare', front: 'cherries', type: 'Интерактивы', title: 'Майский стол',
    description: 'Праздничная игра для коллег. За вечер собрала с помощью AI прототип с анимацией и выбором блюд.' },
  { id: 'trainer-catalog', back: 'loop', front: 'bot', type: 'Лендинги', title: 'Каталог AI-тренажёров',
    description: 'Собрала тренажёры корпоративного университета в каталог и описала, какой навык можно отработать в каждом.' },
  { id: 'edo-mabiu', back: 'asterisk', front: 'check', type: 'Лендинги', title: 'Кадровый ЭДО в МАБиУ',
    description: 'Перевела инструкции по работе с электронными документами в пошаговое руководство с ответами на частые вопросы.' },
  { id: 'ku-hse', back: 'spring', front: 'heart', type: 'Лендинги', title: 'Корпоративный университет × ВШЭ',
    description: 'На странице совместной программы с НИУ ВШЭ показала, с какими запросами сотрудники могут обратиться к коучу.' }
];
let active = 'Все работы';
let expanded = false;
const more = select('#more');
function render() {
  const items = projects.filter(item => active === 'Все работы' || active === item.type);
  select('#catalog').innerHTML = items.slice(0, expanded ? items.length : 6).map(({id, back, front, type, title, description}) =>
    `<a class="work" href="demos/${id}/index.html${id === "sales-onboarding" ? "?from=landd" : ""}" target="_blank" rel="noopener">
       <span class="visual">
         <img class="shape behind" src="assets/landd/shapes/${back}.png" alt="">
         <img class="preview" src="assets/landd/${id}.webp" alt="">
         <img class="shape front" src="assets/landd/shapes/${front}.png" alt="">
       </span>
       <small>${type}</small><h3>${title}&nbsp;<svg aria-hidden="true"><use href="#arrow"/></svg></h3>
       <p>${description}</p>
     </a>`).join('');
  more.hidden = items.length <= 6;
  more.textContent = expanded ? 'Свернуть' : 'Показать все (' + items.length + ')';
  more.setAttribute('aria-expanded', expanded);
}
more.onclick = () => {
  expanded = !expanded;
  render();
  if (expanded) select('#catalog').children[6].focus({preventScroll:true});
  else select('#projects').scrollIntoView();
};
const filters = document.querySelectorAll('.filters button');
filters.forEach(button => button.onclick = () => {
  active = button.textContent;
  filters.forEach(item => item.setAttribute('aria-pressed', item === button));
  expanded = false;
  render();
});
render();

// Derive the dialogue choices from the headings so the whole interview
// remains readable without scripting.
const interview = select('.interview');
const answers = [...interview.querySelectorAll('.answer')];
const choices = select('.choices');
const questionButtons = answers.map((answer, i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = answer.querySelector('h3').textContent;
  button.setAttribute('aria-controls', answer.id);
  button.onclick = () => {
    showAnswer(i);
    // On small screens the answer can be above the visible choices.
    if (interview.getBoundingClientRect().top < 12) interview.scrollIntoView();
  };
  choices.append(button);
  return button;
});
function showAnswer(selected) {
  answers.forEach((answer, i) => {
    answer.inert = i !== selected;
    answer.setAttribute('aria-hidden', i !== selected);
    questionButtons[i].setAttribute('aria-pressed', i === selected);
  });
}
showAnswer(0);
interview.classList.add('ready');

const greeting = select('.pet span');
let greetingTimer;
select('.pet').onclick = () => {
  clearTimeout(greetingTimer);
  greeting.textContent = 'Гав!';
  greetingTimer = setTimeout(() => { greeting.textContent = ''; }, 1800);
};

const cases = {
  sky: {
    title: 'Онбординг Skyeng', label: 'Адаптация · Articulate Rise', image: 'sky',
    sections: [
      ['Задача','Помочь новичку сориентироваться в компании. К концу обучения он должен понимать, как ценности Skyeng проявляются в работе и как обращаться с данными.'],
      ['Моя роль','Разработала модули о культурном коде и безопасности. Разбила материал на короткие уроки, добавила ситуации для разбора и мини-тренажёры.'],
      ['Почему так','Правило легко узнать в тесте. В рабочей ситуации нужно ещё заметить риск и решить, как поступить. Поэтому к объяснениям я добавила практику.'],
      ['Что можно посмотреть','В демо доступны два модуля из полного курса. Видео убраны, примеры и внутренние материалы обезличены.']
    ],
    link: 'demos/onboarding/index.html', action: 'Открыть демо курса'
  },
  stem: {
    title: 'STEM Studio', label: 'Игровое обучение · Прототип', image: 'stem',
    sections: [
      ['Задача','Научить флориста собирать букет по запросу клиента с учётом бюджета и ограничений.'],
      ['Моя роль','Придумала учебный сценарий, критерии разбора и подсказки наставницы. Собрала работающий прототип с помощью Codex.'],
      ['Как устроена практика','Первый заказ — нежный свадебный букет для Алисы до 3 900 ₽. Игрок выбирает цветы, зелень и упаковку. После сдачи можно сравнить работу с образцом, разобрать ошибки и доработать заказ.'],
      ['Что получилось','Две смены, восемь клиентов и восемь практических уроков. В каждом новом заказе меняются условия и пожелания клиента.']
    ],
    link:'https://robensanya.github.io/stem-studio/', action:'Собрать букет'
  },
  call: {
    title:'Клиент на линии', label:'Продажи · GPT-тренажёр',
    sections:[
      ['Задача','Дать стажёру возможность отрепетировать сложный разговор до первого звонка клиенту.'],
      ['Моя роль','Собрала тренажёр в ChatGPT и задала ему роль клиента. Стажёр сам формулирует вопросы и пробует разные способы работы с возражениями.']
    ],
    link:'https://chatgpt.com/g/g-693a630a343c81918497e75be2c968cf-klient-na-linii-trenazher-telemarketologa', action:'Открыть в ChatGPT'
  }
};
const exercise = `
  <div class="exercise">
    <strong>Клиент говорит «Мне сейчас дорого…»</strong>
    <p>Как ответишь? Это учебный пример без подключения к GPT.</p>
    <button aria-pressed="false">У нас есть рассрочка, давайте оформим?</button>
    <button aria-pressed="false">Понимаю. А с чем вы сравниваете?</button>
    <p role="status"></p>
  </div>
  <details><summary>Чек-лист для работы с возражениями</summary>
    <ol><li>Дослушай клиента и уточни, что его смущает.</li>
    <li>Задай один конкретный вопрос, чтобы проверить догадку.</li>
    <li>Ответь по сути. Если нужно что-то проверить, скажи об этом прямо.</li>
    <li>Уточни, снят ли вопрос, и договорись о следующем шаге.</li></ol>
    <a class="link" href="demos/sales-onboarding/index.html?from=landd#objections" target="_blank" rel="noopener">Перейти к уроку о возражениях</a>
  </details>
  <p>Для полной версии тренажёра нужен аккаунт ChatGPT.</p>`;
const replies = [
  'Клиент отвечает «Даже в рассрочку у вас дороже, чем в другой школе». Пока неясно, что входит в каждое предложение. Попробуй сначала уточнить, с чем клиент сравнивает цену.',
  'Клиент отвечает «С другим курсом. Там месяц стоит дешевле». Теперь можно уточнить, сколько занятий входит в стоимость и какой у них формат.'
];
const dialog = select('dialog');
document.querySelectorAll('[data-case]').forEach(button => button.onclick = () => {
  const item = cases[button.dataset.case];
  select('#case-body').innerHTML = `
    <small>${item.label}</small><h2 id="case-name">${item.title}</h2>
    ${item.sections.map(([title,text]) => `<h3>${title}</h3><p>${text}</p>`).join('')}
    ${item.image ? `<img src="assets/landd/${item.image}.webp" alt="Интерфейс проекта ${item.title}">` : exercise}
    <div class="actions"><a class="pill primary" target="_blank" rel="noopener" href="${item.link}">${item.action} <svg aria-hidden="true"><use href="#arrow"/></svg></a></div>`;
  const answers = dialog.querySelectorAll('.exercise button');
  answers.forEach((answer,i) => answer.onclick = () => {
    answers.forEach(el => el.setAttribute('aria-pressed', el === answer));
    select('.exercise [role=status]').textContent = replies[i];
  });
  dialog.showModal();
  dialog.scrollTop = 0;
});
select('.close').onclick = () => dialog.close();
dialog.onclick = event => {
  if (event.target !== dialog) return;
  const r = dialog.getBoundingClientRect();
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
};
