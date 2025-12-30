//dark mode toggle
let themeChangeButton = document.getElementById("theme-toggle-button")

themeChangeButton.addEventListener("click", function(){
    console.log(themeChangeButton)
    document.documentElement.classList.toggle("dark");})

//project nav - doesn't work
let websitesBtn = document.querySelector('[data-filter="web"]')
let appsBtn = document.querySelector('[data-filter="app"]')
let designsBtn = document.querySelector('[data-filter="design"]')
let ecommerceBtn = document.querySelector('[data-filter="ecommerce"]')
let projects = document.querySelectorAll("[class='portfolio-item']")

websitesBtn.addEventListener("click",function(){
    for(let i=0  ; i<projects.length   ; i++){
        if(projects[i].querySelector('[data-category="web"]')== null){
            projects[i].classList.add("hidden")
        }
    }
})

appsBtn.addEventListener("click",function(){
    for(let i=0  ; i<projects.length   ; i++){
        if(projects[i].querySelector('[data-category="app"]')== null){
            projects[i].classList.add("hidden")
        }
    }
})

designsBtn.addEventListener("click",function(){
    for(let i=0  ; i<projects.length   ; i++){
        if(projects[i].querySelector('[data-category="design"]')== null){
            projects[i].classList.add("hidden")
        }
    }
})

ecommerceBtn.addEventListener("click",function(){
    for(let i=0  ; i<projects.length   ; i++){
        if(projects[i].querySelector('[data-category="ecommerce"]')== null){
            projects[i].classList.add("hidden")
        }
    }
})

//let testimonials = document.querySelectorAll(".testimonial-card")
let testimonials = document.getElementById("testimonials-carousel")
let prevBtn = document.getElementById("prev-testimonial")
let nextBtn = document.getElementById("next-testimonial")

nextBtn.addEventListener("click",function(){
    testimonials.style.transform = `translateX(400px)`
})

prevBtn.addEventListener("click",function(){
    testimonials.style.transform = `translateX(0px)`
})

let scrollToTopBtn = document.getElementById("scroll-to-top")
scrollToTopBtn.addEventListener("click", function(){
    window.scrollTo({
    top: 0,
    behavior: "smooth"})
})

//gear icon
let gearIcon = document.getElementById("settings-toggle")
let sideBar = document.getElementById("settings-sidebar")

//showing the side bar when icon is clicked
gearIcon.addEventListener("click", function(){
    sideBar.classList.remove("translate-x-full")
    gearIcon.style.transform = `translateX(-320px)`
})

//removing side bar when x icon is clicked
let closeSideBarBtn = document.getElementById("close-settings")

closeSideBarBtn.addEventListener("click", function(){
    sideBar.classList.add("translate-x-full")
    gearIcon.style.transform = `translateX(0px)`
})

//adjusting font
let alexandriaBtn = document.querySelector("[data-font='alexandria']")
let tajawalBtn = document.querySelector("[data-font='tajawal']")
let cairoBtn = document.querySelector("[data-font='cairo']")

//to add alexandria font
alexandriaBtn.addEventListener("click", function(){
    document.body.classList.remove("font-tajawal")
    document.body.classList.remove("font-cairo")
    document.body.classList.add("font-alexandria")
})

//to add tajawal font
tajawalBtn.addEventListener("click", function(){
    document.body.classList.remove("font-alexandria")
    document.body.classList.remove("font-cairo")
    document.body.classList.add("font-tajawal")
})

//to add cairo font
cairoBtn.addEventListener("click", function(){
    document.body.classList.remove("font-alexandria")
    document.body.classList.remove("font-tajawal")
    document.body.classList.add("font-cairo")
})

//to change theme color - no idea how to do this

//reset btn
let resetBtn = document.getElementById("reset-settings")
resetBtn.addEventListener("click", function(){
    document.body.classList.remove("font-alexandria")
    document.body.classList.remove("font-cairo")
    document.body.classList.add("font-tajawal")
})

//changing active link according to scroll - doesn't work
let heroSection = document.getElementById("hero-section")
let aboutSection = document.getElementById("about")
let skillsSection = document.getElementById("skills-section")
let experienceSection = document.getElementById("experience")
let testimonialSection = document.getElementById("testimonials")
let contactSection = document.getElementById("contact")

heroSection.addEventListener("scroll", function(){
    document.getElementsByClassName("hero-tab").classList.add("active")
})
aboutSection.addEventListener("scroll", function(){
    document.getElementsByClassName("about-tab").classList.add("active")
})
skillsSection.addEventListener("scroll", function(){
    document.getElementsByClassName("skills-tab").classList.add("active")
})
experienceSection.addEventListener("scroll", function(){
    document.getElementsByClassName("experience-tab").classList.add("active")
})
testimonialSection.addEventListener("scroll", function(){
    document.getElementsByClassName("testimonial-tab").classList.add("active")
})
contactSection.addEventListener("scroll", function(){
    document.getElementsByClassName("contact-tab").classList.add("active")
})
