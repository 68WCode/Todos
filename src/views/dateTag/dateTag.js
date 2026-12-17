class DateTag {
  constructor(date) {
    this.date = date;
    this.elements = {};
  }

  setupViewElements() {
    this.container = document.createElement("div");

    const dateTag = document.createElement("p");
    this.elements.dateTag = dateTag;
    dateTag.classList.add("date-tag");

    const iconWrapper = document.createElement("span");
    iconWrapper.innerHTML = calendarIcon;

    const textWrapper = document.createElement("span");
    this.elements.dateText = textWrapper;

    const removeDate = document.createElement("button");
    removeDate.textContent = "X";
    removeDate.classList.add("remove-date-tag");
    this.elements.removeDate = removeDate;
    dateTag.append(iconWrapper, textWrapper, removeDate);

    const calendarButton = document.createElement("button");
    this.elements.calendarButton = calendarButton;
    calendarButton.classList.add("completion-date-bttn");

    const dateInput = document.createElement("input");
    this.elements.dateInput = dateInput;
    dateInput.type = "date";
    dateInput.classList.add("hidden");
    dateInput.value = this.date;
  }

  getDate() {
    return this.date;
  }
}
