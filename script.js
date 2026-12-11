

// =====================================
// Study ToDo
// ToDoの追加・編集・完了・削除・保存
// カレンダー・学習タイマー
// =====================================

const STORAGE_KEY = 'class-todo-items-v1';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const dateInput = document.getElementById('todo-date');
const priorityInput = document.getElementById('todo-priority');
const submitButton = document.getElementById('submit-button');

const list = document.getElementById('todo-list');
const emptyMessage = document.getElementById('empty-message');
const taskCount = document.getElementById('task-count');
const completedCount = document.getElementById('completed-count');
const selectedDateLabel = document.getElementById('selected-date-label');

const monthLabel = document.getElementById('month-label');
const calendarGrid = document.getElementById('calendar-grid');
const prevMonthButton = document.getElementById('prev-month');
const nextMonthButton = document.getElementById('next-month');

const timerDisplay = document.getElementById('timer-display');
const timerMinutesInput = document.getElementById('timer-minutes');
const timerStartButton = document.getElementById('timer-start');
const timerPauseButton = document.getElementById('timer-pause');
const timerResetButton = document.getElementById('timer-reset');
const timerCaption = document.getElementById('timer-caption');

const PRIORITY_ORDER = {
  high: 0,
  medium: 1,
  low: 2
};

const PRIORITY_NAMES = {
  high: '高',
  medium: '中',
  low: '低'
};

const today = getLocalDateString(new Date());

let todos = loadTodos();
let selectedDate = today;

let displayedMonth = new Date();
displayedMonth.setDate(1);

// タイマーの状態
let timerRemaining = 25 * 60;
let timerInterval = null;
let timerRunning = false;


// =====================================
// 日付関連
// =====================================

function getLocalDateString(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function parseLocalDate(dateString) {
  const [year, month, day] = dateString.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function formatDateJapanese(dateString) {
  const date = parseLocalDate(dateString);
  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}


// =====================================
// ToDoの読み込み・保存
// =====================================

function loadTodos() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

    if (!Array.isArray(stored)) {
      return [];
    }

    // 以前のToDoデータにも対応する
    return stored.map((todo, index) => ({
      id: todo.id || `todo-${Date.now()}-${index}`,
      text: String(todo.text || ''),
      completed: Boolean(todo.completed),
      date: todo.date || today,
      priority: PRIORITY_ORDER.hasOwnProperty(todo.priority)
        ? todo.priority
        : 'medium'
    }));
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function saveAndRender() {
  saveTodos();
  renderAll();
}


// =====================================
// ToDoの追加
// =====================================

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();
  const date = dateInput.value;
  const priority = priorityInput.value;

  if (!text || !date) {
    return;
  }

  todos.push({
    id: createId(),
    text,
    completed: false,
    date,
    priority
  });

  selectedDate = date;
  displayedMonth = parseLocalDate(date);
  displayedMonth.setDate(1);

  input.value = '';
  priorityInput.value = 'medium';

  saveAndRender();
  input.focus();
});

function createId() {
  if (window.crypto && typeof window.crypto.randomUUID === 'function') {
    return window.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}


// =====================================
// ToDoの表示
// =====================================

function renderTodos() {
  list.replaceChildren();

  const dailyTodos = todos
    .filter(todo => todo.date === selectedDate)
    .sort((a, b) => {
      const priorityDifference =
        PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority];

      if (priorityDifference !== 0) {
        return priorityDifference;
      }

      return Number(a.completed) - Number(b.completed);
    });

  dailyTodos.forEach(todo => {
    const item = document.createElement('li');

    item.className =
      `todo-item priority-${todo.priority}` +
      (todo.completed ? ' completed' : '');

    // 完了チェック
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.className = 'todo-check';
    check.checked = todo.completed;
    check.setAttribute('aria-label', todo.text + 'を完了にする');

    check.addEventListener('change', () => {
      todo.completed = check.checked;
      saveAndRender();
    });

    // ToDoの内容
    const main = document.createElement('div');
    main.className = 'todo-main';

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;

    const priorityLabel = document.createElement('span');
    priorityLabel.className = `priority-label ${todo.priority}`;
    priorityLabel.textContent = `優先度：${PRIORITY_NAMES[todo.priority]}`;

    main.append(text, priorityLabel);

    // 編集・削除ボタン
    const actions = document.createElement('div');
    actions.className = 'todo-actions';

    const editButton = document.createElement('button');
    editButton.type = 'button';
    editButton.className = 'small-button';
    editButton.textContent = '編集';

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'small-button delete-button';
    deleteButton.textContent = '削除';

    actions.append(editButton, deleteButton);

    // 編集フォーム
    const editForm = document.createElement('form');
    editForm.className = 'edit-form';
    editForm.hidden = true;

    const editText = document.createElement('input');
    editText.type = 'text';
    editText.maxLength = 100;
    editText.value = todo.text;
    editText.required = true;
    editText.setAttribute('aria-label', 'ToDoの内容');

    const editDate = document.createElement('input');
    editDate.type = 'date';
    editDate.value = todo.date;
    editDate.required = true;
    editDate.setAttribute('aria-label', '日付');

    const editPriority = document.createElement('select');
    editPriority.setAttribute('aria-label', '優先度');

    const priorityOptions = [
      { value: 'high', label: '優先度：高' },
      { value: 'medium', label: '優先度：中' },
      { value: 'low', label: '優先度：低' }
    ];

    priorityOptions.forEach(optionData => {
      const option = document.createElement('option');
      option.value = optionData.value;
      option.textContent = optionData.label;
      editPriority.append(option);
    });

    editPriority.value = todo.priority;

    const editActions = document.createElement('div');
    editActions.className = 'edit-actions';

    const saveButton = document.createElement('button');
    saveButton.type = 'submit';
    saveButton.className = 'small-button';
    saveButton.textContent = '保存';

    const cancelButton = document.createElement('button');
    cancelButton.type = 'button';
    cancelButton.className = 'small-button';
    cancelButton.textContent = '取消';

    editActions.append(saveButton, cancelButton);
    editForm.append(editText, editDate, editPriority, editActions);

    // 編集ボタンの動作
    editButton.addEventListener('click', () => {
      editForm.hidden = !editForm.hidden;

      if (!editForm.hidden) {
        editText.focus();
      }
    });

    // 編集内容の保存
    editForm.addEventListener('submit', (event) => {
      event.preventDefault();

      const newText = editText.value.trim();
      const newDate = editDate.value;

      if (!newText || !newDate) {
        return;
      }

      todo.text = newText;
      todo.date = newDate;
      todo.priority = editPriority.value;

      selectedDate = newDate;
      displayedMonth = parseLocalDate(newDate);
      displayedMonth.setDate(1);

      saveAndRender();
    });

    // 編集のキャンセル
    cancelButton.addEventListener('click', () => {
      editForm.hidden = true;
    });

    // 削除ボタンの動作
    deleteButton.addEventListener('click', () => {
      todos = todos.filter(item => item.id !== todo.id);
      saveAndRender();
    });

    item.append(check, main, actions, editForm);
    list.append(item);
  });

  emptyMessage.hidden = dailyTodos.length > 0;

  const completed = dailyTodos.filter(todo => todo.completed).length;

  taskCount.textContent = `${dailyTodos.length}件`;
  completedCount.textContent = `完了 ${completed}件`;
  selectedDateLabel.textContent = formatDateJapanese(selectedDate);
}


// =====================================
// カレンダー
// =====================================

function renderCalendar() {
  calendarGrid.replaceChildren();

  const year = displayedMonth.getFullYear();
  const month = displayedMonth.getMonth();

  monthLabel.textContent = `${year}年 ${month + 1}月`;

  const firstDay = new Date(year, month, 1);
  const startDay = firstDay.getDay();

  // 6週間分のカレンダーを作る
  for (let i = 0; i < 42; i++) {
    const date = new Date(year, month, 1 - startDay + i);
    const dateString = getLocalDateString(date);

    const dayButton = document.createElement('button');
    dayButton.type = 'button';
    dayButton.className = 'calendar-day';

    if (date.getMonth() !== month) {
      dayButton.classList.add('other-month');
    }

    if (dateString === today) {
      dayButton.classList.add('today');
    }

    if (dateString === selectedDate) {
      dayButton.classList.add('selected');
    }

    const hasTasks = todos.some(todo => todo.date === dateString);

    if (hasTasks) {
      dayButton.classList.add('has-tasks');
    }

    const number = document.createElement('span');
    number.className = 'day-number';
    number.textContent = date.getDate();

    const indicator = document.createElement('span');
    indicator.className = 'day-indicator';

    dayButton.append(number, indicator);

    dayButton.setAttribute(
      'aria-label',
      `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`
    );

    if (dateString === selectedDate) {
      dayButton.setAttribute('aria-pressed', 'true');
    } else {
      dayButton.setAttribute('aria-pressed', 'false');
    }

    dayButton.addEventListener('click', () => {
      selectedDate = dateString;
      dateInput.value = selectedDate;

      displayedMonth = new Date(year, month, 1);

      renderAll();
    });

    calendarGrid.append(dayButton);
  }
}

// 前の月
prevMonthButton.addEventListener('click', () => {
  displayedMonth = new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth() - 1,
    1
  );

  renderCalendar();
});

// 次の月
nextMonthButton.addEventListener('click', () => {
  displayedMonth = new Date(
    displayedMonth.getFullYear(),
    displayedMonth.getMonth() + 1,
    1
  );

  renderCalendar();
});


// =====================================
// 学習タイマー
// =====================================

function updateTimerDisplay() {
  const minutes = Math.floor(timerRemaining / 60);
  const seconds = timerRemaining % 60;

  timerDisplay.textContent =
    `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

function updateTimerButtons() {
  timerStartButton.disabled = timerRunning;
  timerPauseButton.disabled = !timerRunning;
  timerMinutesInput.disabled = timerRunning;
}

// 設定した時間をタイマーに反映
function setTimerFromInput() {
  const minutes = Number(timerMinutesInput.value);

  if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180) {
    timerMinutesInput.value = 25;
  }

  timerRemaining = Number(timerMinutesInput.value) * 60;
  updateTimerDisplay();
}

timerMinutesInput.addEventListener('change', () => {
  if (timerRunning) {
    return;
  }

  setTimerFromInput();
  timerCaption.textContent = '集中する時間を設定しよう';
});

// スタート
timerStartButton.addEventListener('click', () => {
  if (timerRunning) {
    return;
  }

  if (timerRemaining <= 0) {
    setTimerFromInput();
  }

  timerRunning = true;
  timerCaption.textContent = '集中タイム！';

  updateTimerButtons();

  timerInterval = setInterval(() => {
    timerRemaining--;

    updateTimerDisplay();

    if (timerRemaining <= 0) {
      finishTimer();
    }
  }, 1000);
});

// 一時停止
timerPauseButton.addEventListener('click', () => {
  if (!timerRunning) {
    return;
  }

  clearInterval(timerInterval);
  timerInterval = null;
  timerRunning = false;

  timerCaption.textContent = '一時停止中';
  updateTimerButtons();
});

// リセット
timerResetButton.addEventListener('click', () => {
  clearInterval(timerInterval);
  timerInterval = null;
  timerRunning = false;

  setTimerFromInput();

  timerCaption.textContent = '集中する時間を設定しよう';
  updateTimerButtons();
});

// タイマー終了
function finishTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  timerRunning = false;
  timerRemaining = 0;

  updateTimerDisplay();
  updateTimerButtons();

  timerCaption.textContent = 'おつかれさま！時間になったよ。';

  // ブラウザのタイトルで終了を知らせる
  document.title = '時間になりました！ | Study ToDo';
}

// ページを開いたときの初期化
function renderAll() {
  renderCalendar();
  renderTodos();
  dateInput.value = selectedDate;
}


// =====================================
// 初期表示
// =====================================

dateInput.value = selectedDate;
updateTimerDisplay();
updateTimerButtons();
renderAll();
