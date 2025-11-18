
let selectPerformance = document.getElementById("selectPerformance");
let seatContainer = document.getElementById("seatContainer");
let bookBtn = document.getElementById("bookBtn");
let summary = document.getElementById("summary");

let nameInput = document.getElementById("name");
let phoneInput = document.getElementById("phone");
let emailInput = document.getElementById("email");
let ticketTypeInput = document.getElementById("ticketType");
let ticketNumberInput = document.getElementById("ticketNumber");
let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
let passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,16}$/;

// PERFORMANCES
let performances = [
  "Monday – 2:00 PM",
  "Wednesday – 5:00 PM",
  "Friday – 8:00 PM",
];

// Load performances into select
for (let i = 0; i < performances.length; i++) {
  let option = document.createElement("option");
  option.textContent = performances[i];
  selectPerformance.appendChild(option);
}

// SEATS
let totalSeats = 20;
let selectedSeats = [];

// Load booked seats from localStorage
let storedBookedSeats = JSON.parse(localStorage.getItem("bookedSeats")) || [];

function loadSeats() {
  seatContainer.innerHTML = "";
  selectedSeats = [];

  for (let i = 1; i <= totalSeats; i++) {
    let seatNumber = "Tkt" + i;
    let seat = document.createElement("button");
    seat.textContent = seatNumber;
    seat.className = "border p-2 rounded text-sm transition";

    // If booked => red and disabled
    if (storedBookedSeats.includes(seatNumber)) {
      seat.classList.add("bg-red-500", "text-white", "cursor-not-allowed");
      seat.disabled = true;
    }

    seat.addEventListener("click", function () {
      let seatErrorSpan = seatContainer.nextElementSibling;
      seatErrorSpan.innerText = "";

      if (seat.classList.contains("bg-green-500")) {
        seat.classList.remove("bg-green-500", "text-white");
        selectedSeats.splice(selectedSeats.indexOf(seatNumber), 1);
      } else {
        seat.classList.add("bg-green-500", "text-white");
        selectedSeats.push(seatNumber);
      }
    });

    seatContainer.appendChild(seat);
  }
}

loadSeats();

// booking handler
bookBtn.addEventListener("click", function () {
  let isTrue = true;

  // Validation object
  let validate = {
    name: false,
    phone: false,
    email: false,
    performance: false,
    ticketType: false,
    ticketNumber: false,
    seats: false,
  };

  // NAME
  if (nameInput.value.trim() === ""||nameInput===null) {
    nameInput.nextElementSibling.innerText = "Name is required";
    validate.name = false;
    isTrue = false;
  } else {
    nameInput.nextElementSibling.innerText = "";
    validate.name = true;
  }

  // PHONE
  if (phoneInput.value.trim() === ""||phoneInput===null) {
    phoneInput.nextElementSibling.innerText = "Phone is required";
    validate.phone = false;
    isTrue = false;
  } else {
    phoneInput.nextElementSibling.innerText = "";
    validate.phone = true;
  }

  // EMAIL
  if (emailInput.value.trim() === ""||emailInput===null) {
    emailInput.nextElementSibling.innerText = "Email is required";
    validate.email = false;
    isTrue = false;
  } else if (!emailRegex.test(emailInput.value.trim())) {
    inputEmail.nextElementSibling.innerText = "Invalid Email Address";
    validate.email = false;
  } else {
    emailInput.nextElementSibling.innerText = "";
    validate.email = true;
  }

  // PERFORMANCE
  if (selectPerformance.value.trim() === "" || selectPerformance === null) {
    selectPerformance.nextElementSibling.innerText = "Select a performance";
    validate.performance = false;
    isTrue = false;
  } else {
    selectPerformance.nextElementSibling.innerText = "";
    validate.performance = true;
  }

  // TICKET TYPE
  if (ticketTypeInput.value.trim() === ""||ticketTypeInput===null) {
    ticketTypeInput.nextElementSibling.innerText = "Select ticket type";
    validate.ticketType = false;
    isTrue = false;
  } else {
    ticketTypeInput.nextElementSibling.innerText = "";
    validate.ticketType = true;
  }

  // TICKET NUMBER
  let ticketNumber = Number(ticketNumberInput.value);
  if (ticketNumberInput.value.trim() === "" || ticketNumber <= 0) {
    ticketNumberInput.nextElementSibling.innerText =
      "Enter valid ticket number";
    validate.ticketNumber = false;
    isTrue = false;
  } else {
    ticketNumberInput.nextElementSibling.innerText = "";
    validate.ticketNumber = true;
  }

  // SEATS
  let seatErrorSpan = seatContainer.nextElementSibling;
  if (selectedSeats.length < ticketNumber) {
    seatErrorSpan.innerText = `You selected ${selectedSeats.length} seat(s) but need ${ticketNumber}`;
    validate.seats = false;
    isTrue = false;
  } else {
    seatErrorSpan.innerText = "";
    validate.seats = true;
  }

  if (!isTrue) return;

  // price determination
  let price = ticketTypeInput.value === "VIP" ? 10000 : 5000;
  let totalCost = price * ticketNumber;

  // to add booked seats
  for (let i = 0; i < ticketNumber; i++) {
    storedBookedSeats.push(selectedSeats[i]);
  }

  localStorage.setItem("bookedSeats", JSON.stringify(storedBookedSeats));

  // BOOKING OBJECT
  let booking = {
    my_name: nameInput.value.trim(),
    phone: phoneInput.value.trim(),
    email: emailInput.value.trim(),
    performance: selectPerformance.value,
    ticketType: ticketTypeInput.value,
    ticketNumber: ticketNumber,
    seats: selectedSeats.slice(0, ticketNumber),
    remainingSeats: totalSeats - storedBookedSeats.length,
    totalCost,
  };

  localStorage.setItem("theaterBooking", JSON.stringify(booking));

  // SUMMARY DISPLAY
  summary.innerHTML = `
    <h3 class="text-lg font-bold mb-2">Booking Summary</h3>
    <p><strong>Name:</strong> ${booking.my_name}</p>
    <p><strong>Phone:</strong> ${booking.phone}</p>
    <p><strong>Email:</strong> ${booking.email}</p>
    <p><strong>Performance:</strong> ${booking.performance}</p>
    <p><strong>Ticket Type:</strong> ${booking.ticketType}</p>
    <p><strong>Tickets:</strong> ${booking.ticketNumber}</p>
    <p><strong>Seats:</strong> ${booking.seats.join(", ")}</p>
    <p><strong>Total Cost:</strong> ₦${booking.totalCost}</p>
    <p class="mt-2 text-blue-700 font-semibold">
      Remaining Seats: ${booking.remainingSeats}
    </p>
  `;

  // Refresh seats
  loadSeats();
});
