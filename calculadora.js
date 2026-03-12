

let botones = document.querySelectorAll('[data-number]');
let pantalla = document.querySelector('.pantalla');
let operadores = document.querySelectorAll('[data-op]');
let acciones = document.querySelectorAll('[data-action]');


let calculadora = {
    valorInicial: null,
    operacion: null,
    nuevoValor : null,
    calculo(){
       if(this.operacion && this.nuevoValor !== null){
              switch(this.operacion){
                case 'multiplicar':
                let multiplicar = this.valorInicial* this.nuevoValor;
                this.valorInicial = multiplicar;
                this.nuevoValor = 0;
                format(multiplicar);
                return multiplicar;

            case 'dividir':
                let dividir = this.valorInicial / this.nuevoValor;
                this.valorInicial = dividir;
                this.nuevoValor = 0;
                format(dividir);
                return dividir;
                
            case 'sumar':
               let sumar = this.valorInicial + this.nuevoValor;
                this.valorInicial = sumar;
                this.nuevoValor = 0;
                format(sumar);
                return sumar;
         
              case 'restar':
                let restar = this.valorInicial - this.nuevoValor;
                this.valorInicial = restar;
                this.nuevoValor = 0;
                format(restar)
                return restar;
            
            default:
                return null;
        }
       }else{
            return this.valorInicial;
       }
    },
    reset(){
        this.valorInicial = 0;
        this.nuevoValor= null;
        this.operacion = null;
        this.updateDisplay();
    },
    updateDisplay(result){
        if(result){
            pantalla.textContent = result
        }
        else{
            if(this.operacion === null){
                pantalla.textContent = this.valorInicial;
                }
            else if(this.operacion !== null && this.nuevoValor === null){
                this.nuevoValor = 0
                pantalla.textContent = this.nuevoValor;
            }
            else if(this.nuevoValor !== null){
                pantalla.textContent = this.nuevoValor
            }
        }
    }
        
}


//botones numericos 
botones.forEach(boton =>{
    boton.addEventListener('click', ()=>{
        if(calculadora.valorInicial === null && calculadora.operacion === null){
            console.log('inicia la calculadora primero');
        }
        else if(calculadora.valorInicial !== null && calculadora.operacion === null){
            if(calculadora.valorInicial === 0 || calculadora.valorInicial === '0'){
                calculadora.valorInicial = boton.dataset.number 
                calculadora.updateDisplay();
            }else if(calculadora.valorInicial.length<12){
                calculadora.valorInicial = calculadora.valorInicial + boton.dataset.number 
                calculadora.updateDisplay();
            }
        }
        else if (calculadora.valorInicial !== null && calculadora.operacion !== null){
            if(calculadora.nuevoValor === 0 || calculadora.nuevoValor === '0'){
                calculadora.nuevoValor = boton.dataset.number 
                calculadora.updateDisplay();
            }else if(calculadora.nuevoValor.length<12){
                calculadora.nuevoValor = calculadora.nuevoValor + boton.dataset.number 
                calculadora.updateDisplay();

            }
        }
        
    })
})

//botones de operaciones
operadores.forEach(operador =>{
    operador.addEventListener('click', ()=>{
       if(calculadora.valorInicial === null){
            console.log('inicia la calculadora para hacer la operacion ' + operador.dataset.op)
       }else{
            calculadora.operacion = operador.dataset.op;
            calculadora.updateDisplay()
       }
    })
})

//botones de accion
acciones.forEach(accion =>{
    accion.addEventListener('click', ()=>{
    if(accion.dataset.action === 'reset'){
         calculadora.reset();
       }else if(accion.dataset.action === 'resultado' && calculadora.operacion !== null){
            calculadora.valorInicial = Number(calculadora.valorInicial);
            calculadora.nuevoValor = Number(calculadora.nuevoValor);
            calculadora.calculo();
       }
    })
})



function format (resultado){
   if(resultado %1 !== 0){
        let decimal = String(resultado);
        if(decimal.length < 12){
            calculadora.updateDisplay(resultado)
        }else{
            let limite = resultado.toPrecision(10)
            calculadora.updateDisplay(limite)
        }
   }else{
        let indx = String(resultado);
        if(indx.length < 12){
            calculadora.updateDisplay(resultado)
            console.log(resultado)
        }else{
            let limite = resultado.toPrecision(10);
            calculadora.updateDisplay(limite)
            console.log(limite)
    }
   }
}
   