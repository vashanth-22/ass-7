// calculater whe it comes to implemnting we can go with the prompt as well 
// like we can use promp to get the operation and a,b and store to use 
// sir i have used function and short hand function perform calculation 
function operation (op,a,b)
{
    return op(a,b);
}

let add = (a,b) => a+b ;
let sub = (a,b) => a-b ;
let mul = (a,b) => a*b ;
let div = (a,b) => a/b ;
let sq = (a) => a*a;
let cube = (a) => a*a*a;
 console.log(operation(cube,3));