// FUNCTION:
// Displays today's current date in the "Today's Date" summary card.
function displayTodayDate() {
  // VARIABLE:
    // Creates a Date object representing right now.
      const today = new Date();
      
  // Formats the date as M/D/YY (for example: 12/9/26).
  const month = today.getMonth() + 1;
  const day = today.getDate();
  const year = String(today.getFullYear()).slice(-2);

  // OUTPUT:
  // Updates the HTML element with id="todayDate".
  document.getElementById("todayDate").textContent = `${month}/${day}/${year}`;
}

// Runs the function when the page loads.
displayTodayDate();
// ARRAY:
// Stores sample assignments so you can test the table and summary cards right away.
let assignments = [
  {
    id: 1,
    className: "AP Lit",
    title: "Chapter 3-4 Comprehension Check",
    status: "Completed",
    priority: "High",
    dueDate: "2026-12-15",
    steps: []
  },
  {
    id: 2,
    className: "App Dev",
    title: "The Overwhelmed Student Design",
    status: "In-progress",
    priority: "High",
    dueDate: "2026-12-12",
    steps: []
  },
  {
    id: 3,
    className: "Media",
    title: "Trailer Practice",
    status: "Not-started",
    priority: "Low",
    dueDate: "2026-12-08",
    steps: []
  }
];

// FUNCTION:
// Calculates how many days remain until the assignment's due date.
function calculateDaysLeft(dueDateString) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [year, month, day] = dueDateString.split("-").map(Number);
  const due = new Date(year, month - 1, day);

  const diffTime = due - today;
  return Math.round(diffTime / (1000 * 60 * 60 * 24));
}

// FUNCTION:
// Updates the numbers inside the 5 count summary cards at the top.
function updateSummaryCards() {
  let notStarted = 0;
  let inProgress = 0;
  let completed = 0;
  let overdue = 0;

  // LOOP:
  // Checks each assignment's status and due date.
  assignments.forEach((item) => {
    if (item.status === "Not-started") {
      notStarted++;
    } else if (item.status === "In-progress") {
      inProgress++;
    } else if (item.status === "Completed") {
      completed++;
    }

    // Counts as overdue if not completed and due date has passed.
    const daysLeft = calculateDaysLeft(item.dueDate);
    if (item.status !== "Completed" && daysLeft < 0) {
      overdue++;
    }
  });

  // OUTPUT:
  // Updates the HTML summary card numbers.
  document.getElementById("countTotal").textContent = assignments.length;
  document.getElementById("countNotStarted").textContent = notStarted;
  document.getElementById("countInProgress").textContent = inProgress;
  document.getElementById("countCompleted").textContent = completed;
  document.getElementById("countOverdue").textContent = overdue;
}

// FUNCTION:
// Draws all assignment rows inside the HTML table and updates the summary cards.
function renderAssignments() {
  const tableBody = document.getElementById("assignmentTableBody");
  tableBody.innerHTML = "";

  assignments.forEach((item) => {
    const row = document.createElement("tr");
    if (item.status === "Completed") {
      row.classList.add("completed-row");
    }

    const daysLeft = calculateDaysLeft(item.dueDate);

    // Chooses the CSS color class for Status and Priority.
    const statusClass =
      item.status === "Completed"
        ? "status-completed"
        : item.status === "In-progress"
        ? "status-in-progress"
        : "status-not-started";

    const priorityClass =
      item.priority === "High"
        ? "priority-high"
        : item.priority === "Medium"
        ? "priority-medium"
        : "priority-low";

    row.innerHTML = `
      <td>
        <input type="checkbox" ${item.status === "Completed" ? "checked" : ""}
          onchange="toggleComplete(${item.id}, this.checked)">
      </td>
      <td class="class-name">${item.className}</td>
      <td class="assignment-name">${item.title}</td>
      <td>
        <select class="table-select ${statusClass}" onchange="updateStatus(${item.id}, this.value)">
          <option value="Not-started" ${item.status === "Not-started" ? "selected" : ""}>Not-started</option>
          <option value="In-progress" ${item.status === "In-progress" ? "selected" : ""}>In-progress</option>
          <option value="Completed" ${item.status === "Completed" ? "selected" : ""}>Completed</option>
        </select>
      </td>
      <td class="${priorityClass}">
        <select class="table-select" onchange="updatePriority(${item.id}, this.value)">
          <option value="High" ${item.priority === "High" ? "selected" : ""}>High</option>
          <option value="Medium" ${item.priority === "Medium" ? "selected" : ""}>Medium</option>
          <option value="Low" ${item.priority === "Low" ? "selected" : ""}>Low</option>
        </select>
      </td>
      <td>${item.dueDate}</td>
      <td>${daysLeft}</td>
    `;

    tableBody.appendChild(row);
  });

  updateSummaryCards();
}

// FUNCTION:
// Marks an assignment Completed or Not-started when its checkbox is clicked.
function toggleComplete(id, isChecked) {
  const assignment = assignments.find((item) => item.id === id);
  if (assignment) {
    assignment.status = isChecked ? "Completed" : "Not-started";
    renderAssignments();
  }
}

// FUNCTION:
// Updates an assignment's status when the user changes the Status dropdown.
function updateStatus(id, newStatus) {
  const assignment = assignments.find((item) => item.id === id);
  if (assignment) {
    assignment.status = newStatus;
    renderAssignments();
  }
}

// FUNCTION:
// Updates an assignment's priority when the user changes the Priority dropdown.
function updatePriority(id, newPriority) {
  const assignment = assignments.find((item) => item.id === id);
  if (assignment) {
    assignment.priority = newPriority;
    renderAssignments();
  }
}

// Draws the initial table when the page loads.
renderAssignments();