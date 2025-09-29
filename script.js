const cold = document.querySelector(".cold")
cold.style.display = "none"


const sign = document.querySelector(".sign")
const continu = document.querySelector(".continu")
continu.addEventListener("click", ()=>{
    const gmail = document.querySelector(".gmail")
    const pasword = document.querySelector(".pasword")
    cold.style.display = "flex"
    sign.style.display = "none"
})




const qush = document.querySelector(".add-cart")
const modal = document.querySelector(".modal")
const svg = document.querySelector(".svg")
qush.addEventListener("click", ()=>{
    modal.classList.toggle("activ")
})
svg.addEventListener("click", ()=>{
    modal.classList.remove("activ")
})

const send = document.querySelector(".send")
send.addEventListener("click", ()=>{
    const trash = document.querySelector(".trash")
    trash.style.display = "block"
    const modal12 = document.querySelector(".modal")
    // modal12.classList.remove("activ")
    const name = document.querySelector(".name")
    const name1 = document.querySelector(".name1")
    const user1 = document.querySelector(".user1")
    const user = document.querySelector(".user")
    if(name !== 0 && user !== 0){
        alert("siz hali hech")
    }else{
        user1.textContent = user.value;
        name1.textContent = name.value;
        user.value = '';

        name.value = '';
    }
    trash.addEventListener("click", ()=>{
        name1.style.display = "none"
        user1.style.display = "none"
        trash.style.display = "none"
    })
})

const add = document.querySelector(".add")
const profiluz = document.querySelector(".profil-uz")
const profil = document.querySelector(".profil")
const tasks = document.querySelector(".tasks")
profil.addEventListener("click", ()=>{
    profiluz.style.display = "flex"
    add.style.display = "none"
})
tasks.addEventListener("click", ()=>{
    add.style.display = "block"
    profiluz.style.display = "none"
})

const edit = document.querySelector(".edit")
const modaluz = document.querySelector(".modal-uz")
const iconca = document.querySelector(".iconca")
edit.addEventListener("click", ()=>{
    modaluz.classList.toggle("active");
})
iconca.addEventListener("click", ()=>{
    modaluz.classList.remove("active");
})

const saqlash = document.querySelector(".saqlash")
saqlash.addEventListener("click", ()=>{
    const inp = document.querySelector(".saqla")
    modaluz.classList.remove("active");
    const now = document.querySelector(".now")
    now.textContent = inp.value;
    inp.value = '';
})
