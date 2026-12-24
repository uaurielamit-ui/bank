import {notEmpty,accontTypeTrue,balancelegal, ifclient} from "./val.js"
import pkj from "readline-sync"
const {require}= pkj
const users = []


function createId() {
    let newId = 0;
    return () => ++newId;
}

const getId = createId();

function createCustomer(){
    const id = getId()
    const fullName = getData("enter your name ", notEmpty)
    const accontType = getData("enter your accont type ",accontTypeTrue)
    const balance = getData("enter your balance ", balancelegal)
    const account = {
        id,fullName,accontType,balance,isActive:true
    }
    users.push(account)
    console.log("customer created successfully");    
}


function getData(text,func){
    let goodData = false
    while (!goodData){
    let data = pkj.question(text);
    let validData = func(data);
    if(validData)return validData;
    }
}

const showAll = () => {
    for (const user of users){
        console.log(user);   
    }
}

const byId = ()=> {
    const id = getData("enter the id",balancelegal);
    if(ifclient(id)){
        console.log(users.filter((user)=>user.id == id));
    }
}

const byName = ()=> {
    const name = getData("enter the name",notEmpty);
    const exist = users.filter((user)=> user.fullName == name)
    if (exist.length > 0){console.log(exist);
    }
    else console.log("name did not found");
    
}

function searchCustumer(){
    const searchType = getData("for id prres 1 for name prres 2: ",balancelegal)
    if (searchType == 1)byId();
    else if (searchType == 2)byName()
    }




export {createCustomer, users,showAll,getData,searchCustumer}