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
} else if (value === "German") {
    console.log("German selected");

} else if (value === "Italian") {
    console.log("Italian selected");
} else if (value === "Portuguese") {
    console.log("Portuguese selected");
}else if (value === "Russian") {

console.log("Russsian selected");
} else if (value === "Chinese") {
    console.log("Chinese selected");
} else if (value === "Korean") {
    console.log("Korean selected");
} else if (value === "Arabic") {
    console.log("Arabic selected");
} else if ( value === "Hindi") {
    console.log("Hindi");
} else if ( value === "Tamil") {
    console.log("Tamil selected");
} else if ( value === "Telugu") {
    console.log("Telugu selected");
} else if( value ==="Marathi") {
    console.log("Marathi selected");
}else if (value === "Gujarati") {
    console.log("Gujarati selected");
}else if (value === "Bengali") {
    console.log("Bengali selected");
}else if( value === "Punjabi") {
    console.log("Punjabi selected");
}else if(value === "Odia") {
    console.log("Odia selected");
}
});

