const sumBuy = Number(prompt('Введіть суму покупки'));
if (sumBuy >= 500){
   console.log('Вартість із знижкою', +sumBuy/1.03); 
   alert (('Вартість із знижкою ' +sumBuy/1.03));
} else if (sumBuy>=800){
   console.log('Вартість із знижкою', +sumBuy/1.05); 
   alert (('Вартість із знижкою ' +sumBuy/1.05)); 
} else {
    console.log('Вартість', +sumBuy); 
   alert ('Вартість ' +sumBuy); 
}