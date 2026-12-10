// FUNCTION:
x// Displays today's current date in the "Today's Date" summary card.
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