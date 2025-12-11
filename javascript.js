function buttonClick(thing) {
    alert("Loading: " + thing.textContent);
    thing.style.backgroundColor = "white";
    thing.style.color = "black";
}

function changeBackgroundColor(color) {
    document.body.style.backgroundColor = color;
}

function highlightParagraph(id) {
    let p = document.getElementById(id);
    p.style.backgroundColor = "yellow";
}

let chicagoFacts = [
    "Chicago held the 1893 World’s Fair.",
    "The first skyscraperever was built in the city of Chicago.",
    "Chicago is home to the Chicago Cubs and Bulls."
];

// 
function randomFact() {
    
}
