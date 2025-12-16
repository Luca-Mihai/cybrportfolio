// Simple JavaScript demos aligned with Module 09 topics

// Variables demo
function showVariablesDemo() {
  let name = "Lucas";
  let role = "Web & Cybersecurity Student";
  let isFoodie = true;
  let favoriteArtist = "Ken Carson";
  let swimmingTitles = 3;

  const output = `
name: ${name}
role: ${role}
isFoodie: ${isFoodie}
favoriteArtist: ${favoriteArtist}
swimmingTitles: ${swimmingTitles}
  `.trim();

  const box = document.getElementById("variables-output");
  if (box) {
    box.textContent = output;
  }

  console.log("[Variables Demo]", { name, role, isFoodie, favoriteArtist, swimmingTitles });
}

// Output methods demo
function showAlertDemo() {
  alert("This is alert() — not ideal for UX, but useful for quick debugging.");
}

function showInnerHTMLDemo() {
  const box = document.getElementById("output-methods-output");
  if (box) {
    box.innerHTML = "<strong>innerHTML:</strong> This text was inserted from JavaScript.";
  }
}

function showConsoleLogDemo() {
  console.log("console.log(): This message appears in the DevTools console.");
  const box = document.getElementById("output-methods-output");
  if (box) {
    box.textContent = "Open DevTools → Console to see console.log() in action.";
  }
}

// Functions + user input demo
function greetUser() {
  const input = document.getElementById("username-input");
  const box = document.getElementById("greeting-output");

  if (!input || !box) return;

  const rawName = input.value.trim();

  if (!rawName) {
    box.textContent = "Please enter your name so I can say hi 👋";
    return;
  }

  const greeting = `Hey ${rawName}, welcome to my portfolio site!`;
  box.textContent = greeting;
  console.log("[greetUser]", greeting);
}

function clearGreeting() {
  const input = document.getElementById("username-input");
  const box = document.getElementById("greeting-output");

  if (input) input.value = "";
  if (box) box.textContent = "";
}
