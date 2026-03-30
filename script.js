

const emailForm = document.getElementById('email-form');
const active = document.querySelector('.active');
const hidden = document.querySelector('.hidden');
const btnDismiss = document.querySelector('.dismiss');

emailForm.addEventListener('submit' , (e)=>{
    e.preventDefault();
    const email = document.getElementById('email');
    if (email.value.trim() ==''){
        emailForm.classList.add('error');
        
    }else{
        emailForm.classList.remove('error');
        active.classList.add('notshow');
        hidden.classList.remove('notshow');
        email.value = '';
    }


})


btnDismiss.addEventListener('click' , ()=>{
    active.classList.remove('notshow');
    hidden.classList.add('notshow');

    
})




