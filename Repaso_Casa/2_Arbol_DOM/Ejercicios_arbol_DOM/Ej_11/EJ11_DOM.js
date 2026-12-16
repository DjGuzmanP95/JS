


window.onload = () => {
    let diva = document.querySelectorAll("div");

    let div1 = diva[0];
    let div2 = diva[1];
    
    div2.style.visibility = "hidden";

    div1.onmouseover = () => {
        div2.style.visibility = "visible";
    };

    div1.onmouseout = () => {
        div2.style.visibility = "hidden";
    };
};

