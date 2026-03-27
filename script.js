function lihatProject(nama){
    alert("ini adalah project saya!"+ nama);
}

let dark = false;
function toggleMode()
{
    document.body.classList.toggle("dark");

    let tombol = document.getElementById("tampilan");

    if(document.body.classList.contains("dark"))
    {
        tombol.innerHTML = "Light Mode";
    }
    else
    {
        tombol.innerHTML = "Dark Mode";
    }
}

let tampil = false;
function toggleAbout(){
    if(tampil === false){
        document.getElementById("deskripsi").style.display = "block";
        tampil = true;
    }
    else{
        document.getElementById("deskripsi").style.display = "none";
        tampil = false;
    }
}

let tampilanproject = false;
function toggleProject(){
    let grid = document.querySelector(".grid");
    if(tampilanproject === false){
        grid.style.display = "grid";
        tampilanproject = true;
    }
    else{
        grid.style.display = "none";
        tampilanproject = false;
    }
}

function bukaModal(judul,deskripsi){
    document.getElementById("modalTitle").innerHTML = judul;
    document.getElementById("modalDesc").innerHTML = deskripsi;
    document.getElementById("modal").style.display = "flex";
}

function tutupModal(){
    document.getElementById("modal").style.display = "none";
}

window.addEventListener("scroll", function(){
    let navbar = document.querySelector(".navbar");
    if(window.scrollY > 50){
        navbar.classList.add("scrolled");
    }
    else{
        navbar.classList.remove("scrolled");
    }
})

let elements = document.querySelectorAll(".hidden");

function cekScroll()
{
    elements.forEach(function(el){

        let posisi = el.getBoundingClientRect().top;
        let layar = window.innerHeight;

        if(posisi < layar - 100){
            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", cekScroll);

cekScroll();