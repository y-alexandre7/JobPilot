//login navigation

document.getElementById('registerLink').addEventListener('click', ()=>{
               
    document.getElementById('displayWrapper').classList.add('switch');
});
                        
document.getElementById('loginLink').addEventListener('click', ()=>{
                        
    document.getElementById('displayWrapper').classList.remove('switch');
});
