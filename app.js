let btn = document.querySelector(".btn")
let quote_text = document.querySelector(".quote-txt")
let author = document.querySelector('.author')
let speech = document.getElementById("speech")
let copy = document.getElementById("copy")
let twitter = document.getElementById("twitter")
let isFetch = 1

btn.addEventListener("click",()=>{
    isFetch = 2
    btn.innerText = "Loading Quote"
    btn.classList.add("load")
    fetch("https://dummyjson.com/quotes/random")
    .then((response)=>{
        return response.json()
    }).then((data)=>{
  
        btn.classList.remove("load")
        btn.innerText = "New Quote"
        quote_text.innerText = `${data.quote}`
        author.innerText = `By ${data.author}`
    })
    .catch((reject)=>{
        console.log(reject);
        
    })

    if (isFetch == 2){
        speech.addEventListener("click",_=>{
            let txtToVoice = new SpeechSynthesisUtterance(`${quote_text.innerText} ${author.innerText}`)
            speechSynthesis.speak(txtToVoice)
        })
        
        copy.addEventListener("click",_=>{
            navigator.clipboard.writeText(`${quote_text.innerText} ${author.innerText}`) 
        })
    }else{
        alert("Generate Quote")
    }
})



