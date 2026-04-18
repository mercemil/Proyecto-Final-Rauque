
let btntop= document.getElementById("topten")
btntop.addEventListener("click", topJugadores)


async function topJugadores() {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                const data = await response.json();
                const top = document.getElementById('top');
                top.innerHTML = '<h2>TOP 10</h2>' + data.map((user, index) => `<p>${index + 1}. ${user.name}</p>`
                ).join('') 
                document.getElementById('modal').style.display = 'flex';
            } catch (error) {
                console.log(error);
                let problema = document.createElement("div");
                problema.innerHTML = "<p>Error al cargar, intenta nuevamente.</p>";
                document.body.appendChild(problema);
            }
        }

        function closeModal() {
            document.getElementById('modal').style.display = 'none';
        }




