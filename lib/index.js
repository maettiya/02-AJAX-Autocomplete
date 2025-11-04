// TODO: Autocomplete the input with AJAX calls.
const autoCompleteUrl = "https://dictionary.lewagon.com/autocomplete/";
const display = document.querySelector("#results");

const displayAutoComplete = (event) => {
  const search = document.getElementById("search").value;
  const url = `${autoCompleteUrl}${search}`;

  const addResult = (text) => {
    const li = document.createElement("li");
    li.textContent = text;
    display.appendChild(li);
  };

  if (search.length > 0) {
    fetch(url)
      .then(response => response.json())
      .then((data) => {
        const wordComplete = (data.words);
        console.log(wordComplete);
        const suggestions = wordComplete.slice(0, 5);
        display.innerHTML = "";
        suggestions.forEach((word) => {
          addResult(word);
        });
      });
  }
};

const userKeyUp = document.querySelector("#search");
userKeyUp.addEventListener("keyup", (event) => {
  console.log(event.currentTarget);
  displayAutoComplete(event);
});
