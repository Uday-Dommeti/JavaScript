function add(a,b){
    return a+b;
}
function sub(a,b){
    return a-b;
}
function mul(a,b){
    return a*b;
}
function div(a,b){
    return a/b;
}
function greet(){
    return "Welcome";
}
const ar=[3,5,6,7];
export default{
    add,sub,mul,div,greet,ar
}

export class person{
    details={
        name: 'Uday',
        Age:22,
        Favmovie:'The Batman'
    }
    changename(newname) {
        this.details.name='Uday Dommeti'
    }
}