import "./todayView.css";
export class TodayView {
  constructor(listsToday, todosToday) {
    this.todos = todosToday;
    this.lists = listsToday;
    this.elements = {};
    this.setupViewElements();
  }

  bindRequestTodoView(callback) {
    this.requestTodoView = callback;
  }

  bindRequestListSummary(callback) {
    this.requestListSummary = callback;
  }

  setupViewElements() {
    let container = document.createElement("div");
    this.elements.container = container;
    container.id = "today-view";

    let title = document.createElement("h1");
    title.textContent = "Today";
    this.elements.title = title;

    let todosSection = document.createElement("div");
    this.elements.todosSection = todosSection;
    todosSection.id = "today-todos-section";

    container.append(title, todosSection);
  }

  getContent() {
    return this.elements.container;
  }

  render() {
    this.elements.todosSection.innerHTML = "";
    this.renderLists();
    this.renderTodos();
  }

  renderLists() {
    for (let list of this.lists) {
      let listSummaryView = this.requestListSummary(list.id);
      this.elements.todosSection.appendChild(listSummaryView.getContent());
    }
  }

  renderTodos() {
    for (let todo of this.todos) {
      let todoView = this.requestTodoView(todo);
      this.elements.todosSection.appendChild(todoView.getContent());
    }
  }
}
