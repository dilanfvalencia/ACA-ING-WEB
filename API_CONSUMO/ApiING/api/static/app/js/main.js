    let nextPage = null;
    let prevPage = null;   
    
    //Funcion de cargar los personajes 
    function cargarPersonajes(url) {
        //spinner de carga mientras se cargan los personajes
        const spinner = document.getElementById("spinner");
        const contenedor = document.getElementById("contenedor");

        spinner.style.display = "block";

        // fetch que obtiene la UR, carga los datos y luegoo los muestra
        fetch(url)
            .then(res => res.json())
            .then(data => {
                contenedor.innerHTML = "";
                spinner.style.display = "none";
                
                //for each que toma todos llesultados y por cada resultado crea una card que va en el Contenedor inicial
                data.results.slice(0,12).forEach(p => {

                    // Se crea la card 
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

    // Carga inicial de los personajes, llamando la función 
    cargarPersonajes("https://rickandmortyapi.com/api/character");

    // Funcion de buscar por el nombre
    function buscar() {
        const nombre = document.getElementById("buscar").value;
        cargarPersonajes(`https://rickandmortyapi.com/api/character/?name=${nombre}`);
    }

    // Funcion de abrir el modal de cada uno de los personajes
    function abrirModal(id) {
        
        // Creamos una instancia delmodal de bootstrap para poder obtenerlo
        const modal = new bootstrap.Modal(document.getElementById("modalPersonaje"));
 
        
        fetch(`https://rickandmortyapi.com/api/character/${id}`)
            .then(res => res.json())
            .then(p => {
                // Obtiene todos los ID de loaszonas del modal y las modifica según el personaje

                document.getElementById("modalNombre").innerText = p.name;
                document.getElementById("modalImagen").src = p.image;
                document.getElementById("modalStatus").innerText = p.status;
                document.getElementById("modalSpecies").innerText = p.species;
                document.getElementById("modalGender").innerText = p.gender;
                document.getElementById("modalOrigin").innerText = p.origin.name;
                document.getElementById("modalLocation").innerText = p.location.name;
                document.getElementById("modalEpisodes").innerText = p.episode.length;
        // Muestra el modal
        modal.show();
                

        });
     }

    // Funcioones de paginacion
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
       
        
