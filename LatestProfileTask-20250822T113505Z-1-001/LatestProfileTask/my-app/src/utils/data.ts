import { McDon,Barbiq,Pista,Sarvi,Samosa,Nawab,Coffee } from "../assets/Assets";

export const Fielddata = [
    { id: 1, Name: "First Name",fieldName:"First",Icon: false },
    { id: 2, Name: "Last Name",fieldName:"Last", Icon: false },
    { id: 3, Name: "Phone number",fieldName:"phone",Icon: false },
    { id: 4, Name: "Email",fieldName:"Email",Icon: false },
    { id: 5, Name: "Date of birth",fieldName:"DateofBirth",Icon:true },
    { id: 6, Name: "National insurance number",fieldName:"NationalInsuranceNumber", Icon: false },
    { id: 7, Name: "Driving license number",fieldName:"DrivingLicenseNumber", Icon: false },
    { id: 8, Name: "Driving license expiry date",fieldName:"DrivingLicenseExpirydate", Icon:true },
];

export const SingleField=[
    { id: 8, Name: "Badge number/Bill",fieldName:"Badge number", Icon:true },
]
export const CardsData=[
    { id: "1", HeadingaName: "Front Side",cardName:"FirstImage",Icon: true, color:true },
    { id: "2", HeadingaName: "Back Side",cardName:"SecondImage",Icon: true,color:true },
    { id: "3", HeadingaName: "Bill/Badge",cardName:"ThirdImage",Icon: true,color:true },
]
export const SwiggyData=[
    { id: 1, Name: "McDonalds's",Rating:"4.3",  discount: "40% OFF UPTO ₹80",Time:"25-30 min",description:"Burgers,Beverges,Cafe...",Location:"Tolochowki",img:McDon,Item:"veg"},
    { id: 2, Name: "UBQ by Barbeque Nation",Rating:"3.6",  discount: "30% OFF UPTO ₹80",Time:"25-30 min",description:"North indian,Barbecue,Biryani",Location:"Jubliee Hills",img:Barbiq,Item:"NonVeg"},
    { id: 3, Name: "Pista House Haleem",Rating:"4.5",  discount: "20% OFF UPTO ₹80",Time:"30-35 min",description:"Chinese,Biryani",Location:"Gachibowli",img:Pista,Item:"NonVeg"},
    { id: 4, Name: "Sarvi Take Away",Rating:"4.2",  discount: "40% OFF UPTO ₹80",Time:"25-30 min",description:"Biryani,Chinese,Indian,Tand...",Location:"Hi tech city road",img:Sarvi,Item:"NonVeg"},
    { id: 5, Name: "Samosa Party",Rating:"4.5",  discount: "15% OFF UPTO ₹80",Time:"30-35 min",description:"Samosa,Tea...",Location:"Lakdikapool",img:Samosa,Item:"Veg"},
    { id: 6, Name: "Bhalwaan Grand",Rating:"4.5",  discount: "40% OFF UPTO ₹80",Time:"22-30 min",description:"Biryani,Chinese,Indian,Tand....",Location:"Madhapur",img:Pista,Item:"Veg"},
    { id: 7, Name: "The Nawaabs Reastaurant",  discount: "18% OFF UPTO ₹80",Rating:"4.3",Time:"30-35 min",description:"Burgers,Beverges,Cafe...",Location:"Durgam Cheruvu",img:Nawab,Item:"Veg"},
    { id: 8, Name: "Starbucks Coffee",Rating:"4.5",  discount: "30% OFF UPTO ₹80",Time:"25-30 min",description:"Starbucks Coffe,Tea &Snacks...",Location:"Hi tech city",img:Coffee,Item:"Veg"}
  
]
export const filterItems=[
    { id: 1, HeadingaName: "Ratings",Icon: false,  },
    { id: 2, HeadingaName: "Veg/Non-Veg",Icon: false, },
    
]
export const TextDetails=['Increase your online Orders',
'Reach customers far away from you',
'Access to Swiggy tools and support',]