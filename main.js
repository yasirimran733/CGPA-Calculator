const tableBody = document.getElementById("courseTableBody");
let totalCredits = 0;
let totalWeights = 0.0;

// Delete row functionality
tableBody.addEventListener("click", (e) => {
  if (e.target && e.target.id === "deleteBtn") {
    // Count only data rows (exclude header)
    const rows = tableBody.querySelectorAll("tr");
    if (rows.length === 1) {
      alert("At least one course row is required.");
      return;
    }
    const row = e.target.closest("tr");
    row.remove();
    calculateGPAValues();
  }
});

// Add new row functionality
tableBody.addEventListener("click", (e) => {
  if (e.target && e.target.id !== "addCourse") return;

  // Validate current row before adding new one
  const creditInputs = document.querySelectorAll(".credit");
  const lastCredit = creditInputs[creditInputs.length - 1].value;

  if (!lastCredit || parseFloat(lastCredit) <= 0) {
    alert("Please enter valid credit hours for the current course.");
    return;
  }

  calculateGPAValues();
  const newRow = document.createElement("tr");
  newRow.classList.add("flexible", "hover:bg-gray-50");
  newRow.innerHTML = `
    <td class="border border-gray-300 px-4 py-2">
      <input
        class="credit w-full border border-gray-300 rounded px-2 py-1 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
        type="number"
        name="credit"
        min="0.5"
        max="5"
        step="0.5"
        placeholder="Enter Credit Hours"
        value = "3"
        required
      />
    </td>
     <td class="border border-gray-300 px-4 py-2">
                  <input
                    class="marks w-full border border-gray-300 rounded px-2 py-1 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-400"
                    type="number"
                    name="marks"
                    id="marks"
                    min="0"
                    max="100"
                    step="1"
                    placeholder="Enter Marks Ex: 85"
                    required
                  />
                </td>
    <td class="border border-gray-300 px-4 py-2">
      <div class="flex gap-2 justify-center flex-wrap">
        <button
          class="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600 transition"
          id="addCourse"
        >
          Add
        </button>
        <button
          class="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600 transition"
          id="deleteBtn"
        >
          Delete
        </button>
      </div>
    </td>
  `;
  tableBody.appendChild(newRow);
});

// Calculate GPA values
function calculateGPAValues() {
  totalCredits = 0;
  totalWeights = 0.0;
  const creditInputs = document.querySelectorAll(".credit");
  const marksSelects = document.querySelectorAll(".marks");

  for (let i = 0; i < creditInputs.length; i++) {
    const credit = parseFloat(creditInputs[i].value) || 0;
    const marks = parseFloat(marksSelects[i].value) || 0;
    let grade = 0;
    if (marks >= 85) grade = 4.0;
    else if (marks >= 80) grade = 3.7;
    else if (marks >= 75) grade = 3.3;
    else if (marks >= 70) grade = 3.0;
    else if (marks >= 65) grade = 2.7;
    else if (marks >= 60) grade = 2.3;
    else if (marks >= 58) grade = 2.0;
    else if (marks >= 55) grade = 1.7;
    else if (marks >= 50) grade = 1.0;
    else grade = 0.0;

    totalCredits += credit;
    totalWeights += grade * credit;
  }
}

// Calculate and display GPA
const calculateGPA = document.getElementById("calculateGPA");
const ans = document.getElementById("ans");

calculateGPA.addEventListener("click", () => {
  calculateGPAValues();

  if (totalCredits === 0) {
    alert("Please add at least one course with valid credit hours.");
    ans.innerText = "0.00";
    return;
  }

  const gpa = totalWeights / totalCredits;
  ans.innerText = gpa.toFixed(2);
});

// Calculate and display CGPA
const prevCredit = document.getElementById("prevCredit");
const prevCGPA = document.getElementById("prevCGPA");
const calculateCGPA = document.getElementById("calculateTotalCGPA");
const cgpaAns = document.getElementById("cgpa");

calculateCGPA.addEventListener("click", () => {
  calculateGPAValues();

  const prevCredits = parseFloat(prevCredit.value) || 0;
  const prevCgpa = parseFloat(prevCGPA.value) || 0;

  if (totalCredits === 0 && prevCredits === 0) {
    alert("Please enter credit hours and GPA for at least one semester.");
    cgpaAns.innerText = "0.00";
    return;
  }

  const currentGpa = totalCredits === 0 ? 0 : totalWeights / totalCredits;
  const totalCgpa =
    (currentGpa * totalCredits + prevCgpa * prevCredits) /
    (totalCredits + prevCredits);

  cgpaAns.innerText = isNaN(totalCgpa) ? "0.00" : totalCgpa.toFixed(2);
});
