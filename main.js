





const elList = document.querySelector(".list");
const select = document.querySelector(".js-select");


const fored = pokemons.forEach((el) => {
    const elItem = document.createElement("li");
    const elSppan = document.createElement("span")
    const elSpan = document.createElement("span");
    const elText = document.createElement("p");
    const elTitle = document.createElement("h1");
    const elImg = document.createElement("img");
    const elOption = document.createElement("option")

    elOption.textContent = el.type[0]
    elTitle.textContent = el.name;
    elSpan.textContent = el.spawn_time;
    elText.textContent = el.type;
    elSppan.textContent = el.id



    select.appendChild(elOption)
    elList.appendChild(elItem)
    elItem.appendChild(elSppan)
    elItem.appendChild(elTitle)
    elItem.appendChild(elImg);
    elItem.appendChild(elSpan)
    elItem.appendChild(elText)


    elImg.src = el.img;
    elImg.alt = el.name;



});

select.addEventListener("change", function () {
    const selectVal = select.value;
    // console.log(selectVal);
    elList.innerHTML =""
    const foreached = pokemons.forEach((el, i) => {
        if (el.type.includes(selectVal)) {
             const elItem = document.createElement("li");
       const elSppan = document.createElement("span")
       const elSpan = document.createElement("span");
       const elText = document.createElement("p");
       const elTitle = document.createElement("h1");
       const elImg = document.createElement("img");
       const elOption = document.createElement("option")
       elOption.textContent = el.type[0]
       elTitle.textContent = el.name;
       elSpan.textContent = el.spawn_time;
       elText.textContent = el.type;
       elSppan.textContent = el.id
       select.appendChild(elOption)
       elList.appendChild(elItem)
       elItem.appendChild(elSppan)
       elItem.appendChild(elTitle)
       elItem.appendChild(elImg);
       elItem.appendChild(elSpan)
       elItem.appendChild(elText)

       elImg.src = el.img;
       elImg.alt = el.name;
            
        }
    });
});
