// Basic local behaviour (placeholder). Backend will replace this later.
const inputEl = document.getElementById('input');
const outEl = document.getElementById('output');
const genBtn = document.getElementById('generate');
const copyBtn = document.getElementById('copy');

genBtn.addEventListener('click', () => {
  const q = inputEl.value.trim() || "Example: Create admin kick command";
  // Placeholder response — real AI comes from backend
  outEl.textContent = `-- Scriptix placeholder response for: ${q}\n\n-- Example Lua:\nprint("This is a placeholder. Connect a backend to generate real code.")`;
});

copyBtn.addEventListener('click', async () => {
  try{
    await navigator.clipboard.writeText(outEl.textContent);
    copyBtn.textContent = "Copied!";
    setTimeout(()=> copyBtn.textContent = "Copy Output",1200);
  }catch(e){
    alert("Copy failed — use Ctrl+C");
  }
});
