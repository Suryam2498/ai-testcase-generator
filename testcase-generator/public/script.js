const generateBtn = document.getElementById("generateBtn");
const resultDiv = document.getElementById("result");

generateBtn.addEventListener("click", async () => {
  const apiKey = document.getElementById("apiKey").value.trim();
  const userStory = document.getElementById("userStory").value.trim();

  if (!apiKey || !userStory) {
    resultDiv.textContent = "Please provide both API key and user story.";
    return;
  }

  resultDiv.textContent = "Generating test cases...";

  try {
    const response = await fetch("/generate-testcases", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        user_story: userStory,
        groq_api_key: apiKey
      })
    });

    const data = await response.json();

    if (!response.ok) {
      resultDiv.textContent = data.error || "Error generating test cases.";
      return;
    }

    renderMarkdownTable(data.result);
  } catch (error) {
    resultDiv.textContent = "Server error. Please try again.";
  }
});

function renderMarkdownTable(markdown) {
  if (!markdown) {
    resultDiv.textContent = "No test cases generated.";
    return;
  }

  const lines = markdown.split("\n").filter(line => line.trim() !== "");

  const tableLines = lines.filter(line => line.includes("|"));

  if (tableLines.length < 2) {
    resultDiv.textContent = markdown;
    return;
  }

  const headers = tableLines[0]
    .split("|")
    .map(h => h.trim())
    .filter(Boolean);

  const rows = tableLines.slice(2).map(line =>
    line
      .split("|")
      .map(cell => cell.trim())
      .filter(Boolean)
  );

  let html = "<table><thead><tr>";
  headers.forEach(header => {
    html += `<th>${header}</th>`;
  });
  html += "</tr></thead><tbody>";

  rows.forEach(row => {
    html += "<tr>";
    row.forEach(cell => {
      html += `<td>${cell}</td>`;
    });
    html += "</tr>";
  });

  html += "</tbody></table>";

  resultDiv.innerHTML = html;
}
