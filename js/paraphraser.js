
async function paraphraseText() {

    let text = document.getElementById("inputText").value.trim();

    let output = document.getElementById("outputText");
    let message = document.getElementById("message");

    if (text === "") {
        alert("Please enter some text!");
        return;
    }

    output.textContent = "AI is paraphrasing your text...";
    message.textContent = "";

    try {

        let response = await fetch("/.netlify/functions/ai", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                tool: "paraphrase",
                text: text
            })
        });

        let data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Paraphrasing failed.");
        }

        if (typeof marked !== "undefined") {
            output.innerHTML = marked.parse(data.paraphrased);
        } else {
            output.textContent = data.paraphrased;
        }

        message.textContent = "AI paraphrasing completed successfully!";

    } catch (error) {

        output.textContent = "Could not paraphrase your text.";
        message.textContent = error.message;

    }
}


function clearText() {

    document.getElementById("inputText").value = "";

    document.getElementById("outputText").textContent =
        "Your paraphrased text will appear here...";

    document.getElementById("message").textContent = "";
}


function copyText() {

    let result = document.getElementById("outputText").innerText;

    if (
        result === "Your paraphrased text will appear here..." ||
        result === "Could not paraphrase your text." ||
        result === "AI is paraphrasing your text..."
    ) {
        alert("Please paraphrase some text first.");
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
