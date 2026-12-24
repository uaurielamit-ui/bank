import {balancelegal,ifclient} from "./val.js";
import { getData ,users} from "./cutomers.js";

function deposit(users){
    const id = getData("enter the id", ifclient);
    const amount = getData("enter amount",balancelegal);
    users.filter((user) => user.id == id).map((user) => user.balance += amount);
    console.log("deposit comlited");
}

function withdrew(users){
    const id = getData("enter the id", ifclient);
    const amount = getData("enter amount",balancelegal);
    const drew = users.filter((user) => user.id == id && user.balance >= amount).map((user) => user.balance -= amount);
    
    if (drew.length >0 )console.log("withdrew comlited");
    else console.log("balance too low");
}

function toClose(){
    const id = getData("enter the id", ifclient);
    users.filter((user) => user.id == id && user.isActive == true).map((user) => user.isActive = false);
    console.log("acount closed");
}

function transferMoney(){
    const idTo = getData("enter the id to transfer: ", ifclient);
    const idfrom = getData("enter the id to transfer from: ", ifclient);
    const amount = getData("enter amount",balancelegal);
    const drew = users.filter((user) => user.id == idfrom && user.balance >= amount).map((user) => user.balance -= amount);
    if (drew.length >0 ){
        users.filter((user) => user.id == idTo).map((user) => user.balance += amount);
        console.log("transfer workt");}
    else console.log("balance too low");    
}

export{deposit,withdrew,toClose,transferMoney}

