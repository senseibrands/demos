// Catalog, prices and open sizes read from barbaefitness.com on December 31, 2026. Numbers after each size are the real WooCommerce IDs.
window.BAE={
  store:'https://barbaefitness.com',
  video:'https://d2ol7oe51mr4n9.cloudfront.net/user_2zCZgVymvJEDWQKnrJy5P0V4KNp/a38e4c57-f231-4961-a093-dc4a698d1d3c.mp4',
  pass:{name:'All Access',price:'$19',per:'a month'}, // stand-in price
  // k: photo name, n: name, p: price, w: was, c: category, s: sizes or colors that can be bought now, x: sold out
  products:[
    {k:'romper',n:'BAE Appeal Romper',p:54.98,c:'Sets',b:1,d:'Business in the front, bold in the back. Body-hugging fit, V-shaped waistline and an open back.',s:{S:10090,M:10089,L:10088}},
    {k:'red',n:'The Unstoppable Set',p:37,w:50,c:'Sets',b:1,d:'Strapless bandeau top and high-waisted leggings in red with white contour lines. Model wears a medium.',s:{S:10037,M:10038,L:10039}},
    {k:'lilac',n:'Back At It Set, Lilac Rose',p:35.99,w:50.98,c:'Sets',b:1,d:'Bandeau and shorts with a statement cutout back. 90% polyamide, 10% elastane. Model wears a small.',s:{S:9957,M:9958,L:9959}},
    {k:'cobalt',n:'Back At It Set, Cobalt Blue',p:35.99,w:50.98,c:'Sets',b:1,d:'Bandeau and shorts with a statement cutout back. 90% polyamide, 10% elastane. Model wears a small.',s:{S:9951,M:9952,L:9953}},
    {k:'pink',n:'HER Leopard Set, Pink',p:39.98,w:54.98,c:'Sets',b:1,d:'Seamless set with a subtle leopard texture and a keyhole cutout at the front of the bra.',s:{S:9896,M:9894,L:9895}},
    {k:'plum',n:'HER Leopard Set, Plum',p:39.98,w:54.98,c:'Sets',b:1,d:'Seamless set with a subtle leopard texture and a keyhole cutout at the front of the bra.',s:{S:9891,M:9892,L:9893}},
    {k:'jacket',n:'Elite Performance Zip-Up',p:35.99,w:50,c:'Jackets',b:1,d:'High-stretch with light compression, a defined waist and zip pockets. 87% polyester, 13% spandex.',s:{'Maroon L':9889,'Maroon XL':9888,'Periwinkle L':9925,'Periwinkle XL':9924},x:['S','M']},
    {k:'boss',n:'Boss Mode Set',p:20.98,w:30,c:'Sets',b:1,d:'Halter sports bra with removable padding and high-waist leggings that sculpt.',s:{S:9900,M:9901,L:9902}},
    {k:'gojacket',n:'Go Mode Zip-Up Jacket',p:22,w:35.98,c:'Jackets',d:'Lightweight layer for warm-ups, early runs and off-duty fits.',s:{XS:9914,S:9915,M:9916,L:9917}},
    {k:'golegs',n:'Go Mode Leggings',p:20,w:25,c:'Bottoms',d:'High-rise waistband and a second-skin fit. 75% nylon, 25% spandex. Model is 5’5 and wears a small.',s:{S:9897,M:9898,L:9899},x:['XS']},
    {k:'brablack',n:'Infinite Support Bra, Black',p:11.99,w:14.98,c:'Tops',d:'Light support with a ruched front, removable padding and back straps.',s:{S:9903,M:9904,L:9905,XL:9906}},
    {k:'brawhite',n:'Infinite Support Bra, White',p:11.99,w:14.99,c:'Tops',d:'Light support with a ruched front, removable padding and back straps.',s:{S:9907,M:9908,L:9909,XL:9910}},
    {k:'shortpink',n:'Sculpted Shorts, Pink',p:12.99,w:20,c:'Bottoms',d:'High-waist shorts in breathable stretch fabric.',s:{XS:9911,S:9912,M:9913},x:['L']},
    {k:'shortblack',n:'Sculpted Shorts, Black',p:20,c:'Bottoms',d:'High-waist shorts in breathable stretch fabric.',s:{XS:10075,S:10076,M:10077},x:['L']},
    {k:'bottle',n:'HydraBAE Water Bottle',p:13,w:25,c:'Accessories',d:'500 ml double-walled stainless steel. Keeps drinks cold or hot for hours.',s:{Pink:9918,Black:9919}},
    {k:'tumbler',n:'BAE Tumbler, 40 oz',p:20,w:30,c:'Accessories',d:'Stainless steel travel tumbler with handle and straw.',s:{White:9107}},
    {k:'headband',n:'SweatFlex Headband Tie',p:6.99,w:9.99,c:'Accessories',d:'Wicking fabric that keeps hair and sweat off your face. One size.',s:{White:9920,Gray:9921,Black:9922}},
    {k:'sockwhite',n:'Pure Motion Socks, White',p:7.99,w:9.99,c:'Accessories',d:'Soft, breathable and sweat-wicking. Men’s size 7 to 11.',s:{'One size':8901}},
    {k:'sockblack',n:'Pure Motion Socks, Black',p:7.99,w:9.99,c:'Accessories',d:'Soft, breathable and sweat-wicking. Men’s size 7 to 11.',s:{'One size':8904}},
    {k:'gift',n:'Bar-BAE Bucks Gift Card',p:25,c:'Accessories',d:'Delivered by email. Pick $25, $50, $75 or $100 on the gift card page.',link:'/product/bar-bae-fitness-gift-card/'}
  ],
  // access: free | member | buy.   Lesson: t title, m minutes, v [start,end] of the sample clip, i still, p points, a action
  courses:[
    {id:'form',n:'Form first',access:'member',sub:'Strength basics, one movement at a time',lessons:[
      {t:'Set up before you lift',m:6,v:[5.5,7],i:'v-start',p:['Feet planted, ribs stacked over hips, eyes ahead.','Take a breath into your belly and brace before the weight moves.','If you lose the brace, the set is over. That is good form, not failure.'],a:'Practice five braced breaths standing tall, no weight.'},
      {t:'Squat with control',m:8,v:[28.6,30.4],i:'golegs',p:['Push your knees in line with your toes.','Go only as low as you can keep your whole foot on the floor.','Slow on the way down, strong on the way up.'],a:'Three sets of eight, bodyweight or light.'},
      {t:'Hinge from the hips',m:8,v:[26.2,28.4],i:'v-run',p:['Send your hips back like you are closing a door.','Keep the weight close to your legs.','You should feel hamstrings, not your lower back.'],a:'Practice with your back to a wall. Tap it with your hips.'},
      {t:'Push and pull',m:7,v:[17.5,19],i:'dumbbell',p:['Every push gets a pull. That keeps shoulders happy.','Shoulders down, away from your ears.','Control the weight both directions.'],a:'Pair one press with one row, three rounds.'},
      {t:'Build your week',m:5,v:[8.4,9.6],i:'v-trio',p:['Pick days you can really keep.','Leave a rest day between hard sessions.','Write down what you lifted so you can beat it.'],a:'Put your training days in your calendar now.'}]},
    {id:'slim',n:'Slim Thicc',access:'buy',price:'$9.98',buy:'/product/slim-thicc-ultimate-slim-girl-guide-to-gains/',sub:'The slim girl guide to healthy gains',lessons:[
      {t:'Start where you are',m:4,v:[10,11.2],i:'ebook',p:['Everybody talks about losing weight. This one is for the girls who struggle to gain it.','The goal is strength and lean muscle, gained in a healthy way.','Confidence comes along for the ride.'],a:'Write down why you want to get stronger.'},
      {t:'Food that builds',m:9,v:[7.2,8.2],i:'v-sip',p:['The nutrition strategies from the e-book, broken into steps.','Meals you can repeat on busy days.','How to keep it on once you gain it.'],a:'Plan tomorrow’s meals tonight.'},
      {t:'Lift to grow',m:10,v:[4.1,5.4],i:'dumbbell',p:['The muscle-building workouts from the e-book, shown on video.','How to know when to go heavier.','Rest is part of the program.'],a:'Do the first workout this week.'},
      {t:'Habits that hold',m:6,v:[20.4,25],i:'v-drink',p:['Lifestyle tips that fit a real schedule.','What to do after an off week.','How to track strength, not just size.'],a:'Pick one habit and keep it for seven days.'}]},
    {id:'fuel',n:'Fuel the hustle',access:'free',sub:'Easy nutrition for busy women',lessons:[
      {t:'Plan like a boss',m:3,v:[10,11.2],i:'v-seat',p:['Prep once or twice a week and the guesswork is gone.','Think grab-and-go containers: protein, greens and complex carbs.','It also saves you from the hangry fast food run.'],a:'Pick your prep day.'},
      {t:'Put protein first',m:3,v:[2.6,3.9],i:'dumbbell',p:['Protein keeps you full, builds muscle and keeps energy up.','Keep easy sources close: Greek yogurt, boiled eggs, tuna packs.','A shake in the gym bag counts.'],a:'Add one protein source to your next meal.'},
      {t:'Hydration is energy',m:2,v:[20.4,25],i:'v-drink',p:['Tired and foggy can just mean thirsty.','Keep a bottle with you and sip all day.','A cute bottle makes it easier. We said what we said.'],a:'Fill your bottle before you read the next lesson.'},
      {t:'Stack smart snacks',m:3,v:[13,15],i:'bottle',p:['Skipping meals slows you down.','Snacks with protein or fiber hold you over.','Keep a few in your bag, car and desk.'],a:'Stock one snack in each spot.'}]},
    {id:'soft',n:'Soft strength',access:'free',sub:'Manage stress without burning out',lessons:[
      {t:'Know your triggers',m:3,v:[19.4,20.2],i:'v-seat',p:['You can’t manage what you don’t recognize.','Journaling helps you spot the stress that keeps coming back.','Common ones: no support, people-pleasing, carrying everyone.'],a:'Write three things that drained you and three that gave you peace.'},
      {t:'Rest without guilt',m:3,v:[13,15],i:'v-sip',p:['Softness is strength.','Take the mental health day.','Add something gentle to your routine: music, stretching, a slow morning.'],a:'Block twenty minutes for yourself this week.'},
      {t:'Protect your space',m:3,v:[17.5,19],i:'bleachers',p:['Set boundaries and say no when you need to.','Rest days keep you from burning out and help muscle recover.','Lean on your people.'],a:'Text one friend you have been meaning to call.'}]}
  ]
};
