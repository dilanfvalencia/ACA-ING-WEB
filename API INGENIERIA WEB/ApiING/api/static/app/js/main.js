    let nextPage = null;
     let prevPage = null;   

    function cargarPersonajes(url) {
        const spinner = document.getElementById("spinner");
        const contenedor = document.getElementById("contenedor");

        spinner.style.display = "block";

        fetch(url)
            .then(res => res.json())
            .then(data => {
                contenedor.innerHTML = "";
                spinner.style.display = "none";
                data.results.slice(0,12).forEach(p => {
                    contenedor.innerHTML += `
                        <div class="card" onclick="abrirModal(${p.id})">
                            <img src="${p.image}">
                            <h3>${p.name}</h3>
                            <p>${p.status}</p>
                            <p>${p.species}</p>
                            
                        </div>
                    `;
                });
                   // Guardamos paginación
            nextPage = data.info.next;
            prevPage = data.info.prev;
            
            });
            
    }

    // carga inicial
    cargarPersonajes("https://rickandmortyapi.com/api/character");

    function buscar() {
        const nombre = document.getElementById("buscar").value;
        cargarPersonajes(`https://rickandmortyapi.com/api/character/?name=${nombre}`);
    }
    function abrirModal(id) {
        
        const modal = new bootstrap.Modal(document.getElementById("modalPersonaje"));
 
      
        fetch(`https://rickandmortyapi.com/api/character/${id}`)
            .then(res => res.json())
            .then(p => {
                document.getElementById("modalNombre").innerText = p.name;
                document.getElementById("modalImagen").src = p.image;
                document.getElementById("modalStatus").innerText = p.status;
                document.getElementById("modalSpecies").innerText = p.species;
                document.getElementById("modalGender").innerText = p.gender;
                document.getElementById("modalOrigin").innerText = p.origin.name;
                document.getElementById("modalLocation").innerText = p.location.name;
                document.getElementById("modalEpisodes").innerText = p.episode.length;
        modal.show();
                

        });
        }
        function siguiente() {
            if (nextPage) {
                cargarPersonajes(nextPage);
            }
        }

        function anterior() {
            if (prevPage) {
                cargarPersonajes(prevPage);
            }
        }


        //Funcion para poner el fondo en efecto BLUR
        const modalEl = document.getElementById("modalPersonaje");
        const pageContent = document.getElementById("contenedor");

        modalEl.addEventListener("show.bs.modal", function () {
            pageContent.classList.add("blur");
        });

    
        modalEl.addEventListener("hidden.bs.modal", function () {
            pageContent.classList.remove("blur");
        });
        
