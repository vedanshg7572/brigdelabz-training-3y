// Q1 - Real-Time Live Search using jQuery AJAX
// Run JSON Server on port 3001: json-server --watch db.json --port 3001

const API_URL = "http://localhost:3001/products";

$(document).ready(function () {
    function fetchProducts(query) {
        $("#loading").show();

        // send GET request with ?q= query parameter
        $.ajax({
            url: API_URL + "?q=" + encodeURIComponent(query),
            method: "GET",
            success: function (data) {
                $("#loading").hide();
                renderProducts(data);
            },
            error: function () {
                $("#loading").hide();
                $("#results").html("<p class='empty-msg'>Failed to connect to JSON Server on port 3001.</p>");
            }
        });
    }

    function renderProducts(products) {
        let container = $("#results");
        container.empty();

        if (!products || products.length === 0) {
            container.html("<p class='empty-msg'>No products found</p>");
            return;
        }

        products.forEach(function (item) {
            let card = $(
                "<div class='product-card'>" +
                    "<img src='" + item.image + "' alt='" + item.name + "'>" +
                    "<h3>" + item.name + "</h3>" +
                    "<p>Rs. " + item.price + "</p>" +
                "</div>"
            );
            container.append(card);
        });
    }

    // load all products initially
    fetchProducts("");

    // live search as user types
    $("#searchInput").on("keyup", function () {
        let value = $(this).val().trim();
        fetchProducts(value);
    });
});
