const signupForm = document.querySelector("#signup-form");

// Run the signup code only on the page with this form.
if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();
        signupForm.reset();
        document.querySelector("#signup-status").textContent = "Thanks! You completed the demo signup.";
    });
}

const cartForm = document.querySelector("#cart-form");
let burgerCount = 0;

if (cartForm) {
    cartForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const quantity = Number(document.querySelector("#quantity").value);
        burgerCount = burgerCount + quantity;
        const burgerWord = burgerCount === 1 ? "burger" : "burgers";
        document.querySelector("#cart-status").textContent =
            "Demo cart: " + burgerCount + " " + burgerWord;
    });
}

const tabs = document.querySelectorAll('[role="tab"]');

// Each tab's aria-controls value matches the ID of its panel.
function showTab(tabToShow) {
    for (const tab of tabs) {
        const isSelected = tab === tabToShow;
        const panel = document.getElementById(tab.getAttribute("aria-controls"));
        tab.setAttribute("aria-selected", isSelected);
        tab.tabIndex = isSelected ? 0 : -1;
        panel.hidden = !isSelected;
    }
}

tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
        showTab(tab);
    });

    tab.addEventListener("keydown", function (event) {
        let nextIndex = index;

        if (event.key === "ArrowRight") {
            nextIndex = (index + 1) % tabs.length;
        } else if (event.key === "ArrowLeft") {
            nextIndex = (index + tabs.length - 1) % tabs.length;
        } else if (event.key === "Home") {
            nextIndex = 0;
        } else if (event.key === "End") {
            nextIndex = tabs.length - 1;
        } else {
            return;
        }

        event.preventDefault();
        showTab(tabs[nextIndex]);
        tabs[nextIndex].focus();
    });
});
