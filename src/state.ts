// La constante 'state' es un objeto que actúa como nuestro "cerebro" central
// o "única fuente de verdad" para toda la aplicación.
const state = {
    // 'data' contiene la información real de nuestra aplicación.
    // En este caso, una lista de tareas.
    data: {
      list: [],
    },
    // 'listeners' es un array que almacenará funciones (callbacks).
    // Estos son los "suscriptores" que serán notificados cuando el estado cambie.
    listeners: [], 

    // 'getState' es un método simple para obtener el estado actual.
    // Los componentes lo usarán para leer la información que necesitan mostrar.
    getState() {
      return this.data;
    },

    // 'setState' es el único método que debe modificar el estado.
    setState(newState) {
       // 1. Actualiza el 'data' interno con la nueva versión que recibe.
        this.data = newState;
       // 2. Recorre la lista de 'listeners' (todos los que se suscribieron).
        for(const cb of this.listeners){
            // 3. Ejecuta cada función (callback) que encuentre.
            // Esto notifica a los componentes que el estado ha cambiado, para que puedan re-renderizarse.
            cb();
        }
        console.log("soy el state que ha cambiado ", this.data);
    },

    // 'subscribe' permite que otros componentes se "suscriban" a los cambios del estado.
    subscribe(callback: (any) => any) {
       // Simplemente agrega la función (callback) que recibe como parámetro al array de 'listeners'.
        this.listeners.push(callback)
    },

    // 'addItem' es una "acción" específica para modificar el estado de una manera predecible.
    addItem(item:string) {
        const currentState = this.getState(); // 1. Obtiene una copia del estado actual.
        currentState.list.push(item); // 2. Modifica la lista agregando el nuevo ítem.
        this.setState(currentState); // 3. Llama a setState con el estado ya modificado para guardar el cambio y notificar a los suscriptores.
    },
};

export{state};