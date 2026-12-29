# Module: Getting Started

> **Category URL:** https://help.sitefotos.com/categories/getting-started  
> **Guide Language:** Urdglish (Roman Urdu + English)

## Items Index
1. [Billing and Subscription FAQ](#1-billing-and-subscription-faq)
2. [Adding Sites and Managing Site Details](#2-adding-sites-and-managing-site-details)
3. [From New Account to First Field Report: A Full Walkthrough](#3-from-new-account-to-first-field-report-a-full-walkthrough)
4. [Getting Started with Sitefotos](#4-getting-started-with-sitefotos)
5. [Giving a Contractor Access to the Mobile App](#5-giving-a-contractor-access-to-the-mobile-app)

---

## 1. Billing and Subscription FAQ

**Source:** [Billing and Subscription FAQ](https://help.sitefotos.com/articles/billing-and-subscription-faq)  
**Category:** Getting Started | **Last Updated:** December 20, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
Sitefotos ki billing aap ke **users, trades, ya services** par nahi balke sirf **total sites** ke hisaab se hoti hai — aur har plan mein **unlimited employees aur contractors** shamil hote hain. Yeh guide subscription start karne, pricing blocks (`10 sites` ke blocks), inactive sites billing, free account limits (`5 sites`), integrations tier (`100+ sites`), aur QuickBooks Online compatibility ke saare common sawal clear karti hai.

---

### 2. FAQ Guide & Step-by-Step Instructions (Urdglish)

#### Q1: Subscription Kaise Start Ya Free Account Upgrade Karein?
1. Top-right par apne **avatar** par click karein aur **`Settings`** open karein.
2. **`SUBSCRIPTION`** tab par jayein (`PROFILE`, `PASSWORD`, `SUBSCRIPTION`, `ROLES`... bar mein).
3. **`Secure Subscription Form`** mein card aur billing details enter karein: `Name on Card`, `Credit Card Number`, `Expiration (MM/YYYY)`, `Card CVV`, `Address`, `City`, `State`, `Zip Code`, aur `Email Address` -> **`Sign Up`** par click karein.
   - *Free Account Upgrade Warning:* Agar upgrade ke dauran **"contact support"** wala message aa kar ruk jaye toh is ka matlab subscription abhi active nahi hai — Sitefotos **support** se rabta karein taake woh issue clear kar dein. *(Note: Form ke niche likha hota hai `"Leave Credit Card Number blank to continue using your card on file."` jab existing card rakhna ho.)*

![Settings Subscription tab displaying the Secure Subscription Form with credit card, billing address, and Sign Up button](./images/getting-started/subscription-tab.png)

#### Q2: Subscription Pricing Kaise Calculate Hoti Hai?
- **Per-Site Block Pricing:** Billing sirf account mein mojood **sites ki taadad** par hoti hai — trades, services, ya users par koi extra charge nahi.
- **Rate:** **\$3 per site per month**, lekin billing **10 sites ke blocks** mein hoti hai *(maslan `100 sites` = **\$300/month**)*.
- **Unlimited Users:** Employees aur subcontractors dono **unlimited** free add ho sakte hain.
- **Month-to-Month Flexibility:** Koi annual contract nahi hai; billing month-to-month chalti hai.

#### Q3: Kya Inactive Sites Ka Bhi Bill Lagta Hai?
- **Haan (Yes).** Billing account mein mojood **tamam sites** count karti hai, chahe un ka status **Active** ho ya **Inactive**.

#### Q4: Integrations Aur QuickBooks Desktop Ke Rules Kya Hain?
- **Integrations Tier (ServiceChannel, etc.):** External integrations (jaise **`ServiceChannel`**) sirf un accounts ko milti hain jin ke paas **kam az kam 100 sites** hon. Chote accounts integrations use karne ke liye 100-site tier par upgrade kar sakte hain.
- **QuickBooks Desktop Support:** **Nahi (No).** QuickBooks integration sirf **QuickBooks Online** ke saath kaam karti hai, QuickBooks Desktop ke saath nahi.

#### Q5: Kya Off-Season Mein Subscription Pause Ki Ja Sakti Hai?
- **Nahi (No).** Kyunke billing sites ki count par base karti hai, subscriptions pause nahi ki ja saktin *(bahut si companies snow ke ilawa landscaping ke liye bhi poora saal Sitefotos use karti hain)*.

#### Q6: Free Account Mein Kya Milta Hai Aur Kya Limits Hain?
- **Included:** Paid accounts ki tarah aap photos le sakte hain, forms bana sakte hain, aur **`Forms`** + **`Reports`** pages se reports generate kar sakte hain.
- **Limits:** Zyada se zyada **5 sites** rakh sakte hain, aur kuch additional/advanced modules ka access restricted hota hai.

---

### 3. System Actually Kaise Kaam Karta Hai (Billing & Feature Tier Rules)

| Tier / Parameter | System Rule |
| :--- | :--- |
| **Free Tier** | Up to **5 sites** max; core **Photos**, **`Forms`**, and **`Reports`** enabled; advanced modules & integrations limited |
| **Paid Tier (Base Unit)** | Month-to-month (no annual contract), **\$3/site/month billed in blocks of 10**; **unlimited** users (employees & contractors); **counts ALL sites including Inactive**; no seasonal pause |
| **Integrations Tier Threshold** | Requires **100+ sites** (e.g., `100 sites` = **\$300/month**) to unlock **`ServiceChannel`** and comparable integrations |
| **QuickBooks Engine** | Supports **QuickBooks Online only** (QuickBooks Desktop unsupported) |
| **Upgrade Gate** | Self-serve via **`Settings > Subscription`**; if upgrade halts with `"contact support"`, backend subscription flag is inactive and requires Support intervention |

```mermaid
flowchart TD
    A["Account Created in Sitefotos"] --> B{"Account Tier & Site Count"}
    B -->|"Free Account (Up to 5 Sites)"| C["Photos, Forms & Reports Available (Limited Modules)"]
    C --> D["Upgrade via Settings > Subscription -> Enter Card -> Sign Up"]
    D -->|"Success"| E["Paid Month-to-Month Plan ($3/site/mo in 10-Site Blocks)"]
    D -->|"Stops with Contact Support Message"| F["Subscription Inactive -> Contact Support to Activate"]
    B -->|"Paid Plan"| E
    E --> G["Counts ALL Sites (Active + Inactive) | Unlimited Users | No Pause"]
    G --> H{"100+ Sites ($300+/mo)?"}
    H -->|"Yes"| I["Unlocks Integrations (e.g. ServiceChannel)"]
    H -->|"No (< 100 Sites)"| J["Upgrade to 100-Site Tier Needed for Integrations"]
    E --> K["QuickBooks Integration: QuickBooks Online ONLY (No Desktop)"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Inactive Sites Se Bill Kam Nahi Hota:** Agar koi purani property ab service nahi hoti aur aap billing sites kam rakhna chahte hain toh yaad rakhein **`Inactive`** sites bhi site count mein shamil rehti hain (aur billing **10 sites ke blocks** mein round hoti hai).
- **100-Site Threshold Plan Karein:** Agar aap ko **`ServiceChannel`** jaisi integration use karni hai toh pehle se mind mein rakhein ke kam az kam **100-site tier** (**\$300/month**) required hoga.
- **QuickBooks Version Check:** Integration connect karne se pehle pakka karein ke company **QuickBooks Online** par ho (`QuickBooks Desktop` kaam nahi karega).
- **Upgrade Error Aa Raha Hai?** Card details submit karne par agar "contact support" error aaye toh dubara-dubara charge try karne ke bajaye direct Sitefotos support ko ticket/message bhejein — subscription backend se inactive hai.

---

## 2. Adding Sites and Managing Site Details

**Source:** [Adding Sites and Managing Site Details](https://help.sitefotos.com/articles/adding-sites)  
**Category:** Getting Started | **Last Updated:** December 19, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
**`Sites`** aap ke Sitefotos account ki buniyad hain — har **photo**, **form**, aur **service** kisi na kisi site par record hoti hai. Is guide mein aap seekhte hain:
1. **`Sites` Dashboard** par summary tiles, filters, Table/Map switch, aur preview kaise use karte hain.
2. **Single Site** (`+ New Site`) aur **Bulk Upload** (`Upload` spreadsheet) ke zariye sites add karne ka tareeqa.
3. **Site Detail Page** par **geofence**, **Site Info** (notes/hours/green mobile maps), **Internal Managers** (`Restrict user to assigned sites` rule), **Contractors** (app visibility rule), **Snow service level**, aur **`Bulk Actions`** / **`Verify Sites`** kaise kaam karte hain.

---

### 2. Step-by-Step Guide (Urdglish)

#### Part A: The Sites Page Overview
- Top tiles site counts dikhate hain: **`Active sites`**, **`No contractor`**, **`No manager`**, **`Added recently`** (last 30 days), aur **`Inactive`**. Kisi tile par click kar ke filter karein, dropdown filters (`Status`, `Client`, `Zone`, `Trade`, `State`, `Manager`, `Contractor`) lagayein, right side par **`Table | Map`** switch karein, aur row click kar ke preview dekhein.

![Sites dashboard overview highlighting summary tiles, Bulk Actions button, and Table/Map view toggle](./images/getting-started/adding-sites-overview.png)

#### Part B: Add a Single Site (`+ New Site`)
1. **`Sites`** khol kar **`+ New Site`** click karein.
2. Address search box mein street address type karein aur dropdown list se exact match chunein.
3. Property par **geofence boundary** ban jayegi — us ke corners drag kar ke utne area par fit karein jahan aap ke crews actually kaam karte hain *(baad mein adjust karne ke liye **`Reposition`** button use karein)*.
4. **`Site Information`** (jaise **`Site Name`** aur team ke zaroori details) fill kar ke **`Save`** karein.

![Sites page showing + New Site and bulk Upload buttons](./images/getting-started/adding-sites-new-and-upload.png)

#### Part C: Add Many Sites at Once (Bulk `Upload`)
1. **`Sites`** page par **`Upload`** click karein.
2. Template download kar ke use karein ya apni spreadsheet drag karein. Apni sheet mein lazmi headers hone chahiye: **`Name`**, **`Address`**, **`City`**, **`State`**, aur **`Zip`**.
   - **Coordinates Rule:** Agar sheet mein **`latitude`** aur **`longitude`** columns hon toh exact wahi coordinates use hotay hain; warna har site address se auto-place hoti hai aur geofence khud banti hai.
   - **Unmapped Rows Safety (`Verify Sites`):** Agar upload ke baad kuch rows map par place na ho sakein tab bhi **har row keep rehti hai** — **`Verify Sites`** click kar ke baqi rows retry kar lein.
3. Upload ke baad har site ka detail page open kar ke fine details add karein.

#### Part D: The Site Detail Page Manage Karna
List mein kisi **site name** par click karein:

![Site Detail page showing editable orange Geofence Boundary with Reposition button, Site Information, Forms, Activity, Maps, and Files/Docs](./images/getting-started/adding-sites-geofence-detail.png)

| Section / Control | Kya Kaam Aur Rule Hai |
| :--- | :--- |
| **`Geofence Boundary`** | Property boundary fit karne ke liye corners drag karein (check-in distance jaisi location features isi par depend karti hain) |
| **`Site Information`** | **`Name`**, square footage, property type, zone, trades, **operating hours**, aur **site notes** *(yahan ke notes, hours, aur mobile-enabled maps crews ko app ke form **`Site Info`** section mein dikhte hain)* |
| **`Client Information` & `Internal Managers`** | Contacts se max **3 Clients** aur **3 Internal Managers** assign karein. *(Rule: Jin employees par `Restrict user to assigned sites` ON ho woh website par **sirf** wohi sites dekhte hain jahan woh Internal Manager hon)* |
| **`Contractors`** | Subcontractor companies assign karna — **yahi assignment contractor ki mobile app par site show karti hai** |
| **`Maps` (Push to Mobile App)** | Yahan ya Map Builder se site map assign karein -> **mobile phone icon** click karein -> jab icon **green** ho jaye toh woh map mobile app par form ke **`Site Info`** field mein dikhega *(multiple maps ke liye clear naming rakhein)* |
| **Snow service level** | `Site Information` mein snow sites ke liye set hota hai — yeh **Snow Command Center 2** mein site ka **snow trigger** decide karta hai |
| **`Activity`, `Files/Docs`, `Pricing Contracts`** | Calls/meetings log, site-specific documents, aur pricing contracts |
| **`API Integrations`** | External systems (jaise QuickBooks) se connection details |

#### Part E: `Bulk Actions` Use Karna
1. **`Sites`** table mein ek ya zyada sites par checkbox tick karein taake **`Bulk Actions`** button unlock ho.
2. Is se aap ek saath multiple sites par **Internal Managers**, **Clients**, **Trades**, **Forms**, **Snow service level**, ya **Contractors** (add/replace) apply kar sakte hain.
   - **Rule:** **`Bulk Actions`** mein **sirf wohi fields apply hoti hain jo aap fill karte hain** — khali chhori gayi fields existing data overwrite nahi kartin.

---

### 3. System Actually Kaise Kaam Karta Hai (Under the Hood)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **Geofence as Distance Anchor** | Geofence boundary tay karti hai ke property kahan shuru aur khatam hoti hai. Check-in distance jaise location checks isi polygon se napte hain — sloppy geofence se field work par galat distance readings aati hain. |
| **Dual App Visibility Architecture (`Site Info` + `Contractors`)** | **Site Notes**, **Operating Hours**, aur **Maps** (jin ka phone icon **green** ho) tab mobile app par dikhte hain jab form mein **`Site Info`** field shamil ho. Jabke contractor ki app mein site sirf **`Contractors`** assignment ki wajah se appear hoti hai. |
| **Website Manager Restriction vs Contractor Access** | Website user jis par **`Restrict user to assigned sites`** lagti hai woh sirf apni **`Internal Managers`** sites dekhta hai; contractor app visibility **`Contractors`** tab se control hoti hai. |
| **Non-Destructive Spreadsheet Upload & Bulk Edit** | Bulk **`Upload`** un-geocoded rows delete nahi karta (`Verify Sites` se retry hoti hain), aur **`Bulk Actions`** sparse-update karta hai (sirf bhari hui fields update hoti hain). |

```mermaid
flowchart TD
    A["Create Sites on Sites Page"] --> B["Single: + New Site -> Address Match -> Auto Geofence -> Save"]
    A --> C["Bulk: Upload Sheet (Name, Address, City, State, Zip +/- Lat/Lon)"]
    C -->|"Some Rows Unmapped?"| D["Rows Preserved -> Click Verify Sites to Retry Placement"]
    B --> E["Configure Site Detail Page"]
    D --> E
    E --> F["Tighten Geofence Corners (Accurate Check-In Distance)"]
    E --> G["Site Info: Notes, Hours, Snow Service Level + Green Phone Icon on Maps -> Visible in Form Site Info"]
    E --> H["Assign Up to 3 Managers (Restrict Website Users) & 3 Clients"]
    E --> I["Assign Contractors -> Makes Site Appear in Contractor App"]
    E --> J["Select Multiple Rows -> Bulk Actions (Applies Only Filled Fields)"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Pro-Tip (Geofence Shuru Mein Sahi Banayein):** Site create karte hi geofence corners property par accurately set karein taake baad mein check-in distance errors na aayein.
- **Crew Ko App Par Map Nahi Dikh Raha?** Check karein ke (1) map par click kiya gaya **mobile phone icon green** hai aur (2) crew jo form use kar raha hai us mein **`Site Info`** field mojood hai. Multiple maps par clear naming rakhein.
- **Manager Ya Contractor Ko Site Nahi Dikh Rahi?** Restricted website employee ke liye site par **`Internal Managers`** check karein; external contractor ke liye **`Contractors`** assignment verify karein.
- **Bulk Upload Ke Baad Kuch Sites Map Par Nahi Aayin?** Tension na lein, rows save hoti hain — **`Verify Sites`** click kar ke dubara geo-placement try karein.

---

## 3. From New Account to First Field Report: A Full Walkthrough

**Source:** [From New Account to First Field Report: A Full Walkthrough](https://help.sitefotos.com/articles/full-setup-walkthrough)  
**Category:** Getting Started | **Last Updated:** December 19, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
Yeh A-to-Z walkthrough ek bilkul naye Sitefotos account (**Ridge Works** example) ko zero se set up kar ke pehli field report mobile app se **`Service History`** tak pahunchane ka poora 11-step safar dikhata hai:
- **Backoffice Setup (Steps 1–7):** Website sign-in -> **Company ID / Short ID** copy karna -> **Sites + Geofence** banana -> **Resource Catalog** mein Services (`Push Lots`, `Deice Lots`) aur Materials (`Bagged Rock Salt`) dalna -> **Employee** aur **Contractor** (site assignment rule ke saath) add karna -> **`Form Builder`** mein service + materials form banana.
- **Field Execution & Loop Closure (Steps 8–11):** Crew email + Company ID se mobile app sign in karta hai -> site check-in + form submit karta hai -> **`Service History`** mein **`LOGGED`** (`MOBILE`) records turant aa jate hain!

---

### 2. Step-by-Step Guide (Urdglish)

#### Step 1 & Step 2: Backoffice Sign-In Aur Company ID / Short ID Lena
1. **`www.sitefotos.com`** par signup email aur password se sign in karein.
2. Top-right par avatar -> **`Account Settings > Profile`** kholein. Yahan 2 codes milte hain: **`Company ID`** (long 32-character code) aur **`Short ID`** (chota code). Dono ke saath copy buttons hain aur **dono case-sensitive hain** — Step 8 mein mobile app login ke liye in mein se koi ek chahiye hoga.

![Sitefotos website sign-in form with email and password](./images/getting-started/walkthrough-01-signin.png)

![Account Settings Profile tab showing Company ID and Short ID with copy buttons](./images/getting-started/walkthrough-02-company-id.png)

#### Step 3: Sites Aur Geofence Add Karna
1. **`Sites`** mein **`+ New Site`** click karein, search box mein address type kar ke suggested Google match chunein (address aur map khud fill hotay hain).
2. Aerial map par property ki boundary ke hisaab se geofence ke corners drag karein, **`Site Name`** likhein, aur **`Save`** karein *(geofence hi app mein site ka distance batata hai)*. Ridge Works 3 active sites banati hai.

![Address search autocomplete auto-filling New Site fields and map](./images/getting-started/walkthrough-03-site-address-search.png)

![Site Geofence Boundary with corner drag handles over aerial imagery](./images/getting-started/walkthrough-04-site-geofence.png)

![Sites table listing all three active sites](./images/getting-started/walkthrough-05-sites-active.png)

#### Step 4 & Step 5: `Resource Catalog` Mein Services Aur Materials Add Karna
1. **`Resources > Resource Catalog`** open kar ke **`+ New Item`** click karein:
   - **Services:** **`Trade`** (`Snow removal`), **`Service Type`** (`Push Lots` / `Deice Lots`), aur **`Item Name`** (`Snow Plowing` / `Salting`) fill kar ke save karein. `Service Type` hi reporting aur contract pricing ko consistent rakhta hai.
2. **Materials:** Usi catalog mein **`+ New Item`** par **`Category`** ko **`Material`** par set karein aur name + count unit chunein (e.g., `Bagged Rock Salt` in `Bags`).
   - *Important Billing Difference:* Materials sirf **quantities track** karne ke liye hotay hain. Agar aap kisi material ka **paisa charge** karna chahte hain (jaise salt per ton) toh use **`Service`** ke tor par add karein aur **`Service Type`** + pricing contract rate se link karein.

![New Item modal in Resource Catalog configured for a Service item](./images/getting-started/walkthrough-06-catalog-service.png)

![New Item modal with Category set to Material for quantity tracking](./images/getting-started/walkthrough-07-catalog-material.png)

#### Step 6: People Add Karna (`Employees` vs `Contractors`)
- **Employee (`CRM > Employees > + New Employee`):** Field user ko app login ke liye sirf **`First Name`**, **`Last Name`**, aur **`Email`** chahiye. Isi screen par **`Mobile App Settings`**, **`Website Login Permissions`**, **`Routes`**, aur **`Pay Rates`** bhi hotay hain.
- **Contractor (`CRM > Contractors > + New Contractor`):** Contact person, company, aur email fill karein -> **`+ Assign Sites`** se choose karein ke contractor kaun si sites dekhega (Ridge Works example mein Riley ko 3 mein se 2 sites di gayin aur 3rd deliberately off chhori gayi).
  - *Crucial Visibility Rule:* Contractor ko mobile app par **sirf us ke `Sites` panel mein assigned sites hi dikhti hain**.

![Employee screen showing Profile, Mobile App Settings, and Website Login Permissions](./images/getting-started/walkthrough-08-employee-screen.png)

![Contractor Site Assignment modal selecting two of three sites](./images/getting-started/walkthrough-09-contractor-site-picker.png)

![Contractor record Sites panel displaying the two assigned sites](./images/getting-started/walkthrough-10-contractor-sites-panel.png)

#### Step 7: Form Build Karna (`Form Builder`)
1. **`Form Builder`** khol kar left palette se phone preview par drag-and-drop karein (crew ko app par bilkul yahi layout dikhta hai):
   - 2 **`Service`** fields (`Snow Plowing`, `Salting`) — *har ticked service se Service History record banta hai*.
   - **`Multiple Materials`** (`Add Materials +`) — step 5 ki materials list aur quantities log karne ke liye.
   - **`Paragraph`** (notes) aur **`Site Info`** (`Notes`, `Operating Hours`, `Maps`).
2. **`Permissions`** ke neeche **`Who can use this form`** = **`Everyone`** aur **`Form applies to these sites`** = **`All Sites`** rakhein, naam dein (`Winter Service Report`), aur **`Save`** karein.

![Form Builder showing field palette, live phone preview, Permissions, and Save](./images/getting-started/walkthrough-11-form-builder-preview.png)

#### Step 8 & Step 9: Mobile App Sign-In Aur Field Submission
1. Phone par crew apni contact email + Step 2 wala **`Company ID`** (ya **`Short ID`**) daal kar **`Setup Sitefotos`** tap karta hai *(koi app password nahi hota)*.
2. Sites **distance** ke hisaab se sorted dikhti hain (Employee ko account ki teeno sites dikhti hain; contractor ko sirf us ki assigned sites).
3. Site tap kar ke form kholein -> **`Snow Plowing`** aur **`Salting`** check karein -> **`Add Materials`** (`+`) se **`Bagged Rock Salt`** (`12` `Bags`) add karein -> notes likh kar **`Submit`** tap karein -> `"Form submitted successfully."` toast aa jayega.

![Mobile app sign-in screen with email and Short Company ID](./images/getting-started/walkthrough-12-app-signin.png)

![Mobile app Sites screen listing all three sites sorted by distance](./images/getting-started/walkthrough-13-app-sites-list.png)

![Form live on mobile app during a site visit](./images/getting-started/walkthrough-14-app-form-open.png)

![Select Material sheet in mobile app populated from Resource Catalog](./images/getting-started/walkthrough-15-app-select-material.png)

![Completed mobile form with services checked, 12 bags of rock salt logged, and note entered](./images/getting-started/walkthrough-16-app-form-filled.png)

![Sites screen confirming Form submitted successfully](./images/getting-started/walkthrough-17-app-submitted.png)

#### Step 10 & Step 11: `Service History` Mein Kaam Aana Aur Next Steps
- Backoffice mein **`Service History`** kholein: ek hi form submission se **har checked service ka alag record** (`Snow Plowing` aur `Salting`) status **`LOGGED`** aur **`Source: MOBILE`** ke saath ban chuka hota hai — admin yahin se review aur **Approve** kar ke reporting aur invoicing mein bhejta hai.
- **Agla Kya Setup Karein:** **Clients** (`CRM > Clients` -> Client 1/2/3 on Sites), **Roles** (`Settings > Roles`), **Routes**, **Pricing Contracts**, aur daily **Service History** approval workflow.

![Service History table showing Snow Plowing and Salting in LOGGED status with source MOBILE](./images/getting-started/walkthrough-18-service-history.png)

---

### 3. System Actually Kaise Kaam Karta Hai (End-to-End Architecture)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **Dual Auth Separation (`Website` vs `Mobile App`)** | Website **`www.sitefotos.com`** par **Email + Password** lagta hai; Mobile App par **Email (contact record wali) + Case-Sensitive `Company ID` / `Short ID`** lagta hai (no password). |
| **Employee vs Contractor App Scope** | **Employee** ko account ki sites (route/list settings ke mutabiq) distance se sorted dikhti hain; **Contractor** ko mobile app par **sirf** us ke record ke **`Sites`** panel wali assigned sites hi dikhti hain. |
| **1 Checked `Service` Field = 1 `Service History` Row** | Form mein jitne **`Service`** fields tick hote hain (`Snow Plowing`, `Salting`), backoffice **`Service History`** mein utni alag rows **`LOGGED`** (`Source: MOBILE`) state mein create hoti hain. |
| **`Service` (Billable) vs `Material` (Quantity Tracking)** | Chargeable item (e.g., per-ton salt) **`Service`** category + **`Service Type`** + **Pricing Contract** ke through price hota hai; **`Material`** category `Add Materials` se sirf unit count (`Bags`) track karti hai. |

```mermaid
flowchart TD
    A["1-2. Backoffice Sign-In -> Copy Case-Sensitive Company ID / Short ID"] --> B["3. Create Sites + Drag Geofence Corners (Drives Distance Sorting)"]
    B --> C["4-5. Resource Catalog: Services (Trade + Service Type) & Materials (Units)"]
    C --> D["6. CRM: Employees (App + Optional Web Login) & Contractors (+ Assign Sites)"]
    D --> E["7. Form Builder: Service Fields + Multiple Materials + Permissions -> Save"]
    E --> F["8. App Login: Contact Email + Company ID (No Password)"]
    F -->|"Employee"| G["Sees Account Sites Sorted by Distance"]
    F -->|"Contractor"| H["Sees ONLY Assigned Sites"]
    G --> I["9. Site Visit: Check Services, Log Materials, Notes -> Submit"]
    H --> I
    I --> J["10. Backoffice Service History: 1 LOGGED (MOBILE) Row per Checked Service -> Ready to Approve & Bill"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Contractor Ko Site App Mein Nazar Nahi Aa Rahi?** Sab se common wajah: contractor record par **`Sites`** panel mein woh site assign nahi hui (`CRM > Contractors > Assign Sites`).
- **`Company ID` Kaam Nahi Kar Raha?** Account Settings > Profile ke **Copy** buttons use karein — `Company ID` aur `Short ID` dono **case-sensitive** hote hain.
- **Material Invoice Par Charge Nahi Ho Raha?** `Category: Material` sirf quantity track karta hai; client/contractor billing ke liye use **`Service`** ke tor par **`Service Type`** aur Pricing Contract rate ke saath banayein.
- **Form Submission Ke Baad `Service History` Khali Hai?** Confirm karein ke form mein check boxes **`Service` field** se lage the (`Checkboxes` field Service History records nahi banate).

---

## 4. Getting Started with Sitefotos

**Source:** [Getting Started with Sitefotos](https://help.sitefotos.com/articles/getting-started-with-sitefotos)  
**Category:** Getting Started | **Last Updated:** December 19, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
Sitefotos aap ke office (`www.sitefotos.com` backoffice) aur field crews (mobile app) ko **3 basic building blocks** ke gird jorta hai — jinhein isi order mein set up karna hota hai:
1. **Sites:** Woh properties jin par aap service karte hain.
2. **People (`CRM`):** Employees, external Contractors, aur reports ke liye Clients.
3. **Forms (`Form Builder`):** Field completions (photos + check-in/out times + services).

Is ke ilawa platform mein 4 optional layers hain jin par aap baad mein grow kar sakte hain: **`Routes`**, **`Workorders`**, **`Time Tracking`**, aur **`Roles`**.

---

### 2. Step-by-Step Guide (Urdglish)

#### How the Pieces Fit Together
- **`Sites`:** Everything in Sitefotos happens on a site.
- **`CRM`:** Employees (apni team), Contractors (bahar ki teams), Clients & Companies.
- **`Forms`:** Ek baar design karein; crews photos, check-in aur check-out times ke saath submit karte hain.
- **Mobile App vs Backoffice:** Field app mein crews apni sites/forms dekhte aur check-in karte hain; backoffice **`www.sitefotos.com`** mein aap sab set up aur track karte hain.

#### Steps 1 to 6: Core 6-Step Launch Sequence
1. **Step 1 — Add Your Sites (`Sites`):** Property name aur street address daal kar sites banayein — Sitefotos address se property ko map par khud place karta hai (jo baad mein maps aur location-aware features power karta hai).

![The Sites page in backoffice acting as home base for operations](./images/getting-started/getting-started-sites.png)

2. **Step 2 — Add Your People (`CRM`):**
   - **Employees:** Login email daal kar welcome email bhejein.
   - **Contractors:** External contractor ke record par **`Create Sitefotos Account`** click karne par unhein welcome email khud jati hai; jabke **internal contractors** aap ke apne **`Company ID`** se sign in karte hain.
   - **Clients:** CRM mein clients add kar ke un ki sites par assign karein taake unhein form reports mil sakein.
3. **Step 3 — Add Your Services (`Resources > Resource Catalog`):** **`+ New Item`** click kar ke har service add karein: **`Trade`**, **`Service Type`**, aur **`Item Name`** (jo crews app par dekhte hain). Forms, **`Service History`**, aur pricing contracts sab isi item structure par bante hain.

![Resource Catalog highlighting Trade, Service Type, and Item Name columns for Snow removal services](./images/getting-started/getting-started-resource-catalog.png)

4. **Step 4 — Build Your First Form (`Form Builder`):** Service confirmation (before/after photos) banayein aur **`Service` field** add karein *(sirf `Service` fields hi `Service History` records banate hain)*. Do settings access tay karti hain: **`Form applies to these sites`** aur **`Who can use this form`** (`Everyone`, `Employees only`, `Contractors only`, ya specific people).

![Form Builder showing left palette, middle live phone preview, and right permissions panel](./images/getting-started/getting-started-form-builder.png)

5. **Step 5 — Get the Field Signed In:** Crews App Store / Google Play se **Sitefotos** app install kar ke apni **email + `Company ID`** se sign in karte hain *(apne Sitefotos account wale external contractors apni Company ID use karte hain)*. Open karte hi unhein apni assigned sites aur shared forms dikh jate hain.
6. **Step 6 — Watch the Work Come In:** Check-in, form completions, aur photos real time mein backoffice mein aati hain: photos **`Photos`** mein, services **`Service History`** mein, aur sab kuch **`Reports`** mein export/report hota hai.

#### Optional Layers to Grow Into
| Layer | Kab Use Karein | System Role |
| :--- | :--- | :--- |
| **`Routes`** | Jab crews ke liye site order aur limited site list set karni ho | Active routes mobile app mein dikhne wali sites aur forms drive karti hain |
| **`Workorders`** | Jab specific contractor ko specific date/site par ek job dispatch karni ho | Scheduled dates aur apna status lifecycle carry karti hain |
| **`Time Tracking`** | Jab per-visit check-in ke saath poore workday ka clock-in/out track karna ho | Shifts, overtime, aur payroll hours capture karti hain |
| **`Roles`** | Jab office staff ko websites logins aur module permissions deni hon | **`Settings > Roles`** mein define ho kar multi-employee login assignment mein lagti hain |

---

### 3. System Actually Kaise Kaam Karta Hai (Under the Hood)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **3-Block Core Dependency** | **`Sites`** (location/geofence) + **`People`** (`Company ID` scope & auth) + **`Forms`** (`Service` fields wired to `Resource Catalog` `Service Types`) mil kar minimum viable operational loop complete karte hain. |
| **Dual Auth Separation for Contractors** | **Internal contractors** aap ki **`Company ID`** use karte hain; external contractors **`Create Sitefotos Account`** (ya linked account) se aayi **apni `Company ID`** par log in karte hain. |
| **Form Sharing = 2-Axis Gate** | Crew tabhi form use kar sakta hai jab **(A) Site matches** (`Form applies to these sites`) aur **(B) User matches** (`Who can use this form`: Everyone / Employees / Contractors / Specific people) dono satisfy hon. |
| **Automatic Capture Metadata** | Har app form submission automatically **check-in & check-out times** capture karta hai aur data ko 3 backoffice streams (`Photos`, `Service History`, `Reports`) mein feed karta hai. |

```mermaid
flowchart TD
    A["Step 1: Sites (Name & Street Address -> Auto Map Pin)"] --> B["Step 2: CRM People (Employees, Contractors [Internal vs External ID], Clients)"]
    B --> C["Step 3: Resource Catalog (+ New Item: Trade + Service Type + Item Name)"]
    C --> D["Step 4: Form Builder (Service Fields + Photos + Site & User Permissions)"]
    D --> E["Step 5: App Sign-In (Email + Company ID)"]
    E --> F["Step 6: Live Backoffice Streams (Photos + Service History + Reports)"]
    F --> G["Grow Later: Routes | Workorders | Time Tracking | Settings > Roles"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Pro-Tip (Chote Setup Se Shuru Karein):** Day 1 par poora account configure kar ke team ko confuse karne ke bajaye **chand sites, ek crew, aur ek clear form** se launch karein — jab crew sahi sites aur asaan form dekhta hai toh trust jaldi banta hai.
- **Service History Record Nahi Ban Raha?** Step 4 mein ensure karein ke form mein Step 3 wali services **`Service` field** ke zariye lagayi gayi hain (generic checkbox fields record nahi banate).
- **Contractor Ko Login Details Nahi Milin?** Verify karein ke aap ne contractor record par **`Create Sitefotos Account`** click kiya tha (for external) ya internal contractor ko apni **`Company ID`** di hai.

---

## 5. Giving a Contractor Access to the Mobile App

**Source:** [Giving a Contractor Access to the Mobile App](https://help.sitefotos.com/articles/contractor-mobile-app-access)  
**Category:** Getting Started | **Last Updated:** December 28, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
Kisi bhi subcontractor ke liye Sitefotos mobile app useful hone ke liye **3 cheezein** isi sequence mein zaroori hoti hain:
1. **Contact + Login (`Company ID`):** `CRM > Contractors` mein contractor record (exact sign-in email + Company ID setup / Welcome email).
2. **Site Assignment:** Kam az kam ek **Site** us contractor ki company ko assigned ho.
3. **Form Sharing:** Us site par attached aur contractor (ya un ke specific contact) ke saath shared **Active Form**.

---

### 2. Step-by-Step Guide (Urdglish)

#### Step 1: Contractor Aur Un Ka Login Setup Karna
1. Backoffice mein **`CRM > Contractors`** open karein aur **`First Name`**, **`Last Name`**, aur **`Email`** add karein *(Email sab se ahem hai — crew isi email se sign in karti hai)*.
2. **Access Code / Company ID Choose Karein (3 Scenarios):**
   - **New External Contractor:** Ensure karein ke contact ko **contractor access code** assigned ho (yahi code un ki **`Company ID`** banta hai, aur **bina is ke Welcome email nahi ja sakti**). Phir **`Create Sitefotos Account`** button click karein.
   - **Already Uses Sitefotos (Existing Account):** `Create Sitefotos Account` click **na** karein — un se un ki **32-character `Long Company ID`** *(Short ID nahi)* maangein aur **`Sitefotos Account`** section mein paste kar ke link karein *(dekhein [How to Link an Existing Contractor Account](https://help.sitefotos.com/articles/how-to-link-an-existing-contractor-account))*.
   - **Internal Contractor:** Unhein alag code nahi chahiye — woh aap ki company ki apni **`Company ID`** se sign in karte hain *(dekhein [Internal vs External Contractors](https://help.sitefotos.com/articles/internal-vs-external-contractors))*.

> **Agar `Create Sitefotos Account` Button Nazar Na Aaye:**  
> Contractors **edit** karna aur **add** karna 2 alag role permissions hain! CRM mein **pehle se mojood** contractor ka Sitefotos account banane ke liye aapke role mein **`edit contractors`** permission honi chahiye; **naya contractor** add karne ke liye **`add contractors`** permission chahiye. Agar aapka role dono kaam karta hai toh dono permissions enable honi zaroori hain — kuch missing ho toh account admin se apna role update karwayein.

![New Contractor screen showing Profile fields on top, Sitefotos Account section with Create Sitefotos Account below, and right-side assignment panels](./images/getting-started/contractor-app-access-create.png)

#### Step 2: The Welcome Email & Rate Limit
- **`Create Sitefotos Account`** click karte hi contractor ko Welcome email chali jati hai:
  - **Subject:** `Welcome to Sitefotos: [your company name] set up your account`
  - **Content:** App download links + un ki sign-in **`Company ID`**.
- Dubara bhejne ke liye contractor record par **`Resend Welcome Email`** click karein. *(Rate Limit: Sitefotos per contact **1 ghante mein zyada se zyada ek** welcome email bhejta hai.)*

#### Step 3: Unhein Dekhne Ke Liye Kaam Dein (`Sites` + `Forms`)
1. **Sites Assign Karein:** Contractor ko **sirf** wohi sites dikhti hain jin par un ki company assigned ho. **`Sites`** khol kar har service site par contractor add karein (ya `Sites` / `Contractors` page se bulk assign karein).
2. **Forms Share Karein:** **`Form Builder`** mein check karein ke form **(a)** contractor ya specific contact (ya Everyone) ke saath shared ho, aur **(b)** us site par attached ho.

![Contractor record Sites panel displaying the exact assigned sites visible to the contractor in the mobile app](./images/getting-started/contractor-app-access-sites.png)

#### Step 4: Jab Phir Bhi Work Nazar Na Aaye / API Automation
- Agar contractor ab bhi sites ya forms na dekh sake toh is check order mein troubleshoot karein: **Sign-in email confirm -> Site assignment -> Routes -> Form sharing -> Form active status** *(dekhein [Why is a Site or Form Not Showing in the Mobile App?](https://help.sitefotos.com/articles/site-or-form-not-showing))*.
- **API Option:** Sitefotos API bhi bilkul isi tarah contractors create aur welcome emails send kar sakta hai (API docs ke liye support se pooch sakte hain).

---

### 3. System Actually Kaise Kaam Karta Hai (3-Gate App Access Model)

| Gate | Requirement | Agar Missing Ho Toh Kya Hota Hai |
| :--- | :--- | :--- |
| **Gate 1 — Auth Identity** | Exact **`Email`** + **`Company ID`** (new external = generated code; existing = 32-char `Long Company ID`; internal = your `Company ID`) | Crew app sign-in nahi kar sakti, ya **`Welcome Email`** send hi nahi hoti agar access code missing ho |
| **Gate 2 — Site Assignment** | Contractor company **`Sites`** panel par assigned ho | Mobile app mein site list khali dikhti hai (chahe login sahi ho) |
| **Gate 3 — Form Permissions** | Form **`Active`** ho + **Site** attached ho + **Contractor / Specific Contact** ke saath shared ho *(plus active Routes)* | Site dikhti hai magar us par check-in/submit karne ke liye form nazar nahi aata |

- **1-Email-Per-Hour Throttle:** Backend anti-spam/rate limiter **`Resend Welcome Email`** aur **`Create Sitefotos Account`** par max **1 welcome email per contact per hour** enforce karta hai.
- **Role Permission Split (`Add` vs `Edit` Contractors):** Existing CRM contractor record par **`Create Sitefotos Account`** UI button dikhane ke liye user ke role mein **Edit Contractors** permission lazmi honi chahiye, jabke naya contractor add karne ke liye **Add Contractors** alag permission hoti hai.

```mermaid
flowchart TD
    A["CRM -> Contractors: Add First Name, Last Name & Exact Sign-In Email"] --> B{"Contractor Type?"}
    B -->|"New External Contractor"| C["Assign Access Code -> Click Create Sitefotos Account -> Sends Welcome Email (Max 1/hr/contact)"]
    B -->|"Existing Sitefotos User"| D["Paste 32-Char Long Company ID into Sitefotos Account"]
    B -->|"Internal Contractor"| E["No Code Needed -> Uses Your Company ID"]
    C --> F["Assign Sites (Sites Page, Contractor Sites Panel, or Bulk Actions)"]
    D --> F
    E --> F
    F --> G["Form Builder: Active Form Shared with Contractors/Contact + Attached to Those Sites"]
    G --> H["Contractor App Shows Exact Sites & Forms"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **`Create Sitefotos Account` button dikhai nahi de raha?** Apne account admin se **`Settings > Roles`** check karwayein: existing contractor ka account banane ke liye **`Edit Contractors`** aur naya add karne ke liye **`Add Contractors`** dono permissions alag hoti hain.
- **`Create Sitefotos Account` click kiya magar Welcome Email nahi gayi?** Pehle check karein ke contact ko **contractor access code** assigned hai ya nahi — bina access code welcome email send nahi hoti.
- **Repeated **`Resend Welcome Email`** kaam nahi kar raha?** Per contact **1 welcome email per hour** ki limit hai — 1 ghante baad dubara try karein aur spam folder check karwayein.
- **Contractor sign in ho gaya magar koi site/form nahi dikh raha?** Order mein check karein: (1) Exact Email & Company ID, (2) Contractor **`Sites`** assignment, (3) Active **`Routes`**, (4) **`Form Builder`** sharing + site attachment, (5) Form **`Active`** status.
- **Existing user ke liye duplicate account na banayein:** Agar contractor pehle se Sitefotos use karta hai toh **`Create Sitefotos Account`** dabane ke bajaye 32-char **`Long Company ID`** se link karein.
