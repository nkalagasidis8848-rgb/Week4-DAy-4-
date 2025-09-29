var code = "";       
var getCode = "";    
var btnvalue;        
var str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$"; 

function generateCode() {
    code = ""; 
    for (var i = 0; i < 8; i++) {
        var char = Math.floor(Math.random() * str.length);
        code += str.charAt(char);
    }
    document.getElementById("codes").innerHTML = code;
}

function disableButton(btnvalue) {
    const submitBtn = document.getElementById("submit");
    submitBtn.disabled = btnvalue;
    if (btnvalue === true) {
        submitBtn.style.backgroundColor = "rgba(73, 119, 209, 0.3)";
        submitBtn.style.color = "rgba(255, 255, 255, 0.5)";
    } else {
        submitBtn.style.backgroundColor = "rgba(73, 119, 209, 1)";
        submitBtn.style.color = "rgba(255, 255, 255, 1)";
    }
}

function evaluateCode() {
    getCode = document.getElementById("codeentered").value; 
    var charset1 = getCode.trim(); 
    var charset2 = code.trim();    
    if (charset1.length === charset2.length && charset1 === charset2) {
        disableButton(false); 
    } else {
        disableButton(true);  
    }
}

document.addEventListener("DOMContentLoaded", () => {
    generateCode();
    disableButton(true);
    var codebox = document.getElementById("codeentered");  
    codebox.addEventListener("input", evaluateCode); 

    const method = document.getElementById("contactMethod");
    const emailWrap = document.getElementById("emailWrap");
    const phoneWrap = document.getElementById("phoneWrap");
    const hideAll = () => { emailWrap.style.display = "none"; phoneWrap.style.display = "none"; };
    hideAll();
    method.addEventListener("change", () => {
        hideAll();
        if (method.value === "email") emailWrap.style.display = "block";
        else if (method.value === "phone") phoneWrap.style.display = "block";
    });
});
