/* Kismet Harbor native Tumblr public directories — generated from working Index.html. */
(function(){
'use strict';
const khLoader=document.currentScript;
const khPage=(khLoader && khLoader.dataset.page)||'characters';
const khDataBase='https://sweethcneywrites-creator.github.io/kh-public-directory/';
const khRoot=document.createElement('div');khRoot.id='kh-static-directory-'+khPage;
const khMount=document.getElementById('kh-static-directory');
if(!khMount)return;
khMount.replaceChildren(khRoot);
const khShadow=khRoot.attachShadow({mode:'open'});
const CSS_TEXT="@import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Karla:wght@400;500;600;700;800&display=swap');\n\n:host{--rust:#b8572a;--rose:#c28c80;--cream:#f5e6d3;--ink:#392b29;--maroon:#8b3a3a;--line:#e7d3c6}\n*{box-sizing:border-box}:host{margin:0;background:#fdf9f5;font-family:Karla,Arial,sans-serif;color:var(--ink);font-size:15px;line-height:1.55}\na{color:var(--rust)}header{background:var(--rust);color:white;padding:20px max(22px,calc((100% - 1240px)/2))}header h1{margin:0;font-size:25px;letter-spacing:.06em}header p{margin:0;font-size:12px;opacity:.9}\n:host(.embedded) header,:host(.embedded) nav,:host(.embedded) .footer{display:none!important}:host(.embedded) main{max-width:1240px;padding:8px 16px 24px}:host(.embedded) .toolbar{margin-bottom:12px}nav{display:flex;gap:6px;flex-wrap:wrap;padding:12px max(16px,calc((100% - 1240px)/2));background:var(--cream);border-bottom:1px solid var(--line)}nav a{padding:8px 12px;border-radius:7px;text-decoration:none;color:var(--ink);font-weight:600}nav a.active,nav a:hover{background:var(--rust);color:white}\nmain{max-width:1240px;margin:auto;padding:24px 20px 72px}.toolbar{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:22px}.toolbar input,.toolbar select{border:1px solid #d7b8a9;border-radius:6px;padding:10px;background:#fff;font:inherit}.toolbar input{flex:1;min-width:200px}.toolbar select{min-width:160px}.count,.muted{color:#876961;font-size:13px}h2.section{font-size:28px;letter-spacing:.015em;margin:0 0 20px}.eyebrow{text-transform:uppercase;letter-spacing:.14em;font-size:11px;font-weight:700;color:var(--maroon);margin:0 0 2px}\n.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(345px,1fr));gap:16px}.card{border:1px solid var(--line);border-radius:12px;background:#fff;overflow:hidden;box-shadow:0 4px 18px #53210f09}.card-head{background:var(--rose);color:#fff;font-weight:700;font-size:18px;padding:12px 17px}.card-body{padding:17px 18px}.card-body p{margin:0 0 9px}.card-name{color:inherit;text-decoration:none}.card-name:hover{text-decoration:underline}.person-layout{display:flex;align-items:flex-start;gap:17px}.portrait{width:132px;aspect-ratio:4/5;object-fit:cover;object-position:top center;background:var(--cream);border-radius:6px;flex:none}.person-empty{width:132px;aspect-ratio:4/5;background:var(--cream);color:#866655;display:flex;align-items:center;justify-content:center;border-radius:6px;font-size:12px;text-align:center;flex:none}.person-copy{flex:1;min-width:0}.badge{display:inline-block;font-size:11px;border-radius:6px;padding:2px 7px;border:1px solid #d9cfc9;background:#efebe8;color:#684a40;margin-left:5px;font-weight:700;vertical-align:middle}.badge.dead{background:#f5e7e7;color:#903d3d}.badge.npc{background:#eee5f4;color:#704b78}.badge.open{background:#e8f1e7;color:#346746}.meta{font-size:13px;color:#96695d}.links{display:flex;gap:13px;flex-wrap:wrap;margin-top:12px}.links a{font-weight:700}.subhead{border-top:1px solid var(--line);margin:16px 0 9px;padding-top:11px;font-weight:700}.details{white-space:pre-line}.location-photo{width:100%;height:185px;object-fit:cover;object-position:center;background:var(--cream);display:block}.people-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:3px 18px;list-style:none;margin:0;padding:0}.people-list li{padding:2px 0;overflow-wrap:anywhere}.back{display:inline-block;margin-bottom:17px;font-weight:700}\n.section-group{margin:35px 0 25px}.group-title{font-size:28px;font-weight:700;letter-spacing:.02em;border-bottom:2px solid var(--line);padding-bottom:14px;margin:0 0 24px}.subgroup-title{font-size:19px;color:var(--maroon);font-weight:700;margin:18px 0}.housing-section{margin:20px 0 36px}.housing-section.prominent>.subgroup-title{font-size:23px;color:var(--ink);border-bottom:1px solid var(--line);padding:0 0 12px;margin:16px 0 14px}.housing-section.minor>.subgroup-title{font-size:15px;color:#876961;font-weight:600;margin:14px 0 10px}.housing-tile .housing-name{font-weight:700}.housing-section.prominent .housing-tile{border-radius:0;border-left:4px solid var(--rose)}.yearbook-school{margin:24px 0 50px}.yearbook-year{display:grid;grid-template-columns:230px 1fr;gap:36px;padding:28px 0;border-top:1px solid var(--line)}.yearbook-year-number{font-size:56px;line-height:1.08;font-weight:800;color:var(--ink)}.yearbook-people{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 28px;align-content:start}.yearbook-person{padding:7px 0;border-bottom:1px solid var(--line);font-weight:700}.yearbook-person a{color:var(--ink);text-decoration:none}.yearbook-person a:hover{text-decoration:underline}.yearbook-toc{margin:16px 0 28px}.yearbook-school-heading{font-size:32px;line-height:1.2}.month-box{scroll-margin-top:16px}.tile-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}.relation-tile,.housing-tile{border:1px solid var(--line);border-left:5px solid var(--maroon);border-radius:9px;background:white;padding:21px 24px;white-space:pre-line;line-height:1.75;overflow-wrap:anywhere}.housing-tile{border-left-color:var(--rust)}.tile-meta{font-size:12px;color:#906b60;margin-top:7px}\n.tabs{display:flex;gap:9px;flex-wrap:wrap;margin:12px 0 28px}.tab{display:inline-block;padding:10px 15px;background:var(--cream);color:var(--maroon);border:0;border-radius:7px;text-decoration:none;font:inherit;font-size:13px;font-weight:700;cursor:pointer}.tab.selected,.tab:hover{background:var(--maroon);color:white}.plot-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.plot-card{background:white;border:1px solid var(--line);border-radius:9px;padding:19px 22px}.plot-card .eyebrow{margin-bottom:12px}.plot-card h3{margin:0 0 5px;font-size:19px}.plot-link{margin-top:14px;padding:10px 14px;background:var(--cream);display:block;border-radius:7px;font-weight:700;text-decoration:none;color:var(--maroon)}.plot-link:hover{background:#efd6c4}.archive{margin-top:32px}\n.month-box{background:#fff;border:1px solid var(--line);border-radius:12px;overflow:hidden;margin:22px 0}.month-head{background:var(--cream);padding:22px 28px}.month-head h3{font-size:28px;margin:5px 0 0}.month-items{padding:15px 28px}.date-entry{display:grid;grid-template-columns:70px 1fr;align-items:start;padding:12px 0;border-bottom:1px solid #f3e8df}.date-entry:last-child{border:0}.date-number{color:var(--rust);font-size:22px;font-weight:800}.event-line{margin:2px 0 8px}.event-line strong{font-size:16px}.small-tag{font-size:10px;text-transform:uppercase;letter-spacing:.07em;background:var(--cream);color:var(--maroon);padding:5px 8px;margin:0 7px;border-radius:4px}.empty{text-align:center;padding:45px 20px;color:#876961}.footer{font-size:12px;color:#94756a;margin-top:35px}\n@media(max-width:700px){.tile-grid,.plot-grid,.grid{grid-template-columns:1fr}.people-list{grid-template-columns:1fr 1fr}.portrait,.person-empty{width:102px}.yearbook-year{grid-template-columns:1fr;gap:12px}.yearbook-year-number{font-size:42px}.yearbook-people{grid-template-columns:1fr}.person-layout{gap:11px}.card-body{padding:14px}.location-photo{height:175px}}\n\n/* Build 9.2 — Living Situations: original grouped directory layout */\n.housing-section{margin:30px 0 42px}\n.housing-section.prominent>.subgroup-title{font-size:24px;font-weight:750;color:var(--ink);border-bottom:1px solid var(--line);padding:0 0 13px;margin:0 0 18px}\n.housing-section.standard>.subgroup-title{font-size:18px;font-weight:700;color:var(--ink);border-bottom:1px solid var(--line);padding-bottom:10px}\n.housing-section.minor{margin:20px 0 32px}\n.housing-category-title{font-size:21px;color:var(--ink);font-weight:750;margin:36px 0 14px}\n.housing-category-title+.housing-section{margin-top:15px}\n.housing-tile{background:#fff;border:1px solid var(--line);border-left:4px solid var(--rose);border-radius:0;padding:20px 18px;min-height:96px;line-height:1.55}\n.housing-name{font-size:16px;font-weight:700;color:var(--ink)}\n.housing-detail{font-size:14px;color:#936b5b;margin-top:8px}\n.housing-availability{margin-top:8px}\n@media(max-width:700px){.housing-section.prominent>.subgroup-title{font-size:21px}.housing-tile{min-height:0}}\n\n/* Build 9.3: restore original public-page hero headers inside Tumblr embeds. */\n.kh-hero{background:var(--rose);color:#392b29;padding:35px max(24px,calc((100% - 1240px)/2)) 58px;min-height:265px}\n.kh-hero-inner{max-width:1240px;margin:0 auto}\n.kh-hero-kicker{text-transform:uppercase;letter-spacing:.22em;font-size:12px;font-weight:800;margin-bottom:18px}\n.kh-hero-title{font-size:clamp(42px,6vw,86px);line-height:1.1;letter-spacing:-.035em;font-weight:800;margin:0 0 24px}\n.kh-hero-description{font-size:clamp(16px,1.8vw,21px);max-width:850px;line-height:1.65;margin:0}\n.kh-page-intro{padding:16px 0 20px}\n.kh-page-intro .kh-page-kicker{font-size:12px;letter-spacing:.2em;text-transform:uppercase;font-weight:800;color:var(--ink)}\n.kh-page-intro h2{font-size:34px;margin:8px 0 8px;line-height:1.2}\n.kh-page-intro p{font-size:17px;color:#865e50;margin:0}\n.kh-activity-toc{margin-top:28px;scroll-margin-top:25px}\n.kh-activity-toc .tab{scroll-margin-top:20px}\n.kh-activity-category{scroll-margin-top:20px}\n:host(.embedded) .kh-hero{display:block!important}\n:host(.embedded) main{max-width:1480px;padding:24px 36px 65px}\n:host(.embedded) #heading.kh-activities-heading{display:none}\n@media(max-width:700px){.kh-hero{padding:30px 20px 40px;min-height:0}.kh-hero-title{font-size:46px}.kh-page-intro h2{font-size:28px}:host(.embedded) main{padding:18px 16px 45px}}\n\n/* ADMIN DIRECTORY COASTAL REDESIGN — Build 9 replacement; palette is driven by theme. */\n:host{--paper:#fcf8f3;--italic:#ef9e75;--link:#c28c80}\nhtml{scroll-behavior:smooth}\n:host{background:var(--paper);color:var(--ink)}\n:host .kh-hero{background:var(--rose);min-height:0;padding:32px max(22px,calc((100% - 1240px)/2)) 39px;color:var(--ink);border-bottom:1px solid var(--line)}\n:host .kh-hero-kicker{letter-spacing:.19em;font-weight:700;color:var(--maroon);font-size:11px;margin-bottom:10px}\n:host .kh-hero-title{font-family:'DM Serif Display',Georgia,serif;font-size:clamp(38px,5vw,66px);font-weight:400;letter-spacing:-.018em;line-height:1.1;text-transform:lowercase;margin-bottom:12px}\n:host .kh-hero-description{font-size:15px;max-width:690px;line-height:1.65}\n:host main{padding-top:26px}\n:host .toolbar{background:var(--cream);padding:14px;border:1px solid var(--line);border-radius:7px;gap:10px}\n:host .toolbar input,:host .toolbar select{border:1px solid var(--line);background:#fffdfb;color:var(--ink);border-radius:5px;max-width:100%;min-width:0}\n:host .toolbar input{flex:2 1 210px}\n:host .toolbar select{flex:1 1 150px}\n:host .toolbar .count{margin-left:auto;color:var(--maroon)}\n:host h2.section,:host .group-title,:host .yearbook-school-heading{font-family:'DM Serif Display',Georgia,serif;font-weight:400;letter-spacing:-.01em;text-transform:lowercase}\n:host h2.section{font-size:clamp(27px,3.3vw,39px);border-bottom:1px solid var(--line);padding-bottom:12px;margin:10px 0 22px}\n:host .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,270px),1fr));gap:17px;align-items:stretch}\n:host .card{display:flex;flex-direction:column;height:100%;min-width:0;border:1px solid var(--line);border-top:3px solid var(--rust);border-radius:7px;background:#fffdfb;box-shadow:0 2px 10px #39251b09}\n:host .card-head{font-family:'DM Serif Display',Georgia,serif;font-weight:400;font-size:25px;line-height:1.18;text-transform:lowercase;letter-spacing:-.012em;background:transparent;color:var(--ink);padding:17px 17px 8px;overflow-wrap:anywhere}\n:host .card-body{padding:8px 17px 18px;flex:1;font-size:14px;line-height:1.6;overflow-wrap:anywhere}\n:host .card-body p{margin-bottom:9px}\n:host .card-name{color:var(--ink)}\n:host .card-name:hover{color:var(--rust)}\n:host .portrait,:host .person-empty{width:110px;border-radius:4px}\n:host .person-layout{gap:14px}\n:host .person-copy{min-width:0}\n:host .meta,:host .eyebrow{color:var(--maroon)}\n:host .links a,:host .back{color:var(--rust)}\n:host .location-photo{height:174px;object-fit:cover}\n:host .subhead{border-top:1px solid var(--line);color:var(--maroon)}\n:host .badge{border:1px solid var(--line);border-radius:4px;background:var(--cream);color:var(--maroon)}\n:host .badge.dead{background:#f5e7e7;color:#903d3d}\n:host .badge.open{background:#e8f1e7;color:#346746}\n:host .badge.npc{background:#eee5f4;color:#704b78}\n:host .section-group{margin:29px 0 37px}\n:host .group-title{font-size:clamp(25px,3vw,34px);padding:0 0 11px;border-bottom:1px solid var(--line)}\n:host .section-group[id],:host .month-box{scroll-margin-top:20px}\n:host .month-box{border-radius:7px}\n:host .month-head h3{font-family:'DM Serif Display',Georgia,serif;font-size:32px;font-weight:400;text-transform:lowercase}\n:host .tab{background:var(--cream);color:var(--maroon);border:1px solid var(--line);border-radius:5px}\n:host .tab.selected,:host .tab:hover{background:var(--maroon);border-color:var(--maroon);color:white}\n:host .kh-page-intro h2{font-family:'DM Serif Display',Georgia,serif;font-weight:400}\n:host nav{background:var(--cream)}\n:host nav a.active,:host nav a:hover{background:var(--rust)}\n:host .people-list{grid-template-columns:1fr;gap:3px}\n@media(max-width:700px){\n:host .kh-hero{padding:25px 17px 29px}\n:host .kh-hero-title{font-size:42px}\n:host main,:host.embedded main{padding:17px 14px 48px}\n:host .grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:13px}\n:host .toolbar{padding:11px}\n:host .toolbar .count{margin-left:0}\n:host .person-layout{gap:11px}\n:host .portrait,:host .person-empty{width:100px}\n:host .month-head{padding:17px}\n:host .month-items{padding:12px 17px}\n:host .date-entry{grid-template-columns:50px 1fr}\n}\n@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}}\n\n/* REFERENCE-MATCHED DIRECTORY CARDS — compact horizontal editorial layout */\n:host:has(.kh-reference-grid) .kh-hero{padding-top:24px;padding-bottom:25px}\n:host .kh-reference-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:13px;max-width:1120px;margin:auto}\n.kh-ref-card{background:var(--paper);border:1px solid var(--rust);border-radius:18px;padding:10px 14px 12px;min-width:0;box-shadow:none}\n.kh-ref-top{display:grid;grid-template-columns:29% minmax(0,1fr);gap:18px;align-items:start}\n.kh-ref-photo{width:100%;height:142px;object-fit:cover;border-radius:12px;background:var(--cream);display:block}\n.kh-ref-photo-empty{width:100%;height:142px;display:grid;place-items:center;background:var(--cream);color:var(--maroon);font-size:12px;border-radius:12px}\n.kh-ref-main{min-width:0}\n.kh-ref-titleline{display:flex;align-items:start;justify-content:space-between;gap:9px;border-bottom:1px solid var(--rose);padding-bottom:3px}\n.kh-ref-title{font-family:Georgia,'Times New Roman',serif;color:var(--maroon);font-size:clamp(27px,3.6vw,45px);line-height:1;letter-spacing:-.022em;text-transform:lowercase;font-weight:700;margin:0;overflow-wrap:anywhere}\n.kh-ref-title a{color:inherit;text-decoration:none}.kh-ref-title a:hover{text-decoration:underline}\n.kh-ref-status{flex:none;align-self:center;border-radius:10px;background:var(--cream);color:var(--rust);font-weight:800;font-size:12px;padding:4px 12px;text-transform:lowercase}\n.kh-ref-facts{margin:2px 0 0}\n.kh-ref-fact{display:grid;grid-template-columns:minmax(96px,22%) 1fr;gap:9px;padding:1px 7px;border-bottom:1px solid var(--rose);min-height:24px;align-items:baseline}\n.kh-ref-label{font-size:12px;letter-spacing:.08em;text-transform:uppercase;font-weight:800;color:var(--rust)}\n.kh-ref-value{font-size:14px;line-height:1.35;color:var(--ink);overflow-wrap:anywhere}\n.kh-ref-description{background:var(--cream);border-radius:12px;margin:7px 1px 5px;padding:8px 16px;font-size:14px;line-height:1.45;white-space:pre-line}\n.kh-ref-sectionhead{font-size:12px;letter-spacing:.12em;color:var(--rust);text-transform:uppercase;font-weight:800;margin:6px 3px 0;display:flex;align-items:center;gap:12px}\n.kh-ref-sectionhead:after{content:'';height:1px;flex:1;background:var(--rust)}\n.kh-ref-people{margin:2px 15px 0 36px;padding:0;list-style:none}\n.kh-ref-people li{display:grid;grid-template-columns:minmax(145px,43%) 1fr;gap:9px;border-bottom:1px solid var(--rose);padding:1px 3px;line-height:1.25}\n.kh-ref-people li:last-child{border-bottom:0}\n.kh-ref-person{font-family:Georgia,'Times New Roman',serif;font-size:19px;font-weight:700;color:var(--maroon);text-transform:lowercase}\n.kh-ref-role{font-size:14px;align-self:center;color:var(--ink)}\n.kh-ref-role:before{content:'–';margin-right:13px}\n.kh-ref-extra{padding:6px 13px;font-size:13px}\n.kh-ref-links{display:flex;gap:14px;flex-wrap:wrap;padding:5px 4px 1px}.kh-ref-links a{color:var(--maroon);font-weight:700}\n@media(max-width:600px){\n.kh-ref-card{padding:9px 10px 10px;border-radius:13px}\n.kh-ref-top{grid-template-columns:28% minmax(0,1fr);gap:10px}\n.kh-ref-photo,.kh-ref-photo-empty{height:105px;border-radius:9px}\n.kh-ref-title{font-size:clamp(24px,5.3vw,34px)}\n.kh-ref-status{padding:3px 7px;font-size:10px}\n.kh-ref-fact{grid-template-columns:minmax(64px,30%) 1fr;gap:5px;padding:2px 1px;min-height:0}\n.kh-ref-label{font-size:10px;letter-spacing:.035em}.kh-ref-value{font-size:12px}\n.kh-ref-description{padding:7px 10px;font-size:12px}\n.kh-ref-people{margin:3px 3px 0 11px}.kh-ref-people li{grid-template-columns:minmax(105px,44%) 1fr;gap:5px}\n.kh-ref-person{font-size:15px}.kh-ref-role{font-size:12px}.kh-ref-role:before{margin-right:6px}\n}\n@media(max-width:370px){.kh-ref-top{grid-template-columns:1fr}.kh-ref-photo,.kh-ref-photo-empty{height:150px}.kh-ref-title{font-size:30px}}\n\n/* KH responsive directory: 3 desktop / 2 tablet / 1 mobile.\n   These rules intentionally affect only Characters, Retired, and Locations\n   (the pages using .kh-reference-grid). */\n:host .kh-reference-grid {\n  width:100%; max-width:1500px;\n  grid-template-columns:repeat(3,minmax(0,1fr));\n  gap:18px;\n  align-items:stretch;\n}\n:host .kh-reference-grid > .kh-ref-card {\n  width:100%; min-width:0; height:100%;\n  padding:13px 13px 15px;\n}\n:host .kh-ref-top {\n  grid-template-columns:minmax(92px,31%) minmax(0,1fr);\n  gap:12px;\n}\n:host .kh-ref-photo,\n:host .kh-ref-photo-empty {\n  height:128px;\n}\n:host .kh-ref-title {\n  font-size:clamp(23px,2.1vw,32px);\n  line-height:1.06;\n}\n:host .kh-ref-titleline {align-items:start;flex-wrap:wrap;gap:5px;}\n:host .kh-ref-status {padding:3px 8px;font-size:10px;}\n:host .kh-ref-fact {\n  grid-template-columns:minmax(61px,35%) minmax(0,1fr);\n  padding:3px 1px;gap:5px;min-height:0;\n}\n:host .kh-ref-label {font-size:10px;letter-spacing:.035em;}\n:host .kh-ref-value {font-size:12px;}\n:host .kh-ref-description {padding:9px 11px;font-size:13px;}\n:host .kh-ref-people {margin:4px 2px 0 9px;}\n:host .kh-ref-people li {\n  grid-template-columns:minmax(0,47%) minmax(0,1fr);\n  gap:6px;padding:4px 1px;\n}\n:host .kh-ref-person {font-size:16px;overflow-wrap:anywhere;}\n:host .kh-ref-role {font-size:12px;overflow-wrap:anywhere;}\n:host .kh-ref-role:before {margin-right:5px;}\n/* Single-character profile uses a readable card rather than stretching a\n   single card across a three-column grid. */\n:host .kh-reference-grid.kh-single-profile {grid-template-columns:minmax(0,760px);justify-content:center;}\n:host .kh-single-profile .kh-ref-title {font-size:clamp(29px,3vw,43px);}\n:host .kh-single-profile .kh-ref-photo {height:190px;}\n@media (min-width:740px) and (max-width:1099px) {\n  :host .kh-reference-grid {grid-template-columns:repeat(2,minmax(0,1fr));gap:15px;}\n  :host .kh-ref-title {font-size:clamp(24px,2.8vw,33px);}\n}\n@media (max-width:739px) {\n  :host .kh-reference-grid {grid-template-columns:minmax(0,1fr);gap:13px;max-width:650px;}\n  :host .kh-ref-card {padding:10px 12px 12px;}\n  :host .kh-ref-top {grid-template-columns:29% minmax(0,1fr);gap:12px;}\n  :host .kh-ref-photo,\n  :host .kh-ref-photo-empty {height:120px;}\n  :host .kh-ref-title {font-size:clamp(26px,6.5vw,39px);}\n  :host .kh-ref-fact {grid-template-columns:minmax(75px,30%) minmax(0,1fr);}\n  :host .kh-ref-label {font-size:11px;}\n  :host .kh-ref-value {font-size:13px;}\n  :host .kh-ref-person {font-size:18px;}\n  :host .kh-ref-role {font-size:13px;}\n  :host .kh-ref-people li {grid-template-columns:minmax(0,44%) minmax(0,1fr);}\n}\n@media (max-width:440px) {\n  :host .kh-ref-top {grid-template-columns:28% minmax(0,1fr);gap:9px;}\n  :host .kh-ref-photo,\n  :host .kh-ref-photo-empty {height:106px;}\n  :host .kh-ref-title {font-size:clamp(23px,6vw,31px);}\n  :host .kh-ref-fact {grid-template-columns:minmax(62px,30%) minmax(0,1fr);gap:4px;}\n  :host .kh-ref-label {font-size:10px;}\n  :host .kh-ref-value {font-size:12px;}\n  :host .kh-ref-person {font-size:15px;}\n  :host .kh-ref-role {font-size:12px;}\n}\n\n/* Activities: locations-style staff lines, while keeping existing groupings and data. */\n:host .kh-activity-category .card{border:1px solid var(--rust);border-top:1px solid var(--rust);border-radius:14px;background:var(--paper);box-shadow:none}\n:host .kh-activity-category .card-head{font-family:Georgia,'Times New Roman',serif;color:var(--maroon);font-size:clamp(22px,2vw,30px);font-weight:700;text-transform:lowercase;border-bottom:1px solid var(--rose);margin:0 14px;padding:14px 0 8px}\n:host .kh-activity-category .card-body{padding:11px 14px 16px}\n:host .kh-activity-category .card-body>p{border-bottom:1px solid var(--rose);padding-bottom:5px;margin:0 0 6px;font-size:13px}\n:host .kh-activity-category .card-body>p strong{color:var(--rust);text-transform:uppercase;letter-spacing:.055em;font-size:11px}\n:host .kh-activity-description{background:var(--cream);border-radius:10px;padding:10px 12px;line-height:1.48;margin:11px 0 12px;white-space:pre-line;font-size:13px}\n:host .kh-activity-category .kh-ref-sectionhead{margin:10px 0 5px}\n:host .kh-activity-members{margin:0;padding:0 2px}\n:host .kh-activity-members li{grid-template-columns:minmax(0,53%) minmax(0,1fr);gap:6px;align-items:baseline;padding:5px 2px}\n:host .kh-activity-members .kh-ref-person{font-size:clamp(16px,1.4vw,20px);overflow-wrap:anywhere}\n:host .kh-activity-members .kh-ref-role{font-size:12px;overflow-wrap:anywhere}\n:host .kh-activity-members .kh-ref-role:before{margin-right:7px}\n@media(max-width:700px){:host .kh-activity-category .card-head{font-size:27px}:host .kh-activity-members .kh-ref-person{font-size:18px}}\n\n/* Kismet Harbor coastal register / families / residences / noticeboard */\n:host .kh-registry-intro,:host .kh-notice-intro{font-size:14px;color:var(--ink);margin:6px 0 19px;max-width:780px}\n:host .yearbook-school{margin:26px 0 62px}\n:host .yearbook-school-heading{font-size:clamp(31px,3.6vw,48px);color:var(--maroon);border-bottom:1px solid var(--rust);padding-bottom:12px;margin:0}\n:host .yearbook-toc{display:flex;gap:12px;flex-wrap:wrap;align-items:flex-start;margin:18px 0 21px}\n:host .kh-decade{background:var(--paper);border:1px solid var(--rose);border-radius:11px;padding:0;overflow:hidden;min-width:118px}\n:host .kh-decade summary{list-style:none;cursor:pointer;padding:9px 14px;color:var(--maroon);font:700 13px Karla,Arial,sans-serif}\n:host .kh-decade summary::-webkit-details-marker{display:none}\n:host .kh-decade[open] summary{background:var(--cream)}\n:host .kh-year-links{display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px 11px}\n:host .kh-year-links button{cursor:pointer;background:transparent;color:var(--maroon);border:1px solid var(--line);border-radius:6px;padding:6px 10px;font:700 12px Karla,Arial,sans-serif}\n:host .kh-year-links button:hover,:host .kh-year-links button:focus-visible{background:var(--maroon);color:white}\n:host .yearbook-year{scroll-margin-top:20px;grid-template-columns:minmax(120px,190px) minmax(0,1fr);gap:24px;margin:13px 0;padding:23px 22px;border:1px solid var(--line);border-left:4px solid var(--rose);background:var(--paper);border-radius:12px}\n:host .yearbook-year-number{font:400 clamp(43px,5vw,69px)/1 'DM Serif Display',Georgia,serif;color:var(--maroon)}\n:host .yearbook-people{grid-template-columns:repeat(3,minmax(0,1fr));column-gap:20px;row-gap:2px}\n:host .yearbook-person{padding:9px 0;border-bottom:1px solid var(--line);font-size:13px;min-width:0;overflow-wrap:anywhere}\n:host .yearbook-person a{color:var(--maroon)}\n:host .kh-degree{font:italic 12px/1.5 Georgia,serif;color:var(--rust);margin-top:2px}\n:host .kh-relationship-section{margin:29px 0 44px}\n:host .kh-relationship-section>.group-title{font-size:clamp(30px,3.4vw,43px);color:var(--maroon);border-bottom:1px solid var(--rust);padding-bottom:10px;margin-bottom:20px}\n:host .kh-relationship-category{margin:24px 0 13px;font:400 clamp(22px,2.4vw,30px) 'DM Serif Display',Georgia,serif;color:var(--maroon);text-transform:lowercase}\n:host .kh-family-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:15px}\n:host .kh-family-card{min-width:0;background:var(--paper);border:1px solid var(--rose);border-radius:12px;padding:19px 19px 16px;display:flex;flex-direction:column;gap:12px}\n:host .kh-family-content{font-size:14px;line-height:1.7;white-space:pre-line;overflow-wrap:anywhere;flex:1}\n:host .kh-open-slots{display:inline-flex;align-self:flex-start;align-items:center;gap:6px;border:1px solid var(--rust);color:var(--maroon);font-size:11px;font-weight:700;border-radius:20px;padding:4px 10px;background:var(--cream)}\n:host .kh-open-slots:before{content:'';width:6px;height:6px;border-radius:50%;background:var(--rust)}\n:host .kh-living-neighborhood{margin:26px 0 46px}\n:host .kh-living-neighborhood>.group-title{font-size:clamp(30px,3.5vw,45px);border-bottom:1px solid var(--rust);color:var(--maroon);margin-bottom:21px;padding-bottom:11px}\n:host .kh-living-neighborhood .housing-section.prominent>.subgroup-title,:host .kh-living-neighborhood .housing-section.standard>.subgroup-title{font:400 clamp(22px,2.5vw,32px) 'DM Serif Display',Georgia,serif;text-transform:lowercase;color:var(--maroon);border-bottom:1px solid var(--line)}\n:host .kh-living-neighborhood .housing-category-title{font:400 clamp(25px,2.7vw,34px) 'DM Serif Display',Georgia,serif;text-transform:lowercase;color:var(--maroon);margin-bottom:12px}\n:host .kh-living-neighborhood .tile-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}\n:host .kh-living-neighborhood .housing-tile{background:var(--paper);border:1px solid var(--rose);border-radius:11px;padding:16px 17px;min-height:0}\n:host .kh-living-neighborhood .housing-name{font:400 23px/1.22 'DM Serif Display',Georgia,serif;color:var(--maroon);overflow-wrap:anywhere}\n:host .kh-living-neighborhood .housing-detail{font-size:13px;color:var(--ink);line-height:1.6;white-space:pre-line;border-top:1px solid var(--line);padding-top:10px;margin-top:10px}\n:host .kh-living-neighborhood .housing-availability{display:inline-block;margin:10px 7px 0 0}\n:host .kh-notice-header h2{font:400 clamp(27px,3vw,39px)/1.15 'DM Serif Display',Georgia,serif;color:var(--maroon);margin:2px 0 8px}\n:host .kh-notice-tabs .tab{border:1px solid var(--rose);border-radius:22px;background:var(--paper);color:var(--maroon);font-size:12px;padding:8px 14px}\n:host .kh-notice-tabs .tab.selected,:host .kh-notice-tabs .tab:hover{background:var(--maroon);color:#fff}\n:host .kh-wanted-group>.group-title{font-size:clamp(24px,2.8vw,34px);color:var(--maroon);border-bottom:1px solid var(--line);margin-bottom:16px}\n:host .kh-wanted-group .plot-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}\n:host .kh-notice-card{border:1px solid var(--rose);background:var(--paper);border-radius:12px;padding:18px 19px;display:flex;flex-direction:column;gap:10px;min-width:0}\n:host .kh-notice-card .eyebrow{color:var(--rust);font-size:10px;letter-spacing:.13em}\n:host .kh-notice-card h3{font:400 25px/1.2 'DM Serif Display',Georgia,serif;color:var(--maroon);text-transform:lowercase;margin:0;overflow-wrap:anywhere}\n:host .kh-notice-card .meta{border-top:1px solid var(--line);padding-top:9px;color:var(--ink);font-size:12px;line-height:1.5}\n:host .kh-notice-card .meta strong{color:var(--rust);font-size:10px;letter-spacing:.08em;text-transform:uppercase;display:block;margin-bottom:2px}\n:host .kh-notice-card .plot-link{margin-top:auto;background:var(--cream);border-radius:7px;color:var(--maroon);font-size:12px;padding:9px 11px}\n:host .kh-taken-archive{margin:32px 0 0;border:1px solid var(--rose);border-radius:12px;background:var(--paper);overflow:hidden}\n:host .kh-taken-archive>summary{cursor:pointer;list-style:none;display:flex;justify-content:space-between;align-items:center;gap:12px;padding:17px 20px;color:var(--maroon);font:400 24px 'DM Serif Display',Georgia,serif}\n:host .kh-taken-archive>summary::-webkit-details-marker{display:none}\n:host .kh-taken-archive>summary:after{content:'+';font:700 23px Karla,Arial,sans-serif}\n:host .kh-taken-archive[open]>summary:after{content:'−'}\n:host .kh-taken-archive .kh-archive-body{padding:0 17px 18px}\n:host .kh-taken-archive .kh-notice-card{opacity:.8}\n:host .kh-empty-section{color:var(--ink);font-size:13px;padding:14px 0}\n@media(max-width:1099px){:host .yearbook-people,:host .kh-family-grid,:host .kh-living-neighborhood .tile-grid,:host .kh-wanted-group .plot-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n@media(max-width:739px){:host .yearbook-year{grid-template-columns:1fr;gap:12px;padding:17px 16px}:host .yearbook-people,:host .kh-family-grid,:host .kh-living-neighborhood .tile-grid,:host .kh-wanted-group .plot-grid{grid-template-columns:1fr}:host .yearbook-toc{gap:8px}:host .kh-decade{min-width:0}:host .kh-family-card{padding:16px}:host .kh-notice-card h3{font-size:26px}}\n\n/* Kismet Harbor Admin • Directory refinements v10 — applies to every public page */\n:host .kh-activity-members{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:0 18px!important;margin:5px 0 0!important;padding:0!important;list-style:none!important}\n:host .kh-activity-members li{min-width:0;display:flex!important;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:2px 8px;padding:8px 3px!important;border-bottom:1px solid var(--line);line-height:1.3}\n:host .kh-activity-members .kh-ref-person{font:400 17px/1.3 'DM Serif Display',Georgia,serif!important;color:var(--maroon)}\n:host .kh-activity-members .kh-ref-role{font:500 11px/1.35 Karla,Arial,sans-serif!important;color:var(--ink);margin-left:auto;text-align:right}\n:host .kh-activity-members .kh-ref-role:before{content:'— ';color:var(--rust)}\n:host .kh-activity-category .kh-ref-sectionhead{margin-top:16px;padding-bottom:7px;border-bottom:1px solid var(--rust)}\n/* Distinctive registry surfaces, not a generic grid */\n:host .kh-relationship-section{background:linear-gradient(180deg,var(--cream),transparent 125px);border-top:3px double var(--rust);padding:23px clamp(12px,2.4vw,25px) 28px;border-radius:12px}\n:host .kh-relationship-section>.group-title{font:400 clamp(36px,4vw,51px)/1.1 'DM Serif Display',Georgia,serif;text-transform:lowercase;letter-spacing:0;color:var(--maroon)}\n:host .kh-family-card{background:#fffaf6;border:1px solid var(--rose);border-top:4px solid var(--rust);box-shadow:0 3px 12px #4e2c1a0a;gap:8px}\n:host .kh-family-kicker,:host .kh-residence-kicker{font:700 9px/1.4 Karla,Arial,sans-serif;letter-spacing:.14em;color:var(--rust)}\n:host .kh-family-content{font-size:14px;line-height:1.72}\n:host .kh-living-neighborhood{background:linear-gradient(180deg,var(--cream),transparent 145px);border-top:3px double var(--rust);border-radius:12px;padding:22px clamp(12px,2.4vw,25px) 18px}\n:host .kh-living-neighborhood>.group-title{font:400 clamp(35px,4vw,50px)/1.1 'DM Serif Display',Georgia,serif;text-transform:lowercase;letter-spacing:0}\n:host .kh-living-neighborhood .housing-tile{background:#fffaf6;border-top:3px solid var(--rust);display:flex;flex-direction:column;gap:7px}\n:host .kh-living-neighborhood .housing-name{font-size:23px}\n:host .kh-notice-header{padding:20px clamp(15px,2.5vw,28px);border:1px solid var(--rose);border-left:5px solid var(--rust);background:var(--cream);border-radius:12px;margin-bottom:20px}\n:host .kh-notice-card{border-top:4px solid var(--rust);background:#fffaf6;box-shadow:0 3px 12px #4e2c1a0a}\n:host .kh-notice-card h3{font-size:clamp(22px,2.2vw,29px)}\n:host .kh-wanted-group{margin-top:25px}\n:host .yearbook-toc .kh-year-links button{touch-action:manipulation}\n@media(max-width:739px){:host .kh-activity-members{grid-template-columns:1fr!important}:host .kh-relationship-section,:host .kh-living-neighborhood{padding:16px 12px}}\n\n/* Taken Faceclaims — automatically driven by CHARACTERS; same editable theme palette. */\n:host .kh-fc-alphabet{margin:18px 0 28px;gap:6px}\n:host .kh-fc-alphabet .tab{min-width:35px;padding:7px 10px;text-align:center}\n:host .kh-fc-letter-section{scroll-margin-top:20px;margin:22px 0 35px}\n/* Leave room for the final letter headings to reach the top of Tumblr's viewport. */\n:host:has(.kh-fc-alphabet) #results{padding-bottom:950px}\n:host .kh-fc-letter{font:400 40px/1.15 'DM Serif Display',Georgia,serif;color:var(--maroon);padding-bottom:9px;margin:0 0 13px;border-bottom:1px solid var(--rust)}\n:host .kh-fc-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px 17px}\n:host .kh-fc-entry{background:var(--paper);border:1px solid var(--rose);border-left:3px solid var(--rust);border-radius:8px;padding:10px 15px;min-width:0}\n:host .kh-fc-face{font:400 23px/1.25 'DM Serif Display',Georgia,serif;color:var(--maroon);overflow-wrap:anywhere}\n:host .kh-fc-character{font-size:13px;margin-top:4px;color:var(--ink);overflow-wrap:anywhere}\n:host .kh-fc-using{font-size:10px;text-transform:uppercase;letter-spacing:.1em;color:var(--rust);font-weight:700;margin-right:5px}\n:host .kh-fc-character a{color:var(--rust);font-weight:700}\n:host .kh-fc-retired{font-size:10px;border:1px solid var(--line);border-radius:5px;background:var(--cream);padding:1px 6px;color:var(--maroon);margin-left:5px}\n@media(max-width:739px){:host .kh-fc-list{grid-template-columns:1fr}}\n\n:host{display:block;width:100%;font-family:Karla,Arial,sans-serif;min-height:300px} :host(.embedded) .kh-hero{display:block} :host(.embedded) main{max-width:1240px;margin:auto} :host(.embedded) nav#nav{display:none!important} :host(.embedded) header{display:none!important} :host .yearbook-year, :host .kh-fc-letter-section, :host .month-box, :host .kh-activity-category{scroll-margin-top:16px}\n";
const BODY_HTML="\n<header><h1>KISMET HARBOR</h1><p>Town directory · Updated from the admin spreadsheet</p></header>\n<nav id=\"nav\"></nav><section class=\"kh-hero\" id=\"kh-hero\"><div class=\"kh-hero-inner\"><div class=\"kh-hero-kicker\" id=\"kh-hero-kicker\"></div><h1 class=\"kh-hero-title\" id=\"kh-hero-title\"></h1><p class=\"kh-hero-description\" id=\"kh-hero-description\"></p></div></section><main><div id=\"kh-page-intro\" class=\"kh-page-intro\"></div><div class=\"toolbar\"><input id=\"search\" type=\"search\" placeholder=\"Search this page…\"><select id=\"filter\"><option value=\"\">All</option></select><span id=\"count\" class=\"count\"></span></div><h2 class=\"section\" id=\"heading\"></h2><div id=\"results\" class=\"empty\">Loading town information…</div><div class=\"footer\">Published updates appear automatically after the next scheduled refresh. Drafts and unpublished records are excluded.</div></main>\n\n<div id=\"kh-page-config\" hidden data-page=\"<?= startPage ?>\" data-character=\"<?= startCharacter ?>\" data-url=\"<?= siteUrl ?>\" data-live=\"<?= liveEmbed ? '1' : '0' ?>\"></div>\n";
const khStyle=document.createElement('style');khStyle.textContent=CSS_TEXT;
// Characters and Retired Archive only: stable fact columns on three-across cards.
// This is deliberately scoped to these pages; all other directory styling is unchanged.
if(khPage==='characters'||khPage==='retired'){
  khStyle.textContent+=String.raw`

:host .kh-reference-grid .kh-ref-main{min-width:0;}
:host .kh-reference-grid .kh-ref-title,
:host .kh-reference-grid .kh-ref-title a{overflow-wrap:anywhere;word-break:normal;}
:host .kh-reference-grid .kh-ref-fact{
  display:grid;
  grid-template-columns:108px minmax(0,1fr);
  column-gap:9px;
  align-items:start;
}
:host .kh-reference-grid .kh-ref-label{
  min-width:0;
  white-space:normal;
  overflow-wrap:anywhere;
  line-height:1.35;
}
:host .kh-reference-grid .kh-ref-value{
  display:block;
  min-width:0;
  overflow-wrap:anywhere;
  line-height:1.4;
}
@media(max-width:739px){
  :host .kh-reference-grid .kh-ref-fact{grid-template-columns:100px minmax(0,1fr);column-gap:8px;}
}
@media(max-width:400px){
  :host .kh-reference-grid .kh-ref-fact{grid-template-columns:88px minmax(0,1fr);column-gap:7px;}
  :host .kh-reference-grid .kh-ref-label{font-size:10px;letter-spacing:0;}
}
`;
}
if(khPage==='wanted')khStyle.textContent+=String.raw`
.wc-board{display:grid;grid-template-columns:220px minmax(0,1fr);gap:28px;max-width:1050px;margin:0 auto;text-align:left;color:var(--ink);text-transform:lowercase;font:400 14px/1.5 Karla,Arial,sans-serif;align-items:start}.wc-board *{box-sizing:border-box}.wc-board button,.wc-board select,.wc-board input{font:inherit;color:inherit;text-transform:lowercase}.wc-board button{cursor:pointer}.wc-board button:focus-visible,.wc-board summary:focus-visible,.wc-board a:focus-visible{outline:2px solid var(--rust);outline-offset:3px}.wc-nav{position:sticky;top:18px;display:flex;flex-direction:column;gap:4px;background:var(--cream);border:1px solid var(--line);border-radius:10px;padding:14px}.wc-navlabel{color:var(--maroon);font-size:11px;letter-spacing:.08em;margin:0 8px 6px}.wc-nav button,.wc-overview button,.wc-browse button{display:flex;align-items:center;justify-content:space-between;gap:12px;text-align:left;border:0;border-radius:6px;padding:9px 10px;background:transparent;color:var(--maroon);font-weight:700}.wc-nav button[aria-pressed=true],.wc-nav button:hover{background:var(--maroon);color:white}.wc-num{font-variant-numeric:tabular-nums;flex:none;font-weight:500}.wc-rule{border-top:1px solid var(--line);margin:7px 0}.wc-main{min-width:0}.wc-tools{display:grid;gap:9px;margin-bottom:25px}.wc-tools input,.wc-tools select,.wc-tools button,.wc-empty button{border:1px solid var(--line);background:var(--paper);border-radius:7px;padding:10px 12px;min-width:0}.wc-toolrow{display:flex;gap:9px}.wc-toolrow select{flex:1}.wc-tools button,.wc-empty button{color:var(--maroon);font-weight:700}.wc-tools [hidden]{display:none!important}#wc-filters{display:grid;grid-template-columns:1fr 1fr;gap:12px;background:var(--cream);padding:14px;border-radius:8px}#wc-filters label{display:grid;gap:5px;color:var(--maroon);font-size:12px}.wc-main h2{font:400 30px/1.2 'DM Serif Display',Georgia,serif;color:var(--maroon);margin:0 0 14px;border-bottom:1px solid var(--line);padding-bottom:10px}.wc-main h2 small{font:400 12px Karla,Arial,sans-serif;margin-left:8px;color:var(--ink)}.wc-group{margin-bottom:28px}.wc-card{background:var(--paper);border:1px solid var(--line);border-radius:9px;margin:0 0 10px;overflow:hidden;scroll-margin-top:20px}.wc-card summary{display:block;list-style:none;cursor:pointer;padding:15px 18px}.wc-card summary::-webkit-details-marker{display:none}.wc-top{display:flex;gap:10px;align-items:center;min-height:28px}.wc-title{font:400 clamp(22px,2.2vw,28px)/1.15 'DM Serif Display',Georgia,serif;color:var(--maroon);flex:1;overflow-wrap:anywhere}.wc-new{font-size:10px;color:var(--rust);border:1px solid var(--line);border-radius:12px;padding:3px 7px;white-space:nowrap}.wc-chevron{width:8px;height:8px;border-right:2px solid var(--maroon);border-bottom:2px solid var(--maroon);transform:rotate(45deg);margin:0 3px 4px 5px;flex:none}.wc-card[open] .wc-chevron{transform:rotate(225deg);margin-bottom:0}.wc-who{display:block;margin:3px 0 12px;color:var(--ink);font-size:13px}.wc-status{display:flex;justify-content:space-between;gap:8px;font-size:12px;color:var(--maroon);font-variant-numeric:tabular-nums}.wc-status>span:last-child{text-align:right}.wc-track{display:block;height:5px;border-radius:6px;background:var(--cream);overflow:hidden;margin-top:6px}.wc-track>span{display:block;height:100%;background:var(--rust);border-radius:6px}.wc-striped{background:repeating-linear-gradient(125deg,var(--cream) 0 6px,var(--rose) 6px 9px)}.wc-details{border-top:1px solid var(--line);margin:0 18px;padding:14px 0 17px}.wc-facts{display:grid;grid-template-columns:1fr 1fr;gap:13px 20px;overflow-wrap:anywhere}.wc-details small{display:block;color:var(--maroon);font-size:11px;letter-spacing:.06em;margin-bottom:3px}.wc-preview{border-top:1px solid var(--line);margin-top:14px;padding-top:12px}.wc-preview p{white-space:pre-wrap;margin:5px 0;overflow-wrap:anywhere}.wc-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:15px}.wc-links a{background:var(--cream);border-radius:6px;padding:9px 12px;color:var(--maroon);font-weight:700;text-decoration:none}.wc-overview{display:grid;grid-template-columns:1fr 1fr;gap:10px}.wc-overview button,.wc-browse button{border:1px solid var(--line);background:var(--paper);padding:16px}.wc-browse{margin-top:12px}.wc-browse button{width:100%}.wc-empty{padding:25px;text-align:center}.wc-empty button{margin-top:12px}.wc-intro{margin:0 0 20px}.wc-board a{color:var(--maroon)}
@media(max-width:739px){.wc-board{grid-template-columns:minmax(0,1fr);gap:15px}.wc-nav{position:static;flex-direction:row;overflow-x:auto;white-space:nowrap;gap:5px;padding:8px;max-width:100%}.wc-nav button{flex:none}.wc-navlabel,.wc-rule{display:none}.wc-card summary{padding:13px}.wc-details{margin:0 13px}.wc-main h2{font-size:27px}.wc-new{font-size:9px}.wc-overview{gap:6px}.wc-overview button{padding:10px}.wc-facts{gap:10px}.wc-title{font-size:23px}}@media(max-width:400px){#wc-filters{grid-template-columns:1fr}.wc-top{flex-wrap:wrap}.wc-title{min-width:55%}.wc-status{font-size:11px}}

:host .kh-hero-kicker,:host .kh-hero-description{text-transform:lowercase}

/* connection board refinement — seasonal palette only */
.wc-board{grid-template-columns:185px minmax(0,1fr);gap:23px;max-width:1040px}
.wc-nav{padding:10px;gap:2px}.wc-nav button{padding:7px 8px;font-size:12px;gap:6px}.wc-navlabel{margin:2px 5px 5px}.wc-rule{margin:5px 0}
.wc-tools{display:flex;flex-wrap:wrap;align-items:center;gap:7px;margin-bottom:17px}.wc-tools>input{flex:1 1 230px;width:100%}.wc-toolrow{flex:1 1 250px;gap:7px}.wc-tools input,.wc-tools select,.wc-tools button{padding:7px 10px;font-size:12px}.wc-tools #wc-filters{flex:1 0 100%}.wc-tools.wc-home-tools .wc-toolrow{display:none}.wc-tools.wc-home-tools #wc-filters{display:none!important}
.wc-card,.wc-overview button,.wc-browse button{background:color-mix(in srgb,var(--paper) 78%,var(--cream) 22%)}.wc-card{margin-bottom:8px}.wc-card summary{padding:11px 14px}.wc-top{min-height:23px}.wc-title{font-size:clamp(20px,2vw,25px)}.wc-who{margin:2px 0 8px;font-size:12px}.wc-status{font-size:11px}.wc-details{margin:0 14px;padding:10px 0 12px}.wc-facts{gap:9px 16px;font-size:13px}.wc-preview{margin-top:10px;padding-top:9px}.wc-links{margin-top:10px;align-items:center}.wc-links a{padding:7px 10px;font-size:12px}.wc-links a.wc-share{background:transparent;font-weight:500;font-size:11px;text-decoration:underline}.wc-main h2{font-size:27px;margin-bottom:12px}.wc-group{margin-bottom:22px}
.wc-welcome{background:var(--maroon);color:white;border-radius:9px;padding:24px 26px;margin-bottom:15px}.wc-welcome small{font-size:10px;letter-spacing:.12em;color:inherit}.wc-welcome h2{font-size:clamp(28px,3.6vw,42px);color:inherit;border:0;margin:7px 0;padding:0}.wc-welcome p{font-size:13px;line-height:1.65;margin:0;max-width:540px}.wc-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:7px 0 17px;margin-bottom:19px;border-bottom:1px solid var(--line);text-align:center}.wc-stats div+div{border-left:1px solid var(--line)}.wc-stats strong{display:block;font:400 29px/1.2 'DM Serif Display',Georgia,serif;color:var(--maroon)}.wc-stats span{font-size:11px;color:var(--ink)}.wc-overview button{align-items:center;padding:13px 14px;min-height:76px}.wc-cat-copy{display:grid;gap:4px}.wc-cat-copy strong{font:400 21px/1.15 'DM Serif Display',Georgia,serif}.wc-cat-copy small{font:400 11px/1.4 Karla,Arial,sans-serif;color:var(--ink)}.wc-cat-arrow{font-size:18px;font-weight:400;flex:none}.wc-browse button{padding:11px 14px}.wc-overview button:hover,.wc-browse button:hover{border-color:var(--maroon);background:var(--cream)}
@media(max-width:739px){.wc-board{grid-template-columns:minmax(0,1fr);gap:13px}.wc-nav{padding:7px;gap:4px}.wc-nav button{padding:7px 9px}.wc-welcome{padding:18px}.wc-card summary{padding:11px 12px}.wc-details{margin:0 12px}.wc-overview button{padding:10px;min-height:75px}.wc-cat-copy strong{font-size:19px}.wc-tools>input{flex-basis:100%}}
@media(max-width:400px){.wc-overview{grid-template-columns:1fr}.wc-stats span{font-size:10px}}

:host .kh-hero{display:none!important}
`;
if(khPage==='relationships')khStyle.textContent+=String.raw` .kh-relationship-section .kh-family-card{padding:12px 15px;gap:6px;border-top-width:2px;box-shadow:none;text-transform:lowercase}.kh-relationship-section .kh-family-content{line-height:1.55;font-size:14px}.kh-relationship-section .kh-rel-person{display:inline;font-weight:400;}.kh-relationship-section .kh-rel-person .badge{margin-left:2px;text-transform:lowercase;white-space:nowrap}.kh-relationship-section .kh-rel-note{font-size:.92em;font-style:italic}.kh-relationship-section .kh-open-slots{padding:2px 8px;text-transform:lowercase}`;
khShadow.append(khStyle);
khStyle.textContent+='\n:host .kh-birthday-age{font-size:13px;font-style:italic;color:var(--maroon);margin-top:3px;}';
khStyle.textContent+=String.raw`
:host .kh-ooc-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
:host .kh-ooc-card{padding:18px;background:#fffaf6;border:1px solid var(--rose);border-top:4px solid var(--rust);border-radius:12px;min-width:0}
:host .kh-ooc-card h3{font:400 29px 'DM Serif Display',Georgia,serif;color:var(--maroon);margin:0}
:host .kh-ooc-role{font-size:11px;font-weight:700;color:var(--rust)}
:host .kh-ooc-meta{font-size:13px;color:var(--ink);margin:8px 0 12px}
:host .kh-ooc-card details{border-top:1px solid var(--line);padding-top:10px}
:host .kh-ooc-card summary{cursor:pointer;font-weight:700;color:var(--maroon)}
:host .kh-ooc-card ul{padding:0;list-style:none}
:host .kh-ooc-card li{display:flex;justify-content:space-between;gap:9px;border-bottom:1px solid var(--line);padding:8px 0;font-size:13px}
:host .kh-ooc-card li span:last-child{color:var(--rust);text-align:right}
:host .kh-calendar-jump{display:flex;flex-wrap:wrap;gap:8px;margin:15px 0 24px}
:host .kh-calendar-jump a{font-size:12px;font-weight:700;color:var(--maroon);background:var(--cream);border:1px solid var(--line);padding:8px 12px;text-decoration:none;border-radius:5px}
:host .kh-calendar-day{margin:23px 0 40px;scroll-margin-top:20px}
:host .kh-calendar-day h3{font:400 34px 'DM Serif Display',Georgia,serif;color:var(--maroon);border-bottom:1px solid var(--rust);padding-bottom:9px}
:host .kh-calendar-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:13px}
:host .kh-calendar-card{border:1px solid var(--rose);border-top:3px solid var(--rust);border-radius:9px;padding:16px;background:#fffaf6}
:host .kh-calendar-card h4{font:400 23px 'DM Serif Display',Georgia,serif;color:var(--maroon);margin:0 0 8px}
:host .kh-calendar-time{font-weight:800;color:var(--rust)}
:host .kh-calendar-meta{font-size:13px;line-height:1.5;margin:5px 0}
:host .kh-calendar-flex{background:var(--cream);padding:14px;border-radius:12px}
@media(max-width:960px){:host .kh-ooc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:680px){:host .kh-ooc-grid,:host .kh-calendar-grid{grid-template-columns:1fr}}
`;
const khBody=document.createElement('div');khBody.innerHTML=BODY_HTML;khShadow.append(khBody);

khRoot.classList.add('coastal-directory');
khRoot.dataset.build='20261217-retirement-v1';
const initialPage=khPage;
const initialCharacter=new URL(location.href).searchParams.get('character')||'';
const siteUrl='';
const liveEmbed=false;
const labels={ooc:'OOC Directory',calendar:'Community Calendar',characters:'Characters',retired:'Retired Archive',takenfcs:'Taken Faceclaims',npcs:'NPCs',locations:'Locations',activities:'Activities',alumni:'Yearbook',relationships:'Relationships',living:'Living Situations',wanted:'Wanted Connections',anniversaries:'Birthdays & Anniversaries'};
const heroText={
  ooc:['COMMUNITY / BEHIND THE CHARACTERS','meet the writers.','get to know the people bringing kismet harbor to life.'],
  calendar:['COMMUNITY / WEEKLY SCHEDULE','the community calendar.','Recurring meetings, clubs, and gatherings around Kismet Harbor.'],
 characters:['COMMUNITY / THE RESIDENTS','Meet the residents.','Get to know the people who call Kismet Harbor home.'],
 retired:['COMMUNITY / FORMER RESIDENTS','The retired archive.','The stories and people who have shaped Kismet Harbor.'],
  takenfcs:['COMMUNITY / FACECLAIM DIRECTORY','Taken faceclaims.','Browse the faces currently in use across Kismet Harbor, including retired characters.'],
 npcs:['COMMUNITY / FAMILIAR FACES','Around town.','Meet the supporting characters and familiar faces of Kismet Harbor.'],
 locations:['EXPLORE / AROUND TOWN','Find your place.','Discover businesses, favorite spots, and places to gather across Kismet Harbor.'],
 activities:['COMMUNITY / CLUBS & GROUPS','Find your people.','From creative circles to outdoor adventures, explore the clubs, gatherings, and community groups that bring Kismet Harbor together.'],
 alumni:['COMMUNITY / SCHOOLS & ALUMNI','The yearbook.','Explore the graduates of Kismet Harbor High School and Chapman University.'],
 relationships:['COMMUNITY / RELATIONSHIPS','Connected lives.','Explore the relationships and family ties throughout Kismet Harbor.'],
 living:['COMMUNITY / WHERE WE LIVE','Make yourself at home.','Explore Kismet Harbor neighborhoods, apartments, and residences.'],
 wanted:['kismet harbor','the connection board.','every resident has a story, and some are still waiting to be told. find the connection that becomes part of your next chapter.'],
 anniversaries:['COMMUNITY / CELEBRATIONS','Mark your calendar.','Birthdays, anniversaries, and moments worth celebrating together.']
};
function updateHero(){const v=heroText[page]||heroText.characters;
 khShadow.getElementById('kh-hero-kicker').textContent=v[0];
 khShadow.getElementById('kh-hero-title').textContent=v[1];
 khShadow.getElementById('kh-hero-description').textContent=v[2];
 const intro=khShadow.getElementById('kh-page-intro');
 if(page==='activities')intro.innerHTML='<div class="kh-page-kicker">KISMET HARBOR / ACTIVITIES</div><h2>Community Activities</h2><p>Browse groups, schedules, and participating characters.</p>';
 else intro.innerHTML='';
 khShadow.getElementById('heading').classList.toggle('kh-activities-heading',page==='activities');
}
function renderActivityDirectory(rows){
 const grouped=groupBy(rows,'Category');
 const names=['Arts & Creativity','Books & Entertainment','Community & Volunteering','Family & Youth','Sports & Outdoors','Support & Wellness'];
 const categories=[...names.filter(n=>grouped[n]),...Object.keys(grouped).filter(n=>!names.includes(n))];
 const toc='<div class="tabs kh-activity-toc">'+categories.map((c,i)=>'<a class="tab" href="#activity-category-'+i+'">'+h(c)+'</a>').join('')+'</div>';
 return toc+categories.map((c,i)=>'<section class="section-group kh-activity-category" id="activity-category-'+i+'"><h3 class="group-title">'+h(c)+'</h3><div class="grid">'+grouped[c].map(a=>{
 const ms=(D.members||[]).filter(m=>m['Activity ID']===a['Activity ID']);
 return card(h(a['Activity Name']),line('Schedule',a['Schedule Display'])+line('Location',a.Location)+line('Season',a.Season)+(a.Description?'<div class="kh-activity-description">'+h(a.Description)+'</div>':'')+(ms.length?'<div class="kh-ref-sectionhead">Members & volunteers</div>'+activityMembers(ms):''));
 }).join('')+'</div></section>').join('');
}
const $=id=>khShadow.getElementById(id),h=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pageAliases={yearbook:'alumni',birthdays:'anniversaries'};let D=null,page=labels[pageAliases[initialPage]||initialPage]?(pageAliases[initialPage]||initialPage):'characters',chosenCharacter=initialCharacter,activeSub='',activeMonth=0;
function badge(v){const s=String(v||'').trim();if(!s||/^(active|living|occupied|published)$/i.test(s))return '';const cls=/deceased/i.test(s)?'dead':/npc/i.test(s)?'npc':/open|available/i.test(s)?'open':'';return '<span class="badge '+cls+'">'+h(s)+'</span>';}
function link(url,label){return /^https?:\/\//i.test(String(url||''))?'<a href="'+h(url)+'" rel="noopener noreferrer" target="_blank">'+h(label)+'</a>':'';}
function direct(p,id){const routes={ooc:'/ooc',calendar:'/calendar',characters:'/characters',retired:'/retired',takenfcs:'/takenfcs',npcs:'/npcs',locations:'/locations',activities:'/activities',alumni:'/yearbook',relationships:'/relationships',living:'/living-situations',wanted:'/wanted-connections',anniversaries:'/anniversaries'};const origin='https://kismetharbor.tumblr.com';return origin+(routes[p]||'/characters')+(id?'?character='+encodeURIComponent(id):'');}
function card(title,content,photo){return '<article class="card">'+(photo||'')+'<div class="card-head">'+title+'</div><div class="card-body">'+content+'</div></article>';}
function line(t,v){return v?'<p><strong>'+h(t)+':</strong> '+h(v)+'</p>':'';}
function normalize(s){return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();}
function personBadge(name){const s=D.statusByName&&D.statusByName[normalize(name)];return s?badge(s.type):'';}
function taggedText(source){let out=h(source||'');const entries=Object.values(D.statusByName||{}).filter(v=>v.name&&v.type&&!/^(active|living)$/i.test(v.type)).sort((a,b)=>b.name.length-a.name.length);const used=new Set();entries.forEach(v=>{const key=normalize(v.name);if(used.has(key))return;used.add(key);const term=h(v.name).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');try{out=out.replace(new RegExp('(^|[^a-z0-9])('+term+')(?=$|[^a-z0-9])','gi'),(full,pre,match)=>pre+match+' '+badge(v.type));}catch(e){}});return out;}
function photo(url,alt,cls){let u=String(url||'').trim();if(!/^https?:\/\//i.test(u))return '';const match=u.match(/(?:drive\.google\.com\/file\/d\/|[?&]id=)([A-Za-z0-9_-]{20,})/);if(match)u='https://drive.google.com/thumbnail?id='+match[1]+'&sz=w1200';return '<img class="'+h(cls)+'" src="'+h(u)+'" alt="'+h(alt)+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display=\'none\'">';}
function ageFrom(value){const x=String(value||'').trim();let y,m,d;if(/^\d{4}-\d\d-\d\d/.test(x)){[y,m,d]=x.slice(0,10).split('-').map(Number);}else{const dt=new Date(x);if(Number.isNaN(dt.getTime()))return null;y=dt.getUTCFullYear();m=dt.getUTCMonth()+1;d=dt.getUTCDate();}if(!y||y<1850||m<1||m>12||d<1||d>31)return null;const n=new Date(),yy=n.getFullYear(),mm=n.getMonth()+1,dd=n.getDate();const age=yy-y-(mm<m||(mm===m&&dd<d)?1:0);return age>=0&&age<150?age:null;}
function parseBirthday(raw){
 const x=String(raw||'').trim();
 let m,d,y=null;
 let match=x.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:T.*)?$/);
 if(match){y=Number(match[1]);m=Number(match[2]);d=Number(match[3]);}
 else if((match=x.match(/^(\d{1,2})[/-](\d{1,2})(?:[/-](\d{4}))?$/))){m=Number(match[1]);d=Number(match[2]);y=match[3]?Number(match[3]):null;}
 else {if(!/\b\d{4}\b/.test(x))return null;const dt=new Date(x);if(Number.isNaN(dt.getTime()))return null;y=dt.getUTCFullYear();m=dt.getUTCMonth()+1;d=dt.getUTCDate();}
 if(m<1||m>12||d<1||d>new Date(y||2024,m,0).getDate())return null;
 return {m,d,y};
}
function khRefFact(label,value){return value===undefined||value===null||String(value).trim()===''?'':'<div class="kh-ref-fact"><span class="kh-ref-label">'+h(label)+'</span><span class="kh-ref-value">'+h(value)+'</span></div>';}
function khRefPicture(url,name){return photo(url,name,'kh-ref-photo')||'<div class="kh-ref-photo-empty">No image</div>';}
function khRefPeople(rows){return '<ul class="kh-ref-people">'+rows.map(x=>'<li><span class="kh-ref-person">'+h(x.person)+personBadge(x.person)+'</span><span class="kh-ref-role">'+h(x['Role / Job Title']||'Staff')+'</span></li>').join('')+'</ul>';}
function personCard(c){
 const section=khArchiveStatus(c.Status)?'retired':'characters';
 const url=direct(section,c['Character ID']);const age=ageFrom(c['Date of Birth']);
 let facts=khRefFact('faceclaim',c.Faceclaim)+khRefFact('age',age===null?'':age)+khRefFact('pronouns',c.Pronouns)+khRefFact('neighborhood',c.Neighborhood)+khRefFact('occupation',c['Occupation (for jobs NOT listed on locations page)'])+khRefFact('in town',c['Time in Kismet Harbor']);
 let more=c['Custom Blurb']?'<div class="kh-ref-description">'+(c['__rich_Custom Blurb']||h(c['Custom Blurb']))+'</div>':'';
 let links='<div class="kh-ref-links">'+link(c['Blog URL'],'Blog')+link(c['Introduction URL'],'Biography')+'</div>';
 return '<article class="kh-ref-card"><div class="kh-ref-top">'+khRefPicture(c['Portrait URL'],c.Name)+'<div class="kh-ref-main"><div class="kh-ref-titleline"><h3 class="kh-ref-title"><a href="'+h(url)+'">'+h(c.Name)+'</a></h3>'+(khArchiveStatus(c.Status)?'<span>'+khArchiveBadges(c.Status)+'</span>':'')+'</div><div class="kh-ref-facts">'+facts+'</div></div></div>'+more+links+'</article>';
}
function khLocationCard(l){
 const owners=(l.staff||[]).filter(x=>/^owner$/i.test(x['Position Type']||''));
 const employees=(l.staff||[]).filter(x=>!/^owner$/i.test(x['Position Type']||''));
 employees.sort((a,b)=>String(a.person).localeCompare(String(b.person),undefined,{sensitivity:'base'}));
 const owner=owners.length?owners.map(o=>o.person).join(', '):/^open$/i.test(l['Owner Slots']||'')?'open':'Not listed';
 const facts=khRefFact('owner',owner)+khRefFact('location',l.Neighborhood||l.Location)+khRefFact('opened',l['Year Opened']);
 const employeesHtml=employees.length?'<div class="kh-ref-sectionhead">Employees</div>'+khRefPeople(employees):'';
 const hires=l.hires&&l.hires.length?'<div class="kh-ref-extra"><strong>Now hiring:</strong> '+l.hires.map(h).join(', ')+'</div>':'';
 const services=l['Rental / Services']?'<div class="kh-ref-extra"><strong>Rental / services:</strong> '+h(l['Rental / Services'])+'</div>':'';
 return '<article class="kh-ref-card"><div class="kh-ref-top">'+khRefPicture(l['Photo URL'],l.Name)+'<div class="kh-ref-main"><div class="kh-ref-titleline"><h3 class="kh-ref-title">'+h(l.Name)+'</h3>'+(l.Status?'<span class="kh-ref-status">'+h(l.Status)+'</span>':'')+'</div><div class="kh-ref-facts">'+facts+'</div></div></div>'+(l.Description?'<div class="kh-ref-description">'+(l['__rich_Description']||h(l.Description))+'</div>':'')+employeesHtml+hires+services+'</article>';
}

function staffList(staff){return '<ul class="people-list">'+staff.map(x=>'<li>'+h(x.person)+personBadge(x.person)+(x['Role / Job Title']?' — '+h(x['Role / Job Title']):'')+'</li>').join('')+'</ul>';}
function activityMembers(members){const sorted=members.slice().sort((a,b)=>String(a.person).localeCompare(String(b.person)));return '<ul class="kh-ref-people kh-activity-members">'+sorted.map(m=>'<li><span class="kh-ref-person">'+h(m.person)+personBadge(m.person)+'</span><span class="kh-ref-role">'+h(m.Role||'Member')+'</span></li>').join('')+'</ul>';}
function khSortByName(rows,key){return rows.slice().sort((a,b)=>String(a[key]||'').localeCompare(String(b[key]||''),undefined,{sensitivity:'base',numeric:true})||String(a['Character ID']||'').localeCompare(String(b['Character ID']||'')));}
function khPublicCharacter(c){return /^(?:published)?$/i.test(String(c.Published||'').trim());}
function khArchiveStatus(s){const parts=String(s||'').trim().toLowerCase().split(/\s*[,;]\s*/);return parts.every(x=>['npc','retired','deceased'].includes(x));}
function khArchiveBadges(s){return ['npc','retired','deceased'].filter(x=>String(s||'').toLowerCase().split(/\s*[,;]\s*/).includes(x)).map(badge).join(' ');}
// Both feed formats are supported: the standalone v1 Taken FC feed uses
// lowercase keys; the directory v2 feed uses spreadsheet-style keys.
// A faceclaim being 'taken' is not the character's Status; Status remains
// Active, Retired or Deceased in the approved public feed.
function khTakenFaceclaims(){
 const source=Array.isArray(D && D.characters)?D.characters:[];
 const normalized=source.map(c=>({
   ...c,
   'Faceclaim':String(c.Faceclaim||c.faceclaim||'').trim(),
   'Name':String(c.Name||c.name||'').trim(),
   'Character ID':String(c['Character ID']||c.id||'').trim(),
   'Status':String(c.Status||c.status||'').trim(),
   'Published':String(c.Published||'Published').trim()
 }));
 const linked=normalized.filter(c=>khPublicCharacter(c)&&(/^active$/i.test(c.Status)||khArchiveStatus(c.Status))&&c.Faceclaim&&c.Name);
 const seen=new Set(),independent=[];
 (D.retiredFaceclaims||[]).forEach(r=>{const face=String(r.Faceclaim||'').trim(),key=normalize(face);if(!key||seen.has(key))return;seen.add(key);independent.push({Faceclaim:face,Status:'retired faceclaim',independent:true});});
 // Independent retirement is authoritative if a conflicting assignment slips through; audit flags it.
 return khSortByName(linked.filter(c=>!seen.has(normalize(c.Faceclaim))).concat(independent),'Faceclaim');
}
function items(){switch(page){case 'ooc':return D.writers||[];case 'calendar':return D.sessions||[];case 'characters':return khSortByName(D.characters.filter(c=>khPublicCharacter(c)&&/^active$/i.test(c.Status)),'Name');case 'retired':return khSortByName(D.characters.filter(c=>khPublicCharacter(c)&&khArchiveStatus(c.Status)),'Name');case 'takenfcs':return khTakenFaceclaims();case 'npcs':return D.npcs;case 'locations':return D.locations;case 'activities':return D.activities;case 'alumni':return D.alumni;case 'relationships':return D.relationships;case 'living':return D.living;case 'wanted':return D.wanted;case 'anniversaries':return (D.anniversaries||[]).concat(D.birthdays||[]);default:return [];}}
function facetOf(r){switch(page){case 'ooc':return r.role||'';case 'calendar':return ''; case 'takenfcs':return r.independent?'retired faceclaim':khArchiveStatus(r.Status)?'retired character':'active character';case 'characters':case 'retired':case 'npcs':return r.Status;case 'locations':case 'living':return r.Neighborhood;case 'activities':case 'wanted':return r.Category;case 'alumni':return r.School;case 'relationships':return r.Section;default:return '';}}
function sectionBlock(title,inside){return '<section class="section-group"><h3 class="group-title">'+h(title)+'</h3>'+inside+'</section>';}
function groupBy(rows,field){const out={};rows.forEach(r=>{const key=String(r[field]||'Other').trim()||'Other';(out[key]||(out[key]=[])).push(r);});return out;}
function khFaceclaimLetter(name){const first=String(name||'').trim().charAt(0).toUpperCase();return /^[A-Z]$/.test(first)?first:'#';}
function renderTakenFaceclaims(rows){
 const byLetter={};
 rows.forEach(c=>{const letter=khFaceclaimLetter(c.Faceclaim);(byLetter[letter]||(byLetter[letter]=[])).push(c);});
 const letters=Object.keys(byLetter).sort((a,b)=>a.localeCompare(b));
 if(!letters.length)return '<div class="empty">No taken faceclaims match your search.</div>';
 const nav='<div class="tabs kh-fc-alphabet" aria-label="Jump to faceclaim initial">'+letters.map(l=>'<button type="button" class="tab" data-jump="kh-fc-letter-'+h(l==='#'?'other':l)+'">'+h(l)+'</button>').join('')+'</div>';
 const body=letters.map(l=>'<section class="kh-fc-letter-section" id="kh-fc-letter-'+h(l==='#'?'other':l)+'"><h3 class="kh-fc-letter">'+h(l)+'</h3><div class="kh-fc-list">'+byLetter[l].map(c=>{
  if(c.independent)return '<article class="kh-fc-entry"><div class="kh-fc-face">'+h(c.Faceclaim)+'</div><div class="kh-fc-character"><span class="kh-fc-retired">retired faceclaim</span> · unavailable for use</div></article>';
  const profile=khArchiveStatus(c.Status)?'retired':'characters';
  const name=c.Name||c['Full Name']||'';
  const url=direct(profile,c['Character ID']);
  return '<article class="kh-fc-entry"><div class="kh-fc-face">'+h(c.Faceclaim)+'</div><div class="kh-fc-character"><span class="kh-fc-using">portrays</span> <a href="'+h(url)+'">'+h(name)+'</a>'+(khArchiveStatus(c.Status)?' '+khArchiveBadges(c.Status):'')+'</div></article>';
 }).join('')+'</div></section>').join('');
 return '<p class="kh-registry-intro">Faceclaims attached to published active and retired characters, and independently retired faceclaims, are unavailable for use. Shared character faceclaims are displayed individually.</p>'+nav+body;
}

function khRelationshipText(source,linked){
 const raw0=String(source||'');
 const global=D.statusByName||{}, lookup=Object.create(null), local=Object.create(null), conflicts=new Set();
 // Older/incomplete rows can still resolve an exact, unique public name; linked IDs take precedence.
 Object.keys(global).forEach(k=>{const v=global[k];if(v&&v.name)lookup[k]={name:v.name,identity:normalize(v.name),statuses:['npc','retired','deceased'].filter(t=>(t==='npc'&&v.npc)||new RegExp('\\b'+t+'\\b','i').test(v.type||''))};});
 (Array.isArray(linked)?linked:[]).forEach(v=>{
  if(!v||!v.id||!v.name)return;
  const person={name:v.name,identity:v.id,statuses:(v.statuses||[]).filter(t=>['npc','retired','deceased'].includes(t))};
  [v.name,...(v.aliases||[])].forEach(n=>{const k=normalize(n);if(!k||!k.includes(' '))return;
   if(local[k]&&local[k].identity!==person.identity)conflicts.add(k);else local[k]=person;
  });
 });
 Object.keys(local).forEach(k=>{if(!conflicts.has(k))lookup[k]=local[k];else delete lookup[k];});
 // Move a status-only annotation inserted before a surname to after it, only on an exact match.
 const raw=raw0.replace(/([\p{L}\p{M}]+)\s*\(((?:npc|retired|deceased)(?:\s*[,;]\s*(?:npc|retired|deceased))*)\)\s+([\p{L}\p{M}]+)(?=\s+(?:are|is|was|were|and|has|have)\b|[,.;&]|$)/giu,(all,given,types,surname)=>lookup[normalize(given+' '+surname)]?given+' '+surname+' ('+types+')':all);
 const tokens=s=>Array.from(s.matchAll(/[\p{L}\p{M}\p{N}]+/gu),m=>({key:normalize(m[0]),start:m.index,end:m.index+m[0].length}));
 const parts=tokens(raw),matches=[];
 const max=Math.min(12,Math.max(1,...Object.keys(lookup).map(k=>k.split(' ').length)));
 for(let i=0;i<parts.length;i++){
  for(let n=Math.min(max,parts.length-i);n>=2;n--){
   const seq=parts.slice(i,i+n);if(seq.slice(1).some((t,j)=>!/^[\s\-’'“”"]*$/.test(raw.slice(seq[j].end,t.start))))continue;
   const v=lookup[seq.map(t=>t.key).join(' ')];if(!v)continue;
   matches.push({start:seq[0].start,end:seq[n-1].end,v});i+=n-1;break;
  }
 }
 // Explicit singular status on an unlinked person: retain prose, attach badges at the named position.
 // This is a display fallback, not a link or a new character record.
 for(const a of raw.matchAll(/\s*\(((?:npc|retired|deceased)\b(?:\s*(?:[,;]|\band\b|&)\s*(?:npc|retired|deceased)\b)*)([^()]*)\)/gi)){
  const end=a.index, before=raw.slice(0,end), word=before.match(/[\p{L}\p{M}][\p{L}\p{M}'’\-]*$/u);
  if(!word||/^(?:and|or|open|is|are|was|were|of|the|with|children|parents|siblings|family)$/i.test(word[0]))continue;
  if(matches.some(m=>m.end===end||m.start<end&&m.end>word.index))continue;
  const tags=['npc','retired','deceased'].filter(t=>new RegExp('\\b'+t+'\\b','i').test(a[1]));
  if(!tags.length)continue;
  // Only status-only notes or a recognizable death date qualify; leave other mixed prose alone.
  const remainder=a[2].trim().replace(/^[,;]\s*/, '');
  if(remainder&&!/^(?:on\s+)?(?:january|february|march|april|may|june|july|august|september|october|november|december|\d{1,4}[-/])\b/i.test(remainder))continue;
  let begin=word.index;
  const prev=before.slice(0,begin).match(/([\p{L}\p{M}][\p{L}\p{M}'’\-]*)\s+$/u);
  if(prev&&!/^(?:and|or|open|is|are|was|were|of|the|with|children|parents|siblings|family|father|mother|son|daughter|cousin|uncle|aunt|to|by|for|from)$/i.test(prev[1])&&!matches.some(m=>m.start<begin&&m.end>prev.index))begin=prev.index;
  matches.push({start:begin,end,v:{name:raw.slice(begin,end),identity:'unlinked:'+begin,statuses:tags},explicit:true});
 }
 // Resolve all immediately preceding shared-surname names, with no guess on ambiguous aliases.
 for(const m of [...matches]){
  const words=tokens(raw.slice(m.start,m.end));if(words.length<2)continue;
  let cursor=m.start;
  while(cursor>0){
   const prefix=raw.slice(0,cursor),p=prefix.match(/([\p{L}\p{M}]+)\s*(?:&|\band\b|,|,\s*&)\s*$/iu);if(!p)break;
   if(matches.some(x=>x.start<cursor&&x.end>p.index))break;
   const v=lookup[normalize(p[1])+' '+words.slice(1).map(t=>t.key).join(' ')];
   if(!v||v.identity===m.v.identity)break;
   if(!m.v.statuses.length&&!v.statuses.length&&!/^\s*\((?:npc|retired|deceased)\b/i.test(raw.slice(m.end)))break;
   matches.push({start:p.index,end:p.index+p[1].length,v,expanded:true});cursor=p.index;
  }
 }
 matches.sort((a,b)=>a.start-b.start);let out='',pos=0;
 for(const m of matches){if(m.start<pos)continue;out+=h(raw.slice(pos,m.start));pos=m.end;
  let note='';const suffix=raw.slice(pos).match(/^\s*\(([^()]*)\)/);
  if(suffix){const status=suffix[1].trim().match(/^(?:npc|deceased|retired)\b(?:\s*(?:[,;]|\band\b|&)\s*(?:npc|deceased|retired)\b)*/i);
   if(status){note=suffix[1].trim().slice(status[0].length).replace(/^[\s,;]+/,'');pos+=suffix[0].length;}
  }
  const label=h(m.expanded?m.v.name:raw.slice(m.start,m.end));
  const badges=['npc','retired','deceased'].filter(t=>m.v.statuses.includes(t)).map(badge).join(' ');
  out+=badges?'<span class="kh-rel-person">'+label+' '+badges+'</span>':label;
  if(note)out+=' <span class="kh-rel-note">('+h(note)+')</span>';
 }
 return out+h(raw.slice(pos));
}

function renderRelationship(rows){
 const sections=groupBy(rows,'Section');
 return Object.entries(sections).map(([section,list])=>{
  const groups=Object.entries(groupBy(list,'Category'));
  return '<section class="section-group kh-relationship-section"><h3 class="group-title">'+h(section)+'</h3>'+groups.map(([category,arr])=>
   '<h4 class="kh-relationship-category">'+h(category)+'</h4><div class="kh-family-grid">'+arr.map(r=>{
    const slots=Number(r['Open Slots'])||0;
    return '<article class="kh-family-card"><div class="kh-family-content">'+khRelationshipText(r['Relationship Text'],r['Linked People'])+'</div>'+
     (slots>0?'<span class="kh-open-slots">'+slots+' open '+(slots===1?'slot':'slots')+'</span>':'')+'</article>';
   }).join('')+'</div>').join('')+'</section>';
 }).join('');
}
function renderLiving(rows){
 // One LIVING SITUATIONS row = one residence; no separate RESIDENCE MEMBERS tab.
 // Apartment complexes and business-above units have named subsections.
 const text=x=>String(x==null?'':x).trim();
 const groupByKey=(list,fn)=>{const groups=new Map();list.forEach(r=>{const key=text(fn(r))||'Other';if(!groups.has(key))groups.set(key,[]);groups.get(key).push(r);});return [...groups.entries()];};
 const isApartments=s=>/apartment|condo|condominium|loft|flats|high.?rise|townhouse|complex/i.test(s);
 const isAboveBusiness=s=>/above\s+(?:business|shop|store)|over\s+(?:business|shop|store)/i.test(s);
 const isGenericHome=s=>/^(?:home|homes|house|houses|private residences?|single.family homes?|residential homes?)$/i.test(text(s));
 const residenceCard=r=>{
   const occupants=text(r.Residents);
   const place=text(r['Building / Property']);
   const headline=occupants||place||'Available residence';
   const detail=text(r['Residence Details']);
   const available=/available/i.test(text(r.Availability));
   const openSlots=Number(r['Open Roommate Slots'])||0;
   return '<article class="housing-tile"><div class="kh-residence-kicker">KISMET HARBOR / RESIDENCE</div><div class="housing-name">'+taggedText(headline)+'</div>'
     +(detail?'<div class="housing-detail">'+h(detail)+'</div>':'')
     +(available?'<div class="housing-availability">'+badge('Available')+'</div>':'')
     +(openSlots>0?'<div class="housing-availability">'+badge(openSlots+' open roommate slot'+(openSlots===1?'':'s'))+'</div>':'')
     +'</article>';
 };
 const renderCluster=(name,list,emphasis,subtle)=>{
   return '<section class="housing-section '+(emphasis?'prominent':subtle?'minor':'standard')+'">'
     +(name?'<h4 class="subgroup-title">'+h(name)+'</h4>':'')
     +'<div class="tile-grid">'+list.map(residenceCard).join('')+'</div></section>';
 };
 return groupByKey(rows,r=>r.Neighborhood).map(([neighborhood,records])=>{
   const sections=groupByKey(records,r=>r['Property Section']);
   let html='';
   sections.forEach(([section,list])=>{
     const apartment=isApartments(section);
     const above=isAboveBusiness(section);
     const buildings=groupByKey(list,r=>r['Building / Property']);
     if(apartment){
       // e.g. Astra Heights, Gallery Garden Apartment Complex
       buildings.forEach(([building,units])=>{
         const heading=building==='Other'?section:building;
         html+=renderCluster(heading,units,true,false);
       });
     }else if(above){
       // e.g. Above Businesses → Belle Blossoms, Blissful Balance Yoga Studio
       html+='<h3 class="housing-category-title">'+h(section)+'</h3>';
       buildings.forEach(([building,units])=>html+=renderCluster(building==='Other'?'Other businesses':building,units,true,false));
     }else if(isGenericHome(section)){
       // Residential homes don't need a large "Private Residence" heading.
       html+=renderCluster('',list,false,true);
     }else{
       // Other housing types: show one useful subsection, not a repeated label on every card.
       html+=renderCluster(section,list,false,false);
     }
   });
   return '<section class="section-group kh-living-neighborhood"><h3 class="group-title">'+h(neighborhood)+'</h3>'+html+'</section>';
 }).join('');
}
function renderYearbook(rows){
 const schools=Object.entries(groupBy(rows,'School'));
 const schoolOrder=x=>/high school/i.test(x)?0:/chapman/i.test(x)?1:2;
 schools.sort((a,b)=>schoolOrder(a[0])-schoolOrder(b[0])||a[0].localeCompare(b[0]));
 return schools.map(([school,entries],si)=>{
  const years=Object.entries(groupBy(entries,'Graduation Year')).sort((a,b)=>Number(a[0])-Number(b[0]));
  const decades={};years.forEach(([year])=>{const y=Number(year);const decade=Number.isFinite(y)&&y>0?(Math.floor(y/10)*10)+'s':'Other';(decades[decade]||(decades[decade]=[])).push(year);});
  const navigation='<div class="yearbook-toc" aria-label="Browse graduation years">'+Object.entries(decades).map(([decade,list],i)=>
   '<details class="kh-decade"'+(i===0?' open':'')+'><summary>'+h(decade)+'</summary><div class="kh-year-links">'+list.map(year=>'<button type="button" data-jump="school-'+si+'-year-'+h(year)+'">'+h(year)+'</button>').join('')+'</div></details>').join('')+'</div>';
  const body=years.map(([year,people])=>{
   const entries=people.slice().sort((a,b)=>String(a['Character Name']).localeCompare(String(b['Character Name'])));
   return '<section class="yearbook-year" id="school-'+si+'-year-'+h(year)+'"><div><div class="eyebrow">CLASS OF</div><div class="yearbook-year-number">'+h(year)+'</div><div class="muted">'+entries.length+' '+(entries.length===1?'alumnus':'alumni')+'</div></div><div class="yearbook-people">'+entries.map(a=>{
    const type=/deceased|retired/i.test(String(a.derivedStatus||''))?'retired':'characters';
    const id=a['Character ID'];const name=id?'<a href="'+h(direct(type,id))+'">'+h(a['Character Name'])+'</a>':h(a['Character Name']);
    return '<div class="yearbook-person">'+name+' '+badge(a.derivedStatus||a.Status)+(a['Degree / Major']?'<div class="kh-degree">'+h(a['Degree / Major'])+'</div>':'')+'</div>';
   }).join('')+'</div></section>';
  }).join('');
  return '<section class="yearbook-school" id="yearbook-school-'+si+'"><h2 class="yearbook-school-heading">'+h(school)+'</h2><p class="kh-registry-intro">Alumni arranged by graduation year.</p>'+navigation+body+'</section>';
 }).join('');
}
const wcCats=['family','friendship','romance','work & school','housing & community','other'];
const wcState={view:'home',query:'',sort:'character',availability:'all',gender:'',age:'',filters:false,open:new Set()};
const wcText=v=>String(v==null?'':v).trim();
const wcLower=v=>wcText(v).toLowerCase();
function wcSlots(r){const raw=wcText(r['Total Slots']),f=wcText(r['Filled Slots']);const total=/^[1-9]\d*$/.test(raw)?Number(raw):null;const filled=/^\d+$/.test(f)?Number(f):null;const taken=wcLower(r.Status)==='taken'||(total!==null&&filled!==null&&filled>=total);return {total,filled,taken,status:taken?'taken':(filled>0||wcText(r['Filled By']))?'partially filled':'open'};}
function wcAgeMatch(v,age){if(age==='')return true;const n=Number(age),s=wcLower(v);if(!s||!Number.isFinite(n))return true;let m=s.match(/^(\d+)\s*[-–—]\s*(\d+)$/);if(m)return n>=+m[1]&&n<=+m[2];m=s.match(/^(\d+)\s*\+$/);if(m)return n>=+m[1];if(/^\d+$/.test(s))return n===+s;return true;}
function wcGenderMatch(v,g){const s=wcLower(v);if(!g||!s||/^(any|flexible|no preference|open|unspecified)$/.test(s))return true;const tokens=s.split(/\s*[,;/&]\s*|\s+or\s+/);const aliases={female:['female','woman','women','feminine'],male:['male','man','men','masculine'],nonbinary:['nonbinary','non-binary','non binary','nb']};const known=Object.values(aliases).flat();return !tokens.every(t=>known.includes(t))||tokens.some(t=>(aliases[g]||[]).includes(t));}
function wcRows(){return (D.wanted||[]).filter(r=>wcText(r['Connection Title'])&&wcLower(r.Active)!=='no'&&wcLower(r.Published)!=='unpublished').map((r,i)=>({...r,_wcKey:wcText(r['Connection ID'])||'legacy-'+i,_wcCat:wcLower(r.Category)||'other'}));}
function wcCard(r){const s=wcSlots(r),id=r._wcKey,known=s.total!==null&&s.filled!==null,pct=known?Math.min(100,100*s.filled/s.total):0;const availability=s.taken?(known?`${Math.min(s.filled,s.total)} of ${s.total} filled`:'taken'):s.total===null?'unlimited availability':known?`${Math.max(0,s.total-s.filled)} of ${s.total} available`:'availability not specified';const fact=(label,v)=>wcText(v)?`<div><small>${h(label)}</small><div>${h(v)}</div></div>`:'';const plot=link(r['Tumblr Post URL'],s.taken?'view original wanted plot ↗':'read the full wanted plot ↗');const ids=wcText(r['Wanted By Character ID']).split(/;\s*/).filter(Boolean);const profile=ids.length===1&&/^CHAR-/i.test(ids[0])?`<a href="${h(direct('characters',ids[0]))}" target="_blank" rel="noopener noreferrer">${h(r['Wanted By'])}</a>`:h(r['Wanted By']);return `<details class="wc-card" id="wc-${h(id)}" data-wc-card="${h(id)}" ${wcState.open.has(id)?'open':''}><summary><span class="wc-top"><span class="wc-title">${h(r['Connection Title'])}</span><span class="wc-chevron" aria-hidden="true"></span></span><span class="wc-who">${h(r['Wanted By'])}</span><span class="wc-status"><span>${s.status}</span><span>${availability}</span></span><span class="wc-track ${!known&&!s.taken?'wc-striped':''}"><span style="width:${s.taken?100:pct}%"></span></span></summary><div class="wc-details"><div class="wc-facts"><div><small>wanted by</small><div>${profile}</div></div>${fact('age range',r['Age Range'])}${fact('gender preference',r['Gender Preference'])}${fact('total slots',s.total===null?'unlimited':s.total)}${fact('filled by',r['Filled By'])}</div><div class="wc-links">${plot}</div></div></details>`;}
function wcInit(){const root=$('results');$('search').closest('.toolbar').style.display='none';$('heading').style.display='none';root.className='';root.innerHTML=`<div class="wc-board"><aside class="wc-nav" aria-label="browse connections"></aside><div class="wc-main"><div class="wc-tools"><input type="search" id="wc-search" aria-label="search connections" placeholder="find a connection or character…"><div class="wc-toolrow"><select id="wc-sort" aria-label="sort connections"><option value="character">character a–z</option><option value="title">connection title a–z</option></select><button type="button" id="wc-filter" aria-expanded="false">filters</button></div><div id="wc-filters" hidden><label>availability<select id="wc-availability"><option value="all">all availability</option><option value="open">open</option><option value="partial">partially filled</option><option value="unlimited">unlimited</option></select></label><label>gender preference<select id="wc-gender"><option value="">all preferences</option><option value="female">female</option><option value="male">male</option><option value="nonbinary">nonbinary</option></select></label><label>prospective character's age<input id="wc-age" type="number" min="0" max="150" placeholder="enter age"></label><button type="button" data-wc-clear>clear filters</button></div></div><div id="wc-content" aria-live="polite"></div></div></div>`;
const deep=new URL(location.href).searchParams.get('connection');const match=wcRows().find(r=>r._wcKey===deep);if(match){wcState.view=wcSlots(match).taken?'archive':match._wcCat;wcState.open.add(match._wcKey);}
const bind=(id,key,event)=>{$(id).addEventListener(event,e=>{wcState[key]=e.target.value;wcPaint();});};bind('wc-search','query','input');bind('wc-sort','sort','change');bind('wc-availability','availability','change');bind('wc-gender','gender','change');bind('wc-age','age','input');$('wc-filter').onclick=()=>{wcState.filters=!wcState.filters;$('wc-filters').hidden=!wcState.filters;$('wc-filter').setAttribute('aria-expanded',String(wcState.filters));};root.addEventListener('click',e=>{const b=e.target.closest('[data-wc-view]');if(b){wcState.view=b.dataset.wcView;wcState.open.clear();wcPaint();}if(e.target.closest('[data-wc-clear]')){Object.assign(wcState,{query:'',availability:'all',gender:'',age:'',sort:'character'});[['wc-search','query'],['wc-sort','sort'],['wc-availability','availability'],['wc-gender','gender'],['wc-age','age']].forEach(([id,key])=>$(id).value=wcState[key]);wcPaint();}});root.addEventListener('toggle',e=>{const el=e.target;if(el.matches&&el.matches('[data-wc-card]')){if(el.open)wcState.open.add(el.dataset.wcCard);else wcState.open.delete(el.dataset.wcCard);}},true);wcPaint();if(match)requestAnimationFrame(()=>{const el=$('wc-'+match._wcKey);if(el)el.scrollIntoView({block:'start'});});}
function wcPaint(){const rows=wcRows(),active=rows.filter(r=>!wcSlots(r).taken),taken=rows.filter(r=>wcSlots(r).taken),cats=[...new Set([...wcCats,...rows.map(r=>r._wcCat)])];const count=c=>active.filter(r=>r._wcCat===c).length;const button=(key,label,n)=>`<button type="button" data-wc-view="${h(key)}" aria-pressed="${wcState.view===key}"><span>${h(label)}</span>${n===undefined?'':`<span class="wc-num">${n}</span>`}</button>`;const nav=$('results').querySelector('.wc-nav');nav.innerHTML='<div class="wc-navlabel">browse connections</div>'+button('home','home')+button('all','all connections',active.length)+'<div class="wc-rule"></div>'+cats.map(c=>button(c,c,count(c))).join('')+'<div class="wc-rule"></div>'+button('archive','taken archive',taken.length);
const query=wcLower(wcState.query),filtering=!!(query||wcState.availability!=='all'||wcState.gender||wcState.age!=='');const matches=r=>{const s=wcSlots(r);return (!query||['Wanted By','Connection Title','Filled By','Category'].some(k=>wcLower(r[k]).includes(query)))&&(wcState.availability==='all'||wcState.availability==='open'&&s.status==='open'||wcState.availability==='partial'&&s.status==='partially filled'||wcState.availability==='unlimited'&&s.total===null)&&wcGenderMatch(r['Gender Preference'],wcState.gender)&&wcAgeMatch(r['Age Range'],wcState.age);};const sort=(a,b)=>{const field=wcState.sort==='title'?'Connection Title':'Wanted By';return wcText(a[field]).localeCompare(wcText(b[field]),undefined,{sensitivity:'base'})||wcText(a['Connection Title']).localeCompare(wcText(b['Connection Title']));};const group=(label,rs)=>`<section class="wc-group"><h2>${h(label)} <small>${rs.length} connections</small></h2>${rs.map(wcCard).join('')}</section>`;const isHome=wcState.view==='home'&&!filtering;$('wc-search').closest('.wc-tools').classList.toggle('wc-home-tools',isHome);let out='';if(isHome){out=`<section class="wc-welcome"><small>kismet harbor / wanted connections</small><h2>the connection board.</h2><p>every story starts somewhere. find the familiar faces, family ties and unexpected connections that could become part of your next chapter.</p></section><div class="wc-stats"><div><strong>${active.length}</strong><span>active connections</span></div><div><strong>${cats.length}</strong><span>categories</span></div><div><strong>${taken.length}</strong><span>taken connections</span></div></div>`;out+='<h2>find your connection.</h2><div class="wc-overview">'+cats.map(c=>{const descriptions={'family':'family ties & familiar faces','friendship':'old friends & new beginnings','romance':'love, heartbreak & everything between','work & school':'professional & academic connections','housing & community':'neighbors & shared spaces','other':'stories beyond the usual'};return `<button type="button" data-wc-view="${h(c)}"><span class="wc-cat-copy"><strong>${h(c)}</strong><small>${h(descriptions[c]||'explore available stories')}</small></span><span class="wc-cat-arrow" aria-hidden="true">→</span></button>`;}).join('')+'</div><div class="wc-browse">'+button('all','browse all connections',active.length)+'</div>';}else{const pool=wcState.view==='archive'?taken:active;const selected=pool.filter(r=>(['home','all','archive'].includes(wcState.view)||r._wcCat===wcState.view)&&matches(r)).sort(sort);if(wcState.view==='archive')out+='<h2>taken connections.</h2><p class="wc-intro">connections that have found their place in kismet harbor.</p>';if(!selected.length)out+='<div class="wc-empty">no connections match your search.<br><button type="button" data-wc-clear>clear filters</button></div>';else if(['home','all','archive'].includes(wcState.view))out+=cats.filter(c=>selected.some(r=>r._wcCat===c)).map(c=>group(c+'.',selected.filter(r=>r._wcCat===c))).join('');else out+=group(wcState.view+'.',selected);} $('wc-content').innerHTML=out;}
function wcRender(){if(!$('wc-content'))wcInit();else wcPaint();}

const months=['January','February','March','April','May','June','July','August','September','October','November','December'];
function renderCalendar(){
 const groups=Array.from({length:12},()=>[]);
 const year=Number(new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric'}).format(new Date()));
 (D.birthdays||[]).forEach(b=>{const date=parseBirthday(b['Date of Birth']);if(!date||!b.Name)return;const age=date.y===null?null:year-date.y;groups[date.m-1].push({day:date.d,name:b.Name,kind:'Birthday',status:b.Status,npc:!!b['NPC ID'],age:age!==null&&age>=0&&age<150&&!/deceased/i.test(b.Status||'')?age:null});});
 (D.anniversaries||[]).forEach(a=>{const mo=months.findIndex(m=>m.toLowerCase()===String(a.Month||'').toLowerCase());const day=Number(a.Day);if(mo>=0&&day>=1&&day<=new Date(Number(a.Year)||2024,mo+1,0).getDate())groups[mo].push({day,name:a['Custom Event Name']||'Anniversary',kind:'Anniversary',y:a.Year});});
 const tabs='<div class="tabs" aria-label="Jump to month">'+months.map((m,i)=>'<button type="button" class="tab" data-month="'+(i+1)+'" aria-label="Go to '+m+'">'+m+'</button>').join('')+'</div>';
 return tabs+groups.map((group,i)=>{group.sort((a,b)=>a.day-b.day||a.name.localeCompare(b.name));return '<section id="month-'+(i+1)+'" class="month-box"><div class="month-head"><div class="eyebrow">MONTH '+String(i+1).padStart(2,'0')+'</div><h3>'+months[i]+'</h3></div><div class="month-items">'+(group.length?group.map(x=>'<div class="date-entry"><div class="date-number">'+String(x.day).padStart(2,'0')+'</div><div class="event-line"><strong>'+h(x.name)+'</strong><span class="small-tag">'+h(x.npc?'NPC Birthday':x.kind)+'</span>'+(x.kind==='Birthday'&&!x.npc?badge(x.status):x.npc&&/deceased/i.test(x.status||'')?badge(x.status):'')+(x.kind==='Birthday'&&x.age!==null?'<div class="kh-birthday-age">turns '+x.age+'</div>':'')+(x.kind==='Anniversary'&&x.y?'<span class="muted">Since '+h(x.y)+'</span>':'')+'</div></div>').join(''):'<p class="muted">No published entries for this month.</p>')+'</div></section>';}).join('');
}
/** GitHub-native OOC and weekly activities calendar (separate from birthdays). */
function khRenderOoc(rows){
 const group=(role,title)=>{
   const writers=rows.filter(w=>w.role===role);
   return writers.length?'<section class="section-group"><h2 class="group-title">'+h(title)+' ('+writers.length+')</h2><div class="kh-ooc-grid">'+writers.map(w=>{
     const details=[w.age?'age '+w.age:'',w.pronouns||'',w.timezone||''].filter(Boolean).join(' · ');
     return '<article class="kh-ooc-card"><span class="kh-ooc-role">'+h(w.role)+'</span><h3>'+h(w.alias)+'</h3><div class="kh-ooc-meta">'+h(details)+'</div><details open><summary>characters ('+Number(w.count||0)+')</summary><ul>'+(w.characters||[]).map(c=>'<li><span>'+h(c.name)+'</span><span>'+h(c.faceclaim||'faceclaim not listed')+'</span></li>').join('')+'</ul></details></article>';
   }).join('')+'</div></section>':'';
 };
 return group('admin','admins')+group('member','members');
}
const khDays=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
function khSessionTime(s){
 const text=String(s||'');
 const range=text.match(/\b\d{1,2}\s*(?:[:.]\d\d)?\s*[–-]\s*\d{1,2}(?::\d\d)?\s*(?:AM|PM)\b/i);
 if(range)return range[0].replace(/\s+/g,' ').toUpperCase();
 const single=text.match(/\b\d{1,2}(?::\d\d)?\s*(?:AM|PM)\b/i);
 if(single)return single[0].replace(/\s+/g,' ').toUpperCase();
 if(/\bdawn\b/i.test(text))return 'Dawn';
 if(/after sunset/i.test(text))return 'After sunset';
 if(/\bnoon\b/i.test(text))return '12 PM';
 if(/early morning/i.test(text))return 'Early morning';
 return '';
}
function khSessionInterpret(pattern,name){
 const text=String(pattern||'').trim(),low=text.toLowerCase();
 if(/equine emporium/i.test(name)||/saturday or sunday/i.test(low))return [{day:'arrangement',time:'TBD',frequency:'Twice monthly · Saturday or Sunday',special:'Members arrange the weekend day and time'}];
 if(/first day of the month|first of the month|^on the first of the month/.test(low))return [{day:'arrangement',time:khSessionTime(text)||'TBD',frequency:'First day of each month',special:'Date varies by weekday'}];
 if(/^aa\s*&\s*na$/i.test(name)&&/aa\s*\d/i.test(low)&&/na\s*\d/i.test(low)){
   const aa=text.match(/AA\s*(\d{1,2}(?::\d\d)?\s*(?:AM|PM))/i),na=text.match(/NA\s*(\d{1,2}(?::\d\d)?\s*(?:AM|PM))/i);
   if(aa&&na)return [{day:'Wednesday',time:aa[1].toUpperCase(),frequency:'Every week',suffix:' — AA'},{day:'Wednesday',time:na[1].toUpperCase(),frequency:'Every week',suffix:' — NA'}];
 }
 let parts=text.split(/\s*;\s*/);
 if(/\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\b[^/]*\/[^/]*\b(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)s?\b/i.test(text))parts=text.split(/\s*\/\s*/);
 const output=[];
 parts.forEach(part=>{
   const pl=part.toLowerCase(),days=khDays.filter(day=>new RegExp('\\b'+day.toLowerCase()+'s?\\b').test(pl));
   if(!days.length)return;
   days.forEach(day=>{
     let frequency='Every week';
     const ordinal=pl.match(/\b(first|second|third|fourth|last)\s+(?:monday|tuesday|wednesday|thursday|friday|saturday|sunday)/);
     if(ordinal)frequency=ordinal[1][0].toUpperCase()+ordinal[1].slice(1)+' '+day+' monthly';
     else if(/biweekly|every other/.test(pl))frequency='Every other week';
     else if(/once per month|monthly/.test(pl))frequency='Once monthly';
     output.push({day,time:khSessionTime(part)||'TBD',frequency});
   });
 });
 return output.length?output:[{day:'arrangement',time:khSessionTime(text)||'TBD',frequency:text||'Schedule arranged by members'}];
}
function khRenderWeeklyCalendar(){
 const byId=new Map((D.activities||[]).map(a=>[String(a['Activity ID']||'').trim().toUpperCase(),a]));
 const entries=[];
 (D.sessions||[]).forEach(s=>{
   const activity=byId.get(String(s['Activity ID']||'').trim().toUpperCase())||{};
   const name=activity['Activity Name']||s['Activity Name'];if(!name)return;
   const pattern=s['Meeting pattern (source text)']||'';
   khSessionInterpret(pattern,name).forEach(x=>entries.push({...x,name:name+(x.suffix||''),location:s.Location||activity.Location||'Location to be confirmed',season:s.Season||activity.Season||'',pattern}));
 });
 const timeRank=t=>{const m=String(t).match(/(\d{1,2})(?::(\d\d))?\s*(AM|PM)/i);return m?(Number(m[1])%12+(m[3].toUpperCase()==='PM'?12:0))*60+Number(m[2]||0):9999;};
 const card=e=>'<article class="kh-calendar-card"><div class="kh-calendar-time">'+h(e.time)+'</div><h4>'+h(e.name)+'</h4><p class="kh-calendar-meta">'+h(e.frequency)+'</p><p class="kh-calendar-meta">'+h(e.location)+'</p>'+(e.season&&!/^not specified$/i.test(e.season)?'<p class="kh-calendar-meta"><em>'+h(e.season)+'</em></p>':'')+(e.special?'<p class="kh-calendar-meta">'+h(e.special)+'</p>':'')+(e.day==='arrangement'?'<p class="kh-calendar-meta">'+h(e.pattern)+'</p>':'')+'</article>';
 const jump='<nav class="kh-calendar-jump" aria-label="Jump to weekday">'+khDays.map(day=>'<a href="#kh-day-'+day.toLowerCase()+'">'+day+'</a>').join('')+'<a href="#kh-by-arrangement">By Arrangement</a></nav>';
 const groups=khDays.map(day=>{
   const rows=entries.filter(e=>e.day===day).sort((a,b)=>timeRank(a.time)-timeRank(b.time)||a.name.localeCompare(b.name));
   return '<section class="kh-calendar-day" id="kh-day-'+day.toLowerCase()+'"><h3>'+day+'</h3>'+(rows.length?'<div class="kh-calendar-grid">'+rows.map(card).join('')+'</div>':'<p>No fixed meetings currently listed.</p>')+'</section>';
 }).join('');
 const flexible=entries.filter(e=>e.day==='arrangement');
 return '<p>Browse recurring community activities by weekday, or see flexible schedules under By Arrangement.</p>'+jump+groups+'<section class="kh-calendar-day kh-calendar-flex" id="kh-by-arrangement"><h3>By Arrangement</h3>'+(flexible.length?'<div class="kh-calendar-grid">'+flexible.map(card).join('')+'</div>':'<p>No flexible activities currently listed.</p>')+'</section>';
}

function render(){updateHero();if(!D)return;if(page==='wanted'){wcRender();return;}$('search').closest('.toolbar').style.display='';$('heading').style.display='';const rows=items(),q=$('search').value.trim().toLowerCase(),f=$('filter').value;const profile=(page==='characters'||page==='retired')&&chosenCharacter?rows.find(r=>String(r['Character ID'])===String(chosenCharacter)):null;const selected=profile?[profile]:rows.filter(r=>(!f||String(facetOf(r))===f)&&(!q||JSON.stringify(r).toLowerCase().includes(q)));
$('search').style.display=profile||page==='calendar'?'none':'';$('filter').style.display=profile||page==='calendar'?'none':'';$('heading').textContent=profile?profile.Name:labels[page];$('count').textContent=profile?'':selected.length+(page==='ooc'?' writers':page==='calendar'?' session rows':' records');let output='';
if(page==='characters'||page==='retired'){output=(profile?'<a class="back" href="'+h(direct(page))+'">← Back to '+h(labels[page])+'</a>':'')+'<div class="kh-reference-grid'+(profile?' kh-single-profile':'')+'">'+selected.map(personCard).join('')+'</div>';}if(chosenCharacter&&!profile&&['characters','retired'].includes(page))output='<div class="empty">Profile not available in this section. <a href="'+h(direct(page))+'">Return to directory</a></div>';
if(page==='npcs')output='<div class="grid">'+selected.map(n=>card(h(n['Name / Group'])+' '+badge(/deceased/i.test(n.Status)?'Deceased':'NPC'),line('Category',n.Category)+'<p>'+h(n.Description)+'</p>')).join('')+'</div>';
if(page==='locations')output='<div class="kh-reference-grid">'+selected.map(khLocationCard).join('')+'</div>';
if(page==='takenfcs')output=renderTakenFaceclaims(selected);
if(page==='activities')output=renderActivityDirectory(selected);
if(page==='alumni')output=renderYearbook(selected);
if(page==='relationships')output=renderRelationship(selected);if(page==='living')output=renderLiving(selected);if(page==='anniversaries')output=renderCalendar();if(page==='ooc')output=khRenderOoc(selected);if(page==='calendar')output=khRenderWeeklyCalendar();
$('results').className='';$('results').innerHTML=output||'<div class="empty">No published entries match your search.</div>';
$('results').querySelectorAll('[data-sub]').forEach(el=>el.onclick=()=>{activeSub=el.dataset.sub;render();});$('results').querySelectorAll('[data-jump]').forEach(el=>el.onclick=e=>{e.preventDefault();khScrollToTarget(el.dataset.jump);});$('results').querySelectorAll('.kh-calendar-jump a').forEach(el=>el.onclick=e=>{e.preventDefault();khScrollToTarget(el.getAttribute('href').slice(1));});$('results').querySelectorAll('.kh-activity-toc a').forEach(el=>el.onclick=e=>{e.preventDefault();khScrollToTarget(el.getAttribute('href').slice(1));});$('results').querySelectorAll('[data-month]').forEach(el=>el.onclick=e=>{e.preventDefault();activeMonth=Number(el.dataset.month);khScrollToMonth(activeMonth);});}

/** Scroll within the directory and notify Tumblr when embedded. */
function khScrollToTarget(id){
  const target=khShadow.getElementById(id);
  if(!target)return;
  const reduce=window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const offset=Math.max(0,Math.round(target.getBoundingClientRect().top+window.scrollY));
  // Local fallback: works in standalone Apps Script and scrollable embeds.
  target.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
  // Google may nest the actual HTML in another frame. Send to Tumblr (top),
  // not just Google's immediate parent frame.
  if(liveEmbed && window.top!==window){
    window.top.postMessage({type:'KH_DIRECTORY_SCROLL',top:offset,target:id},'*');
  }
}
function khScrollToMonth(month){khScrollToTarget('month-'+month);}
/** Apply current hex values if the optional THEME SETTINGS palette was returned. */
function khApplyTheme(theme){
 if(!theme||typeof theme!=='object')return;
 const vars={rust:'--rust',rose:'--rose',cream:'--cream',maroon:'--maroon',italic:'--italic',link:'--link',paper:'--paper',ink:'--ink',line:'--line'};
 Object.keys(vars).forEach(key=>{const color=String(theme[key]||'');if(/^#[a-fA-F0-9]{6}$/.test(color))khRoot.style.setProperty(vars[key],color);});
}

function nav(){ /* Each Tumblr page already has its own navigation. */ }
function filterSetup(){if(!D)return;const values=[...new Set(items().map(facetOf).filter(Boolean))].sort((a,b)=>String(a).localeCompare(String(b)));$('filter').innerHTML='<option value="">All</option>'+values.map(v=>'<option value="'+h(v)+'">'+h(v)+'</option>').join('');}
khRoot.classList.add('embedded');
$('search').oninput=render;$('filter').onchange=render;
nav();updateHero();
fetch(khDataBase+khPage+'.json',{cache:['takenfcs','relationships','retired'].includes(khPage)?'no-store':'default'})
 .then(res=>{if(!res.ok)throw new Error('HTTP '+res.status);return res.json();})
 .then(data=>{
  if(khPage==='takenfcs' && (!data || !Array.isArray(data.characters)))throw new Error('Taken Faceclaims feed did not contain a characters array');
  D=Object.assign({writers:[],sessions:[],characters:[],npcs:[],locations:[],activities:[],members:[],alumni:[],relationships:[],living:[],wanted:[],anniversaries:[],birthdays:[],statusByName:{}},data);khApplyTheme(D.theme);filterSetup();render();})
 .catch(e=>{$('results').innerHTML='<div class=\"empty\">Could not load: '+h(e.message||e)+'</div>';});

})();
