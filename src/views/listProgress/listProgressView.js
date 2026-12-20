import "./listProgressView.css";

export default class ListProgressView {
  constructor(list) {
    this.list = list;
    this.elements = {};
    this.setupElements();
    this.render();
  }

  setupElements() {
    const listProgress = document.createElement("input");
    listProgress.id = "list-progress";
    listProgress.type = "checkbox";
    this.elements.listProgress = listProgress;
  }

  render() {
    let todos = this.list?.todos;
    let totalTodos = todos.length;
    let completedTodos = todos.filter((todo) => todo.complete).length;

    let percent = totalTodos === 0 ? 0 : (completedTodos / totalTodos) * 100;

    this.elements.completeList.style.background = `conic-gradient(
  rgb(49, 95, 189) ${percent}%,
  white 0)`;
  }

  getContent() {
    return this.elements.listProgress;
  }
}
