var productcontainer=document.getElementById("products")
var search=document.getElementById("search")
var products=productcontainer.querySelectorAll("div")

search.addEventListener("keyup",function(event){
    var enteredvalue=event.target.value.toUpperCase()
    for(count=0;count<products.length;count=count+1)
        {

        var productname=products[count].querySelector("p").textContent.toUpperCase()

        if(productname.indexOf(enteredvalue)<0)
        {
            products[count].style.display="none"
        }
        else{
            products[count].style.display="block"
        }
    }
})