form.addEventListener("submit", async (e) => {
  e.preventDefault();

  document.getElementById("result").innerText = "Generating your plan... 🔥";

  const age = document.getElementById("age").value;
  const weight = document.getElementById("weight").value;
  const goal = document.getElementById("goal").value;
  const level = document.getElementById("level").value;

  const res = await fetch("/api/generate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ age, weight, goal, level }),
  });

  const data = await res.json();

  document.getElementById("result").innerText = data.plan;
});