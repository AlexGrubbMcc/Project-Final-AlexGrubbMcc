$(function () {
    // Show the first product tab when the page opens.
    $(".tab-panel").hide();
    $(".tab-panel").first().show();

    $(".tab-button").click(function () {
        const panelId = $(this).data("tab");

        $(".tab-button").removeClass("tab-active").attr("aria-pressed", "false");
        $(this).addClass("tab-active").attr("aria-pressed", "true");
        $(".tab-panel").hide();
        $("#" + panelId).show();
    });

    // The answer is the next element after its question button.
    $(".faq-answer").hide();

    $(".faq-question").click(function () {
        const question = $(this);
        const otherQuestion = $(".faq-open").not(this);

        otherQuestion.removeClass("faq-open").attr("aria-expanded", "false");
        otherQuestion.next(".faq-answer").stop(true, true).hide();

        question.toggleClass("faq-open");
        question.attr("aria-expanded", question.hasClass("faq-open"));
        question.next(".faq-answer").stop(true, true).slideToggle();
    });

    // Keep the signup on this page and show its confirmation.
    $("#signup-form").on("submit", function (event) {
        event.preventDefault();
        this.reset();
        $("#signup-status").text("Thanks! You completed the demo signup.");
    });

    // Count the burgers added while this product page is open.
    let burgerCount = 0;

    $("#cart-form").on("submit", function (event) {
        event.preventDefault();
        const quantity = Number($("#quantity").val());
        burgerCount = burgerCount + quantity;
        const burgerWord = burgerCount === 1 ? "burger" : "burgers";
        $("#cart-status").text("Demo cart: " + burgerCount + " " + burgerWord);
    });
});
