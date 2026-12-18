// =========================================================
// 1. WORKSHOP FEE DATA
// Maps each workshop name to its registration fee (in PKR)
// =========================================================
const workshopFees = {
  "Artificial Intelligence": 2000,
  "Web Development": 3000,
  "Cybersecurity": 2500
};

// =========================================================
// 2. SELECTING DOM ELEMENTS
// Grabbing references to the form, inputs, and message box
// =========================================================
const registrationForm = document.getElementById("registrationForm");
const studentNameInput = document.getElementById("studentName");
const regNumberInput = document.getElementById("regNumber");
const emailInput = document.getElementById("email");
const workshopSelect = document.getElementById("workshopSelect");
const workshopFeeInput = document.getElementById("workshopFee");
const participantsInput = document.getElementById("participants");
const totalFeeInput = document.getElementById("totalFee");
const confirmationMessage = document.getElementById("confirmationMessage");
const selectWorkshopButtons = document.querySelectorAll(".select-workshop-btn");

// =========================================================
// 3. HELPER FUNCTION: FORMAT CURRENCY
// Converts numbers like 6000 into "Rs. 6,000"
// =========================================================
function formatPKR(amount) {
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}

// =========================================================
// 4. HELPER FUNCTION: CHECK POSITIVE INTEGER
// Returns true ONLY if value is a whole number >= 1
// Rejects 0, negative numbers (-2), decimals (1.5), or text
// =========================================================
function isPositiveInteger(value) {
  const trimmed = value.trim();
  // Regular expression: starts with 1-9, followed by zero or more digits
  return /^[1-9]\d*$/.test(trimmed);
}

// =========================================================
// 5. AUTOMATIC FEE DISPLAY & TOTAL CALCULATION
// Requirements (vii) & (viii):
// - Display fee automatically when workshop changes
// - Calculate Total Fee = Workshop Fee x Number of Participants
// =========================================================
function updateFees() {
  const selectedWorkshop = workshopSelect.value;
  const participantsValue = participantsInput.value;

  // Step A: Display the individual workshop fee if a workshop is chosen
  if (selectedWorkshop && workshopFees[selectedWorkshop]) {
    const unitFee = workshopFees[selectedWorkshop];
    workshopFeeInput.value = formatPKR(unitFee);

    // Step B: Calculate total fee if participants is a valid positive integer
    if (isPositiveInteger(participantsValue)) {
      const numParticipants = parseInt(participantsValue, 10);
      const total = unitFee * numParticipants;
      totalFeeInput.value = formatPKR(total);
    } else {
      totalFeeInput.value = "Rs. 0";
    }
  } else {
    // No workshop selected yet: clear both fee fields
    workshopFeeInput.value = "";
    totalFeeInput.value = "";
  }
}

// Listen for changes on the workshop dropdown and participants input
workshopSelect.addEventListener("change", updateFees);
participantsInput.addEventListener("input", updateFees);

// =========================================================
// 6. CARD BUTTON SHORTCUT
// Clicking a workshop card's button selects that workshop
// in the dropdown, updates the fee, and scrolls to the form
// =========================================================
selectWorkshopButtons.forEach((button) => {
  button.addEventListener("click", function (event) {
    // Prevent page reload if the button's href="" is still left blank
    if (!button.getAttribute("href")) {
      event.preventDefault();
    }

    // Auto-select the clicked workshop in the form
    const chosenWorkshop = button.getAttribute("data-workshop");
    workshopSelect.value = chosenWorkshop;

    // Default participants to 1 if empty so user immediately sees the total
    if (!participantsInput.value) {
      participantsInput.value = 1;
    }

    updateFees();

    // Smoothly scroll down to the registration section
    document.getElementById("registration").scrollIntoView({ behavior: "smooth" });
  });
});

// =========================================================
// 7. VALIDATION HELPER
// Applies Bootstrap .is-valid / .is-invalid classes to fields
// =========================================================
function setFieldValidity(inputElement, isValid) {
  if (isValid) {
    inputElement.classList.remove("is-invalid");
    inputElement.classList.add("is-valid");
  } else {
    inputElement.classList.remove("is-valid");
    inputElement.classList.add("is-invalid");
  }
}

// =========================================================
// 8. FORM SUBMISSION & VALIDATION
// Requirements (ix) & (x):
// - Validate all required fields & positive integer participants
// - Show confirmation with Student Name, Workshop, and Total Fee
// =========================================================
registrationForm.addEventListener("submit", function (event) {
  // Stop the page from refreshing when submitting
  event.preventDefault();

  let formIsValid = true;

  // Validate Student Name (must not be empty)
  const nameValid = studentNameInput.value.trim() !== "";
  setFieldValidity(studentNameInput, nameValid);
  if (!nameValid) formIsValid = false;

  // Validate Registration Number (must not be empty)
  const regValid = regNumberInput.value.trim() !== "";
  setFieldValidity(regNumberInput, regValid);
  if (!regValid) formIsValid = false;

  // Validate Email Address (basic email pattern check)
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const emailValid = emailPattern.test(emailInput.value.trim());
  setFieldValidity(emailInput, emailValid);
  if (!emailValid) formIsValid = false;

  // Validate Workshop Selection (must choose a workshop)
  const workshopValid = workshopSelect.value !== "";
  setFieldValidity(workshopSelect, workshopValid);
  if (!workshopValid) formIsValid = false;

  // Validate Number of Participants (must be a positive integer)
  const participantsValid = isPositiveInteger(participantsInput.value);
  setFieldValidity(participantsInput, participantsValid);
  if (!participantsValid) formIsValid = false;

  // Stop here and hide any old confirmation message if validation failed
  if (!formIsValid) {
    confirmationMessage.classList.add("d-none");
    return;
  }

  // Ensure the calculated fee is up-to-date before displaying confirmation
  updateFees();

  // Gather values for the confirmation message
  const studentName = studentNameInput.value.trim();
  const selectedWorkshop = workshopSelect.value;
  const totalFee = totalFeeInput.value;

  // Display confirmation message
  confirmationMessage.innerHTML = `
    <h5 class="alert-heading fw-bold">Registration Confirmed!</h5>
    <p class="mb-1"><strong>Student Name:</strong> ${studentName}</p>
    <p class="mb-1"><strong>Selected Workshop:</strong> ${selectedWorkshop}</p>
    <p class="mb-0"><strong>Total Registration Fee:</strong> ${totalFee}</p>
  `;
  confirmationMessage.classList.remove("d-none");
});

// =========================================================
// 9. RESET BUTTON HANDLER
// Requirement (xi): Clear all fields, calculated fee,
// validation borders, and confirmation message
// =========================================================
registrationForm.addEventListener("reset", function () {
  // Clear read-only fee inputs
  workshopFeeInput.value = "";
  totalFeeInput.value = "";

  // Remove green/red Bootstrap validation highlights from all inputs
  const fields = [
    studentNameInput,
    regNumberInput,
    emailInput,
    workshopSelect,
    participantsInput
  ];
  fields.forEach((field) => {
    field.classList.remove("is-valid", "is-invalid");
  });

  // Hide the confirmation alert box
  confirmationMessage.classList.add("d-none");
  confirmationMessage.innerHTML = "";
});