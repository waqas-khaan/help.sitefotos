# Module: Mobile App

> **Category URL:** https://help.sitefotos.com/categories/mobile-app  
> **Guide Language:** Urdglish (Roman Urdu + English)

## Items Index
1. [Clearing Out of a Form or Site You Are Checked Into](#1-clearing-out-of-a-form-or-site-you-are-checked-into)
2. [Mobile App FAQ](#2-mobile-app-faq)
3. [Why is a Site or Form Not Showing in the Mobile App?](#3-why-is-a-site-or-form-not-showing-in-the-mobile-app)
4. [Field Users Can't Create a New Site from the Mobile App](#4-field-users-cant-create-a-new-site-from-the-mobile-app)
5. [Camera Not Working in the Mobile App](#5-camera-not-working-in-the-mobile-app)
6. [Checking in, Completing forms, and Adding Photos On Site](#6-checking-in-completing-forms-and-adding-photos-on-site)
7. [Signing in to the Sitefotos Mobile App](#7-signing-in-to-the-sitefotos-mobile-app)

---

## 1. Clearing Out of a Form or Site You Are Checked Into
- **Article URL:** https://help.sitefotos.com/articles/clear-out-of-a-form
- **Last Updated:** December 28, 2026

### Quick Summary (Asaan Lafzon Mein)
Sitefotos mobile app aapko **ek waqt mein sirf ek form par checked-in** rehne deti hai. Agar aap ghalti se galat site par check in ho jayein ya koi form complete na kar pa rahe hon, toh aap naya kaam shuru nahi kar sakte. **Clear Out** sirf **active check-in** ke dauran bina form submit kiye aapka check-in release kar deta hai *(ek baar form submit ho jaye toh check-in/out app ya website se delete nahi ho sakta)*.

![Mobile app screen showing checked-in item in orange and red Clear button after swiping left](./images/mobile-app/clear-out-swipe-left.png)

---

### 1. Urdglish Guide (Steps & Rules)

#### A. Checked-In Form Se Clear Out Karne Ke Steps
1. Form ke upar left corner mein **`Back`** tap karein taake aap **Sites** list par wapas aa jayein.
2. Jis site/form par aap checked in hain usay dhoondein — woh list mein **orange** color mein dikhta hai.
3. Us row par **left swipe** karein.
4. Red **`Clear`** button par tap karein.
5. **Confirm** karein — app aapko warn karegi ke clear karne se check-in cancel hoga aur aapke **device par saved form data delete** ho jayega.
6. Confirm karte hi aap sahi site ya form par check in karne ke liye free ho jate hain.

#### B. Clear Karne Se Kya Hota Hai Aur Kya Nahi Hota?
- **Kya Delete / Cancel Hota Hai:**
  - Check-in **cancel** ho jata hai.
  - Unsubmitted form data (device par mojood) **delete/discard** ho jata hai.
  - Us form se **koi service record nahi hoti**.
- **Kya Safe Rehta Hai:**
  - Jo **photos aap pehle hi khinch chuke hain** woh **delete nahi hotin** — woh phir bhi aapki company ke account mein **upload** hoti hain!
- **Active-Only Limit (`After Submission` Rule):**
  - Clear Out **sirf tab kaam karta hai jab check-in abhi active ho**. Ek baar agar form **submit** ho jaye, toh uska **check-in aur check-out** na mobile app se hataya ja sakta hai aur na website se! Agar kisi submitted visit ko remove karwana ho toh **Sitefotos Support** se contact karein.

---

### 2. How the System Actually Works (Single Active Check-In Lock, Photo Independence & Submit Gate)

```mermaid
flowchart TD
    LOK["Single Active Check-In Lock (1 Form at a Time)"] -->|"While Still Active (Unsubmitted)"| STUCK["Checked Into Wrong Site or Unfinishable Form"]
    STUCK -->|"Swipe Left on Orange Row -> Red Clear -> Confirm"| CLR["Clear Out Action"]
    CLR -->|"Device Draft + Lock"| REL["Cancels Check-In + Deletes Local Unsubmitted Form + Records 0 Services"]
    CLR -->|"Already Taken Photos"| PHO["Photos Unaffected -> Still Upload to Company Account"]
    LOK -->|"Form Already Submitted"| SUB["Check-In & Check-Out Cannot Be Removed in App or Website -> Contact Support"]
    WORK["Normal Completed Work"] -->|"Always Check Out Normally"| REC["Records Services + Time On Site"]
```

#### System Architecture & Rules:
1. **Single Active Check-In Lock:**
   - App ek time par sirf **1 active check-in** rakhti hai. Jab tak active (orange) check-in clear ya submit na ho, user kisi doosri site ya form par check in nahi kar sakta.
2. **Form Draft vs Already-Taken Photos:**
   - Clear karne par local unsubmitted **form data** delete hota hai aur **check-in cancel** hota hai (koi service record nahi hoti), jabke **pehle se li gayi photos unaffected rehti hain** aur phir bhi company ke account mein **upload** ho jati hain.
3. **Post-Submission Irreversibility Gate:**
   - Clear Out sirf pre-submit active state mein allowed hai — form **submit** hone ke baad check-in/check-out records app aur backoffice website dono se remove nahi kiye ja sakte; cleanup ke liye **Support** ki madad chahiye hoti hai.

---

### 3. Practical Tips (Kaam Ki Baatein)
- **Clear Out sirf tab use karein** jab check-in **ghalti** se hua ho ya visit **complete na ho sakti ho** — aur **submit karne se pehle** karein!
- Agar kaam waqai complete hua hai toh **kabhi Clear Out na karein** — hamesha **normal Check Out** karein taake aapki **services** aur **time on site** properly record ho sakein!
- Ghalat form ghalti se **submit** ho gaya ho? Ab app ya web se clear nahi hoga — seedha **Support** ko visit details bhejein.

---

## 2. Mobile App FAQ
- **Article URL:** https://help.sitefotos.com/articles/mobile-app-faq
- **Last Updated:** December 28, 2026 *(Article note: December 16, 2026)*

### Quick Summary (Asaan Lafzon Mein)
Yeh FAQ mobile app ke **5 common sawalon** ko clear karta hai: (1) phone ke camera roll mein photos save kyun nahi ho rahin, (2) naye phone ke liye **Company ID** kahan se milega, (3) kya Company ID website par chalta hai, (4) **Time Tracking** mein ek employee ko **saare employees** kyun dikhte hain, aur (5) **Site notes, hours ya map** ek phone par kyun dikhte hain aur doosre par kyun nahi.

*(Note: Is help article mein website par koi image/screenshot nahi hai.)*

---

### 1. Questions & Answers (Urdglish Guide)

1. **Meri photos phone ke camera roll mein save kyun nahi ho rahin?**
   - Har user ko yeh setting apne **phone ki settings** mein on karni parti hai:
     - **`Settings > SiteFotos`** mein jayein → camera settings ke neeche **`Save copy to device`** on karein.
   - Jab on ho → har photo ki ek copy phone mein save hoti hai. Jab off ho → device par copy save nahi hoti.

2. **Naye phone par sign in karne ke liye mujhe apna Company ID kahan milega?**
   - **`sitefotos.com`** par sign in karein → top right par circle mein apne **initials** click karein → **Settings** kholein → **Profile** tab par aapka **Company ID** likha hota hai.
   - Agar website password bhool gaye hon toh sign-in page par **`Forgot Password?`** use karein.

3. **Kya koi Company ID use karke website (`sitefotos.com`) par sign in kar sakta hai?**
   - **Nahi.** **Company ID sirf mobile app** par sign in karne ke liye hai.
   - **`sitefotos.com`** par login karne ke liye har user ko apna **email aur password** chahiye — admin unhein **employee** add karke **`Website Login Permissions`** ke neeche ek **role** deta hai *(dekhein [Employees: Setup](https://help.sitefotos.com/articles/employees-setup))*.

4. **Time Tracking mein ek employee ko saare employees kyun dikh rahe hain?**
   - Mobile app mein **Time Tracking** kisi site ya **geofence** se limited **nahi** hoti.
   - Jis employee par **`Crew Leader`** mark hota hai, usay **saare employees** dikhte hain taake woh doosron ko clock in aur clock out kar sake.
   - Agar aap chahte hain ke employee **sirf khud** ko dekhe:
     - Uske employee record mein **`Mobile App Settings`** ke neeche **`Crew Leader`** ko **uncheck** karein.
     - *(Note: `Crew Leader` checkbox tabhi dikhta hai jab **`Track time with the app`** ticked ho.)*
   - **Specific Site Par Kaun Tha — Kaise Track Karein?**
     - Time Tracking ki bajaye **Form** mein **check-in aur check-out** use karein (yeh **site par geofenced** hota hai), aur form mein **`Crew Lead`** field add karein taake crew leaders apne saath kaam karne walon ko check in kar sakein.

5. **Site notes, hours ya map ek phone par dikhte hain lekin doosre par nahi — kyun?**
   - **Site notes** aur **operating hours** **sirf site owner ki internal team** ko dikhte hain — **contractors** aur **client portal users** ko yeh data receive **nahi** hota!
   - Agar aap site owner ki team par hi hain aur phir bhi yeh details show nahi ho rahin:
     1. App se **sign out** karke dobara **sign in** karein.
     2. Apna **email** aur **Company ID** check karein.
     3. Agar phir bhi na dikhe toh **Support** ko screenshot bhejein.

---

### 2. How the System Actually Works (Auth, Time Tracking vs Form Check-In & Owner Visibility)

```mermaid
flowchart TD
    AUTH{"Login Target"} -->|"Mobile App"| MA["Email + Company ID (Found in sitefotos.com -> Settings -> Profile)"]
    AUTH -->|"Website (sitefotos.com)"| WB["Email + Password + Employee Website Login Permissions Role"]
    TT["App Time Tracking (Not Site/Geofence Limited)"] -->|"Track Time With the App = Checked"| CL{"Crew Leader Checked?"}
    CL -->|"Yes"| ALL["Sees ALL Employees (Can Clock Others In/Out)"]
    CL -->|"No"| SELF["Sees ONLY That Employee"]
    GEO["Site-Specific Geofenced Tracking"] -->|"Use Form Instead"| FRM["Form Check-In / Check-Out + Crew Lead Field"]
    OWN{"Viewer Account Type"} -->|"Site Owner's Team"| SN["Receives Site Notes & Operating Hours"]
    OWN -->|"Contractors / Client Portal Users"| NO_SN["Does NOT Receive Site Notes & Operating Hours"]
```

#### System Architecture & Rules:
1. **Device-Local Copy Control (`Save copy to device`):**
   - Phone ke camera roll mein copy rakhna har device ki local app setting (`Settings > SiteFotos`) par depend karta hai — centralized account setting nahi hai.
2. **Strict Auth Separation (`Company ID` vs `Website Role`):**
   - `Company ID` sirf mobile app authentication mein kaam karta hai; web backoffice access ke liye Employee record + `Website Login Permissions` role + email/password zaroori hai.
3. **Time Tracking (Company-Wide) vs Form Check-In (Site-Geofenced):**
   - **Time Tracking** company-wide clock-in/out system hai (site/geofence se bandha hua nahi), jahan `Crew Leader` flag decide karta hai ke user sirf apna record dekhe ya saare employees.
   - **Form Check-In/Out + `Crew Lead` field** site-geofenced attendance system hai — jab aapko yeh verify karna ho ke **kisi specific site par** kaun-kaun kaam kar raha tha.
4. **Owner-Only `Site Notes & Operating Hours` Boundary:**
   - **Site notes** aur **operating hours** strictly **site owner ki company team** tak mehdood rehte hain — outside contractors ya client portal users ko app/portal par sync nahi hote.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Agar kisi field worker ko ghalti se poori company ke employees Time Tracking mein dikh rahe hain aur unhein doosron ko clock in nahi karna, toh unke employee record par **`Crew Leader`** uncheck kar dein.
- Site-level proof aur attendance ke liye hamesha **Form Check-In / Check-Out** (plus **`Crew Lead`** field) use karein, sirf Time Tracking par depend na karein.
- Crew member phone change kare toh `sitefotos.com` → top-right initials → `Settings` → `Profile` se apna **Company ID** nikal kar dein.
- Agar contractor ko site notes ya hours nahi dikh rahe toh yeh expected behavior hai — sirf site owner ki team ko milte hain!

---

## 3. Why is a Site or Form Not Showing in the Mobile App?
- **Article URL:** https://help.sitefotos.com/articles/site-or-form-not-showing
- **Last Updated:** December 28, 2026

### Quick Summary (Asaan Lafzon Mein)
Agar koi site ya form mobile app mein nahi dikh raha, toh yeh almost always phone ki kharabi nahi balke **account ke visibility rules** ka masla hota hai. App sirf wahi sites aur forms dikhati hai jo signed-in user ko dekhne ki ijazat ho — aur **kisi site ko app mein dikhne ke liye kam az kam ek active, shared form hona bhi zaroori hai**!

![The mobile app Sites list showing the sites the signed-in user can see with distances](./images/mobile-app/site-or-form-visibility-sites-list.png)
*The app only lists the sites the signed-in user is allowed to see.*

---

### 1. Urdglish Guide (Phone Checks → Admin Checks)

#### A. Pehle Phone Par 2 Quick Checks
1. **Sign-In Confirm Karein:** Dekhein ke app kis **email address** aur **Company ID** se signed in hai. Agar admin ke set kiye hue email se alag email use ho raha hai, toh visibility bhi alag hogi.
2. **App Refresh Karein:** App close karke dubara open karein taake fresh data pull ho. Agar phir bhi na aaye toh **Sign out** karke dobara **Sign in** karein (agar is se dikh jaye toh sirf stale data tha).

#### B. Administrators Ke Liye 5 Ordered Checks (Jahan Gap Mile Wahin Ruk Jayein)
1. **Kya Site Active Aur Assigned Hai?** `Sites` mein ja kar dekhein ke site **active** hai aur user ki **company** us site par **assigned** hai. *(Contractor ko sirf wahi sites dikhti hain jin par unki company assigned ho.)*
2. **Kahin Route Ne Hide Toh Nahi Kiya?** Agar aapka account **Routes** use karta hai, toh app raw site list ki bajaye **sirf active routes mein maujood sites** dikhati hai! Site kisi **active route** mein honi chahiye, aur agar route specific people par limited hai toh user ka us route ki list mein hona zaroori hai.
3. **Kya Form User Ke Saath Shared Hai? (`Key Rule: At Least 1 Active Shared Form Needed`)**  
   - **Important:** App kisi **site** ko bhi tabhi list karti hai jab us site par **kam az kam ek active form** ho jisay woh user chala sakta ho! Sharing **`everyone`**, **`employees only`**, **`contractors only`**, ya **`specific contacts`** ho sakti hai.
   - **Exact Fix Steps:** **`Form Builder`** mein form kholein → **`Permissions`** ke niche **`Who can use this form`** click karein → **`Everyone with my company code`** tick karein *(ya specific people / contractors select karein)* → **`Submit`** click karein → **`Save`** click karein → phir crew se app **refresh ya reopen** karne ko kahein!
4. **Kya Form Site Se Attached Hai?** Har form ki apni site list hoti hai — woh site form ki site list mein add honi chahiye.
5. **Kya Form Abhi Active Hai?** **Archived ya deactivated** forms app mein **kabhi show nahi hote**, chahe sharing aur site list bilkul theek hon — agar zaroori ho toh form **reactivate** karein.

![Form Builder settings with Who can use this form under Permissions](./images/mobile-app/site-or-form-visibility-permissions.png)

#### C. Contractors & Work Orders + Teammate Difference
- Work order assign karne se contractor ko **site access nahi milta** — contractor ko **dono** chahiye:
  1. Unki company **site** par assigned ho.
  2. **Work order** unhein assigned ho.
  *(Agar sirf work order banaya ho toh app mein kuch nahi dikhega.)*
- Agar ek user ko site dikh rahi hai aur teammate ko nahi, toh **dono ke sign-in emails compare karein** — alag contacts par alag **route lists** aur **form sharing rules** apply ho sakte hain, isliye saath-saath rakhe 2 phones par alag cheezein dikhna bilkul normal ho sakta hai.

#### D. Still Stuck? (Support Ko 4 Details Bhejein)
Yeh 4 details bhejne se support visibility rules direct trace karke solve kar deti hai:
1. App mein use hone wala **email address**
2. **Company ID**
3. Exact **site name**
4. Exact **form name**

---

### 2. How the System Actually Works (5-Layer Visibility Filter Chain)

```mermaid
flowchart TD
    USR["Mobile App Login (Email + Company ID)"] --> STALE{"Fresh Data Synced? (Reopen / Sign Out & In)"}
    STALE -->|"Site Check 1"| ACT{"Site Active & User's Company Assigned?"}
    ACT -->|"No"| HIDE["Hidden From App"]
    ACT -->|"Yes"| RTE{"Does Account Use Routes?"}
    RTE -->|"Yes"| INRTE{"Site in Active Route & User on Route List?"}
    INRTE -->|"No (Routes Filter Raw List)"| HIDE
    INRTE -->|"Yes"| FRM
    RTE -->|"No"| FRM{"At Least 1 Active Form Shared With User + Attached to Site?"}
    FRM -->|"Missing Sharing / Archived / No Form on Site"| HIDS["Both Form AND Site Hidden in Mobile App!"]
    FRM -->|"Form Builder: Who Can Use -> Submit -> Save"| SHOW["Site & Form Visible in Mobile App"]
```

#### System Architecture & Rules:
1. **Strict `AND` Visibility Pipeline (Sab Layers Pass Honi Chahiye):**
   - **Device layer:** Correct `Email + Company ID` + non-stale local cache.
   - **Site layer:** Site `Active` + Company assigned to site.
   - **Routes layer (Agar Enabled Ho):** Routes active hone par app raw site list **filter** karke sirf **active routes** ki sites dikhati hai (aur agar route person-restricted ho toh user route list mein hona lazmi hai).
   - **Form-Gated Site Visibility (`Key Rule`):** Site app mein tabhi list hoti hai jab us par kam az kam ek **`Active`** form ho **+** `Attached to Site` **+** **`Permissions > Who can use this form`** (`Everyone with my company code` / specific contacts) + **`Submit` -> `Save`** done ho!
2. **Two-Key Contractor Rule:**
   - Work Order assignment sirf job assign karta hai, **Site access grant nahi karta** — contractor ke liye site assignment hamesha zaroori hai.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Jab 2 field users ke phones par alag cheezein dikhein, toh sab se pehle dono ke **signed-in email addresses** check karein.
- Agar nayi site banayi hai lekin app mein nazar nahi aa rahi, toh check karein ke us par **kam az kam ek Active, Shared Form** attached hai (`Form Builder > Permissions > Who can use this form > Submit -> Save`).
- Agar account mein **Routes** feature use ho raha hai toh ensure karein ke site kisi **active route** mein add hui hai.
- Purane forms recreate karne se pehle check karein ke kahin form **deactivated/archived** toh nahi ho gaya.

---

## 4. Field Users Can't Create a New Site from the Mobile App
- **Article URL:** https://help.sitefotos.com/articles/cant-create-new-site-mobile-app
- **Last Updated:** December 19, 2026 (Article note: November 2026)

### Quick Summary (Asaan Lafzon Mein)
Mobile app mein field users (crews ya estimators) nayi site app ke **`Camera` tab** se banate hain. Agar woh nayi site add nahi kar pa rahe, toh iska matlab hai ke account ya employee settings mein **`New Site Creation`** aur **`Camera tab visibility`** off (ya default hidden) hain.

---

### 1. Before You Start & Urdglish Guide

**Before You Start:**
- Account **Settings** access karne ke liye aapka **main account holder** hona zaroori hai.
- Decide karein ke permission **sab employees** ko deni hai ya **sirf specific logon** ko.

#### Option A: Sab Employees Ke Liye On Karna (Global Settings)
1. Top-right apna **avatar** click karein aur **Settings** kholein.
2. **`App Settings`** tab open karein.
3. **`New Site Creation in the App`** ko **`Allow`** aur **`Camera tab visibility in the app`** ko **`Show`** par set karein, phir **`Save`** karein. Yeh sab employees par apply ho jata hai.

![Account App Settings showing New Site Creation and Camera tab visibility options](./images/mobile-app/new-site-account-app-settings.png)

#### Option B: Sirf Ek Employee Ke Liye On Karna (`CRM > Employees`)
1. **`CRM > Employees`** mein jayein aur us employee ka record kholein.
2. **`Mobile App Settings`** ke neeche:
   - **`Camera tab visibility in the app`** = **`Show`**
   - **`New Site Creation in the App`** = **`Allow`**
3. **`Save`** click karein.

![Employee Mobile App Settings showing New Site Creation and Camera tab visibility options](./images/mobile-app/new-site-employee-settings.png)

#### Result (App Mein Kaam Kaise Karta Hai?)
1. Employee app ko **close aur reopen** karta hai → **`Camera` tab** show ho jata hai.
2. Jab woh **`Camera` tab** se kisi aisi location par photo leta hai jo aapke account mein site **nahi** hai — ya maujooda site ke **geofence ke bahar** hai — toh woh us photo se **nayi site create** kar sakta hai.

---

### 2. How the System Actually Works (Inheritance, Email Matching & Geofence Rule)

```mermaid
flowchart TD
    LOG["Field User Signs Into Mobile App (Email + Company ID)"] --> MCH{"Does Login Email Match an Employee Record?"}
    MCH -->|"Yes"| EMP{"Employee Setting = Default or Explicit?"}
    EMP -->|"Explicit (Allow/Show or Prevent/Hide)"| USEEMP["Applies Employee-Level Mobile App Settings"]
    EMP -->|"Default (Use Account Setting)"| USEACC["Falls Back to Account Settings > App Settings"]
    MCH -->|"No (Uses Access Code + Unmatched Email)"| USEACC
    USEEMP -->|"Camera = Show & New Site = Allow + App Reopened"| CAM["Camera Tab Visible -> Photo Outside Site Geofence Creates New Site"]
```

#### System Architecture & Rules:
1. **Camera Tab + New Site Creation Coupling:**
   - App mein new site creation **`Camera` tab** ke andar se trigger hoti hai (jab location kisi existing site ke geofence ke andar na ho). Isliye `Camera tab visibility = Show` aur `New Site Creation = Allow` dono on hona zaroori hain.
2. **Email-Bound Policy Resolution (`Employee Settings` vs `Account Settings`):**
   - **Employee record** par lagayi gayi `Mobile App Settings` **sirf tabhi apply hoti hain jab user app mein usi exact email se signed in ho jo employee record par hai!**
   - Agar koi `Company ID` (access code) ke saath kisi **alag email** se login karta hai jo employee record se match nahi hota, toh uspe **Account / Global Mobile App Settings** apply hoti hain (employee restriction uspe nahi lagti — jaisa UI warning banner mein bhi likha hai).
3. **App Restart Sync:**
   - Settings save karne ke baad mobile app ko **close karke reopen** karna zaroori hai taake naya `Camera` tab aur permission load ho.

---

### 3. Practical Tips / Troubleshooting
- **Settings lagane ke baad bhi kaam nahi kar raha?** User se app mein **Sign out** karwa kar unke **employee record wale exact email** aur **Company ID** se dobara sign in karwayein, phir app close/reopen karein.
- Agar phir bhi masla aaye toh support ko **email address**, **Company ID**, aur **phone model** bhejein.

---

## 5. Camera Not Working in the Mobile App
- **Article URL:** https://help.sitefotos.com/articles/camera-not-working
- **Last Updated:** December 19, 2026

### Quick Summary (Asaan Lafzon Mein)
Sitefotos submissions mein photos sab se ahem hoti hain — agar camera open na ho toh poori visit ruk jati hai. Is article mein **most common se least common** fixes diye gaye hain: OS **Camera & Location permissions**, Apple devices par **`"Camera unavailable"`** resource lock, aur admin ke **`Camera` tab** settings.

![The iOS permission prompt asking to allow Sitefotos to access the camera](./images/mobile-app/camera-ios-permission-prompt.png)

---

### 1. Urdglish Guide (Ordered Fixes: Most Common → Least Common)

#### Fix 1: App Ki Permissions Check Karein (Sab Se Common)
- Pehli baar app open karne par Sitefotos **Camera** aur **Location** dono ki permission mangti hai. Agar dono mein se koi ek bhi deny ho jaye, toh camera nahi khulega.
- **iOS Rule:** iPhone/iPad **sirf ek baar** prompt dikhata hai (`Don't Allow` vs `Allow`). Agar ghalti se `Don't Allow` dab gaya, toh **camera dark rehta hai** jab tak aap Settings se manually on na karein.
- **Steps:** Phone ki **Settings** kholein → **Sitefotos** app dhoondein → **Camera access Allow** karein (aur Location check karein) → app **reopen** karein.

#### Fix 2: iPhone Ya iPad Par `"Camera unavailable"` Error
- Apple devices par is error ka matlab aksar yeh hota hai ke **koi aur app camera ko hold kiye hue hai**, chahe woh closed hi kyun na lag rahi ho.
- **Steps:**
  1. Camera use karne wali doosri apps band karein — iPad par **Split View** aur **picture-in-picture** apps bhi close karein.
  2. **App switcher** khol kar recently used apps swipe away (band) karein, phir Sitefotos reopen karein.
  3. Agar phir bhi message na jaye, toh **device restart** karein (yeh camera lock reliably release kar deta hai).

#### Fix 3: Photos Hamesha App Ke Camera Se Lein
- Phone ki apni camera app ki bajaye **form ke andar khulne wala camera** ya app ka **`Camera` tab** use karein.
- Is se photos khud **sahi site aur form ke sahi section par attach** ho jati hain aur **automatically upload** hoti hain.

#### For Administrators (`Camera` Tab vs New Site Creation)
- App ke **`Camera` tab** se li gayi photos user ko aapke account mein **nayi sites create** karne deti hain (agar site exist na karti ho ya user geofenced area ke bahar ho).
- Kisi ek user ke liye on/off karne ke liye unke **employee record** mein **`Mobile App Settings`** ke neeche **`New Site Creation in the App`** aur **`Camera tab visibility in the app`** set karein.

#### Still Not Working? (Support Ko Kya Bhejein)
Support ko yeh details bhejein:
- **Phone model** aur **iPhone / Android**
- Camera fail hone par **screen par exact kya message aata hai**
- Kya usi site par kisi **teammate ka phone kaam kar raha hai** ya nahi (yeh batane se problem jaldi identify hoti hai)

---

### 2. How the System Actually Works (OS Permission Gate & Hardware Lock)

```mermaid
flowchart TD
    OPN["User Opens Camera in Form or Camera Tab"] --> PRM{"OS Permissions: Camera + Location Allowed?"}
    PRM -->|"Denied (iOS Asks Only Once)"| DRK["Camera Stays Dark -> Enable in Phone Settings -> Sitefotos & Reopen App"]
    PRM -->|"Allowed"| HRD{"Apple Device: Another App Holding Camera?"}
    HRD -->|"Yes (Even Split View / PiP / Background)"| UNAV["Shows 'Camera unavailable' -> Close Apps in Switcher or Restart Device"]
    HRD -->|"No"| CAP["Sitefotos Camera Opens -> Auto-Attaches Photo to Site & Exact Form Spot + Auto-Uploads"]
    CAP -->|"Taken From Camera Tab Outside Site Geofence"| NEWS["Allows Creating New Site (Controlled by Employee Mobile App Settings)"]
```

#### System Architecture & Rules:
1. **Dual OS Permission Dependency (`Camera` + `Location`):**
   - App ko camera open karne ke liye camera aur location dono permissions chahiye hotin hain; iOS par one-time prompt deny hone ke baad bina Phone Settings update kiye dobara prompt nahi aata.
2. **Exclusive Hardware Camera Lock (iOS / iPadOS):**
   - Apple devices par hardware camera resource ko koi background/Split View/PiP app hold rakh sakti hai, jis par OS `"Camera unavailable"` throw karta hai — app switcher swipe ya device restart hardware lock free karta hai.
3. **In-App Capture Auto-Binding:**
   - Sitefotos camera se photo lene par site/form metadata aur upload flow khud attach ho jata hai (phone camera app se nahi).

---

### 3. Practical Tips (Kaam Ki Baatein)
- Naye phone par Sitefotos install karte waqt pehle prompt par **Camera** aur **Location** dono ko **Allow** karein.
- iPad users `"Camera unavailable"` aane par Split View aur Picture-in-Picture videos/calls check karke band karein, ya sidha device restart kar lein.
- Support ticket bhejte waqt hamesha check karke batayein ke kisi teammate ke phone par usi site par camera chal raha hai ya nahi.

---

## 6. Checking in, Completing forms, and Adding Photos On Site
- **Article URL:** https://help.sitefotos.com/articles/complete-a-form-on-site
- **Last Updated:** August 16, 2026

### Quick Summary (Asaan Lafzon Mein)
Sitefotos mobile app mein har site visit ek fixed rhythm par chalti hai: **Arrive hote hi Check In → Form fill → Photos add → Leave karne se pehle Submit & Check Out**. App is flow ko enforce karne ke liye kuch strict rules bhi lagati hai (jaise Time Tracking company mein pehle Clock In, ek waqt mein ek check-in, aur check out se pehle logout block).

![The Sites list in the mobile app sorted by distance](./images/mobile-app/visit-sites-sorted-by-distance.png)
*Sites are sorted by how far away they are right now.*

---

### 1. Urdglish Guide (Step-by-Step Visit + App Rules)

#### A. Visit Ka Step-by-Step Flow
1. App kholein aur apni job dhoondein (visit karne wali **site** ya aapko assigned **work order**).
2. Kaam wala form kholein aur site par pahunch kar **`Check in`** tap karein.
3. Form fill karein — **har required field** bharna zaroori hai (bina unke form submit nahi hoga).
4. Jahan form pooche wahan **photos** add karein — app ke andar se hi lein taake woh form ke sahi spot par attach hon.
5. Form **`Submit`** karein aur nikalne se pehle **`Check out`** karein.

![A form open on site with services checked and a note entered](./images/mobile-app/visit-form-services-and-note.png)
*Services checked and a note entered.*

#### B. 3 Rules Jo App Khud Enforce Karti Hai
1. **One Check-In at a Time:** Ek waqt mein aap ek site ke ek hi form par checked in reh sakte hain. Naya form shuru karne ke liye pehle current form se check out karna hoga (bhool jayein toh app remind bhi karti hai).
2. **Clock In Before Check In:** Agar aapki company **Sitefotos Time Tracking** use karti hai, toh kisi form mein check-in karne se pehle app aapko **`Time` screen par Clock In** karne ko kahegi.
3. **Check Out Before Log Out / Language Switch:** Jab tak aap checked in hain, tab tak aap **Sign out** ya **language switch** nahi kar sakte — pehle check out karna zaroori hai.

![The Sites list with a confirmation toast reading Form submitted successfully](./images/mobile-app/visit-submission-confirmation.png)
*The confirmation after a successful submission.*

#### C. Check-In Aur Check-Out Kyun Zaroori Hain?
- Aapke check-in aur check-out times visit ka official record bante hain:
  - Company aur clients ko dikhne wali **reports** mein show hote hain
  - Log kiye gaye kaam ke **service times** set karte hain
  - **Work orders** par dikhate hain ke job waqai kab hui thi.
- **Best Habit:** Site par pahunchte hi truck se hi form khol kar **Check in** kar lein, phir phone rakh kar kaam karein, aur aakhir mein photos/form submit karke **Check out** karein (ghar ja kar baad mein check in mat karein).

---

### 2. How the System Actually Works (App State Gates & Time Recording)

```mermaid
flowchart TD
    ARR["Arrive on Site (Sites Sorted by Distance)"] --> TT{"Company Uses Sitefotos Time Tracking?"}
    TT -->|"Yes & Not Clocked In"| CLK["Blocked -> Must Clock In on Time Screen First"]
    CLK --> CI["Tap Check In on Form"]
    TT -->|"No or Already Clocked In"| CI
    CI -->|"Active Check-In Lock"| LCK["Blocks: Starting 2nd Form / Signing Out / Switching Language"]
    CI --> FL["Fill All Required Fields + Take In-App Photos"]
    FL -->|"Missing Required Fields"| BLK["Submit Blocked"]
    FL -->|"All Required Complete -> Submit & Check Out"| DONE["Form Submitted + Releases Check-In + Records Service Times & Report Timestamps"]
```

#### System Architecture & Rules:
1. **Proximity Sorting (`Distance`):**
   - `Sites` screen device location se har site ka distance calculate karke sab se qareebi sites upar dikhati hai (`3,2 km`, `5,6 km`, etc.).
2. **Pre-Condition & Lock Chain:**
   - **Pre-Check-In Gate (Optional):** Agar company Time Tracking use karti hai toh pehle `Clock In` state verify hoti hai.
   - **Active Check-In State:** Check-in hote hi session lock lag jata hai jo `2nd Form`, `Sign Out`, aur `Language Switch` ko block rakhta hai jab tak `Check Out` (ya `Clear Out`) na ho.
   - **Required Fields Gate:** Required fields fill kiye bina form submit nahi hota.
3. **Timestamp Propagation:**
   - Check-in / Check-out timestamps seedha **reports**, **service times**, aur **work order execution records** ko feed karte hain.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Site par pahunchte hi sab se pehle **Check in** karein, aur kaam khatam hone ke baad photos/notes bhar kar **Check out** karein — is se service duration bilkul real aur accurate record hoti hai.
- Agar app **Sign out** ya **Language change** karne se rok rahi hai, toh check karein ke aap kisi form par checked in toh nahi hain.
- Agar company Time Tracking use karti hai aur form par Check In nahi ho raha, toh pehle **`Time`** tab par ja kar **Clock In** karein.

---

## 7. Signing in to the Sitefotos Mobile App
- **Article URL:** https://help.sitefotos.com/articles/mobile-app-sign-in
- **Last Updated:** August 16, 2026

### Quick Summary (Asaan Lafzon Mein)
Sitefotos mobile app mein sign in karne ke liye **password ki zaroorat nahi hoti** — aapko sirf apna registered **Email address** aur **Company ID** (ya **Short ID**) chahiye hota hai.

![The Sitefotos mobile app sign-in screen asking for an email address and Company ID](./images/mobile-app/sign-in-blank-screen.png)
*The sign-in screen asks for your email address and your Company ID.*

---

### 1. Urdglish Guide (What You Need, Sign-In & Admin Rules)

#### A. Login Ke Liye Kya Chahiye?
1. **Work Email Address:** Bilkul wahi email jo aapki company ne Sitefotos mein aapke record par save kiya hai.
2. **Company ID (ya Short ID):** Yeh code aapki company ka Sitefotos account identify karta hai. Welcome email mein **`Company ID`** ke saath ek chhota **`short id`** bhi hota hai — **dono ek hi tarah kaam karte hain**.
3. **Contractors Welcome Email:** Agar aap contractor ke taur par setup hue hain, toh **`Sitefotos: Login and Get the App!`** subject wali email dekhein (is mein Company ID aur app download links hote hain).

#### B. Sign In Karne Ke 4 Steps
1. App Store ya Google Play se **Sitefotos** app install karke open karein.
2. **`Email address`** field mein apna registered email likhein.
3. **`Company ID`** field mein apna Company ID ya short id likhein.
4. **`Setup Sitefotos`** tap karein.

![The sign-in screen with an email address and Company ID entered](./images/mobile-app/sign-in-filled-screen.png)
*Both fields filled in and ready to go.*

#### C. Sign In Na Ho Paaye Toh Kya Check Karein?
- **Email Address Check:** Personal email dalne ya spelling mistake ki wajah se sign-in fail hota hai — admin se account par saved exact email confirm karein.
- **Case-Sensitive Company ID:** Lamba Company ID **case sensitive** hota hai (chhote/bade letters ka farq parta hai), isliye type karne ki bajaye welcome email se **copy-paste** karein ya **short id** use karein.
- **Fresh Welcome Email (1-Per-Hour Limit):** Admin Sitefotos se fresh welcome email resend kar sakta hai — lekin yaad rakhein ke system **har shakhs ko 1 ghante mein maximum 1 login email** bhejta hai (usi ghante mein doosri request par email nahi aayegi).

#### D. Administrators Ke Liye Checklist
- Backoffice mein **`Settings > Profile`** tab par account ka **Company ID** aur **Short ID** (har ek ke saath copy button) mojood hai — case-sensitive hone ki wajah se copy karke share karein.
- Team member sign in na kar paaye toh check karein:
  1. Unka contact aapke account mein exist karta hai aur **active** hai.
  2. Contact par **email spelling** bilkul sahi hai.
  3. Woh aapke account ka sahi **Company ID** use kar rahe hain.
- **Contractors Special Rule:** Contractor ko welcome email send karne se pehle unke contact par **contractor access code** assigned hona zaroori hai (details *Giving Contractor Access* mein hain).

---

### 2. How the System Actually Works (Passwordless Auth, Case Sensitivity & Rate Limit)

```mermaid
flowchart TD
    USR["User Opens Mobile App"] --> INP["Enters Email + Company ID / Short ID -> Tap 'Setup Sitefotos'"]
    INP --> VAL{"Email Active & Matches Contact + Exact Case-Sensitive Company/Short ID?"}
    VAL -->|"Yes"| LOG["Signs Into Mobile App (No Password Needed)"]
    VAL -->|"Email Typo / Inactive Contact / Case Mismatch"| FAIL["Sign-In Fails"]
    ADM["Admin Checks Settings > Profile (Copy IDs) & Contacts"] -->|"Contractor?"| ACC{"Contractor Access Code Assigned?"}
    ACC -->|"No"| BLK["Cannot Send Welcome Email Yet"]
    ACC -->|"Yes"| SND["Resend Welcome Email"]
    ADM -->|"Employee"| SND
    SND -->|"Rate Limit: Max 1 Email / Person / Hour"| EM["Sends 'Sitefotos: Login and Get the App!'"]
```

#### System Architecture & Rules:
1. **Company ID = Short ID Equivalence (Case-Sensitive):**
   - Long `Company ID` aur `Short ID` dono ek hi account par resolve hote hain, lekin matching **case-sensitive** hai — isliye copy button ya paste use karna zaroori hai.
2. **Welcome Email Rate Limit (1 Email / Person / Hour):**
   - System **har shakhs ko 1 ghante mein zyada se zyada 1 login email** send karta hai; usi ghante ke andar doosri resend request par doosri email send nahi hoti.
3. **Contractor Access Code Prerequisite:**
   - Employee ke baraks, **contractor** contact par welcome email tab tak send nahi ho sakti jab tak usay **contractor access code** assign na ho.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Field users ko Company ID WhatsApp ya text par type karke bhejne ki bajaye **`Settings > Profile`** ke copy button se copy-paste karke dein (taake case mismatch na ho), ya asani ke liye **Short ID** dein.
- Agar welcome email abhi-abhi bheji thi aur phir resend ki lekin nahi aayi, toh **1 ghante** ki rate limit ka dhyan rakhein.
- Contractor ke setup par hamesha pehle **contractor access code** assign karein, phir welcome email bhejein.
