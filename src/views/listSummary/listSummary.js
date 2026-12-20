import "./listSummary.css";

export class ListSummaryView {
  constructor(list) {
    this.list = list;
    this.elements = {};
    this.setupViewElements();
    this.addEventListeners();
  }

  setupViewElements() {
    let container = document.createElement("div");
    this.elements.container = container;
    container.classList.add("list-summary-view");

    let title = document.createElement("h2");
    title.classList.add("list-summary-title");
    title.textContent = this.list.title;
    this.elements.title = title;

    let todoCount = document.createElement("p");
    todoCount.classList.add("todo-count");
    todoCount.textContent = `${this.list.todos.length}`;
    this.elements.todoCount = todoCount;

    const completeList = document.createElement("button");
    completeList.classList.add("list-progress");
    this.elements.completeList = completeList;

    const completeListConfirm = document.createElement("dialog");
    const completeListConfirmElements = `<p id="confirm-text"></p>
    <button id="mark-complete">Mark As Complete</button>
    <button id="mark-canceled">Mark As Canceled</button>
    <button id="cancel-complete">Cancel</button>`;
    completeListConfirm.innerHTML = completeListConfirmElements;

    this.elements.completeListModal = completeListConfirm;

    container.append(completeList, title, todoCount, completeListConfirm);
  }

  getContent() {
    return this.elements.container;
  }

  bindOnRequestListView(callback) {
    this.requestListView = callback;
  }

  bindOnCompleteAll(callback) {
    this.onCompleteAll = callback;
  }

  addEventListeners() {
    this.elements.completeListModal
      .querySelector("#mark-complete")
      .addEventListener("click", () => {
        this.onCompleteAll(this.list.id);
        this.elements.completeListModal.close();
      });

    this.elements.completeListModal
      .querySelector("#cancel-complete")
      .addEventListener("click", () => {
        this.elements.completeListModal.close();
      });

    this.elements.completeListModal.querySelector("mark-canceled");

    this.elements.container.addEventListener("click", () => {
      this.elements.container.setAttribute("tabindex", -1);
      this.elements.container.focus();
    });

    this.elements.completeList.addEventListener("click", () => {
      let incompleteCount = this.list.todos.filter(
        (todo) => !todo.complete,
      ).length;

      if (incompleteCount) {
        let text =
          this.elements.completeListModal.querySelector("#confirm-text");
        text.textContent = `There are still ${incompleteCount} to-dos in this project that you haven’t completed. What would you like to do with them?`;
        this.elements.completeListModal.showModal();
      }
    });

    this.elements.container.addEventListener("dblclick", () => {
      this.requestListView();
    });
  }

  render() {
    this.elements.title.textContent = this.list.title;
    this.elements.todoCount.textContent = `${this.list.todos.length}`;

    let todos = this.list?.todos;
    let totalTodos = todos.length;
    let completedTodos = todos.filter((todo) => todo.complete).length;

    let percent = totalTodos === 0 ? 0 : (completedTodos / totalTodos) * 100;

    this.elements.completeList.style.background = `conic-gradient(
  rgb(49, 95, 189) ${percent}%,
  white 0)`;
  }
}
