
async function generateEmail() {

    let recipient = document.getElementById("recipient").value.trim();
    let subject = document.getElementById("subject").value.trim();
    let purpose = document.getElementById("purpose").value;
    let tone = document.getElementById("tone").value;
    let length = document.getElementById("length").value;
    let details = document.getElementById("details").value.trim();
    let sender = document.getElementById("sender").value.trim();

    if (subject === "" || details === "") {
        alert("Please enter the subject and main points.");
        return;
    }

    let prompt = `
Write a complete, high-quality email.

Recipient: ${recipient}
Subject: ${subject}
Purpose: ${purpose}
Tone: ${tone}
Length: ${length}
Main points: ${details}
Sender name: ${sender}

Use natural, professional language.
Include a suitable greeting and closing.

IMPORTANT:
Only use the information provided by the user.
Never invent dates, events, names, or facts.
Do not assume anything that is not mentioned.
`;

    let output = document.getElementById("emailOutput");
    let message = document.getElementById("message");

    output.textContent = "AI is writing your email...";
    message.textContent = "";

    try {
        let response = await fetch("/.netlify/functions/ai", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                tool: "generate-email",
                details: prompt
            })
        });

        let data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Email generation failed.");
        }

        output.textContent = data.email;
        message.textContent = "Your AI email is ready!";

    } catch (error) {
        output.textContent = "Could not generate email.";
        message.textContent = error.message;
    }
}

function clearEmail() {

    document.getElementById("recipient").value = "";
    document.getElementById("subject").value = "";
    document.getElementById("details").value = "";
    document.getElementById("sender").value = "";

    document.getElementById("purpose").selectedIndex = 0;
    document.getElementById("tone").selectedIndex = 0;
    document.getElementById("length").selectedIndex = 1;

    document.getElementById("emailOutput").textContent =
        "Your professional email will appear here...";

    document.getElementById("message").textContent = "";
}


function copyEmail() {

    let email = document.getElementById("emailOutput").textContent;

    if (email === "Your professional email will appear here...") {
        alert("Please generate an email first.");
        return;
    }

    navigator.clipboard.writeText(email)
    .then(function() {
        document.getElementById("message").textContent =
            "Email copied successfully!";
    })
    .catch(function() {
        document.getElementById("message").textContent =
            "Copy failed. Please select and copy the email manually.";
    });
}
