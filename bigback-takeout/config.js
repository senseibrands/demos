// BigBack Takeout settings. Everything the shop changes lives in this file.
window.BB = {
  // GoHighLevel: paste each workflow's Inbound Webhook URL between the quotes.
  // While a box is empty the site runs in preview and sends nothing.
  ghl: { order: "", club: "", message: "" },

  phone: "585-340-6237",
  address: "459 Jay St, Rochester, NY",
  prepMinutes: 25,     // soonest pickup after an order comes in
  slotMinutes: 15,     // gap between pickup times

  // 24-hour clock, Rochester time. null = no online orders that day.
  hours: { Sun: null, Mon: ["12:00","19:00"], Tue: ["11:00","19:00"], Wed: ["11:00","19:00"], Thu: ["11:00","19:00"], Fri: ["11:00","19:00"], Sat: ["11:00","19:00"] },
  closedDates: ["2027-01-01"],   // days the shop is shut, as YYYY-MM-DD

  flavors: ["Buffalo Garlic Parmesan","Garlic Parmesan","Mild","Hot","Barbecue","Honey Garlic","Honey Hot","Sweet & Spicy Pineapple","Lemon Pepper","Country Sweet"],

  // wings:true asks for a wing flavor. day:"Tue" or "Wed" makes it a one-day special. price:null shows "Call for price".
  menu: [
    { id:"combos", name:"Combos", color:"#FFC815", photo:"smash-burger", item:"c-single", alt:"Smash burger with grilled onions and sauce wrapped in foil", items:[
      { id:"box", name:"Smash Burger Box", desc:"Double smash burger, 5 wings, fries and a drink", price:25, wings:true },
      { id:"c-single", name:"Single Smash Burger Combo", price:15 },
      { id:"c-bacon", name:"Beef Bacon Smash Combo", price:17 },
      { id:"c-chopped", name:"Chopped Cheese Combo", price:16 },
      { id:"c-crispy", name:"Crispy Chicken Sandwich Combo", price:14 },
      { id:"c-wing", name:"Wing Combo", desc:"6 wings", price:15, wings:true },
      { id:"c-fingers", name:"Chicken Fingers Combo", price:10 },
      { id:"c-chphilly", name:"Chicken Philly Combo", price:18 },
      { id:"c-jerkphilly", name:"Jerk Philly Combo", price:19 },
      { id:"c-philly", name:"Philly Cheesesteak Combo", price:20 }
    ]},
    { id:"sandwiches", name:"Burgers and subs", color:"#FFFFFF", photo:"jerk-philly", item:"jerkphilly", alt:"Philly sub with peppers and sauce on red checkered paper", items:[
      { id:"smash", name:"Smash Burger", sizes:[{l:"Double",p:12.5},{l:"Single",p:7}] },
      { id:"bacon", name:"Beef Bacon Double Smash Burger", price:13.5 },
      { id:"chopped", name:"Chopped Cheese", price:12 },
      { id:"jerkphilly", name:"Jerk Philly Sub", price:14 },
      { id:"chphilly", name:"Chicken Philly Sub", price:13 },
      { id:"philly", name:"Philly Cheesesteak Sub", price:13 }
    ]},
    { id:"fries", name:"Loaded fries", color:"#F7579F", photo:"hot-honey-fries", item:"f-honey", alt:"Fries loaded with chicken and sauce", items:[
      { id:"f-jerk", name:"Jerk Chicken Loaded Fries", price:14 },
      { id:"f-honey", name:"Hot Honey Loaded Fries", price:14 },
      { id:"f-philly", name:"Philly Cheesesteak Loaded Fries", price:14.5 },
      { id:"f-cheese", name:"Cheeseburger Loaded Fries", price:12 },
      { id:"f-chphilly", name:"Chicken Philly Loaded Fries", price:null }
    ]},
    { id:"wings", name:"Wings", color:"#A8DC2C", photo:"wings", item:"w", alt:"Sauced wings in a takeout box", showFlavors:true, items:[
      { id:"w", name:"Wings", sizes:[{l:"6 piece",p:9},{l:"12 piece",p:16}], wings:true }
    ]},
    { id:"finger", name:"Finger foods", color:"#45B4F3", photo:"eggrolls", item:"eggroll", alt:"Buffalo chicken dip eggrolls on checkered paper", items:[
      { id:"burrito", name:"Jerk Burrito", price:14.5 },
      { id:"caesar", name:"Chicken Caesar Wrap", price:12 },
      { id:"bufwrap", name:"Buffalo Chicken Wrap", price:12 },
      { id:"eggroll", name:"Buffalo Chicken Dip Eggrolls", desc:"2 eggrolls, Wednesdays", price:8, day:"Wed" },
      { id:"empanada", name:"Rotel Empanadas", desc:"2 empanadas", price:8 },
      { id:"fingers", name:"Chicken Fingers", desc:"3 piece", price:5 }
    ]}
  ],
  specials: [
    { day:"Tue", title:"Taco Tuesday", photo:"birria", alt:"Birria tacos with rice and dipping sauce", items:[
      { id:"t-birria", name:"Birria Tacos", desc:"3 tacos and rice", sizes:[{l:"3 tacos and rice",p:18},{l:"3 tacos, 5 wings and a drink",p:25,wings:true}] },
      { id:"t-chipotle", name:"Chipotle Chicken Tacos", desc:"3 tacos", sizes:[{l:"3 tacos",p:15},{l:"3 tacos, 5 wings and a drink",p:20,wings:true}] },
      { id:"t-jerk", name:"Jerk Chicken Tacos", desc:"3 tacos", sizes:[{l:"3 tacos",p:16},{l:"3 tacos, 5 wings and a drink",p:22,wings:true}] },
      { id:"t-plate", name:"Garbage Plate", price:15 }
    ]},
    { day:"Wed", title:"$1 Wing Wednesday", photo:"wings", alt:"Sauced wings in a takeout box", items:[
      { id:"w-one", name:"$1 Wings", desc:"You pick how many", price:1, wings:true, start:6 },
      { id:"w-25", name:"25 Wings", price:20, wings:true },
      { id:"w-bowl", name:"Jerk Bowl", desc:"Jerk or hot honey", price:15, choice:["Jerk","Hot honey"] },
      { id:"w-lbowl", name:"Loaded Jerk Bowl", desc:"Jerk or hot honey", price:18, choice:["Jerk","Hot honey"] },
      { id:"w-plate", name:"Garbage Plate", price:15 }
    ]}
  ]
};
