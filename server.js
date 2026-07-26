const express = require("express");
const Stripe = require("stripe");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


/*
Вставь сюда свой секретный ключ Stripe
Пример:
const stripe = Stripe("sk_test_xxxxxxxxx");
*/

const stripe = Stripe(
"sk_test_ТВОЙ_КЛЮЧ"
);



const services = {

car:{
    name:"Химчистка автомобиля",
    price:7000
},

sofa:{
    name:"Химчистка дивана",
    price:5000
},

mattress:{
    name:"Химчистка матраса",
    price:3000
}

};



app.get("/pay", async(req,res)=>{


try{


const service =
services[req.query.service];



if(!service){

return res.send(
"Услуга не найдена"
);

}



const session =
await stripe.checkout.sessions.create({

payment_method_types:[
"card"
],


line_items:[

{

price_data:{

currency:"eur",

product_data:{

name:service.name

},


unit_amount:
service.price

},


quantity:1

}

],



mode:"payment",



success_url:
"http://localhost:3000/success",



cancel_url:
"http://localhost:3000/cancel"


});



res.redirect(session.url);



}

catch(error){

console.log(error);

res.send(
"Ошибка оплаты"
);

}


});






app.get("/success",(req,res)=>{


res.send(`

<h1>
✅ Оплата прошла успешно
</h1>

<p>
Спасибо за заказ CleanPro
</p>

<a href="/">
Вернуться на сайт
</a>

`);


});






app.get("/cancel",(req,res)=>{


res.send(`

<h1>
❌ Оплата отменена
</h1>

<a href="/">
Вернуться назад
</a>

`);


});







app.listen(3000,()=>{


console.log(
"CleanPro server started: http://localhost:3000"
);


});
