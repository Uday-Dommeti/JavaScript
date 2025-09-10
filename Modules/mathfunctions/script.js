import arth from "./utils.js";
import { person} from "./utils.js";
console.log(arth.add(3,6));
console.log(arth.sub(3,6));
console.log(arth.mul(3,6));
console.log(arth.div(3,6));
console.log(arth.greet());
console.log(arth.ar);
const person1=new person();
console.log(person1.details);
person1.changename();
console.log(person1.details);

