let generatedTelegramLink = "";

function submitPlan() {
  const name = document.getElementById("name").value.trim();
  const age = document.getElementById("age").value.trim();
  const address = document.getElementById("address").value.trim();
  const weight = document.getElementById("weight").value.trim();
  const height = document.getElementById("height").value.trim();
  const goal = document.getElementById("goal").value;

  if (!name || !age || !address || !weight || !height || !goal) {
    alert("Please fill in all fields.");
    return;
  }

  const message =
`New Mehad Nutrition Client 🍽️

Name: ${name}
Age: ${age}
Address: ${address}
Weight: ${weight} kg
Height: ${height} cm
Goal: ${goal}`;

  generatedTelegramLink =
    "https://t.me/mehadnutrition?text=" +
    encodeURIComponent(message);

  document.getElementById("popup").style.display = "flex";
}

function goTelegram() {
  window.location.href = generatedTelegramLink;
}
