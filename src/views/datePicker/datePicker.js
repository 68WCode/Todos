import "./datePicker.css";
export default class DatePicker {
  static MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  static DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  constructor(date = new Date()) {
    this.today = new Date();
    this.date = date;
    this.calendarDisplayDate = this.date || new Date();
    this.elements = {};
    this.elements.dayButtons = {};
    this.setupViewElements();
    this.render();
    this.addEventListeners();
  }

  setupViewElements() {
    let setupMonthDisplay = () => {
      let monthDisplayContainer = document.createElement("div");
      monthDisplayContainer.id = "month-display-container";

      let monthDisplay = document.createElement("h1");
      monthDisplay.id = "month-display";
      monthDisplayContainer.appendChild(monthDisplay);

      let prevMonthBttn = document.createElement("button");
      prevMonthBttn.id = "prev-month-bttn";
      prevMonthBttn.textContent = "<";
      this.elements.prevMonthBttn = prevMonthBttn;

      let nextMonthBttn = document.createElement("button");
      nextMonthBttn.id = "next-month-bttn";
      nextMonthBttn.textContent = ">";
      this.elements.nextMonthBttn = nextMonthBttn;

      this.elements.monthDisplay = monthDisplay;

      monthDisplayContainer.append(prevMonthBttn, monthDisplay, nextMonthBttn);
      this.elements.container.appendChild(monthDisplayContainer);
    };

    let setupYearDisplay = () => {
      let yearDisplayContainer = document.createElement("div");
      yearDisplayContainer.id = "year-display-container";

      let yearDisplay = document.createElement("h1");
      yearDisplay.id = "year-display";
      yearDisplayContainer.appendChild(yearDisplay);

      let prevYearBttn = document.createElement("button");
      prevYearBttn.id = "prev-year-bttn";
      prevYearBttn.textContent = "<";
      this.elements.prevYearBttn = prevYearBttn;

      let nextYearBttn = document.createElement("button");
      nextYearBttn.id = "next-year-bttn";
      nextYearBttn.textContent = ">";
      this.elements.nextYearBttn = nextYearBttn;

      this.elements.yearDisplay = yearDisplay;

      yearDisplayContainer.append(prevYearBttn, yearDisplay, nextYearBttn);
      this.elements.container.appendChild(yearDisplayContainer);
    };

    let setupCalendar = () => {
      let calendarContainer = document.createElement("div");
      calendarContainer.id = "calendar-container";
      this.elements.calendarContainer = calendarContainer;
      this.elements.container.appendChild(calendarContainer);
    };

    this.elements.container = document.createElement("div");
    this.elements.container.id = "date-picker-container";

    setupYearDisplay();
    setupMonthDisplay();
    setupCalendar();
  }

  getContent() {
    return this.elements.container;
  }

  renderMonthDisplay() {
    this.elements.monthDisplay.textContent =
      DatePicker.MONTHS[this.calendarDisplayDate.getMonth()];
  }

  renderYearDisplay() {
    this.elements.yearDisplay.textContent =
      this.calendarDisplayDate.getFullYear();
  }

  getDate() {
    return this.date;
  }

  renderCalendar() {
    this.elements.calendarContainer.innerHTML = "";
    for (let day of DatePicker.DAYS) {
      let dayLabel = document.createElement("p");
      dayLabel.textContent = day;
      this.elements.calendarContainer.appendChild(dayLabel);
    }

    let firstDayOfMonth = new Date(
      this.calendarDisplayDate.getFullYear(),
      this.calendarDisplayDate.getMonth(),
      1,
    );
    let lastDayOfMonth = new Date(
      this.calendarDisplayDate.getFullYear(),
      this.calendarDisplayDate.getMonth() + 1,
      0,
    );

    let firstDayInWeek = firstDayOfMonth.getDay();

    for (let i = 0; i < firstDayInWeek; i++) {
      this.elements.calendarContainer.appendChild(
        document.createElement("div"),
      );
    }

    for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
      let dayButton = document.createElement("button");

      dayButton.addEventListener("click", () => {
        this.selectDate(
          new Date(
            this.calendarDisplayDate.getFullYear(),
            this.calendarDisplayDate.getMonth(),
            i,
          ),
        );
      });

      if (
        i === this.today.getDate() &&
        this.calendarDisplayDate.getMonth() === this.today.getMonth() &&
        this.calendarDisplayDate.getFullYear() === this.today.getFullYear()
      ) {
        dayButton.textContent = "⭐️";
      } else {
        dayButton.textContent = i;
      }
      this.elements.calendarContainer.appendChild(dayButton);
    }
  }

  render() {
    this.renderMonthDisplay();
    this.renderYearDisplay();
    this.renderCalendar();
  }

  selectDate(date) {
    this.date = date;
    this.calendarDisplayDate = date;
    this.onDateSelected(date);
    console.log("Selected date:", this.date);
  }

  bindOnDateSelected(callback) {
    this.onDateSelected = callback;
  }

  addEventListeners() {
    this.elements.prevMonthBttn.addEventListener("click", () => {
      if (this.calendarDisplayDate.getMonth() === 0) {
        this.calendarDisplayDate.setFullYear(
          this.calendarDisplayDate.getFullYear() - 1,
        );
        this.calendarDisplayDate.setMonth(11);
      } else {
        this.calendarDisplayDate.setMonth(
          this.calendarDisplayDate.getMonth() - 1,
        );
      }
      this.render();
    });

    this.elements.nextMonthBttn.addEventListener("click", () => {
      this.calendarDisplayDate.setMonth(
        this.calendarDisplayDate.getMonth() + 1,
      );
      this.render();
    });

    this.elements.prevYearBttn.addEventListener("click", () => {
      this.calendarDisplayDate.setFullYear(
        this.calendarDisplayDate.getFullYear() - 1,
      );
      this.render();
    });

    this.elements.nextYearBttn.addEventListener("click", () => {
      this.calendarDisplayDate.setFullYear(
        this.calendarDisplayDate.getFullYear() + 1,
      );
      this.render();
    });
  }
}
