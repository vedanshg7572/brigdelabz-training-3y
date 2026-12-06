// Q4 - Special Offer Banner
// Demonstrating hide, show, slideUp, slideDown, fadeIn, fadeOut and auto-rotation

$(document).ready(function () {
    // hide specific banners
    $("#hideBtn").click(function () {
        $("#banner1, #banner2").hide();
    });

    // show all hidden banners
    $("#showBtn").click(function () {
        $(".banner").show();
    });

    // slide up and slide down for banner 3
    $("#slideUpBtn").click(function () {
        $("#banner3").slideUp(400);
    });

    $("#slideDownBtn").click(function () {
        $("#banner3").slideDown(400);
    });

    // fade out and fade in for banner 4
    $("#fadeOutBtn").click(function () {
        $("#banner4").fadeOut(500);
    });

    $("#fadeInBtn").click(function () {
        $("#banner4").fadeIn(500);
    });

    // automatic banner rotation every 5 seconds using fadeIn and fadeOut
    let rotateBanners = $(".rotate-banner");
    let current = 0;

    // show first rotating banner on load
    rotateBanners.eq(current).fadeIn(400);

    setInterval(function () {
        rotateBanners.eq(current).fadeOut(400, function () {
            current = (current + 1) % rotateBanners.length;
            rotateBanners.eq(current).fadeIn(400);
        });
    }, 5000);
});
