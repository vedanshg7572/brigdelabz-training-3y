// Q7 - Search Courses
// Real-time course filtering using .keyup(), highlighting matches with .css(), and showing count

$(document).ready(function () {
    let totalCourses = $(".course-item").length;

    // store original title text so we can reset highlights cleanly
    $(".course-item h3").each(function () {
        $(this).attr("data-original", $(this).text());
    });

    function filterCourses() {
        let query = $("#courseSearch").val().toLowerCase().trim();
        let matchedCount = 0;

        $(".course-item").each(function () {
            let titleEl = $(this).find("h3");
            let originalTitle = titleEl.attr("data-original");
            let fullText = $(this).text().toLowerCase();

            // reset title html before applying new highlight
            titleEl.text(originalTitle);

            if (query === "" || fullText.indexOf(query) !== -1) {
                $(this).show();
                matchedCount++;

                // highlight matched text in the heading using .css()
                if (query !== "") {
                    let regex = new RegExp("(" + query + ")", "gi");
                    let highlighted = originalTitle.replace(regex, "<span class='match'>$1</span>");
                    titleEl.html(highlighted);
                    titleEl.find(".match").css({
                        "background-color": "#ffeaa7",
                        "padding": "1px 4px",
                        "border-radius": "3px"
                    });
                }
            } else {
                // hide courses that don't match search
                $(this).hide();
            }
        });

        $("#courseCount").text("Showing " + matchedCount + " of " + totalCourses + " courses");
    }

    // filter in real-time on keyup
    $("#courseSearch").keyup(function () {
        filterCourses();
    });

    // clear search and reset list
    $("#clearBtn").click(function () {
        $("#courseSearch").val("");
        filterCourses();
    });
});
