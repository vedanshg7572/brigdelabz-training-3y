// Q10 - Registration Form Validation
// Client-side validation for name, unique email format, and password length

$(document).ready(function () {
    // simulated list of already registered emails for uniqueness check
    let registeredEmails = ["admin@test.com", "vedansh@mail.com", "user1@gmail.com"];

    $("#regForm").submit(function (event) {
        event.preventDefault();
        let isValid = true;

        let name = $("#fullName").val().trim();
        let email = $("#userEmail").val().trim().toLowerCase();
        let password = $("#userPassword").val();

        // 1. check name is not empty
        if (name === "") {
            $("#fullName").css("border", "2px solid #e74c3c");
            $("#nameError").text("Name cannot be empty.");
            isValid = false;
        } else {
            $("#fullName").css("border", "2px solid #27ae60");
            $("#nameError").text("");
        }

        // 2. check email format and uniqueness
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            $("#userEmail").css("border", "2px solid #e74c3c");
            $("#emailError").text("Please enter a valid email address.");
            isValid = false;
        } else if (registeredEmails.includes(email)) {
            $("#userEmail").css("border", "2px solid #e74c3c");
            $("#emailError").text("This email is already registered.");
            isValid = false;
        } else {
            $("#userEmail").css("border", "2px solid #27ae60");
            $("#emailError").text("");
        }

        // 3. check password minimum 8 characters
        if (password.length < 8) {
            $("#userPassword").css("border", "2px solid #e74c3c");
            $("#passwordError").text("Password must be at least 8 characters.");
            isValid = false;
        } else {
            $("#userPassword").css("border", "2px solid #27ae60");
            $("#passwordError").text("");
        }

        // 4. show success message if all fields are valid
        if (isValid) {
            registeredEmails.push(email);
            $("#successBox").fadeIn(300);
        } else {
            $("#successBox").hide();
        }
    });
});
