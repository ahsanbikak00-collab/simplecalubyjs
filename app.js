var num2=Number(prompt("enter number"));
var op=prompt("*+-/%");
var num3=Number(prompt("enter number"));
var calulater=0;
if(op==="+"){
   calulater= num2+num3
}else if(op==="-"){
    calulater=num2-num3
}else if(op==="*"){
    calulater=num2*num3
}else if(op==="/"){
    calulater=num2/num3
}else if(op==="%"){
    calulater=num2%num3
}else{
    document.write("kucha nahi ha")
}
    document.write(`resulta ya ha:${calulater}`);