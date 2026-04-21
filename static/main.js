const urlInput = document.getElementById("urlInput");
const fetchBtn = document.getElementById("fetchBtn");
const errorEl = document.getElementById("error");
const outputSection = document.getElementById("outputSection");
const transcriptOutput = document.getElementById("transcriptOutput");
const downloadBtn = document.getElementById("downloadBtn");
const spinner = document.getElementById("spinner");
const charCount = document.getElementById("charCount");

fetchBtn.addEventListener("click", fetchTranscript);
urlInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") fetchTranscript();
});

downloadBtn.addEventListener("click", () => {
  const text = transcriptOutput.value;
  if (!text) return;
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "transcript.txt";
  a.click();
  URL.revokeObjectURL(url);
});

async function fetchTranscript() {
  const url = urlInput.value.trim();
  if (!url) return;

  setLoading(true);
  clearState();

  try {
    const res = await fetch("/transcript", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    });

    const data = await res.json();

    if (!res.ok) {
      showError(data.error || "Something went wrong.");
    } else {
      showTranscript(data.transcript);
    }
  } catch {
    showError("Network error — make sure the server is running.");
  } finally {
    setLoading(false);
  }
}

function showError(msg) {
  errorEl.textContent = msg;
  errorEl.classList.remove("hidden");
}

function showTranscript(text) {
  transcriptOutput.value = text;
  charCount.textContent = `${text.length.toLocaleString()} characters`;
  outputSection.classList.remove("hidden");
}

function clearState() {
  errorEl.classList.add("hidden");
  outputSection.classList.add("hidden");
  transcriptOutput.value = "";
}

function setLoading(loading) {
  fetchBtn.disabled = loading;
  spinner.classList.toggle("hidden", !loading);
}
