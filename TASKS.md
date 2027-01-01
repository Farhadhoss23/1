# আদর্শ খামার — কেন্দ্রীয় কাজের তালিকা

## AK-TRAIN-005 — বর্তমান main ভিত্তিতে প্রশিক্ষণ মেনু সংযোজন
- **অনুরোধ:** ড্যাশবোর্ডের পাশে প্রশিক্ষণ মেনু ও প্রশিক্ষণ পাতা দৃশ্যমান করা।
- **সিদ্ধান্ত:** সর্বশেষ main থেকে নতুন branch তৈরি করে কেবল প্রশিক্ষণ নেভিগেশন ও প্রশিক্ষণ section যোগ করা হয়েছে; অন্য ব্যবসায়িক/তথ্য সংরক্ষণ কোডে পরিবর্তন করা হয়নি।
- **নেভিগেশন:** ড্যাশবোর্ডের পরেই প্রশিক্ষণ; এরপর গরুর তালিকা, ওজন, খাবার, চিকিৎসা, আয়-ব্যয়, রিমাইন্ডার, লাভ-লোকসান, সেটিংস, ঋণ প্রকল্প।
- **প্রশিক্ষণ বিষয়:** ১–৬ পূর্বের পাঠ; ৭. মোটাতাজাকরণের জন্য ষাঁড় নির্বাচনের বিবেচ্য বিষয়।
- **শাখা:** `feature/training-menu-live-fix`
- **অবস্থা:** PR #2 squash merge সম্পন্ন; main শাখায় প্রশিক্ষণ মেনু ও পাতা আছে। বাস্তব Android ফোনে ট্যাপ পরীক্ষা এবং GitHub Pages-এ প্রকাশিত সংস্করণ দেখা বাকি।
- **সুরক্ষা:** PR #2 merge হয়েছে; প্রশিক্ষণ মেনু ব্যবহারকারীর ফোনে দৃশ্যমান বলে স্ক্রিনশটে নিশ্চিত হয়েছে।

- **প্রকাশ:** PR #2 — https://github.com/Farhadhoss23/1/pull/2 (merged); main commit `9a5efde8f4b87f0c5b34487a14735cbbe97a2c01`.
- **পরবর্তী পরীক্ষা:** লাইভ পেজে প্রশিক্ষণ বাটন, সাতটি বিষয় এবং অন্য ১০টি মেনু ট্যাপ করে দেখা; পুরোনো cache থাকলে পেজ refresh করা।


## AK-TRAIN-006 — প্রশিক্ষণ মেনু না দেখানোর PWA cache সমস্যা
- **ব্যবহারকারীর রিপোর্ট:** লাইভ অ্যাপে এখনও ১০টি মেনু; প্রশিক্ষণ অনুপস্থিত।
- **যাচাই:** main/index.html-এ ১১টি nav button ও training section আছে; Pages-এর static deploy workflow সফল হয়েছে, deploy.yml duplicate run cancelled হয়েছে।
- **সম্ভাব্য কারণ:** ফোনে পুরোনো Service Worker/PWA cache রয়ে গেছে।
- **পরিবর্তন:** Service Worker cache key v5 থেকে v6 করা হয়েছে, যাতে নতুন shell cache install হয়ে পুরোনো cache মুছে যায়।
- **শাখা:** `fix/training-menu-cache-refresh`
- **অবস্থা:** পরবর্তী AK-TRAIN-008-এ cache refresh v7 দিয়ে superseded; v6 branch আলাদা করে merge করা হয়নি।


## AK-TRAIN-007 — Pages deployment workflow conflict কমানো
- **যাচাই:** একই main push-এ deploy.yml ও static.yml দুইটি Pages workflow চালু ছিল; একই `pages` concurrency group-এ একটি run cancel হয়েছে।
- **পরিবর্তন:** static.yml-এর automatic push trigger সরিয়ে রাখা হচ্ছে; deploy.yml একমাত্র automatic Pages deployment করবে। static.yml কেবল manual workflow_dispatch থাকবে।
- **শাখা:** `fix/single-pages-deploy-workflow`
- **অবস্থা:** PR #4 merge হয়েছে; পরবর্তী main deployment সফল।


## AK-TRAIN-008 — প্রশিক্ষণ মেনু দেখাতে Service Worker আপডেট জোরদার
- **ব্যবহারকারীর রিপোর্ট:** deployment সফল হলেও ফোনে ১০টি মেনু; প্রশিক্ষণ নেই।
- **কোড যাচাই:** main-এ ১১টি nav button, প্রশিক্ষণ button দ্বিতীয় অবস্থানে এবং training section আছে। Pages deployment run সফল হয়েছে।
- **সংশোধন:** Service Worker registration-এ versioned URL ও `updateViaCache: none` এবং `reg.update()`; cache key v6 থেকে v7।
- **কারণ:** ইনস্টল করা PWA/ব্রাউজারে পুরোনো Service Worker/HTTP cache আটকে থাকার সম্ভাবনা।
- **শাখা:** `fix/force-training-menu-update`; PR #5 merge হয়েছে; পরবর্তী deployment run সফল; ফোনে cache refresh ব্যবহারকারীর স্ক্রিনশটে নিশ্চিত হয়েছে।


## AK-TRAIN-009 — ক্লাউড সতর্কবার্তা বারবার আসা বন্ধ
- **ব্যবহারকারীর রিপোর্ট:** লগইনের পর “এই অ্যাকাউন্টে আগে ক্লাউডের তথ্য পাওয়া গেছে” সতর্কবার্তা বারবার আসে।
- **কারণ:** স্থানীয় ও ক্লাউড তথ্য আলাদা থাকলে প্রতিবার অ্যাপ চালুতে confirm দেখানো হচ্ছিল; Cancel-এর সিদ্ধান্ত সংরক্ষিত হচ্ছিল না।
- **সংশোধন:** প্রতি ব্যবহারকারী ও cloud updated_at সংস্করণ অনুযায়ী Cancel/স্থানীয় তথ্য রাখার সিদ্ধান্ত সংরক্ষণ; একই ক্লাউড সংস্করণে আবার সতর্কবার্তা নয়। ক্লাউডে নতুন সংস্করণ এলে পুনরায় নিশ্চিতকরণ দেখাবে। OK দিলে ক্লাউড ডেটা লোড; Cancel দিলে স্থানীয় তথ্য অপরিবর্তিত এবং cloud upload বন্ধ থাকবে।
- **তথ্য সুরক্ষা:** স্বয়ংক্রিয়ভাবে কোনো দিকের তথ্য overwrite বা upload করা হয় না।
- **শাখা:** `fix/remember-cloud-choice`; PR #6 সফলভাবে squash merge হয়েছে; ফোনে পরীক্ষা বাকি।


## AK-AUDIT-001 — পূর্ণ অ্যাপের প্রথম দফা সোর্স যাচাই (2027-01-01)
- **পরিধি:** main-এর `index.html`, `sw.js`, `manifest.json`, Pages workflows এবং কেন্দ্রীয় কাজের তালিকা পরীক্ষা। এটি সোর্স-কোড পর্যালোচনা; সব ফর্মে বাস্তব তথ্য দিয়ে Android runtime test এখনো সম্পন্ন নয়।
- **নেভিগেশন:** ১১টি বাটন পাওয়া গেছে—ড্যাশবোর্ড, প্রশিক্ষণ, গরুর তালিকা, ওজন, খাবার, চিকিৎসা, আয়-ব্যয়, রিমাইন্ডার, লাভ-লোকসান, সেটিংস, ঋণ প্রকল্প। প্রশিক্ষণ দ্বিতীয় অবস্থানে।
- **পেজ/সেকশন:** ১০টি স্থির section; ওজন section JavaScript দিয়ে runtime-এ তৈরি হয়। তাই static section তালিকায় weight না থাকা নিজে থেকে ভাঙা মেনু নয়; ফোনে ওজন মেনুতে প্রবেশ, হিসাব ও save বাস্তবে পরীক্ষা করতে হবে।
- **প্রশিক্ষণ:** ৭টি লিখিত বিষয় ও YouTube search link আছে; নির্দিষ্ট যাচাইকৃত ভিডিও embed নয়। ব্যবহারকারীর স্ক্রিনশটে প্রশিক্ষণ পাতা ও লিংক দৃশ্যমান; লিংক চালানো ব্যবহারকারী নিশ্চিত করেছেন।
- **গরুর তালিকা:** add form ও photo handling আছে; edit/detail/delete handler সোর্সে আছে। বাস্তব save/edit/delete test বাকি।
- **ওজন:** ফিতা-ভিত্তিক estimate, manual weight entry, history ও delete code আছে; section runtime-এ তৈরি হয়। formula ও record consistency পরীক্ষা বাকি।
- **খাবার:** feed form, record list এবং feed cost summary আছে; বাস্তব হিসাব যাচাই বাকি।
- **চিকিৎসা:** treatment form, medicine master list, company/name catalogs ও order-share code আছে; রোগের তালিকা ও company/medicine selection বাস্তবে পরীক্ষা বাকি। চিকিৎসার সিদ্ধান্ত পশু চিকিৎসকের পরামর্শনির্ভর থাকবে।
- **আয়-ব্যয়:** money form, summary ও ledger আছে; income/expense totals বাস্তব ডেটায় যাচাই বাকি।
- **রিমাইন্ডার:** title/date/cattle form ও list আছে; notification/অ্যালার্মের কার্যকর ব্যবস্থা সোর্সে নিশ্চিত পাওয়া যায়নি—এটি শুধু তালিকা হিসেবে কাজ করছে কি না ফোনে পরীক্ষা করতে হবে।
- **লাভ-লোকসান:** গরু, খাবার, চিকিৎসা ও অন্যান্য ব্যয় থেকে হিসাবের rendering আছে; বিক্রি/অবিক্রীত গরুর profit logic বাস্তব নমুনা দিয়ে যাচাই বাকি।
- **সেটিংস:** logo upload/save/remove আছে; backup ও restore ড্যাশবোর্ডে আছে। backup restore বর্তমান ডেটা প্রতিস্থাপন করে—সতর্কতা আছে; বাস্তব export/import পরীক্ষা বাকি।
- **ঋণ প্রকল্প:** প্রকল্প প্রোফাইল ও আর্থিক খাতের স্থির কনটেন্ট আছে; সম্পাদনাযোগ্য আবেদন/ডেটা ফর্ম হিসেবে নিশ্চিত নয়।
- **PWA/প্রকাশ:** Service Worker cache v7; manifest আছে; deploy.yml একমাত্র automatic Pages push workflow, static.yml manual-only। সর্বশেষ Pages workflow run সফল (main commit `9161f8a69f79466c8c0672ef8c0356026a7c8db0`)।

### পাওয়া সমস্যা / ঝুঁকি — এখনো সংশোধন করা হয়নি
1. **উচ্চ অগ্রাধিকার — ক্লাউড restore persistence:** `setFarmDataSafe()`-এ `window.adorshoSetData` থাকলে শুধু in-memory `db` বদলায়; `localStorage`-এ সংরক্ষণ হয় না। ফলে OK দিয়ে cloud restore করলে reload-এর পর cloud data স্থায়ীভাবে থাকা নাও নিশ্চিত হতে পারে। সমাধানের আগে cloud/local backup ও merge আচরণ পরীক্ষা জরুরি।
2. **মাঝারি — ওজন UI duplicated fallback:** ওজন পেজ runtime-এ তৈরি হয় এবং navigation handler-এ আরেকটি fallback তৈরির কোডও আছে। দুই পথের selector/handlers একসঙ্গে পরীক্ষা করে একটিমাত্র source of truth করা দরকার।
3. **মাঝারি — পুরোনো camera/AI scan code:** ব্যবহারকারীর আগের নির্দেশ অনুযায়ী camera option আপাতত বাদ থাকার কথা; বর্তমান source-এ market scan camera/video modal ও AI-not-connected placeholder code রয়ে গেছে, যদিও entry button পাওয়া যায়নি। dead code/অপ্রয়োজনীয় UI cleanup পরবর্তী কাজ।
4. **নিম্ন — auth status element ID:** password reset flow-তে `supabase-auth-message` ID আবার তৈরি হওয়ার সম্ভাবনা আছে; reset UI-তে duplicate ID হয় কি না পরীক্ষা করতে হবে।
5. **পরীক্ষা বাকি — reminder notification:** reminder record save হচ্ছে, কিন্তু নির্ধারিত সময়ে notification/alert পাঠানোর বাস্তব ব্যবস্থা আছে কি না নিশ্চিত করতে হবে।
6. **পরীক্ষা বাকি — mobile form validation:** cattle/feed/health/money/reminder/medicine catalog forms এবং backup restore-এর add/edit/delete/save flow ফোনে বাস্তব ডেটা দিয়ে যাচাই করতে হবে।

### পরবর্তী পরীক্ষার ক্রম
1. আগে স্থানীয়/ক্লাউড backup এবং cloud restore persistence ঝুঁকি—কোনো তথ্য overwrite না করে পরীক্ষা।
2. গরুর তালিকা ও ছবি add/edit/delete।
3. ওজন estimate/manual save/history/delete।
4. খাবার ও চিকিৎসা form/catalog/order list।
5. আয়-ব্যয়, লাভ-লোকসান ও reminder।
6. settings/logo/backup restore এবং ঋণ প্রকল্প।
7. সবশেষে Android/PWA পুনরায় খুলে offline/cache ও responsive layout পরীক্ষা।

- **অবস্থা:** সোর্স পর্যালোচনা সম্পন্ন; বাস্তব ফোনে প্রতিটি form/flow পরীক্ষা বাকি। কোনো নতুন feature বা ঝুঁকিপূর্ণ data change করা হয়নি।


## AK-CLOUD-001 — ক্লাউড restore ডিভাইসে স্থায়ীভাবে সংরক্ষণ
- **সমস্যা নিশ্চিত:** `setFarmDataSafe()` আগে `window.adorshoSetData(data)` দিয়ে শুধু in-memory `db` বদলাত, কিন্তু `localStorage[KEY]`-এ লিখত না। reload-এর পর পুরোনো local data ফেরত আসতে পারত।
- **সংশোধন:** আগে JSON serialize ও localStorage write; সফল হলে in-memory state update; farm logo ও current-data reference sync; write ব্যর্থ হলে স্পষ্ট error এবং কোনো in-memory overwrite নয়।
- **সুরক্ষা:** স্থানীয় সংরক্ষণ সফল হওয়ার আগে app state বদলায় না; cloud upload স্বয়ংক্রিয়ভাবে চালু করা হয়নি।
- **অবস্থা:** PR #8 squash merge সম্পন্ন (২০২৭-০১-০১); Android ফোনে বাস্তব Restore/reload যাচাই বাকি।
- **শাখা:** `fix/cloud-restore-persist-local`.


## AK-CLOUD-002 — restore ব্যর্থ হলে সফলতার বার্তা বন্ধ
- **পর্যালোচনায় পাওয়া:** `setFarmDataSafe()` স্থানীয় সংরক্ষণ ব্যর্থ হলে `true` ফেরত দেয়; কিন্তু তিনটি cloud-restore call site-এ আগের শর্তটি শুধু render বাদ দিত, তারপরও ‘তথ্য লোড হয়েছে’ সফলতার বার্তা দেখাতে পারত।
- **সংশোধন:** তিনটি call site-এই সংরক্ষণ ব্যর্থ হলে `loadFarmCloud()` সঙ্গে সঙ্গে থামবে; সফলতার বার্তা বা পরবর্তী cloud-ready ধাপে যাবে না।
- **যাচাই:** branch source-এ ঠিক ৩টি call site সংশোধিত; বাস্তব ফোনে reload/restore পরীক্ষা এখনো বাকি।
- **অবস্থা:** PR #8-এ অতিরিক্ত সংশোধনসহ squash merge সম্পন্ন (২০২৭-০১-০১); ফোনে পরীক্ষা বাকি।


## AK-SETTINGS-001 — সেটিংসে প্রকল্পের কাজের অগ্রগতি ও পরীক্ষার নথি
- **অনুরোধ:** ড্যাশবোর্ডের সেটিংস পাতায় আদর্শ খামার অ্যাপে এ পর্যন্ত করা কাজ, সংশোধন, পরীক্ষার ফল ও বাকি কাজের সারসংক্ষেপ সংরক্ষণ।
- **পরিবর্তন:** সেটিংস পাতায় “প্রকল্পের কাজের অগ্রগতি ও সংরক্ষিত নথি” প্যানেল যোগ করা হয়েছে; এতে যুক্ত মডিউল, merge হওয়া সংশোধন, বর্তমান পরীক্ষার অবস্থা এবং পরবর্তী পরীক্ষার ক্রম লেখা আছে।
- **সর্বশেষ ব্যবহারকারী-পরীক্ষা:** ২০২৭-০১-০১-এ লগইনের পর গরুর তালিকা ফাঁকা পাওয়া গেছে; আগের গরু-০০১/ক্লাউড ডেটা দৃশ্যমান নয়। কারণ এখনো নির্ণীত নয়; Restore/overwrite করা হয়নি।
- **শাখা:** `feature/settings-project-progress-log`.
- **অবস্থা:** পরিবর্তন branch-এ commit হয়েছে; PR ও live deployment এবং ফোনে Settings নথি দেখা যাচাই বাকি।
- **নিরাপত্তা:** main-এ merge করা হয়নি; ব্যবহারকারীর অনুমতি ছাড়া merge করা হবে না।


## AK-CLOUD-003 — গরুর তালিকা ফাঁকা: নিরাপদ ডিভাইস/ক্লাউড ডায়াগনস্টিক
- **ব্যবহারকারীর রিপোর্ট:** ২০২৭-০১-০১-এ লগইনের পর গরুর তালিকা ফাঁকা দেখা যাচ্ছে; কারণ এখনো নিশ্চিত নয়।
- **সোর্স পর্যালোচনা:** অ্যাপ localStorage-এর `adorshoKhamar.v1` এবং Supabase `farm_data` আলাদা করে পড়ে। ক্লাউডে রেকর্ড আছে কি না, local data count এবং আগের cloud decision/copy একসঙ্গে যাচাই না করে Restore বা নতুন data লেখা নিরাপদ নয়।
- **পরিবর্তন:** ড্যাশবোর্ডে read-only “গরুর তথ্য কোথায় আছে যাচাই” বোতাম যোগ করা হচ্ছে। এটি লগইন account email, local cattle IDs/count, cloud cattle IDs/count, cloud updated_at এবং `.beforeCloud` snapshot count দেখাবে। কোনো write/upsert/restore/delete করবে না।
- **শাখা:** `fix/diagnose-empty-cattle-list`.
- **পরীক্ষা:** কোড পরিবর্তন branch-এ; PR review, Pages deployment এবং ব্যবহারকারীর ফোনে বোতাম চালিয়ে ফল জানানো বাকি।
- **সুরক্ষা:** ফল না দেখা পর্যন্ত নতুন গরু যোগ, backup restore, cloud overwrite বা data delete নয়।
