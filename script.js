// Emojis for each list item
const emojis = ["👤", "👥", "🙋", "🧑", "👨", "🧑‍💻"];

// Arabic ordinal labels
const ordinals = [
  "الأول", "الثاني", "الثالث",
  "الرابع", "الخامس", "السادس"
];

function generateList() {
  const nameList   = document.getElementById("nameList");
  const resultCard = document.getElementById("resultCard");
  const nameCount  = document.getElementById("nameCount");

  // Collect non-empty names from the 6 inputs
  const names = [];
  for (let i = 1; i <= 6; i++) {
    const value = document.getElementById(`name${i}`).value.trim();
    if (value !== "") {
      names.push(value);
    }
  }

  // If no names entered, show empty state
  if (names.length === 0) {
    resultCard.classList.add("show");
    nameCount.textContent = "لم يتم إدخال أي اسم";
    nameList.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">😕</span>
        <p>يرجى إدخال اسم واحد على الأقل</p>
      </div>`;
    return;
  }

  // Build list items with animation
  nameCount.textContent = `إجمالي الأسماء: ${names.length}`;
  nameList.innerHTML = "";

  names.forEach((name, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <div class="name-num">${index + 1}</div>
      <span class="name-text">${name}</span>
      <span class="name-emoji">${emojis[index] || "👤"}</span>
    `;
    nameList.appendChild(li);
  });

  // Show the result card
  resultCard.classList.remove("show");
  // Force reflow to restart animation
  void resultCard.offsetWidth;
  resultCard.classList.add("show");

  // Smooth scroll to result
  setTimeout(() => {
    resultCard.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 100);
}

function clearAll() {
  // Clear all inputs
  for (let i = 1; i <= 6; i++) {
    document.getElementById(`name${i}`).value = "";
  }

  // Hide result card
  const resultCard = document.getElementById("resultCard");
  resultCard.classList.remove("show");

  // Focus first input
  document.getElementById("name1").focus();
}

// Allow pressing Enter to generate the list
document.addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    generateList();
  }
});
