import { state } from "./state";

class Form extends HTMLElement{
     shadow = this.attachShadow({mode: "open"});
    constructor(){
        super();
        this.render()
    }
    //Cuando esta conectado el conponente vamos a escuchar el evento del form
    connectedCallback(){ //! SI ESTE NO ESTA BIEN ESCRITO PODEMOS TENER UN PROBLEMA 
       const form = this.shadow.querySelector(".form");
        form?.addEventListener("submit", (e) =>{
            e.preventDefault();
            const f = e.target as any; //El formulario tomalo como any
            // console.log(f.text.value) 
            state.addItem(f.text.value) // recibimos el text de nuestro input con name ="text"
        })
    }
   
    render(){
        this.shadow.innerHTML = `
            <form class = "form">
                <input name = "text">
                <button>+</button>
            </form>
        `
    }
}
customElements.define("my-form", Form);