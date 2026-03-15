let prompt=document.querySelector("#prompt");
let chatcontainer=document.querySelector(".chat-container");
let user={
    data:null,
}
const api_url=  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent"
  
 async function generateresponse(aichatbox){
    let text=aichatbox.querySelector(".ai-chat")
    let requestoption={
        method:"POST",
        headers:{'Content-Type': 'application/json',
            "x-goog-api-key":"AIzaSyB5VM5Q7DuG6mAKvJxtgZMqSIsYc5MePLw"
        },
        body:JSON.stringify({
            
    "contents": [
      {
        "parts": [
          {
            "text": user.data
          }
        ]
      }
    ]
        })
    }
    try{
let response= await fetch(api_url,requestoption)
let data=await response.json()
let apiresponse=data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g,"$1").trim()
text.innerHTML=apiresponse
    }
    catch(error){
console.log(error)
    }


 } 
function createchatbox(html,classes) {
    let div=document.createElement("div");
    div.innerHTML=html;
    div.classList.add(classes);
    return div;
}





 function handlechatmessage(message) {
    user.data=message
    let html = `<img src="user-image.jpg" id="user-image" width="50">
<div class="user-chat">
    ${user.data}
</div>`; 
prompt.value=""                                                         
let userchatbox=createchatbox(html,"user-chat-box");
chatcontainer.appendChild(userchatbox);
 
setTimeout(()=>{
html=`<img src="ai-img.avif" id="ai-image" width="50">
<div class="ai-chat">
    
</div>`
let aichatbox=createchatbox(html,"ai-chat-box")
chatcontainer.appendChild(aichatbox);
generateresponse(aichatbox);
},300)



 }



prompt.addEventListener("keydown",(e)=>{
    if(e.key=="Enter"){
        handlechatmessage(prompt.value);
    }
  
})