let content = document.querySelector('h1');

let letter = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%&';

let sentence = content.innerText;
let iteration =0;

function textContent(){

    
    let str = sentence.split('').map((char,idx)=>{
        if(idx<iteration){
            return char;
        }
        return letter.split('')[Math.floor(Math.random()*letter.length)]
    }).join('');

    
    iteration+=0.25;
    content.innerText = str; 
    
}

setInterval(textContent,30);

