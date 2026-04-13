function changeTheme()
{
   document.body.classList.toggle("dark-theme");
}
async function searchMovie() {
    let movieName = document.getElementById("movieInput").value.trim();
    let resultDiv = document.getElementById("movieResult");

    // Check empty input
    if (movieName === "") {
        resultDiv.innerHTML = "<p>⚠️ Please enter a movie name</p>";
        return;
    }

    let apiKey = "62433e8a"; // 🔴 Replace with your real API key
    let url = `https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`;

    try {
        let response = await fetch(url);
        let data = await response.json();

        console.log(data); // Debug

        if (data.Response === "True") {

            // Handle missing poster
            let poster = data.Poster !== "N/A"
                ? data.Poster
                : "https://via.placeholder.com/300x400?text=No+Image";

            resultDiv.innerHTML = `
                <div class="result-card">
                    <h2>${data.Title}</h2>
                    <img src="${poster}" alt="Movie Poster">
                    <p><strong>Year:</strong> ${data.Year}</p>
                    <p><strong>Genre:</strong> ${data.Genre}</p>
                    <p><strong>Plot:</strong> ${data.Plot}</p>
                    <button onclick="clearResult()">Clear</button>
                </div>
            `;
        } else {
            resultDiv.innerHTML = `<p>❌ ${data.Error}</p>`;
        }

    } catch (error) {
        console.log("Error:", error);
        resultDiv.innerHTML = "<p>⚠️ Something went wrong</p>";
    }
}
function clearResult() {
    document.getElementById("movieResult").innerHTML = "";
    document.getElementById("movieInput").value = "";
}

// 🔥 Press ENTER to search
document.getElementById("movieInput")
.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
        searchMovie();
    }
});
function submitForm() {
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();
    let formMessage = document.getElementById("formMessage");

    // Validation
    if (name === "" || email === "" || message === "") {
        formMessage.style.color = "red";
        formMessage.innerText = "⚠️ All fields are required!";
        return;
    }

    // Email format check
    if (!email.includes("@") || !email.includes(".")) {
        formMessage.style.color = "red";
        formMessage.innerText = "⚠️ Enter a valid email!";
        return;
    }

    // Success
    formMessage.style.color = "green";
    formMessage.innerText = "✅ Form submitted successfully!";

    // Clear fields
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";
}