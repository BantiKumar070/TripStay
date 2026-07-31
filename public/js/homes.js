const sliders = document.querySelectorAll(".location-slider");

sliders.forEach((slider)=>{

    const next = slider.parentElement.querySelector(".next");
    const prev = slider.parentElement.querySelector(".prev");

    next.addEventListener("click",()=>{
        slider.scrollBy({
            left:1200,
            behavior:"smooth"
        });
    });

    prev.addEventListener("click",()=>{
        slider.scrollBy({
            left:-1200,
            behavior:"smooth"
        });
    });

});