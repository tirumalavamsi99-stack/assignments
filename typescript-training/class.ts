
class First{

    age:number=23;
    method1():string
    {
        let msg:string ="Ram"
       console.log("first class");
       return msg
       
    }
}

class second extends First{

    age:number =25;
    method2()
    {
       //console.log("second class");     
       console.log(super.method1());
    }
}
let obj2= new second();
//console.log(obj2.method1());
//console.log(obj2.age);
obj2.method2();

class third{

    age:number=23;
    method3():void
    {
        
       console.log(this.age);
    }
}
let obj3= new third();
obj3.method3();