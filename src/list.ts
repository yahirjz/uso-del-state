import { state } from "./state";

class TodoList extends HTMLElement{
    shadow = this.attachShadow({mode:"open"});
    nombre : string = "";
    constructor(){
        super()
        
       
    }
    connectedCallback(){
        state.subscribe(()=>{ // me suscribo al estado 
            this.render() // esto correra cada vez que cambie 
        });
    }   
   
    render(){
        const list = state.getState().list;  //tenderemos la lista con los valores 
        console.log(list);

        this.shadow.innerHTML = `
            <div style = "border:solid 10px red">
                <ul>
                    ${list.map((item)=>{
                        return ` <li>${item}</li> `
                    }).join("")
                }
                </ul>
            </div>
        `
    }
}
customElements.define("my-list", TodoList);