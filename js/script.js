
const cards = document.querySelectorAll(".card");

cards.forEach(function(card) {
    card.style.cursor = "pointer";

    card.addEventListener("click", function() {
        const toolName = card.querySelector("h3").textContent;

        if (toolName === "AI Summarizer") {
            window.location.href = "summarizer.html";
        }
        else if (toolName === "AI Paraphraser") {
            window.location.href = "paraphraser.html";
        }
        else if (toolName === "AI Email Writer") {
            window.location.href = "email-writer.html";
        }
        else if (toolName === "AI Study Assistant") {
            window.location.href = "study-assistant.html";
        }
        else if (toolName === "AI Code Explainer") {
            window.location.href = "code-explainer.html";
        }
        else {
            showMessage(toolName + " is coming soon!");
        }
    });
});

function showMessage(message) {
    let notification = document.querySelector(".notification");

    if (!notification) {
        notification = document.createElement("div");
        notification.className = "notification";
        document.body.appendChild(notification);
    }

    notification.textContent = message;
    notification.classList.add("show");

    clearTimeout(window.notificationTimer);

    window.notificationTimer = setTimeout(function() {
        notification.classList.remove("show");
    }, 2500);
}
