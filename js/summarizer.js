

async function summarizeText() {

    let text = document.getElementById("inputText").value.trim();

    let output = document.getElementById("outputText");
    let message = document.getElementById("message");

    if (text === "") {
        alert("Please enter some text!");
        return;
    }

    output.textContent = "AI is summarizing your text...";
    message.textContent = "";

    try {

        let response = await fetch("/.netlify/functions/ai", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                tool: "summarize",
                text: text
            })
        });

        let data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Summarization failed.");
        }

        if (typeof marked === "undefined") {
            output.textContent = data.summary;
        } else {
            let html = marked.parse(data.summary);

            let cleanHTML = html
                .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
                .replace(/ on\w+="[^"]*"/gi, "")
                .replace(/ on\w+='[^']*'/gi, "")
                .replace(/javascript:/gi, "");

            output.innerHTML = cleanHTML;
        }

        message.textContent = "AI summary generated successfully!";

    } catch (error) {

        output.textContent = "Could not summarize your text.";
        message.textContent = error.message;

    }
}


function clearText() {

    document.getElementById("inputText").value = "";

    document.getElementById("outputText").textContent =
        "Your summary will appear here...";

    document.getElementById("message").textContent = "";
}


function copySummary() {

    let summary = document.getElementById("outputText").innerText;

    if (
        summary === "Your summary will appear here..." ||
        summary === "Could not summarize your text." ||
        summary === "AI is summarizing your text..."
    ) {
        alert("Please generate a summary first.");
        return;
    }

    navigator.clipboard.writeText(summary)
        .then(function() {

            document.getElementById("message").textContent =
                "Copied successfully!";

        })
        .catch(function() {

            document.getElementById("message").textContent =
                "Copy failed. Please copy manually.";

        });
}
