
const express = require("express");
const dotenv = require("dotenv");
const OpenAI = require("openai");

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

app.get("/", function(req, res) {
    res.sendFile(__dirname + "/index.html");
});

// Shared AI connection
async function generateAI(prompt) {

    if (!process.env.GROQ_API_KEY) {
        throw new Error("AI_API_KEY_MISSING");
    }

    const client = new OpenAI({
        apiKey: process.env.GROQ_API_KEY,
        baseURL: "https://api.groq.com/openai/v1"
    });

    const response = await client.chat.completions.create({
        model: "openai/gpt-oss-20b",
        messages: [
            {
                role: "user",
                content: prompt
            }
        ]
    });

    return response.choices[0].message.content;
}

// Common error handler
function handleError(res, error) {
    console.error("AI error:", error.message);

    if (error.message === "AI_API_KEY_MISSING") {
        return res.status(503).json({
            error: "AI service is not configured yet."
        });
    }

    return res.status(500).json({
        error: "AI could not generate a response. Please try again."
    });
}

// AI EMAIL WRITER
app.post("/generate-email", async function(req, res) {
    try {
        const details = req.body.details;

        if (!details) {
            return res.status(400).json({
                error: "Please enter your email details."
            });
        }

        const result = await generateAI(
            "Write a professional email using these details. Only use the provided information. Never invent facts:\n\n" + details
        );

        res.json({ email: result });

    } catch (error) {
        handleError(res, error);
    }
});

// AI TEXT SUMMARIZER
app.post("/summarize", async function(req, res) {
    try {
        const text = req.body.text;

        if (!text) {
            return res.status(400).json({
                error: "Please enter text to summarize."
            });
        }

        const result = await generateAI(
            "Summarize the following text. Keep all important ideas and information. Use simple, clear language. Do not add information that is not in the original text:\n\n" + text
        );

        res.json({ summary: result });

    } catch (error) {
        handleError(res, error);
    }
});

// AI PARAPHRASER
app.post("/paraphrase", async function(req, res) {
    try {
        const text = req.body.text;

        if (!text) {
            return res.status(400).json({
                error: "Please enter text to paraphrase."
            });
        }

        const result = await generateAI(
            "Rewrite the following text in different words while keeping its original meaning. Use natural, clear and grammatically correct language. Do not add new facts:\n\n" + text
        );

        res.json({ paraphrased: result });

    } catch (error) {
        handleError(res, error);
    }
});

// AI STUDY ASSISTANT
app.post("/study-assistant", async function(req, res) {
    try {
        const text = req.body.text;

        if (!text) {
            return res.status(400).json({
                error: "Please enter a topic or question."
            });
        }

        const result = await generateAI(
            "You are a helpful study assistant. Explain the following topic or answer the question using simple words. Organize the explanation with clear headings, important points, and examples when useful. Keep the answer accurate and relevant. Do not invent facts:\n\n" + text
        );

        res.json({ explanation: result });

    } catch (error) {
        handleError(res, error);
    }
});

// AI CODE EXPLAINER
app.post("/explain-code", async function(req, res) {
    try {
        const text = req.body.text;

        if (!text) {
            return res.status(400).json({
                error: "Please paste some code first."
            });
        }

        const result = await generateAI(
            "You are a beginner-friendly programming tutor. Explain the following code in simple words. Identify the programming language if possible, explain the purpose of the program, describe the important lines step by step, and give a small example when useful. Do not invent code that is not provided:\n\n" + text
        );

        res.json({ explanation: result });

    } catch (error) {
        handleError(res, error);
    }
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", function() {
    console.log("NOVA server running on port " + PORT);
});
