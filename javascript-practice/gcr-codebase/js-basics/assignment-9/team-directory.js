// Q5 - Team Members Directory
// Using DOM traversal methods: .next(), .children(), .siblings(), .parent(), .find()

$(document).ready(function () {
    // 1. click a manager to highlight all direct reports inside that team
    $(".manager").click(function (e) {
        e.stopPropagation();
        $(this).next(".reports").find(".employee").toggleClass("highlight-report");
    });

    // 2. hover on an employee to show contact info using .next()
    $(".employee").hover(
        function () {
            $(this).next(".contact-info").stop(true, true).slideDown(150);
        },
        function () {
            $(this).next(".contact-info").stop(true, true).slideUp(150);
        }
    );

    // 3. click on a department to change background of all direct children
    $(".department").click(function (e) {
        // ignore if a button or employee was clicked
        if ($(e.target).is("button, .employee, .manager")) return;
        $(this).children(".team-body").css("background-color", "#eef6fc");
    });

    // 4. select a random employee and highlight sibling employees
    $("#randomEmpBtn").click(function () {
        $(".employee").removeClass("highlight-sibling");
        let allEmployees = $(".employee");
        let randomIndex = Math.floor(Math.random() * allEmployees.length);
        let picked = allEmployees.eq(randomIndex);

        // highlight siblings in the same department list
        picked.siblings(".employee").addClass("highlight-sibling");
        picked.css("outline", "2px solid #2980b9");
    });

    // 5. collapse/expand team using .parent() and .find()
    $(".toggle-team-btn").click(function (e) {
        e.stopPropagation();
        let deptSection = $(this).parent().parent();
        deptSection.find(".team-body").slideToggle(250);
    });
});
