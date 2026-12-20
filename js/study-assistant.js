
async function askStudyAssistant() {

    let text = document.getElementById("inputText").value.trim();

    let output = document.getElementById("outputText");
    let message = document.getElementById("message");

    if (text === "") {
        alert("Please enter a topic or question!");
        return;
    }

    output.textContent = "AI is preparing your explanation...";
    message.textContent = "";

    try {

        let response = await fetch("/.netlify/functions/ai", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                tool: "study-assistant",
                text: text
            })
        });

        let data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Explanation failed.");
        }

        if (typeof marked !== "undefined" &&
            typeof DOMPurify !== "undefined") {

            let html = marked.parse(data.explanation);
            output.innerHTML = DOMPurify.sanitize(html);

        } else {

            output.textContent = data.explanation;

        }

        message.textContent = "Explanation generated successfully!";

    } catch (error) {

        output.textContent = "Could not generate an explanation.";
        message.textContent = error.message;

    }
}


function clearStudy() {

    document.getElementById("inputText").value = "";

    document.getElementById("outputText").textContent =
        "Your explanation will appear here...";

    document.getElementById("message").textContent = "";
}


function copyStudy() {

    let result = document.getElementById("outputText").innerText;

    if (
        result === "Your explanation will appear here..." ||
        result === "Could not generate an explanation." ||
        result === "AI is preparing your explanation..."
    ) {
        alert("Please generate an explanation first.");
        return;
    }

    navigator.clipboard.writeText(result)
        .then(function() {
            document.getElementById("message").textContent =
                "Copied successfully!";
        })
        .catch(function() {
            document.getElementById("message").textContent =
                "Copy failed. Please copy manually.";
        });
}
