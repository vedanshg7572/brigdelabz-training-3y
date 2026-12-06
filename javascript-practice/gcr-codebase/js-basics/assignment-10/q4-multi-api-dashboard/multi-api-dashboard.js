// Q4 - Multi-API Dashboard using Fetch + Promise.all
// Run JSON Server on port 3004: json-server --watch db.json --port 3004

const BASE_URL = "http://localhost:3004";

// helper to fetch a single endpoint and catch errors individually
function safeFetch(endpoint) {
    return fetch(BASE_URL + endpoint)
        .then(function (response) {
            if (!response.ok) {
                throw new Error("HTTP error " + response.status);
            }
            return response.json();
        })
        .catch(function () {
            return null; // return null so Promise.all still resolves other APIs
        });
}

function showSkeletons() {
    document.getElementById("usersValue").innerHTML = "<div class='skeleton'></div>";
    document.getElementById("ordersValue").innerHTML = "<div class='skeleton'></div>";
    document.getElementById("productsValue").innerHTML = "<div class='skeleton'></div>";
    document.getElementById("warningBanner").style.display = "none";
}

function loadDashboard() {
    showSkeletons();

    // load all 3 endpoints simultaneously using Promise.all
    Promise.all([
        safeFetch("/users"),
        safeFetch("/orders"),
        safeFetch("/products")
    ]).then(function (results) {
        let users = results[0];
        let orders = results[1];
        let products = results[2];

        let anyFailed = false;

        if (users !== null) {
            document.getElementById("usersValue").innerHTML = "<p class='stat-value'>" + users.length + "</p>";
        } else {
            document.getElementById("usersValue").innerHTML = "<p class='stat-value'>--</p>";
            anyFailed = true;
        }

        if (orders !== null) {
            document.getElementById("ordersValue").innerHTML = "<p class='stat-value'>" + orders.length + "</p>";
        } else {
            document.getElementById("ordersValue").innerHTML = "<p class='stat-value'>--</p>";
            anyFailed = true;
        }

        if (products !== null) {
            document.getElementById("productsValue").innerHTML = "<p class='stat-value'>" + products.length + "</p>";
        } else {
            document.getElementById("productsValue").innerHTML = "<p class='stat-value'>--</p>";
            anyFailed = true;
        }

        if (anyFailed) {
            document.getElementById("warningBanner").style.display = "block";
        }
    });
}

loadDashboard();
