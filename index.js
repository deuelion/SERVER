const START=()=>{
    const BODY=document.querySelector("body");
    BODY.innerHTML=`
        <h1 style="text-align: center;margin-top: 30%;"> Device User Name</h1>
        <input class="Name" type="text" placeholder="Enter Your UserName" style="width: 95%;margin: 2%;height: 30px;border:none;margin-top: 25%;margin-bottom: 25%;">
        <button class="Started" style="width: 50%;margin-left: 25%;height: 50px;background: forestgreen;border: none;border-radius: 10px;">Chek Device</button>

    `;
    const Name=document.querySelector(".Name");
    const Started=document.querySelector(".Started");
    Started.addEventListener("click",()=>{
        if (Name.value) {
            localStorage.setItem("UserName",Name.value);
            location.reload();
        } else {
            alert("Enter User Name");
        }
    });
};
if (!localStorage.getItem("UserName")) {
    START();
};
