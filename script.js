document.getElementById("jobForm")
.addEventListener("submit", async function(e) {

    e.preventDefault();

    const data = {
        fullName: document.getElementById("fullName").value,
        email: document.getElementById("email").value,
        phoneNumber: document.getElementById("phoneNumber").value,
        qualification: document.getElementById("qualification").value,
        experience: document.getElementById("experience").value,
        skills: document.getElementById("skills").value,
        coverLetter: document.getElementById("coverLetter").value
    };

    try {

        const response = await fetch(
            "https://xyijso31nh.execute-api.ap-south-1.amazonaws.com/prod/apply";,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            }
        );

        const result = await response.json();

        alert("Application submitted successfully!");

        document.getElementById("message").innerHTML =
            result.message || "Application submitted successfully!";

        document.getElementById("jobForm").reset();

    } catch (error) {

        console.error("Error:", error);

        alert("Failed to submit application.");

        document.getElementById("message").innerHTML =
            "Failed to submit application.";
    }

});