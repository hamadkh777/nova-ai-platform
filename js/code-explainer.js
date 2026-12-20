
async function explainCode() {

    let text = document.getElementById("inputText").value.trim();

    let output = document.getElementById("outputText");
    let message = document.getElementById("message");

    if (text === "") {
        alert("Please paste some code first!");
        return;
    }

    output.textContent = "AI is analyzing your code...";
    message.textContent = "";

    try {

        let response = await fetch("/.netlify/functions/ai", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                tool: "explain-code",
                text: text
            })
        });

        let data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Code explanation failed.");
        }

        if (typeof marked !== "undefined" &&
            typeof DOMPurify !== "undefined") {

            let html = marked.parse(data.explanation);
            output.innerHTML = DOMPurify.sanitize(html);

        } else {

            output.textContent = data.explanation;

        }

        message.textContent = "Code explained successfully!";

    } catch (error) {

        output.textContent = "Could not explain your code.";
        message.textContent = error.message;

    }
}


function clearCode() {

    document.getElementById("inputText").value = "";

    document.getElementById("outputText").textContent =
        "Your code explanation will appear here...";

    document.getElementById("message").textContent = "";
}


function copyCode() {

    let result = document.getElementById("outputText").innerText;

    if (
        result === "Your code explanation will appear here..." ||
        result === "Could not explain your code." ||
        result === "AI is analyzing your code..."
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
