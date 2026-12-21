const buttons = document.querySelectorAll("#img-picker li");
const img = document.querySelector("#product-image");

buttons.forEach((btn) => {

    btn.addEventListener("click", (e) => {

        buttons.forEach((btn) => {
            
            btn.querySelector(".color").classList.remove("selected");
            
        });

        const button = e.target;

        const id = button.getAttribute("id");
        button.querySelector(".color").classList.add("selected");

        img.classList.add("changing");

        img.setAttribute("src", `img/Guitarra ${id}.png`);

        setTimeout(() => {

            img.classList.toggle("changing");

        },200)
    });

    
});
