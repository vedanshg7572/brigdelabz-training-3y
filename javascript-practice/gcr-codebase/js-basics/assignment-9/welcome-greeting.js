// Q1 - Welcome Page Greeting
// Using jQuery $(document).ready() to run code after DOM loads

$(document).ready(function () {
    let currentHour = new Date().getHours();
    let userName = "Vedansh";
    let greeting = "";

    // decide greeting based on time of day
    if (currentHour < 12) {
        greeting = "Good Morning, " + userName + "!";
    } else if (currentHour < 17) {
        greeting = "Good Afternoon, " + userName + "!";
    } else {
        greeting = "Good Evening, " + userName + "!";
    }

    // set initial greeting text on page load
    $("#greetingText").text(greeting);

    // list of motivational quotes for the Change Greeting button
    let quotes = [
        "Keep pushing forward, one line of code at a time!",
        "Small daily improvements lead to big results.",
        "Code is like humor. When you have to explain it, it's bad.",
        "First, solve the problem. Then, write the code.",
        "Consistency beats talent when talent doesn't work hard."
    ];
    let quoteIndex = 0;

    // change greeting text to a motivational quote on button click
    $("#changeGreetingBtn").click(function () {
        $("#greetingText").text(quotes[quoteIndex]);
        quoteIndex = (quoteIndex + 1) % quotes.length;
    });

    // toggle visibility of the welcome message paragraph
    $("#toggleWelcomeBtn").click(function () {
        $("#welcomeMsg").toggle();
    });

    // show alert when user clicks on the greeting heading
    $("#greetingText").click(function () {
        alert("Current Greeting: " + $(this).text());
    });
});
