function formContact(event){
    event.preventDefault()
    let firstName=document.getElementById("first").value
    let lastName=document.getElementById("second").value
    let email=document.getElementById("third").value
    let comment=document.getElementById("fourth").value

    let alert=document.getElementById("alert")
    alert.style.display="block"
    alert.textContent="Thank You "+firstName+" "+lastName+" ."

}