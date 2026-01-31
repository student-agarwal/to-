JS
const tools = document.getElementById("tools");
const languages = document.getElementById("languages");
tools.addEventListener("change", function () {
    const value = this.value;
    if (value === "Flashcards") {
        console.log("Flashcards selected");
    } else if (value === "Learn") {
        console.log("Learn selected");
    } else if (value ==="Study Guides") {
        console.log("Study Guides selected");
    } else if (value ==="Test") {
      console.log("Test selected");
    } else if (value === "Study Groups") {
        console.log("Study Groups selected");
    } else if (value ==="Cheat Sheets") {
        console.log("Cheat Sheets selected");
    } else if (value ==="Discussion") {
        console.log("Discussion selected");
    }
});
languages.addEventListener("change", function () {
    const value = this.value;
    if (value === "French") {
        console.log("French selected");
} else if (value === "Hindi") {
    console.log("Hindi selected");
} else if (value === "Spanish") {
    console.log("Spanish selected ");
} 
});
