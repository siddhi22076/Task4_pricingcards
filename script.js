
const monthlyBtn = document.getElementById("monthlyBtn");
const yearlyBtn = document.getElementById("yearlyBtn");

const prices = document.querySelectorAll(".amount");
const periods = document.querySelectorAll(".period");


// Monthly button
monthlyBtn.addEventListener("click", function() {

    prices.forEach(function(price) {
        price.textContent = "₹" + price.dataset.month;
    });

    periods.forEach(function(period) {
        period.textContent = "/ month";
    });

    monthlyBtn.classList.add("active");
    yearlyBtn.classList.remove("active");

});


// Yearly button
yearlyBtn.addEventListener("click", function() {

    prices.forEach(function(price) {
        price.textContent = "₹" + price.dataset.year;
    });

    periods.forEach(function(period) {
        period.textContent = "/ year";
    });

    yearlyBtn.classList.add("active");
    monthlyBtn.classList.remove("active");

});


// Plan selection
const planButtons = document.querySelectorAll(".plan-button");

planButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const planName = button.dataset.plan;

        alert("You selected the " + planName + " plan!");

    });

});
