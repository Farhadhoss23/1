# আদর্শ খামার — কেন্দ্রীয় কাজের তালিকা

## AK-TRAIN-005 — বর্তমান main ভিত্তিতে প্রশিক্ষণ মেনু সংযোজন
- **অনুরোধ:** ড্যাশবোর্ডের পাশে প্রশিক্ষণ মেনু ও প্রশিক্ষণ পাতা দৃশ্যমান করা।
- **সিদ্ধান্ত:** সর্বশেষ main থেকে নতুন branch তৈরি করে কেবল প্রশিক্ষণ নেভিগেশন ও প্রশিক্ষণ section যোগ করা হয়েছে; অন্য ব্যবসায়িক/তথ্য সংরক্ষণ কোডে পরিবর্তন করা হয়নি।
- **নেভিগেশন:** ড্যাশবোর্ডের পরেই প্রশিক্ষণ; এরপর গরুর তালিকা, ওজন, খাবার, চিকিৎসা, আয়-ব্যয়, রিমাইন্ডার, লাভ-লোকসান, সেটিংস, ঋণ প্রকল্প।
- **প্রশিক্ষণ বিষয়:** ১–৬ পূর্বের পাঠ; ৭. মোটাতাজাকরণের জন্য ষাঁড় নির্বাচনের বিবেচ্য বিষয়।
- **শাখা:** `feature/training-menu-live-fix`
- **অবস্থা:** PR #2 squash merge সম্পন্ন; main শাখায় প্রশিক্ষণ মেনু ও পাতা আছে। বাস্তব Android ফোনে ট্যাপ পরীক্ষা এবং GitHub Pages-এ প্রকাশিত সংস্করণ দেখা বাকি।
- **সুরক্ষা:** main-এ এখনো merge/publish করা হয়নি; ব্যবহারকারীর বিদ্যমান তথ্যের কোনো migration বা overwrite করা হয়নি।

- **প্রকাশ:** PR #2 — https://github.com/Farhadhoss23/1/pull/2 (merged); main commit `9a5efde8f4b87f0c5b34487a14735cbbe97a2c01`.
- **পরবর্তী পরীক্ষা:** লাইভ পেজে প্রশিক্ষণ বাটন, সাতটি বিষয় এবং অন্য ১০টি মেনু ট্যাপ করে দেখা; পুরোনো cache থাকলে পেজ refresh করা।


## AK-TRAIN-006 — প্রশিক্ষণ মেনু না দেখানোর PWA cache সমস্যা
- **ব্যবহারকারীর রিপোর্ট:** লাইভ অ্যাপে এখনও ১০টি মেনু; প্রশিক্ষণ অনুপস্থিত।
- **যাচাই:** main/index.html-এ ১১টি nav button ও training section আছে; Pages-এর static deploy workflow সফল হয়েছে, deploy.yml duplicate run cancelled হয়েছে।
- **সম্ভাব্য কারণ:** ফোনে পুরোনো Service Worker/PWA cache রয়ে গেছে।
- **পরিবর্তন:** Service Worker cache key v5 থেকে v6 করা হয়েছে, যাতে নতুন shell cache install হয়ে পুরোনো cache মুছে যায়।
- **শাখা:** `fix/training-menu-cache-refresh`
- **অবস্থা:** কোড পরিবর্তন branch-এ; PR/merge এবং ফোনে পুনঃপরীক্ষা বাকি।


## AK-TRAIN-007 — Pages deployment workflow conflict কমানো
- **যাচাই:** একই main push-এ deploy.yml ও static.yml দুইটি Pages workflow চালু ছিল; একই `pages` concurrency group-এ একটি run cancel হয়েছে।
- **পরিবর্তন:** static.yml-এর automatic push trigger সরিয়ে রাখা হচ্ছে; deploy.yml একমাত্র automatic Pages deployment করবে। static.yml কেবল manual workflow_dispatch থাকবে।
- **শাখা:** `fix/single-pages-deploy-workflow`
- **অবস্থা:** PR/merge এবং পরবর্তী Pages deployment run যাচাই বাকি।


## AK-TRAIN-008 — প্রশিক্ষণ মেনু দেখাতে Service Worker আপডেট জোরদার
- **ব্যবহারকারীর রিপোর্ট:** deployment সফল হলেও ফোনে ১০টি মেনু; প্রশিক্ষণ নেই।
- **কোড যাচাই:** main-এ ১১টি nav button, প্রশিক্ষণ button দ্বিতীয় অবস্থানে এবং training section আছে। Pages deployment run সফল হয়েছে।
- **সংশোধন:** Service Worker registration-এ versioned URL ও `updateViaCache: none` এবং `reg.update()`; cache key v6 থেকে v7।
- **কারণ:** ইনস্টল করা PWA/ব্রাউজারে পুরোনো Service Worker/HTTP cache আটকে থাকার সম্ভাবনা।
- **শাখা:** `fix/force-training-menu-update`; PR, deployment ও Android test বাকি।


## AK-TRAIN-009 — ক্লাউড সতর্কবার্তা বারবার আসা বন্ধ
- **ব্যবহারকারীর রিপোর্ট:** লগইনের পর “এই অ্যাকাউন্টে আগে ক্লাউডের তথ্য পাওয়া গেছে” সতর্কবার্তা বারবার আসে।
- **কারণ:** স্থানীয় ও ক্লাউড তথ্য আলাদা থাকলে প্রতিবার অ্যাপ চালুতে confirm দেখানো হচ্ছিল; Cancel-এর সিদ্ধান্ত সংরক্ষিত হচ্ছিল না।
- **সংশোধন:** প্রতি ব্যবহারকারী ও cloud updated_at সংস্করণ অনুযায়ী Cancel/স্থানীয় তথ্য রাখার সিদ্ধান্ত সংরক্ষণ; একই ক্লাউড সংস্করণে আবার সতর্কবার্তা নয়। ক্লাউডে নতুন সংস্করণ এলে পুনরায় নিশ্চিতকরণ দেখাবে। OK দিলে ক্লাউড ডেটা লোড; Cancel দিলে স্থানীয় তথ্য অপরিবর্তিত এবং cloud upload বন্ধ থাকবে।
- **তথ্য সুরক্ষা:** স্বয়ংক্রিয়ভাবে কোনো দিকের তথ্য overwrite বা upload করা হয় না।
- **শাখা:** `fix/remember-cloud-choice`; PR #6 সফলভাবে squash merge হয়েছে; ফোনে পরীক্ষা বাকি।
