// Q2 - Product Highlight
// Handling click highlight, hover details, favorite toggle, discount styles, and stock check

$(document).ready(function () {
    // apply special border and badge style to products having data-discount attribute
    $(".product-card[data-discount]").each(function () {
        let discount = $(this).attr("data-discount");
        $(this).css({
            "border-left": "6px solid #27ae60",
            "background-color": "#f4fcf7"
        });
        $(this).find("p").after("<span class='badge' style='background:#d4efdf;color:#1e8449;'>" + discount + "% OFF</span>");
    });

    // click on a product card to highlight it and check if out of stock
    $(".product-card").click(function () {
        $(this).toggleClass("highlighted");

        let stock = Number($(this).attr("data-stock"));
        if (stock === 0) {
            let name = $(this).find("h3").text();
            alert(name + " is currently out of stock!");
        }
    });

    // hover over product card to show/hide extra details
    $(".product-card").hover(
        function () {
            $(this).find(".extra-details").stop(true, true).slideDown(200);
        },
        function () {
            $(this).find(".extra-details").stop(true, true).slideUp(200);
        }
    );

    // clicking favorite button toggles "selected" class without triggering card click
    $(".fav-btn").click(function (event) {
        event.stopPropagation();
        $(this).toggleClass("selected");
        if ($(this).hasClass("selected")) {
            $(this).html("&#9829;");
        } else {
            $(this).html("&#9825;");
        }
    });
});
