function addTwo(num: number): number{

    return num + 2
}

function getUpper(val: string){
    return val.toUpperCase()
}

function signUpUser(name: string, email:string, isPaid: boolean){
    console.log("user signed up successfully.")
}

var loginUser = (name:string ,email:string ,isPaid:boolean = false) => {
    console.log("user logged in successfully.")
}
addTwo(5)
getUpper("hello")
signUpUser("krishna","krishnasinghking4444@gmail.com", false)
loginUser("krishna","krih35@gmail.com",)


function getValue(myVal: number):boolean | string{
    if(myVal > 5){
        return true
    }
    return  "200 OK"
}

const getHello = (s: string) : string => {
    return ""
}

const heros = ["thor", "spiderman", "ironman"]

heros.map((hero): string => {
    return `hero is ${hero}`
})

function consoleError(errmsg: string):void{
    console.log(errmsg);

}

function handalingError(errmsg: string):never{
    throw new Error(errmsg);
}


export {};