import { keyInSelect } from "readline-sync";
import { createCustomer, users,showAll, searchCustumer} from "./cutomers.js";
import { deposit ,withdrew,toClose,transferMoney} from "./bankMannegment.js";
import { showStatistics } from "./statistics.js";


function main (){
    // let toExit = false
    let choice = ["create client: ","show all clients: ","add to balance: ","withdrew: ","search by name or id: ","to close: ","show statistic: ","to transfer money: "]

    let option;
    while (option !== -1){
        option = keyInSelect(choice, "please choose: ")
        if (option ===0)createCustomer()
        else if (option ===1)showAll()
        else if (option ===2)deposit(users)
        else if (option ===3)withdrew(users)
        else if (option ===4)searchCustumer()
        else if (option ===5)toClose()
        else if (option ===6)showStatistics()
        else if (option ===7)transferMoney()
    }
}

main()