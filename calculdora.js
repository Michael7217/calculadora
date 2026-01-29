const num1 = document.querySelector("#num1")
const num2 = document.querySelector("#num2")
const mostrar = document.querySelector("#mostrar")
const btnadd = document.querySelector("#adi")
const btnsub = document.querySelector("#sub")
const btnamult = document.querySelector("#mult")
const btndivi = document.querySelector("#divi")
const btnc = document.querySelector("#c")

const op=[
    (v1,v2)=>{
        return v1+v2
    },
    (v1,v2)=>{
        return v1-v2
    },
    (v1,v2)=>{
        return v1*v2
    },
    (v1,v2)=>{
        return v1/v2
    }
]

btnc.addEventListener("click", (evt)=>{
    num1.valueAsNumber = null
    num2.valueAsNumber = null
    mostrar.innerHTML= null

})

btnadd.addEventListener("click",(evt)=>{
    const p = document.createElement("p")
    p.innerHTML = op[0](num1.valueAsNumber, num2.valueAsNumber)
    if(mostrar.innerHTML == null){
        mostrar.appendChild(p)
    }else{
        mostrar.innerHTML = null
        mostrar.appendChild(p)
    }
})
btnsub.addEventListener("click",(evt)=>{
    const p = document.createElement("p")
    p.innerHTML = op[1](num1.valueAsNumber, num2.valueAsNumber)
       if(mostrar.innerHTML == null){
        mostrar.appendChild(p)
    }else{
        mostrar.innerHTML = null
        mostrar.appendChild(p)
    }
})
btnamult.addEventListener("click",(evt)=>{
    const p = document.createElement("p")
    p.innerHTML = op[2](num1.valueAsNumber, num2.valueAsNumber)
       if(mostrar.innerHTML == null){
        mostrar.appendChild(p)
    }else{
        mostrar.innerHTML = null
        mostrar.appendChild(p)
    }
})
btndivi.addEventListener("click",(evt)=>{
    const p = document.createElement("p")
    p.innerHTML = op[3](num1.valueAsNumber, num2.valueAsNumber)
       if(mostrar.innerHTML == null){
        mostrar.appendChild(p)
    }else{
        mostrar.innerHTML = null
        mostrar.appendChild(p)
    }
})