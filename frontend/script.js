alert("JavaScript Connected");

const form = document.getElementById("form");

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    alert("Register Button Clicked");

    try {

        const userData = {
            name: document.getElementById("name").value,
            email: document.getElementById("email").value,
            password: document.getElementById("password").value
        };

        const response = await fetch("http://localhost:8080/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        });

        const message = await response.text();

        alert(message);

    } catch (error) {

        alert("Error: " + error);

        console.log(error);
    }
});