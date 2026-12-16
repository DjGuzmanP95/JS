function borrar(){
    let item = document.querySelector("section").children;
    let hijos = document.querySelectorAll("article");
    hijos.forEach(e=> {
        item.removeChild(e);
    })
}
