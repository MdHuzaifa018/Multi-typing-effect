const span = document.querySelector('span')

const wordsList =['Developer', 'Coder', 'Teacher','YouTuber'];
const word = 'Developer';
let characterIndex = 0;
let reverseType = false;

const intervalId =setInterval(()=>{
    if(!reverseType){
        span.innerText= span.innerText + word[characterIndex]
        characterIndex++
    }else{
        span.innerText = span.innerText.slice(0, span.innerText.length - 1)
    } 
    if(characterIndex === word.length){
        reverseType = true
    }  
    },800)


