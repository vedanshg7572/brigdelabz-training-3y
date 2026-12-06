// Q9 - Multi-jQuery Widgets
// Using jq1 (v1.12.4) and jq2 (v3.7.1) together via jQuery.noConflict(true)

// Version 1 (jq1) handles carousel rotation and active widget highlighting
jq1(document).ready(function () {
    let slides = jq1(".slide");
    let index = 0;

    function nextSlide() {
        slides.eq(index).removeClass("current").hide();
        index = (index + 1) % slides.length;
        slides.eq(index).addClass("current").fadeIn(300);
    }

    // auto rotate carousel every 3 seconds
    setInterval(nextSlide, 3000);

    jq1("#nextSlideBtn").click(function () {
        nextSlide();
    });

    // highlight whichever widget the user clicks on
    jq1(".widget").click(function () {
        jq1(".widget").removeClass("active-widget");
        jq1(this).addClass("active-widget");
    });
});

// Version 2 (jq2) handles notification modal and hover tooltips
jq2(document).ready(function () {
    jq2("#versionStatus").text("Loaded: v" + jq1.fn.jquery + " (Carousel) & v" + jq2.fn.jquery + " (Modal/Tooltips)");

    // open and close modal popup
    jq2("#openModalBtn").click(function () {
        jq2("#notifyModal").css("display", "flex");
    });

    jq2("#closeModalBtn").click(function () {
        jq2("#notifyModal").hide();
    });

    // attach tooltips on hover
    jq2(".tooltip-item").hover(
        function () {
            let tipText = jq2(this).attr("data-tip");
            jq2(this).append("<span class='custom-tooltip'>" + tipText + "</span>");
        },
        function () {
            jq2(this).find(".custom-tooltip").remove();
        }
    );
});
