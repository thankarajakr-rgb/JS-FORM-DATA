let form =document.getElementById('userForm')
let tablebody=document.getElementById('tableBody')

form.addEventListener('submit',function(e){
    e.preventDefault()

    let name=document.getElementById('Name').value
    let email=document.getElementById('Email').value
    let mobilenumber=document.getElementById('Number').value
    let genderInput = document.querySelector('input[name="gender"]:checked')
  
    if (!genderInput) {
        alert("Please select a gender");
        return;
    }
    let gender =genderInput.value
    

      let user = JSON.parse(localStorage.getItem("user")) || []

      user.push({name,email,mobilenumber,gender})

      localStorage.setItem("user",JSON.stringify(user))

      



      showData()
form.reset()

})

function showData(){
    let user = JSON.parse(localStorage.getItem("user")) || []
    
    tablebody.innerHTML=""
    user.forEach((v,i)=>{

        tablebody.innerHTML +=`<tr>
        <td>${i+1}</td>
        <td>${v.name} </td>
        <td> ${v.email} </td>
        <td>  ${v.mobilenumber} </td>
        <td> ${v.gender}</td>
         </tr>
        `
        
      

    })




}


