import { users } from "./cutomers.js";

function showStatistics(){
    console.log(
    `=====show statistic=====
    total custumers: ${users.length}
    active account: ${activeAccount()}
    total money: ${totalMoney()}
    avarage balance: ${avarageMoney()}
    highes balance: ${highesBalance()}`) 
       
}

const activeAccount = ()=> {
    return users.filter((user)=>user.isActive === true).length
}


const totalMoney = ()=>{
    return  users.reduce((acc,corent)=> acc + corent.balance,0)
    
}
const avarageMoney = ()=>{
    const all = totalMoney()
    const sum = activeAccount()
    return all / sum 
}


const highesBalance = ()=>{
    let high = 0
    for (const user of users){
        if (user.balance > high) high = user.balance
    }
    return high
}

export {showStatistics}