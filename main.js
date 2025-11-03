import { pokemons } from "./pokemons.js";
let cards = document.querySelector(".cards")
let search = document.querySelector(".search")
let sort = document.querySelector("#sort")
let modal = document.querySelector(".modal")
let overlay = document.querySelector(".overlay")



function renderdata(filterdata = pokemons) {
    cards.innerHTML = ""

    filterdata.map((item) => {
        let card = document.createElement("div")
        card.innerHTML += `
    <div style="
        width:250px;
        border-radius:20px;
        background:linear-gradient(145deg, rgba(255,255,255,0.25), rgba(255,255,255,0.05));
        backdrop-filter:blur(20px) saturate(180%);
        -webkit-backdrop-filter:blur(20px) saturate(180%);
        border:1px solid rgba(255,255,255,0.3);
        padding:10px;
        box-shadow:0 4px 30px rgba(0,0,0,0.3), inset 0 0 25px rgba(255,255,255,0.1);
        color:white;
        transition:transform 0.3s ease, box-shadow 0.3s ease;
        cursor:pointer;
        position:relative;
    " 
    onmouseover="this.style.transform='scale(1.05)'; this.style.boxShadow='0 8px 40px rgba(0,0,0,0.4)'"
    onmouseout="this.style.transform='scale(1)'; this.style.boxShadow='0 4px 30px rgba(0,0,0,0.3)'"
    >

        <p style="
            background-color:rgba(255,0,0,0.8);
            color:white;
            text-align:center;
            width:50px;
            margin-top:-10px;
            margin-left:190px;
            border-radius:0px 20px 0px 0px;
            padding:5px 10px;
            font-weight:bold;
        ">${item.num}</p>

        <img class="pokeballcard" style="position:absolute; top:5px;" width="30px" src="pokeball.png" >


        <h2 style="margin:10px; text-align:center; text-shadow:0 0 10px rgba(255,255,255,0.4);">
            ${item.name}
        </h2>

        <img src=${item.img} alt="" style="
            margin:0 auto;
            display:flex;
            cursor:pointer;
            width:120px;
            height:120px;
            filter:drop-shadow(0 0 10px rgba(255,255,255,0.5));
        ">

        <h3 style="
            background:rgba(196,228,255,0.4);
            width:120px;
            padding:5px 15px;
            border-radius:20px;
            display:flex;
            margin:10px auto;
            color:#fff;
            font-weight:bold;
            backdrop-filter:blur(10px);
        ">
            Grass Poison
        </h3>

        <p style="margin:5px; text-align:center; margin-top:20px; font-weight:bold;">
            Candy count: ${item.candy_count}
        </p>

        <p style="margin:5px; text-align:center; font-weight:bold;">
            ${item.weight}
        </p>

        <p style="color:#FF99FF; font-weight:bold; margin:10px; text-align:center;">
            Fire Ice Flying Psychic
        </p>

        <p style="
            background:rgba(0,255,255,0.6);
            text-align:center;
            padding:5px 10px;
            border-radius:0px 0px 0px 20px;
            width:50px;
            font-weight:bold;
            margin-bottom:-10px;
            margin-left:-10px;
        ">
            ${item.spawn_time}
        </p>
    </div>
`

        cards.append(card)
        card.addEventListener("click", () => {
            modal.innerHTML = `
    <div style="
        position:relative;
        background:linear-gradient(145deg, rgba(255,255,255,0.25), rgba(255,255,255,0.1));
        backdrop-filter:blur(20px) saturate(180%);
        -webkit-backdrop-filter:blur(20px) saturate(180%);
        border-radius:20px;
        border:1px solid rgba(255,255,255,0.3);
        padding:20px;
        text-align:center;
        box-shadow:0 0 25px rgba(0,0,0,0.3), inset 0 0 30px rgba(255,255,255,0.2);
        color:white;
    ">
        <img class="pokeballcard" style="position:absolute; top:8px; left:8px;" width="30px" src="pokeball.png" >


        <img src="${item.img}" alt="" style="
            width:150px;
            height:150px;
            margin-top:30px;
            filter:drop-shadow(0 0 10px rgba(255,255,255,0.5));
        ">
        
        <p>${item.num}</p>
        <h2 style="margin-top:10px; text-shadow:0 0 10px rgba(255,255,255,0.4);">
            ${item.name}
        </h2>

        <p style="color:#FF4D4D; font-weight:bold; margin-top:10px;">
            <b style="color:white;">Spawn Time:</b> ${item.spawn_time}
        </p>

        <p><strong style="color:#FF4D4D;">weight: </strong>${item.weight}</p>
        <p>${item.candy}</p>
        <p><strong style="color:#FF4D4D;">multipliers: </strong>${item.multipliers}</p>
        <p><strong style="color:#FF4D4D;">weaknesses: </strong>${item.weaknesses}</p>
        <p><strong style="color:#FF4D4D;">spawn-chance: </strong>${item.spawn_chance}</p>
        
    </div>

    
`

            modal.style.display = "block"
            overlay.style.display = "block"


        })

        window.addEventListener("keydown", (esc) => {
            if (esc.key === "Escape") {
                modal.style.display = "none"
                overlay.style.display = "none"
            }
        })





    })



}
renderdata()







window.searchpokemon = function () {
    let inputvalue = search.value.toLowerCase()
    let filterdata = pokemons?.filter((item) =>
        item.name.toLowerCase().includes(inputvalue))
    renderdata(filterdata)
}
searchpokemon()

let originalPokemons = [...pokemons];

sort.addEventListener("change", () => {
    console.log(sort.value);
    
    if(sort.value === "az"){
        pokemons.sort((a, b) => a.name.localeCompare(b.name))

    } else if (sort.value === "za"){
        pokemons.sort((a, b) => b.name.localeCompare(a.name))
    } else if(sort.value === "dafault"){
        pokemons.splice(0, pokemons.length, ...originalPokemons);
    }
    renderdata()
})


overlay.addEventListener('click', () => {
    modal.style.display = "none"
    overlay.style.display = "none"
})








