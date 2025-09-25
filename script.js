var loginForm = document.querySelector('#loginForm')
var errorMsg = document.querySelector('#errorMsg')

errorMsg.style.display='none'

loginForm.addEventListener('submit',(event)=>{
    event.preventDefault()
    const formData = new FormData(loginForm)
    let username= formData.get('username')
    let password = formData.get('password')
    if(username === 'sakshikharatmal@gmail.com' && password==='sik@76'){
        errorMsg.style.display='block'
        errorMsg.innerHTML='Login successfull !!'
        errorMsg.setAttribute('class','')
        errorMsg.classList.add('success')
    }else{
        errorMsg.style.display='block'
        errorMsg.innerHTML='Loigin failed !!'
        errorMsg.setAttribute('class','')
        errorMsg.classList.add('error')
        
    }
})