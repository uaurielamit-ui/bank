import { users } from "./cutomers.js";
function notEmpty(text){
    const newText = text.trim()
    if (!newText){console.log("name is empty");return false;}
    return newText;
}

function accontTypeTrue(accontType){
    const lAccontType = accontType.toLowerCase()
    const legalType = ["regular","premium","student"];
    if (!legalType.includes(lAccontType)){console.log("wrong type");return false}
    return accontType;
}

function balancelegal(balance){
    const goodBalance = Number(balance)
    if(!Number.isFinite(goodBalance)){console.log("enter a number ");return false}
    if (goodBalance < 0) {console.log("number is negative");return false}
    return goodBalance;
}

function ifclient(id){
    const toRetorn = users.find((client)=>client.id==id && client.isActive === true)
    if (toRetorn) return id
    console.log("id is not exists");
    ;
}


export {notEmpty,accontTypeTrue,balancelegal,ifclient}