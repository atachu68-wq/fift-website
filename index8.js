var lessThan = document.querySelector(".fa-less-than")
lessThan.style.visibility ="hidden"
var greaterThan = document.querySelector(".fa-greater-than")
var image = document.querySelector(".me")
var click = 0
var distance = 0
lessThan.addEventListener("click", function () {
    distance = distance + 100
    image.style.transform = `translateX(${distance}px)`
    image.style.transition = "transform 0.5s ease-in"
    click = click - 1
    if (click == 0){
        lessThan.style.visibility ="hidden"


    }else if(click <= 2){
        greaterThan.style.visibility ="visible"
    }
    else{
        lessThan.style.visibility ="visible"   
    }
})

greaterThan.addEventListener("click", function () {
    distance = distance - 100
    image.style.transform = `translateX(${distance}px)`
    image.style.transition = "transform 0.5s ease-in"
    lessThan.style.visibility ="visible"
    click = click + 1
    if (click > 2){
        greaterThan.style.visibility = "hidden"
    }
    else{
        greaterThan.style.visibility = "visible"
    }




})
