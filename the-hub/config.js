// The Hub settings. Everything the shop changes lives in this file.
window.HUB = {
  // GoHighLevel: paste the rewards club workflow's Inbound Webhook URL here.
  // While it is empty the site runs in preview and sends nothing.
  ghl: { club: "" },

  // 24-hour clock, Kansas City time. All stores are open 7 days.
  stores: [
    { id:"gladstone",  n:1, name:"Gladstone",         addr:"6410 N Oak Trafficway", city:"Gladstone, MO 64118",         phone:"816-420-0404", open:10, close:22 },
    { id:"north-oak",  n:2, name:"North Oak",         addr:"4027 N Oak Trafficway", city:"Kansas City, MO 64116",       phone:"816-321-2398", open:10, close:22 },
    { id:"vivion",     n:3, name:"Vivion Road",       addr:"2631 NE Vivion Rd",     city:"Kansas City, MO 64119",       phone:"816-492-5466", open:10, close:22 },
    { id:"river-market",n:4,name:"River Market",      addr:"500 Delaware St",       city:"Kansas City, MO 64105",       phone:"816-701-6267", open:10, close:22 },
    { id:"crossroads", n:5, name:"Crossroads",        addr:"501 E 18th St",         city:"Kansas City, MO 64108",       phone:"816-214-5401", open:10, close:22 },
    { id:"nkc",        n:6, name:"North Kansas City", addr:"2419 Burlington St",    city:"North Kansas City, MO 64116", phone:"816-420-0404", mainLine:true, open:10, close:20, isNew:true }
  ],

  // Hub Rewards welcome offer. Draft. Keep vape and tobacco products out of it.
  welcome: "10% off any glass piece"
};
