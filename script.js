
document.getElementById("registrationForm")
.addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let age = Number(document.getElementById("age").value);
    let gender = document.getElementById("gender").value;
    let city = document.getElementById("city").value;

    if (age < 18 || age > 100) {
        document.getElementById("message").innerText =
            "Registration is available only for adults aged 18–100.";
        return;
    }

    let profile = document.createElement("div");
    profile.className = "profile";

    profile.innerHTML = `
        <h3>${name.replace(/[&<>"']/g, "")}</h3>
        <p>Age: ${age}</p>
        <p>${gender}</p>
        <p>City: ${city.replace(/[&<>"']/g, "")}</p>
    `;

    document.getElementById("profileList").appendChild(profile);

    document.getElementById("message").innerText =
        "Profile registered successfully!";

    this.reset();
});

    
// Profile Search Functionality
const searchInput = document.getElementById("searchInput");
const profileList = document.getElementById("profileList");

if (searchInput && profileList) {
    searchInput.addEventListener("input", function() {
        const query = this.value.toLowerCase().trim();

        Array.from(profileList.children).forEach(function(card) {
            card.style.display =
                card.textContent.toLowerCase().includes(query)
                ? "block" : "none";
        });
    });
}
