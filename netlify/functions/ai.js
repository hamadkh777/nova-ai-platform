
const OpenAI = require("openai");

exports.handler = async function(event) {
    if (event.httpMethod !== "POST") {
        return {
            statusCode: 405,
            body: JSON.stringify({ error: "Method not allowed" })
        };
    }

    try {
        const { tool, text, details } = JSON.parse(event.body || "{}");

        const input = tool === "generate-email" ? details : text;

        if (!input) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: "Please enter some text." })
            };
        }

        const prompts = {
            "generate-email": "Write a professional email using these details. Only use provided information:\n\n",
            "summarize": "Summarize this text using simple language. Keep important ideas:\n\n",
            "paraphrase": "Rewrite this text in different words without changing its meaning:\n\n",
            "study-assistant": "Explain this topic in simple words with headings and examples:\n\n",
            "explain-code": "Explain this code step by step for a beginner:\n\n"
        };

        if (!prompts[tool]) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: "Unknown AI tool." })
            };
        }

        const client = new OpenAI({
            apiKey: process.env.GROQ_API_KEY,
            baseURL: "https://api.groq.com/openai/v1"
        });

        const response = await client.chat.completions.create({
            model: "openai/gpt-oss-20b",
            messages: [{
                role: "user",
                content: prompts[tool] + input
            }]
        });

        const result = response.choices[0].message.content;

        const responseKey = {
            "generate-email": "email",
            "summarize": "summary",
            "paraphrase": "paraphrased",
            "study-assistant": "explanation",
            "explain-code": "explanation"
        }[tool];

        return {
            statusCode: 200,
            body: JSON.stringify({ [responseKey]: result })
        };

    } catch (error) {
        console.error(error);

        return {
            statusCode: 500,
            body: JSON.stringify({
                error: "AI could not generate a response. Please try again."
            })
        };
    }
};
