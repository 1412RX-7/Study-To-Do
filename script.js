

"use strict";

// ========================================
// デザインの追加
// ========================================

const extraStyle = document.createElement("style");

extraStyle.textContent = `
  /* 優先度ごとのToDoカード */
  .todo-item.priority-high {
    border-left: 5px solid #b95d62;
    background: #fff3f1;
  }

  .todo-item.priority-medium {
    border-left: 5px solid #bd9857;
    background: #fffaf0;
  }

  .todo-item.priority-low {
    border-left: 5px solid #82977b;
    background: #f3f7f0;
  }

  /* 優先度ラベル */
  .priority-label {
    display: inline-block;
    padding: 3px 9px;
    border-radius: 20px;
    font-weight: 700;
    letter-spacing: .5px;
  }

  .priority-label.high {
    color: #963e48;
    background: #f5d9d8;
    border: 1px solid #e8b9b8;
  }

  .priority-label.medium {
    color: #80602e;
    background: #f5e9c9;
    border: 1px solid #e7d4a5;
  }

  .priority-label.low {
    color: #536c4d;
    background: #e1ebdc;
    border: 1px solid #c8d9c1;
  }

  /* カレンダーの予定 */
  .calendar-task {
    display: block;
    width: 100%;
    min-width: 0;
    padding: 3px 4px;
    border-left: 3px solid;
    border-radius: 3px;
    font-size: 9px;
    line-height: 1.4;
    text-align: left;
    overflow: hidden;
  }

  .calendar-task.priority-high {
    color: #913e48;
    background: #f8dfdd;
    border-left-color: #b95d62;
  }

  .calendar-task.priority-medium {
    color: #80602e;
    background: #f5ebd2;
    border-left-color: #bd9857;
  }

  .calendar-task.priority-low {
    color: #536c4d;
    background: #e5eddf;
    border-left-color: #82977b;
  }

  .calendar-task.completed {
    opacity: .55;
    text-decoration: line-through;
  }

  .calendar-task-text {
    display: -webkit-box;
    overflow: hidden;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    overflow-wrap: anywhere;
  }

  .calendar-more {
    display: block;
    padding: 2px 3px;
    color: var(--muted);
    font-size: 9px;
  }

  /* カレンダーのマス */
  .calendar-grid {
    text-align: left;
    column-gap: 5px;
    row-gap: 7px;
  }

  .calendar-day {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    justify-content: flex-start;
    gap: 4px;
    min-width: 0;
    min-height: 105px;
    padding: 7px 5px;
    border: 1px solid var(--line);
    border-radius: 3px;
    text-align: left;
    overflow: hidden;
  }

  .calendar-day .day-number {
    align-self: flex-start;
    margin-bottom: 2px;
    font-size: 12px;
    font-weight: 600;
  }

  .calendar-day .day-indicator {
    display: none;
  }

  /* レトロな子猫キャラクター */
  .mascot-wrap .app-icon {
    display: block;
    width: 48px;
    height: 48px;
    overflow: visible;
  }

  .mascot-wrap.cheering .app-icon {
    animation: vintage-cat-cheer .58s ease-in-out;
    transform-origin: 50% 85%;
  }

  @keyframes vintage-cat-cheer {
    0%, 100% {
      transform: translateY(0) rotate(0);
    }

    30% {
      transform: translateY(-8px) rotate(-7deg);
    }

    60% {
      transform: translateY(-3px) rotate(6deg);
    }
  }

  /* キャラクターの吹き出し */
  .mascot-wrap {
    position: relative;
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
  }

  .mascot-message {
    position: absolute;
    z-index: 1000;
    left: 54px;
    top: 50%;
    width: max-content;
    max-width: min(260px, 65vw);
    padding: 10px 14px;
    border: 1px solid #e5c9a0;
    border-radius: 14px 14px 14px 3px;
    background: #fffdf7;
    color: #654f3c;
    box-shadow: 0 5px 18px rgba(40, 43, 49, .14);
    font-family: "Noto Serif JP", serif;
    font-size: 12px;
    line-height: 1.6;
    opacity: 0;
    visibility: hidden;
    transform: translateY(-45%) scale(.92);
    transform-origin: left center;
    transition: opacity .2s ease, transform .2s ease, visibility .2s;
    pointer-events: none;
  }

  .mascot-message.show {
    opacity: 1;
    visibility: visible;
    transform: translateY(-45%) scale(1);
  }

  .mascot-message::before {
    content: "";
    position: absolute;
    left: -7px;
    top: 17px;
    width: 12px;
    height: 12px;
    background: #fffdf7;
    border-left: 1px solid #e5c9a0;
    border-bottom: 1px solid #e5c9a0;
    transform: rotate(45deg);
  }

  @media (max-width: 760px) {
    .calendar-day {
      min-height: 92px;
      padding: 5px 3px;
    }

    .calendar-task {
      padding: 3px 2px;
      font-size: 8px;
    }

    .calendar-more {
      font-size: 8px;
    }
  }

  @media (max-width: 480px) {
    .calendar-grid {
      column-gap: 2px;
      row-gap: 4px;
    }

    .calendar-day {
      min-height: 78px;
      padding: 4px 2px;
      gap: 3px;
    }

    .calendar-day .day-number {
      font-size: 10px;
    }

    .calendar-task {
      padding: 2px;
      border-left-width: 2px;
      font-size: 7px;
      line-height: 1.3;
    }

    .calendar-more {
      font-size: 7px;
    }

    .mascot-message {
      left: 50px;
      max-width: min(220px, 62vw);
      font-size: 11px;
    }
  }
`;

document.head.appendChild(extraStyle);


// ========================================
// レトロな子猫キャラクター
// ========================================

const originalMascot = document.querySelector(".app-icon");

let mascotWrap = null;
let mascotMessage = null;
let mascotMessageTimeout = null;
let mascotAnimationTimeout = null;

// 画像ファイルを使わず、SVGで子猫を描く
function createVintageCat() {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");

  svg.setAttribute("class", "app-icon");
  svg.setAttribute("viewBox", "0 0 120 120");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "レトロな子猫のキャラクター");
  svg.setAttribute("xmlns", svgNS);

  svg.innerHTML = `
    <ellipse cx="60" cy="108" rx="35" ry="5"
      fill="#263449" opacity=".12"/>

    <path d="M82 91 C105 93 107 73 94 68"
      fill="none" stroke="#45404a"
      stroke-width="7" stroke-linecap="round"/>

    <path d="M82 91 C105 93 107 73 94 68"
      fill="none" stroke="#d9b77b"
      stroke-width="3" stroke-linecap="round"/>

    <path d="M34 70 C24 78 24 98 39 103
      C50 108 72 108 83 101
      C96 93 91 76 81 69"
      fill="#e8d9bd"
      stroke="#45404a"
      stroke-width="3.2"
      stroke-linejoin="round"/>

    <path d="M29 49 L33 17 Q34 13 39 17
      L54 34 Q61 31 68 34 L83 17
      Q88 13 89 19 L93 51
      C98 72 83 86 61 86
      C39 86 23 70 29 49Z"
      fill="#f2e6d1"
      stroke="#45404a"
      stroke-width="3.2"
      stroke-linejoin="round"/>

    <path d="M38 26 L40 43 L52 38Z"
      fill="#b96c70"/>

    <path d="M82 26 L80 43 L68 38Z"
      fill="#b96c70"/>

    <path d="M42 56 Q47 51 52 56"
      fill="none"
      stroke="#45404a"
      stroke-width="3"
      stroke-linecap="round"/>

    <path d="M69 56 Q74 51 79 56"
      fill="none"
      stroke="#45404a"
      stroke-width="3"
      stroke-linecap="round"/>

    <ellipse cx="37" cy="65" rx="7" ry="4"
      fill="#d99591" opacity=".65"/>

    <ellipse cx="83" cy="65" rx="7" ry="4"
      fill="#d99591" opacity=".65"/>

    <path d="M57 63 Q61 59 65 63 Q61 68 57 63Z"
      fill="#9b5559"/>

    <path d="M61 67 Q56 73 51 69
      M61 67 Q66 73 71 69"
      fill="none"
      stroke="#45404a"
      stroke-width="2"
      stroke-linecap="round"/>

    <path d="M32 63 L17 60 M33 68 L18 70
      M88 63 L103 60 M87 68 L102 70"
      fill="none"
      stroke="#8b7968"
      stroke-width="1.5"
      stroke-linecap="round"/>

    <path d="M49 86 L60 93 L71 86
      L68 101 L60 105 L52 101Z"
      fill="#9b4e58"
      stroke="#45404a"
      stroke-width="2"
      stroke-linejoin="round"/>

    <circle cx="60" cy="95" r="3"
      fill="#d9b77b"/>

    <path d="M43 101 Q60 107 77 101"
      fill="none"
      stroke="#b9a17d"
      stroke-width="1.5"
      stroke-linecap="round"/>

    <path d="M47 15 Q60 7 73 15"
      fill="none"
      stroke="#bd9857"
      stroke-width="2"
      stroke-linecap="round"/>

    <circle cx="60" cy="12" r="3"
      fill="#bd9857"/>
  `;

  return svg;
}

const mascotCharacter = originalMascot
  ? createVintageCat()
  : null;

if (originalMascot && mascotCharacter) {
  originalMascot.replaceWith(mascotCharacter);
}

const encouragementMessages = [
  "すごい！大事な予定だね。一緒に頑張ろう！",
  "優先度高のタスクだね！応援してるよ！",
  "一歩ずつ進めば大丈夫！きっとできるよ！",
  "よし！まずはこれから取り組んでみよう！",
  "集中モードだね！君ならできる！",
  "大切な予定を忘れずに登録できたね！えらい！",
  "応援してるよ！終わったら達成感も待ってるね！"
];

function setupMascot() {
  if (!mascotCharacter || !mascotCharacter.parentElement) return;

  // すでに設定済みなら重複して作らない
  if (mascotCharacter.parentElement.classList.contains("mascot-wrap")) {
    mascotWrap = mascotCharacter.parentElement;
    mascotMessage = mascotWrap.querySelector(".mascot-message");
    return;
  }

  const wrapper = document.createElement("span");
  wrapper.className = "mascot-wrap";

  mascotCharacter.parentElement.insertBefore(wrapper, mascotCharacter);
  wrapper.appendChild(mascotCharacter);
  mascotWrap = wrapper;

  mascotMessage = document.createElement("span");
  mascotMessage.className = "mascot-message";
  mascotMessage.setAttribute("role", "status");
  mascotMessage.setAttribute("aria-live", "polite");

  wrapper.appendChild(mascotMessage);
}

function showMascotMessage(message) {
  if (!mascotMessage) return;

  clearTimeout(mascotMessageTimeout);
  clearTimeout(mascotAnimationTimeout);

  mascotMessage.textContent = message;
  mascotMessage.classList.add("show");

  if (mascotWrap) {
    mascotWrap.classList.remove("cheering");

    // 連続して応援した場合もアニメーションを再生する
    void mascotWrap.offsetWidth;

    mascotWrap.classList.add("cheering");

    mascotAnimationTimeout = setTimeout(() => {
      mascotWrap.classList.remove("cheering");
    }, 650);
  }

  mascotMessageTimeout = setTimeout(() => {
    mascotMessage.classList.remove("show");
  }, 5000);
}

function showRandomEncouragement() {
  const index = Math.floor(
    Math.random() * encouragementMessages.length
  );

  showMascotMessage(encouragementMessages[index]);
}

setupMascot();


// ========================================
// HTML要素の取得
// ========================================

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoDate = document.getElementById("todo-date");
const todoPriority = document.getElementById("todo-priority");
const todoList = document.getElementById("todo-list");
const emptyMessage = document.getElementById("empty-message");

const selectedDateLabel = document.getElementById("selected-date-label");
const taskCount = document.getElementById("task-count");
const completedCount = document.getElementById("completed-count");

const calendarGrid = document.getElementById("calendar-grid");
const monthLabel = document.getElementById("month-label");
const prevMonthButton = document.getElementById("prev-month");
const nextMonthButton = document.getElementById("next-month");

const timerPanel = document.getElementById("timer-panel");
const timerDragHandle = document.getElementById("timer-drag-handle");
const timerCaption = document.getElementById("timer-caption");
const timerDisplay = document.getElementById("timer-display");
const timerMinutes = document.getElementById("timer-minutes");
const timerStart = document.getElementById("timer-start");
const timerPause = document.getElementById("timer-pause");
const timerReset = document.getElementById("timer-reset");


// ========================================
// 日付に関する処理
// ========================================

function getLocalDateString(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function parseLocalDate(dateString) {
  const [year, month, day] = dateString.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function formatDateJapanese(dateString) {
  const date = parseLocalDate(dateString);

  return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
}

const todayString = getLocalDateString();

let selectedDate = todayString;

let displayedMonth = new Date();
displayedMonth = new Date(
  displayedMonth.getFullYear(),
  displayedMonth.getMonth(),
  1
);


// ========================================
// ToDoデータの読み込み・保存
// ========================================

const STORAGE_KEY = "class-todo-items-v1";

function loadTodos() {
  try {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) return [];

    const parsedData = JSON.parse(savedData);

    if (!Array.isArray(parsedData)) return [];

    return parsedData
      .filter((item) => item && typeof item === "object")
      .map((item, index) => ({
        id: item.id ?? `old-${Date.now()}-${index}`,
        text: String(item.text ?? item.title ?? item.name ?? ""),
        date: String(item.date ?? item.dueDate ?? todayString),
        priority: ["high", "medium", "low"].includes(item.priority)
          ? item.priority
          : "medium",
        completed: Boolean(
          item.completed ?? item.done ?? item.isCompleted ?? false
        )
      }))
      .filter((item) => item.text.trim() !== "");
  } catch (error) {
    console.error("ToDoデータの読み込みに失敗しました。", error);
    return [];
  }
}

let todos = loadTodos();

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch (error) {
    console.error("ToDoデータの保存に失敗しました。", error);
    alert("データを保存できませんでした。ブラウザの保存容量を確認してね。");
  }
}

function createTodoId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}


// ========================================
// 優先度の処理
// ========================================

function getPriorityText(priority) {
  const labels = {
    high: "優先度：高",
    medium: "優先度：中",
    low: "優先度：低"
  };

  return labels[priority] || "優先度：中";
}

function getPriorityOrder(priority) {
  const order = {
    high: 1,
    medium: 2,
    low: 3
  };

  return order[priority] || 2;
}

// 優先度を高に変更したときに応援
todoPriority.addEventListener("change", () => {
  if (todoPriority.value === "high") {
    showRandomEncouragement();
  }
});


// ========================================
// ToDoの追加
// ========================================

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = todoInput.value.trim();
  const date = todoDate.value;
  const priority = todoPriority.value;

  if (!text) {
    alert("やることを入力してね。");
    return;
  }

  if (!date) {
    alert("日付を選択してね。");
    return;
  }

  const newTodo = {
    id: createTodoId(),
    text: text,
    date: date,
    priority: priority,
    completed: false
  };

  todos.push(newTodo);

  saveTodos();

  selectedDate = date;

  const addedDate = parseLocalDate(date);

  displayedMonth = new Date(
    addedDate.getFullYear(),
    addedDate.getMonth(),
    1
  );

  todoInput.value = "";
  todoPriority.value = "medium";

  renderAll();

  // 優先度が高なら、追加後にも応援メッセージ
  if (priority === "high") {
    showRandomEncouragement();
  }
});


// ========================================
// ToDo一覧の表示
// ========================================

function renderTodos() {
  todoList.innerHTML = "";

  const selectedTodos = todos
    .filter((todo) => todo.date === selectedDate)
    .sort((a, b) => {
      if (a.completed !== b.completed) {
        return Number(a.completed) - Number(b.completed);
      }

      return getPriorityOrder(a.priority) - getPriorityOrder(b.priority);
    });

  const completedTodos = selectedTodos.filter(
    (todo) => todo.completed
  ).length;

  taskCount.textContent = `${selectedTodos.length}件`;
  completedCount.textContent = `完了 ${completedTodos}件`;
  selectedDateLabel.textContent = formatDateJapanese(selectedDate);

  if (selectedTodos.length === 0) {
    emptyMessage.hidden = false;
    return;
  }

  emptyMessage.hidden = true;

  selectedTodos.forEach((todo) => {
    todoList.appendChild(createTodoElement(todo));
  });
}


// ========================================
// ToDoのHTMLを作成
// ========================================

function createTodoElement(todo) {
  const li = document.createElement("li");

  li.className = `todo-item priority-${todo.priority}`;

  if (todo.completed) {
    li.classList.add("completed");
  }

  const checkbox = document.createElement("input");

  checkbox.type = "checkbox";
  checkbox.className = "todo-check";
  checkbox.checked = todo.completed;
  checkbox.setAttribute("aria-label", "完了にする");

  checkbox.addEventListener("change", () => {
    toggleTodo(todo.id);
  });

  const main = document.createElement("div");
  main.className = "todo-main";

  const text = document.createElement("span");
  text.className = "todo-text";
  text.textContent = todo.text;

  const priorityLabel = document.createElement("span");
  priorityLabel.className = `priority-label ${todo.priority}`;
  priorityLabel.textContent = getPriorityText(todo.priority);

  main.appendChild(text);
  main.appendChild(priorityLabel);

  const actions = document.createElement("div");
  actions.className = "todo-actions";

  const editButton = document.createElement("button");
  editButton.type = "button";
  editButton.className = "small-button";
  editButton.textContent = "編集";

  const deleteButton = document.createElement("button");
  deleteButton.type = "button";
  deleteButton.className = "small-button delete-button";
  deleteButton.textContent = "削除";

  const editForm = document.createElement("form");
  editForm.className = "edit-form";
  editForm.hidden = true;

  editButton.addEventListener("click", () => {
    editForm.hidden = !editForm.hidden;
  });

  deleteButton.addEventListener("click", () => {
    deleteTodo(todo.id);
  });

  const editText = document.createElement("input");
  editText.type = "text";
  editText.value = todo.text;
  editText.maxLength = 100;
  editText.required = true;
  editText.setAttribute("aria-label", "ToDoの内容");

  const editDate = document.createElement("input");
  editDate.type = "date";
  editDate.value = todo.date;
  editDate.required = true;
  editDate.setAttribute("aria-label", "日付");

  const editPriority = document.createElement("select");
  editPriority.setAttribute("aria-label", "優先度");

  const priorities = [
    { value: "high", label: "高" },
    { value: "medium", label: "中" },
    { value: "low", label: "低" }
  ];

  priorities.forEach((priority) => {
    const option = document.createElement("option");
    option.value = priority.value;
    option.textContent = priority.label;

    if (priority.value === todo.priority) {
      option.selected = true;
    }

    editPriority.appendChild(option);
  });

  const editActions = document.createElement("div");
  editActions.className = "edit-actions";

  const saveButton = document.createElement("button");
  saveButton.type = "submit";
  saveButton.className = "small-button";
  saveButton.textContent = "保存";

  const cancelButton = document.createElement("button");
  cancelButton.type = "button";
  cancelButton.className = "small-button";
  cancelButton.textContent = "取消";

  cancelButton.addEventListener("click", () => {
    renderTodos();
  });

  editActions.appendChild(saveButton);
  editActions.appendChild(cancelButton);

  editForm.appendChild(editText);
  editForm.appendChild(editDate);
  editForm.appendChild(editPriority);
  editForm.appendChild(editActions);

  editForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const newText = editText.value.trim();

    if (!newText || !editDate.value) {
      alert("内容と日付を入力してね。");
      return;
    }

    updateTodo(todo.id, {
      text: newText,
      date: editDate.value,
      priority: editPriority.value
    });
  });

  actions.appendChild(editButton);
  actions.appendChild(deleteButton);

  li.appendChild(checkbox);
  li.appendChild(main);
  li.appendChild(actions);
  li.appendChild(editForm);

  return li;
}


// ========================================
// ToDoの操作
// ========================================

function toggleTodo(id) {
  const todo = todos.find((item) => item.id === id);

  if (!todo) return;

  todo.completed = !todo.completed;

  saveTodos();
  renderAll();
}

function deleteTodo(id) {
  const confirmed = confirm("このToDoを削除する？");

  if (!confirmed) return;

  todos = todos.filter((todo) => todo.id !== id);

  saveTodos();
  renderAll();
}

function updateTodo(id, newData) {
  const todo = todos.find((item) => item.id === id);

  if (!todo) return;

  const becameHigh =
    todo.priority !== "high" && newData.priority === "high";

  todo.text = newData.text;
  todo.date = newData.date;
  todo.priority = newData.priority;

  selectedDate = newData.date;

  const updatedDate = parseLocalDate(newData.date);

  displayedMonth = new Date(
    updatedDate.getFullYear(),
    updatedDate.getMonth(),
    1
  );

  saveTodos();
  renderAll();

  if (becameHigh) {
    showRandomEncouragement();
  }
}


// ========================================
// カレンダー用ToDo
// ========================================

function createCalendarTask(todo) {
  const task = document.createElement("span");

  task.className = `calendar-task priority-${todo.priority}`;

  if (todo.completed) {
    task.classList.add("completed");
  }

  task.title = `${todo.text}（${getPriorityText(todo.priority)}）`;

  const taskText = document.createElement("span");
  taskText.className = "calendar-task-text";
  taskText.textContent = todo.text;

  task.appendChild(taskText);

  return task;
}

function getTodosForDate(dateString) {
  return todos
    .filter((todo) => todo.date === dateString)
    .sort((a, b) => {
      if (a.completed !== b.completed) {
        return Number(a.completed) - Number(b.completed);
      }

      return getPriorityOrder(a.priority) - getPriorityOrder(b.priority);
    });
}


// ========================================
// カレンダーの表示
// ========================================

function renderCalendar() {
  calendarGrid.innerHTML = "";

  const year = displayedMonth.getFullYear();
  const month = displayedMonth.getMonth();

  monthLabel.textContent = `${year}年 ${month + 1}月`;

  const firstDay = new Date(year, month, 1);

  const calendarStart = new Date(
    year,
    month,
    1 - firstDay.getDay()
  );

  for (let i = 0; i < 42; i++) {
    const date = new Date(calendarStart);

    date.setDate(calendarStart.getDate() + i);

    const dateString = getLocalDateString(date);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "calendar-day";

    if (date.getMonth() !== month) {
      button.classList.add("other-month");
    }

    if (dateString === todayString) {
      button.classList.add("today");
    }

    if (dateString === selectedDate) {
      button.classList.add("selected");
    }

    const dayNumber = document.createElement("span");
    dayNumber.className = "day-number";
    dayNumber.textContent = date.getDate();

    const indicator = document.createElement("span");
    indicator.className = "day-indicator";

    button.appendChild(dayNumber);
    button.appendChild(indicator);

    const dayTodos = getTodosForDate(dateString);

    // 最大2件を表示
    dayTodos.slice(0, 2).forEach((todo) => {
      button.appendChild(createCalendarTask(todo));
    });

    // 3件以上は残り件数を表示
    if (dayTodos.length > 2) {
      const more = document.createElement("span");

      more.className = "calendar-more";
      more.textContent = `ほか ${dayTodos.length - 2}件`;

      button.appendChild(more);
    }

    button.setAttribute(
      "aria-label",
      `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日、予定${dayTodos.length}件`
    );

    button.setAttribute(
      "aria-pressed",
      dateString === selectedDate ? "true" : "false"
    );

    button.addEventListener("click", () => {
      selectedDate = dateString;

      displayedMonth = new Date(
        date.getFullYear(),
        date.getMonth(),
        1
      );

      renderAll();
    });

    calendarGrid.appendChild(button);
  }
}


// ========================================
// カレンダーの月移動
// ========================================

prevMonthButton.addEventListener("click", () => {
  displayedMonth.setMonth(displayedMonth.getMonth() - 1);
  renderCalendar();
});

nextMonthButton.addEventListener("click", () => {
  displayedMonth.setMonth(displayedMonth.getMonth() + 1);
  renderCalendar();
});


// ========================================
// 全体の再描画
// ========================================

function renderAll() {
  renderCalendar();
  renderTodos();

  todoDate.value = selectedDate;
}


// ========================================
// タイマー
// ========================================

let timerRemaining = 25 * 60;
let timerInterval = null;
let timerRunning = false;

function updateTimerDisplay() {
  const minutes = Math.floor(timerRemaining / 60);
  const seconds = timerRemaining % 60;

  timerDisplay.textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function updateTimerButtons() {
  timerStart.disabled = timerRunning;
  timerPause.disabled = !timerRunning;
}

function getTimerSetting() {
  let minutes = Number(timerMinutes.value);

  if (!Number.isFinite(minutes)) {
    minutes = 25;
  }

  minutes = Math.floor(minutes);
  minutes = Math.max(1, Math.min(180, minutes));

  timerMinutes.value = minutes;

  return minutes * 60;
}

function startTimer() {
  if (timerRunning) return;

  if (timerRemaining <= 0) {
    timerRemaining = getTimerSetting();
  }

  timerRunning = true;
  timerCaption.textContent = "集中タイム！がんばろう。";

  updateTimerButtons();
  updateTimerDisplay();

  timerInterval = setInterval(() => {
    timerRemaining--;

    updateTimerDisplay();

    if (timerRemaining <= 0) {
      finishTimer();
    }
  }, 1000);
}

function pauseTimer() {
  if (!timerRunning) return;

  clearInterval(timerInterval);
  timerInterval = null;

  timerRunning = false;
  timerCaption.textContent = "一時停止中";

  updateTimerButtons();
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval = null;

  timerRunning = false;
  timerRemaining = getTimerSetting();

  timerCaption.textContent = "集中する時間を設定しよう";

  updateTimerDisplay();
  updateTimerButtons();
}

function finishTimer() {
  clearInterval(timerInterval);
  timerInterval = null;

  timerRunning = false;
  timerRemaining = 0;

  timerCaption.textContent = "おつかれさま！休憩しよう。";

  updateTimerDisplay();
  updateTimerButtons();

  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (AudioContextClass) {
      const audioContext = new AudioContextClass();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();

      oscillator.type = "sine";
      oscillator.frequency.value = 880;

      gain.gain.value = 0.12;

      oscillator.connect(gain);
      gain.connect(audioContext.destination);

      oscillator.start();

      setTimeout(() => {
        oscillator.stop();
        audioContext.close();
      }, 500);
    }
  } catch (error) {
    console.warn("通知音を再生できませんでした。", error);
  }
}

timerStart.addEventListener("click", startTimer);
timerPause.addEventListener("click", pauseTimer);
timerReset.addEventListener("click", resetTimer);

timerMinutes.addEventListener("change", () => {
  if (!timerRunning) {
    timerRemaining = getTimerSetting();
    updateTimerDisplay();
  }
});


// ========================================
// タイマーをドラッグで移動
// ========================================

let dragging = false;
let offsetX = 0;
let offsetY = 0;

timerDragHandle.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "mouse" && event.button !== 0) {
    return;
  }

  dragging = true;

  const rect = timerPanel.getBoundingClientRect();

  offsetX = event.clientX - rect.left;
  offsetY = event.clientY - rect.top;

  timerPanel.style.left = `${rect.left}px`;
  timerPanel.style.top = `${rect.top}px`;
  timerPanel.style.right = "auto";
  timerPanel.style.bottom = "auto";

  timerDragHandle.setPointerCapture(event.pointerId);

  event.preventDefault();
});

timerDragHandle.addEventListener("pointermove", (event) => {
  if (!dragging) return;

  const panelWidth = timerPanel.offsetWidth;
  const panelHeight = timerPanel.offsetHeight;

  const maxX = Math.max(0, window.innerWidth - panelWidth);
  const maxY = Math.max(0, window.innerHeight - panelHeight);

  const x = Math.max(0, Math.min(event.clientX - offsetX, maxX));
  const y = Math.max(0, Math.min(event.clientY - offsetY, maxY));

  timerPanel.style.left = `${x}px`;
  timerPanel.style.top = `${y}px`;
});

function stopDragging() {
  dragging = false;
}

timerDragHandle.addEventListener("pointerup", stopDragging);
timerDragHandle.addEventListener("pointercancel", stopDragging);

window.addEventListener("resize", () => {
  if (!timerPanel.style.left) return;

  const maxX = Math.max(
    0,
    window.innerWidth - timerPanel.offsetWidth
  );

  const maxY = Math.max(
    0,
    window.innerHeight - timerPanel.offsetHeight
  );

  const x = Math.max(
    0,
    Math.min(parseFloat(timerPanel.style.left), maxX)
  );

  const y = Math.max(
    0,
    Math.min(parseFloat(timerPanel.style.top), maxY)
  );

  timerPanel.style.left = `${x}px`;
  timerPanel.style.top = `${y}px`;
});


// ========================================
// 初期表示
// ========================================

todoDate.value = todayString;

timerRemaining = getTimerSetting();

updateTimerDisplay();
updateTimerButtons();

renderAll();
