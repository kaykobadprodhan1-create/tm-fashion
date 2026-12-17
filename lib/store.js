export const seedProducts = [
 {id:'TM001',name:'Essential Puffer Jacket',category:'Jackets',price:2890,compareAt:3490,stock:18,sizes:['M','L','XL'],colors:['Black','Olive'],image:'https://images.unsplash.com/photo-1544923246-77307dd654cb?auto=format&fit=crop&w=900&q=85',description:'A warm everyday layer with a clean, structured silhouette.',featured:true},
 {id:'TM002',name:'Classic Heavyweight Hoodie',category:'Hoodies',price:1590,compareAt:1890,stock:32,sizes:['M','L','XL','XXL'],colors:['Charcoal','Cream'],image:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85',description:'Soft-touch fleece and a relaxed fit for everyday comfort.',featured:true},
 {id:'TM003',name:'Urban Crew Sweatshirt',category:'Sweatshirts',price:1390,compareAt:0,stock:24,sizes:['M','L','XL'],colors:['Grey','Black'],image:'https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=900&q=85',description:'A versatile winter essential with a minimal finish.',featured:false},
 {id:'TM004',name:'Quilted Winter Vest',category:'Jackets',price:2190,compareAt:2590,stock:11,sizes:['M','L','XL'],colors:['Black','Navy'],image:'https://images.unsplash.com/photo-1548126032-079a0fb0099d?auto=format&fit=crop&w=900&q=85',description:'Lightweight warmth with a practical layered profile.',featured:true},
 {id:'TM005',name:'Everyday Knit Sweater',category:'Sweaters',price:1790,compareAt:0,stock:16,sizes:['M','L','XL'],colors:['Beige','Charcoal'],image:'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85',description:'A refined knit layer designed for cooler days.',featured:false},
 {id:'TM006',name:'Relaxed Fit Hoodie',category:'Hoodies',price:1690,compareAt:1990,stock:4,sizes:['L','XL'],colors:['Stone'],image:'https://images.unsplash.com/photo-1578681994506-b8f463449011?auto=format&fit=crop&w=900&q=85',description:'Easy comfort, understated details and a relaxed shape.',featured:false}
];
export const seedOrders = [
 {id:'TM-26001',customer:'Rafi Ahmed',phone:'01712-345678',address:'Gangni, Meherpur',items:[{name:'Classic Heavyweight Hoodie',size:'L',color:'Charcoal',qty:1,price:1590}],total:1590,status:'Pending',channel:'Online',date:new Date().toISOString()},
 {id:'TM-26002',customer:'Nabil Hasan',phone:'01812-987654',address:'Mirpur, Dhaka',items:[{name:'Essential Puffer Jacket',size:'M',color:'Black',qty:1,price:2890}],total:2890,status:'Processing',channel:'Online',date:new Date(Date.now()-86400000).toISOString()}
];
export const money = n => '৳'+Number(n||0).toLocaleString('en-BD');
