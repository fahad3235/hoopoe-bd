"use strict";
const FACTS=[
{en:"The common (Eurasian) hoopoe, Upupa epops, is a cinnamon-coloured bird with black-and-white barred wings and tail, a fan-like crest tipped with black, and a long, thin, down-curved bill.",bn:"সাধারণ হুদহুদ (Upupa epops) দারুচিনি রঙের পাখি — কালো-সাদা ডোরাকাটা ডানা ও লেজ, কালো ডগাওয়ালা পাখার মতো ঝুঁটি আর লম্বা, সরু, নিচের দিকে বাঁকা ঠোঁট।",src:"IUCN Red List assessment (BirdLife International, 2020)"},
{en:"In Bangladesh it is a resident bird. It was long thought to breed here without proof — until 6 May 2016, when researchers documented the first confirmed nest, in a tree cavity about 30 m up in Satchari National Park, Habiganj.",bn:"বাংলাদেশে এটি আবাসিক পাখি। অনেক দিন ধরে প্রমাণ ছাড়াই মনে করা হতো এটি এখানে বংশবৃদ্ধি করে — অবশেষে ৬ মে ২০১৬ হবিগঞ্জের সাতছড়ি জাতীয় উদ্যানে প্রায় ৩০ মিটার উঁচু গাছের গর্তে প্রথম নিশ্চিত বাসা নথিভুক্ত হয়।",src:"Hasan, Ahmed & Al-Razi, Journal of Threatened Taxa 11(1), 2019"},
{en:"Typical size is about 25–32 cm long with a 44–48 cm wingspan and roughly 46–89 g weight — about the size of a myna, but unmistakable once the crest opens.",bn:"সাধারণ মাপ প্রায় ২৫–৩২ সেমি লম্বা, ডানার বিস্তার ৪৪–৪৮ সেমি, ওজন প্রায় ৪৬–৮৯ গ্রাম — শালিকের মতো আকার, কিন্তু ঝুঁটি খুললেই চেনা যায়।",src:"Standard field references (typical ranges, labelled typical)"},
{en:"It feeds mostly on large insects and their larvae — crickets, grasshoppers, beetles, earwigs and ant-lion larvae — probing soft soil with its bill, which can open while pushed into the ground.",bn:"এটি মূলত বড় পোকা ও তাদের লার্ভা খায় — ঝিঁঝি, ঘাসফড়িং, গুবরে পোকা, কানকোটারি ও পিঁপড়ে-সিংহের লার্ভা — নরম মাটিতে ঠোঁট ঢুকিয়ে খোঁজে; মাটির ভেতরেই ঠোঁট খুলতে পারে।",src:"IUCN Red List assessment, 2020"},
{en:"Hoopoes nest in holes they do not dig themselves: old woodpecker holes, tree cavities, gaps in walls and nest boxes. The Satchari nest was presumed to be an old woodpecker hole in a Terminalia chebula (haritaki) tree.",bn:"হুদহুদ নিজে গর্ত খোঁড়ে না: পুরনো কাঠঠোকরার গর্ত, গাছের খোঁদল, দেয়ালের ফাঁক ও বাসা-বাক্সে বাসা বাঁধে। সাতছড়ির বাসাটি হরীতকী গাছে পুরনো কাঠঠোকরার গর্ত বলে ধারণা করা হয়।",src:"Hasan et al., 2019"},
{en:"Its flight is undulating, like a giant butterfly, wings half-closing at the end of each beat. Its soft, far-carrying 'oop-oop-oop' call is what the name hoopoe imitates.",bn:"এর ওড়া ঢেউখেলানো, যেন বিশাল প্রজাপতি — প্রতিটি ডানা-ঝাপটার শেষে ডানা আধা বন্ধ হয়। নরম, দূর-শোনা 'উপ-উপ-উপ' ডাক থেকেই ইংরেজি নাম hoopoe এসেছে।",src:"Standard field references"},
{en:"Globally it is IUCN Least Concern (assessed 2020) with an estimated 5–10 million individuals, but the trend is decreasing; habitat loss, fewer nest cavities and hunting are the named pressures. Least Concern globally does not mean common everywhere in Bangladesh.",bn:"বিশ্বব্যাপী এটি IUCN-এর Least Concern (মূল্যায়ন ২০২০), আনুমানিক ৫০ লাখ–১ কোটি পাখি, তবে সংখ্যা কমছে; বাসস্থান হারানো, বাসার গর্ত কমে যাওয়া ও শিকার চাপের কারণ। বিশ্বে Least Concern মানেই বাংলাদেশের সব জায়গায় সাধারণ নয়।",src:"IUCN Red List, BirdLife International, 2020"},
];
const BIRDS=[
{id:"hoopoe",en:"Common hoopoe",bn:"হুদহুদ / মোহনচূড়া",sci:"Upupa epops",kind:"target",note:"Cinnamon body, black-tipped fan crest, barred wings, long down-curved bill; walks and probes soil.",notebn:"দারুচিনি গা, কালো-ডগা ঝুঁটি, ডোরাকাটা ডানা, লম্বা বাঁকা ঠোঁট; হেঁটে মাটিতে খোঁজে।"},
{id:"woodpecker",en:"Woodpeckers",bn:"কাঠঠোকরা",sci:"family Picidae",kind:"lookalike",note:"Straight, chisel bill and stiff tail pressed to trunks; hoopoe bill curves down and it feeds on the ground.",notebn:"সোজা ছেনি-ঠোঁট, গাছের গায়ে শক্ত লেজ; হুদহুদের ঠোঁট বাঁকা, মাটিতে খায়।"},
{id:"kingfisher",en:"Kingfishers",bn:"মাছরাঙা",sci:"family Alcedinidae",kind:"lookalike",note:"Also crested and long-billed, but blue/green, stocky, and tied to water; hoopoe is cinnamon and ground-feeding.",notebn:"ঝুঁটি ও লম্বা ঠোঁট আছে, কিন্তু নীল-সবুজ, মোটা গড়ন, পানির ধারে থাকে; হুদহুদ দারুচিনি, মাটিতে খায়।"},
{id:"beeeater",en:"Bee-eaters",bn:"সুইচোরা",sci:"family Meropidae",kind:"lookalike",note:"Slim, green, long down-curved bill, but no crest and no barred wings; catches insects in the air.",notebn:"সরু, সবুজ, বাঁকা ঠোঁট, কিন্তু ঝুঁটি ও ডোরাকাটা ডানা নেই; বাতাসে পোকা ধরে।"},
{id:"myna",en:"Common myna",bn:"ভাতশালিক",sci:"Acridotheres tristis",kind:"lookalike",note:"Similar size and also walks on lawns, but brown with a yellow bill and eye-patch; no crest, no barring.",notebn:"আকার কাছাকাছি, মাঠে হাঁটে, কিন্তু বাদামি গা, হলুদ ঠোঁট ও চোখের প্যাচ; ঝুঁটি বা ডোরা নেই।"},
{id:"doyel",en:"Oriental magpie-robin (doyel)",bn:"দোয়েল",sci:"Copsychus saularis",kind:"lookalike",note:"Black-and-white and ground-hopping with cocked tail, but much smaller, no crest, short straight bill.",notebn:"কালো-সাদা, লেজ তুলে মাটিতে লাফায়, কিন্তু অনেক ছোট, ঝুঁটি নেই, ঠোঁট ছোট ও সোজা।"},
];
const TOPICS=[
{id:"satchari",kind:"place",en:"Satchari National Park, Habiganj",bn:"সাতছড়ি জাতীয় উদ্যান, হবিগঞ্জ",d:"Site of Bangladesh's first confirmed hoopoe nest (found 6 May 2016), in a haritaki tree cavity about 30 m up; parents carried small invertebrates, spiders and larvae to at least one chick.",dbn:"বাংলাদেশে প্রথম নিশ্চিত হুদহুদ বাসার স্থান (পাওয়া যায় ৬ মে ২০১৬), হরীতকী গাছের প্রায় ৩০ মিটার উঁচু গর্তে; বাবা-মা ছোট অমেরুদণ্ডী, মাকড়সা ও লার্ভা এনে ছানাকে খাওয়াত।"},
{id:"lawns",kind:"place",en:"Lawns, pastures and open ground",bn:"মাঠ, চারণভূমি ও খোলা জমি",d:"Classic hoopoe ground: short grass and bare patches where the bill can probe for large insects. Watch for a walking cinnamon bird that flicks its crest open on landing.",dbn:"হুদহুদের চেনা জায়গা: ছোট ঘাস ও খালি মাটি, যেখানে ঠোঁট ঢুকিয়ে বড় পোকা খোঁজা যায়। হেঁটে চলা দারুচিনি পাখি, নামলেই ঝুঁটি খুলে যায়।"},
{id:"orchards",kind:"place",en:"Orchards, village groves and old trees",bn:"বাগান, গ্রামের ঝাড় ও পুরনো গাছ",d:"Old trees give both perches and nest cavities. A hoopoe needs open feeding ground plus a hole nearby — losing old trees removes half its home.",dbn:"পুরনো গাছ বসার জায়গা ও বাসার গর্ত দুটোই দেয়। হুদহুদের চাই খোলা খাবারের জমি আর কাছেই একটি গর্ত — পুরনো গাছ হারালে অর্ধেক ঘর হারায়।"},
{id:"walls",kind:"place",en:"Walls, ruins and nest boxes",bn:"দেয়াল, ধ্বংসাবশেষ ও বাসা-বাক্স",d:"Hoopoes happily use holes in walls and buildings and will take nest boxes where natural cavities are scarce.",dbn:"হুদহুদ দেয়াল ও বাড়ির গর্তে স্বচ্ছন্দে বাসা বাঁধে; প্রাকৃতিক গর্ত কম থাকলে বাসা-বাক্সও নেয়।"},
{id:"cavity-loss",kind:"threat",en:"Loss of nest cavities",bn:"বাসার গর্ত হারানো",d:"Felling old trees and tidying away dead wood removes the holes hoopoes depend on — they cannot excavate their own.",dbn:"পুরনো গাছ কাটা ও মরা কাঠ সরিয়ে ফেললে হুদহুদের নির্ভরযোগ্য গর্ত হারায় — নিজে গর্ত খুঁড়তে পারে না।"},
{id:"pesticide",kind:"threat",en:"Fewer large insects",bn:"বড় পোকা কমে যাওয়া",d:"Agricultural intensification reduces the large insects and larvae hoopoes feed on; food quality and access affect breeding success.",dbn:"নিবিড় কৃষিতে হুদহুদের খাবার বড় পোকা ও লার্ভা কমে; খাবারের মান ও প্রাপ্যতা বংশবৃদ্ধির সাফল্যে প্রভাব ফেলে।"},
{id:"hunting",kind:"threat",en:"Hunting and disturbance",bn:"শিকার ও বিরক্তি",d:"Hunting is a named pressure in parts of the range, including parts of Southeast Asia. In Bangladesh, never handle a wild bird; report injured birds to local wildlife authorities.",dbn:"পরিসরের কিছু অংশে, দক্ষিণ-পূর্ব এশিয়ার কিছু এলাকাসহ, শিকার একটি চাপ। বাংলাদেশে বন্য পাখি ধরবেন না; আহত পাখি দেখলে স্থানীয় বন্যপ্রাণী কর্তৃপক্ষকে জানান।"},
{id:"keep-trees",kind:"action",en:"Keep old trees and dead snags",bn:"পুরনো গাছ ও মরা ডাল রাখুন",d:"Where safe, leave old trees, dead branches and unplastered wall holes — each cavity is a possible hoopoe (or owl, or myna) home.",dbn:"নিরাপদ হলে পুরনো গাছ, মরা ডাল ও পলেস্তারা-ছাড়া দেয়ালের গর্ত রাখুন — প্রতিটি গর্তই সম্ভাব্য হুদহুদ (বা পেঁচা, বা শালিক) এর ঘর।"},
{id:"nestbox",kind:"action",en:"Put up a nest box",bn:"বাসা-বাক্স লাগান",d:"A deep box with a narrow entrance, fixed high on a tree or wall near open ground, can replace a lost cavity. Keep cats away and do not peek during breeding.",dbn:"খোলা জমির কাছে গাছ বা দেয়ালে উঁচুতে সরু মুখের গভীর বাক্স হারানো গর্তের বিকল্প হতে পারে। বিড়াল দূরে রাখুন, বংশবৃদ্ধির সময় উঁকি দেবেন না।"},
{id:"record",kind:"action",en:"Record, don't chase",bn:"নথি রাখুন, তাড়া করবেন না",d:"Note date, place and behaviour from a distance — a food-carrying adult in spring is valuable breeding evidence. Use the sighting log in this app.",dbn:"দূর থেকে তারিখ, জায়গা ও আচরণ লিখে রাখুন — বসন্তে খাবার-বহনকারী পাখি মূল্যবান বংশবৃদ্ধির প্রমাণ। এই অ্যাপের দর্শন-লগ ব্যবহার করুন।"},
];
const CLUES=[
{q:"A fan crest with black tips opens as the bird lands.",qbn:"নামার সময় কালো-ডগা পাখা-ঝুঁটি খুলে যায়।",a:"hoopoe"},
{q:"Long down-curved bill probes soft soil while walking.",qbn:"হাঁটতে হাঁটতে লম্বা বাঁকা ঠোঁট নরম মাটিতে ঢোকায়।",a:"hoopoe"},
{q:"Undulating, butterfly-like flight; black-and-white barred wings.",qbn:"ঢেউখেলানো প্রজাপতির মতো ওড়া; কালো-সাদা ডোরাকাটা ডানা।",a:"hoopoe"},
{q:"Blue-green, stocky, dives from a perch into water.",qbn:"নীল-সবুজ, মোটা গড়ন, ডাল থেকে পানিতে ঝাঁপ দেয়।",a:"kingfisher"},
{q:"Straight chisel bill, stiff tail braced on a tree trunk.",qbn:"সোজা ছেনি-ঠোঁট, গাছের গায়ে শক্ত লেজ ঠেকানো।",a:"woodpecker"},
{q:"Brown lawn-walker with yellow bill and eye-patch, no crest.",qbn:"হলুদ ঠোঁট ও চোখের প্যাচসহ বাদামি মাঠ-হাঁটা পাখি, ঝুঁটি নেই।",a:"myna"},
];
const QUIZ=[
{q:"Where was Bangladesh's first confirmed hoopoe nest documented?",qbn:"বাংলাদেশে প্রথম নিশ্চিত হুদহুদ বাসা কোথায় নথিভুক্ত হয়?",o:["Satchari National Park","Sundarbans","Dhaka Zoo"],obn:["সাতছড়ি জাতীয় উদ্যান","সুন্দরবন","ঢাকা চিড়িয়াখানা"],a:0},
{q:"When was that nest found?",qbn:"সেই বাসাটি কবে পাওয়া যায়?",o:["6 May 2016","1 January 2000","26 December 2020"],obn:["৬ মে ২০১৬","১ জানুয়ারি ২০০০","২৬ ডিসেম্বর ২০২০"],a:0},
{q:"How do hoopoes get their nest hole?",qbn:"হুদহুদ বাসার গর্ত কীভাবে পায়?",o:["They dig it themselves","They use existing cavities","They build mud nests"],obn:["নিজেরা খোঁড়ে","বিদ্যমান গর্ত ব্যবহার করে","মাটির বাসা বানায়"],a:1},
{q:"What do hoopoes mostly eat?",qbn:"হুদহুদ মূলত কী খায়?",o:["Fish","Large insects and larvae","Rice grains only"],obn:["মাছ","বড় পোকা ও লার্ভা","শুধু ধান"],a:1},
{q:"Typical hoopoe length is about…",qbn:"হুদহুদের সাধারণ দৈর্ঘ্য প্রায়…",o:["25–32 cm","5–8 cm","90–110 cm"],obn:["২৫–৩২ সেমি","৫–৮ সেমি","৯০–১১০ সেমি"],a:0},
{q:"Its flight looks like…",qbn:"এর ওড়া দেখতে…",o:["A straight dart","An undulating giant butterfly","Hovering in place"],obn:["সোজা তীরের মতো","ঢেউখেলানো বিশাল প্রজাপতির মতো","এক জায়গায় ভেসে থাকা"],a:1},
{q:"Global IUCN status (2020 assessment)?",qbn:"বিশ্বব্যাপী IUCN মর্যাদা (২০২০ মূল্যায়ন)?",o:["Critically Endangered","Least Concern, decreasing trend","Extinct in the wild"],obn:["মহাবিপন্ন","Least Concern, কমতির দিকে","বনে বিলুপ্ত"],a:1},
{q:"Best way to help hoopoes locally?",qbn:"স্থানীয়ভাবে হুদহুদকে সাহায্যের সেরা উপায়?",o:["Keep old trees / add nest boxes","Catch one as a pet","Fill every wall hole"],obn:["পুরনো গাছ রাখা / বাসা-বাক্স দেওয়া","পোষা হিসেবে ধরা","সব দেয়ালের গর্ত ভরে ফেলা"],a:0},
];
function searchTopics(q,kind){q=(q||"").trim().toLowerCase();return TOPICS.filter(t=>(kind==="all"||t.kind===kind)&&(!q||(t.en+" "+t.bn+" "+t.d+" "+t.dbn).toLowerCase().includes(q)));}
function scoreQuiz(ans){return QUIZ.reduce((s,q,i)=>s+(ans[i]===q.a?1:0),0);}
function sizeClass(cm){const v=Number(cm);if(!Number.isFinite(v)||v<5||v>80)return{error:"Enter a length between 5 and 80 cm."};
 if(v<20)return{label:"Too small for a hoopoe — think doyel / sparrow-sized birds.",labelbn:"হুদহুদের জন্য খুব ছোট — দোয়েল / চড়ুই আকারের পাখি ভাবুন।"};
 if(v<=32)return{label:"Hoopoe-sized (typical 25–32 cm). Check crest, barring and bill.",labelbn:"হুদহুদ-আকারের (সাধারণ ২৫–৩২ সেমি)। ঝুঁটি, ডোরা ও ঠোঁট দেখুন।"};
 if(v<=45)return{label:"Larger than a hoopoe — crow / large cuckoo territory.",labelbn:"হুদহুদের চেয়ে বড় — কাক / বড় কোকিলের আকার।"};
 return{label:"Far above hoopoe size.",labelbn:"হুদহুদের আকারের অনেক ওপরে।"};}
const LOG_KINDS=["seen","heard","feeding","nest","photo"];
function validateLog(e,today){const errs=[];if(!e||typeof e!=="object")return["empty"];
 if(!e.date||!/^\d{4}-\d{2}-\d{2}$/.test(e.date))errs.push("date");
 else if(today&&e.date>today)errs.push("future date");
 if(!e.place||!String(e.place).trim())errs.push("place required");
 if(!LOG_KINDS.includes(e.kind))errs.push("kind");
 const n=Number(e.count);if(!Number.isInteger(n)||n<1||n>50)errs.push("count 1-50");
 return errs;}
function toBnDigits(s){return String(s).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);}
const api={FACTS,BIRDS,TOPICS,CLUES,QUIZ,LOG_KINDS,searchTopics,scoreQuiz,sizeClass,validateLog,toBnDigits};
if(typeof module!=="undefined")module.exports=api; if(typeof window!=="undefined")window.HOOPOE=api;
