const trabajos = document.getElementById('trabajos');
const ventanaTrabajos = document.getElementById('ventana-trabajos');

const datos = [
    {
        id: '1',
        titulo: 'Trabajo #1',
        texto: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi minus optio unde cum recusandae enim ut mollitia deserunt voluptate, harum earum, maxime amet voluptatem dolore exercitationem laborum possimus dolorum in.',
        fecha: '1 Enero de 2025',
    },
    {
        id: '2',
        titulo: 'Trabajo #2',
        texto: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi minus optio unde cum recusandae enim ut mollitia deserunt voluptate, harum earum, maxime amet voluptatem dolore exercitationem laborum possimus dolorum in.',
        fecha: '1 Enero de 2025',
    },
    {
        id: '3',
        titulo: 'Trabajo #3',
        texto: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi minus optio unde cum recusandae enim ut mollitia deserunt voluptate, harum earum, maxime amet voluptatem dolore exercitationem laborum possimus dolorum in.',
        fecha: '1 Enero de 2025',
    },
    {
        id: '4',
        titulo: 'Trabajo #4',
        texto: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi minus optio unde cum recusandae enim ut mollitia deserunt voluptate, harum earum, maxime amet voluptatem dolore exercitationem laborum possimus dolorum in.',
        fecha: '1 Enero de 2025',
    },
    {
        id: '5',
        titulo: 'Trabajo #5',
        texto: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi minus optio unde cum recusandae enim ut mollitia deserunt voluptate, harum earum, maxime amet voluptatem dolore exercitationem laborum possimus dolorum in.',
        fecha: '1 Enero de 2025',
    },
    {
        id: '6',
        titulo: 'Trabajo #6',
        texto: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi minus optio unde cum recusandae enim ut mollitia deserunt voluptate, harum earum, maxime amet voluptatem dolore exercitationem laborum possimus dolorum in.',
        fecha: '1 Enero de 2025',
    },
];

trabajos.addEventListener('click', (e) => {
    e.preventDefault();

    // Comprobamos que el usuario de click en un trabajo
    const trabajoClickeado = e.target.closest('.trabajos__trabajo');

    if(trabajoClickeado){
        // Obtenemos el id del trabajo clickeado
        const id = trabajoClickeado.dataset.id;

        const trabajo = datos.filter((trabajo) => {
            if(trabajo.id === id){
                return trabajo;
            }
        });

        const { titulo, fecha, texto } = trabajo[0];

        ventanaTrabajos.querySelector('.ventana__titulo').innerText = titulo;
        ventanaTrabajos.querySelector('.ventana__fecha').innerText = fecha;
        ventanaTrabajos.querySelector('.ventana__parrafo').innerText = texto;
        ventanaTrabajos.querySelector('.ventana__imagen').src = trabajoClickeado.querySelector('img').src;

        ventanaTrabajos.classList.add('ventana--active');
    }
});

// Eventlistener para cerrar ventana con el boton.
ventanaTrabajos.querySelector('button[data-action="cerrar-ventana"]').addEventListener('click', (e) => {
    e.preventDefault();
    ventanaTrabajos.classList.remove('ventana--active');
});

// Eventlistener para cerrar ventana con el overlay.
ventanaTrabajos.querySelector('.ventana__overlay').addEventListener('click', (e) => {
    e.preventDefault();
    if(e.target.matches('.ventana__overlay')){
        ventanaTrabajos.classList.remove('ventana--active');
    }
});