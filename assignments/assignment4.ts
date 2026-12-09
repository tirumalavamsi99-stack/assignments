
let a:number[]= [50000,-2000,3000,-15000,-200,-300,4000,-3000];
//console.log(a.length);
let credit:number=0;
let debit:number=0;
let creditSum: number=0; let debitSum:number=0;
let credSuspicious:number=0;
let debiSuspicious:number=0;
for(let i=0;i<a.length; i++)
{
  if(a[i]>0)
 {
   credit++;
   creditSum= creditSum+a[i];
   if(a[i]>10000){
     credSuspicious++
     console.log(`Suspicious credit Transaction ${a[i]}`);
   }   
 }else if(a[i]<0){
   debit++;
   debitSum= debitSum+a[i];
   if(a[i]<-10000){
     debiSuspicious++
     console.log(`Suspicious debit Transaction ${a[i]}`);
   } 
 }else{
   console.log("No amount during transaction");
 }
 // console.log(a[i]);
}
console.log(`Total No.Of Credit transactions ${credit}`); 
console.log(`Total No.Of Debit transactions ${debit}`); 
console.log(`Total Amount Credited ${creditSum}`); 
console.log(`Total Amount Debited ${debitSum}`); 
console.log(`Total Net Amount in account: ${creditSum+debitSum}`); 
console.log(`Total No.Of Credit Suspicious transactions ${credSuspicious}`); 
console.log(`Total No.Of Debit Suspicious transactions ${debiSuspicious}`); 
console.log(`Total No.Of Suspicious transactions: ${credSuspicious+debiSuspicious}`); 

