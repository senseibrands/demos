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

  // Prize wheel. Draft offers. Keep vape and tobacco products off the wheel.
  prizes: [
    { short:"10% off\nglass",      full:"10% off any glass piece" },
    { short:"Free\nair freshener", full:"a free Hub air freshener with any purchase" },
    { short:"15% off\nHub merch",  full:"15% off Hub merch" },
    { short:"$5 off\n$40 glass",   full:"$5 off a glass piece of $40 or more" },
    { short:"10% off\nhookahs",    full:"10% off any hookah" },
    { short:"20% off\ntrays",      full:"20% off any rolling tray" }
  ]
};
