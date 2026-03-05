const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
const path = require("path");
app.use(express.static(path.join(__dirname, "public")));

app.post("/generate-testcases", async (req, res) => {
  const { user_story, groq_api_key } = req.body;

  if (!user_story || !groq_api_key) {
    return res.status(400).json({ error: "Missing user_story or groq_api_key" });
  }

  const prompt = `Act as a senior QA engineer.

Generate comprehensive software test cases from the following user story.

User Story:
${user_story}

Return the test cases in a structured table with the following columns:

Test Case ID
Test Scenario
Preconditions
Test Steps
Expected Result
Priority

Generate at least 8–12 high quality test cases.`;

  try {
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${groq_api_key}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "user", content: prompt }
        ]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      return res.status(response.status).json({ error: errorText });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    res.json({ result: content });
  } catch (error) {
    console.error("Error calling Groq API:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
