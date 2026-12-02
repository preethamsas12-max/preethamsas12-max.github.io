/*
  LESSON 2: JavaScript = the BEHAVIOUR of the page (what happens when people do things).

  HTML = the walls and rooms,  CSS = the paint,  JavaScript = the electricity and switches.

  Our dark mode button works exactly like a light switch:
    1. FIND the switch             (the button)
    2. WAIT until someone presses  (a "click")
    3. CHANGE the room             (add or remove class="dark")
    4. REMEMBER the choice         (so it is still dark on the next visit)
*/

// 1. FIND the button in the HTML by its id, and keep it in a variable.
//    A variable is a named box that stores something. "const" = this box won't be replaced.
const themeButton = document.getElementById("theme-button");

// A FUNCTION is a recipe: a set of steps with a name. Nothing happens until we "call" it.
// "isDark" is what we give the recipe: true (yes, dark) or false (no, light).
function setTheme(isDark) {
  // CHANGE: add class "dark" to <body> if isDark is true, remove it if false.
  document.body.classList.toggle("dark", isDark);

  // IF it is dark, the button offers "Light". ELSE (otherwise) it offers "Dark".
  if (isDark) {
    themeButton.textContent = "☀️ Day";
  } else {
    themeButton.textContent = "🌙 Night";
  }
}

// 4a. REMEMBER: localStorage is a small notebook inside the visitor's own browser.
//     "try" means: attempt this. If the browser blocks it, "catch" runs and the page still works.
function saveTheme(isDark) {
  try {
    localStorage.setItem("theme", isDark ? "dark" : "light");   // short if/else: condition ? yes : no
  } catch (error) {
    // Nothing to do: the page works, it just won't remember the choice.
  }
}

// 4b. READ the notebook: did this visitor choose dark last time?
function loadTheme() {
  try {
    return localStorage.getItem("theme") === "dark";   // === asks "are these exactly equal?"
  } catch (error) {
    return false;
  }
}

// 2 + 3. WAIT for a click, then switch to the opposite of what it is now.
themeButton.addEventListener("click", function () {
  const isDarkNow = document.body.classList.contains("dark");
  setTheme(!isDarkNow);        // ! means "not": not dark -> dark, dark -> not dark
  saveTheme(!isDarkNow);
});

// When the page first opens, use the remembered choice.
setTheme(loadTheme());

// greet the visitor by time of day.
const hour = new Date().getHours();
const eyebrow = document.querySelector(".eyebrow");

if (hour < 12) {
  eyebrow.textContent = "Good morning · Law Graduate · Legal & Tax Tech";
} else if (hour < 17) {
  eyebrow.textContent = "Good afternoon · Law Graduate · Legal & Tax Tech";
} else {
  eyebrow.textContent = "Good evening · Law Graduate · Legal & Tax Tech";
}
