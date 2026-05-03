function mostrar(id){
    let sec = document.querySelectorAll("section");
    sec.forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
}

function enviar(e){
    e.preventDefault();

    let nombre = document.getElementById("nombre").value;
    let correo = document.getElementById("correo").value;
    let telefono = document.getElementById("telefono").value;
    let clima = document.getElementById("clima").value;
    let dato = document.getElementById("dato").value;
    let animalFav = document.getElementById("animalFav")?.value || "";
    let tieneMascota = document.getElementById("tieneMascota")?.value || "";
    let tipoMascota = document.getElementById("tipoMascota")?.value || "";

    let msg = document.getElementById("msg");

    emailjs.send("service_rznxue9", "template_vkxydo8", {
        nombre: nombre,
        correo: correo,
        telefono: telefono,
        clima: clima,
        dato: dato,
        animalFav: animalFav,
        tieneMascota: tieneMascota,
        tipoMascota: tipoMascota
    })
    .then(function(response){
        msg.innerText = "Gracias " + nombre + ", tomaré en cuenta tu solicitud para ser amigo/as =D";
        msg.style.display = "block";
    })
    .catch(function(error){
        msg.innerText = "Error al enviar el mensaje, pipipi";
        msg.style.display = "block";
        console.log(error);
    });
}

document.addEventListener("DOMContentLoaded", function() {
    const clima = document.getElementById("clima");
    const msgClima = document.getElementById("climaMsg");

    clima.addEventListener("change", function() {
        if (this.value === "frio") {
            msgClima.innerText = "Frío? Ya me caes bien";
            msgClima.style.display = "block";
        } else {
            msgClima.style.display = "none";
        }
    });
});

document.addEventListener("DOMContentLoaded", function() {
    const animales = document.getElementById("animales");

    const animalFavDiv = document.getElementById("animalFavDiv");
    const tieneMascotaDiv = document.getElementById("tieneMascotaDiv");
    const tipoMascotaDiv = document.getElementById("tipoMascotaDiv");

    const tieneMascota = document.getElementById("tieneMascota");

    animales.addEventListener("change", function() {
        if (this.value === "si") {
            animalFavDiv.style.display = "block";
            tieneMascotaDiv.style.display = "block";
        } else {
            animalFavDiv.style.display = "none";
            tieneMascotaDiv.style.display = "none";
            tipoMascotaDiv.style.display = "none";
        }
    });

    tieneMascota.addEventListener("change", function() {
        if (this.value === "si") {
            tipoMascotaDiv.style.display = "block";
        } else {
            tipoMascotaDiv.style.display = "none";
        }
    });
});
document.addEventListener("DOMContentLoaded", function() {
    const fotos = document.querySelectorAll(".item img, .gatos img");

    fotos.forEach(img => {
        img.addEventListener("click", function() {
            const overlay = document.createElement("div");
            overlay.classList.add("zoom-overlay");

            const clone = document.createElement("img");
            clone.src = this.src;

            overlay.appendChild(clone);
            document.body.appendChild(overlay);

            overlay.addEventListener("click", function() {
                overlay.remove();
            });
        });
    });
});