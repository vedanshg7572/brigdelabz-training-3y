// Q3 - Interactive FAQ
// Toggle answers on click, hover color change, dblclick collapse all, focus/blur highlight

$(document).ready(function () {
    // click on question to toggle its answer
    $(".faq-question").click(function () {
        $(this).next(".faq-answer").slideToggle(200);
    });

    // hover on question changes text color
    $(".faq-question").hover(
        function () {
            $(this).css("color", "#2980b9");
        },
        function () {
            $(this).css("color", "#222222");
        }
    );

    // double-click any question to collapse all open answers
    $(".faq-question").dblclick(function () {
        $(".faq-answer").slideUp(200);
    });

    // focus on input inside answer highlights parent question
    $(".faq-answer input").focus(function () {
        $(this).closest(".faq-item").find(".faq-question").css("background-color", "#fff3cd");
    });

    // blur resets parent question background color
    $(".faq-answer input").blur(function () {
        $(this).closest(".faq-item").find(".faq-question").css("background-color", "#ffffff");
    });
});
