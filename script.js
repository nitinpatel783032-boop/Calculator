let result = document.getElementsByClassName("display")[0];

function addNumber(num){
    if(num === "." && result.value.includes(".")){
        return;
    }else{
        result.value += num
    }
}

function addOperator(op){
    result.value += op;
    
}

function allclear(){
    result.value = "";
}

function clear1(){
    if(parseFloat(result.value)){
        result.value = result.value.slice(0, -1);
    } 
}

// function sqrt(){
//     if(parseFloat(result.value)){
//         result.value = Math.sqrt(parseFloat(result.value));
//     }
// }

function calculation(){
    try {
        result.value = eval(result.value);
    } catch (error) {
        result.value = "Error";
    }
}
