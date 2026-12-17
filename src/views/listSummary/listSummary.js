export class ListSummaryView {
  constructor(list) {
    this.list = list;
    this.elements = {};
    this.setupViewElements();
  }

  setupViewElements() {
    let container = document.createElement("div");
    this.elements.container = container;
    container.classList.add("list-summary-view");

    let title = document.createElement("h2");
    title.textContent = this.list.title;
    this.elements.title = title;

    let todoCount = document.createElement("p");
    todoCount.textContent = `${this.list.todos.length} todos`;
    this.elements.todoCount = todoCount;

    const completeList = document.createElement("button");
    completeList.textContent = "Complete";
    this.elements.completeList = completeList;

    container.append(completeList, title, todoCount);
  }

  getContent() {
    return this.elements.container;
  }

  render() {
    this.elements.title.textContent = this.list.title;
    this.elements.todoCount.textContent = `${this.list.todos.length} todos`;
  }
}
