let button = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

button.addEventListener ("click", function () {
    let item = document.createElement("li");
    let dlbn = document.createElement("button");

    dlbn.innerText = "delete";
    
    dlbn.classList.add("delete")
    item.innerText = inp.value;

    item.appendChild(dlbn);
    ul.appendChild(item);

    inp.value = "";
});

ul.addEventListener ("click", function (event) {
    if(event.target.classList.contains("delete")) {
        let itemToRemove = event.target.parentElement;
        itemToRemove.remove();
    }
});

