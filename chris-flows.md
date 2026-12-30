# Module: Chris Flows

> **Flow Series:** Sitefotos Onboarding Flow Blueprints (Scope 1 · Scope 2 · Scope 3)  
> **Reference Portal:** https://help.sitefotos.com  
> **Included Formats:** Urdglish Guide + Interactive Mermaid Workflows + Official v2 PDFs  
> **Guide Language:** Urdglish (Roman Urdu + English)

## Items Index
1. [Onboarding Flow 1 · Basic Operations (Scope 1 of 3)](#1-onboarding-flow-1-basic-operations-scope-1-of-3)
2. [Onboarding Flow 2 · Pricing Modules (Scope 2 of 3)](#2-onboarding-flow-2-pricing-modules-scope-2-of-3)
3. [Onboarding Flow 3 · Full Suite (Scope 3 of 3)](#3-onboarding-flow-3-full-suite-scope-3-of-3)

---

## 1. Onboarding Flow 1 · Basic Operations (Scope 1 of 3)

- **Source:** [Sitefotos Onboarding Flow · Scope 1 of 3: Basic Operations](https://help.sitefotos.com#chris-flow-basic-operations)
- **PDF:** [Sitefotos Onboarding Flow 1 · Basic Operations (v2 PDF)](./pdfs/chris-flows/Sitefotos_Onboarding_Flow_1_Basic_Operations_v2.pdf)
- **Last Updated:** Version 2 · Last verified December 19, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
**Scope 1 of 3 (`Basic Operations`)** un teams ke liye hai jo chahti hain ke unki crews aur contractors field se **photos**, **check-ins**, aur **completed forms** bhej sakein — taake har kaam ka pakka **proof of service** record ho. Is scope mein abhi kisi cheez ki **pricing nahi hoti** (na pay rates, na pricing contracts, na invoices). Har step pichle step par build karta hai, isliye **Step 1 se Step 7 tak bilkul tarteeb (order) mein follow karein**.

#### 3 Onboarding Scopes Comparison
| Scope | Kya Shamil Hai | Kab Use Karein |
| :--- | :--- | :--- |
| **1 · Basic Operations** | **Sites**, **people**, **forms**, **routes**, **mobile app**, **reporting** | Jab sirf field reporting, photos aur forms proof chahiye (no billing yet) |
| **2 · Pricing Modules** | Adds **estimates**, **contracts**, **work orders**, **time tracking**, **accounting** | Jab jobs price karni hon, client invoices aur contractor bills banane hon |
| **3 · Full Suite** | Adds **Snow Command Center 2**, **Site Observations**, **API integrations** | Jab storm desk, pinned inspection issues, aur external software sync chahiye |

---

### 2. Visual Workflow (Basic Operations at a Glance)
Steps `1` se `5` website par sirf ek baar set up hote hain. Step `6` field mein Mobile App par hota hai, aur Step `7` par aap office mein results review karte hain.

```mermaid
flowchart TD
    subgraph WEB["SET UP IN THE WEBSITE (Steps 1-5)"]
        S1["1. Sites: One at a time, Bulk upload, Bulk Actions"]
        S2["2. People: Roles first, then records"]
        S3["3. Resource Catalog: Items your forms will show"]
        S4["4. Forms: Last setup step — no form, no site in app"]
        S5["5. Routes: Optional — limits what each person sees"]
        S1 --> S2 --> S3 --> S4 --> S5
    end

    subgraph FIELD["IN THE FIELD (Step 6)"]
        S6["6. Mobile App: Email + Company ID, no password"]
    end

    subgraph REVIEW["REVIEW (Step 7)"]
        S7["7. Reporting: Three views of every submission"]
    end

    S5 --> S6 --> S7

    S1 --> D1A["Geofence and Site Detail"]
    S1 --> D1B["Internal Managers - up to 3"]

    S2 --> D2A["Employees: field crew and web users + roles"]
    S2 --> D2B["Companies: organizations people belong to"]
    S2 --> D2C["Contractors: internal your Company ID or external"]
    S2 --> D2D["Clients: up to 3 per site"]

    S3 --> D3A["Item Name: what the crew sees"]
    S3 --> D3B["Service Type: links the service to pricing"]

    S4 --> D4A["Service and Material fields -> Service History"]
    S4 --> D4B["Text, checklist and photo fields -> Reports"]
    S4 --> D4C["Who can use it, which sites, check in/out"]
    S4 --> D4D["Email Recipients get a copy"]

    S5 --> D5A["Employees and internal contractors only"]
    S5 --> D5B["No routes: all sites within 30 miles"]

    S6 --> D6A["Check in -> complete form -> photos -> submit"]

    S7 --> D7A["Service History: approve, reject, manage"]
    S7 --> D7B["Reports: Forms Report, Forms to Table"]
    S7 --> D7C["Livemap: activity up to the past week"]
```

---

### 3. Gather This Before You Start (Shuru Karne Se Pehle Taiyari)
Setup start karne se pehle yeh `6` cheezein ikathi kar lein taake onboarding rukawat ke baghair complete ho:

| Item | Kya Ikatha Karna Hai |
| :--- | :--- |
| **Site list** | Har location ka **name**, **street address**, **city**, **state**, aur **zip**. |
| **Office users** | Website login kis kis ko chahiye, aur har banda kya dekh ya change kar sakta hai. |
| **Field crew** | Har field bande ka **first name**, **last name**, aur **email**. |
| **Contractors** | Kaun se contractors aapki **payroll (1099 / internal)** par hain aur kaun **outside companies (external)** hain + unka existing **Sitefotos Company ID** (agar pehle se account hai). |
| **Clients** | Jin client companies aur contact logon ko aap reports bhejte hain. |
| **Current paperwork** | Jo services aap perform karte hain aur jo forms/checklists crews aaj kal use karti hain. |

---

### 4. Step 1: Create Your Sites (Apni Sites Banayein)
Sitefotos mein **har cheez ek Site se jurti hai**. Forms, log (people), maps, aur reports sab site ke saath attach hote hain.

| Screen Term | Asaan Matlab (Urdglish) |
| :--- | :--- |
| **Site** | Woh physical property/location jahan aapki team kaam karti hai, photos leti hai, aur forms submit karti hai. |
| **Geofence** | Site ke gird draw ki gayi boundary. Crews sirf is boundary ke **andar** aane par hi check in kar sakti hain. |
| **Site Detail** | Site ke naam par click karne se khulne wala page. Yahan `Site Information`, `Client Information` aur `Internal Managers`, `Contractors`, `Maps`, `Files/Docs`, aur `Activity` milte hain. |
| **Internal Managers** | Aapki team ke **zyada se zyada 3 log** jo is site ke zimmedar hain. |

#### Sites Add Karne Ke 3 Tareeqay
1. **One at a time:** `Sites` page par **`New Site`** click karein, address suggestion select karein, **geofence** adjust karein, aur save karein.
2. **Bulk upload:** `Sites` page se spreadsheet upload karein. Required columns hain: **`Name`**, **`Address`**, **`City`**, **`State`**, aur **`Zip`**.
3. **Bulk Actions:** Kayi sites tick/select karne par **`Bulk Actions`** unlock hota hai — is se aap ek saath sab par **managers**, **clients**, **contractors**, **service levels**, ya **forms** assign kar sakte hain.

> **Tip:** Clients aur contractors **Step 2** mein bante hain. Jab woh ban jayein toh har site ko alag kholne ke bajaye wapas **`Bulk Actions`** par aa kar sab ko ek saath assign karein.

**Linked Guides:**
- [Adding Sites and Managing Site Details](https://help.sitefotos.com/articles/adding-sites)
- [Site Leads: How are They Different from Sites?](https://help.sitefotos.com/articles/site-leads-how-are-they-different-from-sites)

---

### 5. Step 2: Create Your People (Employees, Companies, Contractors & Clients)
Yahan **4 qisam ke records** bante hain: **Employees**, **Companies**, **Contractors**, aur **Clients**. Yahi records decide karte hain ke kaun kya dekh aur kar sakta hai.

#### 2a · Employees, Roles aur Permissions
- **Field employees:** Sirf **first name**, **last name**, aur **email** chahiye (`CRM > Employees > New Employee`).
- **Website users:** Inhein employee ke **Website Login Permissions** card mein **`User Role`** aur **`Default Page`** bhi chahiye hota hai.
- **Roles pehle set karein:** Apni profile picture se **`Settings`** kholein → **`Roles`** tab par jayein → existing roles edit karein ya naye banayein. Har role decide karta hai ke banda kaun se modules dekhega aur kya change kar sakega. Iske baad wapas har employee par aa kar role assign karein.
- **Web user ko specific sites tak mehdood karna:** **`Settings > Permissions`** tab par **`Restrict user to assigned sites`** tick karein. Ab woh user sirf wohi sites dekhega jahan woh **Internal Manager** hai.
- **Mobile App Settings:** Har employee record par mojood Mobile App Settings control karti hain ke app mein **time tracking** ho gi ya nahi, woh app se **nayi site create** kar sakta hai ya nahi, aur kya usay **Camera tab** dikhega.

#### 2b · Companies
Contractors aur clients individual log hote hain, aur har banda kisi **organization** se belong karta hai — woh organization **`Company`** kehlati hai. Companies aap **`CRM > Companies`** se banate hain, ya kisi contractor/client ko create karte waqt on the fly bana sakte hain.

#### 2c · Contractors (Internal vs External)
| Point | Internal Contractor | External Contractor |
| :--- | :--- | :--- |
| **Who** | Aapki payroll par log, maslan **1099 workers** | Outside companies jinhein aap subcontract dete hain |
| **Sitefotos Account** | Zaroori **nahi**. Yeh **aapki Company ID** se sign in karte hain | **Zaroori hai.** **`Create Sitefotos Account`** click karein, ya unka mojooda account unki **Company ID** se link karein |
| **Routes (Step 5)** | Inhein routes assign **ho sakte** hain | Inhein routes assign **nahi ho sakte** |

- Contractor ke profile ya **Site Detail** se sites assign karein. Ek contractor ko **sirf wohi sites** nazar aati hain jo usay assigned hon aur un par lage forms.
- **`Contractor Compliance`** use karein **W-9s** aur **insurance certificates** collect aur track karne ke liye.

#### 2d · Clients
Clients woh log hain jin ke saath aap service records aur (baad mein) invoices share karte hain. Inhein **`CRM > Clients`** mein banayein, unki **Company** select karein, aur phir har site par **`Client Information`** ke niche **zyada se zyada 3 clients** assign karein.

> **Tip:** Har site par abhi se ek client add kar dein, chahe aap abhi invoicing na bhi kar rahe hon. **Scope 2 (Pricing Modules)** mein invoice banane ke liye site par client hona zaroori hota hai.

**Linked Guides:**
- [Employees: Setup](https://help.sitefotos.com/articles/employees-setup)
- [Employees: Roles & Permissions](https://help.sitefotos.com/articles/employees-roles-permissions)
- [Employees: Give Several Employees a Website Login at Once](https://help.sitefotos.com/articles/employees-bulk-assign-login-role)
- [Limit Which Sites an Employee Can See (Mobile App and Website)](https://help.sitefotos.com/articles/limit-employee-site-access)
- [New User Onboarding Guide](https://help.sitefotos.com/articles/onboarding-guide)
- [Contractors & Compliance](https://help.sitefotos.com/articles/contractors-compliance)
- [How to Link an Existing Contractor Account](https://help.sitefotos.com/articles/how-to-link-an-existing-contractor-account)
- [Giving a Contractor Access to the Mobile App](https://help.sitefotos.com/articles/contractor-mobile-app-access)
- [Internal vs External Contractors](https://help.sitefotos.com/articles/internal-vs-external-contractors)

---

### 6. Step 3: Set Up Your Resource Catalog
**Forms resource items se bante hain**, isliye Resource Catalog forms se pehle aata hai. Naye account par yeh **khali (empty)** start hota hai.

| Catalog Term | Asaan Matlab (Urdglish) |
| :--- | :--- |
| **Resource Catalog** | **`Resources > Resource Catalog`** par ek hi unified library — jahan aapki crews jo kaam ya samaan use karti hain woh save hota hai. Har item **`Service`**, **`Equipment`**, **`Material`**, ya **`Labor`** hota hai. |
| **Item Name** | Jo naam aapki crew ko Mobile App mein form par dikhta hai — maslan **`PLOW LOTS`**. |
| **Service Type** | Pehle **`Internal Services`** kehlata tha. Yeh woh category hai jo field mein report hui service ko pricing se jorti hai — maslan **`Push Lots`**. Aap jitni chahein bana sakte hain. |

- Basic Operations ke liye sirf wohi items add karein jo aapke forms par dikhne hain.
- Har item ki **`Service Type`** dhyan se choose karein: abhi iska koi extra kharcha nahi hai, lekin agar aap baad mein **Pricing Modules (Scope 2)** add karenge toh yahi matching pricing ko automatic chalayegi.

> **Example:** Crew form par **`PLOW LOTS`** (Item Name) tap karti hai. Sitefotos isay **`Push Lots`** (Service Type) ke tor par record karta hai. Baad mein pricing contract us site par har `Push Lots` service ko automatic price kar deta hai.

> **Tip:** Agar aapko **`Resources`** ke niche **`Service Types`** nazar na aaye, toh apne account admin se role mein isay enable karwayein.

**Linked Guides:**
- [Resource Catalog: Creating and Managing Items](https://help.sitefotos.com/articles/resource-catalog-creating-and-managing-items)
- [Resource Catalog: How to Import Data](https://help.sitefotos.com/articles/resource-catalog-how-to-import-data)

---

### 7. Step 4: Build and Assign Forms
Yeh aakhri setup step hai. **Jab tak kisi site par kam az kam ek form assign na ho, woh site Mobile App mein nazar nahi aati.**

Form Builder **3 stages** mein kaam karta hai: phone preview par fields drag karein → unhein arrange aur customize karein → save and assign karein.

#### Which Fields Go Where (Kaun Si Field Kahan Jaati Hai)
| Field Type | Yeh Kya Record Karta Hai | Results Kahan Nazar Aate Hain |
| :--- | :--- | :--- |
| **Service** | Mukammal shuda service — checkbox ke tor par ya **people and hours** (kitne logon ne kitni der kaam kiya) | **Service History**, aur **Reports** |
| **Material / Multiple Materials** | Use hone wala material aur uski **quantities** | **Service History**, aur **Reports** |
| **Text, Number, Checkboxes, Select** | Answers, notes, aur checklist items | Sirf **Reports** mein |
| **Photo, Signature, Sketch** | Site par capture kiya gaya proof | **Photos** aur **Reports** |
| **Crew / Crew Lead** | Crew mein kaun-kaun shamil tha | Logged **services ke saath** |
| **Site Info** | App mein site notes, hours aur site map dikhata hai | **Crew ke phone** par |

> **Two Common Forms:**
> 1. **Standard Service Form:** Before photo → har service ke liye `Service` fields → After photo.
> 2. **Time & Material (T&M) Form:** `Crew Lead` → `Service` fields (people & hours par set) → `Material` fields quantities ke saath.

#### Save and Assign Settings (Zaroori Settings)
- **Who can use this form:** **`everyone`**, **`employees only`**, **`contractors only`**, ya **`specific people`**.
- **Form applies to these sites:** Woh sites jahan yeh form app mein dikhega.
- **Compliance:** **`Require Check In / Out`** lagane se users ko start par Check In aur end par Check Out karna lazmi ho jata hai; zyada der check-in rehne par alert lagayein, ya phone ki **gallery se photo uploads block** karein.
- **Email Recipients:** Har submitted form ki copy kis ko milegi — app user, assigned contractor, **Managers 1–3**, **Clients 1–3**, aur koi bhi additional email jo aap type karein.

> **Show a site map in the app:** Form mein **`Site Info`** field daalein, site ko map assign karein, aur **`Site Detail`** page par mobile sharing ON karein (**phone icon green ho jata hai**). Yeh **ek-ek site** par alag se hota hai.

> **Tip:** Agar form ko specific logon tak mehdood karna ho, toh pakka karein ke **`everyone`** option selected **na** ho — warna woh aapke chune hue logon ko override kar dega!

**Linked Guides:**
- [Form Builder Field Types Explained](https://help.sitefotos.com/articles/form-builder-field-types)
- [Form Report Links you Receive by Email](https://help.sitefotos.com/articles/form-report-links)
- [Adding Sites and Managing Site Details](https://help.sitefotos.com/articles/adding-sites)
- [Service Forms and T&M Forms, Step by Step](https://help.sitefotos.com/articles/service-and-tm-forms)
- [Forms FAQ](https://help.sitefotos.com/articles/forms-faq)
- [Form Emails Aren't Reaching a Shared Mailbox](https://help.sitefotos.com/articles/form-emails-not-reaching-shared-mailbox)

---

### 8. Step 5: Group Sites With Routes
**Routes** decide karte hain ke app mein har banda kaun si sites dekhega. Yeh optional hain, lekin jin teams ke paas chand se zyada sites hon woh taqreeban sab routes use karti hain.

- **Without routes:** Field users **30 miles** ke andar ki har site dekhte hain aur site ke **geofence** ke andar aate hi check in ya service log kar sakte hain.
- **With routes:** Ek banda **sirf wohi sites** dekhta hai jo usay assigned routes par mojood hon.
- **Setup:** Route banayein, naam aur category dein (maslan **`Snow Route`**), uski sites add karein, aur assign karein — ya toh **`Routes`** page se ya **employee profile** se.
- **Eligibility Rule:** Routes sirf **employees** aur **internal contractors** ko mil sakte hain. **External contractors ko routes nahi mil sakte** kyunke woh apne Sitefotos accounts mein kaam karte hain.
- **Default Site List:** Employee profile ke **Routes** section mein checkbox: checked rakhein toh assigned routes **plus** nearby site list dono dikhengi; uncheck karein toh **sirf assigned routes** dikhengi.

**Linked Guides:**
- [Routes](https://help.sitefotos.com/articles/routes)
- [Routes: Drive Times](https://help.sitefotos.com/articles/routes-drive-times)
- [Limit Which Sites an Employee Can See (Mobile App and Website)](https://help.sitefotos.com/articles/limit-employee-site-access)

---

### 9. Step 6: Get Your Team on the Mobile App
**Mobile App mein koi password nahi hota.** Har banda apne **email address** aur aapki **Company ID** se sign in karta hai.

- Aapki **Company ID** (aur chhoti **Short ID**) **`Settings > Profile`** par copy button ke saath milti hai — poori team ke liye yeh **ek hi ID** hoti hai.
- Ek shared email kaam kar sakta hai, lekin best yeh hai ke **har bande ka apna employee record** banayein aur woh apni email se sign in kare — is se har check-in, photo, aur service sahi bande se tag hoti hai.
- Password sirf **website** ke liye hota hai.
- **Field flow:** App mein site kholein → **Check in** → photos ke saath form complete karein → **Submit**.

**Linked Guides:**
- [Signing in to the Sitefotos Mobile App](https://help.sitefotos.com/articles/mobile-app-sign-in)
- [Checking in, Completing forms, and Adding Photos On Site](https://help.sitefotos.com/articles/complete-a-form-on-site)
- [Clearing Out of a Form or Site You Are Checked Into](https://help.sitefotos.com/articles/clear-out-of-a-form)
- [Why is a Site or Form Not Showing in the Mobile App?](https://help.sitefotos.com/articles/site-or-form-not-showing)
- [Camera Not Working in the Mobile App](https://help.sitefotos.com/articles/camera-not-working)

---

### 10. Step 7: Review What Comes Back
Field se aane wali har submission **3 jagahon** par milti hai, aur har jagah ek alag sawal ka jawab deti hai:

| Where | Yeh Kya Jawab Deta Hai | Aap Yahan Kya Kar Sakte Hain |
| :--- | :--- | :--- |
| **Service History** | Kaun si services huin, kahan huin, kis ne aur kab kein | Service rows ko **approve**, **reject**, aur manage karein. Office staff web se bhi photos ke saath services submit kar sakti hai. |
| **Reports** | Field se submit hua sab kuch table ki shakal mein | **`Forms Report`:** date range ke andar har submitted form aur uski **PDF**.<br>**`Forms to Table`:** har form field ek column ban jaati hai; ticked items **`COMPLETED`** aur unticked **`NOT COMPLETED`** dikhati hain. |
| **Livemap** | Is waqt field mein kya ho raha hai | Pichle **1 hafte** tak ki field aur office activity dekhein, filters aur map layers ke saath. |

- **Report run karne ka path:** **`Reports`** → **`Select Report`** → **Start / End dates** set karein → **`Go`**. Agar report khali lage, toh dates ka range barha (widen) karein.

**Linked Guides:**
- [Service History Statuses Explained](https://help.sitefotos.com/articles/service-history-statuses)
- [Reports](https://help.sitefotos.com/articles/reports)
- [Livemap: Keep Up With your Field Team](https://help.sitefotos.com/articles/live-map)
- [Photos: How to Manage Your Dashboard](https://help.sitefotos.com/articles/photos-management)
- [Service History for Basic Operations](https://help.sitefotos.com/articles/service-history-basic-operations)

---

### 11. You're Onboarded When (Basic Operations Complete Checklist)
Jab yeh **8 points** poore ho jayein, samjhein **Scope 1 (Basic Operations)** ready hai:

- [ ] Har site bani hui hai — apni **geofence**, **client**, aur **internal managers** ke saath
- [ ] **Roles** set hain, aur website use karne wale har employee ke paas apna role hai
- [ ] **Contractors** created/linked hain (ya unhein accounts mile hue hain) aur unhein sites assigned hain
- [ ] Aapke **Resource Catalog** items mojood hain, har ek par sahi **`Service Type`** laga hai
- [ ] Har active site par kam az kam ek **form** laga hai, **email recipients** set hain
- [ ] **Routes** assigned hain (agar aap routes use karte hain)
- [ ] Har crew member ne sign in karke ek **test form** submit kar diya hai
- [ ] Woh test submission **`Service History`**, **`Reports`**, aur **`Livemap`** mein nazar aa rahi hai

> **Ready for more?** **Pricing Modules (Scope 2)** isi setup par aage build karta hai taake estimates, proposals, pricing contracts, work orders, time tracking, aur accounting shamil ho sakein.

---

## 2. Onboarding Flow 2 · Pricing Modules (Scope 2 of 3)

- **Source:** [Sitefotos Onboarding Flow · Scope 2 of 3: Pricing Modules](https://help.sitefotos.com#chris-flow-pricing-modules)
- **PDF:** [Sitefotos Onboarding Flow 2 · Pricing Modules (v2 PDF)](./pdfs/chris-flows/Sitefotos_Onboarding_Flow_2_Pricing_Modules_v2.pdf)
- **Last Updated:** Version 2 · Last verified December 19, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
**Scope 2 of 3 (`Pricing Modules`)** un teams ke liye hai jo Sitefotos mein **mukammal pricing, invoicing aur contractor billing** chalana chahti hain: job estimate banana → branded proposal bhejna → accepted estimate se pricing contract ya work order banana → aur field reports se client invoices aur contractor bills generate karna. Yeh sab ek mukammal **Basic Operations (Scope 1)** setup par build hota hai.

> **The Whole Flow in One Line:**  
> **Resource Catalog** banayein → **Estimates** mein jobs price karein → **Proposals** bhejein → acceptance par **Pricing Contracts** ya **Workorders** generate karein → crews services report karein → **Service History** mein review karein → **Invoices** aur **Bills** mein consolidate karein → **QuickBooks** bhejein ya export karein.  
> *(Agar aap pricing Sitefotos ke bahar karte hain, toh Estimates aur Proposals skip karke seedhe Pricing Contracts aur Workorders bana sakte hain!)*

#### The One Idea That Makes Pricing Work: Service Types
Sitefotos kisi bhi service ko **`Service Types`** match karke price karta hai. Crew form par **Item Name** tap karti hai; woh item ek **Service Type** se belong karta hai; pricing contract mein ussi **Service Type** ki row hoti hai; aur **Service History** us row se service ko price karti hai. **Agar Service Types match nahi karenge, toh service price nahi hogi (`$0` / no price).**

```mermaid
flowchart LR
    A["Form item: PLOW LOTS"] --> B["Service Type: Push Lots"]
    B --> C["Contract row: Push Lots ($/push)"]
    C --> D["Service History: Priced Row"]
```

---

### 2. Visual Workflow (Pricing Modules at a Glance)
Steps `1` se `7` ek baar **Set Up Pricing** mein configure hote hain. Uske baad field mein report hone wali har service Steps `8` se `10` follow karti hai.

```mermaid
flowchart TD
    subgraph SETUP["SET UP PRICING (Steps 1-7)"]
        P1["1. Resource Catalog: Cost, price and Service Type on every item"]
        P2["2. Estimates: Every line needs a Service Type"]
        P3["3. Proposals: Send, revise, Accept & Sign"]
        P4["4. Pricing Contracts: Client side and Contractor side"]
        P5["5. Workorders: From estimates, by hand, or on a schedule"]
        P6["6. Pay Rates: Most specific rate wins"]
        P7["7. Time Tracking: Burden, overtime, payroll period"]
        P1 --> P2 --> P3 --> P4 --> P5 --> P6 --> P7
    end

    subgraph FIELD["IN THE FIELD"]
        SF["Services Reported: Forms, work orders, mobile app"]
    end

    subgraph BILLING["REVIEW AND BILL (Steps 8-10)"]
        P8["8. Service History: Logged -> Approved -> Locked"]
        P9["9. Accounting: Invoices for clients, Bills for contractors"]
        P10["10. QuickBooks: Sites, clients, contractors, items linked"]
        P8 --> P9 --> P10
    end

    P7 --> SF --> P8

    P1 --> L1["QuickBooks sync, Import .xlsx, or New Item"]
    P2 --> L2A["Snow & Ice / Recurring -> Pricing Contracts"]
    P2 --> L2B["One-Time Project -> Workorders"]
    P3 --> L3A["Templates, sections, colors"]
    P3 --> L3B["Client accepts, rejects or requests revision"]
    P4 --> L4A["Row Service Type = form item Service Type"]
    P4 --> L4B["Tiers, seasonal and monthly installments"]
    P5 --> L5A["Standard or Parent/Child"]
    P5 --> L5B["NTE limits for client and contractor"]
    P6 --> L6["Trade + Service Type + Equipment -> ... -> Default"]
    P7 --> L7["Detail, Employee, Services, Time Clock views"]
    SF --> LSF["Priced automatically from contracts"]
    P8 --> L8A["Events, snow totals, people and hours"]
    P8 --> L8B["Contractor service summaries"]
    P9 --> L9A["Payment terms: contract -> client/contractor -> default"]
    P9 --> L9B["Email, PDF, Payment Settlement"]
    P10 --> L10["Export To QB"]
```

---

### 3. Gather This Before You Start
| Requirement | Kya Taiyar Rakhein |
| :--- | :--- |
| **Price list** | Services, materials, aur equipment ki **cost** aur **price**, ya aapki **QuickBooks Online** item list. |
| **Client terms** | Har client kaise pay karta hai: **per push**, **per event**, **per service**, **per hour**, **seasonal**, ya **monthly**. |
| **Contractor rates** | Har subcontractor ko service ke hisaab se aap kya pay karte hain. |
| **Payment terms & accounting** | Default payment terms (**Net 15**, **Net 30**, etc.) aur aap kaun sa accounting system use karte hain. |

---

### 4. Step 1: Build the Full Resource Catalog
Basic Operations mein aapne sirf woh items add kiye thay jo forms ko chahiye thay. Ab har item par **cost**, **price**, aur sahi **`Service Type`** zaroori hai.

#### Pick the Fastest Path
| Agar Customer... | Yeh Karein |
| :--- | :--- |
| **QuickBooks Online use karta hai** | Pehle QuickBooks connect karein (Step 10), phir Resource Catalog toolbar par **`QuickBooks`** → **`Sync`** click karke items import karein. Phir har imported item ko ek **`Service Type`** dein. Syncing khud dubara items banane se kahin aasaan hai. |
| **Koi aur accounting software use karta hai** | **`Import`** click karein, template download karein, aur **`.xlsx`** file upload karein. Required columns: **`Category`**, **`Trade`**, **`Service Type`**, **`Item Name`**, **`Unit`**, **`Price`**, aur **`Start Date`**. |
| **Bilkul naya (fresh) start kar raha hai** | **`New Item`** click karein aur **`Trade`**, **`Service Type`**, **`Item Name`**, **`Category`**, **`Unit`**, **`Cost`**, **`Price`**, aur **`Tax`** fill karein. |

#### Catalog Fields & Controls
- **Category:** **`Service`**, **`Equipment`**, **`Material`**, ya **`Labor`**. Equipment aur materials ko kisi service item ke saath attach kiya ja sakta hai.
- **Service Types:** **`Resources`** ke niche apna dedicated page hai — **`Add Service Type`** se jitni chahein banayein.
- **Client / Site (Optional):** Agar kisi item ko specific client ya site se bandha jaye toh woh sirf wahin dikhta hai. Har jagah use karne ke liye khali chhor dein.
- **Estimator:** Resource Catalog toolbar ka button jo one-time project estimates ke liye items setup karta hai.

> **Tip:** Agar aap hourly ya time-and-material (T&M) kaam machine ke hisaab se bill karte hain, toh har machine ke liye ek alag service item banayein jis mein woh equipment attached ho (maslan **`Plow with Skid Steer`**).

**Linked Guides:**
- [Resource Catalog: Creating and Managing Items](https://help.sitefotos.com/articles/resource-catalog-creating-and-managing-items)
- [Resource Catalog: How to Import Data](https://help.sitefotos.com/articles/resource-catalog-how-to-import-data)
- [New Release: Resource Catalog, Estimates & Proposal Builder](https://help.sitefotos.com/articles/new-release-resource-catalog-estimates-and-proposal-builder)
- [QuickBooks and Sitefotos Sync](https://help.sitefotos.com/articles/quickbooks-and-sitefotos-sync)

---

### 5. Step 2: Price Jobs in Estimates
Path: **`Maps & Estimates > Estimates`**. Kaam ke mutabiq estimate type choose karein — **yahi type decide karti hai ke accepted estimate aage kya banayega:**

| Estimate Type | Kis Kaam Ke Liye | Accepted Hone Par Kya Banta Hai |
| :--- | :--- | :--- |
| **Snow & Ice Contract** | Snow work: per push, per event, ya seasonal | **Pricing Contracts** |
| **Recurring Service Contract** | Snow ke ilawa scheduled, bar-bar hone wala kaam | **Pricing Contracts** |
| **One-Time Project** | Ek single job (**Project Estimator**) | **Workorders** (Standard ya Parent/Child) |

- Har line par **`Service Type`** zaroori hai — yahi field work ko is pricing se link karta hai.
- Resource Catalog se items pick karein, ya sirf is estimate ke liye one-time item add karein (optional: catalog mein save kar lein).
- Har job ke hisaab se **`Unit`**, **`Quantity`**, **`Unit Cost`**, aur **`Margin %`** adjust karein. **AI box** mein written description likh kar bhi estimate draft karwa sakte hain.
- Measured snow bids ke liye property ko **`Map Builder`** mein measure karein aur **`Snow Bidder`** mein price karein (**Per Push**, **Per Event**, **Seasonal**, ya **Time & Materials**).

**Linked Guides:**
- [Estimates: Creating Estimates and Emailing Proposals](https://help.sitefotos.com/articles/estimates-and-emailing-proposals)
- [Maps & Snow Bidder](https://help.sitefotos.com/articles/maps-estimates)

---

### 6. Step 3: Send Proposals
Saved estimate ko ek branded **Proposal** mein badlein jisay client online **Accept & Sign** kar sake:

- Estimate kholein aur **`Proposal`** click karein. Sections edit karein (**cover, scope of work, assumptions, exclusions, terms, acceptance**), colors badlein, aur attachments lagayein — live preview saath-saath result dikhata hai.
- **Master Template Strategy:** Saare standard clauses ke saath ek master template bana lein, aur jis job mein koi section na chahiye ho usay **eye icon** se hide kar dein.
- **`Save Draft`** → **`Send Proposal`** click karein. Client ko email link milta hai jahan se woh **Accept & Sign**, **Reject**, **Request Revision**, ya **PDF download** kar sakta hai.
- **Estimate Lock Rule:** Proposal send hote hi estimate **lock** ho jata hai. Prices sirf **`Estimates`** page par badalti hain; **`Proposals`** page status track karta hai aur aapko proposal view/edit karne, estimate kholne, sent PDF download karne, ya link copy karne deta hai.

**Linked Guides:**
- [Estimates: Creating Estimates and Emailing Proposals](https://help.sitefotos.com/articles/estimates-and-emailing-proposals)
- [Proposals, Templates and Revisions](https://help.sitefotos.com/articles/proposals-templates-revisions)

---

### 7. Step 4: Manage Pricing Contracts
Ek **Pricing Contract** Sitefotos ko batata hai ke kisi site par har service ki qeemat kya hai: **client se kya charge karna hai** aur **contractor ko kya pay karna hai**.

- **From an accepted estimate:** **`Estimates`** page se contract generate karein — yeh automatic us client aur contractors ko assign hota hai jo estimate par chune gaye thay.
- **From scratch:** **`Pricing Contracts > Add Pricing Contract`** (Required: **contract dates**, **role**, **site**, aur **trade**).
- **Two Sides (2 Contracts):** Ek **Client contract** (jo aap charge karte hain) aur ek **Contractor contract** (jo aap pay karte hain). Dono ko same dates aur service rows dein.
- **Service Type Match:** Har row ka **`Service Type`** us item ke `Service Type` se match kare jo crews is site par form mein use karti hain. *(Maslan: row par `Push Lots` likha hai aur form item `SNOW REMOVAL 2027 > PLOW LOTS` `Push Lots` se belong karta hai — toh har `PLOW LOTS` service ussi row se price hogi.)*
- **Units:** **`Per Push`**, **`Per Event`**, **`Per Service`**, **`Per Hour`**, **`Per Inch`**, **`Per Season`**, aur **`Per Month`**.
- **Tier Pricing:** Snow-depth bands ke liye **`Lo`** aur **`Hi`** use karein — lekin har tier ka **`Service Type` same** hona chahiye warna price ghalat aayegi ya miss hogi.
- **Seasonal & Monthly Contracts (`Per Season` / `Per Month`):** Installments par automatic invoices aur bills generate kar sakte hain. Matching field services phir bhi Service History mein **`$0`** par dikhti hain taake double billing na ho.

> **Tip:** Ek hi site aur trade ke liye **2 contracts ki dates overlap nahi ho saktin**. Naya contract start karne se pehle purana end karein.

**Linked Guides:**
- [Pricing Contracts](https://help.sitefotos.com/articles/pricing-contracts)
- [Pricing, Invoicing and Billing, Phase 1: Pricing Contracts and How Services Are Priced](https://help.sitefotos.com/articles/pricing-invoicing-billing-phase-1)

---

### 8. Step 5: Dispatch Workorders
Ek **Work Order** kisi specific site par specific job kisi specific bande ko bhejta hai — apne schedule, price, aur status ke saath.

#### Workorders Banane Ke 3 Tareeqay
1. Accepted **One-Time Project** estimate se.
2. **`Workorders`** page par: **`New Work Order`** ya **`New Parent/Child Work Order`**.
3. Repeating schedule par: **`Schedules > Add Schedule`**.

#### Standard vs Parent/Child Work Order
| Feature | Standard | Parent / Child |
| :--- | :--- | :--- |
| **What it is** | Ek work order jis mein saari services hoti hain | Ek parent project jo task-by-task **child work orders** mein split hota hai |
| **Assigned to** | Ek employee ya ek contractor | Har child apne vendor ko, apni alag price aur **NTE** ke saath |
| **Billing** | Complete hone par | Har child apni completion par **foran bill** ho sakta hai; client invoice tab banta hai jab **saare children complete** ho jayein |

- **NTE (Not To Exceed):** Optional client aur contractor cost limits jo submit ke waqt pricing control karti hain.
- **6 Statuses:** **`Scheduled`** (apni date tak app se hidden), **`Open`**, **`Paused`**, **`In Progress`**, **`Completed`**, aur **`Cancelled`**. Aap khud sirf **`Completed`** aur **`Cancelled`** set karte hain — baaki system handle karta hai.
- **Visibility Rule:** Contractor ko work order tabhi dikhega jab uski company **site par bhi assigned** ho.
- **Other work order systems:** **ServiceChannel**, **FMPilot**, aur **Corrigopro** ke work orders seedhe Sitefotos mein flow kar sakte hain (Full Suite Integrations dekhein).

**Linked Guides:**
- [Generating Work Orders from Estimates](https://help.sitefotos.com/articles/generating-work-orders-from-estimates)
- [Work Order Statuses and Scheduled Dates](https://help.sitefotos.com/articles/work-order-statuses)
- [Why a Contractor is Missing Work Orders](https://help.sitefotos.com/articles/contractor-cant-see-work-order)
- [Work Order Schedules and NTEs](https://help.sitefotos.com/articles/work-order-schedules-ntes)
- [Parent and Child Work Orders](https://help.sitefotos.com/articles/parent-child-work-orders)

---

### 9. Step 6: Set Pay Rates and Understand How Services Get Priced
Jab kisi kaam ko koi pricing contract cover nahi kar raha ho toh **Pay Rates** tay karte hain ke employees aur contractors ko kya pay karna hai. Employee ya contractor record ke **`Pay Rates`** card mein set karein.

#### 2 Rules Decide Which Price Wins
| Rule 1: Pay Rate Order (Most Specific Wins) | Rule 2: How Service History Prices a Service |
| :--- | :--- |
| 1. **Trade + Service Type + Equipment**<br>2. **Trade + Service Type**<br>3. **Trade**<br>4. **Default rate** | **Employee ne report kiya:** Active **client pricing contract** se price hota hai (employee labor cost Time Tracking mein aati hai).<br><br>**Contractor ne report kiya** (order mein dhoondhta hai):<br>1. Us contractor ka active contract<br>2. All-contractors ko assigned active contract<br>3. Us contractor ka **Pay Rate**<br><br>*(Work order wali services work order ki apni pricing use karti hain.)* |

**Linked Guides:**
- [Employees: Setup](https://help.sitefotos.com/articles/employees-setup)
- [Pricing Contracts](https://help.sitefotos.com/articles/pricing-contracts)
- [Pricing, Invoicing and Billing, Phase 1: Pricing Contracts and How Services Are Priced](https://help.sitefotos.com/articles/pricing-invoicing-billing-phase-1)
- [Pricing, Invoicing and Billing, Phase 5: Payroll in Time Tracking](https://help.sitefotos.com/articles/pricing-invoicing-billing-phase-5)

---

### 10. Step 7: Set Up Time Tracking
Time Tracking field clock-ins aur activity ko **hours**, **payroll**, aur **labor cost** mein badalta hai. Iske **4 views** hain:

| View | Kis Kaam Ke Liye |
| :--- | :--- |
| **Detail View** | Har activity audit karein: kaun, kahan, kaun sa form aur service, aur idle gaps |
| **Employee View** | Har bande ka payroll: regular, overtime aur total hours, shifts aur total payroll |
| **Services View** | Report hui services ke revenue ke muqable **labor cost** compare karein |
| **Time Clock View** | Har clock-in session check karein aur **missed clock-outs** fix karein |

- **`Settings > Time Tracking`** mein **labor burden** (default **`1.20 x gross payroll`**), **overtime rules** (daily, weekly, double time), aur apna **payroll period** set karein.

> **Closing a Pay Period:** Pehle **Detail View** mein audit karein → **Time Clock View** mein punches correct karein → **Services View** mein profitability check karein → phir **Employee View** mein totals approve karein.

**Linked Guides:**
- [Time Tracking](https://help.sitefotos.com/articles/time-tracking)

---

### 11. Step 8: Work Service History Like a Pro
Har priced service invoice ya bill banne se pehle **Service History** se guzarti hai:

**`Logged` → `Approved` or `Rejected` → `Locked` → `Invoiced / Billed`**

- Services ko **approve**, **reject**, ya **lock** karein — sirf **`Approved`** ya **`Locked`** services hi invoice ya bill par ja saktin hain.
- Contractors ko pay karne se pehle kaam confirm karwane ke liye **service summary** bhejein.
- Weather events label karein aur **snow totals** add karein taake depth-based contract tiers sahi price karein — ya **`API Integrations`** ke niche snow totals provider (**Weather Works** ya **TrueWeather**) connect karein.
- Agar T&M services par crew field mein bhool gayi ho toh **people and hours** office se add karein.
- Missed service web se log karne ke liye **`New Services`** use karein.
- Selected services ko **invoices** ya **bills** mein consolidate karein.

**Linked Guides:**
- [Service History Statuses Explained](https://help.sitefotos.com/articles/service-history-statuses)
- [Service History Actions](https://help.sitefotos.com/articles/service-history-actions)
- [I Can't Create an Invoice or Bill for a $0 Service](https://help.sitefotos.com/articles/cant-create-invoice-or-bill-for-0-service)

---

### 12. Step 9: Bill and Pay in Accounting
**`Accounting > Invoices`** se aap clients ko bill bhejte hain; **`Accounting > Bills`** se contractors ko pay karte hain. Dono ka farq (difference) aapka **margin** hai.

- **Creation:** **`Service History`** se banayein (recommended, taake office pehle review kar le) ya **`New Invoice / New Bill`** se. Matching pricing contracts lines ko automatic price karte hain.
- **Payment Terms Cascade:** Terms is order mein aate hain: **pricing contract ya work order** → **client ya contractor record** (Sitefotos mein set ya QuickBooks se synced) → **`Settings > Accounting Settings`** ka default.
- **Share:** Email se bhejein, **PDF** export karein, ya **QuickBooks** ko export karein.
- **Find & Filter:** Totals ke liye **`Show Summary`**, column filters, aur saved views use karein.
- **Merge:** Ek hi client aur site ke invoices merge karein, ya **`Check for auto-mergeable groups`** se khud dhoondhwayein.
- **Payment Settlement:** Partial ya full payments record karein — status **`Partially Paid`** aur phir **`Paid`** ho jata hai.

> **Tip:** Kisi bani hui invoice se service line delete **nahi** ho sakti. Us service ko **`Reject`** karein aur dubara banayein.

**Linked Guides:**
- [Accounting — Invoices & Bills](https://help.sitefotos.com/articles/accounting-invoices-bills)
- [Payment Terms: Set Defaults and Know Which Terms Apply](https://help.sitefotos.com/articles/payment-terms)

---

### 13. Step 10: Connect QuickBooks Online
Integrations waise Full Suite ka hissa hain, lekin **QuickBooks** yahan isliye aata hai kyunke Accounting isi par depend karti hai.

1. **`API Integrations > QuickBooks > Connect`**, QuickBooks mein sign in karein aur company choose karein. Card par **`Connected`** show hoga.
2. Har library ko uske apne page par **`QuickBooks`** button se sync karein: **Resource Catalog items**, **Clients**, aur **Contractors**. Jab tak aap **`Sync`** nahi dabayenge wizard khali rahega; jab bhi QuickBooks mein badlao aaye dubara sync karein.
3. Har **site** ko uske **`Site Detail`** page ke **`API Integrations`** section mein ja kar QuickBooks customer se link karein — yeh **ek-ek site** par hota hai.

| Link | Kaise Link Karein | Extra Step |
| :--- | :--- | :--- |
| **Sites** | Manually, har **Site Detail** page par | None |
| **Resource Catalog items** | QuickBooks import wizard | Har item ko ek **`Service Type`** dein |
| **Clients** | QuickBooks import wizard | None |
| **Contractors** | QuickBooks import wizard | Agar woh app use karte hain toh unka Sitefotos account banayein ya link karein |

> **Important:** Koi bhi invoice ya bill QuickBooks ko tabhi transfer hota hai jab uski **site**, **client/contractor**, aur **items** teeno linked hon. Two-way sync ON hone par client aur contractor ke payment terms **har 3 ghante** mein QuickBooks se update hote hain.

**Linked Guides:**
- [API Integrations](https://help.sitefotos.com/articles/api-integrations)
- [QuickBooks and Sitefotos Sync](https://help.sitefotos.com/articles/quickbooks-and-sitefotos-sync)

---

### 14. You're Onboarded When (Pricing Modules Complete Checklist)
Jab yeh **10 points** poore ho jayein, **Scope 2 (Pricing Modules)** live chalne ke liye ready hai:

- [ ] Har catalog item par **cost**, **price**, aur **`Service Type`** set hai
- [ ] Kam az kam ek estimate **Proposal** ke tor par send aur accept ho chuka hai
- [ ] Har billable site par client aur contractor contracts lage hain jinke `Service Types` forms se match karte hain
- [ ] Workorders (agar use hote hain) created aur assigned hain
- [ ] **Pay rates** aur **Time Tracking** settings set hain
- [ ] Ek test service **Service History** mein priced dikh rahi hai
- [ ] Woh test service approve ho kar ek **Invoice** aur ek **Bill** mein convert ho chuki hai
- [ ] **Payment terms** sahi fill ho rahe hain
- [ ] **QuickBooks** connected hai aur ek test invoice transfer ho gaya hai (agar use karte hain)

> **Ready for more?** **Full Suite (Scope 3)** mein **Snow Command Center 2**, **Site Observations**, aur baaki external integrations shamil hoti hain.

---

## 3. Onboarding Flow 3 · Full Suite (Scope 3 of 3)

- **Source:** [Sitefotos Onboarding Flow · Scope 3 of 3: Full Suite](https://help.sitefotos.com#chris-flow-full-suite)
- **PDF:** [Sitefotos Onboarding Flow 3 · Full Suite (v2 PDF)](./pdfs/chris-flows/Sitefotos_Onboarding_Flow_3_Full_Suite_v2.pdf)
- **Last Updated:** Version 2 · Last verified December 19, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
**Scope 3 of 3 (`Full Suite`)** un teams ke liye hai jo **Basic Operations (Scope 1)** aur **Pricing Modules (Scope 2)** pehle se chala rahi hain aur ab ek hi desk se storms manage karna chahti hain, site inspections pin karna chahti hain, aur Sitefotos ko dusre systems se jorna chahti hain.

> **How This Scope Is Different:**  
> Teeno Full Suite modules (**Snow Command Center 2**, **Site Observations**, aur **Integrations**) **bilkul independent** hain. In mein se **sirf wohi set up karein jo aapko chahiye**, aur **kisi bhi order mein**. Har ek ki apni requirements hain, inke beech koi fixed dependency chain nahi hai.

---

### 2. Visual Workflow (Full Suite at a Glance)
Teeno independent modules — **Snow Command Center 2** (`A–E`), **Site Observations** (`A–B`), aur **Integrations** (`A–B`) — apni-apni lane mein setup hote hain:

```mermaid
flowchart TD
    subgraph SCC2["SNOW COMMAND CENTER 2 (Steps A-E)"]
        SA["A. Turn it on: Ask your Sitefotos contact"]
        SB["B. Service Levels: Snow Bidder > Assumptions"]
        SC["C. Prepare sites: Site Detail or Bulk Actions"]
        SD["D. Run storms on the desk: Storms open and close themselves"]
        SE["E. Storm reports: Send to client contacts"]
        SA --> SB --> SC --> SD --> SE

        SB --> SB1["Triggers and required services"]
        SB --> SB2["Use Service Types, like contracts"]
        SC --> SC1["Snow removal trade + Service Level"]
        SC --> SC2["Contractor, managers, client contacts"]
        SD --> SD1["Overview, Weather, Sites, Callouts"]
        SD --> SD2["Escalations -> Create work order"]
        SD --> SD3["Communication = Conversations"]
    end

    subgraph OBS["SITE OBSERVATIONS (Steps A-B)"]
        OA["A. Inspection field: Add to a form and assign it"]
        OB["B. Site Observations page: Filter, map, export"]
        OA --> OB
        OA --> OA1["Photos + map pins in the field"]
    end

    subgraph INT["INTEGRATIONS (Steps A-B)"]
        IA["A. API Integrations page: Connect or Enable a provider"]
        IB["B. API access: Through Sitefotos support"]
        IA --> IB
        IA --> IA1["QuickBooks, work order systems, fleet"]
        IA --> IA2["Weather, AccuSalt, other platforms"]
    end
```

---

### 3. Module 1: Snow Command Center 2 and Conversations
Har storm ke liye ek hi command desk: forecasts, kin sites ko service chahiye, contractor readiness, client issues, aur har conversation ek jagah.

> **First:** **Snow Command Center 2** ko aapke account par ON karwana zaroori hai. Apne **Sitefotos contact** se kahein, phir menu mein dekhne ke liye page refresh karein.

#### Before Your First Storm (6 Setup Steps)
1. **Create Service Levels:** **`Snow Bidder > Assumptions > Service Levels`** par jayein. Jitne chahein banayein (maslan **`0" Trigger`**, **`1" Trigger`**, **`2" Trigger`**). Ek service level batata hai ke site ko kab service chahiye aur kaun si services due hain. Service levels bhi contracts ki tarah **`Service Types`** use karte hain taake contract pricing se link rahein.
2. **Assign Snow Removal Trade:** Har snow site par **`Snow removal`** trade assign karein.
3. **Assign a Service Level to Every Site:** **`Site Detail`** page se ya **`Sites`** page par **`Bulk Actions`** se kayi sites par ek saath assign karein. Jis site par koi service level nahi hoga system usay **`1"` trigger** samjhega aur desk par **flag** kar dega.
4. **Check Each Site's People:**
   - **Contractor contact** jisay storm updates milni chahiye
   - Site ke **internal managers** *(contractor replies inhein aati hain)*
   - Ek hi **client company** ke client contacts
5. **Check Roles:** Dispatchers ke role mein **Snow Command Center 2** permission honi chahiye. Jin users ko **Workorders Add** haq hoga woh **escalations approve** kar sakte hain.
6. **Review Storm Settings:** Map toolbar par mojood **Storm settings** review karein.

#### How a Storm Runs (Storm Lifecycle)
- **Storms run themselves:** Snow forecast aate hi contractors ko forecast emails jaati hain. Jab snow **`24 hours`** ke andar shuru hone wali ho, storm **khud open** hota hai, un sites ko add karta hai jinka forecast unke trigger tak pohnche, aur **readiness requests** bhejta hai. **`12 dry hours`** ke baad storm end hota hai aur jab har site par snowfall estimate aa jaye toh **close** ho jata hai.
- **The Desk Tabs:** **`Overview`** (attention cards & storm cards), **`Weather`**, **`Sites`** (ek site ek row: ab tak snow, pichli service ke baad snow, status, done vs required services), **`Escalations`**, **`Callouts`** (kis ka readiness reply abhi baaki hai), aur **`Communication`**.
- **Escalations:** Kisi site ke masle ko report se fix hone tak track karti hain, alag client aur contractor conversations ke saath. Approvers **`Create work order`** se escalation ko seedha work order bana sakte hain. Escalations purane **Service Requests** ki jagah leti hain.
- **Conversations:** Left menu mein **`Conversations`** wahi **`Communication`** screen hai, saari storms ke liye ek saath. Messages email par reply link ke saath jaate hain, aur **internal notes kabhi email nahi hotin**.
- **Storm Reports:** Storm close hote hi storm card par **PDF** aa jaati hai. Jab tak aap **`Send to client contacts`** press nahi karte, client ko kuch nahi jaata.
- **Practice Mode:** Map toolbar par Practice mode **`3 to 60 sites`** par ek practice storm chalata hai taake aapki team bina real emails bheje rehearsal kar sake *(sirf **offseason** mein available hai)*.

**Linked Guides:**
- [Maps & Snow Bidder](https://help.sitefotos.com/articles/maps-estimates)
- [Adding Sites and Managing Site Details](https://help.sitefotos.com/articles/adding-sites)
- [Snow Command Center 2, Phase 1: Getting Ready](https://help.sitefotos.com/articles/snow-command-center-2-for-vendors-phase-1-getting-ready)
- [Creating Service Levels](https://help.sitefotos.com/articles/creating-service-levels)
- [Snow Command Center 2, Phase 2: Reading the Desk](https://help.sitefotos.com/articles/snow-command-center-2-for-vendors-phase-2-reading-the-desk)
- [Snow Command Center 2, Phase 3: Running a Storm](https://help.sitefotos.com/articles/snow-command-center-2-for-vendors-phase-3-running-a-storm)
- [Why Hasn't My Storm Started?](https://help.sitefotos.com/articles/why-hasnt-my-storm-started)
- [Snow Command Center 2, Phase 4: Escalations, Communication and Reports](https://help.sitefotos.com/articles/snow-command-center-2-for-vendors-phase-4-escalations-communication-and-reports)
- [Conversations: Messages, Calls and Notes in One Place](https://help.sitefotos.com/articles/conversations)

---

### 4. Module 2: Site Observations
Property par issues (damage, hazards, upsell opportunities) ko site map par pinned photos ke tor par capture karein aur ek hi dashboard mein review karein:

1. **Check It Is Turned On:** Left menu mein **`Site Observations`** nazar aana chahiye — agar na ho toh Sitefotos support se contact karein.
2. **Add an Inspection Field:** **`Form Builder`** (`Time Tracking, Services and Materials` ke niche) mein ek **`Inspection`** field form mein daalein, usay Title dein, aur form ka trade set karein. **Sirf `Inspection` field hi Site Observations ko feed karti hai** — aam photo fields alag rehti hain.
3. **Assign the Form:** Kisi bhi aam form ki tarah un sites par assign karein jahan inspection karni hai.
4. **In the Field:** Crews photo leti hain aur map par jahan photo li wahin pin drop karti hain (**ek issue per photo**).
5. **Review on Site Observations Page:** Har site ki ek row hoti hai status counts ke saath. Kisi site ko khol kar uske pins aur photo cards dekhein, title/description/priority set karein, aur **`Gallery`** aur **`Table`** ke beech switch karein.
6. **Act:** Observations select karein aur **`Group`**, **`Work Order`**, ya **`Report`** (`1` ya `4` photos per page) choose karein. Jo work orders aap banate hain woh **`Workorders`** column mein linked rehte hain.

**Linked Guides:**
- [Form Builder Field Types Explained](https://help.sitefotos.com/articles/form-builder-field-types)
- [Form Builder: Minimum Photos, Inspection Field and Gallery Uploads](https://help.sitefotos.com/articles/form-builder-minimum-photos-inspection-field-and-gallery-uploads)
- [Site Observations: Review and Act on Field Issues](https://help.sitefotos.com/articles/site-observations)

---

### 5. Module 3: Integrations (API Integrations)
Sitefotos ko apne mojooda systems se connect karein — sab kuch **`API Integrations`** page par milta hai:

| Type | Page Par Available Providers | Yeh Kya Karta Hai |
| :--- | :--- | :--- |
| **Accounting** | QuickBooks | Invoices, bills, items, clients, aur contractors ka two-way sync *(Pricing Modules dekhein)* |
| **Work order systems** | ServiceChannel, FMPilot, Corrigopro | Client work orders ko seedha Sitefotos **Workorders** mein laata hai |
| **Fleet and GPS** | Samsara, GeoTab, LINXUP, (VZ) FleetMatics aur mazeed | **Livemap** aur **Snow Command Center** par vehicle locations |
| **Weather** | Weather Works, TrueWeather | Snow forecasts aur storm totals |
| **Salt spreaders** | AccuSalt | Salt-spreader measurements |
| **Other platforms** | Aspire, BossLM, PacificSolutions | Apne business ke baaki software se connectivity |
| **Social media** | Facebook, Pinterest, LinkedIn | Field photos share karein |

- **To Connect:** Provider card par **`Connect`** ya **`Enable`** click karein aur sign-in complete karein. Kuch integrations (jaise work order systems) aapke **Sitefotos contact ke saath mil kar complete** ki jaati hain.
- **Forms for Work Order Systems:** Form Builder mein **`Workorder Systems`** fields hoti hain jo integration setup hone ke baad check-ins aur completions wapas client ke system mein bhejti hain.
- **API Key:** Apna custom software connect karne ke liye Sitefotos support se API access request karein.

**Linked Guides:**
- [API Integrations](https://help.sitefotos.com/articles/api-integrations)
- *(Roadmap note from PDF: Coming soon — Connecting ServiceChannel, FMPilot and Corrigopro guide)*

---

### 6. You're Onboarded When (Full Suite Complete Checklist)
Jitne modules aap use kar rahe hain unke checkboxes verify karein:

- [ ] **Snow Command Center 2** ON hai aur **Service Levels** bane hue hain
- [ ] Har snow site par **Snow removal** trade aur ek **Service Level** assigned hai
- [ ] Site contacts, managers, aur dispatcher roles set hain
- [ ] Team ne offseason **practice storm** ya **SCC2 ke 4 training phases** run kar liye hain
- [ ] Agar **Site Observations** use karte hain toh **Inspection form** assigned hai
- [ ] Ek test observation **`Site Observations`** page par nazar aa rahi hai
- [ ] Har zaroori integration par **`Connected`** show ho raha hai
- [ ] Client work order systems se work orders **`Workorders`** mein aa rahe hain (agar use karte hain)
