const signupForm = document.querySelector("#signup-form");

// Run the signup code only on the page with this form.
if (signupForm) {
    signupForm.addEventListener("submit", function (event) {
        event.preventDefault();
        signupForm.reset();
        document.querySelector("#signup-status").textContent = "Thanks! You completed the demo signup.";
    });
}
