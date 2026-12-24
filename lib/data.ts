
export type Listing={id:string;title:string;state:string;city:string;area:string;bedrooms:number;bathrooms:number;type:string;rent:number;caution:number;service:number;agencyLegal:number;inspectionFee:number;image:string;agentId:string;description:string};
export type Agent={id:string;name:string;agency:string;city:string;areas:string[];rating:number;listings:number;contactNote:string};
export const states=[{state:"FCT",city:"Abuja"},{state:"Lagos",city:"Lagos"},{state:"Kaduna",city:"Kaduna"},{state:"Rivers",city:"Port Harcourt"}];
export const totalPackage=(l:Pick<Listing,"rent"|"caution"|"service"|"agencyLegal">)=>l.rent+l.caution+l.service+l.agencyLegal;
export const naira=(n:number)=>"₦"+n.toLocaleString("en-NG");
// SAMPLE / SEED DATA — illustrative listings to demo the product. Replace with verified
// listings from real agents/sources before launch. No real phone numbers are included.
export const agents:Agent[]=[
{id:"a1",name:"Sample Agent — Abuja",agency:"HouseHunt Demo Realty",city:"Abuja",areas:["Wuse 2","Gwarinpa","Lokogoma"],rating:4.8,listings:12,contactNote:"Contact via listing enquiry"},
{id:"a2",name:"Sample Agent — Lagos",agency:"HouseHunt Demo Realty",city:"Lagos",areas:["Yaba","Lekki","Ikeja"],rating:4.7,listings:18,contactNote:"Contact via listing enquiry"},
{id:"a3",name:"Sample Agent — Kaduna",agency:"HouseHunt Demo Realty",city:"Kaduna",areas:["Barnawa","Ungwan Rimi","Sabon Tasha"],rating:4.6,listings:9,contactNote:"Contact via listing enquiry"},
{id:"a4",name:"Sample Agent — Port Harcourt",agency:"HouseHunt Demo Realty",city:"Port Harcourt",areas:["GRA","Ada George","Rumuola"],rating:4.7,listings:11,contactNote:"Contact via listing enquiry"}];
const L=(id:string,title:string,state:string,city:string,area:string,bedrooms:number,rent:number,inspectionFee:number,agentId:string,img:number):Listing=>({id,title,state,city,area,bedrooms,bathrooms:Math.max(1,bedrooms-1),type:bedrooms===1?"Self-contain / 1 bed":`${bedrooms} bedroom flat`,rent,caution:Math.round(rent*0.1),service:Math.round(rent*0.08),agencyLegal:Math.round(rent*0.1),inspectionFee,image:`/images/house-${img}.svg`,agentId,description:"Sample listing — calm, well-lit home in a serviced neighbourhood. Verify availability, fees and photos with the agent before paying anything."});
export const listings:Listing[]=[
L("h1","2 bedroom flat in Lokogoma","FCT","Abuja","Lokogoma",2,450000,10000,"a1",1),
L("h2","3 bedroom flat in Gwarinpa","FCT","Abuja","Gwarinpa",3,1200000,15000,"a1",2),
L("h3","1 bedroom apartment in Wuse 2","FCT","Abuja","Wuse 2",1,900000,15000,"a1",3),
L("h4","4 bedroom duplex in Guzape","FCT","Abuja","Guzape",4,3500000,25000,"a1",4),
L("h5","2 bedroom flat in Yaba","Lagos","Lagos","Yaba",2,800000,15000,"a2",2),
L("h6","3 bedroom flat in Lekki Phase 1","Lagos","Lagos","Lekki",3,2500000,20000,"a2",3),
L("h7","1 bedroom apartment in Ikeja","Lagos","Lagos","Ikeja",1,650000,10000,"a2",1),
L("h8","4 bedroom duplex in Ajah","Lagos","Lagos","Ajah",4,1800000,20000,"a2",4),
L("h9","2 bedroom flat in Barnawa","Kaduna","Kaduna","Barnawa",2,400000,5000,"a3",1),
L("h10","3 bedroom bungalow in Ungwan Rimi","Kaduna","Kaduna","Ungwan Rimi",3,700000,10000,"a3",2),
L("h11","1 bedroom flat in Sabon Tasha","Kaduna","Kaduna","Sabon Tasha",1,300000,5000,"a3",3),
L("h12","3 bedroom flat in GRA","Rivers","Port Harcourt","GRA",3,1500000,15000,"a4",4),
L("h13","2 bedroom flat in Ada George","Rivers","Port Harcourt","Ada George",2,600000,10000,"a4",1),
L("h14","1 bedroom apartment in Rumuola","Rivers","Port Harcourt","Rumuola",1,450000,8000,"a4",2),
];
