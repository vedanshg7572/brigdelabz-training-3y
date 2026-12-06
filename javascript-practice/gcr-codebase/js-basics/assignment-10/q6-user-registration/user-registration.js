// Q6 - User Registration With Duplicate Check using Axios (GET + POST)
// Run JSON Server on port 3006: json-server --watch db.json --port 3006

const API_URL = "http://localhost:3006/users";

let form = document.getElementById("registerForm");
let statusMsg = document.getElementById("statusMsg");

function showStatus(text, isError) {
    statusMsg.textContent = text;
    statusMsg.className = isError ? "msg-error" : "msg-success";
    statusMsg.style.display = "block";
}

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;

    try {
        // step 1: check if email already exists using GET
        let checkResponse = await axios.get(API_URL + "?email=" + encodeURIComponent(email));

        if (checkResponse.data.length > 0) {
            showStatus("Email already registered.", true);
            return;
        }

        // step 2: register user using Axios POST
        await axios.post(API_URL, {
            name: name,
            email: email,
            password: password
        });

        showStatus("User registered successfully!", false);
        form.reset();
    } catch (error) {
        showStatus("Server error. Make sure JSON Server is running on port 3006.", true);
    }
});
