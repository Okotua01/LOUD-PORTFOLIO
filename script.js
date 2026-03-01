const navItemEl= document.getElementById("nav-items")
const menuEl= document.getElementById("menu-icon")
const cancelEl= document.getElementById("cancel")
const aboutEl= document.getElementById("about-item")
const skillsEl= document.getElementById("skills-item")
const experienceEl= document.getElementById("experience-item")
const projectEl= document.getElementById("project-item")
const contactEl= document.getElementById("contact-item")
const headerEl= document.getElementById("header-item")




menuEl.addEventListener("click",function(){
    navItemEl.style.transform = "translateY(0)"
    navItemEl.style.alignItems = "center"
    cancelEl.style.display="block"
    menuEl.style.display="none"
    cancelEl.style.zIndex="999"

})


cancelEl.addEventListener("click",function(){
    navItemEl.style.transform = "translateY(100%)"
    // navItemEl.style.transform = "translateX(100%)"
    cancelEl.style.display="none"
    cancelEl.style.zIndex="999"
    menuEl.style.display="block"



})

aboutEl.addEventListener("click",function(){
    navItemEl.style.transform = "translateY(100%)"
    // navItemEl.style.transform = "translateX(100%)"
    cancelEl.style.display="none"
    // cancelEl.style.zIndex="999"
    menuEl.style.display="block"
    // headerEl.style.alignItems="center"
    // headerEl.style.backgroundColor="red"



})
skillsEl.addEventListener("click",function(){
    navItemEl.style.transform = "translateY(100%)"
    // navItemEl.style.transform = "translateX(100%)"
    cancelEl.style.display="none"
    cancelEl.style.zIndex="999"
    menuEl.style.display="block"




})
experienceEl.addEventListener("click",function(){
    navItemEl.style.transform = "translateY(100%)"
    // navItemEl.style.transform = "translateX(100%)"
    cancelEl.style.display="none"
    cancelEl.style.zIndex="999"
    menuEl.style.display="block"




})
projectEl.addEventListener("click",function(){
    navItemEl.style.transform = "translateY(100%)"
    // navItemEl.style.transform = "translateX(100%)"
    cancelEl.style.display="none"
    cancelEl.style.zIndex="999"
    menuEl.style.display="block"




})
contactEl.addEventListener("click",function(){
    navItemEl.style.transform = "translateY(100%)"
    // navItemEl.style.transform = "translateX(100%)"
    cancelEl.style.display="none"
    cancelEl.style.zIndex="999"
    menuEl.style.display="block"




})




