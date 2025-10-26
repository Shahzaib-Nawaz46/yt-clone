const humburger = document.getElementById("hamburger")
const NavAfter = document.querySelector(".nav-after")
const NavBefore = document.querySelector(".nav-options")
const main_section = document.querySelector(".main-videos")


function animation() {
      

    if (NavBefore.style.display === "none") {        //its used for click again and again toggle
        NavAfter.style.display = "none"
        NavBefore.style.display = ""
        NavBefore.classList.add("animation-after")
        setTimeout(() => {

        }, 2000)

    } else {
        NavBefore.classList.add("animation")
        setTimeout(() => {
            NavBefore.style.display = "none"         //this is by default cliked by first time
            NavAfter.style.display = ""
        }, 400)
    }
}

humburger.addEventListener("click", animation)


const swiper = new Swiper('.swiper', {
    loop: false,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
   
    slidesPerView: "auto", // how many slides visible
    spaceBetween: 10, // gap between slides
  });


  //main section started

 
   //img changing
  let Thumbnaiimg = document.querySelectorAll(".thumbnail")
      
      Thumbnaiimg.forEach(e => {
       let rand = Math.floor(Math.random()*1000)
       const ThumbnailUrl = `https://picsum.photos/seed/${rand}/300/300`
       e.src = ThumbnailUrl
       
      })


      
        
      
     //changing para  
      let ArrayPara = ["The sun dipped below the horizon, painting the sky in shades of orange and pink.",
      "Technology continues to evolve, shaping the way people connect and communicate.",
      "A soft breeze carried the scent of rain through the open window.",
      "He opened the old diary, finding stories written in faded ink and forgotten memories.",
      "Mountains stood tall against the cloudy sky, their peaks kissed by mist.",
      "She smiled as the first drops of rain touched her face, welcoming the storm.",
      "Books have a way of taking us to places we’ve never been before.",
      "In the middle of chaos, he found a moment of peace watching the stars.",
      "The aroma of freshly brewed coffee filled the quiet morning air.",
      "Creativity often blooms when you least expect it, like wildflowers after rain."]
  
 let para = document.querySelectorAll(".para")
  
  para.forEach((e) =>{
        let rand = Math.floor(Math.random()*10)
        e.innerHTML = ArrayPara[rand]
  
  })
   

const logo = document.querySelectorAll(".para-icon")

logo.forEach(e=>{
   let rand = Math.floor(Math.random()*1000)
    const Url = `https://picsum.photos/seed/${rand}/300/300`
       e.firstElementChild.src = Url
})
  
  

  
//giving random time to video
const TimeDiv = document.querySelectorAll(".img").forEach(e=>{
  let Min = Math.floor(Math.random()*60)
  let Sec = Math.floor(Math.random()*60)


  const Time = e.children[1].innerHTML = `${Min}:${Sec}`
})




//changing channel name
const channelName = document.querySelectorAll(".content-img").forEach(e=>{
  const people = [
  "Ava Johnson",
  "Liam Brown",
  "Sophia Davis",
  "Noah Wilson",
  "Isabella Martinez",
  "Ethan Anderson",
  "Mia Taylor",
  "Lucas Thomas",
  "Charlotte Moore",
  "James White",
  "Amelia Harris",
  "Benjamin Clark",
  "Harper Lewis",
  "Elijah Hall",
  "Evelyn Young",
  "Alexander Allen",
  "Abigail King",
  "Daniel Scott",
  "Emily Green",
  "Michael Adams"
];
  let rand =Math.floor(Math.random()*10)
  let name = people[rand]
  e.children[1].innerHTML = name
  
})


//changing views

const View = document.querySelectorAll(".view-date").forEach(e=>{
   let rand =Math.floor(Math.random()*(1000000-1000+1)+1000)
   if(rand>=1000 && rand<1000000){
     let New = Math.floor(rand/1000)
     e.children[0].innerHTML = `${New}k Views`
    console.log(`${New}k`)
   } else if(rand>=1000000){
       let New = Math.floor(rand/1000000)
       e.children[0].innerHTML =  `${New}M Views`
    console.log(`${New}M`)
   }
 
  
})



//changing date 
const DateChange = document.querySelectorAll(".view-date").forEach(e=>{
  console.log(e.children[1])
   let ArrayDate =  [
  "5 days ago",
  "1 year ago",
  "1 week ago",
  "3 hours ago",
  "2 months ago",
  "10 minutes ago",
  "4 weeks ago",
  "7 years ago",
  "7 minutes ago",
]
 
 let rand =Math.floor(Math.random()*8)
 e.children[1].innerHTML = ArrayDate[rand]
  
})


let videos = document.querySelectorAll(".video").forEach(e=>{
 e.addEventListener("click",()=>{
  console.log("working")
 })
  console.log(e)
})




