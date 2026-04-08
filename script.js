var container = document.querySelector('#container')
var btn = document.querySelector('#btn')
var typename = document.querySelector('#typename')
var tasklist = document.querySelector('#tasklist')

btn.addEventListener('click',()=>{
    let tmp=typename.value
    if(tmp){
        let pEle=document.createElement('p')
        pEle.innerHTML=tmp

        pEle.addEventListener('click',()=>{
            pEle.classList.toggle('completed')
        })

        tasklist.appendChild(pEle)
        typename.value=''
    }
})