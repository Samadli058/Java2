let myTable = document.getElementById("myTable");

let images = [
    {id: "qirmizi_yarpaq", src: "images/210.jpg"},
    {id: "kirpi", src: "images/hedgehog.jpg"},
    {id: "at", src: "images/horse.jpg"},
    {id: "yasil_yarpaq", src: "images/leaf.jpg"},
    {id: "gobeley", src: "images/mushroom.jpg"},
    {id: "qoza", src: "images/sam-qozasi.jpg"}
];

let paired = [...images, ...images]
    .sort(() => Math.random() - 0.5);

let content = "";
let idCounter = 1;

for (let i = 0; i < 3; i++) {
    content += "<tr>";

    for (let k = 0; k < 4; k++) {

        content += `
        <td id="${idCounter}" onclick="show(this.id)">
        </td>
        `;

        idCounter++;
    }

    content += "</tr>";
}

myTable.innerHTML = content;

let firstCard = null;
let secondCard = null;
let block = false;
let found = 0;

function show(id) {

    if (block) return;

    let element = document.getElementById(id);

    if (
        element.classList.contains("matched") ||
        element === firstCard
    ) return;

    element.style.backgroundImage =
        "url('" + paired[id - 1].src + "')";

    if (firstCard === null) {

        firstCard = element;

    } else {

        secondCard = element;
        block = true;

        let firstValue = paired[firstCard.id - 1];
        let secondValue = paired[secondCard.id - 1];

        if (firstValue.id === secondValue.id) {

            firstCard.classList.add("matched");
            secondCard.classList.add("matched");

            found += 2;

            firstCard = null;
            secondCard = null;
            block = false;

            if (found === 12) {

                setTimeout(() => {

                    alert("You are winner!");
                    location.reload();

                }, 300);
            }

        } else {

            setTimeout(() => {

                firstCard.style.backgroundImage = "";
                secondCard.style.backgroundImage = "";

                firstCard = null;
                secondCard = null;
                block = false;

            }, 500);
        }
    }
}