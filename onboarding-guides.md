# Module: Onboarding Guides

> **Category URL:** https://help.sitefotos.com/categories/onboarding  
> **Guide Language:** Urdglish (Roman Urdu + English)

## Items Index
1. [QuickBooks and Sitefotos Sync](#1-quickbooks-and-sitefotos-sync)
2. [Pricing, Invoicing and Billing, Phase 4: Automatic Fee Billing](#2-pricing-invoicing-and-billing-phase-4-automatic-fee-billing)
3. [Snow Command Center 2, Phase 3: Running a Storm](#3-snow-command-center-2-phase-3-running-a-storm)
4. [Snow Command Center 2, Phase 1: Getting Ready](#4-snow-command-center-2-phase-1-getting-ready)
5. [Resource Catalog: Creating and Managing Items](#5-resource-catalog-creating-and-managing-items)
6. [Resource Catalog: Choose the QuickBooks Item for Each Service](#6-resource-catalog-choose-the-quickbooks-item-for-each-service)
7. [API Integrations](#7-api-integrations)
8. [Proposals, Templates and Revisions](#8-proposals-templates-and-revisions)
9. [Work Order Schedules and NTEs](#9-work-order-schedules-and-ntes)
10. [Conversations: Messages, Calls and Notes in One Place](#10-conversations-messages-calls-and-notes-in-one-place)
11. [Creating Service Levels](#11-creating-service-levels)
12. [Service History for Basic Operations](#12-service-history-for-basic-operations)
13. [Service History Actions](#13-service-history-actions)
14. [Pricing Contracts](#14-pricing-contracts)
15. [Accounting — Invoices & Bills](#15-accounting---invoices-bills)
16. [Time Tracking](#16-time-tracking)
17. [Reports](#17-reports)
18. [Livemap: Keep Up With your Field Team](#18-livemap-keep-up-with-your-field-team)
19. [Routes](#19-routes)
20. [Employees: Roles & Permissions](#20-employees-roles-permissions)
21. [Employees: Setup](#21-employees-setup)
22. [Maps & Snow Bidder](#22-maps-snow-bidder)
23. [Estimates: Creating Estimates and Emailing Proposals](#23-estimates-creating-estimates-and-emailing-proposals)
24. [Generating Work Orders from Estimates](#24-generating-work-orders-from-estimates)
25. [Resource Catalog: How to Import Data](#25-resource-catalog-how-to-import-data)
26. [Service Forms and T&M Forms, Step by Step](#26-service-forms-and-tm-forms-step-by-step)
27. [Internal vs External Contractors](#27-internal-vs-external-contractors)
28. [Pricing, Invoicing and Billing, Phase 5: Payroll in Time Tracking](#28-pricing-invoicing-and-billing-phase-5-payroll-in-time-tracking)
29. [Pricing, Invoicing and Billing, Phase 3: Approve, Invoice and Bill](#29-pricing-invoicing-and-billing-phase-3-approve-invoice-and-bill)
30. [Pricing, Invoicing and Billing, Phase 2: Estimates and Work Orders](#30-pricing-invoicing-and-billing-phase-2-estimates-and-work-orders)
31. [Pricing, Invoicing and Billing, Phase 1: Pricing Contracts and How Services Are Priced](#31-pricing-invoicing-and-billing-phase-1-pricing-contracts-and-how-services-are-priced)
32. [Parent and Child Work Orders](#32-parent-and-child-work-orders)
33. [Employees: Give Several Employees a Website Login at Once](#33-employees-give-several-employees-a-website-login-at-once)
34. [Routes: Plan a Route with Drive Times](#34-routes-plan-a-route-with-drive-times)
35. [Snow Command Center 2, Phase 4: Escalations, Communication and Reports](#35-snow-command-center-2-phase-4-escalations-communication-and-reports)
36. [Snow Command Center 2, Phase 2: Reading the Desk](#36-snow-command-center-2-phase-2-reading-the-desk)
37. [Employees: Resend Login Emails to Several Users at Once](#37-employees-resend-login-emails-to-several-users-at-once)
38. [Limit Which Sites an Employee Can See (Mobile App and Website)](#38-limit-which-sites-an-employee-can-see-mobile-app-and-website)
39. [Form Builder: Minimum Photos, Inspection Field and Gallery Uploads](#39-form-builder-minimum-photos-inspection-field-and-gallery-uploads)
40. [Site Observations: Review and Act on Field Issues](#40-site-observations-review-and-act-on-field-issues)
41. [Contractors & Compliance](#41-contractors-compliance)
42. [Working with Tables: Summary Tiles, Filters and Saved Views](#42-working-with-tables-summary-tiles-filters-and-saved-views)
43. [Sites: Map View and Site Preview](#43-sites-map-view-and-site-preview)
44. [Payment Terms: Set Defaults and Know Which Terms Apply](#44-payment-terms-set-defaults-and-know-which-terms-apply)
45. [Summary Tiles in Accounting and Time Tracking](#45-summary-tiles-in-accounting-and-time-tracking)
46. [Photo Sources and Web Form Uploads](#46-photo-sources-and-web-form-uploads)
47. [New User Onboarding Guide](#47-new-user-onboarding-guide)
48. [Photos: How to Manage Your Dashboard](#48-photos-how-to-manage-your-dashboard)
49. [Site Leads: How are They Different from Sites?](#49-site-leads-how-are-they-different-from-sites)

---

## 1. QuickBooks and Sitefotos Sync
**Source:** [QuickBooks and Sitefotos Sync](https://help.sitefotos.com/articles/quickbooks-and-sitefotos-sync)  
**Category:** Onboarding Guides | **Last Updated:** December 28, 2026 *(Original guide date: December 11, 2026)*

### 1. Quick Summary (Asaan Lafzon Mein)
Sitefotos ko **QuickBooks Online (QBO)** se connect karne par aap ki **services**, **clients**, aur **contractors** QuickBooks records ke saath sync rehte hain, aur aap ke **invoices** aur **bills** sahi customer/vendor, line descriptions, invoice numbering, aur payment terms ke saath seedha QuickBooks mein export hote hain.

| Library / Record | Linking Method | Extra Required Step |
| :--- | :--- | :--- |
| **Services (`Resource Catalog`)** | QuickBooks Import Wizard | Har item ka **`Trade`** aur **`Service Type`** verify/set karein |
| **Clients** | QuickBooks Import Wizard | **`Default Payment Terms`** check karein |
| **Contractors** | QuickBooks Import Wizard | Agar mobile app use karte hain toh un ka Sitefotos account link karein |
| **Sites** | Manually (by hand), ek site ek waqt mein | Har site par **`Quickbooks Customer`** select kar ke save karein |

> **Prerequisites:**
> - Jis company ko connect karna hai us ka **QuickBooks Online login** hona chahiye.
> - **`API Integrations`** aur **`Account Settings`** ka access hona chahiye.

---

### 2. Step-by-Step Guide (Urdglish)

#### Step 1: QuickBooks Connect Karna
1. Left menu mein **`API Integrations`** kholein.
2. **`Sales & Workorder Systems`** ke neeche **`QuickBooks`** card par **`Connect`** click karein.
3. QuickBooks Online mein sign in kar ke company choose karein.
4. Sitefotos par wapas aa kar verify karein ke card **`Connected`** show kar raha hai *(agar connection drop ho toh **`Reconnect`** dabayein)*.

![QuickBooks card in API Integrations under Sales and Workorder Systems showing Connected status and Reconnect button](./images/onboarding-guides/quickbooks-api-connected.jpg)

#### Step 2: Services, Clients Aur Contractors Import Karna
1. **`Resources > Resource Catalog`**, **`CRM > Clients`**, ya **`CRM > Contractors`** open karein aur toolbar par **`QuickBooks`** button click karein.
2. Pehli baar wizard list khali hogi — **`Sync From QuickBooks`** click karein taake QBO se records load hon.
3. Har row par status dikhta hai: **`New`** (Sitefotos mein abhi nahi hai) ya **`Updated`** (pehle import ho chuka tha aur QBO mein change hua hai).
4. Zaroori rows select karein (ek ek ya sab) aur **`Import Selected`** dabayein. *(Note: Wizard khud update nahi hota — jab bhi QBO mein naya data dalna ho toh dubara **`Sync From QuickBooks`** click karein.)*

![Resource Catalog toolbar featuring the QuickBooks import button](./images/onboarding-guides/quickbooks-catalog-button.jpg)

![QuickBooks Services Integration wizard showing Sync From QuickBooks, New and Updated statuses, and Import Selected button](./images/onboarding-guides/quickbooks-import-wizard.jpg)

##### Import Ke Baad Teeno Libraries Ka Setup:
- **Services:** Sitefotos service ko **`Service Type`** ke zariye price karta hai *(crew form par item tap karti hai -> item Service Type se jurta hai -> site pricing contract mein us Service Type ka rate lagta hai)*. Imported service jab tak **`Resource Catalog`** mein sahi **`Trade`** aur **`Service Type`** na rakhe, pricing contract us par price nahi uthayega — har imported item check/edit karein *(dekhein [Pricing, Invoicing and Billing, Phase 1](https://help.sitefotos.com/articles/pricing-invoicing-billing-phase-1))*.
  - **QuickBooks Item per Service (`No QuickBooks item` tile):** Resource Catalog mein har service ka **ek QuickBooks item** hota hai jo invoices, bills, imports aur exports sab use karte hain. Unlinked services dhoondhne ke liye **`No QuickBooks item`** tile use karein *(dekhein Onboarding Guides `#48` — **Resource Catalog: Choose the QuickBooks Item for Each Service**)*.
- **Clients:** Record par **`API Integrations > Quickbooks Customer`** auto-link hota hai aur **`Default Payment Terms`** import hoti hain (baad mein QBO mein terms badlein toh import wizard mein update dikhta hai jahan aap apply karna choose kar sakte hain).
- **Contractors:** Record par **`API Integrations > Quickbooks Vendor`** auto-link hota hai taake bills sahi vendor ko jayein. Agar contractor Sitefotos mobile app bhi use karega toh **`Sitefotos Account`** section mein un ki Contractor ID se link karein ya account create karein *(dekhein [How to Link an Existing Contractor Account](https://help.sitefotos.com/articles/how-to-link-an-existing-contractor-account))*.

#### Step 3: Har Site Ko QuickBooks Customer Se Link Karna
Kyunke Sitefotos mein sab kuch site ke hisaab se organize hota hai, har site par us ka QuickBooks customer manually link karna hota hai:
1. **`Sites`** mein ja kar site open karein.
2. Neeche **`API Integrations`** section par scroll karein.
3. **`Quickbooks Customer`** dropdown se QuickBooks customer choose karein aur **`Save`** click karein.

![Site API Integrations section with Quickbooks Customer selector](./images/onboarding-guides/quickbooks-site-customer.jpg)

#### Step 4: Configure Karna Ke Sitefotos QuickBooks Ko Kya Bhejega
Top-right avatar -> **`Settings > Accounting Settings`** open karein. QuickBooks area mein **4 tabs** hote hain (header mein connected company name aur `Fields last read` time show hota hai):

1. **`Invoice fields` & `Bill fields` (Field Linking):**
   - Har field ke liye 3 options mein se ek chunein: **`SiteFotos field`** (Sitefotos value bhejo), **`QuickBooks fills`** (QBO khud fill kare), ya **`Off`** (mat bhejo).
   - Jab tak **`Save field links`** click nahi hota tab tak standard QB export chalta rehta hai. Naye QBO fields parhne ke liye **`Refresh from QuickBooks`** dabayein. Apne Sitefotos invoice numbers bhejne ke liye pehle QuickBooks mein **custom transaction numbers** ON karein.

![Field Linking on the Invoice fields tab showing SiteFotos field, QuickBooks fills, Off selectors and Save field links](./images/onboarding-guides/quickbooks-invoice-field-linking.jpg)

2. **`QuickBooks Settings` (Line Descriptions & Export Toggles):**
   - **`Invoice Descriptions` & `Bill Descriptions`:** Click kar ke fields add karein aur drag kar ke order set karein: `Date/Time`, `Site Name`, `Description`, `Service ID`, `Event`, `Lo(in) - Hi(in)`, `Internal Work Order`, `External Work Order`, `Check-in`, aur `Check-out` — saath **`Live Preview`** dikhta hai.
   - **`Invoice Export Settings` & `Bill Export Settings`:** Choose karein `Export Payment Terms`, `Sync SiteFotos to QuickBooks`, `Sync QuickBooks to SiteFotos`, `Sync Tax and Price from QuickBooks`, aur `Export SiteFotos invoice number` (ya bill number).
   - **`Save QuickBooks Settings`** dabayein — descriptions aur export settings ek saath save ho kar har export par apply hote hain.

![QuickBooks Settings tab showing Invoice Descriptions, Bill Descriptions field chips, and Save QuickBooks Settings](./images/onboarding-guides/quickbooks-settings-tab.jpg)

3. **`Payment Terms`:** QuickBooks se aayi terms list hoti hain aur default invoice/bill terms set hoti hain *(dekhein [Payment Terms: Set Defaults and Know Which Terms Apply](https://help.sitefotos.com/articles/payment-terms))*.

#### Step 5: Invoices Aur Bills Export Karna
1. **`Service History`** mein approved services se invoices aur bills create karein.
2. **`Accounting > Invoices`** (ya **`Bills`**) mein document open kar ke **`Export To QB`** click karein, aur list mein export status column check karein. *(Emailed PDFs Sitefotos preview se match karti hain.)*
3. **Important Email Rule:** Sitefotos se invoice ko QuickBooks mein **`Export To QB`** karne par **client ko kabhi auto-email nahi jati** — jab aap ready hon toh invoice **QuickBooks ke andar se** send karein.

---

### 3. System Actually Kaise Kaam Karta Hai (Under the Hood)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **Manual Pull Wizard (`Sync From QuickBooks`)** | Import wizard background auto-import nahi karta; jab tak user **`Sync From QuickBooks`** click na kare tab tak `New`/`Updated` records pull nahi hote — is se account data user control mein rehta hai. |
| **Pricing Resolution Bridge (`Item` -> `Service Type`)** | QB se aaya service item sirf naam lata hai; crew app mein item tap karta hai -> item apni **`Service Type`** se jorta hai -> site pricing contract mein us **`Service Type`** ka rate lagta hai. Is liye imported services par **`Trade`** aur **`Service Type`** set karna mandatory hai. |
| **Site-Level Customer Anchor** | Client record QB Customer se linked hone ke bawajood har **Site** par bhi **`Quickbooks Customer`** link hona zaroori hai — bina us ke site-level invoice export fail/wrong customer par ja sakti hai. |
| **Staged Field Linking Activation** | **`Invoice fields` / `Bill fields`** mein changes turant live nahi hote; jab tak **`Save field links`** nahi dabta tab tak system standard QuickBooks export profile use karta hai. |
| **Unified Export Settings Commit** | **`Invoice/Bill Descriptions`** aur **`Invoice/Bill Export Settings`** dono ek saath **`Save QuickBooks Settings`** par commit ho kar har future **`Export To QB`** action par enforce hote hain. |

```mermaid
flowchart TD
    A["API Integrations -> Connect QuickBooks Online"] --> B["Sync From QuickBooks in Resource Catalog, Clients & Contractors"]
    B --> C["Catalog Items: Verify Trade & Service Type for Pricing Contracts"]
    B --> D["Clients / Contractors: Verify Payment Terms & QB Customer/Vendor Link"]
    D --> E["Sites: Manually Set Quickbooks Customer & Save"]
    E --> F["Accounting Settings: Save Field Links, QuickBooks Settings & Payment Terms"]
    F --> G["Service History Approved -> Create Invoice/Bill -> Export To QB"]
    C --> G
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Pro-Tip (Order of Operations):** Pricing contracts banane se *pehle* QuickBooks se sync & import karein taake contracts seedha QBO-linked services use karein; har nayi site banate waqt **`Quickbooks Customer`** zaroor link karein; aur pehle export se pehle **`Invoice fields` / `Bill fields`** review kar ke **`Save field links`** dabayein.
- **Import wizard khali hai / naya QB record nahi dikh raha?** **`Sync From QuickBooks`** click karein — wizard auto-refresh nahi hota.
- **Imported service par price $0 / missing aa raha hai?** **`Resource Catalog`** mein us item ka **`Trade`** aur **`Service Type`** check karein, aur verify karein ke site ke pricing contract mein us **`Service Type`** ki row mojood hai.
- **Export galat customer par chala gaya?** Site record aur Client record dono ke **`API Integrations > Quickbooks Customer`** check karein.
- **Mere Sitefotos invoice numbers QuickBooks mein use nahi ho rahe?** Pehle QuickBooks mein **custom transaction numbers** ON karein, phir Sitefotos **`QuickBooks Settings`** mein **`Export SiteFotos invoice number`** enable karein.
- **Exports ruk gaye / fail ho rahe hain?** **`API Integrations`** mein ja kar QuickBooks card par **`Reconnect`** click karein.
- **Maine invoice sirf export ki thi lekin client ko email mil gayi?** Sitefotos export karte waqt client ko email **nahi** bhejta. Apni **QuickBooks settings** check karein aur tasalli karein ke QuickBooks khud customers ko auto-send par set na ho — agar wahan bhi off ho toh **Support** se contact karein.

---

## 2. Pricing, Invoicing and Billing, Phase 4: Automatic Fee Billing
- **Source:** [Pricing, Invoicing and Billing, Phase 4: Automatic Fee Billing](https://help.sitefotos.com/articles/pricing-invoicing-billing-phase-4)
- **Last Updated:** December 28, 2026 *(Original guide date: December 11, 2026)*

### Quick Summary (Urdglish)
Yeh *Pricing, Invoicing and Billing* series ka **Phase 4 of 5** hai! **`Per Month`** aur **`Per Season`** fixed fees crew ki reported services se bill **nahi** hotin — woh apne **Installments schedule** par bill hoti hain. Agar **`Automatic fee billing`** ON ho, toh har installment date par system Client Contract se ek **unsent invoice** aur Contractor Contract se ek **`Unbilled` bill** khud bana kar **`Accounting`** mein rakh deta hai (bina notification bheje!). Har monthly/seasonal fee ke liye apni **single-service `Service Type`** (e.g., `Seasonal Monthly Billing`) banana zaroori hai taake invoice par ghalt service naam (e.g., `Plow Lots`) na chhape!

---

### 1. Step-by-Step Guide (Urdglish mein)

#### Before You Start
- Complete [Phase 1: Pricing Contracts and How Services Are Priced](https://help.sitefotos.com/articles/pricing-invoicing-billing-phase-1), aur site par **Client Contract** (aur subcontracted ho toh **Contractor Contract**) mein **`Per Month`** ya **`Per Season`** row ho.

#### Step 1: Automatic Fee Billing ON Karein
1. **`Account Settings > Accounting Settings > Automatic fee billing`** par jayein.
2. **`Create fee invoices and bills automatically`** toggle ON karein. Screen khud batati hai: *"When on, fees are created as unsent invoices and bills when they come due. When off, nothing is created."* *(Yeh setting by default OFF hoti hai — OFF rehne par system kuch create nahi karta aur aapko invoices/bills khud banani padti hain).*

![Automatic fee billing setting in Account Settings > Accounting Settings](./images/onboarding-guides/pricing-phase-4-auto-fee-setting.png)

#### Step 2: Fee Row, `$0.00` Rows aur Installments Set Karein
1. Fee ko kisi aisi **`Service Type`** par rakhein jisme Resource Catalog mein **sirf ek active service** ho (for example, **`Seasonal Monthly Billing`**).
2. Site par crews jo baaki services report karengi, un har service ke liye contract mein **`$0.00`** row add karein *(yeh Service History mein `$0.00 "Covered by the seasonal fee"` dikhengi taake dobara charge na hon)*.
3. **`Per Month`** ya **`Per Season`** row par **`Installments Details`** (schedule icon) kholein:
   - Dates aur amounts enter karein *(saari installments ka sum row ki total price ke barabar hona zaroori hai)*.
   - **`Generate invoice before due date`** ko **`Same day (0 days)`** ya pehle (earlier) set karein.
   - **`Save`** click karein.

> **Date Cutoff & Toggle-Off Warnings (Zaroori):**
> - Jo installment date row create karte waqt **pehle hi guzar chuki ho**, woh automatic bill **nahi** hoti.
> - **`January 1, 2027`** se pehle wali dates ke installments bhi automatically create **nahi** hote — unhein khud banana padta hai.
> - Agar automatic fee billing **OFF** ho, toh **Installments dialog** khud warn karta hai ke in installments ke liye koi invoice ya bill nahi banegi — **Account Owner** isay `Accounting Settings` mein ON kar sakta hai.

![Installments window opened from Per Season row with dates, amounts, and Generate invoice before due date](./images/onboarding-guides/pricing-phase-4-installments-details.png)

#### Step 3: Accounting Mein Review, Send aur Export Karein
- Har installment due date par Sitefotos:
  - Client contract se **1 unsent invoice** banata hai (`due date` = installment date), aur
  - Contractor contract se **1 bill** banata hai (status = **`Unbilled`**).
- Example: Dec 1 ki **`$6,000` / `$4,200`** seasonal installment se **`$6,000`** ki invoice aur **`$4,200`** ka bill banta hai.
- **No Notification Rule:** Sitefotos invoice/bill banne par email/alert **nahi** bhejta — installment dates par khud **`Accounting`** khol kar review, send ya export karein.

---

### 2. How the System Actually Works (System Logic)

1. **Why a Single-Service `Service Type` Is Required (`QB / Oldest` Fallback Logic):**
   - Generated invoice line par us **catalog service ka naam** print hota hai jis ke neeche fee bill hui hai.
   - Agar fee wali `Service Type` mein Resource Catalog ke andar:
     - **0 active services** hon → Fee bill **nahi** hoti aur contract row error deti hai (`"Installment needs attention. Open installment details for the reason."`).
     - **2+ services** hon → System pehle **QuickBooks Online se mapped** service chunta hai, ya agar koi QBO-mapped na ho toh **sabse purani (oldest)** service chunta hai! *(Isliye purane contracts mein `Push Lots` par fee lagane se invoice par **`Plow Lots`** chhap jata tha!)*
     - **Exact 1 active service** ho (e.g., `Seasonal Monthly Billing`) → Invoice line par hamesha clean, sahi fee name chhapta hai.

2. **Idempotent Installment Engine (Missed vs. Duplicate Protection):**
   - Har installment sirf **ek hi dafa** invoice + bill generate karta hai (never billed twice). Agar kisi wajah se scheduled run miss ho jaye, toh missed installment agli billing run par ban jata hai — shart yeh hai ke date valid ho (not passed at row creation and `>= Jan 1, 2027`).

3. **Zero-Dollar Coverage Suppression (`$0.00` Rows):**
   - Jab baaki site services `$0.00` rows par hoti hain, toh crew app mein report kar sakta hai aur records Service History mein `"Covered by the seasonal fee"` (`$0.00`) ke saath track hoti hain bina double billing ke.

```mermaid
flowchart TD
    SET{"Automatic Fee Billing Toggle ON & Save?"} -->|"OFF"| MAN["Kuch auto create nahi hoga — Manual creation"]
    SET -->|"ON"| CAT{"Fee Service Type has how many Catalog Services?"}
    CAT -->|"0 Active Services"| ERR["Blocked: Installment needs attention!"]
    CAT -->|"2+ Services"| AMB["Picks QBO-mapped OR Oldest Service (e.g. Plow Lots on invoice!)"]
    CAT -->|"1 Dedicated Service (Recommended)"| DAT{"Installment Date Valid? (>= Jan 1, 2027 AND not past at creation)"}
    DAT -->|"No (Past / Pre-2027)"| SKP["Not Auto-Created — Create Manually"]
    DAT -->|"Yes"| GEN["On Generate Date (0+ days before Due Date)"]
    GEN --> INV["Creates 1 Unsent Client Invoice (Due Date = Installment Date)"]
    GEN --> BIL["Creates 1 Contractor Bill (Status: Unbilled)"]
    INV --> CHK["Silent Creation (No Notification) — Review in Accounting"]
    BIL --> CHK
```

---

### 3. Practical Tips & Troubleshooting (Kaam Ki Baatein)
- **Dedicated Fee `Service Type` banayein:** **`Seasonal Monthly Billing`** (ya aisi hi ek single-service type) Resource Catalog mein banayein aur har site ki monthly/seasonal fee usi par shift karein; site ki doosri crew services ke liye `$0.00` rows add karein.
- **First Installment Date se Pehle Row Banayein:** Agar contract row tab banayi jab pehli date guzar chuki thi, toh woh past installment auto create nahi hoga.
- **Har Mahine ki 1st ko Accounting Check Karein:** Kyunki creation par notification nahi aati, calendar reminder rakh kar **`Accounting`** mein nayi unsent invoices check karke bhejein.
- **Quick Troubleshooting:**
  - *`"Installment needs attention..."`?* → **`Installments Details`** kholein; aksar service type mein active service missing hoti hai ya past installment date hoti hai.
  - *Invoice par ghalt service naam aa raha hai?* → Fee wali `Service Type` mein 1 se zyada services hain; usko single-service type par shift karein.
  - *Services par `$0.00 "Covered by the seasonal fee"` dikh raha hai?* → Yeh bilkul sahi hai — fee installment se bill hoti hai taake services dubara charge na hon.
  - *Koi fee invoice nahi bani?* → Check karein: toggle ON hai, installment row creation par past nahi thi, aur date **`January 1, 2027`** ya uske baad ki hai.
- **Next Guide:** [Pricing, Invoicing and Billing, Phase 5: Payroll in Time Tracking](https://help.sitefotos.com/articles/pricing-invoicing-billing-phase-5)

---

## 3. Snow Command Center 2, Phase 3: Running a Storm
- **Source:** [Snow Command Center 2, Phase 3: Running a Storm](https://help.sitefotos.com/articles/snow-command-center-2-for-vendors-phase-3-running-a-storm)
- **Last Updated:** December 2026 *(Help article updated December 28, 2026)*

### Quick Summary (Urdglish)
Yeh **Snow Command Center 2 (SCC2)** training ka **Phase 3 of 4** hai, jo storm lifecycle chalane wale 2 main tabs cover karta hai:
1. **`Weather` Tab** (`Running`, `Closed`, `Coming Weather`, `Suggested`): Yahan storms open, monitor aur close hoti hain, aur closeout reports milti hain *(yaad: **`Send to client contacts`** dabane tak koi closeout report client ko nahi jati!)*.
2. **`Callouts` Tab**: Yahan aap contractors, clients aur employees se readiness confirmations track aur collect karte hain — is mein phone answers (`Mark all sites ready`), follow-up notices, aur storm call-off ke liye **`Cancel callouts` / `Send stand-down notice`** tools bhi shamil hain *(manual storms ya `Manual only` setting par **`Send readiness request`** khud dabana padta hai)*.

---

### 1. Part A — `Weather` Tab (4 Sub-Tabs)

#### 1. `Running` Sub-Tab (Live Storm Cards & Buttons)
Live storm card par naam (area + dates, e.g., `Butte area · Nov 17–18`), time zone, started time, cities (`Carson City, Reno · 2 sites`), **`Snow so far (radar estimate)`**, **`Additional forecast snow`**, aur **`Readiness`** counts (`ready`, `not ready`, `unanswered`, `open escalations`) dikhte hain *(weather data stale ho toh dono snow figures `"not available"` dikhti hain)*.

![Running storm card on the Weather tab showing radar estimate, forecast snow, readiness, and actions](./images/onboarding-guides/scc2-phase3-running-storm-card.png)

- **Action Buttons on Card:**
  - **`Show on desk`**: Poori desk ko isi storm par filter karke `Sites` tab kholta hai (`Show all` se filter hatta hai).
  - **`Storm report (Excel)`** aur **`Reports`**: Excel workbook aur PDF versions deta hai.
  - **`History`** aur **`Briefing`**: Kis ne storm kab aur kitni sites ke saath start ki + city-by-city snow aur NWS advisory breakdown *(Draft storyline ke liye complete forecast run chahiye)*.
  - **`End storm` & `Dismiss`**: Yeh sirf tab dikhte hain jab card kahe `"The forecast and radar cannot decide whether this storm happened."` — baraf pari ho toh **`End storm`**, aur storm bilkul na aaya ho toh **`Dismiss`**.

![Briefing view for a running storm showing forecast model, city snow so far, and NWS advisories](./images/onboarding-guides/scc2-phase3-storm-briefing.png)

#### 2. `Closed` Storms & Closeout Reports
- Closed storms **Month** ya **Year** ke hisaab se group hoti hain count ke saath (`"Closed out. Its report is kept as it was sent."`).
- Card par **`Reports`** dabane se har closeout report version dikhta hai (e.g., `Version 2 · replaces version 1`) **`Download PDF`**, **`Send to client contacts`**, aur **`Details`** ke saath.
- **Important Send Rule:** Jab tak koi **`Send to client contacts`** press na kare tab tak kuch email nahi hota; **ek baar send karne ke baad future revised versions unhi logon ko khud chale jaate hain!**
- *`"no forecast area issued for this storm's sites"` kyun likha aata hai?* → Kyunki forecast area sirf tab banta hai jab kisi site par lagataar 2 forecast runs mein 24h snowfall >= `1 inch` ho — iska matlab "no snow" nahi hota!

![Closed storms list grouped by month with closed storm cards](./images/onboarding-guides/scc2-phase3-closed-storms.png)

![Closed storm report versions dialog showing Download PDF and Send to client contacts](./images/onboarding-guides/scc2-phase3-closeout-versions.png)

#### 3. `Coming Weather` & `Suggested` Sub-Tabs
- **`Coming Weather`**: Sites ko touch karne wale forecast areas cards par aate hain expected range, snow start time aur **`Start storm now`** button ke saath *(contractors ko forecast emails khud jati hain; koi area na ho toh `"No forecast area touches your sites right now."` likha aata hai)*. Storm tab auto-open hota hai jab **lagataar 2 forecast runs** snow start **24 hours ke andar** aur area mein **kam az kam 1 inch** forecast dikhayein *(dekhein [Why Hasn't My Storm Started?](https://help.sitefotos.com/articles/why-hasnt-my-storm-started))*.
- **`Suggested`**: Storms ke bahar record hui baraf dhoondhta hai — `Dates` aur `At least (in)` set karke matching sites par **`Close out as a storm`** click kar sakte hain *(match na mile toh `"No snow is recorded at sites outside your storms for these dates."` dikhta hai)*.

---

### 2. Part B — `Callouts` Tab (Readiness Queue, Phone Answers & Standing Down)

Queue ke upar har running storm ki status line hoti hai:
- **`"Readiness sent..."`**: Auto-opened storm par desk khud bhej chuki hai — dobara na bhejein, neeche queue work karein.
- **`"No readiness request has gone out for this storm."`**: Yeh tab hota hai jab storm aapne **manually** start kiya ho (ya `Storm settings` **`Manual only`** par ho) — **`Send readiness request`** click karein.

![Callouts tab showing running storm line and queue with Urgent chips and Mark answered by phone](./images/onboarding-guides/scc2-phase3-callouts-tab.png)

1. **Work the Queue (`Callouts` Table):**
   - Har contractor ki **ek row per storm** dikhti hai unke **phone number** ke saath (`Person`, `Company`, `Storm`, `Sites` e.g. `0 answered · 1 unanswered`, `Reply by`, `Delivery`, `Last response`).
   - Chips: **`Urgent`** = snow within **6 hours**; **`Warning`** = snow within **12 hours**.
   - Row Actions:
     - **`Mark answered by phone`**: `Yes they can` ya `No they cannot` + kisse baat hui, unka role, kya kaha likhein. Fast shortcut ke liye **`Mark all sites ready`** ek saath saari sites ready set kar deta hai — **lekin jab tak aap `Record it` click nahi karte kuch save nahi hota!**
     - **`Resend`** (unanswered logon ko) aur **`Conversation`** *(Phase 4 timeline)*.
   - Contractors emailed link se **bina login** `Ready` ya `Not ready` (reason lazmi → escalation banti hai) jawab dete hain. Reply-by deadline se **6 hours pehle** 1 automatic reminder jata hai.

2. **Cancel Callouts & Stand-Down Notices (Storm Call Off Karna):**
   - Agar storm call off karna ho, toh **`Cancel callouts`** se storm ki **tamam active callouts** cancel karein, ya kisi ek batch ke liye **`Cancel this callout`** dabayein.
   - **Cancel Effect:** Reminders foran ruk jate hain, aur jo contractors email link kholein unhein dikhta hai ke **callout cancel ho chuki hai**.
   - Cancel ke baad **`Send stand-down notice`** click karke un sites ke liye pre-written stand-down notice bhejein.
   - *(Rule: Follow-up emails hamesha **callout** ke andar se bheji jati hain, contractor ki table row se nahi!)*

3. **Read a Callout (`Edit / new callout > Who has not answered`):**
   - Storm line par **`Edit / new callout`** khol kar kisi callout par click karein toh **`Who has not answered`** list dikhti hai (`Silent` duration, phone/email, delivery status, aur sites).
   - Yahin se **`Send a follow-up Callout`** use karein (purane silent logon ko dobara poochne ke liye), ya **`Write another callout`**.
   - Agar `Delivery` **`Bounced`** dikhaye, toh email kabhi nahi pahunchi — contact ka email theek karein!

![Who has not answered view showing Silent timers, Delivered state, and Send a follow-up Callout](./images/onboarding-guides/scc2-phase3-who-not-answered.png)

4. **Write a Callout (`Edit / new callout > Write a callout`):**
   - **Audience Choose Karein:**
     - **`The contractors on these sites`**: `Ready` / `Not ready` (+ reason) jawab dete hain.
     - **`The clients whose sites these are`**: `No change`, `Site closed`, ya `Special instructions` jawab dete hain.
     - **`Your employees`**: Sites par assigned managers se shuru hote hain.
   - **`Subject`** aur **`Message`** edit karein tokens ke saath: `{{recipient_name}}`, `{{company}}`, `{{vendor_name}}`, `{{storm_name}}`, `{{site_list}}`, `{{site_count}}`, `{{deadline}}`, `{{link}}`.
   - **`Ask for a yes or no`** ON rakhein aur **`Reply by`** deadline set karein *(review screen par deadline lock/fix ho jati hai)*.
   - **`Who gets this callout`**: `Every site on this storm` ya `Only sites forecast at or above 0.5"` (saath `Map selection` ya `Warning zones` se sites add karein; har recipient ko **sirf apni sites** dikhti hain) → **`Review recipients`** → Send! *(Missing forecast par warning aati hai: `"Sites with no data are unknown - never assume zero."`)*

![Write a callout screen with audience radio options, merge variables, deadline, and site filter](./images/onboarding-guides/scc2-phase3-write-callout.png)

---

### 3. How the System Actually Works (System Logic)

1. **Two-Run Forecast Auto-Open Gate vs. Manual Storm Start:**
   - Storm automatically tabhi open hota hai jab **lagataar 2 forecast runs** dono snow start ko **24 hours ke andar** aur area mein **>= 1 inch** snowfall dikhayein.
   - Auto-open par (agar `Storm settings` `Send automatically` par hon) **readiness request** khud bhej di jati hai; **manually (`Start storm now`)** start karne par ya `Manual only` par system readiness khud **nahi** bhejta (`Send readiness request` dabana parta hai).
   - Isi tarah agar radar/forecast conflict ho (`"The forecast and radar cannot decide whether this storm happened"`), toh manual **`End storm`** vs **`Dismiss`** decide karna hota hai.

2. **Cancellation, Stand-Down & Commit Rules:**
   - **`Mark answered by phone`** mein **`Mark all sites ready`** sirf form toggle hai — **`Record it`** dabane tak DB write nahi hota.
   - **`Cancel callouts`** / **`Cancel this callout`** reminders rok kar live email links ko cancelled state dikhata hai, aur **`Send stand-down notice`** pre-written cancellation notice bhejta hai.

3. **One-Shot Client Send Activation (`Closed` Closeout Reports):**
   - System automatic closeout report generate karke **`Closed > Reports`** mein version save karta hai, lekin client ko auto-email **nahi** karta jab tak pehli dafa **`Send to client contacts`** click na ho. Uske baad koi revised `Version 2`, `3` aaye toh unhi selected client contacts ko automatically send hota hai.

4. **Multi-Audience No-Login Link & Auto-Escalation Hook:**
   - Callout recipients bina login ke apni unique **`{{link}}`** se jawab dete hain (har banda sirf apni sites dekhta hai). Contractor ke **`Not ready`** answer par reason mandatory hota hai aur system automatically ek **Escalation** raise kar deta hai.

```mermaid
flowchart TD
    CW["Coming Weather: 2 Consecutive Runs Within 24h & >= 1 in?"] -->|"Yes (Auto-Open)"| RUN["Running Storm + Auto Readiness Request"]
    CW -->|"Manual Click: Start storm now"| MAN["Running Storm (No Auto Callout -> Press Send readiness request)"]
    MAN --> CAL["Callouts Tab (1 Row/Contractor/Storm, Urgent < 6h, Warning < 12h, Reminder -6h)"]
    RUN --> CAL
    CAL --> RSP{"Contractor Answer via Emailed Link or Phone"}
    RSP -->|"Ready (or Mark all sites ready -> Record it)"| RDY["Site Marked Ready"]
    RSP -->|"Not Ready (Reason Required)"| ESC["Auto-Raises Escalation!"]
    CAL -->|"Call Off Storm"| CAN["Cancel callouts / Cancel this callout -> Send stand-down notice"]
    CAL -->|"Bounced Delivery"| FIX["Fix Contact Email -> Follow-Up From Callout"]
    RUN -->|"Ambiguous Forecast & Radar"| DEC{"Press End storm (Snowed) OR Dismiss (No Snow)"}
    DEC -->|"End storm"| CLS["Closed Out -> Reports Tab"]
    CLS -->|"First Manual Send"| SND["Send to client contacts -> Subsequent Revised Versions Auto-Send"]
    SUG["Suggested Sub-Tab (Snow Outside Storms)"] -->|"Close out as a storm"| CLS
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Storm Open Hote Hi `Callouts` Check Karein:** Deadline se pehle silent contractors ko call karein aur phone answers foran **`Mark answered by phone`** par record karein; unanswered chase karne ke liye row ki bajaye **`Who has not answered > Send a follow-up Callout`** use karein.
- **Closeout Report Review Pehle Karein:** Pehli dafa **`Send to client contacts`** dabane se pehle report ko dhyan se review karein, kyunki uske baad revised versions unhi contacts ko auto-send honge.
- **Troubleshooting Quick Checks:**
  - *Storm open hua lekin readiness nahi gayi?* → Storm manually start hua tha ya **`Storm settings`** **`Manual only`** par hai — **`Callouts`** tab par **`Send readiness request`** dabayein.
  - *Contractor ko email nahi mili?* → `Delivery` column mein **`Bounced`** aur site contacts check karein.
  - *Forecast baraf dikha raha hai lekin storm open nahi hua?* → Lagataar 2 forecast runs within 24h chahiye; **`Coming Weather`** card dekhein ya khud start karein (ya [Why Hasn't My Storm Started?](https://help.sitefotos.com/articles/why-hasnt-my-storm-started) parhein).
  - *Storm card par **`End storm`** aur **`Dismiss`** dikh rahe hain?* → Forecast aur radar faisla nahi kar pa rahe; baraf pari ho toh **`End storm`** dabayein.
  - *`Snow so far` `"not available"` dikha raha hai?* → Weather data stale hai — agle update ke baad check karein.
  - *Baraf giri lekin koi storm open nahi hua?* → **`Weather > Suggested`** par `Dates` + `At least (in)` laga kar **`Close out as a storm`** use karein.
- **Next Guide:** [Snow Command Center 2, Phase 4: Escalations, Communication and Reports](https://help.sitefotos.com/articles/snow-command-center-2-for-vendors-phase-4-escalations-communication-and-reports)

---

## 4. Snow Command Center 2, Phase 1: Getting Ready
- **Source:** [Snow Command Center 2, Phase 1: Getting Ready](https://help.sitefotos.com/articles/snow-command-center-2-for-vendors-phase-1-getting-ready)
- **Last Updated:** December 2026 *(Help article updated December 28, 2026)*

### Quick Summary (Urdglish)
Yeh vendor accounts ke liye **Snow Command Center 2 (SCC2)** training ka **Phase 1 of 4** hai *(client accounts ke liye alag guides hain: Snow Command Center 2 for Clients, Parts 1 and 2)*. Jab account mein **Snow Command Center 2** enable hota hai, toh left menu ke **`Snow Command Center 2`** se poora account desk khol sakta hai (`Overview`, `Weather`, `Sites`, `Escalations`, `Callouts`, `Communication`, `Reports`). Is guide mein samjhaya gaya hai ke ek storm **8 automated + manual stages** mein kaise chalta hai, Quick Reference se har kaam kahan milta hai, season se pehle har site par kya check karna hai, **`Storm settings`** (`Readiness requests`, `Forecast emails`, `Minimum snow for service`, `12h` pre-storm / `24h` post-storm) kaise kaam karti hain, aur offseason **Practice storm** se rehearsal kaise karein!

---

### 1. Big Picture: How a Storm Runs on the Desk (8 Stages)

| Stage / Timing | System (Desk) Khud Kya Karta Hai | Aap (Dispatcher) Kya Karte Hain | Desk Tab |
|---|---|---|---|
| **1. Up to 3 Days Ahead** | Forecast area dikhata hai aur un sites ke contractors ko forecast email karta hai. | Area padhein aur check karein kaunsi sites cover ho rahi hain. | `Weather` (`Coming Weather`) — Phase 3 |
| **2. About 1 Day Before Snow** | Storm khud open karta hai aur **readiness request** bhejta hai. | Storm card kholein *(yaad: **`Send readiness request`** sirf tab dabayein jab storm aapne khud manually start kiya ho)*. | `Weather` (`Running`), `Callouts` — Phase 3 |
| **3. Before Reply-By Time** | Reply-by time se **6 hours pehle** ek reminder bhejta hai. | Unanswered logon ko phone karein, **`Mark answered by phone`** lagayein, aur **`Bounced`** email fix karein. | `Callouts` — Phase 3 |
| **4. While It Snows** | Snowfall update karta hai aur reported services ko har site se match karta hai. | **`Sites that require service now`** dekhein, **`Prioritize sites`** kholein aur **`Service Level Status`** check karein. | `Overview`, `Sites`, Map + `Radar` — Phase 2 |
| **5. When Something Goes Wrong** | `"Not ready"` answer ya client request par **Escalation** khud uthata hai. | **`+ New escalation`** se khud escalation banayein, assign karein, contractor side likhein aur calls log karein. | `Escalations` — Phase 4 |
| **6. At Each Shift Change** | Kuch khud nahi karta. | **`Daily briefing`** run karein aur PDF download ya email draft karein. | `Reports` — Phase 4 |
| **7. After the Snow** | Agar baraf pari: radar par **12 dry hours** baad storm end hota hai aur har site ko snowfall estimate milne par close hota hai. Agar baraf na pari: **24 hours** baad end aur **24 hours** baad close (**72h max**). | **`End storm`** sirf tab dabayein jab card aapse decision maange. | `Weather` (`Running`) — Phase 3 |
| **8. After the Close** | Closeout report exactly jaise bheja gaya waise save rakhta hai. | Report review karein aur **`Send to client contacts`** dabayein. | `Weather` (`Closed`), `Reports` — Phase 3 |

![Snow Command Center 2 Desk showing Overview cards, Active Runs, and Site Details drawer](./images/onboarding-guides/scc2-phase1-desk-overview.png)

#### Quick Reference (Kaun Sa Kaam Kahan Milta Hai)
| Task | Where to Go | Guide |
| :--- | :--- | :--- |
| **Find or filter sites** | **Find a site** on the map aur map ke upar **Filters** | Phase 2 |
| **Open one site's details** | Site marker click karein, ya **`Sites`** tab par uski row click karein | Phase 2 |
| **Narrow the desk to one storm** | **`Weather`** tab → **`Running`** → storm card par **`Show on desk`** | Phase 3 |
| **Write a callout** | Storm ka **Callout page** → **`Write a callout`** | Phase 3 |
| **Close an escalation** | Escalation page: **`Client confirmed fixed`** ya **`Close with a reason`** | Phase 4 |
| **Message contractor, client ya employee** | **`Communication`** tab, ya left menu mein **`Conversations`** | Phase 4 |
| **Set billing hours around a storm** | Map ke upar **`Storm settings`** | Phase 1 *(below)* |
| **Rehearse a storm** | **`Practice mode`** → **`Start practice storm`** | Phase 1 *(below)* |

---

### 2. Step-by-Step Getting Ready Setup (3 Steps)

#### Step 1: Har Snow Site Ka Setup Check Karein (`Sites` Page)
Desk tabhi smoothly chalti hai jab har site par yeh **7 cheezein** set hon *(kami baad mein missing email ya `Unknown` ki shakal mein dikhti hai)*:
1. **`Snow removal` trade + `Snow service level`:** Site storm mein tabhi join hoti hai jab forecast uske trigger tak pahunche.
2. **Contractor + Named Contacts:** Forecast aur readiness emails site par **named contacts** ko jati hain *(agar koi contact named na ho toh contractor company ke max **50 active contacts** ko email jati hai; self-performed sites par jahan koi contractor nahi, wahan contractor emails nahi jatin)*.
3. **Site Managers:** Contractor replies site ke **Managers** ko jati hain.
4. **Client Contacts (ek client company se):** Client-side escalation emails aur storm reports site ke **Client contacts** ko jate hain.
5. **Users With `Work Orders Add` Right:** Escalation se Work Order banana ya escalation close with reason sirf wahi user kar sakta hai jiske paas **Work Orders Add** permission ho.
6. **Working Contact Emails:** Kharab email **`Bounced`** dikhata hai *(Phase 3)*.
7. **Storm Settings:** Pre-storm clock aur post-storm buffer tay karte hain ke billing ke liye kaun si services storm mein count hongi *(Step 2)*.

> **Bulk Shortcut:** Kai sites par ek saath Service Level, Managers ya Clients lagane ke liye **`Sites`** page par unhein select karke **`Bulk Actions`** use karein — warna single site par **Save** dabayein.

---

#### Step 2: `Storm settings` Review Karein *(Account Owner Only)*
**Storm settings** poore account par apply hoti hain aur **sirf Account Owner** inhein badal sakta hai. Yeh control karti hain ke forecast par contractors ko kya milega, kitni baraf ke baad site par service required show hogi, aur kaun si services storm par bill hongi.

1. Map ke upar **`Storm settings`** (settings icon) par click karein:
   - **`Readiness requests to contractors`:** **`Send automatically`** chunein *(forecast storm open hote hi aur nayi sites join hone par auto requests bhejta hai)* ya **`Manual only`** chunein *(jab tak aap `Callouts` tab par `Send readiness request` click na karein kuch nahi jaata)*.
   - **`Forecast emails to contractors`:** Choose karein **`Send to every contractor in the forecast area`**, **`Only after a readiness request`**, ya **`Do not send`**.
   - **`Minimum snow for service`:** **`0.1 to 0.5 in`** ke darmiyan set karein aur **`Save`** click karein. Is se kam snowfall par koi site **`Behind`** ya service-required show nahi hoti, aur trace (**`under 0.1 in`**) kabhi count nahi hota. *(Aapke clients ki apni screens change nahi hotin.)*
2. **`Pre-storm clock and post-storm buffer`** section mein:
   - **`Applies to`**: `All your clients` ya kisi ek specific client ko chunein.
   - **`Pre-storm clock (hours)` (Default: `12`):** Storm start (ya site ke storm join hone) se itne ghante **pehle** ki services billing ke liye is storm mein count hongi.
   - **`Post-storm buffer (hours)` (Default: `24`):** Storm end hone ke itne ghante **baad** tak ki services storm mein count hongi.
   - Agar kuch change kiya ho toh **`Save`** click karein, phir **`Close`**.

**Top of `Storm settings` window (Readiness Requests, Forecast Emails & Minimum Snow for Service):**

![Storm settings window with Readiness requests to contractors, Forecast emails to contractors and Minimum snow for service](./images/onboarding-guides/scc2-phase1-storm-settings-readiness.png)

**Pre-storm clock & Post-storm buffer:**

![Storm settings modal showing Applies to, Pre-storm clock 12.0h, and Post-storm buffer 24.0h](./images/onboarding-guides/scc2-phase1-storm-settings.jpg)

---

#### Step 3: Practice Storm Se Rehearsal Karein *(Offseason Only)*
> **Note:** Practice mode sirf **offseason** mein active hota hai!

1. **`Start practice storm`** click karein — ek brown band dikhega: **`PRACTICE · EMAILS STAY INSIDE SITEFOTOS.`** (jis par `Start practice storm`, `Practice settings`, aur `Back to real work` hote hain) aur panel par **`PRACTICE`** watermark dikhega. Practice storm wahi 7 real tabs use karta hai.
2. **3-Step Setup:** **3 se 60 sites** chunein (click, Shift+click, ya **`Select on map`**) → **Who gets contacted** select karein → Storm start karein.
3. **`Practice settings`** mein tools milte hain:
   - **`Past Practice`** (purane practice runs aur unki site counts) aur **`Practice walkthrough`** (8 stages: Pick sites → Review the forecast → Send a Callout → Check answers → Work escalations → Record conversations → Review services → Finish Practice).
   - **`Age the storm` (`1h`, `6h`, ya `12h`):** Storm ko aage badhata hai *(date change nahi hoti; agle weather update par storm ka next stage dikhta hai)*.
   - **`Real practice messages`:** Default par practice messages kahin bahar nahi jatin jab tak aap **`Switch real practice messages on`** click na karein *(window aaj bheje gaye messages ki count dikhati hai — **200/day max**)*.
   - **`Clear all Practice work`:** Tamam practice sessions, callouts, conversations, aur escalations permanently delete kar deta hai.
4. Kaam mukammal hone par **`Back to real work`** dabayein.

---

### 3. How the System Actually Works (System Logic)

1. **Named Site Contact -> 50-Contact Contractor Fallback -> Self-Performed Bypass:**
   - Forecast aur Readiness emails ke liye system sabse pehle **site par named contractor contacts** dekhta hai. Agar site par specific contacts named na hon, toh system contractor company ke **up to 50 active contacts** ko email bhejta hai. Agar site par koi contractor assigned hi na ho (**self-performed**), toh koi contractor email nahi jati.

2. **Dispatch Triggers vs. Billing Attribution Window:**
   - **`Minimum snow for service`** (`0.1–0.5 in`; trace `< 0.1 in` ignored) vendor desk par decide karta hai ke site kab **`Behind`** ya service-required dikhegi (client screen unchanged rehti hai).
   - **`Pre-storm clock`** (`12h` default) aur **`Post-storm buffer`** (`24h` default) **sirf billing attribution** control karte hain — yeh storm ke asli weather start/end timestamps ko bilkul change **nahi** karte! Account Owner isay all clients ya per-client set kar sakta hai.

3. **Dry-Radar vs. No-Snow Auto-Close Timers:**
   - **Snow Fell:** Radar par **12 dry hours** ke baad storm end hota hai, aur jab **har site ko snowfall estimate** mil jaye toh close hota hai.
   - **No Snow Fell:** **24 hours** baad end aur uske **24 hours baad** close (**72 hours maximum**).

4. **Escalation Action Gate (`Work Orders Add` Right) & Practice Isolation:**
   - Escalation close with reason ya usse Work Order create karna sirf **`Work Orders Add`** permission wale approvers kar sakte hain.
   - Practice mode messages tab tak Sitefotos ke andar isolated rehti hain jab tak **`Switch real practice messages on`** toggle ON na kiya jaye (`200/day` limit).

```mermaid
flowchart TD
    PREP["Before Season: Sites Setup (Snow Trade + Service Level + Contractor/Contacts + Managers + Clients + Approvers)"] --> SET["Account Owner: Storm Settings (Readiness Auto/Manual + Forecast Emails + 0.1-0.5in Min Snow + 12h/24h Billing Window)"]
    SET --> PRAC{"Offseason?"}
    PRAC -->|"Yes"| PM["Start Practice Storm (3-60 Sites) -> Messages Isolated Inside Sitefotos (200/day if Real On)"]
    PRAC -->|"Storm Season"| ST["Storm Lifecycle on Desk (8 Stages)"]
    ST --> D3["Up to 3d Ahead: Coming Weather + Forecast Email to Named Site Contacts (or <= 50 Contractor Contacts)"]
    D3 --> D1["~1d Before: Auto-Open Storm + Readiness Request (Manual Storm Needs Send Readiness Request)"]
    D1 --> REM["6h Before Reply-By: 1 Reminder -> Fix Bounced / Mark Answered by Phone"]
    REM --> LIVE["During Snow: Sites Requiring Service (>= Min Snow) + Prioritize Sites + Radar + Escalations"]
    LIVE --> END{"Did It Snow?"}
    END -->|"Yes"| ES["Ends After 12 Dry Radar Hours -> Closes When All Sites Have Snow Estimate"]
    END -->|"No"| EN["Ends After 24h -> Closes 24h Later (72h Max)"]
    ES --> CLS["Closeout Report Saved -> Press Send to Client Contacts"]
    EN --> CLS
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Season se pehle Step 1 audit zaroor karein:** Zyadatar *"contractor ko email kyun nahi mili?"* sawalat site par missing contact ki wajah se aate hain.
- **Dispatchers ke saath ek Practice Storm chalayein:** Pehle real storm se pehle Practice Walkthrough follow karein taake shift handoffs smooth rahein.
- **Storm settings consistency:** Jab tak kisi contract mein alag shart na ho, **`Storm settings`** ko sab clients ke liye ek jaisa rakhein.
- **Troubleshooting Quick Checks:**
  - *SCC2 desk open nahi ho rahi?* → Account par abhi enable nahi hui — Sitefotos Support se contact karein.
  - *Site kabhi storms mein join nahi hoti?* → Check karein ke site par **`Snow removal`** trade aur **`Snow service level`** assign hai.
  - *Contractor ko readiness email nahi mili?* → Site par contractor aur named contacts verify karein, phir **`Callouts`** tab par **`Bounced`** check karein.
  - *Storm settings edit nahi ho rahin?* → Yeh sirf **Account Owner** hi change kar sakta hai.
  - *Practice callouts kisi ko bahar nahi gaye?* → Expected hai; practice messages tab tak Sitefotos ke andar rehti hain jab tak **`Switch real practice messages on`** ON na karein.
- **Next Guide:** [Snow Command Center 2, Phase 2: Reading the Desk](https://help.sitefotos.com/articles/snow-command-center-2-for-vendors-phase-2-reading-the-desk)

---

## 5. Resource Catalog: Creating and Managing Items
- **Source:** [Resource Catalog: Creating and Managing Items](https://help.sitefotos.com/articles/resource-catalog-creating-and-managing-items)
- **Last Updated:** December 28, 2026

### Quick Summary (Urdglish)
**Resource Catalog** (`Resources > Resource Catalog`) Sitefotos ki nayi unified library hai jo purani alag-alag **Services**, **Equipment**, aur **Material** libraries ko ek jagah jorti hai (aur **Labor** bhi add karti hai). Har item mein 2 alag naam hote hain jo alag kaam karte hain: **`Item Name`** (jo crew app/form par dekhta hai) aur **`Service Type`** (jis par Service History record hoti hai aur Pricing Contracts match hote hain!). Pehli dafa visit par **`Start Setup`** se one-time migration hoti hai, aur uske baad aap **`+ New Item`** (ya **`Autofill with AI`**), **`Import`**, ya **`QuickBooks`** se items manage kar sakte hain.

---

### 1. Step-by-Step Guide (Urdglish mein)

#### A. Samajh Lein: `Item Name` vs. `Service Type` (Aur Equipment/Material Rule)
- **`Item Name / Form Name`**: Yeh crew-facing naam hai jo app mein form par dikhta hai (e.g., `Plow Lots`, `Snow Plowing`).
- **`Service Type`**: Yeh billing/reporting group hai — **Service History** isi par record karti hai aur **Pricing Contracts** rows isi par match hoti hain (e.g., `Push Lots`). Multiple items (e.g., `Plow Lots` aur `Snow Plowing`) ek hi **`Service Type`** (`Push Lots`) share kar sakte hain, taake contract ki ek hi row dono ko price kar de!
- **T&M Equipment & Billed Materials Rule:**
  - **`Equipment`** category organizing aur estimates ke liye achi hai, lekin agar aapko **T&M work** mein kisi equipment (jaise `Truck with V-Plow`) ya material ko bill/charge karna hai, toh use **`Service`** category ke andar sahi **`Service Type`** ke saath banayein. Sirf track karne wale materials ko **`Material`** category mein rehne dein.

![Resource Catalog showing multiple Item Names sharing the Push Lots Service Type](./images/onboarding-guides/resource-catalog-service-type-connection.png)

---

#### B. Phase 1: Catalog Kholna aur One-Time Setup
1. Left sidebar mein **`Resources`** expand karein aur **`Resource Catalog`** click karein.
2. Pehli dafa `"Welcome — let's set up your Resource Catalog"` screen par blue **`Start Setup`** button click karein — yeh server par background migration chala kar aapki purani equipment, materials aur services ko unified catalog mein le aayega *(aap page close karke wapas bhi aa sakte hain)*.

![One-time Resource Catalog setup screen with Start Setup button](./images/onboarding-guides/resource-catalog-welcome-setup.png)

---

#### C. Phase 2: View Customize Karna, Status Check Aur `Legacy` Tab
- **Sort & Filter:** Kisi bhi column header (`Trade`, `Cost`, `Price`, etc.) se alphabetically/numerically sort karein ya header ke neeche dropdown/box se filter karein.
- **Columns Toggle:** Toolbar ke right mein **checklist / columns icon** click karke columns (`Item ID`, `Category`, `Materials Supplier`, `Equipment Supplier`, `Sqft / Unit`, etc.) show/hide ya reorder karein.
- **Status Badges:** **`Status`** column mein green **`Active`** ya grey **`Voided`** badge dikhta hai (saath **`Actions`** mein toggle, edit pencil, duplicate, delete hote hain).
- **Missing Legacy Items (`Troubleshooting`):** Agar purane/historical items dhoond rahe hon toh top bar mein **`Current | Legacy`** switcher par **`Legacy`** tab check karein.

![Resource Catalog Trade dropdown filter and sorting](./images/onboarding-guides/resource-catalog-sort-trade.png)

![Column visibility checklist dropdown in Resource Catalog](./images/onboarding-guides/resource-catalog-columns.png)

![Status badges Active and Voided alongside pricing columns](./images/onboarding-guides/resource-catalog-status-badges.png)

![Current and Legacy tabs switcher at top of Resource Catalog](./images/onboarding-guides/resource-catalog-current-legacy.png)

---

#### D. Phase 3: Naya Catalog Item Banana (`+ New Item`)
Top-left par blue **`+ New Item`** button click karein *(optional: modal ke top-right par **`Autofill with AI`** button bhi milta hai)*.

![New Item modal with Trade, Service Type, Category, and Autofill with AI](./images/onboarding-guides/resource-catalog-new-item-ai.png)

1. **`Trade *`**: Dropdown khol kar scroll karein ya type karna shuru karein (e.g., `"lan"` → `Landscaping`).
2. **`Service Type *`**: Existing list se chunein ya apna **bilkul naya Service Type** type karke banayein *(aap **`Resources > Service Types`** se bhi library manage kar sakte hain — isne purani locked Internal Service library ko replace kar diya hai)*.
3. **`Item Name / Form Name`**: Crew ko form/app mein dikhne wala clear naam likhein.
4. **`Item ID`**: Blank chhodein (`Autofill if blank`) toh category ke **3-letter prefix + sequential number** (jaise `SRV-00001`, `EQP-00001`) khud banega, ya apna external custom ID daalein.
5. **`Category *`**: Default `Service` hota hai — **`Service`**, **`Equipment`**, **`Material`**, ya **`Labor`** mein se sahi classification chunein.
6. **`MATERIALS & EQUIPMENT SUPPLIER`**: Agar service ke saath specific materials ya equipment + unke suppliers link karne hon toh yahan select/enter karein.
7. **`Pricing` (`Used in Estimates and Contracts`):**
   - `Minimum` *(optional)*, `Unit *` *(e.g., `HR`, `BAG`)*, internal `Cost`, customer `Price *`, aur `Tax %` set karein.
   - Optional filters: **`PRICING IS VALID FOR THESE DAYS`** (`Start Date *`, `Stop Date`) aur **`PRICING APPLIES ONLY TO`** (`Client`, `Site`) — kisi specific client/site ya season ke contract dates ke liye!
   - **`Description / Scope of Work`** likhein aur **`QuickBooks Item`** dropdown se woh QuickBooks item choose karein jis par yeh service post hogi *(yeh us **service** par mojood har catalog item par apply hota hai — mazid dekhein [Resource Catalog: Choose the QuickBooks Item for Each Service](https://help.sitefotos.com/articles/resource-catalog-quickbooks-item))*, phir **`Save Item`** click karein.

![Pricing section inside New Item modal showing Minimum, Unit, Cost, Price, Tax, Dates, and Client/Site](./images/onboarding-guides/resource-catalog-new-item-pricing.png)

![New Item modal filled with scope of work, contract dates, and client/site pricing scope](./images/onboarding-guides/resource-catalog-new-item-details.png)

![Edit Item window with the QuickBooks Item field and the note Applies to every catalog item on this service](./images/onboarding-guides/resource-catalog-item-qb-field.png)

---

### 2. How the System Actually Works (System Logic)

1. **Unified 4-Category Architecture & Auto-ID Prefixing:**
   - System char categories (**Service**, **Equipment**, **Material**, **Labor**) ko ek table mein store karta hai. Blank **`Item ID`** rakhne par category ke first 3 letters + sequential counter (`SRV-xxxxx`, `EQP-xxxxx`, etc.) auto-assign hota hai.
   - Custom **`Service Types`** ne purani rigid Internal Service library ko replace kiya hai — ab har company apni unlimited custom groups bana sakti hai (`Resources > Service Types`).

2. **Decoupled Crew UI vs. Contract Pricing Pipeline:**
   - **Field View (`Item Name`):** Form Builder mein Service field jab mobile app par dikhta hai, toh worker **`Item Name`** pick karta hai.
   - **Ledger & Billing Key (`Service Type`):** Submission par **`Service History`** record us item ki **`Service Type`** ke saath save hota hai, aur **Pricing Contract** us site par **Service Type** match karke rate uthata hai — is wajah se kai alag `Item Name` rows ek hi `Service Type` row par aggregate/price ho jati hain.

3. **T&M Billing Rule (`Service` Category Required for Forms/Billing):**
   - Sirf **`Service`** category items Form Builder ke **`Service`** fields aur billing flows mein us tarah flow hoti hain. Isliye T&M billing ke liye charge hone wali trucks/equipment aur billed materials ko **`Service`** category mein banana zaroori hai (pure `Equipment` / `Material` records catalog planning aur Estimates mein organize karne ke liye hoti hain).

4. **Scoped Contract Pricing (`Client` / `Site` / `Dates`) & `Legacy` Separation:**
   - Item par **`Start Date` / `Stop Date`** aur optional **`Client` / `Site`** scope lagane se aap seasonal ya customer-specific catalog prices rakh sakte hain (`Current` active items vs `Legacy` historical items alag tabs mein rehte hain).

```mermaid
flowchart TD
    RC["Resources > Resource Catalog (One-Time Start Setup Migrates Legacy Data)"] --> NEW["+ New Item (or Autofill with AI / Import / QuickBooks)"]
    NEW --> CAT{"Category"}
    CAT -->|"Service (Used in Forms + T&M Billed Equip/Mat)"| ITM["Set Trade + Service Type + Item Name + Auto Item ID (SRV-...)"]
    CAT -->|"Equipment / Material / Labor"| ORG["Organizing Resources, Tracking & Estimates"]
    ITM --> PRC["Pricing Section: Minimum, Unit, Cost, Price, Tax% + Optional Dates & Client/Site"]
    PRC --> QB["QuickBooks Item Field (Applies to Every Catalog Item on This Service)"]
    QB --> FB["Form Builder > Service Field (Shows Item Name to Crew)"]
    FB --> APP["Crew Ticks Item Name in Mobile App"]
    APP --> SH["Service History Records Entry With Its Service Type"]
    SH --> PC["Site Pricing Contract Matches on Service Type -> Calculates Price"]
```

---

### 3. Practical Tips (Kaam Ki Baatein)
- **T&M Equipment/Materials ko `Service` banayein:** Agar aap T&M jobs par loader, plow truck ya bulk salt charge karte hain, toh unhein **`Service`** category mein sahi **`Service Type`** ke saath create karein — warna crew form se unhein service billing mein report nahi kar payega.
- **Ek `Service Type` par multiple `Item Name` group karein:** Agar crews field mein `"Snow Plowing"` aur `"Plow Lots"` alag buttons se report karte hain lekin client contract par dono ka ek hi rate hai, toh dono catalog items par same **`Service Type`** (`Push Lots`) rakhein — contract par sirf ek row banani padegi!
- **Client/Site-Specific Seasonal Prices:** Kisi specific school district ya site ka seasonal contract rate catalog level par save karne ke liye **`Start Date` / `Stop Date`** aur **`Client` / `Site`** dropdowns use karein.
- **Purani items gayab lagein toh `Legacy` tab dekhein:** Migration ke baad historical items **`Current`** ke bajaye **`Legacy`** tab mein mil jati hain.

---

## 6. Resource Catalog: Choose the QuickBooks Item for Each Service
- **Source:** [Resource Catalog: Choose the QuickBooks Item for Each Service](https://help.sitefotos.com/articles/resource-catalog-quickbooks-item)  
- **Category:** Onboarding Guides | **Last Updated:** December 28, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
Ab aapke **`Resource Catalog`** ki har **service** (`Service Type`) ka apna **ek QuickBooks item** hota hai. Jab bhi us service se jura koi catalog item **save**, **import**, **invoice**, **bill**, ya **QuickBooks mein export** hota hai, Sitefotos wahi mapped QuickBooks item use karta hai. Is guide mein aap seekhenge ke **unlinked services (`No QuickBooks item` tile)** kaise dhoondhte hain, aur kisi ek catalog item ya kayi items par ek saath QuickBooks item kaise set karte hain.

> **Sabse Zaroori Rule (Service-Level Ownership):**  
> **QuickBooks item poori `service` par set hota hai, sirf ek catalog item par nahi!** Iska matlab agar aap ek catalog item par QuickBooks item change karte hain, toh **us same service ke saare catalog items par automatically change apply ho jata hai**. *(Agar 2 catalog items ko alag-alag QuickBooks items chahiye hon, toh unhein alag services par rakhna hoga.)*

---

### 2. Step-by-Step Guide (Urdglish)

#### Before You Start (Shuru Karne Se Pehle)
- Aapka Sitefotos account **QuickBooks** se connected ho, aur jo items aap link karna chahte hain woh **pehle se QuickBooks mein maujood** hon *(setup ke liye [QuickBooks and Sitefotos Sync](https://help.sitefotos.com/articles/quickbooks-and-sitefotos-sync) dekhein)*.
- Aapke login ke paas **`Resource Catalog`** edit karne ki permission ho.
- Aapko pehle se pata ho ke kaun si service kis QuickBooks item par post honi chahiye *(maslan salting services ke liye `"Salt"` item)*.

---

#### Part A: Baghair QuickBooks Item Wali Services Dhoondhna
1. **`Resources > Resource Catalog`** par jayein.
2. Page ke top par mojood summary tiles mein **`No QuickBooks item`** tile par click karein *(maslan count `98` dikhega)*.
3. Ab list filter ho kar **sirf woh catalog items** dikhayegi jin ki service par abhi koi valid QuickBooks item set nahi hai.
4. Filter clear karke poori list wapas dekhne ke liye **`Show all`** click karein.

![Resource Catalog summary tiles with the No QuickBooks item tile selected and the list filtered to those items](./images/onboarding-guides/resource-catalog-no-qb-item-tile.png)

---

#### Part B: Kisi Ek Catalog Item Par QuickBooks Item Set Karna
1. Matlooba catalog item ki row par **edit (pencil) icon** click karein.
2. **`Edit Item`** window khulne par **`QuickBooks Item`** dropdown open karein aur sahi QuickBooks item chunein.  
   *(Field ke bilkul niche warning note dikhega: **`Applies to every catalog item on this service`** — yaad dilane ke liye ke yeh poori service par apply hoga.)*
3. **`Save Item`** par click karein.

![Edit Item window with the QuickBooks Item field and the note Applies to every catalog item on this service](./images/onboarding-guides/resource-catalog-edit-qb-item.png)

---

#### Part C: Kayi Catalog Items Par Ek Saath Bulk QuickBooks Item Set Karna
1. **`Resource Catalog`** list mein un tamam rows ke checkboxes tick karein jinhein update karna hai *(list mein `Item ID`, `Category`, `Trade`, `Service Type`, aur `Item Name` columns dikhte hain)*.
2. Page ke top-right par **three dots (`...`) menu** kholein aur **`QuickBooks item (n)`** choose karein *(jahan `n` aapki ticked rows ki taadad hai — toolbar par bhi **`QuickBooks item`** action milta hai)*.
3. **`QuickBooks item`** window mein sahi **`QuickBooks Item`** select karein. Window khud batayegi ke is change se kitne **selected items** aur kitni **services** update hongi.
4. **`Set QuickBooks Item`** par click karein.

![Resource Catalog list with rows selected and QuickBooks item bulk option in menu](./images/onboarding-guides/resource-catalog-select-rows-qb.png)

![QuickBooks item window with the QuickBooks Item picker, the selected item count and the Set QuickBooks Item button](./images/onboarding-guides/resource-catalog-bulk-qb-item.png)

#### Result (Nateeja)
- In catalog items ki services ab aapke chune hue QuickBooks item par post hongi.
- Ab se banne wali nayi **invoices**, **bills**, aur har **QuickBooks export** yahi mapped item use karegi.
- Jaise-jaise aap har service fix karte jayenge, top par **`No QuickBooks item`** tile ka count kam hota jayega.

---

### 3. System Actually Kaise Kaam Karta Hai (Mapping, Warnings & Import Rules)

| System Mechanism | Kaise Kaam Karta Hai | Practical Asar |
| :--- | :--- | :--- |
| **Service-Level QuickBooks Link** | QuickBooks Item catalog item ke bajaye uski **`Service`** par store hota hai | Ek service ke under jitne bhi items hon sab ek hi QB item share karte hain; **Single** ya **Bulk** edit sab par apply hota hai |
| **Pre-Change Impact Warnings** | Sitefotos confirm karne se pehle warning dikhata hai agar change dusre catalog items ko affect kare ya **1 QB item kayi services** par lag raha ho | Confirm karne se pehle warning zaroor parhein taake unintentional bulk overwrite na ho |
| **Strict Import Matching** | **`Import`** ab mojooda services ko **khud rename nahi karta** aur multiple matching services ke darmiyan **tukka (guess) nahi lagata** | Agar Excel/CSV import row 1 se zyada services se match kare toh import ruk jata hai — row theek karke dubara import karein *(dekhein [Resource Catalog: How to Import Data](https://help.sitefotos.com/articles/resource-catalog-how-to-import-data))* |
| **Actionable Export Errors** | Agar QuickBooks export fail ho toh ab exact missing cheez batata hai (**QuickBooks item**, **customer**, ya **vendor**) | Guessing khatam — seedha missing mapping fix karke dubara export karein |

```mermaid
flowchart TD
    A["Open Resources > Resource Catalog"] --> B["Click 'No QuickBooks item' Summary Tile (Filters Unmapped Services)"]
    B --> C{"Update One or Many?"}
    C -->|"Single Row"| D["Click Pencil (Edit Item) -> Pick QuickBooks Item -> Save Item"]
    C -->|"Multiple Rows"| E["Tick Rows -> Menu (...) QuickBooks item (n) -> Pick Item -> Set QuickBooks Item"]
    D --> F{"Affects Other Items or Duplicate QB Mapping?"}
    E --> F
    F -->|"Yes"| G["Review Warning Message & Confirm"]
    F -->|"No"| H["Mapping Saved on the Service (Updates All Catalog Items on That Service)"]
    G --> H
    H --> I["'No QuickBooks item' Tile Count Drops -> Future Invoices, Bills & QB Exports Use Chosen Item"]
```

---

### 4. Pro-Tips & Quick Troubleshooting
- **Season Ki Pehli Invoice Run Se Pehle Check Karein:** Season ki first invoice run se pehle **`No QuickBooks item`** tile zero kar lein, taake kisi ek unlinked service ki wajah se poora QuickBooks export block na ho.
- **Warnings Dhyan Se Parhein:** Jab Sitefotos warning de ke change baaki catalog items ko affect karega ya ek hi QuickBooks item multiple services par lag raha hai, toh **`Set QuickBooks Item` / `Save`** dabane se pehle verify zaroor karein.
- **Troubleshooting — `Export to QuickBooks failed`:** Error message parhein — ab yeh exact batata hai ke **QuickBooks item**, **customer**, ya **vendor** mein se kya missing hai. Ya toh upar wale steps se service par QuickBooks item set karein, ya client/contractor/site ko QuickBooks customer/vendor se link karein, phir dubara export karein *(mazid dekhein [Resource Catalog: Creating and Managing Items](https://help.sitefotos.com/articles/resource-catalog-creating-and-managing-items))*.
- **Troubleshooting — Required Item Dropdown Mein Nazar Nahi Aa Raha:** Pehle woh item **QuickBooks** mein banayein, phir **`Resource Catalog`** dubara khol kar dropdown se select karein.
- **Troubleshooting — "Maine Ek Item Badla Aur Baaki Bhi Badal Gaye":** Yeh expected behavior hai kyunke QuickBooks item **service par set hota hai**. Agar 2 catalog items ko alag QuickBooks items par bhejna zaroori hai, toh dono ko **alag services** par rakhein.

---

## 7. API Integrations
- **Article URL:** https://help.sitefotos.com/articles/api-integrations
- **Last Updated:** December 20, 2026 (Article note: December 19, 2026)

### Quick Summary (Asaan Lafzon Mein)
**API Integrations** Sitefotos ka connector marketplace hai jo aapke account ko bahar ke systems (**GPS/Telematics**, **QuickBooks Accounting**, **Weather**, **ServiceChannel / FMPilot Work Orders**, **AccuSalt**, aur **Social Media**) se connect karta hai. Ek baar connect hone ke baad data automatically sync hota hai — lekin kisi bhi integration ko connect karne se pehle **Sitefotos support/representative** ke saath setup karna zaroori hai (extra setup steps aur fees apply ho sakti hain).

![The API Integrations marketplace showing provider cards grouped by category](./images/onboarding-guides/api-integrations-marketplace.png)
*Figure 1 — The API Integrations marketplace — provider cards grouped by category, each with a Connect or Enable button.*

---

### 1. Urdglish Guide (Categories, Providers & Setup Flow)

#### A. Opening API Integrations & Setup Rule
1. Left navigation menu mein **`API Integrations`** par click karein.
2. Apni zaroorat ki category tak scroll karein aur provider card par **`Connect`** (ya **`Enable`**) click karein.
3. Provider ki sign-in authorization prompt follow karein.
> **Important Note:** Kisi bhi integration ko connect karne se pehle **Sitefotos support** se rabta karein — additional setup steps aur fees lag sakti hain, aur integrations hamesha **Sitefotos representative ke saath configure** karni chahiye.

#### B. Integration Categories Aur Unka Kaam

1. **Fleet Tracking (GPS & Telematics):**
   - Vehicle ki live location aur activity ko **Live Map** aur **Snow Command Center** mein pull karta hai.
   - **Supported Providers:** Verizon Connect (NetworkFleet), Verizon Connect (FleetMatics), GeoTab, FleetComplete, ClearPathGPS, USFleetTracking, Azuga, FleetSharp, Samsara, LINXUP, Red Dog, Viaesys, Rhino Fleet, NexTraq, OneStepGPS, InTouchGPS.

2. **Sales & Work-order Systems:**
   | Integration | Kya Karta Hai? (Urdglish) | Extra System Requirement |
   | :--- | :--- | :--- |
   | **QuickBooks** | **Two-way accounting sync** — invoices, bills, aur service items QuickBooks mein push karta hai. Connected account par **`Connected`** status aur **`Reconnect`** button dikhta hai. | Authorized QuickBooks link. |
   | **ServiceChannel** | External work orders Sitefotos mein pull karta hai (`Workorders → Refresh External WO's`). | **Form Builder** mein `Workorder Systems` se ServiceChannel field wala form template banana zaroori hai. |
   | **FMPilot** | FMPilot platform se external work orders Sitefotos mein pull karta hai. | **Form Builder** mein `Workorder Systems` se FMPilot field wala form template banana zaroori hai. |
   *(Screenshot mein `PacificSolutions` aur `BossLM` cards bhi is category mein dikhte hain.)*

3. **Weather:**
   - **Weather Works** aur **TrueWeather** — snow forecast aur snow observation data ko **Live Map** aur **Snow Command Center** par overlay karte hain, aur monitoring/billing ke liye snow totals populate karte hain.

4. **Salt Measurement Systems:**
   - **AccuSalt** — salt-spreader measurements integrate karta hai taake material usage bilkul accurately capture ho. Card par **`Enable`** button hota hai.

5. **Social Media:**
   - Screenshot mein `Facebook`, `Pinterest`, `LinkedIn` cards dikhte hain.

6. **Sitefotos API Access (Custom Software):**
   - Agar aap apne khud ke software se Sitefotos API use karna chahte hain, toh **Sitefotos support** se contact karein.

---

### 2. How the System Actually Works (Data Flow & Dependencies)

```mermaid
flowchart TD
    MKT["Left Menu -> API Integrations (Authorize With Sitefotos Rep)"] --> GPS["Fleet Tracking (16 Providers)"]
    MKT --> ACC["QuickBooks (Two-Way Sync)"]
    MKT --> WO["ServiceChannel / FMPilot"]
    MKT --> WTH["Weather Works / TrueWeather"]
    MKT --> SLT["AccuSalt (Enable)"]

    GPS -->|"Vehicle Location & Activity"| LM["Live Map + Snow Command Center"]
    WTH -->|"Snow Forecasts, Observations & Totals"| LM
    WTH -->|"Billing Totals"| BIL["Monitoring & Billing"]
    ACC -->|"Pushes Invoices, Bills & Service Items"| QB["QuickBooks (Shows Connected + Reconnect)"]
    WO -->|"Pulls External WOs (e.g. Refresh External WOs)"| FB["Requires Form Template With Provider Field Under Form Builder -> Workorder Systems"]
    SLT -->|"Spreader Telemetry"| MAT["Accurate Material Usage Capture"]
```

#### System Architecture & Rules:
1. **Account-Authorized Data Bridge:**
   - Jab aap kisi provider card par `Connect` authorize karte hain, toh woh aapke company ke us provider account ke zariye Sitefotos aur provider ke beech automated data movement enable karta hai. Sirf wahi systems connect karein jinhein aapki company control karti hai.
2. **External Work-Order Coupling (`API Integrations` + `Form Builder`):**
   - Sirf ServiceChannel ya FMPilot connect karna kaafi nahi — un external work orders par field reporting ke liye **Form Builder** ke **`Workorder Systems`** group mein us provider ki field ke saath form template banana zaroori hai.
3. **QuickBooks Status Display (`Connected` / `Reconnect`):**
   - Connected QuickBooks integration card par `Connected` status aur `Reconnect` option dikhta hai.

---

### 3. Practical Tips (Kaam Ki Baatein)
- **Kahan Se Shuru Karein:** Zyada tar operations sab se pehle 2 cheezein connect karti hain: (1) **QuickBooks** (billing ko accounting se sync karne ke liye) aur (2) apna **Work Order system** (taake service reporting ek app mein aa sake).
- Kisi bhi provider par `Connect` click karne se pehle **Sitefotos representative / support** se coordination kar lein taake fees aur extra config steps miss na hon.
- External work order integration connect karne ke baad **Form Builder → Workorder Systems** mein uska form template zaroor banayein.

---

## 8. Proposals, Templates and Revisions
- **Article URL:** https://help.sitefotos.com/articles/proposals-templates-revisions
- **Last Updated:** December 20, 2026 (Article note: December 19, 2026)

### Quick Summary (Asaan Lafzon Mein)
**Proposal** aapke **Estimate** ka customer-facing version hota hai. Aap estimate se proposal build karke email se bhejte hain, aur customer online **Accept**, **Reject**, ya **Request Revision** karta hai. Yeh guide **Proposals dashboard**, **Proposal Editor & templates**, aur **Revision requests** handle karne ka poora flow samjhati hai.

---

### 1. Before You Start & Step-by-Step Guide (Urdglish)

**Before You Start:**
- Estimate saved ho (customer, site, contact, aur line items ke saath).
- Contact par **email address** maujood ho.

#### Step 1: Proposal Open Karna
1. **`Maps & Estimates > Estimates`** mein ja kar estimate kholein.
2. Top right par **`Proposal`** button click karein — Proposal Editor customer, site aur lines estimate se pre-fill karke khol deta hai.

#### Step 2: Document Aur Templates Build Karna
- **Proposal template:** Har trade ke liye template save kar lein (e.g., `General`, `Snow Removal`, `Landscaping`, `Facilities`). Template par click karne se proposal us par switch ho jata hai. *(Best practice: ek baar saare sections wala template bana kar har job par zaroori na hone wale sections ko rewrite karne ki bajaye eye icon se **hide** karein.)*
- **Section List:** Edit karne ke liye section click karein, drag handle se reorder, eye icon se hide/show, copy icon se duplicate, aur `+ Add Section` se naya add karein.
- **Section Editor:** Section name aur text update karke **`Apply`** click karein (Live Preview mein dekhne ke liye) ya **`Revert`** (undo).
- **Live Preview:** Customer ko document kaisa dikhega woh show karta hai (na update ho toh **`Refresh`** click karein).
- **Extra Tools:** **`Attachments`** (site maps ya photos lagane ke liye), **`Color`** (colors change karne ke liye), aur **`Reset`** (template par wapas jane ke liye).

#### Step 3: Send Karna (Estimate Lock Rule!)
1. **`Save Draft`** click karein.
2. **`Send Proposal`** click karein → recipient email, subject aur message enter karke send karein.
> **System Rule:** Proposal send hote hi **underlying Estimate LOCK ho jata hai** — uske numbers ab sirf **revision** (Step 5) ke zariye change kiye ja sakte hain.

#### Step 4: Proposals Dashboard Par Replies Track Karna
- Left menu mein **`Proposals`** kholein. Top tiles count dikhati hain aur filter ka kaam bhi karti hain:
  - **`Drafts`** (abhi send nahi hua)
  - **`Awaiting reply`** (send ho gaya, jawab ka intezar)
  - **`Revision requested`** (customer ne changes maange)
  - **`Accepted`** (customer ne sign kar diya)
- Har row mein `Proposal #`, `Estimate`, `Customer`, `Status`, `Sent to`, `Sent at`, aur actions hote hain: **`View / Edit`**, **`Open Estimate`**, **`Download sent PDF`**, aur **`Copy link`**.

![Proposals dashboard with status tiles and row actions highlighted](./images/onboarding-guides/proposals-dashboard-tiles-actions.png)

#### Step 5: Revision Request Handle Karna
1. Jab customer online **`Request Revision`** click karke note likhta hai, toh proposal **`Revision Requested`** mein aa jata hai.
2. **`View / Edit`** se proposal open karein — customer ka note top par **`REVISION REQUESTED`** ke neeche dikhega.
3. **Kahan Edit Karein?**
   - **Wording / Sections badalne hon:** Proposal Editor mein hi edit karein.
   - **Prices / Line Items badalne hon:** Proposal mein prices change nahi ho saktin! **`Open Estimate`** click karein — Estimate par wahi note date ke saath **`Revision request`** panel mein dikhega → lines edit karke **Save** karein.
4. Proposal Editor mein wapas aa kar preview check karein aur **`Re-send Proposal`** click karein.
5. Customer ko updated proposal **usi same link** par milta hai, aur har revision request **estimate par saved** rehti hai.

![Proposal editor showing template choices, revision request note and Re-send Proposal button](./images/onboarding-guides/proposals-editor-revision-resend.png)

![Estimate showing revision request panel and toolbar](./images/onboarding-guides/proposals-estimate-revision-panel.png)

---

### 2. How the System Actually Works (Locking, Single-Source Pricing & Revision Loop)

```mermaid
flowchart TD
    EST["Saved Estimate (Customer, Site, Contact, Lines)"] -->|"Click Proposal"| ED["Proposal Editor (Templates, Sections, Attachments, Color)"]
    ED -->|"Click Send Proposal"| LCK["Underlying Estimate LOCKS (Status: Sent / Awaiting Reply)"]
    LCK -->|"Customer Portal"| DEC{"Customer Decision"}
    DEC -->|"Request Revision + Note"| REV["Status: Revision Requested (Note Synced to Proposal & Estimate)"]
    REV -->|"Wording/Sections Change"| ED
    REV -->|"Prices/Lines Change -> Click Open Estimate"| UNL["Edit Estimate Lines & Save"] --> ED
    ED -->|"Click Re-send Proposal"| SAME["Updates Same Customer URL (Revision History Kept on Estimate)"]
    DEC -->|"Accept & Sign"| ACC["Proposal = Accepted & Estimate = Approved -> Unlocks Create Contract / Create Work Order"]
```

#### System Architecture & Rules:
1. **Single Source of Truth for Prices:**
   - Prices aur line items **hamesha Estimate mein rehti hain**, Proposal mein sirf presentation/wording/sections hoti hain. Isliye Proposal Editor mein prices directly edit nahi ki ja saktin — **`Open Estimate`** se hi change hoti hain.
2. **Send-Time Estimate Lock & Revision Unlock:**
   - Proposal send karte hi Estimate lock ho jata hai taake customer ko bheji gayi quote aur internal numbers mismatch na hon. Jab customer revision request karta hai (ya revision flow chalta hai), tab `Open Estimate` se lines update ho kar **`Re-send Proposal`** par usi **same URL** par reflect hoti hain.
3. **Accepted Unlocks (Does Not Auto-Create):**
   - Customer ke sign karte hi Estimate approved ho kar **`Create Contract`** ya **`Create Work Order`** button unlock karta hai, lekin jab tak aap estimate khol kar khud click na karein tab tak kuch create nahi hota.

---

### 3. Practical Tips & Troubleshooting
- **Customer ko email nahi mili?** `Sent to` column mein address verify karein aur **`Copy link`** se apne email ya SMS/text ke zariye bhej dein.
- **`Drafts` ko zero rakhein:** Draft status ka matlab hai proposal abhi customer ko send hi nahi hua.
- **`Download sent PDF`:** Customer ko jo exact document bheja gaya tha uska record rakhne ke liye use karein.
- **Proposal `Accepted` hai lekin Contract/WO nahi bana?** Estimate open karke khud **`Create Contract`** ya **`Create Work Order`** click karein.

---

## 9. Work Order Schedules and NTEs
- **Article URL:** https://help.sitefotos.com/articles/work-order-schedules-ntes
- **Last Updated:** December 20, 2026 (Article note: December 19, 2026)

### Quick Summary (Asaan Lafzon Mein)
Har Sitefotos work order mein **dates** (jo decide karti hain ke field team usay kab dekhegi) aur **NTEs — Not-to-Exceed amounts** (jo maximum price/cost cap aur pricing handle karti hain) hoti hain. Yeh guide single scheduling, recurring schedules, aur NTE pricing rules samjhati hai.

---

### 1. Before You Start & Step-by-Step Guide (Urdglish)

**Before You Start:**
- Aapke paas ek **work order form template** ho — aisa form jis mein Form Builder ke **`Workorder Systems`** ke neeche **`Sitefotos`** field add ho (sirf wahi forms Sitefotos work orders bana sakte hain).
- Site maujood ho aur contractor ke liye uski company **site par assigned** ho.
- Aapke role mein work orders create karne ki permission ho.

#### Step 1: Single Work Order Schedule Karna (`Workorders > + New Work Order`)
1. **Workorders** mein ja kar **`+ New Work Order`** click karein (`Add Workorder` modal khulega).
2. **`Select Site(s)`**, **`Trade`**, **`Select Form Template`**, aur **`Assign To`** choose karein.
3. **`Scheduled Date`** set karein — jis din work order app mein open hoga. Future date rakhne par woh **`Scheduled`** aur field se hidden rehta hai jab tak woh din aa na jaye.
4. *(Optional)* **`Expiry Date`** set karein — agar us date tak complete na hua toh work order lapse ho jata hai.
5. **`NTE (Client)`** aur **`NTE (Contractor)`** fill karein, **`+ Add Services`** se line items add karein, aur **`Close on Submit`** + **`Notify via email`** check karke **`Save`** karein.

![Add Workorder window with NTE Client, NTE Contractor, Scheduled Date and Expiry Date highlighted](./images/onboarding-guides/wo-schedules-add-workorder-ntes.png)

#### Step 2: Recurring Schedule Banana (`Workorders > Gear Icon > Schedules`)
1. **Workorders** mein top-right par **settings gear icon** click karein (`Workorder Settings > SCHEDULES` khulega).
2. **`+ Add Schedule`** click karein (`Add Recurrent Schedule` window khulega).
3. **`Select WorkOrder System`** ko **`Sitefotos`** par rehne dein → **`Trade`**, **`Site`**, aur **`Select Form Template`** select karein.
4. Schedule ki **`Start Date`** aur **`End Date`** set karein.
5. Repeat schedule choose karein: **`Day of the Week`**, **`Week of the months`** (`First` se `Last`), aur **`Month(s) of the year`**.
6. **`Assign Workorder`** select karke **`Save`** karein.
- **Result:** Har matching din ke liye **`Scheduled`** status mein ek work order create ho jata hai, jo apni date par app mein show hota hai aur completion ya expiry date tak wahan rehta hai.

![Workorder Settings on Schedules tab with Add Schedule button highlighted](./images/onboarding-guides/wo-schedules-settings-tab.png)

![Add Recurrent Schedule window with Day of Week, Week of Months and Month pickers highlighted](./images/onboarding-guides/wo-schedules-add-recurrent-schedule.png)

#### Step 3: NTEs Set Karne Ke Rules
- **`NTE (Client)`** kam az kam line items ki **Total Price** ke barabar ya zyada ho (`>= Total Price`).
- **`NTE (Contractor)`** kam az kam line items ki **Total Cost** ke barabar ya zyada ho (`>= Total Cost`).
- Agar NTE total se kam hoga toh **Save refuse** ho jayega (jaise: *`Workorder: Client NTE ($500.00) must be greater than or equal to Total Price ($600.00)`*).
- Approved estimate se banne wale work orders mein dono NTEs estimate se fill ho jate hain.
- **Parent & Child Work Orders:** **Har child** ke apne NTEs hote hain; **parent ka koi NTE nahi hota**.

---

### 2. How the System Actually Works (NTE Pricing Engine & Validation Rules)

```mermaid
flowchart TD
    SV["Save Work Order"] --> VAL{"NTE (Client) >= Total Price AND NTE (Contractor) >= Total Cost?"}
    VAL -->|"No"| REF["Save Refused With NTE Error Message"]
    VAL -->|"Yes"| SCH{"Scheduled Date > Today?"}
    SCH -->|"Yes"| HID["Status = Scheduled (Hidden Until Date Arrives)"]
    SCH -->|"No"| OPN["Status = Open (Visible in App)"]
    OPN -->|"Services Reported"| PRC{"Does Work Order Have Priced Line Items?"}
    PRC -->|"Yes"| LINE["Each Reported Line Priced From Matching WO Line"]
    PRC -->|"No Priced Lines"| NTE1["Priced From NTE ONCE -> Later Services Show $0.00 'Charged with service #...'"]
```

#### System Architecture & Rules:
1. **Hard Pre-Save NTE Validation:**
   - System `Save` par check karta hai ke `NTE (Client) >= Total Price` aur `NTE (Contractor) >= Total Cost`; violation par save block ho jata hai.
2. **Two NTE Pricing Pathways (Line-Item Pricing vs NTE-Once Fallback):**
   - **Priced Line Items maujood hon:** Har reported service apni corresponding work order line se price hoti hai.
   - **Koi priced line item na ho (`No priced lines`):** System pehli reported service ko **ek baar NTE se price** karta hai, aur uske baad usi work order par report hone wali **baaki services `$0.00 "Charged with service #..."`** dikhati hain!
3. **Zero-Price Debugging Rule:**
   - Agar work order services ki **koi price nahi aa rahi**, toh 2 hi wajoohaat hoti hain: ya toh form mein **`Sitefotos` field nahi hai**, ya work order mein **na line prices hain aur na hi NTE**.

---

### 3. Practical Tips & Troubleshooting
- Har recurring schedule ko ek **End Date** (jaise season ka end) dein taake contract khatam hone par naye work orders banna ruk jayein.
- Window-bound kaam par **`Expiry Date`** lagayein taake missed jobs hamesha open na rahein.
- **`Notify via email`** on rakhein taake assignee ko naye work order ki khabar mil jaye.
- **Crew ko work order nahi dikh raha?** Abhi `Scheduled` (future date) hai, ya unki company site par assigned nahi hai.
- **Save NTE error par ruk raha hai?** Client NTE ko Total Price tak aur Contractor NTE ko Total Cost tak badhayein.

---

## 10. Conversations: Messages, Calls and Notes in One Place
- **Article URL:** https://help.sitefotos.com/articles/conversations
- **Last Updated:** December 20, 2026 (Article note: December 19, 2026)

### Quick Summary (Asaan Lafzon Mein)
**Conversations** aapke **contractors, clients, aur employees** ke saath hone wali saari communication ko ek jagah rakhta hai: Sitefotos se bheji gayi emails, log ki gayi phone/in-person calls, aur sirf team ke liye internal notes — har entry kisi **storm** aur uski **sites** se link ho sakti hai.

> **Delivery Note:** Messages currently **sirf email ke zariye** send hoti hain. Contact ko ek email milti hai jis mein conversation kholne aur reply karne ka **link** hota hai.

![A contractor conversation showing list filters, thread filters, About, Internal note and Record a call options](./images/onboarding-guides/conversations-thread-filters.png)

---

### 1. Before You Start & Step-by-Step Guide (Urdglish)

**Before You Start:**
- Jin logon ko message bhejna hai woh **contacts** mein email ke saath setup hon.
- Left menu mein **Conversations** maujood hai.

#### Step 1: Conversation Dhoondna
- Left menu mein **`Conversations`** click karein — har person ya company ki **ek row** dikhti hai (kitni sites cover karti hai aur last contact kab tha).
- **Filters:**
  - **`Who`:** `Everyone`, `Contractors`, `Clients`, `Employees`
  - **`Activity`:** `Last 48 hours`, `Last 7 days`, `Last 30 days`, `All`
  - **`Storm`:** Specific storm filter
- **Search:** **Person**, **site**, **work order**, ya **ESC number** se search karein.
- **Priority Badges:** **`Urgent`** aur **`3 unanswered`** jaise badges dikhate hain ke kis ko pehle reply karna hai.

#### Step 2: Thread Padhna
- Kisi row par click karein → har entry par **sender**, **channel**, **time**, aur **linked storm + sites** dikhte hain.
- Sitefotos jo storm messages (jaise **forecast emails**) khud bhejta hai, woh bhi isi thread mein aate hain!
- Top par **`Written by`** aur **`Channel`** (`Email`, `Phone`, `In person`, `Sitefotos`) se filter karein, aur purane messages ke liye **`Show earlier`** click karein.

#### Step 3: Reply Karna, Call Record Karna Ya Internal Note Dalna
1. **`About`** select karein (jaise kaunsa storm aur kaunsi sites).
2. Message likh kar **`Send`** click karein.
3. **Phone call ya in-person baat log karni ho:** Summary likhne se pehle **`Record a call`** switch ON karein.
4. **Sirf apni team ke liye likhna ho:** **`Internal note (your team only)`** switch ON karein.
> **Zaroori Safety Check:** `Send` click karne se pehle **`Internal note`** switch check zaroor karein! Agar switch **OFF** hai, toh message seedha **contact ko chala jayega**!
5. Naya thread shuru karne ke liye **`New conversation`** click karke person select karein.

---

### 2. How the System Actually Works (Unified Per-Contact Threading & Toggle Routing)

```mermaid
flowchart TD
    CMP["Composer: Select 'About' (Storm + Sites) & Write Entry"] --> SW{"Which Toggle Is ON?"}
    SW -->|"Both OFF (Default)"| EML["Sends Email to Contact With Link to View & Reply"]
    SW -->|"Internal Note = ON (Team Only)"| INT["Saved Internally Only (NOT Sent to Contact)"]
    SW -->|"Record a Call = ON"| LOG["Logs Phone / In-Person Summary on Thread"]
    AUTO["Sitefotos Automated Storm Messages (e.g. Forecast Emails)"] -->|"Auto-Appended"| THR["Single Per-Contact Thread (Filterable by Written By / Channel)"]
    EML --> THR
    INT --> THR
    LOG --> THR
``` 

#### System Architecture & Rules:
1. **One Thread Per Person / Company (Multi-Channel + Auto-Emails):**
   - Har contact/company ka ek single chronological thread hota hai jis mein manual emails, automated Sitefotos storm notifications (`Sitefotos` channel), phone/in-person call logs, aur internal notes sab **storm + site tags** ke saath aate hain.
2. **Default Visibility Trap (`Activity = Last 48 hours`):**
   - List default mein sirf `Last 48 hours` dikhati hai — isliye purana contact ya purani message dhoondne ke liye **`Activity` ko `All`** par set karna zaroori hai (phir thread mein `Show earlier` dabana).
3. **Email-Link Delivery Model:**
   - Messages email ke zariye bheje jate hain: contact ko ek email milti hai jis mein link hota hai jahan se woh conversation open karke aapke messages dekh aur reply kar sakta hai.

---

### 3. Practical Tips & Troubleshooting
- Phone call hang up karte hi **`Record a call`** se log kar lein taake agla dispatcher jaane ke kya tay hua tha.
- Contractor performance ya pricing par koi feedback likhna ho toh **`Internal note`** use karein (aur send se pehle switch ON verify karein!).
- **Contact nahi dikh raha?** Check karein ke woh **CRM mein email ya mobile number** ke saath setup hai, aur **`Activity` = `All`** set karein.
- **Purana message nahi mil raha?** **`Activity` = `All`** set karein aur thread mein **`Show earlier`** click karein.

---

## 11. Creating Service Levels
- **Article URL:** https://help.sitefotos.com/articles/creating-service-levels
- **Last Updated:** December 20, 2026 (Article note: December 19, 2026)

### Quick Summary (Asaan Lafzon Mein)
**Snow Service Level** batata hai ke har snowfall range (`0-0.99"` se `12"+`) mein har service kitni dafa expected hai. **Snow Bidder** is se bids price karta hai, aur **Snow Command Center 2** is se har site ka snow trigger aur expected vs completed services comparison nikalta hai.

![Snow Bidder Assumptions on Service Levels tab with Add Level, 0-0.99 band and Add service type highlighted](./images/onboarding-guides/creating-service-levels-snow-bidder.png)

---

### 1. Before You Start & Step-by-Step Guide (Urdglish)

**Before You Start:**
- **Snow Bidder** aur **Service Levels** assumptions ka access ho.
- Jo service types aap report karte hain (jaise `Push Lots`, `Deice Walks`), woh **Resource Catalog** mein pehle se exist karti hon.

#### Step 1 & 2: Service Level Open Aur Create Karna
1. **`Maps & Estimates > Snow Bidder`** par jayein → **`Assumptions`** → **`Service Levels`** tab kholein (`0-0.99` se `12"+` columns dikhenge).
2. **`+ Add Level`** click karke naam dein (ya existing level ke **copy icon** se duplicate bana kar numbers edit karein).
3. **`+ Add service type`** click karke har zaroori service row add karein (jaise `Deice Lots`, `Deice Walks`, `Push Lots`, `Push Walks`).
4. Har snowfall band mein likhein ke aap kitni baar woh service expect karte hain (jahan service due nahi wahan **`0`** chhorein).
5. **`Done`** par click karein.

#### Step 3: Trigger Check Karna
- SCC 2 **pehli band jahan koi bhi service `> 0`** ho usay trigger maanta hai:
  - `0-0.99` mein kuch bhi `> 0` → **Zero tolerance** (site **0.1 inch** par storm join karegi).
  - `1-1.99` mein pehli service → **1 inch trigger**; `2-2.99` mein → **2 inch trigger**.
- **Name Rule:** Naam `"1" Trigger"` ho lekin `0-0.99` mein `0.5 Deice Lots` ho → phir bhi **zero tolerance** hi rahega!

#### Step 4: Sites Par Level Assign Karna
- **Ek Site:** `Sites` → site open karein → `Site Information` mein **`Snow service level`** set karein → **`Save`**.
- **Kai Sites (Bulk):** `Sites` → sites select karein → **`Bulk Actions`** → `Site Settings` ke neeche **`Select Service Level`** choose karein → **`Save`**.
- **Vendor vs Client Rule:** Client aur vendor snow service levels **alag-alag (separately)** set hoti hain, isliye vendor hamesha apni level edit kar sakta hai. Jin users ke paas Service Levels access na ho unhein yeh **read-only** dikhta hai.

---

### 2. How the System Actually Works (Shared Engine + Role Separation)

```mermaid
flowchart TD
    RC["Resource Catalog (Push Lots, Deice Walks, etc.)"] -->|"Provides Service Types"| SL["Snow Bidder > Assumptions > Service Levels (0-0.99 to 12+)"]
    SL -->|"Feeds Expected Quantities"| BID["Snow Bidder (Bid Pricing)"]
    SL -->|"First Band > 0 Sets Trigger (Ignores Name)"| SCC["Snow Command Center 2 (Site Join Trigger + Expected vs Completed Comparison)"]
    PERM{"User Has Service Levels Access?"} -->|"Yes (Client & Vendor Levels Separate)"| EDIT["Can Add / Copy / Edit Own Levels"]
    PERM -->|"No"| RO["Views Service Level Read-Only"]
```

#### System Architecture & Rules:
1. **Single Definition Powers Two Engines:**
   - Ek hi Service Level matrix **Snow Bidder** (estimated visit counts/bid pricing) aur **SCC 2** (storm trigger + expected vs completed services tracking) dono ko drive karti hai.
2. **Client vs Vendor Level Independence:**
   - Client aur vendor ki levels alag store/set hoti hain — isliye vendor apni operational level khud edit kar sakta hai bina client level ke conflict ke; aur bina permission wale users sirf **read-only** dekh sakte hain.

---

### 3. Practical Tips & Troubleshooting
- Season se **pehle** levels review karein, storm ke dauran nahi; contracts ke mutabiq quantities set karein (including deicing before plowing).
- Level change karne ke baad sites ke **contractor contacts** check karein kyunki site storm join karte hi callouts jati hain.
- **Site jaldi storm join kar rahi hai?** Lower band mein deicing ya walks `> 0` check karein.
- **Site SCC 2 mein bilkul show nahi ho rahi?** Site par **`Snow removal` trade** aur **`Snow service level`** dono assigned hone chahiye.

---

## 12. Service History for Basic Operations
- **Article URL:** https://help.sitefotos.com/articles/service-history-basic-operations
- **Last Updated:** December 20, 2026 (Article note: December 19, 2026)

### Quick Summary (Asaan Lafzon Mein)
**Service History** aapke account ki har reported service ka central ledger hai: **1 row = 1 service, 1 site, 1 visit**. Yahan aap crews aur contractors ka kaam check karte hain, zaroori fields (`people`, `hours`, `snow`, `event`) correct karte hain, aur **`Approve`** ya **`Reject`** karte hain.

---

### 1. Before You Start & Where Records Come From (Urdglish Guide)

**Before You Start:**
- Aapke forms mein **`Service` fields** hon — **sirf `Service` fields** Service History records banati hain; generic checkbox se record nahi banta.
- Aapke role mein Service History access ho (Approve aur Reject role permissions hain).

#### Records Kahan Se Aate Hain? (3 Sources + Photos Rule)
| Source | Record Kaise Aaya | Photos Rule |
| :--- | :--- | :--- |
| **`MOBILE`** | Crew member ne **Sitefotos mobile app** mein form submit kiya. | Field photos attached hoti hain. |
| **`ADMIN`** | Office mein kisi ne **`+ New Services` (web form)** se enter kiya. | **Dec 2026 Update:** Web Form photos aa sakti hain (photo dashboard mein **clear source watermark** ke saath, aur **max 10 photos per photo field**). |
| **`POSTDATED`** | Contractor ne unko bheji gayi **approval email** ke verification link se add kiya. | **Koi photos attached nahi hotin.** |

*(Har naya record **`Logged`** status se start hota hai; work orders par report hui services bhi yahin aati hain.)*

---

### 2. Daily Workflow (Steps 1–3)

#### Step 1: Services Dhoondna
1. Left menu mein **`Service History`** click karein (**default mein today par open hoti hai** — isliye date range zaroor set karein).
2. **`Status`**, **`Source`**, aur column filters (`Site`, `Trade`, etc.) se list filter karein. *(Rozana ke filters ko **`+ View`** se save kar sakte hain.)*

![Service History for one day with date range, Status, Source and column filters highlighted](./images/onboarding-guides/service-history-filters-view.png)

#### Step 2: Har Record Check & Correct Karna
Approve karne se **pehle** har row check karein:
- **`Source`:** `ADMIN` aur `POSTDATED` rows ko extra dhyan se check karein (field photos nahi hotin).
- **`Service`, `Site`, `Date`:** Sahi kaam, sahi site aur sahi date/time.
- **`People`, `Hours`, `Snow`, `Event`:** Hourly aur snow contracts par **yahi fields price set karti hain**.
- **`Client Pricing` aur `Contractor Pricing`:** Agar blank hain toh us service ke liye **koi contract row match nahi hui**.
- **Correction:** Approve karne se pehle **`Actions`** menu (`Apply snow total`, `Change people`, `Change hours`, `Assign to event`) se ghaltiyan theek karein.

#### Step 3: Approve Ya Reject Karna
1. Checked services par tick lagayein.
2. Top-right **`Actions`** khol kar **`Approve services`** ya **`Reject services`** click karein.
- **Result:** **Approved** services invoicing aur billing ke liye ready ho jati hain; **Rejected** services ki **koi price nahi hoti** aur woh invoices/bills se bahar rehti hain.
- **Reversal Rule:** Rejected ko approve karne ya Approved ko reject karne ke liye **alag role permission** chahiye hoti hai.

![Service History with services selected and Actions menu open showing Approve, Add to invoice and Add to bill](./images/onboarding-guides/service-history-actions-approve-reject.png)

---

### 3. How the System Actually Works (Ingestion, Pricing & Decision Gate)

```mermaid
flowchart TD
    IN1["Mobile App Form (With Service Field)"] -->|"Source = MOBILE"| LOG["Service History Row (Status: Logged)"]
    IN2["Backoffice + New Services Web Form (Max 10 Photos/Field, Watermarked)"] -->|"Source = ADMIN"| LOG
    IN3["Contractor Approval Email Link (No Photos)"] -->|"Source = POSTDATED"| LOG
    IN4["Generic Form Checkboxes"] -.->|"Ignored"| NONE["Creates NO Service History Row"]
    LOG -->|"Fix Before Approving: People, Hours, Snow, Event"| PR["Matches Pricing Contract -> Client & Contractor Pricing"]
    PR -->|"Actions -> Approve / Reject"| DEC{"Admin Decision"}
    DEC -->|"Approved"| RDY["Ready for Locking, Invoicing & Billing"]
    DEC -->|"Rejected (Reversal Needs Separate Permission)"| NOP["No Price -> Excluded From Invoices & Bills"]
```

#### System Architecture & Rules:
1. **Strict Field Ingestion Gate:**
   - Sirf **`Service` fields** hi Service History ledger mein row generate karti hain; checkbox answers ignore hote hain.
2. **Pre-Approval Edit Window:**
   - `People`, `Hours`, `Snow`, aur `Event` values approve karne se **pehle** adjust karni chahiye — kyunki jab service `Locked`, `Invoiced`, ya `Billed` mein chali jati hai toh yeh fields edit nahi ho saktin.
3. **Granular Reversal Permissions & Ownership Scope:**
   - Initial `Approve`/`Reject` ke ilawa **decision reverse** karne ke liye separate role permission required hoti hai.
   - Agar property **third party own** karti ho, toh aap **sirf apni service** invoice ya bill kar sakte hain.

---

### 4. Practical Tips & Troubleshooting
- **Service missing hai?** Date range check karein (default today hota hai), aur check karein ke form mein **`Service` field** thi (checkbox nahi).
- **Photos nahi hain?** `+ New Services` web form par bina photos ke enter hui, ya contractor ne approval email verification link (`POSTDATED`) se add ki.
- **Rejected service approve nahi ho rahi?** Aapke role mein decision reverse karne ki permission missing hai — account admin se rabta karein.
- **Sirf apni service invoice/bill ho rahi hai?** Woh services kisi **third-party owned property** par report hui thin.
- **Price blank aa rahi hai?** Us service ke liye koi matching contract row nahi hai.

---

## 13. Service History Actions
- **Article URL:** https://help.sitefotos.com/articles/service-history-actions
- **Last Updated:** December 20, 2026 (Article note: December 19, 2026)

### Quick Summary (Asaan Lafzon Mein)
**Service History** mein **`Actions`** menu aapki **selected (ticked)** rows par ek saath apply hota hai: is se aap `people`, `hours`, `snow totals`, aur `events` correct kar sakte hain, contractor ko confirmation email bhej sakte hain, aur approved kaam ko `Lock`, `Invoice`, aur `Bill` mein bhej sakte hain.

![Service History with services selected and the Actions menu open](./images/onboarding-guides/service-history-actions-full-menu.png)

---

### 1. Before You Start & Actions Overview (Urdglish Guide)

**Before You Start:**
- Kam az kam 1 service tick karein (button selected count dikhata hai, e.g., `Actions (2)`).
- Approving, rejecting, locking aur unlocking **role permissions** par depend karte hain.
- **Third-Party Property Rule:** Aap sirf unhi properties par records modify kar sakte hain jo **aap own karte hain**. Agar property **third party** ne assign ki ho, toh sirf **`Add to Invoice`** aur **`Add to Bill`** actions available hoti hain!

#### Actions Menu At a Glance
| Action | Kya Karta Hai? (Urdglish) |
| :--- | :--- |
| **Email contractor** | Selected services contractor ko confirm, missing work add aur submit karne ke liye bhejta hai. |
| **Apply snow total** | Snow total set karta hai jis se **snow bands** aur **Per Inch** rows price hoti hain. |
| **Change people** | Service karne wale logon ki tadad (`people`) set karta hai. |
| **Change hours** | Service par `hours` set karta hai. |
| **Assign to event** | Services par weather event label lagata hai taake **Per Event** rows event ke hisab se ek baar charge hon. |
| **Approve services / Reject services** | Review decision record karta hai. |
| **Lock services** | Approved services ko accounting se pehle freeze karta hai (optional). |
| **Add to invoice / Add to bill** | Client invoices ya contractor bills create karta hai. |
| **Export selected to Excel** | Selected rows Excel mein download karta hai. |

---

### 2. Core Workflows (Step-by-Step)

#### A. People, Hours, Snow Totals Aur Events Correct Karna
1. Correct karne wali services tick karein (e.g., ek pooray storm ki snow services).
2. `Actions` se **`Change people`**, **`Change hours`**, **`Apply snow total`**, ya **`Assign to event`** choose karein, value (ya `Event Name`) daal kar **`Apply`** click karein.
3. **Prices turant update hoti hain:**
   - **Per Hour rows:** `Price = hours × rate × people` *(row ke minimum se kabhi kam nahi hoti)*.
   - **Per Event rows:** Event ki **pehli service** charge hoti hai, aur baaki services **`$0.00 "Charged with service #..."`** dikhati hain.
   - **Lock Rule:** Yeh fields sirf **`Locked`**, **`Invoiced`**, ya **`Billed`** hone se **pehle** change ho saktin hain (`Locked` ko edit karne ke liye pehle `Approved` par unlock karein; **`Invoiced & Billed`** kabhi change nahi hota).

![Apply Snow Total window with Snow Total field and Apply button](./images/onboarding-guides/service-history-apply-snow-total.png)

#### B. Contractors Ko Confirmation Email Bhejna (`Actions > Email contractor`)
1. Ek contractor par filter karein aur uski services tick karein → **`Actions > Email contractor`** (`Services Approval Email` modal khulega).
2. **`Email Text`** check karein (**`Save Template`** ticked rakhein taake wording save rahe).
3. *(Optional)* **`Submission Deadline`** aur **`Service Reporting Window`** (kin dates ke liye contractor missing services add kar sakta hai) set karein. **Link default mein 7 days baad expire hota hai.**
4. **`Include Pricing Column`** ticked chhorein agar prices dikhani hain, warna untick karein → **`Send`** click karein (services **`Sent`** status mein chali jayengi).
5. **Contractor Link Se Kya Karta Hai:**
   - Listed services confirm karke **`Approve and Submit`** kare;
   - Missing services add kare (**sirf unhi sites par jo usay assigned hain aur `Service Reporting Window` ke andar** — yeh **`POSTDATED`** source se aati hain);
   - Issue raise karne ke liye **notes** add kare.
6. **Wapsi (`Pending` & `Escalated`):** Jo bhi contractor submit karta hai woh sab ek saath **`Pending`** mein wapas aata hai. Notes wali services par **red flag** dikhta hai — **`Escalated`** filter se dhoondein, phir review karke Approve ya Reject karein.

![Services Approval Email window with Submission Deadline, Service Reporting Window and Include Pricing Column highlighted](./images/onboarding-guides/service-history-approval-email-modal.png)

#### C. Lock, Invoice & Bill
- **`Lock services`** (optional): Sirf **`Approved`** services lock ho sakti hain (unlocking ke liye alag role permission chahiye). `Locked` services phir bhi **`Invoiced`** ya **`Billed`** mein move hoti hain.
- **`Add to invoice` / `Add to bill`**: Documents banate hain (Workorders ko **Workorders** page se bhi invoice/bill kiya ja sakta hai; unki services phir bhi Service History mein dikhti hain).

---

### 3. How the System Actually Works (Pricing Engine, Contractor Loop & Ownership Rules)

```mermaid
flowchart TD
    SEL["Select Services -> Actions Menu"] --> OWN{"Property Owned by You?"}
    OWN -->|"No (Third-Party Assigned)"| THRD["ONLY 'Add to Invoice' & 'Add to Bill' Allowed"]
    OWN -->|"Yes"| ACT{"Action Type?"}
    ACT -->|"Correct (Not Locked/Invoiced/Billed)"| PRC["Re-Prices Immediately: Per Hour (hrs*rate*people >= min) | Per Event (1st charged, rest $0.00) | Per Inch/Snow Bands"]
    ACT -->|"Email Contractor"| SNT["Status -> Sent (Link Expires in 7 Days Default)"]
    SNT -->|"Contractor Confirms / Adds POSTDATED (In Window + Assigned Sites) / Notes"| PND["Returns Together as Pending (Notes Show Red Flag -> Filter 'Escalated')"]
    PND -->|"Admin Reviews"| APR["Approved -> Optional Lock -> Add to Invoice / Add to Bill"]
```

#### System Architecture & Rules:
1. **Dynamic Re-Pricing Before Accounting Lock:**
   - Jab tak line invoice ya bill nahi hoti, `People`, `Hours`, `Snow`, aur `Event` updates turant pricing rules (`Per Hour`, `Per Event`, `Per Inch` / snow bands) recalculate karte hain.
2. **Scoped Contractor Confirmation Sandbox:**
   - Contractor approval link mein security boundaries hoti hain: woh **sirf apne assigned sites** par aur **sirf `Service Reporting Window`** ke andar hi `POSTDATED` services add kar sakta hai, aur default link **7 days** mein expire hota hai.
3. **Third-Party Property Guard:**
   - Third-party assigned properties par records ko edit/approve/email karna blocked hota hai — sirf `Add to Invoice` aur `Add to Bill` allowed hoti hain.

---

### 4. Practical Tips & Troubleshooting
- Approve karne se pehle pooray storm par ek saath **`Apply snow total`** aur **`Assign to event`** chalayein, phir updated prices dubara verify karein.
- Har contractor ke liye **per storm ya per week 1 email** bhejein taake review chhota rahe aur double confirmation na ho.
- **`Actions` button greyed out hai?** Kam az kam 1 row tick karein; koi option missing ho toh aapke role mein woh permission nahi hai.
- **Hours change nahi ho rahein?** Service `Locked`, `Invoiced`, ya `Billed` hai — pehle unlock karein ya invoice/bill se hatayein.
- **Contractor ka link kaam nahi kar raha?** 7-day expiry guzar gayi hogi — services dubara send karein.
- **Contractor service add nahi kar pa raha?** Site usay assigned nahi hogi ya date `Service Reporting Window` ke bahar hogi.

---

## 14. Pricing Contracts
- **Article URL:** https://help.sitefotos.com/articles/pricing-contracts
- **Last Updated:** December 19, 2026

### Quick Summary (Asaan Lafzon Mein)
**Pricing Contracts** batate hain ke kisi site par services kaise bill hongi: **Client Contract** batata hai ke aap client se kya charge karenge, aur **Contractor Contract** batata hai ke aap subcontractor ko kya pay karenge. Sub-contracted site par **dono** contracts banana zaroori hai.

![Pricing Contracts dashboard showing Client and Contractor contracts with Active status and Add Pricing Contract button](./images/onboarding-guides/pricing-contracts-dashboard.png)

---

### 1. Urdglish Guide (Contract Types, Creation & Field Reference)

#### A. Main Contract Types
- **Per Event:** Har service event par flat rate (optional snow-depth tiers `Lo(in)` / `Hi(in)` ke saath).
- **Seasonal:** Poore season ka flat rate, chahe kitni baar bhi service ho (Seasonal with tiers / cap bhi supported hai).
- **Per Push:** Har plow pass ke hisab se rate (multiple passes wale sites ke liye).
- **T&M (Time & Materials):** Hourly labor rates + per-item material costs.
- *(Iske ilawa **Per Inch** pricing bhi supported hai.)*

#### B. Dashboard & Contract Create Karna (`Pricing Contracts > + Add Pricing Contract`)
1. Left sidebar mein **`Pricing Contracts`** kholein (`Clients` aur `Contractors` tabs + **`+ View`** custom filters milte hain).
2. **`+ Add Pricing Contract`** click karein → **`Contract Dates`**, **`Role`** (`Client` ya `Contractor`), **`Site`**, aur **`Trade`** set karein. *(Payment Terms contact record ya account default se fill hoti hain.)*
3. Crew jo har service type report karti hai uske liye ek line add karein (`Service`, `Price`, `Unit`, optional `Lo(in)`/`Hi(in)`, `Equipment`, `Materials`).
4. **`Save`** click karein.
   - **Subcontracted Site Shortcut:** Client contract banayein → Actions se **Copy** karein → Role **`Contractor`** aur contractor prices set karke Save karein!

#### C. Key Fields Reference
- **`Contract Dates`:** Contract period (e.g., snow removal ke liye Oct 1 – Apr 30).
- **`Role`:** `CLIENT` (charge property owner) vs `CONTRACTOR` (pay service provider).
- **`Trigger Depth (in)` vs `Service Levels`:** `Trigger Depth` contract records accurate rakhne ke liye hoti hai; **storm triggers** site ke **Snow Service Level** se aate hain aur **pricing** contract ke **depth tiers** se hoti hai.
- **`Lo(in) / Hi(in)`:** Minimum/maximum snow depth (inches) tiered `Per Event` / `Per Push` pricing ke liye.
- **`Equipment` & `Materials`:** T&M contracts ke liye (`Per Hour` par equipment/minimum hours; `Per Item` par materials).

---

### 2. How the System Actually Works (Units Behaviour, Overlap Rules & Seasonal Zeroing)

```mermaid
flowchart TD
    NEW["Create / Activate Contract (Site + Role + Trade + Dates)"] --> OV{"Overlaps Existing Active Contract?"}
    OV -->|"Yes & Replaceable"| CONF["Confirmation Shows Action: End Date / Deactivate / Remove Shared Contractors"]
    OV -->|"Yes & Cannot Replace"| BLK["Save Blocked: Choose Non-Overlapping Dates"]
    OV -->|"No"| ACT["1 Active Contract Per Site + Role + Trade + Period"]
    ACT -->|"Seasonal Contract"| SEA{"Automatic Fee Billing ON?"}
    SEA -->|"Account Settings > Accounting Settings -> ON"| INST["Auto-Creates Fee Invoices/Bills via Installments"]
    ACT -->|"Crew Reports Services on Seasonal Site"| SH["Appears in Service History for Auditing, Auto-Zeroed ($0.00) to Prevent Double Billing"]
```

#### System Architecture & Rules:
1. **Line Unit Switching Rules (State Clear vs Restore):**
   - Har line ki unit `Per Event`, `Per Push`, `Per Season` (`Per Month`), `Per Hour`, `Per Item` (ya `Per Service`) hoti hai.
   - **Unit badalne par:**
     - **Equipment aur minimum hours clear** ho jate hain **jab tak nayi unit `Per Hour` na ho**.
     - **Materials clear** ho jati hain **jab tak nayi unit `Per Item` na ho**.
     - Line ko **`Per Hour` par switch karke wapas switch** karne par uski **snow limit restore** ho jati hai.
     - Line **duplicate** karne par uski **minimum hours aur materials bhi copy** ho jati hain.
2. **One Active Contract Rule (Overlap Resolution):**
   - Ek site par per **Role + Trade + Period** sirf **1 active contract** reh sakta hai. Overlap hone par system replacement action dikhata hai ya unreplaceable dates par Save block kar deta hai.
3. **Seasonal Double-Billing Guard & Automatic Fee Billing:**
   - Seasonal installments ke automatic fee invoices/bills sirf tab bante hain jab **`Account Settings > Accounting Settings > Automatic fee billing`** mein **`Create fee invoices and bills automatically`** ON ho.
   - Seasonal contracts se judi field services **Service History mein auditing ke liye zaroor aati hain**, lekin system unhein **automatically `$0.00` (zero out)** kar deta hai taake double billing na ho!

---

### 3. Practical Tips (Kaam Ki Baatein)
- Nayi subcontracted site setup karte waqt **Client** aur **Contractor** dono contracts banayein — Client contract ko **Copy** karke Contractor contract banana sab se fast tareeqa hai.
- Seasonal site par Service History mein `$0.00` dekh kar pareshan na hon — woh system double billing rokne ke liye khud zero karta hai (jabke billing installments se hoti hai).
- Unit change karte waqt dhyan rakhein ke `Per Hour` se hatane par equipment/min hours aur `Per Item` se hatane par materials clear ho jati hain.

---

## 15. Accounting — Invoices & Bills
- **Article URL:** https://help.sitefotos.com/articles/accounting-invoices-bills
- **Last Updated:** December 19, 2026

### Quick Summary (Asaan Lafzon Mein)
**Accounting** module field mein record kiye gaye kaam ko paison (revenue aur cost) mein badalta hai:
- **Invoices (`INV-YYYY-N`, Blue Editor):** Jo aap **clients** se charge karte hain (Client Pricing Contract se price hota hai).
- **Bills (`BILL-YYYY-N`, Green Editor):** Jo aap **contractors / vendors** ko pay karte hain (Contractor Pricing Contract se price hota hai).
Dono bilkul ek jaisi screens, statuses aur workflows share karte hain — farq sirf party aur paison ki direction ka hai (aur dono ka difference aapki **margin** hoti hai).

---

### 1. Invoices & Bills Lists, Editor & Payment Settlement (Urdglish Guide)

#### A. Accessing & Invoices List (`Accounting > Invoices` / `Accounting > Bills`)
- **Columns:** `Invoice Number` (click karke editor kholein), `Financial Status` (list se hi dropdown se change ho sakta hai), `Client` / `Vendor`, `Company`, `Site`, `Invoice Date`, `Payment Terms`, `Due Date`, **`Overdue Status`** (`Due in X days` / `Due Today` / `Overdue 1–30, 31–60, 61–999 days` red / `Paid` green), aur **`Actions`** (`Payment Settlement` cash-register icon + `Delete`).
- **List Controls & Toolbar:** `New Invoice` / `New Bill`, `+ View`, per-column filters, rows (`100 / 250 / 500 / 1000`), `Show Summary`, `Export`, `Update Dates`, `Export to Excel`, `Send Email`, **`Check for auto-mergeable groups`**, **`Merge`** (kam az kam 2 select karein), `Clear Filters`, `Refresh Table`, `Manage Columns`.

![The Invoices list showing columns, Financial Status badges and Actions](./images/onboarding-guides/accounting-invoices-list.png)
*Figure 1 — The Invoices list.*

#### B. Invoice / Bill Editor
- `New Invoice` (ya existing number) par click karte hi neeche se editor slide up hota hai. Default status badges: **`open`**, **`Due Today`**, **`Not Sent`**, **`Not Exported`**.
- **Top Bar Actions:** `Export To PDF`, **`Save`** *(jab tak `Save` nahi dabate kuch save nahi hota)*, `Send Email` (`Not Sent` → `sent`), **`Export To QB`** (`Not Exported` → `exported`).
- **Header & Line Items:** Site select karne par client details aur address khud aa jate hain. Lines `+ New Line Item` (default qty `1`, price `$1.00`) se ya site ki reported services (`Check In/Out` + `Snow` depth ke saath) pull hoti hain. Neeche `Subtotal`, editable `Discount %`, aur `Grand Total` dikhta hai.

![The invoice editor showing status badges, top buttons and line items table](./images/onboarding-guides/accounting-invoice-editor.png)
*Figure 2 — The invoice editor.*

#### C. Financial Statuses & Payment Settlement Drawer
- **Financial Statuses:**
  - **Invoices:** `Open`, `Unbilled`, `Open/Unpaid`, `Partially Paid`, `Paid`
  - **Bills:** `Open/Unpaid`, `Unbilled`, `Partially Paid`, `Paid`
- **Recording a Payment (`Cash-Register` Icon):** Right drawer khulta hai jis mein **Status History** (har status change ki timestamps), **Items**, aur **Payments** (`+ Add`) hote hain.
  - **`Partial Payment` / `Full Payment`**, `Amount`, `Payment Method`, `Reference / Transaction ID`, `Notes` daal kar **`Save Payment`** karein — balance `0` hote hi status **`Paid`** ho jata hai.
  - **Note (`$0.00` Invoice):** Agar invoice total **`$0.00`** hai, toh `Add Payment` payment accept nahi karega (`"No balance remaining"` error aayega) — pehle lines price karein.

![The Payment Settlement drawer showing Status History, Items and Add Payment form](./images/onboarding-guides/accounting-payment-settlement.png)
*Figure 3 — The Payment Settlement drawer.*

---

### 2. Two Workflows: Scratch vs Service History Push

1. **Workflow 1 — Accounting Mein Scratch Se Banana:**
   - `Accounting → Invoices` (ya `Bills`) → `New Invoice` / `New Bill` → Site (& Vendor) select karein → Date & Payment Terms set karein → Reported services pull ya manual lines add karein → **`Save`** → PDF / Email / QuickBooks sync → **`Payment Settlement`** se payments record karein.
2. **Workflow 2 — Service History Se Review Karke Push Karna (Most Common):**
   - `Service History` kholein (**default today par khulta hai — date range widen karein**) → services verify karke **Approve** karein *(note: **service line delete nahi ho sakti**; agar galat ho toh **Reject** karke recreate karein)*.
   - Approved rows tick karke **Add to invoice** / **Add to bill** karein → Preview khulega jo site ke Pricing Contract se khud price karega, grouping method aur Payment Terms choose karne dega → Confirm karte hi Accounting mein priced & dated draft ban jayega.

---

### 3. How the System Actually Works (Cascades, Gates & Safeguards)

```mermaid
flowchart TD
    SH["Service History (Review & Approve; Wrong Line = Reject & Recreate)"] -->|"Add to Invoice / Bill"| RT{"Rate Found? (Pricing Contract / WO / Contractor Pay Rate)"}
    RT -->|"No Rate"| FAIL["Creation Fails (For $0 Service: Add $0.00 Row to Contract)"]
    RT -->|"Rate Found"| DRAFT["Invoice (Blue, INV-YYYY-N) / Bill (Green, BILL-YYYY-N)"]
    PT["Payment Terms Cascade: 1. Pricing Contract / WO -> 2. Client / Contractor Record -> 3. Account Default"] --> DRAFT
    DRAFT -->|"Must Click Save"| SAVED["Saved -> Export PDF / Email / Export To QB"]
    SAVED -->|"Send Email"| PDF{"Auto-PDF Builds & Delivery Confirmed?"}
    PDF -->|"PDF Fails"| NOSEND["Email NOT Sent (Wait 1 Min & Retry)"]
    PDF -->|"Delivered"| SNT["Badge Flips: Not Sent -> sent (Check Email Delivery Report for Bounces)"]
    SAVED -->|"Payment Settlement (+ Add)"| PAY["Partial / Full Payment -> Balance $0 = Paid"]
```

#### System Architecture & Rules:
1. **Payment Terms Resolution Priority:**
   - `Payment Terms` khud is order mein fill hoti hain: **1. Pricing Contract ya Work Order → 2. Client / Contractor record → 3. Account default**. Is se **`Due Date`** calculate hota hai (jab tak `Manual Due Date` check na ho).
2. **Seasonal / Monthly Installments Cutoff (`Jan 1, 2027`):**
   - Seasonal/monthly services Service History mein **`$0.00`** dikhati hain (no double billing).
   - Automatic fee invoices/bills sirf tab bante hain jab **`Account Settings > Accounting Settings > Automatic fee billing`** mein **`Create fee invoices and bills automatically`** ON ho (default OFF hota hai, aur **January 1, 2027 se pehle ki dated installments** automatically nahi bantin).
3. **Email Sending, Limits & Delivery Confirmation:**
   - Agar automatic PDF banne mein fail ho jaye, toh Sitefotos email send **nahi** karta (1 minute ruk kar dobara bhejein).
   - Attachments wale emails par **size limit** aur **recipient limit** hoti hai (limit cross hone par exact message aata hai).
   - **`Not Sent` → `sent`** badge sirf **delivery confirm** hone ke baad flip hota hai!
4. **Deletion Guard:**
   - Agar invoice ya bill par payment recorded ho (ya koi aur dependency ho), toh delete block ho jata hai — pehle blocker hatayein phir delete karein.

---

### 4. Practical Tips & Troubleshooting
- Subcontracted sites par invoice aur bill **same reported services** se banayein taake client charge aur contractor pay bilkul align rahein.
- **Email `Not Sent` dikha raha hai halanke `Send` dabaya tha?** `Reports > Email Delivery Report` mein bounces check karein, ya 1 min baad retry karein (agar PDF generation fail hui ho).
- **Email size/recipient limit hit hui?** Kam documents ya kam recipients ek baar mein bhejein.
- **Invoice/Bill delete nahi ho raha?** Error message padhein (e.g., recorded payment pehle remove karein).

---

## 16. Time Tracking
- **Article URL:** https://help.sitefotos.com/articles/time-tracking
- **Last Updated:** December 19, 2026

### Quick Summary (Asaan Lafzon Mein)
**Time Tracking** field ke raw clock-ins aur reported activities ko **hours worked**, **payroll owed**, aur har job ki **labor cost** mein badalta hai. Ek hi underlying data ko **4 views** mein dikhaya jata hai (aur chaaron top **Date range**, **`+ New Services`**, **`Clock-In/Out`**, aur **`+ View`** tabs share karte hain):
1. **Detail View** → *Activity by activity kya aur kahan hua?*
2. **Employee View** → *Har shakhs ke hours aur payroll kitna bana?*
3. **Services View** → *Labor cost ke muqable revenue (profitability) kya rahi?*
4. **Time Clock View** → *Har banda kab clock in / clock out hua aur session cost kya thi?*

---

### 1. The 4 Views & Settings (Urdglish Guide)

#### A. Detail View (Sab Se Granular Audit)
- Har activity ki ek alag row: `Employee`, `Status`, `Activity` / `Activity Time`, **`Gap`** (activities ke darmiyan idle time — unexplained downtime pakarne ke liye), **`Site Name` vs `Closest Site`** (reported site aur GPS-nearest site compare karne ke liye taake mismatch nazar aaye), `Zone`, `Form`, `Service`, `Client`, `Check-in / Check-out`.

![Time Tracking Detail View showing KPI cards and activity-by-activity table](./images/onboarding-guides/time-tracking-detail-view.png)
*Figure 1 — Time Tracking, Detail View.*

#### B. Employee View (Payroll Rollup)
- Har employee ki ek summary row. Top KPI cards: `Total Shifts`, `Active Workers` (jo abhi logged in hain), `Hours Logged`, aur **`Total Payroll`** (click karke breakdown dekhein).
- Columns: `Employee / Title`, `Reg. Hours / OT Hours / Total Hours`, `Break Hours`, `Shifts / Avg Hrs/Shift`, `Total Payroll`, `Services`, aur `Breakdown`.

![Time Tracking Employee View showing KPI cards and per-employee payroll table](./images/onboarding-guides/time-tracking-employee-view.png)
*Figure 2 — Time Tracking, Employee View.*

![Employee View with Total Payroll breakdown open showing Trade, Service Type and Equipment rate resolution](./images/onboarding-guides/time-tracking-payroll-breakdown.png)

#### C. Services View (Profitability: Revenue vs Labor Cost)
- Labor cost ko us se aane wale revenue se compare karta hai.
- Top KPI cards: `Services Reported`, `Total Revenue`, aur **`Total Labor Cost`** (default **`Gross Payroll × 1.20`** burden multiplier — jo aap Time Tracking Settings mein adjust kar sakte hain).
- Columns: `Service # / Service / Trade`, `Status / Serviced`, `Site / Employee`, `Revenue`, `Hours / Labor Cost`.

![Time Tracking Services View showing Services Reported, Total Revenue and Total Labor Cost](./images/onboarding-guides/time-tracking-services-view.png)

#### D. Time Clock View (Punch-Clock Ledger)
- Har clock-in session ki ek row. Top KPI cards: `Clock-In Sessions`, `Active Workers`, `Hours Logged`, `Overtime Hours`, **`Missed Clock-Outs`**, `Total Revenue`, aur `Total Labor Cost`.
- Columns: `Employee / Title / Status`, `Clocked In / Clocked Out`, `Reg. Hours / OT Hours / Total Hours`, `Reg. Cost / OT Cost / Gross Payroll`.
> **Warning (`Missed Clock-Outs`):** Agar koi clock-out miss ho jaye toh hours aur payroll inflate ho jate hain! Period approve karne se pehle **`Clock-In/Out`** button se us session ko theek karein.

![Time Clock View showing Clock In and Clock Out rows with hours and costs](./images/onboarding-guides/time-tracking-time-clock-view.png)

#### E. Time Tracking Settings (Right Toolbar Gear Icon)
- Toolbar ke right side par **gear/engine icon** par click karke settings kholein:
  - **Overtime rules:** Daily ya Weekly thresholds (e.g., `40` hrs), Double Time, aur multipliers (`1.50`, `2`).
  - **Payroll periods:** Pay-period cadence jo totals, approvals aur date ranges frame karta hai.
  - **Burden assumption:** Labor-burden multiplier (e.g., **`1.20`** jo Services View mein gross payroll ko true labor cost mein badalta hai).

![Arrow pointing to the gear icon for Time Tracking Settings on the right toolbar](./images/onboarding-guides/time-tracking-settings-icon.png)

![Time Tracking Settings modal showing Overtime Rules and Pay Rates](./images/onboarding-guides/time-tracking-settings-modal.png)

---

### 2. How the System Actually Works (Single Ledger, Atomic Edits & Pay-Period Flow)

```mermaid
flowchart TD
    RAW["Underlying Events: Clock-Ins + Clock-Outs + Reported Services"] --> SET["Time Tracking Settings (OT Rules, Payroll Periods, Burden Multiplier e.g. 1.20x)"]
    SET --> V1["1. Detail View: Audit Gaps & Site vs Closest Site"]
    V1 --> V4["2. Time Clock View: Fix Missed Clock-Outs via Clock-In/Out"]
    V4 --> V3["3. Services View: Compare Revenue vs Loaded Labor Cost (Gross * Burden)"]
    V3 --> V2["4. Employee View: Inspect Total Payroll Breakdown & Approve Period"]
    EDIT["Edit Check-In / Check-Out / Activity Time"] -->|"Atomic + Non-Overlapping Check"| OVL{"Do Times Overlap?"}
    OVL -->|"Yes"| REJ["Save Rejected -> Old Values Restored"]
    OVL -->|"No"| SAV["All Edited Times Save Together"]
```

#### System Architecture & Rules:
1. **Atomic Non-Overlapping Time Validation:**
   - Check-in, check-out, ya activity times par kiye gaye edits **ek saath save hote hain ya bilkul nahi** (`save together or not at all`). Agar times overlap kar rahi hon toh save reject ho jata hai aur purani values wapas aa jati hain.
2. **Pay-Period Closing Sequence (Left-to-Right Audit):**
   - Best flow: **Detail View** (anomalies/gaps/site mismatches) → **Time Clock View** (`Missed Clock-Outs` close karein) → **Services View** (profitability check) → **Employee View** (payroll breakdown verify & approve).
3. **Loaded Labor Cost Formula:**
   - Services View mein **`Total Labor Cost = Gross Payroll × Burden Multiplier`** (default `1.20`, jo Settings se change ho sakta hai).

---

### 3. Practical Tips & Troubleshooting
- **Check-in / check-out edit save nahi hui?** Old values isliye wapas aayin kyunki times **overlap** ho rahi thin — pehle overlap khatam karein, phir save karein.
- **Hours bohot zyada lag rahe hain?** **Time Clock View** par **`Missed Clock-Outs`** check karein aur **`Clock-In/Out`** button se session close karein.
- Pay period close karte waqt hamesha **Detail → Time Clock → Services → Employee View** order follow karein.

---

## 17. Reports
- **Article URL:** https://help.sitefotos.com/articles/reports
- **Last Updated:** December 19, 2026

### Quick Summary (Asaan Lafzon Mein)
**Reports** module (**Report Generator**) poore Sitefotos ke data ko ready-made, exportable reports mein badalta hai. Aap bas **Select Report** dropdown se report choose karein, **Start Date** aur **End Date** lagayein, aur **Go** click karein — chahe live storm monitoring ho, payroll ho, photo audits hon, ya billing.

![The Report Generator showing Select Report, Start Date, End Date and Go button](./images/onboarding-guides/reports-generator-overview.png)
*Figure 1 — The Report Generator.*

---

### 1. Report Generator & Complete Catalog (Urdglish Guide)

#### A. Report Generate Karne Ke 4 Steps
1. Left navigation menu mein **`Reports`** click karein.
2. **`Select Report`** dropdown khol kar apni report choose karein.
3. **`Start Date`** aur **`End Date`** set karein.
4. **`Go`** click karein — report screen par render ho jayegi aur export ho sakegi.

#### B. Complete Report Catalog (5 Categories)

1. **Services & Activity:**
   - **Basic Services Completion Report:** Kya complete hua.
   - **Basic Services with Details:** Completions full details ke saath.
   - **Service Details and Workers:** Services aur unhein karne wale workers.
   - **Site Activity Report / Site Session Services Report:** Site aur service session ke hisab se activity.
   - **Sites with no Activity:** Aisi properties jahan kuch report nahi hua (**coverage gaps**).
   - **Work Order Service Verification Report:** Work orders ke against reported services.
   - **Worker Activity Report:** Per-worker activity.
   - **Time Spent on Sites / Time Spent on Services (By Sites):** Site par lagaya gaya time (overall aur per service).

2. **Payroll & Time:**
   - **Employee Payroll Summary Report:** Per-employee payroll totals.
   - **Employee Service Report:** Per-employee services.
   - **Employee Timesheet (ClockIn/Out):** Clock-in/out timesheets.
   - **Currently clocked in workers report:** Abhi is waqt kaun-kaun clock in hai.
   - **CheckIn without CheckOut:** Missing check-outs reconcile karne ke liye.
   - **Time Spent on Services (By Sites) / Time Spent on Sites:** Labor hours kahan lagay.

3. **Forms & Photos:**
   - **Forms Report / Form to Table:** Form submissions + tabular spreadsheet export.
   - **Forms not submitted report:** Expected forms jo complete nahi hue.
   - **Photos Report / Photo Count by Site / Untagged Photos Report:** Photo coverage aur gaps.
   - **Email Delivery Report:** Form, invoice aur bill emails ka delivery status — aur agar koi bounce hua ho toh uska **exact Bounce Reason**.

![Email Delivery Report showing Status and Bounce Reason columns](./images/onboarding-guides/reports-email-delivery-bounce.png)

4. **Pricing & Billing:**
   - **Pricing Report Client Batch:** Clients ko kya bill karna hai.
   - **Pricing Report Contractor Batch:** Contractors ko kya pay karna hai.
   - **Material Usage (By Sites):** Har site par kitne consumables/materials use hue.
   - **Map Takeoffs Report:** Map Builder se measured takeoffs.

5. **Snow & Weather:**
   - **Snow Events Report:** Storm event ke hisab se services.
   - **Snow Forecast:** Forecast data.
   - **Snow Observations Service Status:** Observed snowfall ke against reported services.
   - **SCC2 Storm Reports (Excel):** Snow Command Center 2 storm reports Excel spreadsheet ke taur par.

---

### 2. How the System Actually Works (Unified Query Window & Operational Shortcuts)

```mermaid
flowchart TD
    INP["Reports -> Select Report + Start Date + End Date -> Go"] -->|"All Queries Bounded by Date Range"| CAT{"Which Operational Question?"}
    CAT -->|"Live Event Monitoring"| LIV["Currently Clocked In Workers + Sites With No Activity"]
    CAT -->|"Payroll & Time Audit"| PAY["Employee Payroll Summary + Timesheet + CheckIn Without CheckOut"]
    CAT -->|"Billing & Margin"| BIL["Pricing Report Client Batch + Pricing Report Contractor Batch"]
    CAT -->|"Email Didn't Arrive?"| EML["Email Delivery Report (Delivered vs Bounce Reason)"]
    CAT -->|"Snow / Weather"| SNW["Snow Events + Snow Observations + SCC2 Storm Reports (Excel)"]
```

#### System Rules:
1. **Strict Date-Range Bounding:**
   - Har report aapke set kiye hue `Start Date` aur `End Date` ke andar hi data query karti hai. Agar report khaali (empty) dikhe, toh zaroori nahi data missing ho — ho sakta hai us date window mein koi activity na hui ho (date range widen karke check karein).
2. **Unified Email Audit (`Email Delivery Report`):**
   - Sirf forms hi nahi, **form, invoice aur bill emails** teeno ka delivery status aur bounce reason **`Email Delivery Report`** mein aata hai.

---

### 3. Practical Tips (Kaam Ki Baatein)
- **Live Storm / Event Ke Dauran:** **`Currently clocked in workers report`** (kaun abhi kaam kar raha hai) aur **`Sites with no Activity`** (kahan coverage baaki hai) sab se zyada kaam aati hain.
- **Billing Time Par:** **`Pricing Report Client Batch`** aur **`Pricing Report Contractor Batch`** chalayein.
- **Email Missing Ho Toh:** Sab se pehle **`Email Delivery Report`** run karein taake pata chale deliver hui ya bounce hui (aur kyun).
- **Empty Report Dikhe:** Sab se pehle date range barha kar check karein.

---

## 18. Livemap: Keep Up With your Field Team
- **Article URL:** https://help.sitefotos.com/articles/live-map
- **Last Updated:** December 19, 2026

### Quick Summary (Asaan Lafzon Mein)
**Livemap** Sitefotos ka real-time operations map hai jahan har site ek **colored pin** ke taur par dikhti hai — aur pin ka color batata hai ke aapke **selected time window** ke andar us site par kaam report hua hai ya nahi. Iske ilawa aap kisi bhi pin se seedha site profile khol sakte hain, overlays (weather, vehicles, field users) dekh sakte hain, ya **Web Form** se service log kar sakte hain.

![The Live Map screen showing colored site pins, top toolbar and status legend](./images/onboarding-guides/livemap-overview-pins.jpg)
*Figure 1 — The Live Map screen.*

---

### 1. Urdglish Guide (Screen Areas, Pin Colors, Toolbar & Web Form)

#### A. Screen Ke 4 Main Hissay
1. **Top Toolbar:** `Select Site`, `Trade: All`, `Auto-refresh` (timer icon), `Layers`, `Forms`, `Routes`, `Time window` (`Past 30 Minutes` se `Past Week` tak), `Filters` (+ Presets), `Force Refresh`, aur `Help (?)`.
2. **The Map:** Har site ki colored pin (zoom out hone par pins **cluster** hoti hain; lower-left `+/-` se zoom karein).
3. **Status Legend (Lower-Right):** Live count ke saath 3 pin statuses:
   - **Red (`No Activity`):** Selected time window mein koi service report nahi hui (attention zaroori hai).
   - **Green (`Activity`):** Service report hui aur in progress / recently logged hai.
   - **Blue (`Completed`):** Selected time window mein completed service record ho chuki hai.
4. **Basemap Toggle (Lower-Left):** `Street` aur `Satellite` view switch karein.

> **Important Rule (`Pin Colors`):** Pin colors hamesha toolbar ke **Time Window** ke mutabiq calculate hoti hain! Overnight snow check karne ke liye `Past 6 Hours`, aur weekly landscaping check karne ke liye `Past Week` lagayein.

#### B. Toolbar Controls, Filters & Layers
- **`Select Site`:** Site Name, Address, City, State, ya Client se search karke seedha us site par jump karein.
- **`Trade`:** Agar kuch sites missing lagein toh check karein ke `Trade` kisi ek trade par filtered toh nahi — sab dekhne ke liye **`All`** par set karein.
- **`Routes`:** Named routes (category, status, color ke saath) display karein aur **`Show only selected routes`** se isolate karein.
- **`Filters` & Presets:** `State`, `Zone`, `Client`, `Contractor`, `Form(s)`, `Contract Type`, `Internal Manager`, aur `Internal Manager Secondary` combine karke **`Save`** se **Preset** banayein.
- **`Layers` Overlays:**
  - `Snow Forecast 24 / 48 / 72 Hours` (agle 1–3 din ki predicted snowfall)
  - `Snow Observations` (recorded snow-depth heatmap: `1-2`, `2-3`, up to `10+ inches`)
  - `Field Users` (staff ki current location)
  - `Vehicles` (**connected Fleet API** hone par hi dikhti hain!)
  - `Traffic Cameras` (qareebi road conditions ke liye)

#### C. Site Panel & Web Form Se Service Report Karna
- Kisi pin par click karne par right side par **site panel** khulta hai (`Info (i)` icon = naye tab mein full profile; `Web Form` clipboard icon = service report karna; `Site info` = address/phone/notes; `Contractor` = 2nd/3rd contacts samet; activity feed par **share icon** bhi hota hai).
- **Web Form (Secondary Reporting Option):** Normally crew mobile app se submit karti hai; jab woh bhool jayein ya fail ho jayein toh admin **`Web Form`** se submit karta hai:
  1. Pin click karein → panel header mein **`Web Form` (clipboard)** icon click karein.
  2. **Form** select karein → fields fill karein (required fields ke bina submit nahi hoga).
  3. **Contact** choose karein (`Employee` ya `Contractor` tab switch karke sahi banda tick karein).
  4. **Check-in / Check-out** ya submission time set karke **`Submit`** click karein → **pin status turant real-time mein update ho jata hai!**

![Clicking a pin opens the site panel on the right with recent activity](./images/onboarding-guides/livemap-site-panel-layers.jpg)
*Figure 2 — Site panel on the right showing activity.*

![The Web Form for a site showing contact, check-in/out times and service checkboxes](./images/onboarding-guides/livemap-web-form.jpg)
*Figure 3 — The Web Form for a site.*

---

### 2. How the System Actually Works (Time-Window Evaluation & Real-Time Pin State)

```mermaid
flowchart TD
    TB["Toolbar: Time Window (30m - 1 Week) + Trade + Filters / Routes"] -->|"Re-Evaluates Every Site"| PIN{"Activity Inside Selected Window?"}
    PIN -->|"None"| RED["Red Pin: No Activity"]
    PIN -->|"In Progress / Recently Logged"| GRN["Green Pin: Activity"]
    PIN -->|"Completed Service Recorded"| BLU["Blue Pin: Completed"]
    RED -->|"Crew Forgot? Admin Uses Pin -> Web Form -> Submit"| LOG["Records Service + Immediately Updates Pin Status"]
    API["Connected Fleet API (API Integrations)"] -->|"Feeds"| VEH["Vehicles Layer on Livemap"]
    NOAPI["No Fleet API Connected"] -.->|"Shows Empty"| VEH
```

#### System Architecture & Rules:
1. **Sliding Time-Window Evaluation:**
   - Pin colors fixed/permanent nahi hotin — yeh dynamically aapke chosen **Time Window** (`Past 30 Minutes` se `Past Week`) ke andar mojood service statuses par compute hoti hain.
2. **Fleet API Dependency for `Vehicles` Layer:**
   - `Vehicles` layer sirf tab data dikhati hai jab **`API Integrations`** mein koi GPS/telematics provider connected ho; bina connection ke koi vehicle appear nahi hoti.
3. **Real-Time Web Form Sync:**
   - Livemap ke Web Form se service submit hote hi woh service ledger mein record hoti hai aur site pin ka status + lower-right legend count immediately update hota hai.

---

### 3. Practical Tips & Quick Workflows
- **Active Snow Event Monitor Karna:** **`Auto-refresh`** ON karein → Time window `Past 6 Hours` ya `Past 12 Hours` rakhein → `Trade` = `Snow removal` → `Snow Observations` / `Snow Forecast` layers ON karein → Red pins par focus karein.
- **Ek Client Ki Coverage Check Karna:** `Filters` mein `Client` (+ `State` / `Contractor`) laga kar **Preset** save karein aur Red pins scan karein.
- **Sites Missing Lag Rahi Hain?** Toolbar mein **`Trade`** ko **`All`** par set karein (kisi single trade par filter ho sakta hai).

---

## 19. Routes
- **Article URL:** https://help.sitefotos.com/articles/routes
- **Last Updated:** December 19, 2026

### Quick Summary (Asaan Lafzon Mein)
Sitefotos mein **Route** sites ki ek **ordered ya unordered** list hoti hai taake crew ek single run mein service kar sake (mostly snow removal aur recurring services ke liye). Saath hi active routes yeh bhi control karti hain ke kisi contact ko app mein **kaunsi sites dikhein** — taake har bande ki work list saaf rahe aur confusion na ho.

![The Routes list showing New Route button, status tabs and routes table](./images/onboarding-guides/routes-list.png)
*Figure 1 — The Routes list.*

---

### 1. Urdglish Guide (Routes List, Editor, Stops & Assignments)

#### A. Routes List (`Routes` in Left Menu)
- **Columns:** `Route Name` (click karke editor kholein), `Category` (e.g., `Snow Route`), `Sites`, `Contacts` (naam, `...and others`, ya `Everyone`), `Order` (`Ordered` / Unordered), `Status` (`Active` green / `Inactive` orange).
- **Controls:** **`New Route`**, `All / Active / Inactive` tabs, `+ View`, column filters/sorting, refresh & column/grid settings.

#### B. Route Editor (3 Working Areas)
1. **Left Panel — Site Picker & Satellite Map:**
   - `Sites` table (`Site`, `Address`, `State`, `Add to Route` **`+`** button), **`+ All Sites`** toggle, filters aur pagination (`100 / 250 / 500 / 1000`).
   - Neeche **Satellite Map:** **Green pins = Routed Site(s)**, **Red pins = Unrouted Site(s)** — geography sanity-check karne ke liye ke kahin door ki koi site ghalti se add toh nahi hui.
2. **Top Filter Bar:**
   - `Route Name` / `Select Route` (list par wapas gaye bina doosri route par switch karne ke liye), `States`, `Zone`, `Trades`.
3. **Right Panel — Route Settings & Stop List:**
   - `Color dot` (map/legend color), `Route Name`, `Route Category` (e.g., `Snow Route`), **`Ordered` toggle** (`ON` = fixed `1, 2, 3...` sequence; `OFF` = unordered group), **`Active` toggle** (`ON` = Active; `OFF` = Inactive, orange badge), `Route is assigned to`, `Delete`, **`Save`**.
   - **Stop Cards:** Har site ek numbered card hoti hai — left drag handle se **reorder** (khud renumber ho jati hain) aur right red minus se **remove** karein.

![The route editor showing site picker and map on left, filters on top, and settings and numbered stops on right](./images/onboarding-guides/routes-editor.png)
*Figure 2 — The route editor for Route Test Scoop.*

#### C. Nayi Route Banana & Existing Edit Karna
- **`New Route`** click karne par nayi route shuru mein **inactive aur unassigned** hoti hai:
  1. `Route Name` aur `Route Category` likhein.
  2. Color set karein, **`Ordered`** aur **`Active`** toggles check karein.
  3. **`Route is assigned to`** select karein.
  4. Left list mein har site ke saamne **`+`** click karke stops add karein (agar `Ordered` ON hai toh drag handle se drive order mein lagayein).
  5. **`Save`** click karein.
> **Important Rule:** Jab tak aap **`Save`** nahi dabate, editor mein ki gayi **koi bhi cheez store nahi hoti**! Page chhorne ya reload karne par saari changes discard ho jati hain.

#### D. Logon Ko Route Assign Karna (`Route is assigned to`)
1. Assignment dropdown click karein → people picker khulega (`First Name`, `Last Name`, `Type: Employee / Contractor`, `Company`).
2. Required logon ko tick karein (ya select-all se sab select karein toh `"Everyone"` dikhta hai) → **`Select`** → route par **`Save`** karein.

![The Route is assigned to people picker showing Employee and Contractor rows](./images/onboarding-guides/routes-assigned-people-picker.png)
*Figure 3 — The "Route is assigned to" people picker.*

---

### 2. How the System Actually Works (Contractor Boundary & App Site Filtering)

```mermaid
flowchart TD
    CRT["New Route (Starts Inactive + Unassigned)"] -->|"Add Sites (+) + Toggle Ordered/Active + Assign People"| SAV{"Clicked Save?"}
    SAV -->|"No (Leave / Reload)"| DISC["All Changes Discarded"]
    SAV -->|"Yes"| ACT{"Active = ON?"}
    ACT -->|"No"| INACT["Flagged Orange (Inactive) in List Without Deleting"]
    ACT -->|"Yes"| PERM{"Who Is Assigned?"}
    PERM -->|"Contractor Using Your Company ID"| VIS["Route Available to Contractor"]
    PERM -->|"Contractor With Own Sitefotos Account"| OWN["Must Build Routes Inside Their Own Account"]
    PERM -->|"Employee"| EMP{"Default Site List Unchecked on Employee Card?"}
    EMP -->|"Yes"| ONLY["Employee Sees ONLY This Route in Mobile App"]
    EMP -->|"No"| BOTH["Route Available Alongside Default Site List"]
```

#### System Architecture & Rules:
1. **Explicit Save Persistence:**
   - Editor mein ki gayi changes tab tak store nahi hotin jab tak **`Save`** press na ho — reload ya navigate away karne par saare added sites, reorders aur toggle changes discard ho jate hain.
2. **Contractor Account Boundary:**
   - Aap sirf us contractor ko route assign kar sakte hain jo **aapke Company ID** se sign in karta hai. Jis contractor ka **apna khud ka Sitefotos account** hai, woh routes apne account mein set karta hai.
3. **Exclusive Route Visibility (`Default Site List`):**
   - Route assign karna route ko available banata hai; agar aap chahte hain ke employee mobile app mein **sirf apni assigned route ki sites** dekhe (saari default sites nahi), toh uske employee card par **`Default Site List`** uncheck karein (*Limit Which Sites an Employee Can See*).
4. **Drive Times & Quickest Order:**
   - Editor map stops ke beech road route aur drive times show karta hai aur stops ko quickest order mein sequence kar sakta hai (*Routes: Plan a Route with Drive Times*).

---

### 3. Practical Tips (Kaam Ki Baatein)
- Lambi site list mein `+` dhoondne se pehle top bar ke **`States`**, **`Zone`**, aur **`Trades`** filters se list chhoti karein.
- Agar sequence zaroori nahi (sirf sites ka group banana hai), toh **`Ordered`** toggle **OFF** rakhein taake crew galat drive order na samjhe.
- Season khatam hone par route delete karne ki bajaye **`Active` toggle OFF** kar dein taake agle season dobara use kar sakein.
- Har route ko alag **color** dein taake map par overlapping routes asani se pehchani jayein.

---

## 20. Employees: Roles & Permissions
- **Article URL:** https://help.sitefotos.com/articles/employees-roles-permissions
- **Last Updated:** December 19, 2026

### Quick Summary (Asaan Lafzon Mein)
Sitefotos mein website access **3 jagah** se manage hoti hai:
1. **`Settings > Roles`:** Reusable **permission templates** (`Admin`, `Manager`, `Viewer`, ya custom roles) — har module mein kaun kya dekh aur kar sakta hai.
2. **`Settings > Permissions`:** **Actual web login users** ki list, unke passwords, landing page, role, aur site restriction.
3. **`CRM > Employees`:** People records (jahan se web access, bulk `Assign Role`, `Web Accounts` view aur mobile app settings manage hoti hain).
*(Note: Sirf **main account holder** hi **`Settings`** open kar sakta hai.)*

---

### 1. Urdglish Guide (`Settings > Roles` & `Settings > Permissions`)

#### A. `Settings > Roles` (Permission Templates)
1. Top-right **avatar** → **`Settings`** → **`ROLES`** tab.
2. Dropdown se role choose karein (`Admin`, `Manager`, `Viewer`, ya custom) — ya naya role banane ke liye **`+`** click karein, naam dein, modules mein **`Visible`** + specific action checkboxes tick karein, aur **`Save`** karein.
   - *Example:* **`Viewer`** mein aksar sirf `Visible` boxes tick hoti hain (read-only); **`Admin`** mein sab tick hota hai.
3. **Important Module Permissions:**
   - **Map Builder:** `Add/Edit/Delete Account Layer(s)` sirf **Layer Manager** mein bani custom layers par lagta hai; **default layers koi bhi role edit nahi kar sakta**.
   - **Employees:** **`Add/Assign Roles`** control karta hai ke woh role doosron ko roles de sakta hai ya nahi — dhyan se dein!
   - **Service History:** Bohot granular permissions hain — `Add/Edit/Approve/Reject`, **`Approve Rejected Service`**, **`Reject Approved Service`**, **`Lock Service`**, **`Unlock Service`**, `Quickbooks Invoice/Bill`, `Send Postdated Email to Contractor`, **`Web Form Service Backdate Limit (days)`**, **`Client Pricing Visible`**, **`Contractor Pricing Visible`**, **`Margin $ / % Visible`**.
   - **Contractor Compliance:** `Add`, `Edit`, `Delete`, **`View W9 Document`**.
   - **Visible (Access Only):** `Report Generator / Snow Estimator`, `Proposals`, `Worker History / Snow Command Center`.

![The Roles editor showing Admin role selected and per-module permissions grid](./images/onboarding-guides/roles-editor-grid.png)

#### B. `Settings > Permissions` (Web Login Users)
1. Top-right **avatar** → **`Settings`** → **`PERMISSIONS`** tab.
2. Table mein `Name`, `Email`, `Role`, aur **`Actions`**:
   - **Edit (pencil):** `Default Page`, `User Role`, aur `Restrict user to assigned sites` change karein.
   - **Change Password (key):** User ke liye naya password set karein.
   - **Delete (trash):** User ka **web login hatayein** *(Employee record phir bhi bacha rehta hai!)*.

![Settings Permissions tab showing the list of web-account users with Role and Actions](./images/onboarding-guides/permissions-users-list.png)

3. **Naya Web Login User Add Karna (`+` button):**
   - **Select Employee:** Existing employee pick karein ya `+` se naya employee banayein.
   - **User Password:** Strong password khud generate hota hai — secure channel se share karein.
   - **Select default page:** Login ke baad landing screen (e.g., `Photos`, `Sites`).
   - **Select User Role:** `Settings > Roles` se role select karein.
   - **`Restrict user to assigned sites`:** Tick karne par user **sirf apni assigned sites** dekh sakta hai.
   - **`Save`** click karein.

![The Add User dialog showing Employee, generated Password, Default Page, Role and Restrict user to assigned sites](./images/onboarding-guides/permissions-add-user-dialog.png)

#### C. Roles vs Permissions — Kahan Kya Karein?
| Kaam | Kahan Jayein |
| :--- | :--- |
| User type kya dekh/kar sakta hai define karna | `Settings > Roles` |
| Kisi ek shakhs ko web login dena | `Settings > Permissions > Add User` (ya Employee record → `Website Login Permissions`) |
| Password change karna | `Settings > Permissions` (key icon) |
| Role ya landing page badalna | `Settings > Permissions` (pencil) ya Employee record |
| Kisi ka website login band karna | `Settings > Permissions` (trash icon — employee record reh jata hai) |
| Kai logon ko ek saath same role/login dena | `CRM > Employees` → tick karein → **`Assign Role`** |

---

### 2. How the System Actually Works (RBAC + Site Restriction Logic)

```mermaid
flowchart TD
    HOL["Main Account Holder -> Settings"] --> ROL["Settings > Roles (Reusable Templates: Visible + Granular Actions)"]
    ROL -->|"Feeds Role List"| PRM["Settings > Permissions (User Logins, Passwords, Default Page)"]
    EMP["CRM > Employees (Person Records + Mobile App Settings + Bulk Assign Role)"] -->|"Links Employee"| PRM
    PRM --> RST{"Restrict User to Assigned Sites Ticked?"}
    RST -->|"No"| ALLS["Sees All Sites (Governed by Role)"]
    RST -->|"Yes"| MGR{"Is Employee Set as Manager 1, 2, or 3 on Site?"}
    MGR -->|"Yes"| SEES["Sees ONLY Those Sites"]
    MGR -->|"No Site Lists Them"| ZERO["Sees ZERO Sites!"]
```

#### System Architecture & Rules:
1. **Strict `Restrict user to assigned sites` Resolution (`Internal Manager 1–3`):**
   - Ek site sirf tab "assigned" count hoti hai jab employee us site ke detail page par **3 Internal Managers mein se ek** ke taur par set ho!
   - Agar `Restrict user to assigned sites` ticked ho aur kisi bhi site par woh employee Internal Manager na ho, toh user ko **ek bhi site nahi dikhegi**!
2. **Decoupled Web Login vs Employee Record:**
   - `Settings > Permissions` se user delete karne par sirf uska **web login** remove hota hai — `CRM > Employees` mein uska **employee record safe rehta hai** (mobile app ya history records ke liye).
3. **End-to-End New Team Member Onboarding (6 Steps):**
   1. `Settings > Roles` mein sahi role verify/create karein →
   2. `CRM > Employees > + New Employee` (name, email, title, branch, mobile, routes, pay rates) →
   3. Web access grant karein (employee record par `Website Login Permissions` ya `Settings > Permissions > + Add User`) →
   4. Mobile app settings set karein (`Track time with the app`, `Crew Leader`, `Camera tab`/`New Site Creation`) →
   5. Credentials securely share karein →
   6. `CRM > Employees` ke **`Web Accounts`** view aur `Settings > Permissions` mein verify karein.

---

### 3. Practical Tips (Kaam Ki Baatein)
- **`Add/Assign Roles`** permission sirf trusted admins ko dein kyunki yeh doosron ko roles grant karne ki power deti hai.
- Jab kisi restricted user ko koi site nahi dikh rahi ho, toh check karein ke site detail page par woh **Internal Manager (1–3)** mein added hai ya nahi (Bulk Actions se ek saath add kar sakte hain!).
- Kai employees ko ek saath login aur role dene ke liye `Settings > Permissions` mein ek-ek karne ki bajaye `CRM > Employees` par **`Assign Role`** use karein.

---

## 21. Employees: Setup
- **Source:** [Employees: Setup](https://help.sitefotos.com/articles/employees-setup)
- **Last Updated:** December 19, 2026

### Quick Summary (Urdglish)
Sitefotos mein aap apni internal team ko **`CRM > Employees`** se manage karte hain, lekin yaad rakhein ke sirf Employee record banane se kisi ko website ka login nahi milta! Team management 3 connected areas mein chalta hai: pehle **`Settings > Roles`** mein permission templates banayein, phir **`CRM > Employees`** mein employee ka profile, mobile app settings, routes aur pay rates set karein, aur jab website access deni ho toh **`User Role`** assign karein (ya **`Settings > Permissions`** se manage karein). **Contractors yahan setup nahi hote** — unke liye alag Contractor workflow hota hai (internal contractors aapki Company ID se sign in karte hain, aur external apni Company ID se).

---

### 1. Step-by-Step Guide (Urdglish mein)

#### A. Employees Page Tak Jaana aur List Samajhna
1. Left sidebar mein **`CRM`** click karke expand karein aur **`Employees`** par click karein (direct URL `/#/contacts/employee` par end hota hai).
2. Table mein sortable aur filterable columns hote hain: **`First Name`**, **`Last Name`**, **`Email`**, **`Mobile`**, **`Title`**, **`Branch`**, **`Notes`**, aur **`Actions`**. Har header ke neeche filter box hota hai aur header par click karke sort kar sakte hain.

![The Employees list under CRM > Employees](./images/onboarding-guides/employees-setup-list.png)

3. **Saved Views (Table ke upar tabs):**
   - **`All`**: Saare employee records dikhata hai.
   - **`Web Accounts`**: Sirf woh employees dikhata hai jinke paas **website login** hai — ek nazar mein pata chal jata hai kaun web app mein sign in kar sakta hai.
   - **`+ View`** (`+` button): Apna custom saved view banayein (apni column layout, filters aur sort order ke saath). View tab ke `⋮` / menu se rename, set as default, ya delete kar sakte hain.
4. **Top-Right Toolbar Buttons:**
   - **`Import from Sheet`**: Excel/spreadsheet se bulk mein poori team add ya update karein.
   - **`Clear Filters`**: Saare active column filters hata kar poori list wapas dikhata hai.
   - **`Refresh Table`**: Latest data reload karta hai.
   - **`Manage Columns`**: Columns ko show, hide ya reorder karein.
   - **`Export to Excel`**: Current view ko Excel file mein download karein.
5. **Per-Row Actions (Har employee row ke aage):**
   - **Reminders (Calendar icon):** **`Reminders for [employee]`** modal kholta hai jahan **`+ Add Reminder`** se follow-up reminders add kiye jaate hain (**Type**, **Status**, **Due Date**, **Due Threshold**, aur **Notify** settings ke saath).
   - **Delete (Trash icon):** Employee record delete karta hai. **Note:** Aap apna khud ka logged-in record delete nahi kar sakte, isliye aapki apni row par trash icon show nahi hota.

![Reminders modal for an employee](./images/onboarding-guides/employees-setup-reminders.png)

---

#### B. Naya Employee Banana (`+ New Employee`)
Top par **`+ New Employee`** button click karein. Save karne ke liye sirf **3 cheezein** zaroori hain: **`First Name`**, **`Last Name`**, aur **`Email`** — baaki sab aap baad mein bhi bhar sakte hain.

![New Employee record form showing Profile, Mobile App Settings, Website Login Permissions, Routes, Activity, and Pay Rates](./images/onboarding-guides/employees-setup-record.png)

1. **Profile Section:**
   - **`Photo`**: Optional profile photo (`Remove` se existing record ki photo hata sakte hain).
   - **`First Name` / `Last Name`**: Zaroori fields.
   - **`Company`**: Aapki company par default hota hai.
   - **`Title`** aur **`Mobile`**: Job designation (e.g., Onboarding Specialist) aur phone number.
   - **`Branch`**: Employee kis branch se hai (saath wale **pencil icon** se branches ki list manage karein).
   - **`Email`**: Communication ke liye aur **important:** agar web access denge toh yahi **login email** banega.
   - **`Address 1 / 2`, `Country`, `State/Province`, `City`, `Zip`**: Mailing/location details.
   - **`Contact Notes`**: Free-text notes.
   - **`Labels`**: Grouping/filtering tags (default `"Employee"` hota hai; pencil icon se list manage hoti hai).
   - **`Reports To`**: Employee ko unke manager se link karta hai.

2. **Mobile App Settings Section:**
   - **`Track time with the app`**: Tick karne par is employee ka time app ke zariye track hota hai. Jaise hi isko tick karte hain, neeche **`Crew Leader`** checkbox khul jata hai taake aap use crew lead bana sakein.
   - **`New Site Creation in the App`**:
     - `Default (Use Account Setting)` *(recommended)* — account-wide App Settings ko follow karega.
     - `Allow` — account setting block kare tab bhi yeh banda nayi site bana sakega.
     - `Prevent` — account allow kare tab bhi is bande ko nayi site banane se rokega.
   - **`Camera tab visibility in the app`**:
     - `Default (Use Account Setting)` — global setting follow karega.
     - `Show` — Camera tab dikhayega.
     - `Hide` — Camera tab chhupayega (lekin employee phir bhi **form ke andar** camera use karke photos le sakega).

3. **Website Login Permissions Section:**
   - **`User Role`**: **`Settings > Roles`** se bana hua permission template chunein. **Agar blank chhod dein**, toh employee ka **koi website login nahi banega**.
   - **`Default Page`**: Website par login karne ke baad user sabse pehle kaunsi screen dekhega (jaise Photos, Sites).

4. **Other Record Sections (Neeche wale cards):**
   - **`Files / Docs`**: **`Upload File`** se certifications, agreements waghera attach karein (**yeh section record save karne ke baad show hota hai**).
   - **`Routes`**: Employee ko routes assign karein (`Route Name`, `Category`, `Assigned` grid se).
     - Agar **`Default Site List`** ticked hai: employee ko apni assigned routes **plus** 30 miles ke andar aapki doosri sites wala **`Sites`** tab bhi dikhega.
     - Agar **`Default Site List`** unticked hai: sirf unki assigned routes dikhengi.
   - **`Activity`**: **`+ Add Activity`** se calls/emails/interactions log karein (Site, Contact, Date/Time, Type, Notes).
   - **`Pay Rates`**: **`+ Add`** se **Trade**, **Service**, aur **Equipment** ke hisaab se hourly/pay **`Price`** add karein (labor costing ke liye). **`Default`** rate unka aam pay rate hota hai; agar kisi khaas service ke liye alag rate lagaya hai, toh us service mein check-in hone par wahi specific rate record hoga.

5. **Save & Edit / Delete:**
   - Save karne ke liye top-right mein green **`Save`** button dabayein (`×` se bina save kiye band karein).
   - Existing employee edit karne ke liye list mein **row par double-click** karein, changes karein aur **`Save`** dabayein.
   - Multi-employee bulk login setup ke liye Employees list par rows tick karke **`Assign Role`** use karein.

---

### 2. How the System Actually Works (System Logic)

Sitefotos employee identity, web permissions, mobile visibility, aur labor costing ko alag-alag layers par enforce karta hai:

1. **Three-Area Team Architecture (Template -> Record -> Web Account Gate):**
   - **`Settings > Roles`** sirf **permission templates** store karta hai (kya dekh sakte hain, kya edit kar sakte hain).
   - **`CRM > Employees`** mein record banana sirf **HR/operations entity** banata hai (routes, pay rates, mobile rules, contact info). Isse website login create **nahi** hota.
   - Website login tabhi activate hota hai jab **`User Role`** assign kiya jaye — chahe Employee record par (`Website Login Permissions`), bulk **`Assign Role`** se, ya **`Settings > Permissions`** (`Add User`) se. **`Web Accounts`** tab table ko isi condition par filter karta hai. Baad mein kisi individual ko fine-tune karna ho toh **`Settings > Permissions`** se hota hai.

2. **Mobile App Settings Matching Rule (Company ID Bypass Trap):**
   - Employee record par **`Mobile App Settings`** (`Track time`, `New Site Creation`, `Camera tab visibility`) user ki **email match** par apply hoti hain.
   - Agar koi user aapki **Company ID (access code)** use karke kisi **alag email** (jo employee record par nahi hai) se mobile app mein sign in kar le, toh yeh per-employee restrictions us par **apply nahi hotin**. Sab access-code users ko control karne ke liye **account-wide mobile app settings** update karni padti hain.

3. **Two-Mode Site Visibility (`Default Site List` Gate):**
   - **`Default Site List` Checked:** Employee ko apni assigned routes milti hain **+** ek **`Sites`** tab milta hai jo **30 miles radius** ke andar company ki baaki sites dikhata hai.
   - **`Default Site List` Unchecked:** Employee sirf wahi sites dekh sakta hai jo uski assigned routes mein hain.

4. **Dynamic Pay Rate Resolution (Labor Costing Engine):**
   - Labor costing calculate karte waqt system check karta hai ke employee kis **Service** mein check-in hai. Agar us **(Trade / Service / Equipment)** combination ke liye specific pay rate defined hai, toh system woh **specific rate** pick karta hai; warna **`Default`** pay rate fallback ke taur par use hota hai.

5. **Self-Delete Protection & Post-Save Sections:**
   - System currently signed-in admin/user ki row par **Delete (trash) icon render hi nahi karta** taake admin ghalti se apna account delete na kar baithe.
   - **`Files / Docs`** section naye unsaved form par hide rehta hai aur record save hone ke baad hi show hota hai.

```mermaid
flowchart TD
    A["1. Settings > Roles: Permission templates banayein"] --> B["2. CRM > Employees: + New Employee ya Import from Sheet"]
    B --> C{"Minimum fields complete? First Name, Last Name, Email"}
    C -->|"No"| C1["Save nahi hoga"]
    C -->|"Yes"| D["Employee Record Saved - Files/Docs section unlocks"]
    D --> E{"User Role assign kiya?"}
    E -->|"Blank chhoda"| F["Sirf Employee Record - No Website Login"]
    E -->|"Role assigned (Record / Bulk / Settings > Permissions)"| G["Website Login Active - Web Accounts tab mein show"]
    D --> H{"Mobile App Login Email check"}
    H -->|"Employee Email matches"| I["Employee Mobile App Settings apply hongi"]
    H -->|"Company ID + Alag Email"| J["Account-wide Mobile App Settings apply hongi"]
    D --> K{"Routes: Default Site List?"}
    K -->|"Checked"| L["Assigned Routes + Sites tab within 30 miles"]
    K -->|"Unchecked"| M["Sirf Assigned Routes"]
    D --> N{"Pay Rates lookup on Check-In"}
    N -->|"Specific Service rate exists"| O["Service-specific rate record hoga"]
    N -->|"No specific rate"| P["Default ordinary pay rate use hoga"]
```

---

### 3. Practical Tips (Kaam Ki Baatein)
- **Contractors yahan mat banayein:** Contractors ke liye **`CRM > Contractors`** use karein. **`CRM > Employees`** sirf aapke apne staff ke liye hai.
- **Email spelling dhyan se daalein:** **`Email`** field hi website login email aur mobile app profile matching dono ki key hoti hai — agar email mismatch hui toh na web password reset aayega aur na hi per-employee Mobile App Settings apply hongi.
- **Naya banda sirf 3 fields se jaldi add karein:** Field team ke profiles jaldi load karne ke liye **`First Name`**, **`Last Name`**, **`Email`** bhar ke save kar dein (ya **`Import from Sheet`** use karein), aur baad mein **`Assign Role`** ya double-click karke baaki details update kar lein.
- **Camera tab vs Form camera confuse na karein:** Agar aap chahte hain ke crew sirf existing sites ke forms mein photos lein aur bahar ja kar naye sites na banayein, toh **`New Site Creation in the App`** ko `Prevent` aur **`Camera tab visibility`** ko `Hide` par rakhein — form ke andar photo lena phir bhi chalta rahega.
- **Crews ke liye 30-mile Sites tab off karna:** Agar kisi employee ko sirf apni route ki sites dikhani hain taake woh ghalti se paas wali doosri site par check-in na kare, toh **`Routes`** section mein **`Default Site List`** uncheck kar dein.

---

## 22. Maps & Snow Bidder
- **Source:** [Maps & Snow Bidder](https://help.sitefotos.com/articles/maps-estimates)
- **Last Updated:** June 2026 *(Help article updated December 19, 2026)*

### Quick Summary (Urdglish)
**`Maps & Estimates`** section mein aap satellite imagery par property ko measure karke seedha uski snow-removal pricing aur bid banate hain — bina measurements dobara type kiye! Pehle **`Map Builder`** mein parking lots, sidewalks aur turf waghera draw karte hain (har shape auto-calculate ho kar layers mein save hota hai), aur phir **`Snow Bidder`** usi measured map ke layers, aapke saved **`Assumptions`** aur weather **`Forecast`** ko use karke 4 models (**Per Push**, **Per Event**, **Seasonal**, **Time & Materials**) mein estimate bana deta hai.

---

### 1. Step-by-Step Guide (Urdglish mein)

#### Part A: Map Builder (Property Measure Karna)
Left sidebar mein **`Maps & Estimates > Map Builder`** kholein.

1. **The Maps List:**
   - Top par **`+ New Map`** button se naya map shuru hota hai (address search karke trace karein).
   - Table mein sortable aur filterable columns hote hain: **`Map`**, **`Address`**, **`City`**, **`State`**, **`Zip`**, **`Size (sf)`**, **`Creator`**, **`Created`**, **`Editor`**, aur **`Actions`** (open/view, share, duplicate, export, assign, delete).
   - Tabs se **`All`** aur **`+ View`** (saved filtered views) switch kar sakte hain, aur top-right mein legacy **`Old Mapbuilder`** link bhi hota hai.

![Figure 1 — The Maps list with New Map button and actions](./images/onboarding-guides/maps-builder-list.png)

2. **The Map Editor (3 Working Areas):**
   Kisi map ke naam par click karne par editor khulta hai:
   - **Left Edge Drawing Toolbar:**
     - **`Polygon`**: Irregular area trace karne ke liye (e.g., parking lot, parcel boundary) point-by-point.
     - **`Line`** *(Polyline)*: Straight ya multi-segment distance naapne ke liye (curb line, edge). Polyline mein **animation** bhi ON kar sakte hain plow direction ya push routes dikhane ke liye.
     - **`Rectangle`**, **`Circle`**, **`Circle (radius)`**: Fast geometric shapes banane ke liye.
     - **`Marker / Pin`**, **`Text label`**, **`+1` counter**: Labeled points, map text notes, aur repeated features (e.g., islands ya signs) count karne ke liye.
     - **`Freehand`**: Point-by-point ke bajaye freehand shape draw karne ke liye.
     - **`Magnet` (snap)**: Naye points ko existing lines par cleanly chipkane/jodne ke liye.
     - **`Duplicate`**: Kisi existing shape ki copy banane ke liye.
   - **Top Action Bar:** `New`, `Save`, `Save As`, `Open`, **`Assign Site`** (map ko CRM site se link karne ke liye), `Export` (image/PDF), `Layers` (show/hide & Layer Manager), `Merge` (shapes ya maps merge karna), aur `Share`.
   - **Canvas Controls & Right Measurements Panel:** Zoom (`+/-`), **`Street Views`** button, **`High Resolution`** toggle (sharp satellite imagery ke liye), aur right side par har layer ka calculated **sqft** aur visibility (eye icon).

![Figure 2 — Map Builder editor with drawing toolbar, satellite canvas, and layer measurements](./images/onboarding-guides/maps-builder-editor.png)

3. **Map Banane ka Tariqa (`Building a Map`):**
   1. **`+ New Map`** click karke property ka address search karein (ya existing map kholein).
   2. Tool chunein (`Polygon` lots/parcels ke liye, `Line` curbs/walks ke liye) aur surface trace karein — shape close hote hi **sq ft / length auto-calculate** ho jati hai.
   3. Har shape ko sahi **Layer** (`Parking Lot`, `Sidewalk`, `Turf`, etc.) mein rakhein.
   4. **`Assign Site`** par click karke map ko sahi **CRM Site** se link karein aur **`Save`** dabayein.

4. **Layers & Custom Layers (`Layer Manager`):**
   - **Default layers** (`Parking Lot`, `Sidewalk`, waghera) har map mein aati hain aur Sitefotos maintain karta hai — inhein rename, edit ya delete nahi kiya ja sakta, sirf in par shapes draw ki ja sakti hain.
   - **Custom layers** add karne ke liye editor mein layer list ke end par ja kar **`Layer Manager`** kholein (ya `Layers` se open karke **`+`** dabayein), layer ka naam dein, line/fill aur **`Measurement Type`** (`AREA` / length) set karein, **`Add to map`** (sirf yeh map) ya **`Add to account`** (saare future maps) chunein aur **`Save`** karein.
   - **Permission requirement:** Custom account layers add/edit/delete karne ke liye **`Settings > Roles`** mein Map Builder ki **`Add/Edit/Delete Account Layer(s)`** permission honi chahiye.

![Add Layer modal in Layer Manager](./images/onboarding-guides/maps-builder-add-layer.png)

---

#### Part B: Snow Bidder (Map se Snow Bid Banana)
Left sidebar mein **`Maps & Estimates > Snow Bidder`** kholein.

1. **Snow Removal Estimates List:**
   - Top par **`+ New Estimate`** (measured map se naya bid shuru karne ke liye) aur **`Assumptions`** button (poori pricing engine defaults ke liye).
   - Table mein **`Estimate`**, **`Map Name`**, **`Address`**, **`City`**, **`State`**, **`Zip`**, **`Creator`**, **`Created`**, aur **`Actions`** (duplicate, delete, manage columns) hote hain.

![Figure 3 — Snow Removal Estimates list with New Estimate and Assumptions](./images/onboarding-guides/snow-bidder-estimates-list.png)

2. **The Estimate Builder (2 Stacked Sections):**
   - **Top Section (`Allocate Equipment & Materials`):** Map ki har measured **`Area`** (`Parking Lot`, `Parcel`, `Sidewalk`, `Bed Space`, `Turf Area`) apni **`SqFt`** ke saath list hoti hai. Har area ke liye **`Lot Type`** (`A`–`F`), **`Equipment`**, aur **`Material`** dropdown se select karein. Right side par live map thumbnail bhi dikhta hai.
   - **Bottom Section (`Pricing`):** **`Select Service Level`** aur **`Select Forecast`** (e.g., `AURORA 3.6 SE`) chunein, phir 4 pricing tabs par rate dekhein aur **`Export`** se finished bid nikaalein:
     - **`Per Push`**: Har plow pass ki price, snowfall depth ke **`Event Ranges`** (e.g., `0-1.99"`, `2-3.99"`) ke hisaab se.
     - **`Per Event`**: Poori snow event ka flat rate (chahe kitne hi pushes lagein).
     - **`Seasonal`**: Poore season ke liye ek fixed price.
     - **`Time & Materials`**: Labor hours aur used materials ke hisaab se price.

![Figure 4 — Snow Bidder estimate builder with Allocate Equipment & Materials and Pricing tabs](./images/onboarding-guides/snow-bidder-estimate-builder.png)

3. **Lot Types & `Assumptions` Engine (8 Tabs):**
   **`Assumptions`** button par 8 tabs khulti hain jinhein ek dafa set karke saare estimates mein reuse kiya jata hai:
   `1. Lot Efficiency` | `2. Equipment` | `3. Prod Decline` | `4. Materials` | `5. Service Levels` | `6. Event Ranges` | `7. Forecasts` | `8. Cost Factors`

   **`Lot Efficiency`** tab har **`Lot Type`** ki difficulty/efficiency percentage set karti hai (aap apne account ke liye inhein change kar sakte hain):
   - **`A` (100%):** No obstacles, good condition lots.
   - **`B` (90%):** Some obstacles (islands, light poles).
   - **`C` (80%):** A lot of maneuvering, obstructions, truck docks / parked vehicles, back dragging.
   - **`D` (70%):** Very difficult to maneuver.
   - **`F` (60%):** Miscellaneous.

![Figure 5 — Assumptions panel showing Lot Efficiency factors A through F](./images/onboarding-guides/snow-bidder-assumptions.png)

4. **Bid Banane ke Steps (`Building a Snow Bid`):**
   1. **`+ New Estimate`** click karke property ka measured map select karein.
   2. Har area par **`Lot Type`**, **`Equipment`**, aur **`Material`** assign karein.
   3. **`Service Level`** aur **`Forecast`** select karein.
   4. **`Per Push`**, **`Per Event`**, **`Seasonal`**, ya **`Time & Materials`** tab par calculated pricing review karein.
   5. **`Save`** ya **`Save As Template`** (setup reuse karne ke liye) karein, aur **`Export`** se client-ready bid generate karein.

---

### 2. How the System Actually Works (System Logic)

1. **Direct Map-to-Bid Pipeline (`Map Builder` -> `Snow Bidder`):**
   - Jab aap **`Map Builder`** mein koi shape close karte hain, system foran us shape ki **square footage** ya **length** compute karke uski **Layer** mein jorta hai.
   - **`Assign Site`** + **`Save`** karne se woh measurements map aur CRM site dono ke saath persist ho jati hain.
   - **`Snow Bidder`** alag se measurements store ya maangta nahi hai — woh seedha selected map ki layers aur unki `SqFt` read karta hai, isliye ek hi measurement source se map aur bid hamesha sync rehte hain.

2. **Two-Scope Layer System & Immutability of Defaults:**
   - System ke built-in/account default layers (`Parking Lot`, `Sidewalk`, etc.) read-only definitions hain (rename/edit/delete nahi ho sakte) taake estimators aur reports ko standard layer names milte rahein.
   - Custom layers ko **`Add to map`** (local to single map) ya **`Add to account`** (global across future maps) ke scope mein save kiya jata hai, aur account-level modification **`Add/Edit/Delete Account Layer(s)`** role permission se gated hoti hai.

3. **8-Tab `Assumptions` Multiplier Architecture:**
   - Estimate Builder khud formulas/constants har bid par dobara nahi likhta — woh 8 centralized Assumption tables (`Lot Efficiency`, `Equipment`, `Prod Decline`, `Materials`, `Service Levels`, `Event Ranges`, `Forecasts`, `Cost Factors`) ko live inputs (`SqFt`, `Lot Type`, `Equipment`, `Material`, selected `Service Level`, aur selected `Forecast`) ke saath combine karke chaaro pricing tabs (**Per Push**, **Per Event**, **Seasonal**, **Time & Materials**) calculate karta hai.

4. **Shared `Service Levels` Link to Snow Command Center 2:**
   - **`Assumptions > Service Levels`** mein jo expected service counts har snowfall range ke liye set kiye jaate hain, wahi same Service Levels **Snow Command Center 2** mein har site ka **snow trigger** bhi decide karte hain!

```mermaid
flowchart TD
    MB["1. Map Builder: Satellite par shape draw aur close karein"] --> CALC["Area (sq ft) / Length auto-calculate ho kar Layer mein save"]
    CALC --> LYR{"Layer Type"}
    LYR -->|"Default Layer"| DEF["Standard name (Parking Lot, Sidewalk...) — Locked definition"]
    LYR -->|"Custom Layer (Role permission required)"| CUS["Add to map OR Add to account"]
    DEF --> ASG["Assign Site + Save Map"]
    CUS --> ASG
    ASG -->|"Reads layers & SqFt directly"| SB["2. Snow Bidder: + New Estimate -> Measured Map select"]
    SB --> ALLOC["Har Area par set karein: Lot Type (A-F), Equipment, Material"]
    ASS["Global Assumptions (8 Tabs): Lot Efficiency, Equipment, Prod Decline, Materials, Service Levels, Event Ranges, Forecasts, Cost Factors"] --> ALLOC
    ALLOC --> PRC["Select Service Level + Forecast"]
    PRC --> TABS["Auto-priced 4 Models: Per Push | Per Event | Seasonal | Time & Materials"]
    ASS -->|"Service Levels tab also drives"| SCC["Snow Command Center 2 Site Snow Triggers"]
    TABS --> EXP["Save / Save As Template / Export Bid"]
```

---

### 3. Practical Tips (Kaam Ki Baatein)
- **Layer names hamesha clean aur consistent rakhein:** `Parking Lot`, `Sidewalk`, `Bed Space`, `Turf Area` jaise consistent names rakhne se **`Snow Bidder`** aur future estimators har dafa bina confusion ke sahi areas pick karte hain.
- **`Assign Site` zaroor karein:** Map draw karne ke baad usko CRM site se assign karna mat bhoolein — isi se measurements site ke mobile form (`Site Info`) aur estimators dono par available hoti hain.
- **Pehle `Assumptions` set karein, phir bids banayein:** Agar har bid par ek hi equipment, material, efficiency (`A`–`F`), event ranges aur cost factors chalte hain toh pehle **`Assumptions`** ke 8 tabs ek dafa configure kar lein — uske baad naya estimate seconds mein price ho jata hai.
- **Snow routes/direction dikhane ke liye Animated Polyline:** Snow maps par **`Polyline`** tool se push directions draw karke line animation ON kar dein taake field crew ko plow path saaf nazar aaye.
- **`Save As Template` ka use karein:** Agar aap ek hi jaisi properties par baar-baar snow bid banate hain toh apna setup **`Save As Template`** kar lein taake agli dafa `Templates` se load karke kaam tezi se ho.

---

## 23. Estimates: Creating Estimates and Emailing Proposals
- **Source:** [Estimates: Creating Estimates and Emailing Proposals](https://help.sitefotos.com/articles/estimates-and-emailing-proposals)
- **Last Updated:** December 19, 2026

### Quick Summary (Urdglish)
Upgraded **`Estimates`** module (`Maps & Estimates > Estimates`) mein aap **`Resource Catalog`** ke standard items aur **`ad-hoc`** one-time items se complete estimate banate hain (ya **AI feature** se job describe karke draft karwa sakte hain), margins/cost adjust karke save karte hain, aur phir ek click mein **`Proposal Builder`** khol kar customer ko email par online link bhejte hain. Customer link se **Accept & Sign**, **Reject**, ya **Request Revision** karta hai — Proposal send hote hi Estimate **lock** ho jata hai, aur **Accepted** hone par aage **Pricing Contracts** ya **Sitefotos Work Orders** banane ka rasta khul jata hai!

---

### 1. Step-by-Step Guide (Urdglish mein)

#### A. The Estimates Dashboard (`Maps & Estimates > Estimates`)
- Top par interactive summary tiles total count dikhati hain:
  - **`Open`** *(Created, no answer yet)*
  - **`Revision requested`** *(Customer asked for changes)*
  - **`Accepted`** *(Approved by the customer)*
  - **`Expired`** *(Past the expiration date)*
  - **`Rejected`** *(Declined by the customer)*
- Kisi bhi tile par click karke neeche wali list ko turant filter kar sakte hain, aur uske neeche **`Status`**, **`Type`**, **`Customer`**, **`Site`**, aur **`More filters`** milte hain.

![Estimates Dashboard with status summary tiles](./images/onboarding-guides/estimates-proposals-dashboard-tiles.png)

---

#### B. Phase 1: Naya Estimate Shuru Karna (`+ New Estimate`)
1. Left sidebar mein **`Maps & Estimates > Estimates`** kholein aur blue **`+ New Estimate`** button dabayein.
2. **`What are you estimating?`** popup mein 3 types mein se ek chunein:
   - **`Snow & Ice Contract`**: Recurring ya weather-triggered snow/ice services (`Seasonal · Per push · Per event · T&M`).
   - **`Recurring Service Contract`**: Scheduled repeated services (e.g., Landscaping, Janitorial, Facilities).
   - **`One-Time Project`**: Single job / enhancement / repair jo baad mein Work Order ban sakta hai *(yeh guide isi ko follow karti hai)*.
   - **AI Option:** Neeche purple box mein aap plain English mein job describe karke **`Build`** dabayein toh AI estimate draft kar deta hai.

![Estimate type selector modal with Snow, Recurring, One-Time Project, and AI builder](./images/onboarding-guides/estimates-proposals-type-selector.png)

3. **Header Details Bharein:** **`Project Estimator`** khulne par top section mein **`Customer`**, **`Site`**, **`Contact`**, **`Dates`** (`Estimate Date` / `Expiration Date`), **`Contractors`**, **`Deposit %`**, **`Payment Terms`**, aur **`Description`** (kaam ki tafseel) bharein.

![Project Estimator header fields and initial item row](./images/onboarding-guides/estimates-proposals-estimator-blank.png)

---

#### C. Phase 2: Services, Pricing aur Save Karna
1. **Catalog se Items Import Karna (`+ New Item`):**
   - Blue **`+ New Item`** button dabayein to **`Search Catalog`** modal khulega.
   - Top search bar ya har column (`Item ID`, `Category`, `Trade`, `Service Type`, `Item Name`, etc.) ke filter boxes se items dhoondein (ya wahin **`+ New Item`** se naya catalog item banayein).
   - Jo items chahiye unke checkboxes tick karke **`Add`** dabayein.

![Search Catalog modal for importing Resource Catalog items](./images/onboarding-guides/estimates-proposals-search-catalog.png)

2. **Ad-Hoc Items Banane ka Tariqa (`+` inline button):**
   - Agar koi unique one-time service chahiye toh item row ke andar **`Service...`** column ke saath wala **`+`** button dabayein (`Add Service Type`). Aap decide kar sakte hain ke is item ko permanently Resource Catalog mein add karna hai ya sirf isi estimate mein use karna hai.

![Add Service Type popup for creating ad-hoc items](./images/onboarding-guides/estimates-proposals-add-service-type.png)

3. **Financials Adjust Karein aur Save Karein:**
   - Line items table mein **`Unit`**, **`Quantity`**, **`Unit Cost`**, **`Margin%`**, aur **`Tax %`** / **`Discount`** check aur update karein (`Subtotal`, `Total Cost`, aur `Total Price` auto-calculate hote hain).
   - Top-right mein green **Save** icon dabayein → **`Name Your Estimate`** popup mein clear naam likhein (e.g., `"Remove dead plants"`) → **`Save`** dabayein.

![Project Estimator showing line items and financial columns](./images/onboarding-guides/estimates-proposals-estimator-financials.png)

![Name Your Estimate modal prompt](./images/onboarding-guides/estimates-proposals-name-dialog.png)

---

#### D. Phase 3: Proposal Banana aur Email Karna
Save karne ke baad toolbar par **`+`** (`New Item`), green check (**`Approve Estimate`**), red **`X`** (**`Reject Estimate`**), aur top-right mein blue **`Proposal`** button dikhta hai.

![Saved Project Estimator showing Approve, Reject, and Proposal buttons](./images/onboarding-guides/estimates-proposals-saved-toolbar.png)

1. **`Proposal`** button par click karke **Proposal Builder** kholein.
2. **Customize Sections (`SECTION LIST` + `SECTION EDITOR`):**
   - Left par sections (`Cover / Header`, `Executive Intro`, `Scope of Work`, `Assumptions`, `Exclusions`, `Commercial Terms`, `Acceptance`) manage karein.
   - Har section ke aage **eye icon** click karke use final document se **hide/unhide** karein.
   - Kisi section par click karke beech wale **Section Editor** mein formatting aur text badlein.
3. **Enhance & Review (`LIVE PREVIEW`):**
   - Top bar se **`Color`** change karein aur **`Attachments`** se images ya sitemaps lagayein.
   - Right side par **`LIVE PREVIEW`** mein real-time result check karein (`Refresh` se update karein).
4. **Save & Send:**
   - **`Save Draft`** dabayein, phir **`Send Proposal`** click karein → **`To`**, **`Subject`**, aur **`Message`** fill karke **`Send Proposal`** dabayein.

![Proposal Builder 3-pane layout with Section List, Section Editor, and Live Preview](./images/onboarding-guides/estimates-proposals-builder-3pane.png)

![Send Proposal email dialog](./images/onboarding-guides/estimates-proposals-send-dialog.png)

---

#### E. Phase 4: Customer Workflow, Revisions aur Next Operations
1. **Customer Experience (Email Link):** Customer bina login kiye online link khol kar **`Accept & Sign`** (electronic full name signature), **`Reject`**, **`Request Revision`** (yahan change request ka **`Message`** likhna lazmi hota hai), ya **`Download PDF`** kar sakta hai.
2. **Backoffice Sync & Lock:**
   - Customer ke action par backoffice aur **`Proposals Dashboard`** mein status turant update hota hai.
   - Proposal send hote hi underlying **Estimate lock** ho jata hai (`SENT` status dikhta hai).
3. **Revision Request Handle Karna:**
   - Jab customer revision maangta hai, toh Estimate par **`Revision request`** note + date show hoti hai. Wahin estimate ke lines change karein, save karein, aur proposal **re-send** karein.
4. **Accepted Ke Baad Kya Khulta Hai:**
   - Estimate **Accepted** hone par **`Estimates`** list ke **`Actions`** column se aage operations unlock hote hain:
     - **Snow & Ice** / **Recurring Service** estimates → **Pricing Contracts** banana unlock hota hai.
     - **One-Time Project** estimates → **Sitefotos Work Orders** banana unlock hota hai (aur banne ke baad `Work Order` column mein ID show hoti hai).

![Customer review view showing Accept and Sign, Reject, Request Revision, and Download PDF](./images/onboarding-guides/estimates-proposals-customer-review.png)

![Sent Proposal banner showing SENT status, Open Estimate, and public link](./images/onboarding-guides/estimates-proposals-sent-locked.png)

![Proposals Dashboard listing statuses and responses](./images/onboarding-guides/estimates-proposals-proposals-table.png)

![Estimates list showing Actions icon to generate Work Order after acceptance](./images/onboarding-guides/estimates-proposals-estimates-actions.png)

---

### 2. How the System Actually Works (System Logic)

1. **Financial Single-Source-of-Truth Separation (`Estimates` vs `Proposals`):**
   - **Numbers/Math (`Estimates` page only):** Items, Quantities, Unit Cost, Margin%, Tax%, Approve aur Reject **sirf Estimates page** par edit ya change ho sakte hain.
   - **Presentation/Lifecycle (`Proposals Dashboard` / `Proposal Builder`):** Proposals sirf customer-facing document layout, sections visibility, attachments aur delivery lifecycle manage karta hai — aap Proposal Dashboard se directly math/line items edit **nahi** kar sakte.

2. **Send-Time Estimate Lock & Revision Gate:**
   - Jaise hi **`Send Proposal`** chalaya jata hai, system Estimate ko **lock** kar deta hai taake customer ke paas jo quote gayi hai uske numbers peeche se chupke se na badal jayein.
   - Lock hone ke baad modifications **`Request Revision`** workflow ke through manage hoti hain (Estimate par revision note & date aati hai, lines adjust ho kar save aur re-send hoti hain).

3. **Estimate-Type-Based Post-Acceptance Unlock:**
   - Customer ke **`Accept & Sign`** karne (ya internal approval) par Estimate **`Accepted`** hota hai, lekin system khud contracts/work orders auto-create nahi karta — balki Estimate Type ke mutabiq sahi next action unlock karta hai:
     - `Snow & Ice Contract` / `Recurring Service Contract` → **Pricing Contracts** creation unlock.
     - `One-Time Project` → **Work Order** creation unlock (`Work Order` column mein link ho jata hai).

```mermaid
flowchart TD
    ST["Maps & Estimates > Estimates: + New Estimate"] --> TYP{"Select Type or AI Prompt"}
    TYP -->|"Snow & Ice / Recurring / One-Time Project (or AI Build)"| ADD["Add Items: Resource Catalog (+ New Item) OR Ad-Hoc (+)"]
    ADD --> FIN["Set Unit, Quantity, Unit Cost, Margin%, Tax% -> Save & Name Estimate"]
    FIN --> PRP["Click Proposal -> Customize Sections (Eye toggle) + Attachments + Live Preview"]
    PRP --> SND["Click Save Draft -> Send Proposal (Email Link Sent)"]
    SND --> LCK["Proposal = SENT & Underlying Estimate LOCKED"]
    LCK --> CUST{"Customer Online Action"}
    CUST -->|"Request Revision (Note required)"| REV["Estimate shows Revision request note + date -> Adjust lines on Estimate, Save & Re-send"]
    REV --> SND
    CUST -->|"Reject"| REJ["Status = Rejected"]
    CUST -->|"Accept & Sign (Electronic Signature)"| ACC["Estimate & Proposal = Accepted"]
    ACC --> UNL{"Estimate Type"}
    UNL -->|"Snow & Ice / Recurring"| PRC["Unlocks Create Pricing Contract"]
    UNL -->|"One-Time Project"| WO["Unlocks Create Sitefotos Work Order"]
```

---

### 3. Practical Tips (Kaam Ki Baatein)
- **Catalog + Ad-Hoc dono ka smart balance rakhein:** Rozana ki standard services ko **Resource Catalog** mein clean rakhein aur ajeeb/one-off kaamon ko **ad-hoc (`+`)** item bana kar use karein taake aapka main catalog kachre se na bhare.
- **Ek Master Proposal Template banayein:** Proposal template mein apni company ki har trade aur legal clause (`Assumptions`, `Exclusions`, `Commercial Terms`) ek dafa daal dein — phir har client ke liye bas **eye icon** se irrelevant sections hide kar diya karein!
- **Proposal par numbers edit na hon toh confuse na hon:** Agar **`Proposals Dashboard`** mein prices edit karne ka option na mile toh ghabrayein nahi — numbers hamesha **`Estimates`** page par ja kar us specific estimate ke andar se hi edit, approve ya reject hote hain.
- **Job description se AI ka fayda uthayein:** Agar customer ne email/text mein kaam ki summary di hai, toh `+ New Estimate` modal ke bottom box mein wahi text paste karke **`Build`** dabayein taake pehla draft seconds mein tayyar ho jaye.

---

## 24. Generating Work Orders from Estimates
- **Source:** [Generating Work Orders from Estimates](https://help.sitefotos.com/articles/generating-work-orders-from-estimates)
- **Last Updated:** December 19, 2026

### Quick Summary (Urdglish)
Jab aapka koi **Project Estimate** **Accepted / Approved** ho jata hai, toh aap uske estimated service items ko dobara type kiye bina seedha Sitefotos **Work Orders** mein convert kar sakte hain! Aap chahein toh poori job ek single **`Standard`** (Standalone) work order banayein, ya bade multi-crew / multi-vendor projects ke liye **`Parent+Child`** structure use karke services ko alag-alag child tasks mein divide karein. **Sabse zaroori rule:** Contractor child work order ko apni completion par **foran Bill** kiya ja sakta hai, lekin client ko **Parent Workorder ka Invoice tab tak nahi ban sakta** jab tak saare child tasks **`Completed`** na ho jayein!

---

### 1. Step-by-Step Guide (Urdglish mein)

#### Prerequisite Gate (Pehli Shart)
- Work order banane ke liye estimate ka pehle **Approved / Accepted** hona zaroori hai. Accepted hote hi estimate ke top-right par green **`Create Work Order`** button enable ho jata hai.

![Accepted estimate enabling green Create Work Order button on top right](./images/onboarding-guides/wo-from-estimates-accepted.png)

---

#### Method 1: Standalone (`Standard`) Work Order Banana
1. Approved estimate kholein aur top-right par **`Create Work Order`** click karein.
2. **`Add Workorder`** popup khulega jisme by default **`Standard`** tab selected hota hai (saare estimated items ek hi work order mein jate hain).
3. **Mandatory Fields bharein:**
   - **`Select Form Template`**: Aisa form chunein jisme Form Builder ke **`Workorder Systems`** ke neeche **`Sitefotos`** field add ho *(sirf wahi forms estimate ki lines carry karte hain aur Sitefotos work orders banate hain)*.
   - **`Assign To`**: Employee ya Contractor chunein.
   - **`Scheduled Date`**: Kis din field mein open hoga (optional `Expiry Date` bhi de sakte hain).
4. **NTEs aur Line Items Review Karein:**
   - **`NTE (Client)`** aur **`NTE (Contractor)`** check karein — submission par yeh limits pricing govern karti hain jo dashboard aur Service History mein aati hai.
   - Estimate ke service items khud load ho jate hain; agar internal tracking ke liye kuch extra daalna ho toh blue **`+ Add Services`** button dabayein.
   - **`Close on Submit`** aur **`Notify via email`** checkboxes check karke **`Save`** dabayein.

![Add Workorder modal in Standard mode carrying estimate lines](./images/onboarding-guides/wo-from-estimates-standard-dialog.png)

---

#### Method 2: `Parent+Child` Work Order Banana (Multi-Crew / Multi-Vendor Jobs)
Jab kaam ko in-house crew aur external contractors ya alag-alag vendors ke beech split karna ho:
1. **`Add Workorder`** modal mein top par **`Parent+Child`** toggle click karein *(bina estimate ke start karne ke liye `Workorders` page par **`New Parent/Child Work Order`** click karein)*.
2. System ek **`Parent Workorder`** placeholder banata hai (`Site`, `Work Order Number (Optional)`, `Work Order Description`) aur neeche **`Child Workorder(s)`** tabs (`Workorder 1`, `+ Workorder` ya **`+ Workorder With Items`** se `Workorder 2`, etc.) banane deta hai.
3. **Services Split Karna:**
   - `Line Items / Services` table mein un items ka **`Use`** checkbox tick karein jo doosre work order ko dene hain, **`Assign To Workorder`** button dabayein aur target child work order (`Workorder 2`, etc.) chunein.
4. **Har Child Tab Alag Configure Karein:**
   - Har child tab par alag **`Assign To`**, alag **`NTE (Client)` / `NTE (Contr.)`**, **`Scheduled Date`**, **`Form`**, aur **`Child Workorder Description`** set karein.
5. **`Save`** click karein — har child assigned worker ke liye independently chalega, lekin sab ek hi Parent project group ke neeche rahenge.

![Add Workorder modal switched to Parent+Child mode](./images/onboarding-guides/wo-from-estimates-parent-child-toggle.png)

![Splitting line items across Child Workorders using Assign To Workorder](./images/onboarding-guides/wo-from-estimates-split-services.png)

---

#### Method 3: Direct Estimates Dashboard Se Banana
1. Left sidebar mein **`Maps & Estimates > Estimates`** kholein.
2. Row ke **`Actions`** column mein green check (**Accept Estimate**) dabayein agar estimate abhi accepted nahi hai.
3. Usi **`Actions`** column mein **Create Workorder** icon (clipboard + plus/pencil) click karein → **`Add Workorder`** dialog khul jayega.

![Estimates table highlighting Accepted status and Create Workorder icon in Actions](./images/onboarding-guides/wo-from-estimates-dashboard-create.png)

---

#### Managing, Reporting & Direct Invoicing / Billing (`Workorders` Module)
1. **Parent & Child Track Karna (`Workorders` List):**
   - Parent work order poore project ka placeholder hai. Parent ID ke saath **`+` / `-`** button click karke saare child tasks aur unka status dekh sakte hain.
   - Jab kuch child tasks **`COMPLETED`** aur kuch **`OPEN`** hon, toh Parent **`IN_PROGRESS`** rehta hai — parent tab tak close/completed nahi hota jab tak **saare** child tasks pure na hon.
2. **Direct Invoicing & Billing (Service History Skip Karke):**
   - **`Workorders`** dashboard par completed work orders select karein aur top-right **`Actions`** dropdown se seedha **`Add to Invoice`** ya **`Add to Bill`** karein.
3. **Web Form Se Office Reporting (Connectivity Issue Backup):**
   - Agar field mein network ya device issue ho, toh office staff Workorder row ke **`Actions`** mein **`Submit Web Form`** icon click karke service report kar sakta hai.

![Workorders dashboard showing Master/Parent IN_PROGRESS with Open and Completed child rows](./images/onboarding-guides/wo-from-estimates-workorders-list.png)

![Review Selection modal showing completed Simple work order ready to Add to Bill](./images/onboarding-guides/wo-from-estimates-simple-add-to-bill.png)

![Submit Web Form icon in Workorders Actions column](./images/onboarding-guides/wo-from-estimates-submit-web-form.png)

![Review Selection Add to Bill allowing completed Child task billing even while Master is In Progress](./images/onboarding-guides/wo-from-estimates-parent-add-to-bill.png)

![Review Selection Add to Invoice blocking invoicing until Master and all Child tasks are completed](./images/onboarding-guides/wo-from-estimates-parent-add-to-invoice-blocked.png)

---

### 2. How the System Actually Works (System Logic)

1. **Acceptance & `Sitefotos` Form Template Gate:**
   - System unaccepted estimates par Work Order creation block karta hai (`Accepted` hone par hi **`Create Work Order`** unlock hota hai).
   - **`Select Form Template`** mein sirf wahi form estimate ki line items carry aur Sitefotos Work Order create kar sakta hai jiske andar **`Form Builder > Workorder Systems > Sitefotos`** field maujood ho.

2. **Two Structural Modes (`Standard` vs `Parent+Child`):**
   - **`Standard`:** Ek single Work Order banata hai jisme saari line items + NTEs hoti hain.
   - **`Parent+Child`:** Ek **Master (Parent)** placeholder row banata hai aur har child tab (`Task`) ke liye independent Work Order create karta hai (har ek ki apni vendor assignment, NTE aur schedule hoti hai). Master ka status child statuses se roll up hota hai (**`IN_PROGRESS`** jab tak sab child **`COMPLETED`** na ho jayein).

3. **Asymmetric Billing vs. Invoicing Rule (Sabse Important Accounting Logic):**
   - **Contractor Bills (`Add to Bill` — Task-Level Allowed):** Aap kisi bhi individually completed child **`Task`** work order ko **foran Bill** kar sakte hain chahe doosre tasks open hon aur **`Master`** work order **`In Progress`** ho (`Master still open — only its completed tasks will be billed`). Isse contractors ki payments nahi rukteen.
   - **Client Invoices (`Add to Invoice` — All-Tasks Completion Required):** Client ko Parent/child selection **Invoice** tab tak **BLOCKED** rehta hai jab tak **har ek individual child task** complete ho kar Master work order **`Completed`** status mein na pahanch jaye (`Cannot invoice until the master work order is completed`).

4. **Direct Accounting Bypass:**
   - One-time project work orders ko **`Workorders > Actions`** se directly **`Add to Invoice`** / **`Add to Bill`** karne par aapko **`Service History`** page par jaane ki zaroorat nahi padti.

```mermaid
flowchart TD
    EST["Approved / Accepted Project Estimate"] -->|"Click Create Work Order"| MOD{"Workorder Mode"}
    MOD -->|"Standard (Default)"| STD["1 Standalone Work Order - Form with Sitefotos Workorder Systems field required"]
    MOD -->|"Parent+Child Toggle"| PAR["1 Master Parent Placeholder + Multiple Child Tasks (Workorder 1, 2...)"]
    PAR -->|"Check items + Assign To Workorder"| SPL["Each Child gets own Assignee, NTEs, Form, Dates & Lines"]
    STD --> EXE["Field completes via App (or Office via Submit Web Form)"]
    SPL --> EXE
    EXE --> ROL{"Are ALL Child Tasks Completed?"}
    ROL -->|"Some Open, Some Completed"| INP["Master Status = IN_PROGRESS"]
    ROL -->|"All Completed"| CMP["Master Status = COMPLETED"]
    INP -->|"Workorders > Actions > Add to Bill"| BIL["ALLOWED: Completed Child Tasks can be Billed immediately"]
    INP -->|"Workorders > Actions > Add to Invoice"| BLK["BLOCKED: Cannot invoice until Master & all Tasks are Completed"]
    CMP -->|"Workorders > Actions > Add to Invoice"| INV["ALLOWED: Client Invoice ready"]
```

---

### 3. Practical Tips (Kaam Ki Baatein)
- **`SWO Template` (`Workorder Systems > Sitefotos`) verify karein:** Agar Work Order create karne par services carry na hon ya crew ko sahi form na mile, toh check karein ke chosen template mein **`Workorder Systems > Sitefotos`** field laga hua hai.
- **Contractor payment rukne mat dein:** Agar ek bada project chal raha hai aur ek subcontractor ne apna part (`Task`) khatam kar diya hai, toh **`Workorders > Actions > Add to Bill`** se uska bill turant process kar dein — baaki tasks ke khatam hone ka intezar sirf client **Invoice** ke liye karna hota hai.
- **Direct Workorder Accounting use karein:** One-time projects ke liye har dafa `Service History` par jaane ke bajaye **`Workorders`** list se hi **`Add to Invoice`** / **`Add to Bill`** use karein taake tracking aur billing ek hi screen se ho.
- **Field app failure par Web Form backup:** Agar technician ya contractor ka phone kaam na kare, toh **`Workorders`** ke **`Actions`** mein **`Submit Web Form`** icon se office se hi service submit kar dein.

---

## 25. Resource Catalog: How to Import Data
- **Source:** [Resource Catalog: How to Import Data](https://help.sitefotos.com/articles/resource-catalog-how-to-import-data)
- **Last Updated:** December 19, 2026

### Quick Summary (Urdglish)
Agar aapko apna existing catalog Excel se bulk mein Sitefotos mein daalna hai taake ek-ek item manually na banana pade, toh **`Resources > Resource Catalog`** par **`Import`** wizard use karein (4 steps: **Upload → Map columns → Handle matches → Import**). File strictly **`.xlsx`** format mein honi chahiye, aur **QuickBooks users** ko **`Import`** ke bajaye **`QuickBooks`** button use karna chahiye taake har item QuickBooks se linked rahe!

---

### 1. Step-by-Step Guide (Urdglish mein)

#### Prerequisites (Shuru Karne Se Pehle)
- **QuickBooks Check:** Agar aap QuickBooks use karte hain toh catalog bar par **`Import`** ki jagah **`QuickBooks`** button click karein taake items QuickBooks ke saath synced rahein.
- **Official `.xlsx` Template:** Import wizard mein **`Download Template`** button se official spreadsheet template download karein aur apni final file ko **strictly `.xlsx`** mein save karein.
- **Required Columns:** `Category`, `Trade`, `Service Type`, `Item Name`, `Unit`, `Price`, aur `Start Date`.

![Resource Catalog top bar showing Import and QuickBooks buttons](./images/onboarding-guides/resource-catalog-import-quickbooks.png)

---

#### 4-Step Import Wizard

1. **Access & Step 1 — Upload:**
   - Left sidebar mein **`Resources > Resource Catalog`** kholein aur top par **`Import`** button click karein.
   - `"Drag your Resource Catalog file here"` box mein apni **`.xlsx`** file drag-and-drop karein ya click karke browse karein (`Download Template` yahin top-right par milta hai).

![Import button on Resource Catalog toolbar](./images/onboarding-guides/resource-catalog-import-button.png)

![Step 1 Upload screen for .xlsx file and Download Template](./images/onboarding-guides/resource-catalog-import-upload.png)

2. **Step 2 — Map Columns:**
   - System aapki spreadsheet columns ko Resource Catalog fields se khud match karne ki koshish karega.
   - Har column carefully check karein. Agar koi **required field (`*`)** (`Category`, `Trade`, `Service Type`, `Item Name`, `Unit`, `Price`, `Start Date`) unmapped reh gayi toh upar orange error **`"Required fields not mapped"`** aayega.
   - Dropdown se sahi catalog field select karein (ya kisi extra column ko chhodne ke liye **`Don't import`** chunein), phir blue **`Continue →`** dabayein.

![Step 2 Map columns matching spreadsheet columns to Catalog Fields](./images/onboarding-guides/resource-catalog-import-map-columns.png)

3. **Step 3 — Handle Matches (Duplicate Audit):**
   - System aapki file mein existing catalog items ke saath matches scan karta hai: pehle **Item ID** se, aur agar ID na ho toh **Trade + Service Type + Item Name** ke combination se.
   - Match milne par option chunein:
     - **`Add all Items as New`**: Saari rows naye items ke taur par add karega (sabko aaj ki **Start Date** milegi).
     - **`Skip Matches`**: Existing matching items ko skip karega taake duplicates na banein.
     - **`Update Matches`** *(UI mein visible)*: Existing item pricing update karega aur aaj ki nayi **Start Date** lagayega.
   - **`Start Import`** button click karein.

![Step 3 Handle matches showing Add all Items as New, Skip Matches, and Update Matches](./images/onboarding-guides/resource-catalog-import-handle-matches.png)

4. **Step 4 — Review the Import Audit:**
   - Import khatam hone par **`Import Complete`** screen batati hai ke kitne items **Imported** hue aur kitne **Skipped** hue.
   - Agar kuch rows skip hon (jaise ghalt unit `'SQFT'` ki wajah se unrecognized unit error), toh **`Skipped rows`** dialog mein har failed row ka exact reason likha aata hai.
   - Agar sab sahi import ho jaye toh clean green check aur **`Done`** button dikhta hai.

![Import Complete audit screen listing skipped rows and unit errors](./images/onboarding-guides/resource-catalog-import-skipped-audit.png)

![Import Complete success screen showing all items imported and Done button](./images/onboarding-guides/resource-catalog-import-complete.png)

---

### 2. How the System Actually Works (System Logic)

1. **QuickBooks Link Branch vs. Standalone Catalog Import:**
   - **`Import`** button standalone bulk records banata hai (`Excel/spreadsheet` source se), jabke **`QuickBooks`** button accounting-linked sync pipeline use karta hai — isliye QuickBooks customers ko `QuickBooks` flow lena chahiye taake ID sync/link barqarar rahe.

2. **Strict File & Schema Validation Gates:**
   - **Upload Gate:** Sirf **`.xlsx`** format accepted hai.
   - **Column Mapping Gate:** Saari 7 required fields (`Category`, `Trade`, `Service Type`, `Item Name`, `Unit`, `Price`, `Start Date`) mapped hona zaroori hai — unmapped hone par **`Required fields not mapped`** error aage badhne se rokta hai.

3. **Two-Tier Duplicate Detection Engine (`Handle matches`):**
   - Step 3 mein system do keys check karta hai:
     1. Agar row mein **`Item ID`** diya ho → existing **Item ID** se match karta hai.
     2. Agar **`Item ID`** blank/absent ho → **(`Trade` + `Service Type` + `Item Name`)** ke composite key se existing items match karta hai.
   - Phir user choice (**Add all Items as New** / **Skip Matches** / **Update Matches**) decide karti hai ke match par nayi row bane (today's start date), skip ho, ya pricing + today's start date update ho.

4. **Partial-Commit Row-Level Validation (`Import` Audit):**
   - Poori file ek saath fail hone ke bajaye system **row-by-row** validate aur commit karta hai: valid rows import ho jati hain (e.g., `1 IMPORTED`), aur invalid fields wale rows (e.g., unknown `Unit` like `"SQFT"` jo system ke recognized units mein nahi hai) **`SKIPPED`** bucket mein chale jaate hain apni exact error reason ke saath — taake aap sirf failed rows fix karke dubara upload kar sakein.

```mermaid
flowchart TD
    QB{"Use QuickBooks?"} -->|"Yes"| QBS["Resource Catalog > QuickBooks Button (Keeps QB Link)"]
    QB -->|"No (Spreadsheet Import)"| IMP["Resource Catalog > Import Button"]
    IMP --> S1["Step 1 Upload: Official .xlsx Template (.xlsx only)"]
    S1 --> S2{"Step 2 Map Columns: All 7 Required Fields Mapped?"}
    S2 -->|"No"| ERR["Orange Alert: Required fields not mapped"]
    S2 -->|"Yes"| S3["Step 3 Handle Matches: Scan Item ID OR Trade + Service Type + Item Name"]
    S3 --> ACT{"Match Strategy"}
    ACT -->|"Add all Items as New"| NEW["Insert all rows (Start Date = Today)"]
    ACT -->|"Skip Matches"| SKP["Ignore matching rows, insert only new"]
    ACT -->|"Update Matches"| UPD["Update item pricing + Apply Start Date = Today"]
    NEW --> S4["Step 4 Row-by-Row Validation & Partial Commit"]
    SKP --> S4
    UPD --> S4
    S4 -->|"Valid Row"| OK["Imported Count +1"]
    S4 -->|"Invalid Field (e.g. Unrecognized Unit)"| FAIL["Skipped Rows Log + Exact Reason"]
```

---

### 3. Practical Tips (Kaam Ki Baatein)
- **Hamesha `Download Template` aur Recognized Units use karein:** Unit column mein system ke existing recognized units hi likhein (jaise `'SQFT'` ghalat hone par rows skip hui thin — pehle template aur existing catalog units dekh lein).
- **Upload se pehle Spreadsheet clean karein:** Typos, extra duplicate lines aur formatting issues pehle hi spreadsheet mein scrub karne se Step 3 aur Step 4 bilkul smooth nikalte hain.
- **Agar kuch rows skip ho jayein:** Poori file dubara banane ke bajaye `Skipped rows` ke exact error message dekh kar sirf woh rows spreadsheet mein fix karein aur corrected rows dubara import karein (**`Skip Matches`** use karke purane imported items duplicate hone se bacha sakte hain!).
- **Unused columns par `Don't import` lagayein:** Agar aapki sheet mein internal columns hain (jaise `Used In`) jinki catalog mein zaroorat nahi, toh dropdown se **`Don't import`** choose kar lein.

---

## 26. Service Forms and T&M Forms, Step by Step
- **Source:** [Service Forms and T&M Forms, Step by Step](https://help.sitefotos.com/articles/service-and-tm-forms)
- **Last Updated:** December 19, 2026

### Quick Summary (Urdglish)
Sitefotos mein **Service Form** crews ko field work report karne deta hai, aur **T&M (Time & Materials) Form** saath mein hours, people, equipment aur materials bhi capture karta hai taake billing **`hours × rate × people`** aur per-item rates par ho sake. Dono forms **Form Builder** (`Forms`) mein ek hi tarah bante hain! Sabse zaroori rule: **kabhi bhi ordinary `Checkboxes` se services mat lagayein** — sirf dedicated **`Service`** aur **`Material`** fields hi **Service History** aur **Pricing Contracts** mein records banati hain!

---

### 1. Step-by-Step Guide (Urdglish mein)

#### Before You Start
- Saari services aur materials pehle se **`Resources > Resource Catalog`** mein sahi **`Service Type`** ke saath maujood honi chahiye *(pricing **`Service Type`** par contract row se match hoti hai)*.
- Jis site ke liye form banana hai woh pehle se bani ho, aur aap **`Forms`** page khol sakte hon.

---

#### Step 1 & Step 2: Form Banana aur Fields Lagana (`Forms > + New Form`)
1. Left menu mein **`Forms`** par jayein aur **`+ New Form`** click karein.
2. Right par **`Form Info`** ke neeche **`Form Name`** (e.g., `T&M Form`) aur **`Select Trade`** (e.g., `Snow removal`) set karein.
3. Left palette se fields phone preview par drag karein, har field par click karke settings bhar kar **`Apply`** dabayein:
   - **`Photo`**: Before photos ke liye (`Required` tick karein agar photo lazmi ho).
   - **`Service`**: **`Choose Service(s)`** mein Resource Catalog se services select karein. **`Service type`** dropdown mein choose karein:
     - **`Checkbox`**: Crew kaam khatam hone par tick karta hai.
     - **`People/Hours`**: Crew us service par kitne log (`People`) aur kitne ghante (`Hours`) lage woh darj karta hai.
   - **`Material`**: Salt ya de-icer ki quantity (`Qty` + `Unit`, e.g., `Ton` / `Bag`) record karne ke liye. Agar material quantity kisi **khaas service se link** karni ho, toh us `Service` field ke **conditional tool** (branching icon) se **`Material`** field usi service ke **andar** add karein aur **`Choose Material(s)`** select karein. *(Billed materials ke liye neeche T&M rule dekhein!)*
   - **`Panel`** (fields group karne ke liye) aur ek aur **`Photo`** (after photos ke liye).
4. Right side settings complete karein aur **`Save`** dabayein:
   - **`Permissions`**: **`Who can use this form`** (`Everyone`, specific people, ya contractors) aur **`Form applies to these sites`**.
   - **`Compliance`**: **`Require Check In / Out`** tick karein taake site par check-in/out time record ho *(optional: `Alert if not checked out after` set karein; `Disable Upload From Gallery` agar proof photos sirf app camera se chahiye)*.
   - **`Email Recipients`**: Decide karein form report email kisko milegi (`App user`, `Assigned Contractor`, `Manager 1–3`, `Client 1–3`, `Enter Other Recipient Emails`).

![Form Builder showing Service, Material, Crew Lead, Permissions, Compliance, and Email Recipients](./images/onboarding-guides/service-tm-forms-builder-overview.png)

![Service field settings popover with Choose Service(s), Service type, and conditional tool](./images/onboarding-guides/service-tm-forms-service-settings.png)

![Material field nested conditionally inside a Service field to capture Unit and Qty](./images/onboarding-guides/service-tm-forms-material-settings.png)

---

#### Step 3: Isko T&M (Time & Materials) Form Banana
Ek normal Service Form ko T&M billing ke liye ready karne ki 6 settings:
1. **`Hours` (`Require Check In / Out`):** **`Require Check In / Out`** ON rakhein. **`Per Hour`** contract rows ke liye hours check-in aur check-out timestamps se aate hain — jab tak line par khud hours enter na kiye jayein.
2. **`People/Hours` per Service:** Hourly services par **`Service type = People/Hours`** rakhein. **`Per Hour`** pricing formula: **`hours × rate × people`** *(kabhi bhi contract row ke `Minimum` se kam nahi hogi)*.
3. **`Equipment` Setup (Two Options):**
   - T&M billing ke liye har equipment (e.g., `Truck with V-Plow`, `Small Loader with 12' Box`) ko Resource Catalog mein **`Service`** category ke andar sahi **`Service Type`** ke saath banayein — tabhi `Service History` aur reported people/hours sahi calculate aur bill hote hain.
   - *(Optional)* Ya **`Per Hour`** contract row (e.g., `Push Lots`) ke **`Equipment`** column mein wahi equipment add kar dein — phir service line us equipment ka hourly rate use karke invoice/bill par ja sakti hai.
4. **Billed Materials vs. Tracked-Only Materials:**
   - **Chargeable Material** (e.g., salt by the ton jo bill karna hai): Resource Catalog mein isko bhi **`Service`** ke taur par banayein, **`Service Type`** aur contract rate ke saath.
   - **Tracked-Only Material** (sirf quantity record karni hai): Form Builder mein **`Service`** field ke andar **conditional tool** se **`Material`** field lagayein — crew ki entered quantity `Service History` mein us service ki row par **`Material Unit`** column mein dikhegi!
5. **`Crew Lead` Block:** Jab ek crew lead poori team ki taraf se report karta hai toh **`Crew Lead`** drag karein — field mein crew lead `+` dabakar har **`Employee`** ka alag block aur uske kiye hue services/materials add kar sakta hai.

![Crew Lead block containing Employee selector and nested services and materials](./images/onboarding-guides/service-tm-forms-crew-lead.png)

---

### 2. How the System Actually Works (System Logic)

1. **`Service` & `Material` Ledger Creation vs. Ordinary `Checkboxes`:**
   - Form submission par backend sirf **`Service`** fields ko **Service History** rows mein convert karta hai (aur nested **`Material`** quantities ko us service row ke **`Material Unit`** column mein attach karta hai). Ordinary **`Checkboxes`** sirf plain form text/answers rehte hain aur kabhi Service History ya Invoice/Bill records create nahi karte.

2. **`Service Type` + `Select Trade` Contract Lookup:**
   - Pricing calculate karte waqt system form par selected **`Select Trade`** aur submitted item ki **`Service Type`** (plus equipment/material aur visit date) dekh kar site ke active **Pricing Contract** ki matching row dhoondta hai. Isliye **"one form per trade"** aur consistent naming zaroori hai.

3. **T&M Time-Source Precedence & `Per Hour` Math Engine:**
   - **Hour Resolution:** Agar user ne service line par (`People/Hours`) khud hours enter kiye hon toh woh use hote hain; warna **`Require Check In / Out`** ke session duration se **`hours`** calculate hote hain! Agar dono missing hon, toh hourly service par hours missing reh jate hain (approve karne se pehle `Service History` mein edit karne padte hain).
   - **Pricing Formula:** `Line Price = max(Minimum, hours × rate × people)`.

4. **Two Pathways for Equipment & Materials:**
   - **Billable Line (`Service` Catalog Item -> Contract Row):** Ek standalone priced row banti hai invoice/bill ke liye (ya contract `Equipment` column ke zariye hourly equipment rate pick hota hai).
   - **Non-Billable Usage Tracking (`Conditional Material` inside `Service`):** Alag billing line nahi banti — quantity sirf parent Service History row ke **`Material Unit`** column mein attach ho jati hai.

```mermaid
flowchart TD
    FB["Form Builder: Select Trade (One Form Per Trade) + Compliance (Require Check In/Out)"] --> FLD{"Field Type Dragged"}
    FLD -->|"Ordinary Checkboxes"| NO["Form Answer Only — NO Service History Record!"]
    FLD -->|"Service Field (Checkbox OR People/Hours)"| SRV["Service Catalog Items + Optional Crew Lead (Per-Employee Block)"]
    SRV -->|"Conditional Tool -> Material"| MAT["Quantity Saved in Parent Service History Row (Material Unit)"]
    SRV -->|"T&M Equipment / Charged Material Set as Service"| SUB["App Submission (or Web Form)"]
    MAT --> SUB
    SUB --> HRS{"Hours Source for Per Hour?"}
    HRS -->|"Line Hours Entered (People/Hours)"| H1["Uses Line Hours"]
    HRS -->|"No Line Hours"| H2["Uses Check-In / Check-Out Duration"]
    H1 --> CALC["Match Site Pricing Contract (Trade + Service Type + Equipment + Date)"]
    H2 --> CALC
    CALC -->|"Per Hour"| MATH["Price = max(Minimum, hours x rate x people)"]
    CALC -->|"No Contract Match / Date Gap"| NOP["No Price Shown in Service History"]
```

---

### 3. Practical Tips (Kaam Ki Baatein)
- **Naming ek jaisi rakhein:** Resource Catalog, Form Builder aur Pricing Contract mein services aur equipment ke naam bilkul same rakhein taake mismatch na ho.
- **Har Trade ka alag Form banayein (`One form per trade`):** Snow Removal aur Landscaping ko ek hi form mein mix na karein, warna pricing contracts match karne mein error aa sakta hai.
- **Rollout se pehle ek Site par Test karein:** Poori company ko deploy karne se pehle ek test site par form submit karein aur **`Service History`** khol kar check karein ke har line par **`hours`**, **`Material Unit`**, aur **`Price`** sahi aaye ya nahi.
- **Troubleshooting Quick Checks:**
  - *No price showing?* → Site ke Pricing Contract par `Service Type` / equipment / material aur contract dates check karein.
  - *Crew ko form nahi dikh raha?* → Check karein: `Form applies to these sites`, `Who can use this form`, aur form **Active** hai ya nahi.
  - *Hourly service par hours missing?* → `Require Check In / Out` ON karein, ya approve karne se pehle `Service History` mein hours darj karein.

---

## 27. Internal vs External Contractors
- **Source:** [Internal vs External Contractors](https://help.sitefotos.com/articles/internal-vs-external-contractors)
- **Last Updated:** December 19, 2026

### Quick Summary (Urdglish)
Sitefotos mein **2 tarah ke Contractors** hote hain, aur unka farq is baat se hota hai ke unka crew mobile app mein **kiski Company ID** se login karta hai:
1. **Internal Contractors** (1099 workers ya aapki subcontracted jobs par doosre owners ki properties par kaam karne wali companies): Yeh **aapki Company ID** se app mein sign in karte hain — inke liye koi naya Sitefotos account create ya link nahi hota, aur aap hi inhein sites/routes dete hain.
2. **External Contractors** (proper independent companies): Yeh **apni khud ki Company ID** se sign in karte hain — ya aap inka existing account (**32-character Long Company ID** se) link karte hain, ya **`Create Sitefotos Account`** se inka naya account banate hain. **Sabse zaroori rule:** Sitefotos **double subcontracting** allow nahi karta!

---

### 1. Side-by-Side Comparison & Decision Rules

| Aspect | Internal Contractor | External Contractor |
|---|---|---|
| **Kaun hote hain?** | 1099 individuals, ya companies jo aapke client/third-party owned properties par kaam karein | Companies jinka apna Sitefotos account hai, ya Sitefotos par nayi companies |
| **Sitefotos Account** | Khali chhorein — na create, na link | **Link** (32-char Long Company ID se) ya **Create** (`Create Sitefotos Account`) |
| **App Sign-In ID** | **Aapki Company ID** (`Settings > Profile`) | **Unki apni Company ID** |
| **Visibility Limit** | **Sites** + **Routes** assign karein (employees ki tarah) | Sirf **`+ Assign Sites`** se share ki gayi sites dekhte hain |
| **Routes** | Aap **`Routes`** mein assign karte hain | Apne web account mein khud apni routes manage karte hain |

> **Double Subcontracting Restriction:** Sitefotos double subcontracting allow **nahi** karta. Jo properties aap khud own nahi karte (kisi aur ke liye service karte hain), wahan agar aap kisi company ko bhej rahe hain toh woh **Internal Contractor** ban kar aapki Company ID se hi kaam karegi — chahe us company ka apna Sitefotos account pehle se ho (crew apni app se sign out karke aapki Company ID se sign in karega).

---

### 2. Step-by-Step Setup (`CRM > Contractors`)

#### Step 1: Contractor Profile & Trades (`+ New Contractor`)
1. **`CRM > Contractors`** par jayein aur **`+ New Contractor`** click karein.
2. **Profile** bharein: `First Name`, `Last Name`, `Company`, aur `Email`.
3. **`Contractor Trades`** mein woh trades select karein jin par woh kaam karte hain.

#### Step 2: Type ke Mutabiq Account Setup Chunein

![Contractor record showing Sitefotos Account section and + Assign Sites](./images/onboarding-guides/internal-vs-external-contractors-record.png)

- **Step 2a — Internal Contractor:**
  1. **`Sitefotos Account`** section bilkul **khali chhod dein** (na Create dabayein, na ID paste karein) aur **`Save`** karein.
  2. Unhein app sign-in ke liye **aapki Company ID** (`Settings > Profile` se) dein.
  3. Unhein kaunsi sites dikhen yeh control karne ke liye **`Routes`** module (`Route is assigned to`) mein routes assign karein.

- **Step 2b — External Contractor (Jinka Pehle Se Sitefotos Account Hai):**
  1. Unse unka **32-character Long Company ID** maangein *(Short ID linking ke liye kaam **nahi** karta!)*.
  2. **`Sitefotos Account`** mein **`Sitefotos Contractor ID`** field par paste karein (**`Create Sitefotos Account` click na karein**).
  3. Field ke **bahar kahin bhi click** karein — **`Sitefotos Contractor ShortID`** khud update ho jayega.
  4. **`Save`** dabayein — contractor ko email mil jayegi ke woh aapke subcontractor ke taur par add ho gaye hain.

- **Step 2c — External Contractor (Jo Sitefotos Par Naye Hain):**
  1. **`Sitefotos Account`** section mein **`Create Sitefotos Account`** click karein (`Contractor ID` aur `ShortID` auto-fill ho jayenge aur unhein welcome email app links + Company ID ke saath chali jayegi).
  2. **`Save`** dabayein.
  3. Agar dubara email chahiye toh **`Resend Welcome Email`** button use karein *(yeh account exist karne par dikhta hai, aur Sitefotos ek contact ko **har ghante mein max 1 welcome email** bhejta hai)*.

#### Step 3: Kaam, Forms aur Rates Assign Karein
1. **Sites Assign Karein (`+ Assign Sites`):** Contractor record ke **`Sites`** section mein **`+ Assign Sites`** click karein. External contractor sirf yahi assigned sites dekh sakta hai.
2. **Forms Share Karein (`Form Builder`):** Form settings mein **`Who can use this form`** par contractors (ya us specific contractor) ko include karein, aur **`Form applies to these sites`** check karein. *(External contractor apni team mein khud decide karta hai kaun woh form dekhe — default sab dekhte hain.)*
3. **Contractor Rates Set Karein (`+ Add Contract`):** Contractor record ke **`Pricing Contracts`** section mein **`+ Add Contract`** click karke har **Site + Trade** ke liye contractor contract banayein.

---

### 3. How the System Actually Works (System Logic)

1. **Tenant Isolation via App Login `Company ID`:**
   - Mobile app login par **Email + Company ID** yeh decide karta hai ke user kis company workspace ke andar kaam kar raha hai:
     - **Your `Company ID` (Internal Contractor):** Crew seedha aapke tenant environment mein chalta hai; aapki `Routes` aur `Sites` permissions directly un par apply hoti hain.
     - **Their `Company ID` (External Contractor):** Crew apne khud ke vendor tenant mein chalta hai; woh sirf wahi sites dekhta hai jo aapne cross-account **`+ Assign Sites`** se share ki hon (aur unki routes woh apni company side par chalate hain).
   - Dono cases mein unki submitted services aapki **`Service History`** mein aati hain aur unke Contractor Contract se price hoti hain.

2. **Database Lookup Trigger on Blur (Long ID vs. Short ID):**
   - Linking karte waqt **32-character Long Company ID** hi cross-company account resolution karta hai, aur **field se bahar click (blur event)** par system **`Sitefotos Contractor ShortID`** refresh karke account link verify karta hai. Bina bahar click kiye save karne ya Short ID dalne se linking fail hoti hai.

3. **Rate-Limited Welcome Notification & No-Duplicate Rule:**
   - Existing Sitefotos contractor ka naya duplicate account nahi banana chahiye — Link use karein (siwaye us property ke jo aap own nahi karte).
   - **`Resend Welcome Email`** button server-side **1 email per contact per hour** rate limit follow karta hai.

```mermaid
flowchart TD
    DEC{"Is work on a property you DO NOT own (servicing for someone else)?"} -->|"Yes (No Double Subcontracting)"| INT["Setup as INTERNAL Contractor: Leave Sitefotos Account Blank + Give YOUR Company ID"]
    DEC -->|"No (Your Owned / Direct Client Sites)"| EXQ{"Do they already have a Sitefotos account?"}
    EXQ -->|"No (New to Sitefotos)"| CRE["Step 2c: Click Create Sitefotos Account (Resend max 1/hr) -> Uses THEIR Company ID"]
    EXQ -->|"Yes (Existing Account)"| LNK["Step 2b: Paste 32-char Long Company ID (NOT Short ID) + Click Outside Field -> Verify ShortID updates -> Save"]
    INT --> VISI["Controls Visibility via YOUR Routes & Sites"]
    CRE --> VISE["Assign Sites (+ Assign Sites) + Share Forms + Add Contractor Pricing Contract"]
    LNK --> VISE
    VISI --> SH["Crew reports in App -> Lands in YOUR Service History & Priced by Contractor Contract"]
    VISE --> SH
```

---

### 4. Practical Tips & Troubleshooting (Kaam Ki Baatein)
- **Compliance Green Hone Ka Wait Karein:** Kaam assign karne se pehle contractor record par check kar lein ke **`Compliance Status`** green hai aur insurance COI (`Files/Docs`) updated hai.
- **Link karein, Duplicate na banayein:** Agar company pehle se Sitefotos par hai toh hamesha unke **32-character Long Company ID** se link karein — naya account mat banayein (siwaye third-party properties ke jahan unhein aapki Company ID se sign in karna hoga).
- **Linking kaam na kare toh:** Check karein ke 32-char Long ID paste ki thi (Short ID nahi) aur **`Save`** se pehle field ke bahar click karke `ShortID` update dekha tha.
- **Crew ko ghalt sites dikhein ya aapki sites na milein:** Pata karein crew ne app mein **kiski Company ID** se sign in kiya hai — internal jobs ke liye aapki ID, external ke liye apni ID; dono type ka kaam karne wale crews ko switch karne par sign out karke doosri Company ID se sign in karna padta hai.
- **Contractor ko Work Order ya Site na dikhe:** Site par unki company assigned hona zaroori hai — **`+ Assign Sites`** aur active **`Who can use this form`** zaroor check karein.

---

## 28. Pricing, Invoicing and Billing, Phase 5: Payroll in Time Tracking
- **Source:** [Pricing, Invoicing and Billing, Phase 5: Payroll in Time Tracking](https://help.sitefotos.com/articles/pricing-invoicing-billing-phase-5)
- **Last Updated:** December 19, 2026 *(Article updated December 11, 2026)*

### Quick Summary (Urdglish)
Yeh *Pricing, Invoicing and Billing* series ka **Phase 5 of 5** hai! Jab aapka apna **Employee** koi service report karta hai, toh us par **Client price** banti hai lekin **koi Contractor price / Bill nahi banta** — employees ko pay **`Time Tracking`** ke zariye milta hai (har service ke specific rate aur aapke account ke **Overtime** + **Labor Burden** rules ke hisaab se).

---

### 1. Step-by-Step Guide (Urdglish mein)

#### Before You Start
- Har employee ke record par **`Pay Rates`** card mein unke rates (`Trade`, `Service Type`, `Equipment`, aur `Default`) set hon.
- **`Settings > Time Tracking`** mein account ke **Overtime rules** (daily/weekly threshold & multiplier) aur **Labor Burden** multiplier set hon.

#### Steps (`Time Tracking > Employee View`)
1. Left menu mein **`Time Tracking > Employee View`** kholein aur apni pay-period dates select karein.
2. Har employee ki row par **`Regular Hours`**, **`Overtime Hours`**, **`Total Hours`**, **`Shifts`**, aur **`Total Payroll`** dekhein.
3. Kisi employee ki ek-ek service ki calculation dekhne ke liye uski row par **`Breakdown`** click karein (`Payroll Breakdown` modal khul jayega).

![Payroll Breakdown modal opened from Employee View showing Rate Matched On, Reg Hrs, OT Hrs, and Total Payroll](./images/onboarding-guides/pricing-phase-5-payroll-breakdown.png)

---

### 2. How Pay Is Calculated & System Logic

1. **Rate Lookup Precedence (`Pay Rates` Hierarchy):**
   - Har reported service par system sabse specific match pehle check karta hai:
     1. Employee **`Pay Rates`** card par exact **`Trade + Service Type + Equipment`** match.
     2. Agar specific match na ho, toh Employee ka **`Default`** rate fallback ke taur par lagta hai.
   - `Payroll Breakdown` ka **`Rate Matched On`** column exact batata hai ke kaunsa rule match hua *(aur agar time sirf clocked ho bina service log kiye, toh `"Clocked time not logged to a service"` dikhta hai)*.

2. **Gross Pay vs. Real Labor Cost (`Labor Burden`):**
   - **Gross Pay:** `Hours × Pay Rate` (plus overtime multiplier agar applicable ho).
   - **Labor Cost:** Gross Pay ko **`Settings > Time Tracking`** wale **Labor Burden** multiplier se multiply karke nikalta hai.
   - *Example:* Spring Cleanup par **`$30/hr`** × **`2 hours`** = **`$60` gross**. Agar Labor Burden **`1.20`** ho, toh real labor cost **`$72`** hogi.

3. **Overtime Rules Engine (`Multiplier` + `Thresholds`):**
   - System account ke configured OT multiplier (e.g., **`1.5x`**) par daily ya weekly threshold apply karta hai:
   - *Weekly OT Example (`$25/hr`, weekly OT after `40 hrs`):* `42-hour week` = `40 × $25 + 2 × $37.50` = **`$1,075`**.
   - *Daily OT Example (`$25/hr`, daily OT after `8 hrs`):* `10-hour day` = `8 × $25 + 2 × $37.50` = **`$275`**.
   - Weekly threshold cross hone ke baad koi `15-minute` (`0.25 h`) visit aaye, toh woh poori **`0.25 h` overtime** par pay hoti hai.

4. **Multi-Service Visit Time Splitting (Paid Hours == Clocked Hours):**
   - Jab ek hi site visit par crew **ek se zyada services** submit karta hai, toh system visit ke total time ko **un service lines ke beech split** karta hai taake paid hours clocked hours se zyada na hon!
   - *Example:* **`45-minute` (`0.75 h`)** ke work order visit par **2 service lines** reported hon, toh har line **`0.375 h`** pay hogi (`0.375 + 0.375 = 0.75 h`), na ke dono par full `0.75 h`!

```mermaid
flowchart TD
    EMP["Employee Reports Service (Client Price Only, No Contractor Bill)"] --> TT["Time Tracking > Employee View -> Select Pay Period"]
    TT --> HRS{"Did Visit Have Multiple Service Lines?"}
    HRS -->|"Single Service"| H1["Uses Visit Duration"]
    HRS -->|"Multiple Services (e.g. 45 min, 2 lines)"| H2["Splits Visit Time Across Lines (0.375 h + 0.375 h so Paid == Clocked)"]
    H1 --> RT{"Pay Rate Match Order"}
    H2 --> RT
    RT -->|"1. Match Found"| R1["Trade + Service Type + Equipment Specific Rate"]
    RT -->|"2. No Match"| R2["Employee Default Pay Rate"]
    R1 --> OT{"Crossed Daily or Weekly OT Threshold?"}
    R2 --> OT
    OT -->|"Regular Hrs"| PAY["Base Rate (e.g. 1.0x)"]
    OT -->|"Overtime Hrs"| PAYO["Account OT Multiplier (e.g. 1.5x)"]
    PAY --> BRD["Multiply Gross Payroll by Labor Burden (Settings > Time Tracking) = Real Labor Cost"]
    PAYO --> BRD
```

---

### 3. Practical Tips & Troubleshooting (Kaam Ki Baatein)
- **Specific rates + Default fallback set rakhein:** Jo kaam alag pay karte hain unke liye employee **`Pay Rates`** mein **`Trade + Service Type (+ Equipment)`** specific rates dalen, aur baaki har kaam ke liye ek **`Default`** rate lazmi rakhein.
- **Labor Burden verify karein:** `Settings > Time Tracking` mein apna **Labor Burden** check karein taake `Services View` aur payroll labor cost reports aapke asli employer costs match karein.
- **Agar kisi visit ki pay kam lage:** Sabse pehle employee ki row par **`Breakdown`** open karein — agar visit par multiple services submit huin toh visit duration un lines par split hui hogi!
- **Agar expected rate na aa raha ho:** Employee ke **`Pay Rates`** card mein **`Trade + Service Type + Equipment`** check karein — system sabse specific match pehle uthata hai, aur match na hone par **`Default`** par fallback karta hai.

---

## 29. Pricing, Invoicing and Billing, Phase 3: Approve, Invoice and Bill
- **Source:** [Pricing, Invoicing and Billing, Phase 3: Approve, Invoice and Bill](https://help.sitefotos.com/articles/pricing-invoicing-billing-phase-3)
- **Category:** Onboarding Guides | **Last Updated:** December 19, 2026 *(Article updated December 18, 2026)*

### 1. Quick Summary (Asaan Lafzon Mein)
Yeh **Pricing, Invoicing and Billing** series ka **Phase 3 (5 mein se)** hai. **`Service History`** mein statuses **`Logged`**, **`Approved`**, **`Invoiced`**, aur **`Billed`** hote hain; **`Locked`** accounting ke liye approved service ko freeze karta hai; aur **`Invoiced & Billed`** final status hai *(jabke **`Rejected`** service par koi price nahi rehti)*. Client **Invoices** aur contractor **Bills** bilkul **unhi same approved lines** se bante hain, taake bill hamesha usi kaam se match kare jo client ko invoice hua hai.

---

### 2. Step-by-Step Guide (Urdglish mein)

#### Before You Start
- **Phase 1** complete karein ([Pricing Contracts and How Services Are Priced](https://help.sitefotos.com/articles/pricing-invoicing-billing-phase-1)).
- Aapke role ke paas **`Service History`** aur **`Accounting`** ka access hona chahiye.
- **`Accounting Settings > Payment Terms`** mein default payment terms set kar lein taake woh khud fill hon ([Payment Terms](https://help.sitefotos.com/articles/payment-terms)).

#### Steps: Approve Se Unsent Invoice & Bill Tak
1. **`Service History` Filter Karein:** Apne billing period aur sites ke mutabiq filter lagayein. Check karein ke har line par **client price** aur *(agar kaam subcontracted ho)* **contractor price** maujood ho.
2. **Services Approve Karein:** Lines select karein aur **`Actions > Approve services`** chunein. Confirmation message aayega *(jaise `"33 service(s) updated successfully"`)* — sirf **`Approved`** ya **`Locked`** service hi invoice/bill par ja sakti hai.
3. **Invoice Banayein (`Actions > Add to invoice`):**
   - Approved lines select karke **`Actions > Add to invoice`** chunein.
   - **`By Company`** ya **`By Site`** grouping chunein, aur **`Payment Terms`** check karein *(yeh contract → client → account default se pre-selected hoti hain aur note source dikhata hai; is batch ke liye badal bhi sakte hain)*.
   - **`Select Invoice Grouping Method`** window mein **`Create ... Invoice`** dabayein. Invoice numbers **`INV-2026-92`** jaise bante hain.
4. **Bill Banayein (`Actions > Add to bill`):**
   - Wahi lines select rakh kar **`Actions > Add to bill`** chunein, **`By Contractor`** ya **`By Site`** aur **`Payment Terms`** check karke bills banayein (`BILL-2026-58` jaise numbers bante hain).
5. **Accounting Mein Review Karein:** **`Accounting > Invoices`** aur **`Accounting > Bills`** kholein — har row par number, financial status, client/contractor, site, date, payment terms, due date, overdue status, amount, balance, email status aur QuickBooks export status dikhta hai.
6. **Send Ya Export Karein:** Document khol kar lines (`service`, `description`, `service date`, `site`, `internal work order`, `quantity`, `unit price`, `amount`) check karein aur tayyar hone par **`Export To PDF`**, **`Send Email`**, ya **`Export To QB`** use karein. *(Saare naye banne wale documents **unsent** state mein create hote hain.)*

![Service History with lines selected and the Actions menu showing Approve services, Add to invoice and Add to bill](./images/onboarding-guides/billing-phase3-service-history-actions.png)

![Select Invoice Grouping Method window with By Company, By Site and the pre-selected Payment Terms note](./images/onboarding-guides/billing-phase3-invoice-grouping.png)

#### Result (Nateeja)
Unsent client invoices aur contractor bills **`Accounting`** mein tayyar milte hain, approved lines se priced, taake review ke baad send ya QuickBooks export kiya ja sake.

---

### 3. Essential Billing Rules, Payment Settlement & Unbilled Status

| Rule / Feature | Kaise Kaam Karta Hai | Operational Impact |
| :--- | :--- | :--- |
| **`$0` Needs a `$0` Row** | Sitefotos sirf tab invoice/bill banata hai jab matching rate mile. Non-chargeable service ke liye contract par **`$0.00`** row add karein | Rate na ho toh invoice creation fail hoti hai (`I Can't Create an Invoice or Bill for a $0 Service`) |
| **`Locked` Transitions Normally** | `Locked` sirf freeze karta hai; invoice/bill banne par status **`Invoiced` / `Billed`** *(final: **`Invoiced & Billed`**)* ho jata hai | Unlock karke dubara `Approved` karne ke liye alag role permission chahiye |
| **Required Payment Terms & Per-Batch Rule** | Har invoice aur bill par payment term lazmi hai; alag terms wali lines **alag batches** mein process karein | Defaults set hone se har batch mein auto-fill milta hai |
| **Fee-Covered & Duplicate Prevention** | Monthly/seasonal fee wali lines add nahi hotin (woh Phase 4 installment schedule par bill hoti hain); pehle se billed line dobara offer nahi hoti aur edit nahi ho sakti | Double charging aur double billing block rehti hai |
| **Work Order vs. Contract Lines** | Ek hi site ki WO + contract lines ek saath select hon toh **ek invoice** par aati hain; alag invoices chahiye toh alag batches chalayein | Client formatting requirements aasaani se match hoti hain |
| **Saving Changes Nothing & Locked Document Rows** | Sitefotos-created invoice/bill dobara save karne par quantities/totals nahi badalti; document par chadh chuki line document se hatane tak edit/reject nahi ho sakti | Audit consistency protected rehti hai |
| **`$0.00 Charged with service #...`** | Jo line kisi doosri service ke package charge ka hissa ho, usay bills se bahar rakhein *(alag bill karne par `$0.00` bill banta hai)* | Contractor bills clean rehte hain |
| **Totals & Margin %** | Invoice total = client prices sum; Bill total = contractor prices sum. E.g., `$6,795` invoice vs `$4,756.50` bill = **`$2,038.50 (30.00% Margin)`**. Manual doc par `$200 + 7% tax = $214`, `10% discount = $180` | Real-time profit margin tracking |
| **Contractor Summary Email Rule** | Contractor summary email bhejne ya bill/pay-sheet email karne se **`Approved`** services ka status change nahi hota *(sirf unapproved `Logged`/`Pending` rows `Sent` banti hain)* — aur contractor approved rows par notes edit nahi kar sakta | Approval audit lock safe rehta hai |
| **`Payment Settlement` (Optional)** | **`Accounting > Invoices/Bills > Actions > Payment Settlement`** se partial ya full payment Sitefotos mein record kar sakte hain *(2-way QuickBooks sync ON ho toh QB aur Sitefotos dono update hote hain; har payment step history mein rehti hai)* | QuickBooks ya Sitefotos dono synced reh sakte hain |
| **`Unbilled` Financial Status** | Agar `$0` test bill ya ghalti se bane document par mazeed action nahi chahiye, toh **`Financial Status = Unbilled`** set karein | Yeh QuickBooks export list mein nahi jata |

![Bills list with the Payment Settlement button in the Actions column](./images/onboarding-guides/billing-phase3-payment-settlement.png)

---

### 4. How the System Actually Works (Approve -> Invoice/Bill Pipeline)

```mermaid
flowchart TD
    SH["Service History: Filter Period & Sites (Logged Services)"] --> CHK{"Client & Contractor Rates Matched?"}
    CHK -->|"Missing Rate"| ADD0["Add Rate or $0.00 Row on Pricing Contract"]
    CHK -->|"Valid Rates"| APP["Actions > Approve services (or Locked)"]
    ADD0 --> APP
    APP --> INV["Actions > Add to invoice (By Company / By Site + Payment Terms)"]
    APP --> BILL["Actions > Add to bill (By Contractor / By Site + Payment Terms)"]
    INV --> DOCS["Accounting > Invoices & Bills (Created Unsent, Margin % Calculated)"]
    BILL --> DOCS
    DOCS --> ACT{"Next Accounting Action"}
    ACT -->|"Send & Sync"| SEND["Export PDF / Send Email / Export To QB"]
    ACT -->|"Record Payment"| PAY["Payment Settlement (Updates Sitefotos + 2-Way QB Sync)"]
    ACT -->|"No QB Action Needed"| UNB["Set Financial Status: Unbilled"]
```

---

### 5. Pro-Tips & Quick Troubleshooting
- **Pro-Tips:**
  - Approve karne se pehle **period aur site** filter lagayein taake har batch review karna aasaan ho.
  - **`Accounting`** mein **`Not Sent`** aur **`Not Exported`** summary tiles se pending docs ek click mein pakrein.
  - Delivery verify ya bounce check karne ke liye **`Reports > Email Delivery Report`** run karein *(aksar list ki aakhri report hoti hai)*.
- **Troubleshooting:**
  - *Line invoice par add nahi ho rahi / `"nothing to bill"`?* → Ya toh pehle hi billed/monthly fee covered hai, ya service ka rate missing hai *(agar free hai toh contract par `$0.00` row dalein)*.
  - *Invoice/bill banane ke baad bhi status `Locked` hai?* → Page refresh karein; ab bhi `Locked` rahe toh site, date aur INV/BILL number ke saath support se rabta karein.
  - *Email send nahi hui aur PDF error aaya?* → Automatic PDF create na hone par Sitefotos bina PDF email nahi bhejta — 1 minute wait karke dobara send karein; zyada attachments/recipients par limit error aaye toh chhote batches bhejein.
  - *Invoice/bill delete nahi ho rahi?* → Ab error exact reason dikhata hai *(jaise attached payment)* — pehle woh dependency clear karke delete karein.
- **Next Guide:** [Pricing, Invoicing and Billing, Phase 4: Automatic Fee Billing](https://help.sitefotos.com/articles/pricing-invoicing-billing-phase-4)

---

## 30. Pricing, Invoicing and Billing, Phase 2: Estimates and Work Orders
- **Source:** [Pricing, Invoicing and Billing, Phase 2: Estimates and Work Orders](https://help.sitefotos.com/articles/pricing-invoicing-billing-phase-2)
- **Last Updated:** December 19, 2026 *(Article updated December 11, 2026)*

### Quick Summary (Urdglish)
Yeh *Pricing, Invoicing and Billing* series ka **Phase 2 of 5** hai! Sitefotos mein **3 Estimate Types** hoti hain: **`Snow & Ice Contract`**, **`Recurring Service Contract`**, aur **`One-Time Project`** (`Project Estimator`). Pehli 2 types se approved hone par **Pricing Contracts** (client + contractor) bante hain, aur **`One-Time Project`** se **Work Orders** bante hain — bina prices re-type kiye!

---

### 1. Step-by-Step Guide (Urdglish mein)

#### A. Estimate Se Pricing Contracts Banana (`Snow & Ice` / `Recurring Service`)
1. **`Estimates`** open karein aur **Snow & Ice** ya **Recurring Service** estimate banayein (lines, prices, contractor, aur contract dates darj karein; hourly lines par **`Min (hrs)`** chunein).
2. **`Save`** karke estimate **approve (`Accepted`)** karein.
3. **`Create Contract`** click karein — preview modal mein har row ka `Basis`, `Band`, `Client price`, `Contractor price`, dates aur contractor dikhega.
4. **`Create`** dabayein → Sitefotos **Client Contract** aur **Contractor Contract** dono bana deta hai.
   - Agar **exact same site, trade, aur dates** ka contract pehle se maujood ho, toh button **`Replace And Create`** dikhta hai (purane contracts **deactivate** hote hain, delete nahi).
   - Agar existing contract dates partially overlap karein, toh preview red warning dikha kar `Create` block karta hai jab tak dates edit na hon.
5. Services report hone se pehle **`Pricing Contracts`** mein dono naye contracts khol kar rows, minimums aur payment terms verify karein.

![Create Pricing Contract preview showing bands, client and contractor prices, and overlapping contract warning](./images/onboarding-guides/pricing-phase-2-create-contract-preview.png)

---

#### B. Project Estimate Se Work Order Banana (`One-Time Project`)
1. Approved **`One-Time Project`** estimate par **`Create Work Order`** click karein *(rejected estimate convert nahi ho sakta; aur usi estimate par dubara click karne se woh lines skip hoti hain jo pehle hi kisi WO mein ja chuki hain)*.
2. **`Select Form Template`** chunein — sirf aisa form jisme Form Builder ke **`Workorder Systems > Sitefotos`** field laga ho *(naam jo chahein rakhein; bina is field ke Sitefotos work order nahi banta aur lines generic/no-price report hoti hain)*.
3. **`NTE (Client)`**, **`NTE (Contractor)`** (estimate se auto-filled), **`Assign To`**, aur **`Notify via email`** har dafa check karke **`Save`** dabayein.
4. **Discount & Unit Carryover:** Estimate ka discount line prices par pehle hi apply ho chuka hota hai (`100%` discount → **`$0.00`** line). Catalog item work order par add karne par apna **`Unit`** (`each`, `hour`, `lump sum`, etc.) rakhta hai lekin price blank rehti hai jab tak aap enter na karein.

![Form Builder showing Sitefotos field under Workorder Systems added onto the form](./images/onboarding-guides/pricing-phase-2-form-sitefotos-field.png)

![Add Workorder modal populated from approved project estimate](./images/onboarding-guides/pricing-phase-2-add-workorder.png)

---

#### C. Work Order Services Ko Price, Report aur Bill Karna
1. **Report Submission:** Crew ya office work order ke apne **Web Form** se submit karta hai (`Form submitted by` mein worker ya contractor chunein).
2. **Approve & Accounting:** Services approve karke **`Service History`** se ya direct **`Workorders > Actions > Add to Invoice` / `Add to Bill`** se invoice aur bill banayein (documents par Work Order number aata hai).

---

### 2. How the System Actually Works (System Logic)

1. **Contract Replacement vs. Overlap Block (`Create Contract`):**
   - Exact match (`Site + Trade + Dates`) par **`Replace And Create`** chal kar purane contracts ko **deactivate** (delete kiye bina) karke naya pair active karta hai.
   - Partial date overlap par system conflict warning de kar creation block karta hai taake overlapping pricing windows na ban jayein.

2. **Hard Pre-Save NTE Validation Gate:**
   - System `Save` par check karta hai:
     - `NTE (Client) >= Total Price`
     - `NTE (Contractor) >= Total Cost`
   - Violation hone par bottom-left error aa kar save reject ho jata hai: e.g., `"Workorder: Client NTE ($500.00) must be greater than or equal to Total Price ($600.00)."`.

3. **Work Order Service Pricing Resolution Waterfall (Exact Precedence):**
   Jab work order par koi service report hoti hai toh system pricing is sequence mein nikalta hai:
   1. **Work Order Line Price:** Sabse pehle matching **Work Order Line** se price uthata hai.
   2. **NTE-Once Fallback (No Priced Lines):** Agar work order mein **koi priced lines na hon**, toh pehli service **NTE se ek baar** price hoti hai, aur baaki agli services **`$0.00 "Charged with service #…"`** show karti hain.
   3. **Site Pricing Contract Fallback:** Agar na line price ho aur na NTE → Site ka active **Pricing Contract** lagta hai.
   4. **Contractor Pay Rate Fallback:** Agar contract bhi na mile → **Contractor Pay Rate** apply hota hai.

4. **Shared WO Multi-Contractor Rule (`Everyone` / `All Contractors`):**
   - Agar work order **`Everyone`** ya **`All Contractors`** ko assigned ho aur **do contractors** ek hi line report kar dein, toh **pehla priced contractor line ki cost rakhta hai** aur **doosre ko `$0.00`** milta hai! **Employee** work par contractor price nahi banti (woh **Time Tracking** se pay hoti hai).

5. **Payment Terms Resolution Order:**
   - Work order ke Payment Terms 3 levels se resolve hote hain: **Estimate** → **Client/Contractor Profile** → **Account Default**.

```mermaid
flowchart TD
    EST["Approved Estimate"] --> TYP{"Estimate Type"}
    TYP -->|"Snow & Ice / Recurring"| CC["Create Contract Preview (Replace And Create deactivates exact match; overlap blocks)"]
    CC --> CON["Creates Client Contract + Contractor Contract"]
    TYP -->|"One-Time Project"| WO["Create Work Order (Skips lines already on WO; Requires Sitefotos Form Field)"]
    WO --> NTE{"NTE (Client) >= Total Price AND NTE (Contractor) >= Total Cost?"}
    NTE -->|"No"| ERR["Save Refused With Bottom-Left NTE Error"]
    NTE -->|"Yes"| SAV["Work Order Saved (Discounts Applied; Payment Terms: Estimate -> Profile -> Default)"]
    SAV --> SUB["Reported via WO Form (Form submitted by = Employee/Contractor)"]
    SUB --> PRC{"WO Line Pricing Waterfall"}
    PRC -->|"1. Matching WO Line Has Price"| P1["Priced From WO Line (First Contractor keeps cost; 2nd = $0.00)"]
    PRC -->|"2. No Priced Lines, Has NTE"| P2["Priced From NTE Once (Later lines = $0.00 Charged with service #...)"]
    PRC -->|"3. No Line Price & No NTE"| P3["Falls Back to Site Pricing Contract -> Then Contractor Pay Rate"]
    P1 --> INV["Approve -> Invoice/Bill via Service History OR Workorders > Actions"]
    P2 --> INV
    P3 --> INV
```

---

### 3. Practical Tips & Troubleshooting (Kaam Ki Baatein)
- **Form Template Gate Kabhi Mat Bhoolein:** Project estimate se WO banate waqt **`Workorder Systems > Sitefotos`** field wala form hi chunein — doosra form lene par work order services **no price / generic** land hongi!
- **NTEs Totals ke Barabar ya Upar Rakhein:** Save failure se bachne ke liye hamesha confirm karein ke `NTE (Client) >= Total Price` aur `NTE (Contractor) >= Total Cost`.
- **Replace vs. Missing Dates Check Karein:** Agar button **`Replace And Create`** dikhaye toh samajh jayein exact same site/trade/dates ka purana contract deactivate hone wala hai; agar red warning overlap dikhaye toh purane contract ki dates pehle edit karein.
- **Rejected Estimate Locked Rehta Hai:** Rejected estimate se WO nahi ban sakta — pehle approved hona lazmi hai.

---

## 31. Pricing, Invoicing and Billing, Phase 1: Pricing Contracts and How Services Are Priced
- **Source:** [Pricing, Invoicing and Billing, Phase 1: Pricing Contracts and How Services Are Priced](https://help.sitefotos.com/articles/pricing-invoicing-billing-phase-1)
- **Last Updated:** December 19, 2026 *(Article updated December 18, 2026)*

### Quick Summary (Urdglish)
Yeh poori *Pricing, Invoicing and Billing* series ki **Phase 1 of 5** (foundation guide) hai! Sitefotos mein jo bhi amount invoice ya bill hota hai woh ek **reported service** se shuru hota hai. Site ke **Pricing Contracts** batate hain ke us service ki **Client price** aur **Contractor price** kya hai. Har service **`Service Type`** ke zariye contract row se match hoti hai — agar Resource Catalog item, Form, aur Contract par `Service Type` (plus `Dates`, `Equipment`/`Material`, aur `Depth Band`) match na hon, toh service ko price nahi milti!

---

### 1. Big Picture: Poori 5-Phase Chain

| Step | Kahan Hota Hai | Kya Hota Hai |
|---|---|---|
| **Pricing Contracts** | `Pricing Contracts` | Har site, trade, aur date range ke liye Client aur Contractor prices set hoti hain. |
| **Estimate** | `Estimates` | Approved estimate **`Create Contract`** ya **`Create Work Order`** unlock karta hai *(Phase 2)*. |
| **Reported Service** | Mobile app, Web Form, ya WO Form | Har service ke liye ek **`Service History`** line banti hai jisme dono sides ki pricing calculate hoti hai. |
| **Approve** | `Service History` | Office prices aur margin check karke approve karti hai *(Phase 3)*. |
| **Invoice & Bill** | `Service History > Actions` | Approved lines unsent invoices aur bills ban jati hain — phir unki prices lock/fix ho jati hain. |
| **Fees** | `Automatic fee billing` | Monthly aur seasonal fees apni installment dates par invoice aur bill banati hain *(Phase 4)*. |
| **Payroll** | `Time Tracking` | Employees ka kaam service aur overtime rules par Time Tracking se pay hota hai *(Phase 5)*. |

---

### 2. Step-by-Step: Pricing Contract Banana (`Pricing Contracts`)
Har site par per Trade **1 Client Contract** (invoices ke liye) aur agar subcontracted ho toh **1 Contractor Contract** (bills ke liye) hota hai:
1. **`Pricing Contracts > Add Pricing Contract`** kholein.
2. **`Role`** (`Client` ya `Contractor`), **`Site`**, aur **`Trade`** chunein. Contractor contract par ya kisi **specific contractor** ko chunein ya **`All Contractors`**. *(Site select karte hi site ka **Snow service level** aur `Open site` link dikhta hai).*
3. **`Start Date` / `Stop Date`** daalein. **`Payment Terms`** client/contractor profile ya account default se auto-fill hoti hain.
4. Site ke form par maujood har service ke liye row add karein (`Service Type`, `Price`, `Unit`):
   - **`Per Hour`**: **`Equipment`** aur **`Min (hours)`** add karein.
   - **`Per Item`**: **`Materials`** select karein.
   - **Depth-based Snow rows**: Har snowfall band ke liye **`Lo(in)`** aur **`Hi(in)`** wali alag row banayein.
   - **`Per Month` / `Per Season`**: **`Installments Details`** schedule set karein *(Phase 4)*.
5. **`Save`** dabayein. **Shortcut:** Contractor contract ke liye saved Client Contract par **Copy** action chalayein, `Role` ko **`Contractor`** mein badlein, apni contractor prices daalein aur Save karein!

![Pricing Contract editor showing Trade, Payment Terms, Seasonal Tiers, Min hours, Equipment, Materials, and Lo/Hi bands](./images/onboarding-guides/pricing-phase-1-contract-editor.png)

---

### 3. Essential Pricing Rules (`Rules Worth Knowing`)

1. **Whole-Day Inclusive Dates:** Contract ki aakhri date (`Stop Date`) usi contract mein ginti hai; agla contract uske agle din se shuru ho. Contract dates ke bahar ki service ko koi price nahi milti.
2. **Bands Must Meet (Zero Gap Rule):** Agar ek band `0–2 in` ho aur agla `2.1–4 in`, toh **`2.05 in`** wali barish/service ko **koi price nahi milegi**! Har agle band ko pichle band ke end point se shuru karein.
3. **Specificity Wins (`Equipment` row & Named Contractor):**
   - Agar contract par general row (`Push Lots Per Hour` `$100`) aur equipment row (`Push Lots` + `Truck with V-Plow` `$120`) dono hon, toh form par equipment select hone par **`$120`** row lagegi (`2 hrs = $240`), warna **`$100`** (`2 hrs = $200`). *(Equipment ko bhi form par `Service` field ke taur par report karein, matching `Service Type` + `Equipment` column ke saath!)*
   - Isi tarah **Named Contractor Contract** hamesha **`All Contractors`** contract se upar priority leta hai.
4. **Contract First, Then `Pay Rate`:** Contractor contract row na milne par contractor profile ke **`Pay Rates`** lagte hain; dono na hon toh contractor price blank (`—`) rehti hai.
5. **`$0` Is a Real Price:** Agar row mein **`$0.00`** likhenge toh invoice par **`$0.00`** line banegi. Agar kisi service ko price hi nahi deni toh use contract se bahar chhod dein *(siwaye monthly/seasonal fee sites ke, jahan baaki services par `$0.00` rows lagti hain taake `Covered by seasonal fee` dikhe aur invoices par na jayein)*.
6. **Dynamic Re-Pricing While Open (`Logged` / `Approved`):** Contract row edit karne par woh **saari past aur open services** jo abhi kisi invoice/bill par nahi gayin khud re-price ho jati hain — jabke already created invoices aur bills change nahi hote!
7. **Seasonal Tiers Need Season Total:** Agar contract par **`Seasonal Tiers`** ON ho aur hourly rows use ho rahi hon, toh jab tak site ka **season snowfall total blank** ho tab tak woh rows price **nahi** hotin.
8. **One Active Contract Per Period (`Site + Role + Trade`):** Overlapping contract save/activate karne par Sitefotos pehle confirm poochta hai aur batata hai ke purane contract end date, deactivate, ya unse shared contractors remove honge (delete nahi hote!). Agar replace impossible ho, toh error save block kar deta hai: *"These dates overlap an existing contract in a way that cannot be replaced. Choose dates that do not overlap it."*
9. **Unit Change Side Effects:** Row ka `Unit` badalne par **`Equipment`** aur **`Min (hours)`** clear ho jate hain (jab tak naya unit `Per Hour` na ho), aur **`Materials`** clear ho jate hain (jab tak naya unit `Per Item` na ho). Row ko **`Per Hour`** par switch karke wapas laane par uski snow limit restore ho jati hai; **Duplicate** row `Min (hours)` aur `Materials` copy karta hai.

---

### 4. Step 2: How a Reported Service Is Priced (Lookup & Worked Units)

![Service History showing Client Pricing, Contractor Pricing, Margin $, and Margin % columns](./images/onboarding-guides/pricing-phase-1-service-history-margins.png)

Har Service History row par **`Client Pricing`**, **`Contractor Pricing`**, **`Margin $`**, aur **`Margin %`** aate hain. Har side ke liye system is **4-level priority order** mein pehli match uthata hai:
1. **Work Order Line** (jis par service report hui)
2. **Work Order NTE** (`$0.00 "Charged with service #…"` baaki lines par; shared `Everyone` / `All Contractors` WO par do contractors ek line report karein toh **first priced contractor** cost rakhta hai aur second `$0.00` dikhata hai)
3. **Site Active Pricing Contract Row** (`Role` + `Trade` + `Service Type` + `Date` + matching `Equipment`/`Material`/`Snow Band`)
4. **Contractor Pay Rate** *(sirf contractor side)*
- Agar kuch na mile → dash **`—`** *(Rejected services ki koi price nahi hoti; Employees ki contractor price nahi banti balki Time Tracking se payroll chalta hai).*

#### Units & Worked Examples (12 Rules)

| Unit | Calculation Rule | Example (`Client / Contractor`) |
|---|---|---|
| **`Per Push`** | Har visit us visit ke snow depth band par price hoti hai. | `0–2"`: `$220 / $154`, `2.1–4"`: `$330 / $231` → `3"` visit = `$330 / $231`; `2"` pass = `$220 / $154`. |
| **`Per Event`** | Named event par **sirf 1 baar**, event ki **highest depth band** par. Baad ki visits par `$0.00 "Charged with service #…"`. *(Lazmi: `Actions > Assign to event` se event name dein + `Apply snow total`, warna har visit full charge hogi!)* | `$600 / $400`: 2 passes = `$600 / $400` on 1st, `$0.00` on 2nd; agar pehla `2"` aur agla `5"` ho toh event **`5"` band** par bill hoga. |
| **`Per Service`** | Har application par flat rate. | Salt `$190 / $133` → har application = `$190 / $133`. |
| **`Per Visit`** | Har visit par flat rate. | Mow `$240 / $150` → `$240 / $150`. |
| **`Per Hour`** | **`Hours × Rate × People`**, row ke **`Minimum per person`** se kam nahi. Hours Check-In/Out se aate hain (ya entered Hours field se); form ka equipment row se match hona chahiye. | Truck `$120 / $80`, `2h min`: `3h` = `$360 / $240`; `1h` = `$240 / $160`; `3h, 2 people` = `$720 / $480`. `30 min` on `$160` with `1h min` = `$160`. No min, `25 min` on `$60` = `$25.00`. |
| **`Per Item`** | **`Material Quantity × Price`** (decimals keep hote hain). | Salt `$100 / $60` per ton: `1.5 tons` = `$150 / $90`. De-icer `$15 / $6`: `4 bags` = `$60 / $24`. |
| **`Per Inch`** | Snow depth **upar next whole inch par round up** × price (har visit charge hoti hai). | `$50 / $30` per inch: `2.5 in` rounds up to `3 in` = `$150 / $90`; `4 in` = `$200 / $120`. |
| **`Per Month`** | Installment fee; reported lines `$0.00 "Covered by the monthly fee"` dikhati hain. | Day Porter `$800 / $560` monthly → har installment date par 1 invoice + 1 bill. |
| **`Per Season`** | Installment fee; reported lines `$0.00 "Covered by the seasonal fee"` dikhati hain. | `$30,000 / $21,000` in 5 installments → `$6,000 / $4,200` on 1st Nov–Mar. |
| **`Work order line`** | Line ki apni price aur cost lagti hai. | Spring Cleanup line `$600 / $400` → `$600 / $400`. |
| **`Work order NTE only`** | Bina lines wale WO par NTE **ek baar** apply hoti hai. | NTE `$900 / $600`: 1st service `$900 / $600`, 2nd `$0.00`. |
| **`Typed $0`** | Actual zero price (invoice par `$0.00` line jati hai). | Walks `$0.00` → `$0.00` on invoice. |

---

### 5. System Architecture Flowchart

```mermaid
flowchart TD
    FRM["Form Submitted (Item Name -> Service Type, Equipment, Material, Hours, People)"] --> REC["Service History Record Created (Client & Contractor Priced Independently)"]
    REC --> L1{"1. Matching Work Order Line?"}
    L1 -->|"Yes"| P1["Use WO Line Price/Cost"]
    L1 -->|"No"| L2{"2. Work Order With NTE Only?"}
    L2 -->|"Yes"| P2["Use NTE Once (Next lines = $0.00 Charged with service #...)"]
    L2 -->|"No"| L3{"3. Active Site Contract Matches Role + Trade + Service Type + Date?"}
    L3 -->|"Yes (Specific Equip / Named Contractor Wins)"| P3["Calculate Unit Rule (Per Push/Event/Hour/Item/Inch/Month/Season)"]
    L3 -->|"No"| L4{"4. Contractor Side: Pay Rate on Profile?"}
    L4 -->|"Yes"| P4["Use Contractor Pay Rate"]
    L4 -->|"No"| DASH["Dash (—) Shown"]
    P3 --> DOC{"On Invoice or Bill Yet?"}
    DOC -->|"No (Logged / Approved)"| RE["Contract Edits / Hours / Snow Totals Re-Price Automatically"]
    DOC -->|"Yes (Invoiced / Billed)"| FIX["Price Locked to Document"]
```

---

### 6. Practical Tips & Troubleshooting (Checklist When Service Shows `—`)
1. **Approve se pehle `Service History` par prices check karein** — invoice par nahi! Contract fix karne se open rows khud re-price ho jati hain (invoice banne ke baad document lock ho jata hai; re-price ke liye invoice line hatani padegi).
2. **Service `—` (dash) dikhaye toh is order mein check karein:**
   - Kis side par blank hai? *(Client aur Contractor alag lookup hoti hain — Employee work par contractor side blank rehna normal hai).*
   - Active Contract ke `Role`, `Trade`, `Start/Stop Dates` service date cover karte hain?
   - `Service Type`, **`Equipment`**, aur **`Material`** contract row se exact match ho rahe hain?
   - Snow depth band gaps mein toh nahi phansi? (Har band pichle ke end se shuru karein).
   - `Seasonal Tiers` ON hai aur site season snowfall blank hai? Ya `Per Event` visits par **`Assign to event`** + **`Apply snow total`** missing hai?
   - `$0.00` messages (`Charged with service #…`, `Covered by the seasonal fee`) errors nahi hain — expected rules hain!

---

## 32. Parent and Child Work Orders
- **Source:** [Parent and Child Work Orders](https://help.sitefotos.com/articles/parent-child-work-orders)
- **Last Updated:** December 2026 *(Help article updated December 19, 2026)*

### Quick Summary (Urdglish)
**Parent and Child Work Orders** ek bade project ko kai chhote independent tasks (child work orders) mein split karta hai — har child ek hi Parent project se juda rehta hai, lekin har ek ka apna **Assignee** (employee ya contractor), apni **Price**, aur apna **NTE** hota hai! Yeh har us account mein available hai jisko work order create karne ki permission hai. Sabse ahem billing rule: **har child ko complete hote hi alag se Bill kiya ja sakta hai**, lekin client ko **Invoice tab banta hai jab saare remaining child tasks complete ho jayein** (agar koi ek child `Cancelled` bhi ho jaye tab bhi completed children invoice aur bill ho sakte hain!).

---

### 1. Standard vs. Parent & Child Comparison

| Feature | Standard Work Order | Parent & Child Work Order |
|---|---|---|
| **Structure** | Ek hi work order jisme saari services hoti hain | Ek Parent project jo multiple Child work orders (1 per task) mein split hota hai |
| **Assigned To** | Ek employee ya ek contractor | Har child apni alag person/vendor ko assign hota hai, apni price aur NTE ke saath |
| **Billing & Invoicing** | Complete hone par invoice/bill hota hai | Har child complete hote hi **foran Bill** ho sakta hai; **Client Invoice** sab children ke done hone ke baad banta hai |

---

### 2. Step-by-Step Guide (`Workorders > New Parent/Child Work Order`)

#### Before You Start
- Aapke user ke paas Work Orders create karne ki permission honi chahiye (warna `New Parent/Child Work Order` button nahi dikhega).
- **Important Template Rule:** Work order form templates kisi individual person ya site ko **assigned NA hon** — warna woh work orders par pull karne ke liye available nahi honge!
- Contractor ko child work order tabhi dikhega jab uski company us **site par bhi assigned** ho.

#### Step 1: Parent aur Child Work Orders Banana
1. Left menu mein **`Workorders`** kholein aur **`New Parent/Child Work Order`** click karein *(ya Estimate se `Add Workorder` modal mein `Parent+Child` tab chunein)*.
2. **`Parent Workorder`** section mein **`Site *`**, optional **`Work Order Number`**, aur **`Work Order Description`** daalein. **`Notify via email`** ticked rakhein taake assignees ko email mil jaye.
3. **`Child Workorder(s)`** section mein har alag kaam ke liye **`+ Workorder`** click karein aur har tab (`Workorder 1`, `Workorder 2`...) mein set karein:
   - **`NTE (Client)`** aur **`NTE (Contr.)`**
   - **`Scheduled Date`** aur **`Expiry Date`**
   - **`Form`** *(work order template)* aur **`Assign To *`**
   - **`Child Workorder Description`** aur **`Close on submit`**
   - Us task ke line items (**`+ Add Services`** se add karein).
4. **`Save`** dabayein. **`Workorders`** list par **`Child Count`** column batata hai ke Parent ke neeche kitne children hain.

![Add Workorder modal set to Parent+Child with Parent details and Child Workorder fields](./images/onboarding-guides/parent-child-work-orders-dialog.png)

#### Step 2: List Par Track aur Expand/Collapse Karna
1. Toolbar mein **expand/collapse toggle** (aur row ke aage arrow) use karein: **Collapsed** view poora group ek line par dikhata hai, aur **Expanded** view har child ko alag row mein dikhata hai.
2. Kisi bhi work order ke **ID** par click karke uski detail kholein.
3. Har child 6 statuses se guzarta hai: `Scheduled`, `Open`, `Paused`, `In Progress`, `Completed`, `Cancelled`. **Aap sirf `Completed` aur `Cancelled` set karte hain** — baaki movement system khud handle karta hai!

![Workorders list showing New Parent/Child Work Order button and expanded Parent with Child rows](./images/onboarding-guides/parent-child-work-orders-list.png)

#### Step 3: Children Ko Bill aur Invoice Karna
1. Jaise-jaise koi child **`Completed`** ho, **`Service History`** mein ja kar uski services **Approve** karein.
2. Har completed child ko done hote hi **Bill** (`Add to Bill`) mein daal sakte hain.
3. Jab saare active/non-cancelled children complete ho jayein, tab **Client Invoice** (`Add to Invoice`) create karein.

---

### 3. How the System Actually Works (`Rules Worth Knowing`)

1. **Parent Is a Pure Container (No NTE, No Expiry Date):**
   - Budget caps (**`NTE (Client)` / `NTE (Contr.)`**) aur **`Expiry Date`** sirf **har individual Child** par hote hain — **Parent work order ka apna koi NTE ya Expiry Date nahi hota**.
   - Agar kisi child par `Expiry Date` lagayi jaye aur woh us tareekh tak complete na ho, toh woh child **lapse** ho jata hai.

2. **`Cancelled` Child Does Not Block Other Children:**
   - Agar project ka koi ek child task **`Cancelled`** kar diya jaye, toh bhi aap baaki **completed children ko Bill aur Client ko Invoice kar sakte hain**! Parent aur invoice/bill hone wale children **`Completed`** dikhenge aur `Invoice #` / `Bill #` columns mein unke numbers show honge.

3. **Unassigned Workorder Template Requirement (`Before You Start` Trap):**
   - Work order par pull karne wale form template ko Form Builder mein **specific people ya sites par restricted/assigned nahi hona chahiye** — agar form kisi specific site/person par bound ho toh work orders par dropdown mein available nahi hota!

4. **Sitefotos-Only Parent Rule (External Integration Boundary):**
   - Sirf **Sitefotos ke apne work orders** Parent ban sakte hain. **`ServiceChannel`**, **`FMPilot`**, ya **`Corrigopro`** se aane wale external work orders Parent nahi ban sakte.

5. **User vs. System Status Control:**
   - **`Scheduled`**, **`Open`**, aur **`In Progress`** statuses system drive karta hai (dates aur field work se); office/user manually sirf **`Completed`** aur **`Cancelled`** mark karta hai.

```mermaid
flowchart TD
    WO["Workorders > New Parent/Child Work Order (Sitefotos WOs Only; No External WOs)"] --> PAR["Parent Placeholder (Site + WO# + Description | NO Own NTE or Expiry Date)"]
    PAR --> CH["Create Child Tabs (+ Workorder): Each Has Own Assignee, Form, Line Items, NTE, Scheduled Date & Expiry Date"]
    CH --> VIS{"Is Form Template Unassigned & Contractor On Site?"}
    VIS -->|"No"| HID["Template Hidden or Contractor Cannot See WO"]
    VIS -->|"Yes"| STS{"Child Scheduled Date Arrived?"}
    STS -->|"Future Date"| SCH["Child = Scheduled (Hidden in App Until Date)"]
    STS -->|"Today / Past"| OPN["Child = Open -> In Progress -> Completed (or Cancelled / Lapses on Expiry)"]
    OPN -->|"1 Child Completed (Others Open)"| BIL["Can Approve & Add That Child to Contractor Bill Immediately"]
    OPN -->|"1 Child Cancelled + Rest Completed"| INV["Parent & Billed Children Stay Completed -> Client Invoice Unlocked"]
    OPN -->|"All Active Children Completed"| INV
```

---

### 4. Practical Tips & Troubleshooting (Kaam Ki Baatein)
- **Ek Project = Ek Parent, Ek Trade/Vendor = Ek Task:** Har contractor ya trade ko apna alag Child tab dein taake scheduling, NTE limits aur vendor billing clean alag rahe.
- **Create karte hi har Child ka NTE set karein:** Har task ka Client aur Contractor NTE creation par hi set kar dein taake field work aur billing agreed limits ke andar rahe.
- **Troubleshooting Quick Checks:**
  - *Contractor ko child work order nahi dikh raha?* → Check karein ke contractor company **site par bhi assigned** hai.
  - *Child crew ke app mein show nahi ho raha?* → Status check karein: agar **`Scheduled`** hai toh apni scheduled date aane tak hidden rahega.
  - *`New Parent/Child Work Order` button gayab hai?* → Admin se role mein **Work Orders create karne ki permission** check karwayein.
  - *Dropdown mein work order form template nahi aa raha?* → Form Builder mein verify karein ke template kisi specific person ya site par assigned toh nahi hai.

---

## 33. Employees: Give Several Employees a Website Login at Once
- **Source:** [Employees: Give Several Employees a Website Login at Once](https://help.sitefotos.com/articles/employees-bulk-assign-login-role)
- **Last Updated:** December 19, 2026 *(Article updated December 18, 2026)*

### Quick Summary (Urdglish)
Jab nayi team start ho aur kai employees ko ek saath Sitefotos website ka login aur permission role dena ho, toh ek-ek employee kholne ya `Settings > Permissions` mein jaane ki zaroorat nahi! Aap seedha **`CRM > Employees`** tab se logon ko tick karke top-right par **`Assign Role (n)`** button se sabko ek saath role de sakte hain — Sitefotos jinka login missing ho unka naya web account khud bana deta hai aur ek click mein unhein login emails bhi bhej sakta hai.

---

### 1. Step-by-Step Guide (Urdglish mein)

#### Before You Start (Shuru Karne Se Pehle)
- Aapke role mein **`Employees`** module ki **`"Add/Assign Roles"`** permission honi chahiye *(tabhi `Assign Role` button dikhega)*.
- Jo role aap dena chahte hain woh pehle se **`Settings > Roles`** mein bana hona chahiye.
- Har employee ke record par **Email address** likha hona chahiye *(bina email ke login nahi ban sakta)*.

#### Steps (`CRM > Employees`)
1. Left sidebar mein **`CRM > Employees`** kholein.
2. Jin employees ko role dena hai unke boxes tick karein. *(Shortcut: pehle top filters jaise **`Role`**, **`Branch`**, **`Title`**, **`State`** se list filter karein, phir table header mein top-left checkbox tick karke dikhne wale saare rows ek saath select kar lein!)*
3. Top-right par **`Assign Role (n)`** button click karein (`n` selected logon ki count dikhata hai).

![Employees page with checkboxes ticked and Assign Role button highlighted at top right](./images/onboarding-guides/employees-bulk-assign-button.png)

4. **`Assign Role`** popup mein **`User Role`** dropdown se apna role (e.g., `Viewer`, `Admin`) chunein.
5. **`What will happen`** preview carefully padhein — yeh batata hai ke kitne logon ko naya website login milega *(e.g., `"3 will get a new website login"`)*, kitnon ka sirf role change hoga ya pehle se wahi role hai, aur kaun skip hoga.
6. Agar aap chahte hain ke naye users ko unke sign-in details ki email turant chali jaye, toh **`Email login details to new users`** ticked rehne dein (warna baad mein bhejne ke liye untick kar dein).
7. **`Assign Role`** dabayein!

![Assign Role modal showing User Role dropdown, What will happen summary, and Email login details checkbox](./images/onboarding-guides/employees-bulk-assign-modal.png)

![Assign Role modal What will happen breakdown skipping main account login](./images/onboarding-guides/employees-bulk-assign-what-happens.png)

---

### 2. How the System Actually Works (System Logic)

1. **Permission Gate (`"Add/Assign Roles"`):**
   - Top-right ka **`Assign Role (n)`** button sirf tab render aur operate hota hai jab signed-in user ke role mein **`Employees > Add/Assign Roles`** permission enabled ho.
2. **Pre-Flight Impact Categorizer (`What will happen`):**
   - Action execute karne se pehle backend har selected employee ko 4 buckets mein classify karke preview dikhata hai:
     - **No web login + valid email:** Naya website login banega + chosen role milega (+ optional welcome login email).
     - **Already has web login (different role):** Unka role update hoga (naya login nahi banega).
     - **Already has this exact role:** `"already has this role"` count dikhta hai.
     - **Ineligible / Protected record:** Skip hota hai reason ke saath (for example, **`"the main account login"`** jo kabhi role nahi leta, ya missing email).
3. **Follow-Up Site Restriction Layer (`Settings > Permissions`):**
   - Bulk role assign karne ke baad agar kisi user ko sirf uski apni assigned sites dikhani hon, toh **main account holder** ko **`Settings > Permissions`** mein ja kar us user par **`Restrict user to assigned sites`** tick karna hota hai *(yeh bulk role modal mein nahi hota)*.
4. **Card Refresh Cache Note:**
   - Agar kisi employee card mein abhi bhi purana role dikh raha ho, toh card close karke reopen karein — jo roles pick kiye gaye the lekin save nahi hue the woh phir nahi dikhte.

```mermaid
flowchart TD
    EMP["CRM > Employees (Requires Add/Assign Roles Permission)"] --> FIL["Optional: Click Missing mobile or email Tile OR Filter by Role/Branch/Title/State"]
    FIL --> SEL["Select Employees -> Click Assign Role (n)"]
    SEL --> ROL["Pick User Role From Settings > Roles"]
    ROL --> PRE["System Evaluates Each Selected Row (What will happen Preview)"]
    PRE --> B1["Has Email, No Web Login -> Creates Login + Assigns Role + Optional Welcome Email"]
    PRE --> B2["Has Existing Login -> Updates Role Only (No Duplicate Login)"]
    PRE --> B3["Main Account Login / Missing Email -> Skipped With Reason"]
    B1 --> POST["Optional: Main Account Holder Opens Settings > Permissions -> Tick Restrict user to assigned sites"]
```

---

### 3. Practical Tips & Troubleshooting (Kaam Ki Baatein)
- **`Missing mobile or email` Tile Pehle Check Karein:** Table ke upar **`Missing mobile or email`** summary tile click karke pehle dekh lein kin employees ka email missing hai aur unhein add kar lein, warna unko login email nahi ja sakti.
- **Filter Kar Ke Select Karein:** Ek poori Branch ya Title ko select karke header checkbox tick karna poori crew ko role dene ka sabse fast tariqa hai.
- **Least-Privilege Rule:** Naye office staff ko shuru mein **`Viewer`** jaisa read-only role dein aur zaroorat padne par baad mein badhayein.
- **Troubleshooting Quick Checks:**
  - *`Assign Role` button nahi dikh raha?* → Main account holder se apne role mein **`Employees > Add/Assign Roles`** permission on karwayein.
  - *Koi employee skip ho gaya?* → **`What will happen`** mein reason check karein (jaise **main account login** kabhi role nahi leta).
  - *Chahiye wala role list mein nahi hai?* → Pehle **`Settings > Roles`** mein bana kar save karein, phir wapas aayein.
  - *Welcome email kho gaya?* → Main account holder **`Settings > Permissions`** se resend kar sakta hai.

---

## 34. Routes: Plan a Route with Drive Times
- **Source:** [Routes: Plan a Route with Drive Times](https://help.sitefotos.com/articles/routes-drive-times)
- **Last Updated:** December 19, 2026 *(Article updated December 18, 2026)*

### Quick Summary (Urdglish)
Ab **`Routes`** page par aap sirf sites ki list nahi banate, balki map par har stop ke beech **road route**, **drive time**, aur **distance** bhi dekh sakte hain — aur ek **shuffle** button se system aapke liye stops ko **sabse tez (quickest) order** mein laga sakta hai! Yaad rakhein: har nayi route shuru mein **Inactive (turned off)** aur **Unassigned** banti hai, isliye jab tak aap log assign karke **`Save & Activate`** (ya **`Active`** toggle + **`Save`**) na karein, crews ko koi farq nahi dikhega.

---

### 1. Step-by-Step Guide (Urdglish mein)

#### Before You Start
- Har site ka **address ya map pin** sahi hona chahiye *(ghalt pin par ghalt drive time niklega)*.
- Jo employees aur contractors route chalayenge unhein pehle contacts mein add kar lein.

#### Steps (`Routes > New Route`)
1. Left sidebar mein **`Routes`** kholein aur **`New Route`** click karein.
2. **`Route Name`** aur **`Route Category`** bharein. Left par **`Sites`** table ke **`Add`** column mein **`+`** click karke stops add karein — har site right par stop list mein jurtī jayegi *(chahein toh map ke upar **`Route Sites`** switch karke sirf isi route ke stops dekhein)*.
3. Bottom-right mein blue **`Find Route`** (turn-arrow) button click karein:
   - Map par road route draw ho jata hai.
   - Har stop ke beech **drive time & distance** *(e.g. `5 min · 1.5 mi`)* aur start se cumulative time *(e.g. `+5 min from start`)* dikhta hai.
   - Neeche green bar **`Route ready`** total dikhati hai *(e.g. `9 min · 3.5 mi` — **Estimated drive time without live traffic**)*.
4. **Order Set Karna:**
   - **Quickest Auto Order:** `Find Route` ke neeche **shuffle button** click karein.
   - **Manual Order:** Kisi stop ke left side wale **drag handle** se pakad kar upar/neeche drag karein *(snow runs jahan sequence zaroori ho wahan `Ordered` toggle ON rakhein; jahan crew kisi bhi order mein kaam kar sake wahan unordered chhodein)*.
5. **`Route is assigned to`** par click karke employees aur contractors chunein *(sirf wahi contractor assign ho sakta hai jo **aapki Company ID** se sign in karta ho; apni Sitefotos account wala contractor routes apne account mein banata hai)*. Reopen karne par already-assigned log ticked rehte hain.
6. Nayi routes par **`Save`** (inactive draft ke taur par) aur **`Save & Activate`** dono buttons milte hain — route ko save aur crew ke liye ON karne ke liye **`Save & Activate`** click karein.

![Route screen after Find Route showing inter-stop drive times and Route ready summary](./images/onboarding-guides/routes-drive-times-find-route.png)

![Route editor highlighting Active switch, Save button, Find Route, and shuffle button](./images/onboarding-guides/routes-drive-times-controls.png)

---

### 2. How the System Actually Works (System Logic)

1. **Pin-Coordinate Routing Engine (`Find Route` & `Shuffle`):**
   - Jab aap **`Find Route`** ya **shuffle** chalate hain, toh system har stop ki **site pin / address coordinates** utha kar road network par distance aur drive time compute karta hai (static estimate **bina live traffic** ke).
   - Agar kisi stop ki location/address set na ho toh map zoom nahi kar sakta, aur ghalt pin par ghalt drive time aata hai.
   - Sites add/remove ya reorder karne ke baad dubara calculate/reorder karna zaroori hai taake drive times update rahein.

2. **Safe Staging State (`Inactive` + `Unassigned` by Default):**
   - Nayi routes default par **Inactive** aur **Unassigned** create hoti hain, taake aap season se pehle saari routes banate rahein aur mobile crews ki live site list bilkul disturb na ho — jab kaam start ho tab **`Save & Activate`** (ya **`Active`** toggle + **`Save`**) crews ke app par route push karta hai.

3. **Contractor Tenant Boundary (`Company ID`):**
   - Aap `Route is assigned to` mein sirf un contractors ko assign kar sakte hain jo **aapki Company ID** se app mein sign in karte hain. Jin external contractors ka apna Sitefotos account hota hai, woh apni routes khud apni account side par manage karte hain.

```mermaid
flowchart TD
    NR["Routes > New Route (Starts Inactive & Unassigned)"] --> ADD["Add Sites (+) -> Stops Join Right List"]
    ADD --> LOC{"Sites Have Valid Addresses / Pins?"}
    LOC -->|"No"| ZOOM["Map Won't Zoom / Wrong Drive Times"]
    LOC -->|"Yes"| FND["Click Find Route (Blue Arrow Button)"]
    FND --> OUT["Draws Road Route + Per-Leg & Cumulative Times + Route Ready Total (No Live Traffic)"]
    OUT --> ORD{"Optimize Order?"}
    ORD -->|"Auto Quickest"| SHF["Click Shuffle Button"]
    ORD -->|"Manual Sequence"| DRG["Drag Handle on Left of Stop"]
    SHF --> ASG["Assign People (Employees OR Contractors With YOUR Company ID)"]
    DRG --> ASG
    ASG --> SAV{"Save vs Save & Activate"}
    SAV -->|"Save Only (Inactive)"| STG["Saved Ahead of Season — Crew App Unchanged"]
    SAV -->|"Save & Activate (Active = ON)"| LIV["Pushed to Crew Mobile App With Chosen Stop Order"]
```

---

### 3. Practical Tips & Troubleshooting (Kaam Ki Baatein)
- **Season Se Pehle Routes Tayyar Kar Lein:** Routes pehle bana kar **`Save`** kar dein (inactive rehti hain); jab storm ya route day aaye tab **`Active`** ON karein.
- **Sites Badalne Ke Baad Reorder Zaroor Karein:** Koi site add ya remove karein toh `Find Route` / reorder dubara chalayein taake drive times accurate rahein.
- **`Route Sites` Toggle Use Karein:** Map par bheed kam karne ke liye **`All Sites`** se **`Route Sites`** par switch karein taake sirf isi route ki stops dikhen.
- **Troubleshooting Quick Checks:**
  - *Crew ko route ki sites nahi dikh rahin?* → Open karein, **`Route is assigned to`** set karein aur **`Save & Activate`** click karein (new routes inactive + unassigned shuru hoti hain).
  - *Drive time ghalt lag raha hai?* → **`Sites`** page par us site ka pin ya address check karein.
  - *Route map zoom nahi ho raha?* → Pehle address/location wali sites add karein (jab tak kisi stop par location na ho map zoom nahi karta).
  - *Assignee list empty dikhe?* → Page reload karein (December 16 ke fix ke baad list har dafa load hoti hai).

---

## 35. Snow Command Center 2, Phase 4: Escalations, Communication and Reports
- **Source:** [Snow Command Center 2, Phase 4: Escalations, Communication and Reports](https://help.sitefotos.com/articles/snow-command-center-2-for-vendors-phase-4-escalations-communication-and-reports)
- **Last Updated:** December 2026 *(Help article updated December 19, 2026)*

### Quick Summary (Urdglish)
Yeh **Snow Command Center 2 (SCC2)** training ka **Phase 4 of 4** hai jo storm desk ke 3 main operational tabs cover karta hai:
1. **`Escalations` Tab**: Har site issue (`ESC-0001`...) ko report se le kar resolution tak track karta hai (Work Orders add/close karne ke liye **`Work Orders Add`** permission zaroori hai!).
2. **`Communication` Tab & `Conversations` Page**: Contractors, clients aur employees ke saath har email, call record aur internal team note ko ek timeline mein rakhta hai (no-login readiness links security ke liye `[emailed link]` ke taur par masked rehte hain).
3. **`Reports` Tab**: Present shift ki 5 standard live reports (**Daily briefing** default, plus 4 more) screen par dikhata, **PDF/Excel** download karta, aur **`.eml` email draft** banata hai (remember: yeh *present snapshot* reports hain; finished storm ki closeout report `Weather` tab par milti hai).

---

### 1. Part A — `Escalations` Tab (Issues Track & Resolve Karna)

Har escalation ek site par ek issue track karti hai (`ESC-0001`...), jisme view filter (`Open`, `Needs approval`, `Service reported`, `Closed`, `All`), search, **`Export`**, aur **`+ New escalation`** hota hai.

![Escalations tab showing ESC numbers, Status, Waiting on, Owner, and view filter](./images/onboarding-guides/scc2-phase4-escalations-tab.png)

1. **`+ New escalation` Raise Karna** *(Escalations tab, Sites tab, Overview tile, Site Details panel, ya Conversation se)*:
   - `Site` chunein, `Issue` (up to **255 chars**) aur `Details` (up to **2,000 chars**) likhein.
   - `Category` chunein: `Ice control`, `Sidewalk shoveling`, `Plow + ice control`, `Missed area`, `Hauling`, ya `Other`.
   - `Reported by` (`Desk` / `Client caller`), `Received by` (`Not said` / `Phone call` / `Email`), `Contractor`, aur optional `Work order number` bharein *(Client save par site se khud pick hota hai)* → **`Create escalation`**.

![New escalation modal with Site, Issue, Details, Category, Reported by, Received by, and Contractor](./images/onboarding-guides/scc2-phase4-new-escalation.png)

2. **Escalation Par Kaam (`ESC-xxxx` Page):**
   - `Weather when raised` section us moment ka radar, snowfall estimate, NBM forecast aur NWS products record karta hai jab escalation save hui *(yeh property par snow ki asli measurement nahi hai; storm record closeout report par hota hai)*.
   - **Action Buttons & What They Enter:**
     - **`Assign`**: Team se ek **`Owner`** lagayein *(Dispatch aur Set ETA ke liye pehle Owner hona zaroori hai!)*.
     - **`Link work order`** / **`Create work order`**: Existing WO number jodein ya naya WO banayein *(`Work Orders Add` right zaroori)*.
     - **`Request approval`**: `Scope` (work describe karta hai, approve nahi), `Authorization` (hiring company approval record karta hai), aur `Not to exceed (USD)` limit set karke **`Save fields`** dabayein *(approval linked work order ki contractor NTE limit update kar sakti hai)*.
     - **`Client confirmed fixed`**: `How`, `Who`, `Their role`, aur `When`.
     - **`Close with a reason`** *(`Work Orders Add` right zaroori)*: Reason (`Contractor ready`, `Duplicate`, `Out of scope`, `Client cancelled`, ya `Other (say why)`) + `Note`.
   - **Statuses Flow:** `Reported` → `Assigned` → `Dispatched` → `Service reported` *(report ke baad koi snow service log ho)* → `Closed` *(sirf `Client confirmed fixed` ya `Close with a reason` se band hota hai)*.

![Open escalation page showing Weather when raised, action buttons, NTE/Approval/Scope cards, and history](./images/onboarding-guides/scc2-phase4-escalation-detail.png)

![Close with a reason modal showing Operational reason for closing and Note](./images/onboarding-guides/scc2-phase4-close-reason.png)

3. **Three-Side Conversation Box (`Write on the escalation`):**
   - **`Internal`**: Sirf aapki team — kabhi bahar send nahi hota.
   - **`Client side`**: Client contacts ko **email + reply link** bhejta hai.
   - **`Contractor side`**: Contractor ko **email + reply link** bhejta hai.
   - Client/Contractor sides par **`Record a call`** phone call log karta hai (bina email bheje).

---

### 2. Part B — `Communication` Tab & `Conversations` Page

`Communication` tab aur left menu wala **`Conversations`** ek hi interface hain (Conversations poora account cover karta hai aur usmein **`Storm`** filter extra hota hai).
- **Person Dhoondna:** Chips (`Urgent`, `1 unanswered`), filters **`Who`** (`Everyone`, `Contractors`, `Clients`, `Employees`), **`Activity`** (`Last 48 hours`, `Last 7 days`, `Last 30 days`, `All`), Search (`person`, `site`, `WO`, `ESC #`), aur **`New conversation`** (saare storms ki full history wale log).
- **Timeline Filters & Actions:** **`Written by`** (`Anyone`, `Us`, `Them`, `Sitefotos`), **`Channel`** (`Any channel`, `Email`, `Phone`, `In person`, `Sitefotos`), **`Show earlier`**, aur **`+ New escalation`**.
- **Message Likhte Waqt (`About` Context):** Pehle **`About`** dropdown se koi open conversation (e.g., site ka callout) chunein warna `"There is no open conversation with this person to write in."` dikhega. **`Internal note (your team only)`** ON karne par note sirf team ke liye save hota hai, aur **`Record a call`** phone conversation log karta hai.

![Communication tab showing unanswered badges, filters, masked emailed links, and Internal note switch](./images/onboarding-guides/scc2-phase4-communication-tab.png)

---

### 3. Part C — `Reports` Tab (5 Present Snapshot Reports)

Shift change par team ko current storm picture dene ke liye **`Reports`** tab **Daily briefing** par khulta hai (`Snapshot` date, **`Group by`**: `Zone` / `Snow Contractor` / `Internal Manager 1` / `No grouping`, **`Filters`**, **`PDF`**, **`Excel`**, aur **`Draft email`**).

1. **Daily Briefing Ke Parts:**
   - **Snapshot summary (4 tiles):** `Sites requiring service`, `Open escalations`, `Sites with open escalations`, `Service need unknown`.
   - **Site overview + Oldest open escalations** + expandable **`How this report is calculated`**.
   - **Report detail (5 Tabs — Downloads mein sab 5 tables aati hain):** `Summary`, `Open escalations`, `Sites requiring service`, `Oldest 10%`, `Highest snowfall`.
2. **5 Standard Reports Ki Counting Rules:**
   - **`Daily briefing`**: Ek site par 1 ya zyada open escalations hon tab bhi affected site **1 baar** count hoti hai.
   - **`Open escalations`**: Ek site par 2 escalations hon toh **2 escalations** aur **1 affected site** count hoti hain.
   - **`Sites requiring service`**: Sirf confirmed service-needed flag wali sites count hoti hain (missing requirements ya weather data wali **`unknown`** rehti hain).
   - **`Overdue escalations`**: Har group mein sabse purane **10%** (upar whole number tak rounded up).
   - **`Sites furthest behind`**: Last service ke baad sabse zyada snow wale top **10%** (2 lists: all ranked sites + requiring service).
3. **Email Draft Download (`Draft email`):**
   - Audience chunein (`Client team`, `Snow Contractor` — yahan **`Vendor`** select karne par report sirf usi contractor tak scope ho jati hai, ya `Internal team`).
   - PDF / Excel (`.xlsx`) + Sections tick karke **`Download email draft`** dabayein → ek **`.eml` file** download hogi jise apni mail app mein khol kar khud send karein *(Sitefotos directly send nahi karta)*.

![Report detail on Reports tab grouped by Snow Contractor showing all 5 tabs and Downloads note](./images/onboarding-guides/scc2-phase4-reports-detail.png)

---

### 4. How the System Actually Works (System Logic)

1. **Security Masking of Readiness & Forecast Links (`[emailed link]`):**
   Kyunki readiness aur forecast links bina Sitefotos login ke open hoti hain, system shared `Communication` / `Conversations` timeline mein asal token chhupa kar **`[emailed link]`** dikhata hai — real working link sirf us person ki apni email inbox mein hoti hai taake office mein koi doosra us link se us contractor ke naam par answer submit na kar sake!
2. **Escalation Gating & Cost Limit Propagation:**
   - **Owner Gate:** `Dispatch` aur `Set ETA` tab tak blocked rehte hain jab tak `Assign` se Owner na lagaya jaye.
   - **Approval vs. Scope:** `Scope` sirf work describe karta hai (approve nahi karta); `Request approval` mein entered **`Authorization`** aur **`Not to exceed (USD)`** linked work order ki **contractor limit** update kar sakte hain (and every change posts to history).
   - **`Work Orders Add` Right Gate:** Escalation se Work Order create karna ya `Close with a reason` karna is permission par locked hota hai.
3. **Draft `.eml` Export vs. Live Email (`Reports` vs. `Communication`):**
   `Reports > Draft email` ko Sitefotos directly send nahi karta — woh contractor-scoped attachments ke saath ek standard **`.eml` draft** generate karta hai taake aap apni email client (`Outlook` / `Mail`) se recipients verify karke bhej sakein. Jabke **`Weather > Closed > Closeout Report`** finished storm ka permanent snapshot rakhta hai.

```mermaid
flowchart TD
    ESC["Escalation Raised (+ New Escalation / Not Ready / Client Request)"] --> STS1["Reported"]
    STS1 -->|"Assign Owner (Required Before Dispatch / ETA)"| STS2["Assigned"]
    STS2 -->|"Dispatch / Set ETA / Request Approval (Scope + Auth + NTE USD)"| STS3["Dispatched (Approval Can Update Linked WO Contractor Limit)"]
    STS3 -->|"Snow Service Logged After Report"| STS4["Service reported"]
    STS4 --> CLS{"Close Gate (Only 2 Ways)"}
    CLS -->|"Client confirmed fixed"| DONE["Closed"]
    CLS -->|"Close with a reason (Requires Work Orders Add)"| DONE
    COM["Communication / Conversations: Select About Open Context"] --> COMT{"Channel / Side"}
    COMT -->|"Internal Note"| INT["Team-Only (Never Emailed)"]
    COMT -->|"Client / Contractor Side Email"| EXT["Emailed With Reply Link ([emailed link] Masked in Timeline)"]
    COMT -->|"Record a call"| LOG["Logged Without Sending Email"]
    RPT["Reports Tab (Present Snapshot: 5 Reports + 5 Detail Tabs)"] --> DRF["Draft email (Vendor-Scoped Option) -> Downloads .eml File -> Send From Mail App"]
```

---

### 5. Practical Tips & Quick Troubleshooting
- **Owner & Internal Notes ka discipline:** Escalation aate hi sabse pehle **`Assign`** se owner lagayein, aur team discussion hamesha **`Internal`** side / **`Internal note`** par rakhein taake client ya contractor ko na jaye.
- **Shift handoff par `Daily briefing` + Vendor-Scoped Reports:** Har shift change par `Daily briefing` chalayein, aur `Snow Contractor` group karke **`Draft email`** se har contractor ko unki apni scoped report `.eml` mein bhej dein.
- **Troubleshooting Quick Checks:**
  - *Work order create ya reason ke saath close nahi ho raha?* → Admin se role mein **`Work Orders Add`** permission check karwayein.
  - *NTE set karne ka option kahan hai?* → Escalation par **`Request approval`** khol kar **`Not to exceed (USD)`** bharein aur **`Save fields`** dabayein.
  - *Dispatch button kaam nahi kar raha?* → Pehle **`Assign`** se Owner select karein.
  - *Message box kehta hai `"no open conversation"`?* → Neeche **`About`** dropdown mein koi open site/callout thread chunein.
  - *Client ko message nahi mila?* → Check karein aapne **`Client side`** chuna tha, **`Internal`** nahi.
  - *Report email send kyun nahi hui?* → **`Draft email`** sirf **`.eml` file download** karta hai — use apni email app mein khol kar wahan se send karein!

---

## 36. Snow Command Center 2, Phase 2: Reading the Desk
- **Source:** [Snow Command Center 2, Phase 2: Reading the Desk](https://help.sitefotos.com/articles/snow-command-center-2-for-vendors-phase-2-reading-the-desk)
- **Last Updated:** December 2026 *(Help article updated December 19, 2026)*

### Quick Summary (Urdglish)
Yeh **Snow Command Center 2 (SCC2)** training ka **Phase 2 of 4** hai, jo aapko poori desk ko padhna aur use karna sikhata hai: upar **Map** (markers, weather/snow rings, filters, polygon **`Select on map`**), side mein **`Details` Panel** & **Storm Scorecard**, aur neeche **`Overview`** (6 live status tiles + **`Prioritize sites`** + **`YOUR RUNS`**) aur **`Sites`** tab (per-service **`matched / due`**, **`App / Manual`**, aur **`Service Level Status`**). Desk har **minute refresh** hoti hai!

---

### 1. The Desk at a Glance (10 Key Areas)

1. **`Find a site on the map`**: Name, address, city, zip ya site ID se dhoondein.
2. **`Filters`**: Map aur sabhi 7 tabs ek saath narrow karte hain (`Storm`, `State`, `Client`, `Contractor` — AND match).
3. **`Select on map`**: Map par polygon draw karke sites select karein.
4. **`Storm settings`**: Pre-storm / Post-storm billing hours *(Phase 1)*.
5. **Weather layers**: `Next 24 h`, `Next 48 h`, `Next 72 h`, `Snow so far`, `Since service` + overlays `Radar` aur `Warnings`.
6. **Sites card**: Map par visible sites ki count + active **vehicles** aur **field users** (arrow details kholta hai).
7. **`Legend`**: Marker colors (status) aur snow rings (depth).
8. **`Street` / `Satellite`**: Base map toggle.
9. **`Expand` / `Hide` + Drag Bar**: Poori screen panel ya map ko dein, ya beech ka divider drag karein.
10. **The 7 Tabs**: `Overview`, `Weather`, `Sites`, `Escalations`, `Callouts`, `Communication`, `Reports`.

![Numbered layout of Snow Command Center 2 Desk showing items 1 through 10](./images/onboarding-guides/scc2-phase2-desk-numbered.png)

> **Terminology Note:** Ek hi company desk par **`Contractor`**, reports mein **`Snow Contractor`**, email draft mein **`Vendor`**, aur client portal par **`Vendor` / `Snow vendor`** kehlati hai.

---

### 2. The Map, Weather Layers, Filters & Polygon Selection

#### A. Weather Layers & Map Legend
Ek snow ring layer chunein, aur uske upar **`Radar`** (6h history slider `−6 h` se `Latest` tak) ya **`Warnings`** (NWS warnings) ON/OFF karein *(fresh forecast run missing ho toh bar par `Forecast unavailable` aur last run ka time dikhta hai)*.
- **Marker Fill Colors (`Service status`):** Dark red = **`Behind`** | Green = **`On track`** | Blue = **`Ahead`** | Dark gray = **`No service due`** | White with dark outline = **`Needs data`** | Light gray = **`No activity`**.
- **Snow Rings (8 Steps):** `< 1` se `10+ inches` tak (`<1`, `1-2`, `2-3`, `3-4`, `4-6`, `6-8`, `8-10`, `10+`). **Grey ring ka matlab `"no estimate (unknown)"` hota hai, `"zero"` nahi!**

![Map with Legend open showing service status marker colors and 8-step snow rings](./images/onboarding-guides/scc2-phase2-map-legend.jpg)

#### B. Filtering & `Select on map` Polygon Tool
- **`Filters`**: `Storm`, `State`, `Client`, aur `Contractor` chunein; **`Storm sites only`** sirf **map markers** ko narrow karta hai *(tabs pehle se hi sirf storm sites dikhate hain)*. Clear karne ke liye `Clear all` ya `Show all` dabayein.
- **`Select on map`**: Click karein (`Drawing - click to stop` ban jayega) → map par corners click karein → first point par click, double-click, ya `Enter` se close karein (`Backspace` last point hatata hai, `Escape` cancel karta hai).
- Selection hote hi tabs ke upar bar khulti hai: **`Start storm`**, **`Start a run`**, **`Add to storm`**, **`Clear`** *(yaad: manually start kiye gaye storm se readiness request khud nahi jati!)*.

![Drawing an outline polygon with Select on map](./images/onboarding-guides/scc2-phase2-select-on-map.png)

---

### 3. The Site `Details` Panel & Storm Scorecard

Kisi marker ya `Sites` row par click karne par right side mein **`Details`** drawer khulta hai *(pin icon se panel pinned rakhein, `X` se band karein)*:
- **Top Actions:** `Create` (**`Work order`**, **`Web form`**, **`+ Escalation`**), `Communicate` (**`Email`**, **`Conversations`**), aur expandable **`Contractor`** (yahan unke **`Additional Contacts`** — 2nd aur 3rd contacts ke phone/email bhi dikhte hain).
- **4 Detail Tabs:**
  - **`Overview`**: `Snow so far`, `Level / trigger`, `Last service`, `Services performed`, `Readiness`, `Check-ins`, `Photos since the storm began`, aur **`Details`** link.
  - **`Activity`**: `Photos`, `Forms`, `Services`, `Materials`, aur `Work orders` counts + activity timeline.
  - **`Weather`**: `Radar now`, `Snow since last service`, `Snow so far`, `Snow forecast`, `Forecast to reach trigger`, `Forecast sent to contractor`, aur `Draft storyline`.
  - **`WOs & Escalations`**: Site ke work orders aur escalations + open counts.
- **Storm Scorecard (`Details` link at bottom of Overview):** Site ke har service type ki **`DONE`** vs **`REQUIRED`** counts dikhata hai, aur neeche 3 actions deta hai: **`+ New escalation`**, **`Conditions`**, aur **`Remove from storm`** *(ek site khud storm se kabhi bahar nahi aati — hatane ka sirf yahi rasta hai!)*.

![Site Details panel open beside Overview tab showing Services performed and quick actions](./images/onboarding-guides/scc2-phase2-details-panel.png)

![Storm scorecard for a single site showing DONE vs REQUIRED counts and Remove from storm](./images/onboarding-guides/scc2-phase2-storm-scorecard.png)

---

### 4. `Overview` Tab & `Sites` Tab

#### A. `Overview` Tab (6 Tiles + `Prioritize sites` + `YOUR RUNS`)
Har tile storm sites ki live count dikhati hai aur click karne par **`Sites`** tab ko usi subset par filter karke kholti hai:
1. **`Sites with open escalations`** *(+ `+ New escalation` link)*
2. **`Sites that require service now`** *(agar **`6 unknown`** chip dikhe toh 6 sites ka assessment missing hai; zero + unknown ka matlab "unknown" hai, "nothing due" nahi! **`Prioritize sites`** baaki sites ko shortfall aur snow since last service ke hisaab se rank karta hai — ek service type ka extra kaam doosri type ki kami poori nahi karta)*
3. **`Sites in active weather`** *(jahan abhi baraf gir rahi hai)*
4. **`Sites forecast to reach trigger`**
5. **`Check-ins without checkouts`** *(`4 hours` ki window)*
6. **`Sites with no photos since storm start`**
- **`YOUR RUNS`**: `Start a run` se banaye gaye runs yahan list hote hain.

![Overview tab showing the six status tiles and YOUR RUNS list](./images/onboarding-guides/scc2-phase2-overview-tiles.png)

#### B. `Sites` Tab (Columns, `matched / due`, & `App / Manual`)
- Controls: **`Group by`** (`Service level`, `Contractor`, `Client`, `No grouping`), **`Search sites`**, **`Columns`**, aur **`Export`**.
- **Important Columns:**
  - **`Contractor`**: Contractor na ho toh **`Self-performed`** likha aata hai.
  - **`Level / trigger`**: Trigger na ho toh **`No trigger on file (1 in used)`** aata hai *(system 1 inch fallback use karta hai)*.
  - **`Service Level Status`**: `Behind`, `On track`, `Ahead`, `No service due`, ya **`Needs data`** *(snow column mein `Unknown` hone par `Needs data` aata hai)*.
  - **Per-Service Columns (`matched / due`):** Pehle `Plows`, `Shovels`, `Deice lots`, `Deice walks` aur uske baad aapke account ke apne custom service types *(e.g., `"0 / -"` matlab abhi koi matched aur due nahi)*.
  - **`App / Manual`**: Mobile app se aaye services vs. desk/import ke through manual services.
  - **`Readiness`**: `Ready`, `Unanswered`, ya blank (agar request na gayi ho).

![Sites tab showing Level/trigger, Snow so far, Contractor forecast, and Service Level Status](./images/onboarding-guides/scc2-phase2-sites-tab.png)

![Sites tab scrolled right showing matched/due columns, App/Manual counts, and Readiness](./images/onboarding-guides/scc2-phase2-sites-tab-right.png)

---

### 5. How the System Actually Works (System Logic)

1. **Multi-Storm Worst-Status Rollup & Missing-Trigger Fallback:**
   - Agar ek hi site ek waqt mein **do running storms** mein shamil ho, toh map marker uski dono statuses mein se **zyada kharab (worse) status** dikhata hai (`Behind` overrides `On track`).
   - Agar kisi site par Snow Service Level set na ho, toh desk **`No trigger on file (1 in used)`** ke saath **`1 inch`** default trigger maan kar track karti hai.

2. **Strict Non-Substitution Ranking (`Prioritize sites`) & `Unknown` Safety:**
   - **`Prioritize sites`** sites ko **(1) shortfall across all service types** aur **(2) snow since last service** par rank karta hai — **ek service ki extra completion (e.g., 2 extra Salt passes) kisi doosri service ke shortfall (e.g., Shovels Behind) ko compensate nahi karti**!
   - Jis site ka snow estimate available na ho (`Unknown` / grey ring / `Needs data`), use `0` nahi maana jata aur `Prioritize sites` list se alag top count mein dikhaya jata hai.

3. **Explicit Site Membership (`Remove from storm`) & 4-Hour Unchecked-Out Window:**
   - Storm join hone ke baad koi site khud storm se exit nahi hoti — uske liye Scorecard mein **`Remove from storm`** click karna zaroori hai.
   - `Check-ins without checkouts` **4-hour** open session window check karta hai.
   - Desk har **60 seconds (1 minute)** par counts auto-refresh karti hai.

```mermaid
flowchart TD
    MAP["SCC2 Desk (Auto-Refreshes Every Minute): Map + 7 Tabs"] --> LAY["Snow Layer + Radar (-6h to Latest) + NWS Warnings"]
    MAP --> MRK{"Site Status Calculation"}
    MRK -->|"No Snow Estimate"| UNK["White Outline / Grey Ring = Needs Data (Unknown != 0)"]
    MRK -->|"In 2 Running Storms"| WRS["Shows Worse Status of the Two"]
    MRK -->|"No Service Level"| DEF["Shows No trigger on file (1 in used)"]
    MAP --> TILES["Overview Tab (6 Tiles): Click Tile -> Opens Filtered Sites Tab"]
    TILES --> PRI["Prioritize Sites: Rank by Total Shortfall -> Snow Since Last Service (No Cross-Service Substitution)"]
    MAP --> DET["Click Marker/Row -> Details Panel (WO / Web Form / + Escalation / Additional Contacts)"]
    DET --> SCR["Details Link -> Storm Scorecard (DONE vs REQUIRED) -> Only Place to Remove From Storm"]
```

---

### 6. Practical Tips & Quick Troubleshooting
- **Storm mein `Overview` Tiles aur `Prioritize sites` se Kaam Karein:** Guessing ki bajaye `Sites that require service now > Prioritize sites` se crews ko sabse pehle worst-shortfall sites par bhejein, aur kai sites dekhte waqt `Details` panel ko **pin** kar lein.
- **`Columns` Button Se Apne Service Types Lagayein:** `Sites` tab par `Columns` khol kar apne custom catalog service types enable kar dein taake poori team ko ek nazar mein `matched / due` dikhe.
- **Troubleshooting Quick Checks:**
  - *Site par **`Needs data`** aa raha hai?* → Abhi us site ka snow estimate desk par nahi aaya; jab tak estimate nahi milega due services count nahi ho saktin.
  - *Tile `0` dikha rahi hai lekin site ko service chahiye?* → Tile par **`unknown`** chip aur site ka **`Level / trigger`** check karein.
  - *Site map par nahi mil rahi?* → **`Filters`** clear karein (`Show all`), **`Storm sites only`** OFF karein, aur **`Find a site on the map`** use karein.

---

## 37. Employees: Resend Login Emails to Several Users at Once
- **Source:** [Employees: Resend Login Emails to Several Users at Once](https://help.sitefotos.com/articles/new-release-resend-login-emails)
- **Last Updated:** December 19, 2026 *(Article updated December 18, 2026)*

### Quick Summary (Urdglish)
Ab **Main Account Holder** **`Settings > Permissions`** mein ek-ek user ke bajaye **kai users ko ek saath** website login email dubara bhej sakta hai (`Resend Login Emails (n)`). **Zaroori Warning:** Resend confirm karte hi select kiye gaye users ka **purana password foran kaam karna band kar deta hai**, jab tak woh nayi email khol kar uske link/password se sign in na karein! Iske ilawa **Managers aur Admins `Settings > Permissions` mein apna role ya site restriction khud change nahi kar sakte** — sirf Main Account Holder hi `Settings` kholta hai *(ya zaroori permission ho toh admin apne `CRM > Employees` record se apna role badal sakta hai)*.

---

### 1. Prerequisites (Shuru Karne Se Pehle)
- Aap **Main Account Holder** hon *(sirf main account holder `Settings > Permissions` khol sakta hai)*.
- Jin logon ko select kar rahe hain unka pehle se website login bana hona chahiye *(woh `User Permissions` list mein dikhte hon)*.
- List mein har bande ki email sahi aur readable ho.

---

### 2. Step-by-Step Guide (Urdglish mein)

#### A. Kai Users Ko Ek Saath Login Emails Resend Karna
1. Top-right par apna **profile avatar** click karke **`Settings`** chunein.
2. **`PERMISSIONS`** tab open karein.
3. Har us user ke aage **checkbox** tick karein jisko nayi login email bhejni hai *(Search box se jaldi dhoondein, ya page ki saari rows tick karne ke liye table header checkbox dabayein)*.
4. Table ke upar **`Resend Login Emails (n)`** button click karein *(yeh button tabhi dikhta hai jab kam az kam 1 row ticked ho)*.
5. Confirmation modal (`"Reset n passwords and email new ones?"`) carefully padhein — ismein sab selected users ke naam, emails, aur yeh warning likhi hoti hai ke unka **current password foran stop** ho jayega.
6. Confirm (**`Reset n Passwords And Send`**) dabayein → Har selected user ko nayi login email chali jayegi.

![Confirmation dialog titled Reset passwords and email new ones over the User Permissions table](./images/onboarding-guides/employees-resend-login-confirm.png)

#### B. Kab Use Karein (`When to Use It`)
- Nayi office team add hui hai aur abhi kisi ne sign in nahi kiya.
- Kai logon ne apna original welcome email delete kar diya ya kho diya hai.
- Staffing change ke baad poore group ko fresh link ke saath sign in karwana ho.

---

### 3. Who Can Change a User's Role & How the System Actually Works

1. **Immediate Password Invalidation Security Model (`Reset Passwords & Send`):**
   - **`Resend Login Emails`** sirf purana welcome email forward nahi karta — woh server par **naya Sitefotos password generate** karta hai aur selected users ka **existing password immediately invalidate** kar deta hai. Jab tak user nayi email open karke naye details se login nahi karta, purane credentials kaam nahi karte.
   - *(Ek akele bande ka password khud set karna ho toh row par **`Change user password`** use kar sakte hain).*

2. **Two-Path Role Governance (`Settings > Permissions` vs. `CRM > Employees`):**
   - **Main Account Holder (`Settings > Permissions`):** Main account holder ka apna koi Role nahi hota, isliye woh sab kuch kar sakta hai — sirf wahi `Settings > Permissions` khol kar kisi ka **`User Role`** ya **`Restrict user to assigned sites`** change kar sakta hai.
   - **Self-Escalation Lock (Managers & Admins):** Managers aur Admins **`Settings > Permissions`** khol hi nahi sakte, aur na wahan se apna role ya `Restrict user to assigned sites` setting badal sakte hain.
   - **Employee Record Exception:** Agar kisi Admin ke role mein right permissions hon, toh woh apne **employee record (`CRM > Employees`, `Website Login Permissions`)** par ja kar apna role update kar sakta hai.

```mermaid
flowchart TD
    USR{"Who Is Acting?"} -->|"Main Account Holder (Has No Role)"| SET["Opens Profile Avatar > Settings > PERMISSIONS"]
    USR -->|"Manager / Admin"| BLK["Cannot Open Settings > Permissions or Change Own Site Restriction There"]
    BLK -->|"Has Right Role Permissions?"| EMP["Can Change Own Role on Employee Record (CRM > Employees > Website Login Permissions)"]
    SET --> ACT{"Action"}
    ACT -->|"Change Role / Restrict Sites"| SUB1["Updates Any User's Role or Restrict user to assigned sites"]
    ACT -->|"Tick 1+ Rows -> Resend Login Emails (n)"| CNF["Confirmation Modal: Lists Names, Emails & Warns Old Password Stops Immediately"]
    CNF -->|"Reset n Passwords And Send"| INV["Old Passwords Invalidated Right Away + Fresh Login Emails Sent"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Resend Se Pehle Team Ko Inform Karein:** Kyunki current password foran invalid ho jata hai, pehle logon ko bata dein taake jo signed-in hain woh nayi email se dobara login kar sakein.
- **Pehle Email Column Check Karein:** Agar kisi ka email address ghalt hai, toh resend se pehle **`CRM > Employees`** mein uska employee record edit karke email theek karein.
- **Troubleshooting Quick Checks:**
  - *Email nahi mili?* → `User Permissions` list mein email check karein, user ko **Spam/Junk** dekhne kahein, aur sirf us ek user ke liye dubara resend karein.
  - *Purana password kaam karna band kar gaya?* → Yeh resend ke baad expected hai — user ko newest login email ke link se sign in karna hoga.
  - *Apna role change nahi kar pa raha?* → `Settings > Permissions` sirf Main Account Holder khol sakta hai; agar aapke role mein right permissions hon toh `CRM > Employees` par apne employee record se badlein, warna Main Account Holder se kahein.
  - *`Resend Login Emails` button nahi dikh raha?* → Jab tak kam az kam **ek row tick** na karein button show nahi hota.

---

## 38. Limit Which Sites an Employee Can See (Mobile App and Website)
- **Source:** [Limit Which Sites an Employee Can See (Mobile App and Website)](https://help.sitefotos.com/articles/limit-employee-site-access)
- **Last Updated:** December 19, 2026 *(Article updated November 2026)*

### Quick Summary (Urdglish)
Agar aap satellite crews ya regional staff ko **sirf wahi sites dikhana chahte hain jin par woh kaam karte hain**, toh Sitefotos yeh control **2 bilkul alag jagahon** se karta hai:
1. **Mobile App Visibility (`Routes` + `Default Site List`):** Routes banayein (`Active = ON`), employee assign karein, aur **`CRM > Employees`** mein **`Default Site List`** **uncheck** karein *(agar checked rahe toh employee ko assigned routes ke saath **30-mile radius** ke andar baaki sites wala `Sites` tab bhi dikhta hai)*.
2. **Website Visibility (`Restrict user to assigned sites` + `Internal Managers`):** **`Settings > Permissions`** mein **`Restrict user to assigned sites`** tick karein, aur phir **`Sites`** page par har site mein us employee ko **`Internal Manager`** ke taur par add karein (agar employee dono platforms use karta hai toh **dono** parts setup karein!).

---

### 1. Prerequisites (`Before You Start`)
- Person ka **`CRM > Employees`** mein record bana hona chahiye **usi email ke saath** jisse woh app mein sign in karega *(agar koi Company ID + kisi aise email se login kare jo employee record par nahi hai, toh employee card wali mobile settings us par apply nahi hotin!)*.
- Jin sites par woh kaam karega woh pehle se **`Sites`** mein bani hon.

---

### 2. Step-by-Step Guide (2 Separate Parts)

#### Part 1: Mobile App Limit (`Routes` + Uncheck `Default Site List`)
1. Left menu mein **`Routes`** kholein aur **`New Route`** click karein.
2. Route ka naam dein, **`+`** button se employee ki sites add karein, aur **`Active`** ON rakhein.
3. **`Route is assigned to`** ke neeche employee select karke **`Save`** karein.
4. Ab **`CRM > Employees`** mein us employee ka record kholein.
5. **`Routes`** section mein **`Default Site List`** checkbox **uncheck** karein aur confirm karein ke nayi route green **`Assigned`** dikha rahi hai → **`Save`** dabayein.

> **Result:** App mein ab sirf wahi sites dikhengi jo is employee ki assigned routes par hain *(agar **`Default Site List`** checked ho, toh assigned routes ke saath **30-mile radius** ke andar company ki doosri sites dikhane wala **`Sites`** tab bhi enable rehta hai)*.

![Employee record Routes section showing Default Site List unchecked and Assigned routes](./images/onboarding-guides/limit-employee-site-access-routes.png)

---

#### Part 2: Website Limit (`Restrict user to assigned sites` + `Internal Managers`)
1. Top-right **avatar** par click karke **`Settings`** open karein aur **`PERMISSIONS`** tab par jayein *(Main Account Holder ke liye)*.
2. `User Permissions` ke aage **`+`** button dabayein (ya existing user edit karein).
3. **Employee**, **Password**, **Default Page**, aur **User Role** chunein.
4. **`Restrict user to assigned sites`** checkbox tick karein aur **`Save`** click karein.
5. **Employee Ko Sites Assign Karein (`Internal Managers`):** Ab **`Sites`** par jayein, har site kholein aur us employee ko **`Internal Managers`** mein add karke site save karein *(kai sites par ek saath add karne ke liye **`Sites > Bulk Actions`** use karein)*.

> **Result:** Website par login karne par employee sirf wahi sites dekhega jahan woh **Internal Manager** hai *(lekin kaunse modules aur buttons use kar sakta hai, yeh abhi bhi uske **`User Role`** se control hoga)*.

![Add User dialog in Settings Permissions with Restrict user to assigned sites checked](./images/onboarding-guides/limit-employee-site-access-add-user.png)

---

#### Check the Setup
1. Employee se kahein ke mobile app se **sign out** karke dobara **employee record wali email + aapki Company ID** se **sign in** karein.
2. **`CRM > Employees`** ke **`Web Accounts`** view mein verify karein ke employee list ho raha hai.

---

### 3. How the System Actually Works (System Logic)

1. **Two Independent Access Engines (Mobile vs. Web Do Not Share One Setting):**
   - **Mobile App Filter (`Routes`):** App sirf `CRM > Employees > Routes` ko dekhta hai (`Default Site List` OFF → sirf Active Assigned Routes; ON → Active Assigned Routes + 30-mile nearby `Sites` tab). Website ke `Internal Manager` setting se mobile app filter nahi hoti, aur mobile route se website filter nahi hoti!
   - **Website Filter (`Settings > Permissions` + `Internal Manager`):** Web portal tab tak employee ko company ki saari sites dikhata hai jab tak **`Restrict user to assigned sites`** ON na ho; ON hote hi query sirf woh sites return karti hai jahan employee **`Internal Managers`** ke taur par added hai (Role abhi bhi module actions control karta hai, jabke restriction site scope control karti hai).

2. **Email Matching Security Boundary (Mobile Login Trap):**
   - Mobile app login karte waqt server login **Email + Company ID** ko `CRM > Employees` ke exact email record se match karta hai. Agar koi user aapki Company ID ke saath koi alag email use kare jo employee record par nahi hai, toh us par employee-card `Routes` / `Default Site List` limits bypass ho sakti hain!

```mermaid
flowchart TD
    EMP["Prerequisite: Employee Record in CRM > Employees (With Exact Sign-In Email)"] --> PLAT{"Which Platform Needs Site Limiting?"}
    PLAT -->|"Mobile App (Part 1)"| MOB1["Routes: Create Route + Add Sites + Active ON + Assign Employee + Save"]
    MOB1 --> MOB2["CRM > Employees > Routes: Default Site List?"]
    MOB2 -->|"Unchecked"| MOB3["App Shows ONLY Assigned Active Routes"]
    MOB2 -->|"Checked"| MOB4["App Shows Assigned Routes + Sites Tab Within 30-Mile Radius"]
    PLAT -->|"Website (Part 2)"| WEB1["Settings > Permissions: Tick Restrict user to assigned sites + Set User Role + Save"]
    WEB1 --> WEB2["Sites Page (or Bulk Actions): Add Employee to Internal Managers"]
    WEB2 --> WEB3["Website Shows ONLY Managed Sites (User Role Still Controls Module Actions)"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Dono use karne wale staff ke liye dono setup karein:** Agar koi field supervisor mobile app aur website dono use karta hai, toh **Part 1 (`Routes` + `Default Site List` unchecked)** aur **Part 2 (`Restrict user to assigned sites` + `Internal Managers`)** dono complete karein.
- **Website par blank/zero sites dikhein toh:** `Restrict user to assigned sites` tick karne ke baad agar user ko koi site na dikhe, toh check karein ke **`Sites`** page par use **Internal Manager** mein add kiya gaya hai ya nahi (Bulk Actions se seconds mein add ho jata hai!).
- **App mein changes update na hon toh:** Employee ko app se **sign out** karke apni employee-record wali exact email aur **Company ID** se dobara sign in karne ko kahein.
- **30-mile nearby tab band rakhna ho:** Agar satellite crew ko paas ki un-assigned sites par ghalti se check-in karne se rokna hai toh `Default Site List` lazmi **uncheck** rakhein.

---

## 39. Form Builder: Minimum Photos, Inspection Field and Gallery Uploads
**Source:** [Form Builder: Minimum Photos, Inspection Field and Gallery Uploads](https://help.sitefotos.com/articles/form-builder-minimum-photos-inspection-field-and-gallery-uploads)  
**Category:** Onboarding Guides | **Last Updated:** December 19, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
Form Builder mein 3 important photo-control updates aaye hain jo field proof aur inspection workflow ko tight banate hain:
1. **Minimum Photos Required:** Aap kisi bhi photo field (jaise `Before Picture` ya `After Picture`) par minimum photos ki limit set kar sakte hain — jab tak utni photos nahi lagti, crew form submit nahi kar sakta.
2. **Inspection Field (New Unified Workflow):** Purana alag **`Photomap Inspection`** form type khatam kar ke ab har standard form mein **`Inspection`** field drag-and-drop kiya ja sakta hai. Crew photo le kar site map par pin lagata hai aur data seedha **`Site Observations`** mein jata hai.
3. **Disable Upload From Gallery:** Agar aap chahte hain ke crew purani gallery photos ya pehle se saved photos upload na kare aur sirf **live Sitefotos app camera** se photo le, toh **`Compliance`** settings mein **`Disable Upload From Gallery`** tick kar dein.

> **Prerequisite:** Aap ke paas **`Forms`** module ka access hona chahiye. Form Builder mein **`Save`** click karne ke baad changes apply ho jate hain — crews ko sirf app **refresh** karni hoti hai (log out karne ki zaroorat nahi), aur next time jab form load hoga toh naye rules active honge.

![Form Builder layout showing left fields palette, center phone preview, and right settings panel](./images/onboarding-guides/form-builder-photos-overview.jpg)

---

### 2. Step-by-Step Guide (Urdglish)

#### Part A: Minimum Number of Photos Require Karna
1. Backoffice mein **`Forms`** par jayein aur apna form open karein.
2. Center wale **phone preview** mein us photo field par click karein jahan limit lagani hai (maslan `Before Picture`).
3. Popover mein sab se pehle **`Required`** checkbox tick karein. *(Note: `Minimum Photos Required` wala box sirf tab appear hota hai jab `Required` tick ho.)*
4. **`Minimum Photos Required`** field mein number likhein (maslan `1`, `2`, ya jitni photos laazmi chahiye).
5. Field popover mein **`Apply`** par click karein, aur phir form ke top-right par green **`Save`** button dabayein.
   - **Result:** Jab tak crew is photo field mein kam az kam utni photos add nahi karta, mobile app form submit nahi hone degi.

![Before Picture field popover showing Required checked and Minimum Photos Required set to 1](./images/onboarding-guides/form-builder-photos-minimum.jpg)

#### Part B: Inspection Field Add Karna (Photomap Inspection Ki Jagah)
1. Left side ke fields palette mein **`Time Tracking, Services and Materials`** section se **`Inspection`** field ko drag karein aur center wale phone preview mein drop karein.
2. Phone preview mein us **`Inspection`** field par click karein, apni pasand ka **`Title`** dein, aur **`Apply`** click karein.
3. Right panel mein form settings check/set karein: **`Select Trade`**, **`Who can use this form`**, aur **`Form applies to these sites`**, phir green **`Save`** button click karein.
   - **Mobile App Flow:** Crew jab form mein photo leta hai toh us ke baad site map par **pin** drop karta hai taake exact location mark ho jaye jahan photo li gayi.
   - **Result:** Yeh submissions **`Site Observations`** page par show hoti hain — wahan aap site ke hisaab se review kar sakte hain, priority set kar sakte hain, aur un se work orders ya reports bana sakte hain. Purane **`Photomap Inspection`** forms ko rebuild kar ke retire kar dein.

![Inspection field dragged onto phone preview with Title popover and right-side observation settings](./images/onboarding-guides/form-builder-photos-inspection.jpg)

#### Part C: Phone Gallery Se Photo Upload Band Karna
1. **`Forms`** mein ja kar target form open karein.
2. Right side settings mein **`Compliance`** section ke neeche **`Disable Upload From Gallery`** tick karein.
3. Top-right par green **`Save`** button click karein.
   - **Result:** Ab crew is form par phone gallery se koi purani photo attach nahi kar sakta — unhein laazmi **Sitefotos app ke camera** se live photo leni hogi. Proof-of-service wale forms par yeh setting best rehti hai.

![Compliance settings showing Require Check In / Out and Disable Upload From Gallery checkbox](./images/onboarding-guides/form-builder-photos-compliance.jpg)

---

### 3. System Actually Kaise Kaam Karta Hai (Under the Hood)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **Conditional Field Gate (`Required` -> `Minimum Photos Required`)** | Photo field ki minimum count input UI mein tab tak hidden rehti hai jab tak **`Required`** checked na ho. Minimum count sirf ek required field ke upar validation rule ke tor par enforce hoti hai. |
| **Two-Step Commit (`Apply` + `Save`)** | Phone preview ke popover mein **`Required`**, **`Minimum Photos Required`**, ya **`Title`** change karne ke baad **`Apply`** click karna lazmi hai taake change form draft state mein jaye; us ke baad form level par **`Save`** dabane par hi change server par commit hota hai. |
| **No-Logout App Propagation** | Form **`Save`** hone ke baad crews ko mobile app se log out karne ki zaroorat nahi parti — sirf app **refresh** karne par ya agli dafa form load hone par updated rules (minimum photos, Inspection field, gallery block) app par active ho jate hain. |
| **Unified Form Architecture (`Inspection` -> `Site Observations`)** | Pehle generic forms aur **`Photomap Inspection`** forms alag types hoti theen. Ab har form ek hi type ka hai; **`Inspection`** field add karne se photo capture ke saath map-pin workflow attach hota hai jo submissions ko **`Site Observations`** queue mein route karta hai (review, priority, work order creation, reports). |
| **Live-Camera Compliance Enforcement** | **`Disable Upload From Gallery`** form-level compliance flag hai (`Require Check In / Out` ke saath **`Compliance`** block mein). Jab yeh ON ho toh app camera picker mein gallery upload disable ho jata hai aur crew ko on-site live camera capture use karna parta hai. |

```mermaid
flowchart TD
    A["Open Form in Forms (Form Builder)"] --> B["Configure Photo Controls"]
    B --> C["Photo Field -> Tick Required -> Set Minimum Photos Required -> Click Apply"]
    B --> D["Drag Inspection Field -> Set Title -> Click Apply"]
    B --> E["Right Panel -> Compliance -> Tick Disable Upload From Gallery"]
    C --> F["Click Green Save on Form"]
    D --> F
    E --> F
    F --> G["Crews Refresh App (No Logout Needed) -> Next Form Load Applies Rules"]
    G --> H{"Submission & Compliance Checks"}
    H -->|"Photos < Minimum Required"| I["Submit Blocked Until Count Met"]
    H -->|"Disable Upload From Gallery = ON"| J["Only Live Sitefotos Camera Allowed"]
    H -->|"Inspection Field Used"| K["Crew Pins Photo Location on Site Map -> Appears in Site Observations"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Pro-Tip (Proof of Service Pack):** Proof-of-service ya snow/compliance forms ke liye **`Compliance`** mein **`Require Check In / Out`** aur **`Disable Upload From Gallery`** dono ON rakhein aur `Before Picture` / `After Picture` par **`Minimum Photos Required`** set karein — is se live, on-site, aur complete photo proof guarantee hota hai.
- **Purane Photomap Forms Migrate Karein:** Agar aap ke account mein purane **`Photomap Inspection`** forms chal rahe hain toh unhein standard form mein **`Inspection`** field add kar ke rebuild karein aur purane forms ko deactivate/retire karein.
- **`Minimum Photos Required` nazar nahi aa raha?** Photo field ke popover mein pehle **`Required`** checkbox tick karein; minimum photo box us ke foran baad dikhai dega.
- **Changes mobile app par show nahi ho rahe?** Verify karein ke aap ne field popover mein **`Apply`** aur phir form par **`Save`** dono click kiye thay, phir crew se app refresh karwayein (log out ki zaroorat nahi).
- **Crew gallery photo attach nahi kar pa raha ya submit nahi ho raha?** Agar gallery block hai toh form ke **`Compliance`** mein **`Disable Upload From Gallery`** ON hai; agar Submit button kaam nahi kar raha toh required photo field mein kam az kam **`Minimum Photos Required`** jitni photos upload karna laazmi hai.

---

## 40. Site Observations: Review and Act on Field Issues
**Source:** [Site Observations: Review and Act on Field Issues](https://help.sitefotos.com/articles/site-observations)  
**Category:** Onboarding Guides | **Last Updated:** December 19, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
**Site Observations** ek centralized office hub hai jahan crews ke field walkthroughs ke dauran report kiye gaye saare issues collect hote hain — har issue ke saath us ki **photo**, **map par pin**, **trade**, aur **priority** hoti hai.
Crews yeh observations kisi aise form se submit karte hain jis mein **`Inspection`** field laga ho. Office team ek hi screen se har site ki observations dekh sakti hai, un ka title/description/priority update kar sakti hai, related issues ko group kar sakti hai, aur wahin se **Work Orders** ya client-ready **Reports** generate kar sakti hai.

> **Prerequisites:**
> - Aap ke account par **`Site Observations`** feature ON hona chahiye (agar left menu mein nazar na aaye toh support se contact karein).
> - Sites par aisa form assign hona chahiye jis mein **`Inspection`** field mojood ho *(dekhein Item #36)*.
> - Work orders create karne ke liye account par **Work Orders** feature enabled hona chahiye.

![Site Observations dashboard showing one row per site with status counts, Latest Photo Submitted, and Client](./images/onboarding-guides/site-observations-dashboard.jpg)

---

### 2. Step-by-Step Guide (Urdglish)

#### Part A: Site Ke Hisaab Se Observations Review Karna
1. Left menu mein **`Site Observations`** par click karein.
2. Dashboard par har row ek site dikhati hai jis mein yeh columns hote hain: **`Total`**, **`Dismissed`**, **`Scheduled`**, **`In Progress`**, **`Pending Approval`**, **`Resolved`**, plus **`Latest Photo Submitted`** aur **`Client`**.
3. Kisi bhi **site name** par click karein taake us ki observations khul jayein.
   - **Result:** Site view khulta hai jahan upar **map par har observation ka pin** (trade ke icon ke saath) aur neeche **photo cards** show hote hain. Photo cards **`Form Submission`** ke hisaab se grouped hote hain aur har card par us ki priority (`Low`, `High`, ya `No Priority`) aur trade badge dikhta hai.

![Site observations view showing satellite map with trade icon pins and Gallery photo cards below](./images/onboarding-guides/site-observations-map-gallery.jpg)

#### Part B: Observation Open Aur Update Karna
1. Kisi photo card par **`Open`** button click karein.
2. Photo check karein; photo ke upar **`<`** aur **`>`** arrows se baqi photos par move kar sakte hain.
3. Right side par **`Issue Title`**, **`Description`**, aur **`Select priority`** update karein. Trade **`Select Trade`** ke neeche dikhta hai (lekin yahan se change nahi hota).
4. Blue **`Save`** button click karein (bina save kiye band karne ke liye top-left **`X`** dabayein).
   - **Note (`Delete Issue`):** Bottom-left par red **`Delete Issue`** observation ko delete kar deta hai — ise sirf duplicates ya ghalti se bani entries ke liye use karein.

![Open observation modal showing photo with navigation arrows, Issue Title, Description, disabled Select Trade, Select priority, Delete Issue, and Save](./images/onboarding-guides/site-observations-open-modal.jpg)

#### Part C: Gallery Aur Table View Switch Karna
- Map ke neeche toolbar se **`Gallery`** (photo cards dekhne ke liye) ya **`Table`** view switch karein.
- **`Table`** view (**`Site Issues`**) mein tabular columns milte hain: **`Issue`**, **`Title`**, **`Description`**, **`Trade`**, **`Priority`**, **`Workorders`**, aur **`Status`** (plus screenshot mein **`Estimates`** column bhi adjacent visible hai).
- Kisi specific date range ki submissions dekhne ke liye **`Submitted date`** filter use karein.

#### Part D: Observations Par Action Lena (Group, Work Order, Report)
1. **`Gallery`** ya **`Table`** view mein ek ya zyada observations par tick lagayein. Toolbar par selection count dikhega (jaise `1 selected`; selection clear karne ke liye count ke saath wala **`X`** dabayein).
2. Active buttons mein se apna action choose karein:
   - **`Group`:** Milti-julti (related) observations ko ikatha combine karta hai.
   - **`Work Order`:** Selected observations se seedha ek work order create karta hai. *(Screenshots mein is ke saath **`Estimate`** button bhi active hota hai jab row select ho.)*
   - **`Report`:** Dropdown khol kar 3 options deta hai: **`1 Per Page`**, **`4 Per Page`** photos wali report banata hai, ya **`Open Selected Issues Map`** map par sirf selected pins dikhata hai.
   - **Result:** Jo work orders aap create karte hain woh **`Workorders`** column mein link ho jate hain, aur jaise kaam aage barhta hai, site ke dashboard status counts automatically update hote rehte hain.

![Site Issues Table view with one observation selected and Report dropdown open showing 1 Per Page, 4 Per Page, and Open Selected Issues Map](./images/onboarding-guides/site-observations-table-report.jpg)

---

### 3. System Actually Kaise Kaam Karta Hai (Under the Hood)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **Form-to-Observation Data Pipeline** | Site Observations mein sirf wohi photos/issues aate hain jo kisi aise form se submit hon jis mein **`Inspection`** field mojood ho aur woh form us site par assigned ho. Submissions **`Form Submission #<ID>`** ke under grouped rehti hain. |
| **Dual Map + Submission Grouping** | Crew app par photo le kar map pin drop karta hai; office screen us pin ko **trade icon** ke saath satellite map par plot karti hai aur neeche photo cards/rows ko original form submission se link rakhti hai. |
| **Trade Immutability in Office Modal** | Observation open karne par **`Select Trade`** field read-only/locked hoti hai — office screen se trade change nahi kiya ja sakta (is liye crew ka field mein sahi trade tag karna zaroori hota hai). |
| **Selection-Gated Action Bar** | **`Work Order`** aur **`Report`** (aur **`Group`** multi-select par) tab tak greyed out rehte hain jab tak kam az kam ek observation tick na ho. Selection clear karne par yeh actions wapas disable ho jate hain. |
| **Live Work Order Status Sync** | Observation se create kiya gaya work order **`Workorders`** column mein link rehta hai aur site dashboard ke counts (**`Total`**, **`Dismissed`**, **`Scheduled`**, **`In Progress`**, **`Pending Approval`**, **`Resolved`**) work progression ke saath automatically update hote hain. |

```mermaid
flowchart TD
    A["Crew Submits Form with Inspection Field + Map Pin + Trade"] --> B["Grouped under Form Submission in Site Observations"]
    B --> C["Dashboard Shows Site Status Counts (Total, Scheduled, In Progress, Resolved, etc.)"]
    C --> D["Open Site -> Map with Trade Pins + Gallery or Table View"]
    D --> E["Click Open -> Edit Issue Title, Description & Priority (Trade Locked) -> Save"]
    D --> F["Tick Observation(s) in Gallery or Table"]
    F -->|"Combine Related"| G["Group Observations"]
    F -->|"Create Job"| H["Work Order -> Links in Workorders Column & Updates Site Status Counts"]
    F -->|"Share or Review"| I["Report: 1 Per Page / 4 Per Page / Open Selected Issues Map"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Pro-Tip (Ek Photo, Ek Issue, Sahi Trade):** Crews ko guide karein ke har photo mein **ek issue** tag karein aur **sahi trade** select karein — kyunke office mein trade baad mein edit nahi hota, aur clean tagging se **`Group`** aur **`Report`** banana bahut tez ho jata hai.
- **Har Observation Par Priority Set Karein:** Priority set hone se team ko foran pata hota hai ke kis issue par pehle kaam karna hai.
- **Report Layout Choice:** Client walkthroughs ke liye **`4 Per Page`** report best rehti hai, jabke har issue ki detailed full-size photo dikhane ke liye **`1 Per Page`** use karein.
- **`Site Observations` left menu mein nahi dikh raha?** Account par feature enabled nahi hai — Sitefotos **support** se contact karein.
- **Site par koi observation show nahi ho rahi?** Verify karein ke crews jo form use kar rahe hain us mein **`Inspection`** field laga hai aur woh form us site par assigned hai.
- **`Work Order` aur `Report` greyed out hain?** Pehle Gallery ya Table mein kam az kam ek observation par checkbox tick karein.
- **Observation galat trade par tag ho gayi hai?** Is screen se trade change nahi ho sakta (`Select Trade` locked rehta hai).

---

## 41. Contractors & Compliance
**Source:** [Contractors & Compliance](https://help.sitefotos.com/articles/contractors-compliance)  
**Category:** Onboarding Guides | **Last Updated:** December 19, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
Yeh guide **`CRM`** ke 3 aapas mein jure hue sections cover karti hai jo aap ke external partners aur un ke record ko handle karte hain:
1. **`Contractors`:** External subcontractors jo aap ke behalf par sites par kaam karte hain aur jinhein contractor **Pricing Contracts** aur **Bills** ke zariye payment hoti hai.
2. **`Contractor Compliance`:** Subcontractors ke zaroori documents — khasoosan **W-9** aur **Certificate of Insurance (COI)** — un ki expiry tracking, AI document reading, aur compliance alerts.
3. **`Activities`:** Leads, clients, aur contractors ke saath hone wali har call, email, aur meeting ka shared CRM history log.

---

### 2. Step-by-Step Guide (Urdglish)

#### Part A: `CRM > Contractors` Manage Karna
1. Left navigation mein **`CRM`** expand karein aur **`Contractors`** par click karein.
2. List mein har subcontractor row dikhati hai: **`Company`**, **`Email`** (primary + web login email agar access diya ho), **`First Name` / `Last Name`**, **`Mobile`**, **`Long Code` / `Short Code`** (mobile app sign-in codes), aur **`Actions`** (reminders & delete).
3. Filters & Views: **`All`**, **`Active`**, **`Inactive`** tabs aur **`+ Views`** se list filter karein.

![The Contractors list showing + New Contractor button, tabs, and rows with company, email, codes, and actions](./images/onboarding-guides/contractors-list.png)

##### Contractor Library Build Karne Ke 3 Tareeqe
| Method | Kab Best Hai | QuickBooks Impact |
| :--- | :--- | :--- |
| **`+ New Contractor` (One by One)** | Sab se mukammal detail setup ke liye | Record banate waqt **`API Integration`** section mein foran QB se link ho jata hai |
| **Upload Icon (Bulk Template Import)** | Zyada contractors ek saath import karne ke liye | QuickBooks link har record par baad mein manually lagana parta hai |
| **QuickBooks Icon (QB Sync)** | Jab QuickBooks se scratch start karna ho | Vendors aa jate hain, magar har contractor ka Sitefotos account line-by-line create karna parta hai |

- **Existing Contractor Account Link Karna:** Agar subcontractor pehle se Sitefotos use karta hai toh `Create Account` button skip karein. Un se un ki **32-character `Long Company ID`** *(Short ID nahi)* maangein aur **`Sitefotos Account`** section mein paste kar ke link karein.
- **Direct Setup from Detail View:** Contractor ke detail view se hi aap bina page badle us ke liye **Sites** add aur **Pricing Contracts** create kar sakte hain.

#### Part B: `CRM > Contractor Compliance` Track Karna
1. Left menu mein **`CRM > Contractor Compliance`** open karein.
2. Columns check karein:
   - **`Company` / `Contact` / `Address`:** Subcontractor ki detail.
   - **`Compliance Status`:** **`Compliant`** (green) ya **`Not Compliant`** (red).
   - **`Contractor Status`:** **`Active`** ya **`Inactive`** (seasons ke hisaab se activate/deactivate kar sakte hain).
   - **`W9 Company` / `W9`:** Document ki company aur expiry date; missing ya expired doc par warning icon dikhta hai.
   - **`Actions`:** Har row par edit, document upload, aur **reminder bell** icon.
3. Tabs (`All`, `Active & Compliant`, `Active & Not Compliant`, `Inactive`, **`Map View`**), **`+ New Document`** (required document type define karne ke liye), aur **`+ New Contractor`** use karein.

![Contractor Compliance list showing Compliance Status, Contractor Status, W9 alerts, and per-row Actions](./images/onboarding-guides/contractor-compliance-list.png)

- **Helpful Tools in Contractor Compliance:**
  - **`AI Document Analyzer`:** Jab aap koi document upload karte hain toh AI use read kar ke required fields auto-fill karta hai — ya agar conflicting info ho toh flag kar deta hai.
  - **`Map View`:** Sites aur contractors ko ek map par dikhata hai; filter karein, area draw kar ke sites select karein, aur **`Bulk Actions`** chalayein *(Sites page ki tarah)*.
  - **Per-Row Reminder Bell:** Har row par bell se reminder lagayein taake document expire hone *se pehle* alert mil jaye.

#### Part C: `CRM > Activities` Log Karna
1. Left menu mein **`CRM > Activities`** par jayein.
2. Har call, email, ya meeting record karne ke liye **`+ New Activity`** click karein.
3. Fields fill karein: **`Site`** (site/account), **`Contact`**, **`Type`** (`Email`, `Call`, `Meeting`), **`Date Time`**, aur **`Notes`** (e.g., `"Followed up with this lead; open to landscaping and snow bids."`).

---

### 3. System Actually Kaise Kaam Karta Hai (Under the Hood)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **Crew Mobile App Auth (`Long Code` / `Short Code`)** | Contractor ki crews bina har bande ka alag employee account banaye un ke **`Long Code` / `Short Code`** se Sitefotos mobile app par sign in kar sakti hain. Is liye codes sirf unhi crews ko dein jo us contractor ke under work report karein. |
| **Permissions & Routes Ownership Split** | Contractor record par aap profile aur pay rates manage karte hain, lekin **website logins aur permissions yahan set nahi hote** — woh contractor ke paas rehte hain. **Routes:** Agar contractor aap ke **`Company ID`** se sign in karta hai toh aap route assign kar sakte hain; agar contractor ka **apna Sitefotos account** hai toh woh routes apne account mein khud set karta hai. |
| **32-Char `Long Company ID` Linking** | Existing Sitefotos contractor ko connect karne ke liye duplicate account nahi banaya jata; **`Long Company ID` (32 characters)** hi dono accounts ko link karta hai. |
| **Compliance as Operational Gate + AI Verification** | **`Contractor Compliance`** sirf W-9 / COI aur seasonal `Active/Inactive` track nahi karta — **`AI Document Analyzer`** upload hote hi fields auto-populate aur conflicts flag karta hai, jabke final work assignment decision **Compliant (green)** status dekh kar manager khud confirm karta hai. |
| **Cross-Module Ecosystem Connection** | **`Contractors`** -> `Sites` par assign aur contractor **`Pricing Contracts`** + **`Bills`** se pay hote hain. **`Contractor Compliance`** un ke eligibility/safety status ko flag karta hai. **`Activities`** CRM ke **`Site Leads`**, **`Clients`**, aur **`Companies`** se jurta hai. |

```mermaid
flowchart TD
    A["Build Contractor in CRM > Contractors (+ New Contractor, Bulk Upload, or QB Sync)"] --> B{"Does Contractor Have Own Sitefotos Account?"}
    B -->|"Yes (External)"| C["Link via 32-Char Long Company ID in Sitefotos Account Section (Sets Own Routes & Logins)"]
    B -->|"No (Uses Your Company ID)"| D["Crews Use Long/Short Code for App + You Can Assign Routes"]
    C --> E["Track W-9 & COI in CRM > Contractor Compliance"]
    D --> E
    E --> F["Upload Doc -> AI Document Analyzer Auto-Fills / Flags Conflicts + Set Bell Reminder"]
    F --> G{"Compliant (Green) & Active?"}
    G -->|"Yes"| H["Assign to Sites & Pay via Contractor Pricing Contracts + Bills"]
    G -->|"Not Compliant (Red) / Expired"| I["Hold Work Assignment Until Docs Updated"]
    H --> J["Log Touchpoints in CRM > Activities Across Leads, Clients & Companies"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Pro-Tip (Kaam Assign Karne Se Pehle Green Check):** Kisi bhi subcontractor ko job assign karne se pehle confirm karein ke **`Compliance Status`** green (**`Compliant`**) ho aur insurance current ho — aur per-row reminder bell laga dein taake expiry ke baad nahi, pehle alert aaye.
- **Har Lead/Client Touchpoint Par Activity Note Daalein:** Ek single-line note CRM history mein dalne se team ko hamesha pata rehta hai ke baat kahan chhuti thi.
- **QuickBooks Users Ke Liye Import Tip:** Agar QuickBooks integration use kar rahe hain toh volume bulk upload ke bajaye **`+ New Contractor`** (instant QB link) ya **QB Sync** se start karna zyada clean rehta hai.
- **Contractor Apna Route Kyun Nahi Dekh Pa Raha / Assign Nahi Ho Raha?** Check karein ke contractor external account (`own Company ID`) toh nahi use kar raha — external contractor apne routes apne Sitefotos account mein khud set karta hai.
- **Existing Contractor Account Link Nahi Ho Raha?** Confirm karein ke aap ne 32-character **`Long Company ID`** paste ki hai, na ke **`Short ID`**.

---

## 42. Working with Tables: Summary Tiles, Filters and Saved Views
**Source:** [Working with Tables: Summary Tiles, Filters and Saved Views](https://help.sitefotos.com/articles/working-with-tables)  
**Category:** Onboarding Guides | **Last Updated:** December 13, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
Sitefotos ke taqreeban saare list pages — jaise **`Sites`**, **`Clients`**, **`Contractors`**, **`Pricing Contracts`**, aur **`Forms`** — ek hi shared table interface use karte hain. Is guide mein aap 5 main table tools seekhte hain:
1. **Summary Tiles:** Top par red/warning count cards jo turant batate hain kin records par dhyan chahiye (maslan `No contractor`, `Not compliant`).
2. **Quick Filters:** Table ke upar dropdown pills (`Client`, `Manager`, `Status`, wagaira) jin mein multi-select checkboxes hote hain.
3. **More Filters:** Har column ke header ke neeche live search boxes khol deta hai.
4. **Saved Views (`+ View`):** Aap ke rozana ke filter rules ko ek tab ke tor par save karta hai aur chahein toh team (**sub-users**) ke saath share kar deta hai.
5. **Table Toolbar:** Top-right icons jin se filters reset, table refresh, columns hide/show, aur data Excel mein export hota hai.

> **Prerequisite:** Aap ke paas us module page ka access hona chahiye jis par aap kaam karna chahte hain (e.g., `Sites` ya `CRM > Contractors`). *(Note: `Sites` par saath mein Map View bhi hota hai.)*

---

### 2. Step-by-Step Guide (Urdglish)

#### Step 1: Summary Tiles Use Karna
1. Page ke sab se upar lage **Summary Tiles** dekhein:
   - **`Sites`** par examples: `Active sites`, `No contractor`, `No manager`, `Added recently`, aur `Inactive`.
   - **`Contractors`** par examples: `Active contractors`, `Inactive`, `Not compliant`, aur `Missing mobile or email`.
2. Kisi bhi tile par click karein — neeche ki table turant sirf wohi matching records dikhayegi, aur tiles ke upar status bar likhega, e.g., **`Showing: No contractor assigned · Show all`**.
3. Sab records wapas dekhne ke liye **`Show all`** par click karein. Tiles collapse karne ke liye top-right par **`Hide summary`** click karein (aur wapas lane ke liye wahi summary link dabayein).
   - *Tip:* Warning sign ya **red number** wale tiles un urgent gaps ki taraf ishara karte hain jahan action zaroori hai (maslan missing compliance documents).

![Sites table filtered by clicking the No contractor summary tile with Show all and Hide summary links visible](./images/onboarding-guides/tables-summary-tiles-filter.jpg)

#### Step 2: Quick Filters Se Filter Karna
1. Table ke upar mojood filter pill par click karein (maslan **`Client`**, **`Manager`**, **`Status`**, **`Trade`**, etc.).
2. Ek ya zyada checkboxes tick karein — table foran update ho jati hai.
3. Filter hatane ke liye us pill ko khol kar untick karein, ya saare filters ek sath hatane ke liye top-right par **`Clear Filters`** icon par click karein.

![Manager quick filter pill open showing checkboxes for individual managers](./images/onboarding-guides/tables-quick-filter.jpg)

#### Step 3: `More filters` Se Har Column Ko Filter Karna
1. Filter pills row ke right mein **`More filters`** click karein — har column header ke neeche ek search/filter box khul jayega.
2. Jis column par narrow karna ho us ke box mein type karein (maslan **City**, **Zip**, ya **Site Name**).
3. Boxes band karne ke liye **`Hide column filters`** par click karein.

![More filters enabled showing a search filter input beneath each table column header](./images/onboarding-guides/tables-more-filters.jpg)

#### Step 4: Saved View Create Aur Share Karna
1. Table tabs row (`All`, `Active`, `Inactive`, etc.) mein **`+ View`** par click karein — **`Edit view`** panel khul jayega.
2. **`View name`** enter karein.
3. **`Show rows that match this filter`** ke neeche **`Column`** aur **`Condition`** choose kar ke **`Done`** par click karein. Zyada rules ke liye **`+ Add filter`** ya conditions group karne ke liye **`+ Add group`** use karein.
4. Agar aap chahte hain ke team bhi yeh view dekhe toh **`Share with sub-users`** toggle ON karein.
5. Panel close kar dein — **changes automatically save hoti hain** (`Changes save automatically`).
   - **Edit ya Delete karne ke liye:** Us view ka tab kholein aur us ke naam ke saath **three dots** par click karein; **`Delete view`** permanently view delete karta hai (undo nahi ho sakta).

![Edit view panel showing View name, Share with sub-users toggle, Column/Condition filter builder, and auto-save notice](./images/onboarding-guides/tables-edit-view-panel.jpg)

#### Step 5: Table Toolbar, Sorting Aur Pagination Use Karna
| Control / Icon | Kya Kaam Karta Hai |
| :--- | :--- |
| **`Clear Filters`** | Har filter hata deta hai — tile, quick filter, aur column filters sab reset |
| **`Refresh Table`** | Server se latest records reload karta hai |
| **`Manage Columns`** | Table ke columns show ya hide karta hai |
| **`Export to Excel`** | Table ki current rows ko Excel file mein download karta hai |
| **Column Header Click** | Us column ke hisaab se table sort (A-Z / Z-A / count) karta hai |
| **`Rows` (Bottom)** | Har page par kitni rows show hon (`Rows` setting) control karta hai |

---

### 3. System Actually Kaise Kaam Karta Hai (Under the Hood)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **Unified List UI Component** | **`Sites`**, **`Clients`**, **`Contractors`**, **`Pricing Contracts`**, aur **`Forms`** ek hi common table framework share karte hain — is liye tiles, pills, `More filters`, `+ View`, aur toolbar controls sab jagah same logic par chalte hain. |
| **Multi-Layer Active Filtering** | Table rows ek waqt mein active **Tab/View + Summary Tile + Quick Filters + Column Filters** sab ke intersection ke hisaab se render hoti hain — agar kisi ek layer par bhi old filter ON reh jaye toh records kam nazar aate hain (isi liye **`Show all`** / **`Clear Filters`** aur **`All`** tab check kiya jata hai). |
| **Auto-Saved & Role-Shareable Views (`+ View`)** | Custom view backend rules (`Column` + `Condition`, `+ Add filter`, `+ Add group`) ke saath turant save hota rehta hai bina alag Save button ke; by default personal rehta hai jab tak **`Share with sub-users`** ON na kiya jaye. |
| **Collapsible Summary State** | **`Hide summary`** tiles ko delete nahi karta balke screen space bachane ke liye collapse karta hai; top-right link se dubara restore ho jata hai. |

```mermaid
flowchart TD
    A["Open List Page (Sites, Contractors, Pricing Contracts, Forms, etc.)"] --> B["Summary Tiles Layer (Click Warning/Red Tile or Show all)"]
    B --> C["Saved View Tab Layer (All, Active, Inactive, or Custom + View)"]
    C --> D["Quick Filters Layer (Multi-Select Pills e.g. Client, Manager)"]
    D --> E["Column Filters Layer (More filters -> Per-Column Input Boxes)"]
    E --> F["Rendered Filtered Rows"]
    F --> G["Sort Columns / Adjust Rows Per Page / Manage Columns"]
    F --> H["Export to Excel or Save Filter Logic via + View (Share with sub-users)"]
    F --> I["Click Clear Filters + All Tab to Reset Everything"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Pro-Tip (Daily Warning Tiles Routine):** Har din kaam shuru karte waqt red numbers ya warning tiles (jaise **`No contractor`**, **`No manager`**, ya **`Not compliant`**) click karein taake service miss hone se pehle gaps pakre ja sakein.
- **Team Alignment Ke Liye Views Share Karein:** Jo filters aap aksar check karte hain unhein **`+ View`** mein save kar ke **`Share with sub-users`** ON karein taake poori team ek hi filtered list par kaam kare.
- **List mein umeed se kam records aa rahe hain?** Koi tile, quick filter, column filter, ya custom view tab ON reh gaya hai — **`Show all`** ya **`Clear Filters`** click karein aur check karein ke **`All`** tab selected hai.
- **Summary tiles nazar nahi aa rahe?** Woh collapsed hain — top-right par summary show link click karein.
- **Mera saved view team members ko nahi dikh raha?** View tab par **three dots** click kar ke **`Share with sub-users`** ON karein (ya mistake se bane view ko wahin se **`Delete view`** karein).

---

## 43. Sites: Map View and Site Preview
**Source:** [Sites: Map View and Site Preview](https://help.sitefotos.com/articles/sites-map-view)  
**Category:** Onboarding Guides | **Last Updated:** December 13, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
**`Sites`** page par aap apni saari sites ko sirf table hi nahi balke live **Map View** par bhi dekh sakte hain. Map wahi **Summary Tiles**, **Quick Filters**, aur **Saved Views** share karta hai jo Table use karti hai — is liye ek glance mein client, zone, ya manager ke hisaab se coverage check kar ke bina page chhore kisi bhi site ka **Site Preview** drawer khola ja sakta hai.

> **Prerequisites:**
> - Aap ke paas **`Sites`** module ka access hona chahiye.
> - Map par marker place hone ke liye sites par valid **address ya location** hona zaroori hai — map ke neeche exact mapped counter dikhta hai (maslan `"185 of 185 mapped"`).

---

### 2. Step-by-Step Guide (Urdglish)

#### Step 1: Table Se Map View Par Switch Karna
1. Left navigation mein **`Sites`** par click karein.
2. Filters row ke right par **`Map`** button click karein (wapas table par aane ke liye **`Table`** click karein).

![Sites Map View showing green site markers, Fit sites, Street and Satellite switcher, Color by dropdown, and Sites in this view sidebar](./images/onboarding-guides/sites-map-view.jpg)

#### Step 2: Map Controls Aur Sidebar Use Karna
- **`Fit sites`:** Map ko automatically zoom/adjust karta hai taake current filter ki saari sites screen par fit ho jayein.
- **`+` / `-`:** Manual zoom in aur zoom out.
- **`Street` / `Satellite`:** Base map ko street view ya aerial satellite imagery mein switch karta hai.
- **Bottom-Left Legend:** Har marker color ka matlab aur us ki site count dikhata hai (e.g., `Active 185`, `Inactive 0`).
- **Right Panel (`Sites in this view`):** Current map view mein mojood sites ki list dikhata hai; upar **`Find a site on the map`** search bar se kisi bhi site ko naam se search karein.

#### Step 3: Markers Ko Dynamic Color Karna (`Color by`)
1. Map ke neeche right par **`Color by`** dropdown kholein.
2. Choose karein: **`Status`**, **`Client`**, **`Zone`**, ya **`Manager 1`**.
3. Bottom-left legend turant us selection ke mutabiq update ho jati hai — maslan `Client` chunein taake dekhein kis ilaaqe mein kis client ki sites hain, ya `Manager 1` chunein taake managers ke darmiyan workload spread nazar aaye.

#### Step 4: Map Ko Filter Karna
- Upar wale **Summary Tiles**, **Quick Filters**, aur **Saved Views (`+ View`)** map par bilkul Table ki tarah kaam karte hain — maslan **`No contractor`** tile click karne se map par sirf bina contractor wali sites reh jayengi, ya koi ek **`Zone`** select karne se sirf wahi zone dikhega.

#### Step 5: Site Preview Panel Open Karna
1. Right side ki **`Sites in this view`** list mein kisi site par click karein — ya **`Table`** view mein kisi row par click karein. Map us site par zoom hota hai aur right side par **Site Preview** panel khul jata hai.
2. Panel mein yeh 4 sections milte hain:
   - **Top:** Site ID, name, address, status badge, aur **`Open in Google Maps`** link.
   - **Site information:** Client, Zone, Trades, Site source, External system, External ID, Custom reference, aur `Added` date.
   - **People:** **`Manager 1`** se **`Manager 3`** aur **`Contractors`**.
   - **Work:** Us site par assigned **Forms**, **Work Orders**, aur **Routes**.
3. Site ko edit karne ke liye bottom par **`Open full record`** click karein, ya preview band karne ke liye **`X`** dabayein.

![Site preview panel open on the right showing Site ID, Open in Google Maps, Site information, People, Work, and Open full record button](./images/onboarding-guides/sites-preview-panel.jpg)

---

### 3. System Actually Kaise Kaam Karta Hai (Under the Hood)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **Shared Table + Map Filter State** | `Table` aur `Map` ek hi filter engine (**Summary Tiles + Quick Filters + Saved Views**) par chalte hain — aap jis saved view ya tile ko lagate hain woh dono views par synchronized rehta hai. |
| **Address / Geolocation Requirement (`X of Y mapped`)** | Map sirf unhi sites ka pin plot karta hai jin par valid geocodable address ya coordinates hon; map ke neeche **`X of Y mapped`** counter turant bata deta hai ke filtered sites mein se kitni actually map par render huin. |
| **Dynamic `Color by` Grouping & Live Legend** | **`Color by`** (`Status`, `Client`, `Zone`, `Manager 1`) bina filters badle map pins aur bottom-left legend counts ko live re-color aur group karta hai — coverage gaps (jaise `No contractor` colored by `Zone`) pakarne ke liye ideal hai. |
| **Zero-Navigation Site Preview Drawer** | List ya Table row click karne par page leave kiye baghair read-only summary (**`Site information`**, **`People`**, **`Work`**) khulti hai aur **`Open full record`** se hi full edit screen open hoti hai. |

```mermaid
flowchart TD
    A["Open Sites -> Click Map (or Click Table Row)"] --> B["Apply Summary Tiles, Quick Filters, or Saved View"]
    B --> C["Render Geocoded Sites (Count Shown as X of Y Mapped)"]
    C --> D["Adjust View: Fit sites, Street/Satellite, Color by (Status/Client/Zone/Manager 1)"]
    D --> E["Search via Find a site on the map or Pick from Sites in this view"]
    E --> F["Click Site -> Map Zooms + Right Preview Panel Opens"]
    F --> G["Inspect Top Info, Site Information, People (Managers 1-3 & Contractors), Work"]
    G -->|"Need Edits"| H["Click Open full record"]
    G -->|"Done Reviewing"| I["Click X to Close Preview"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Pro-Tip (`Tile` + `Color by` Combo):** **`No contractor`** tile select kar ke **`Color by: Zone`** lagayein — ek second mein pata chal jayega kis zone mein contractor coverage missing hai.
- **Pin Accuracy Check:** **`Satellite`** view switch kar ke verify karein ke site ka pin sahi building/property par baitha hai ya nahi.
- **Saved Views Dono Par Chalte Hain:** Apne rozana ke area/zone ke liye **`+ View`** banayein — wahi view **`Table`** aur **`Map`** dono mein kaam karega.
- **Kuch sites map par nazar nahi aa rahin?** Map ke neeche `"mapped"` count check karein — jis site par usable address ya location na ho woh map par place nahi hoti; site khol kar us ka address check karein.
- **Map mein table se kam sites show ho rahi hain?** Koi tile, quick filter, ya saved view active hai — **`Show all`** ya **`Clear Filters`** par click karein.
- **Marker galat jagah laga hua hai?** **`Open full record`** click kar ke site ka address aur map location update karein *(dekhein `Adding Sites and Managing Site Details`)*.

---

## 44. Payment Terms: Set Defaults and Know Which Terms Apply
**Source:** [Payment Terms: Set Defaults and Know Which Terms Apply](https://help.sitefotos.com/articles/payment-terms)  
**Category:** Onboarding Guides | **Last Updated:** December 12, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
Sitefotos mein banne wali har **invoice** aur **bill** par payment terms (maslan `Due on Receipt` ya `Net 30`) lagna zaroori hoti hain. Aap **account defaults**, **client / contractor records**, aur **pricing contracts / work orders** par terms set kar sakte hain taake billing ke waqt sahi terms khud-ba-khud bhar jayein. Agar aap **QuickBooks Online** use karte hain toh QuickBooks wali terms automatically Sitefotos mein sync ho kar aa jati hain.

> **Prerequisites:**
> - **`Account Settings > Accounting Settings`** ka access hona chahiye.
> - QuickBooks terms lane ke liye account **QuickBooks Online** se connected hona zaroori hai *(dekhein `QuickBooks and Sitefotos Sync`)*.

---

### 2. Step-by-Step Guide (Urdglish)

#### Step 1: Apni Payment Terms Review Karna
1. Top-right par apne **avatar** par click karein -> **`Settings`** -> **`Accounting Settings`**.
2. **`Automatic fee billing`** ke neeche **`Payment Terms`** tab open karein (`Invoice fields`, `Bill fields`, aur `QuickBooks Settings` ke saath).
3. Agar QuickBooks connected hai aur nayi terms aayi hain toh upar banner dikhega, e.g., `"5 new payment terms arrived from QuickBooks — review the list below."` Review kar ke **`Got it`** click karein; dubara check karne ke liye **`Sync from QuickBooks`** dabayein.

![Payment Terms tab in Accounting Settings showing QuickBooks banner, Sync from QuickBooks, + Add term, and Default payment terms section](./images/onboarding-guides/payment-terms-tab.jpg)

4. **`Payment Terms`** tab par 4 lists milti hain:
   | List | Kya Hota Hai Is Mein |
   | :--- | :--- |
   | **`Default payment terms`** | Tab use hoti hain jab contract aur client/contractor dono par apni terms na hon (Step 3) |
   | **`Your QuickBooks terms`** | QuickBooks company se mirrored terms — yeh Sitefotos mein **read-only** hoti hain; QB mein change karne par yahan auto-update hoti hain |
   | **`Your own terms`** | Woh terms jo aap ki team ne khud add kin — inhein aap **`Edit`** ya **`Remove`** kar sakte hain |
   | **`Standard terms`** | Built-in options: `Due on Receipt`, `Net 7`, `Net 10`, `Net 15`, `Net 21`, `Net 30`, `Net 45`, `Net 60`, `Net 90`, `Net 120`, aur `Custom set per document` |

5. **QuickBooks Terms Matching:** Sitefotos har QuickBooks term ko same days wali standard term se match karta hai (maslan `"auto-matched to Net 30"`). Zaroorat ho toh **`Link...`**, **`Change...`**, ya **`Unlink`** use karein.
   - *Date-driven QB terms:* Jis QuickBooks term par day count na ho use days equivalent wali term se link karein taake Sitefotos due dates calculate kar sake.
   - *Duplicate suppression:* Jab ek QuickBooks term kisi standard term se match hoti hai toh dropdowns mein sirf QuickBooks wali term dikhti hai taake ek hi term do baar list na ho.

![Your QuickBooks terms list showing auto-matched status, Change, Unlink, and Link buttons](./images/onboarding-guides/payment-terms-quickbooks-matches.jpg)

#### Step 2: Apni Custom Terms Add Karna (Optional)
1. **`Payment Terms`** tab par **`+ Add term`** click karein.
2. **`Add payment term`** window mein **`Name`** aur **`Days until due (0 = due on receipt)`** fill karein.
3. **`Save`** dabayein — nayi term **`Your own terms`** mein aa jayegi jahan se **`Edit`** ya **`Remove`** kar sakte hain.

![Add payment term dialog with Name and Days until due inputs](./images/onboarding-guides/payment-terms-add-modal.jpg)

#### Step 3: Account Default Terms Set Karna
1. **`Default payment terms`** ke neeche **`Invoice default (clients)`** aur **`Bill default (contractors)`** select karein.
2. **`Save defaults`** click karein. *(Agar clients ki terms hamesha un ke contracts ya profiles se aati hain toh Invoice default ko `No default` par rehne de sakte hain.)*

#### Step 4: Client Ya Contractor Ke Liye Terms Set Karna (Optional)
1. **`CRM > Clients`** (ya **`CRM > Contractors`**) open kar ke record kholein.
2. **`Default Payment Terms`** dropdown se term chunein aur **`Save`** karein.
   - **QuickBooks Sync Rule:** Agar client/contractor QuickBooks se aaya hai toh un ki terms saath import hoti hain. Jab QuickBooks mein terms badalti hain toh yeh change **`Clients`** ya **`Contractors`** page ke QuickBooks import dialog mein show hota hai jahan aap decide karte hain ke apply karna hai ya nahi.

![Client profile showing Default Payment Terms dropdown and linked QuickBooks customer](./images/onboarding-guides/payment-terms-client-record.jpg)

---

### 3. System Actually Kaise Kaam Karta Hai (Precedence & Engine Logic)

Jab aap **pricing contract**, **work order**, **invoice**, ya **bill** banate hain toh Sitefotos **3-level priority hierarchy** mein se pehli available term uthata hai:

1. **Priority 1 — Pricing Contract ya Work Order:** Agar contract/work order par term set hai toh wahi lagti hai. *(Estimate se bana work order Estimate ki terms inherit karta hai.)*
2. **Priority 2 — Client (Invoices ke liye) ya Contractor (Bills ke liye) Record:** Agar contract/work order par term nahi toh contact profile ka **`Default Payment Terms`** uthata hai.
3. **Priority 3 — Account Default Payment Terms:** Agar upar dono khali hon toh **`Default payment terms`** (`Invoice default` / `Bill default`) use hota hai.

- **Pre-selection Transparency & Override:** Dropdown ke neeche ek explanatory note likha aata hai ke term kahan se aayi (e.g., `"Payment terms pre-selected from the client's contact profile — no pricing contract for these rows"`), aur create karne se pehle aap ise manually badal sakte hain.
- **Per-Batch Rule:** Invoice ya bill batch create karte waqt ek batch par ek hi payment term lagti hai — alag terms wali lines ko alag batches mein run karna hota hai.

![Add to invoice dialog in Service History showing Net 7 pre-selected from client contact profile](./images/onboarding-guides/payment-terms-add-to-invoice.jpg)

```mermaid
flowchart TD
    A["Create Pricing Contract, Work Order, Invoice Batch, or Bill Batch"] --> B{"Terms on Pricing Contract or Work Order?"}
    B -->|"Yes (or WO from Estimate)"| C["Use Contract / Work Order / Estimate Terms"]
    B -->|"No"| D{"Terms on Client or Contractor Profile?"}
    D -->|"Yes"| E["Use Contact Default Payment Terms"]
    D -->|"No"| F{"Account Default Set?"}
    F -->|"Yes"| G["Use Invoice Default / Bill Default"]
    F -->|"No"| H["User Must Pick Terms Before Creating"]
    C --> I["Shown Pre-Selected with Source Note (Editable Before Creation)"]
    E --> I
    G --> I
    I --> J["Optional QuickBooks Export (if Export Payment Terms Enabled in QB Settings)"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Pro-Tip (Bill Default Laazmi Set Karein):** Chahe client terms alag-alag hon, **`Bill default (contractors)`** hamesha set rakhein — is se contractor bills kabhi missing terms ki wajah se nahi rukenge.
- **QuickBooks Setup Checklist:** QB connect karne ke foran baad **`Payment Terms`** tab khol kar un-matched ya date-driven terms ko day-count term se link karein, aur har export ke saath QB mein terms bhejne ke liye **`QuickBooks Settings > Invoice Export Settings / Bill Export Settings`** mein **`Export Payment Terms`** ON rakhein.
- **Contract-Level Override Tip:** Pricing contract par sirf tab terms daalein jab kisi specific site ki terms client ki regular profile terms se alag hon.
- **Invoice/Bill creation par payment terms maang raha hai?** Contract, client/contractor record, aur account defaults teenon mein koi term set nahi thi — **`Default payment terms`** mein default save karein.
- **QuickBooks term edit nahi ho rahi?** QB se aayi terms Sitefotos mein read-only hoti hain; QuickBooks mein edit karein toh yahan auto-update ho jayegi.
- **Nayi QB term dikh nahi rahi / due date missing hai?** **`Sync from QuickBooks`** click karein (aur **`API Integrations`** connection check karein); agar due date missing hai toh date-driven QB term ko days wali term se **`Link...`** karein.
- **Galat terms fill ho gayin?** Precedence check karein: pehle pricing contract, phir client/contractor **`Default Payment Terms`**, phir account defaults — aur document create karne se pehle dropdown se directly change kar lein.

---

## 45. Summary Tiles in Accounting and Time Tracking
**Source:** [Summary Tiles in Accounting and Time Tracking](https://help.sitefotos.com/articles/summary-tiles-in-accounting-and-time-tracking)  
**Category:** Onboarding Guides | **Last Updated:** December 4, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
**`Accounting`** (`Invoices` / `Bills`) aur **`Time Tracking`** ab ek hi style ke interactive **Summary Tiles** share karte hain.
- **`Accounting` mein:** Tiles follow-up ke liye zaroori invoices aur bills (jaise overdue, unsent, ya QuickBooks export pending) foran pakarne mein madad karte hain, aur ab shortened figures ke bajaye **poori dollar amount** dikhate hain.
- **`Time Tracking` mein:** Chuni hui date range ke hisaab se work sessions, revenue, payroll, aur labor cost dikhate hain.

> **Prerequisites:**
> - **`Accounting`** (`Invoices` aur `Bills`) ya **`Time Tracking`** ka access hona chahiye.
> - Tile amounts aur counts hamesha aap ke active **filters aur date range** ke mutabiq update hote hain.

---

### 2. Step-by-Step Guide (Urdglish)

#### Part A: Accounting (`Invoices` / `Bills`) Tiles & Multi-Condition Filtering
1. **`Accounting > Invoices`** (ya vendor bills ke liye **`Bills`**) open karein.
2. Agar tiles chhupay hue hon toh toolbar mein **chart icon (`Show Summary`)** click karein.
3. Tiles ko combine kar ke filter lagayein — maslan pehle **`Overdue`** aur phir **`Not Sent`** click karein. Dono par check mark aa jayega aur table sirf wohi invoices dikhayegi jo dono conditions poori karti hain.
4. Invoice/bill kholne ke liye us ke **number** par click karein.
5. Ek condition hatane ke liye usi tile par dubara click karein; saari tile selections ek sath clear karne ke liye tile row ke aakhir mein **red filter icon** click karein *(is se aap ke column filters barkarar rehte hain)*.

![Invoices page showing Payment, Delivery and Export summary tiles with Overdue and Not Sent selected](./images/onboarding-guides/summary-tiles-invoices.jpg)

| Accounting Tile Group | Tiles Included | Kya Dikhate Hain |
| :--- | :--- | :--- |
| **`Payment`** | **`Open`** (`Open/Unpaid` on Bills), **`Partially Paid`**, **`Paid`**, **`Overdue`** | Payment state & overdue balance (`Overdue` ko `Open` ya `Partially Paid` ke saath combine kar sakte hain) |
| **`Delivery`** | **`Not Sent`**, **`Email Sent`** | Tamam payment statuses ke upar email delivery status |
| **`Export`** | **`Not Exported`**, **`Exported to QB`** | QuickBooks export status |

#### Part B: Single Invoice Ya Bill Ke Totals Aur Discount Logic Check Karna
1. Kisi bhi invoice ya bill number par click karein.
2. Upar **`Client & Invoice Information`** (bill par **`Vendor & Bill Information`**) bar par click kar ke site, client/vendor, company, dates, aur terms dekh sakte hain.
3. Bottom totals bar mein dekhein: **`Subtotal`** (line items sum), **`Discount`** (less ki gayi amount), **`Sales Tax`** (added tax), aur **`Grand Total`**.
4. Right side par **up arrow (`^`)** click kar ke **`Totals`** kholein — wahan check hota hai ke **discount tax se pehle (`before tax`) apply hua hai ya baad (`after tax`)**.
   - **Balance vs Grand Total Example:** Agar ek **\$125** invoice par **\$100** pay ho chuka ho toh **`Grand Total`** \$125 aur **`Balance`** **\$25** hoga; sirf us invoice ko filter karne par **`Partially Paid`** tile **\$25** dikhayega (aur fully paid invoices **`Paid`** mein count hoti hain).

![Open invoice showing Client and Invoice Information bar at top and Subtotal, Discount, Sales Tax, and Grand Total at bottom](./images/onboarding-guides/summary-tiles-invoice-totals.jpg)

#### Part C: Time Tracking Views Aur Date Range
Left menu mein **`Time Tracking`** expand kar ke apna view choose karein. Top par **date range** khol kar start & end date pick karein aur bahar click karein *(yeh dates views switch karte waqt bhi carry over hoti hain)*:

| View | Summary Tiles | Use Case |
| :--- | :--- | :--- |
| **`Detail View`** | `Clock-In Sessions`, `Active Workers`, `Hours Logged`, `Services Reported`, `Total Revenue`, `Total Labor Cost` | Individual activities review karna |
| **`Employee View`** | `Total Shifts`, `Active Workers`, `Hours Logged`, `Total Payroll` | Employees ko compare aur payroll review karna |
| **`Services View`** | `Services Reported`, `Total Revenue`, `Total Labor Cost` | Reported field work & revenue check karna |
| **`Time Clock View`** | `Clock-In Sessions`, `Active Workers`, `Hours Logged`, `Overtime Hours`, `Missed Clock-Outs`, `Total Revenue`, `Total Labor Cost` | Clock sessions aur exceptions check karna |

- **`Active Workers` vs `This Period`:** **`Active Workers`** woh log dikhata hai jo *abhi is waqt* logged in hain; **`This Period`** chuni hui dates ka total hai. **`Missed Clock-Outs`** un sessions ko flag karta hai jahan clock-out missing ho.
- **Site Filter:** **`Site`** column ke filter box mein site name likh kar **`Enter`** dabayein — table aur summary tiles dono saath update hote hain.

![Time Clock View tiles showing Clock-In Sessions, Active Workers, Hours Logged, Overtime Hours, Missed Clock-Outs, Total Revenue, and Total Labor Cost](./images/onboarding-guides/summary-tiles-time-clock-view.jpg)

#### Part D: Employee Payroll & Gross Payroll vs Labor Cost Check Karna
1. **`Time Tracking > Employee View`** kholein aur dates chunein.
2. Right side par **`Total Payroll`** tile (`"Click for breakdown"`) click kar ke **`Total Payroll Breakdown`** kholein (**`Employee Breakdown`** mein har employee ke regular hours, overtime hours, shifts, services, aur payroll compare karein).
3. Kisi employee ki row par **`Breakdown`** click kar ke services, pay rates, hours, costs, aur **`Rate Matched On`** dekhein. Dono levels se **`Export CSV`** download ho jata hai.
4. **Gross Payroll vs Labor Cost Formula:** **`Total Payroll`** woh raqam hai jo aap employees ko pay karte hain, jabke **`Total Labor Cost`** business ki estimated cost hai = **Gross Payroll × Labor Burden Multiplier** (e.g., `1.20×` multiplier par **\$100** gross payroll = **\$120** labor cost). Yeh multiplier labor cost tile ke neeche aur **`Time Tracking Settings`** mein dikhta hai. Work-specific revenue vs labor cost dekhne ke liye **`Services View`** use karein.

![Employee View tiles showing Total Shifts, Active Workers, Hours Logged, and Total Payroll with Click for breakdown](./images/onboarding-guides/summary-tiles-employee-view.jpg)

---

### 3. System Actually Kaise Kaam Karta Hai (Under the Hood)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **Non-Exclusive Multi-Tile Counting & AND Filtering** | Ek hi record multiple tile groups mein count ho sakta hai (maslan ek invoice **`Overdue`** aur **`Not Sent`** dono mein aa sakti hai). Jab user multiple tiles select karta hai (checkmark), table **AND logic** par sirf matching records dikhati hai; tile row ka red clear icon sirf tile selections reset karta hai bina column filters mitaye. |
| **Remaining-Balance Accounting (`Partially Paid`)** | **`Partially Paid`** tile document ka paid portion nahi balke baqi **remaining `Balance`** (e.g., \$25 on a \$125 invoice with \$100 paid) reflect karta hai, jabke **`Paid`** tile fully paid value count karta hai. |
| **Cross-View Sticky Date Context** | **`Time Tracking`** mein set ki gayi Start/End date range view switcher (`Detail`, `Employee`, `Services`, `Time Clock`) badalne par reset nahi hoti — same period ke saath agla view render hota hai. |
| **Service Revenue Decoupled from Clock Sessions** | Agar **`Time Clock View`** mein clock sessions zero hon magar **`Total Revenue`** dikh raha ho toh is ka matlab revenue reported services se aa raha hai — **`Services View`** un services ki detail dikhata hai. |
| **Labor Burden Multiplier Calculation** | **`Total Labor Cost`** dynamically **`Total Payroll × Labor Burden Multiplier`** calculate hota hai (`Time Tracking Settings` se pull hota hai) taake payroll ke upar real employer burden cost dikhe. |

```mermaid
flowchart TD
    A["Open Accounting (Invoices/Bills) or Time Tracking"] --> B{"Which Workspace?"}
    B -->|"Accounting"| C["Multi-Select Tiles across Payment, Delivery & Export (AND Filter + Full Amounts)"]
    C --> D["Inspect Invoice/Bill Totals: Subtotal, Discount (Before/After Tax), Sales Tax, Grand Total, Balance"]
    B -->|"Time Tracking"| E["Pick Date Range (Persists Across Detail, Employee, Services & Time Clock Views)"]
    E --> F["Click Total Payroll Tile -> Employee Breakdown -> Row Breakdown (Rate Matched On + Export CSV)"]
    E --> G["Total Labor Cost = Gross Payroll x Labor Burden Multiplier (Services View Shows Revenue vs Cost)"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Weekly & Pre-Sync Checklist:** Har week ke start mein **`Invoices`** par **`Overdue` + `Not Sent`** lagayein taake koi unpaid aur un-emailed invoice miss na ho, aur QuickBooks sync se pehle **`Not Exported`** tile check karein.
- **Real Labor Cost Accuracy:** **`Time Tracking Settings`** mein apna **`Labor Burden Multiplier`** check aur update rakhein taake **`Total Labor Cost`** sahi business cost bataye.
- **Summary tiles nazar nahi aa rahe?** Toolbar mein chart icon (**`Show Summary`**) click karein.
- **Tile totals table se match nahi ho rahe?** Tiles aap ke active column filters aur date range follow karte hain — column filters clear karein ya date range verify karein.
- **Ek hi record do tiles mein kyun count ho raha hai?** Yeh expected behavior hai — ek record ek waqt mein **`Overdue`** aur **`Not Sent`** dono categories mein count hota hai.
- **`Time Clock View` revenue dikha raha hai magar clock sessions nahi?** Revenue reported services se aa raha hai — same dates ke saath **`Services View`** kholein.

---

## 46. Photo Sources and Web Form Uploads
**Source:** [Photo Sources and Web Form Uploads](https://help.sitefotos.com/articles/photo-sources-and-web-form-uploads)  
**Category:** Onboarding Guides | **Last Updated:** December 4, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
Sitefotos mein ab har photo par us ka **Source** tag hota hai — taake office team ko pata chale ke photo website se aayi, API/integration se aayi, phone ki gallery se attach hui, ya live Sitefotos app camera se li gayi. Is ke ilawa aap apne kaam ke dauran 5 alag modules se seedha **Web Form** open kar ke photos aur service upload kar sakte hain.

> **Prerequisites:**
> - **`Photos`** module ka access hona chahiye; website se forms submit karne ke liye **`Service History`**, **`Livemap`**, **`Workorders`**, ya **`Snow Command Center 2`** ka access chahiye.
> - **Site** aur **Form** pehle se bane hue hon aur woh form us site par **assigned** hona chahiye.

---

### 2. Step-by-Step Guide (Urdglish)

#### Part A: `Source` Se Photos Filter Karna
1. Left navigation mein **`Photos`** open karein.
2. Photo grid ke upar **`Source`** dropdown khol kar category chunein (saath mein **`Sites`**, **`Forms`**, date control, aur **`Keywords`** se mazeed narrow kar sakte hain).
3. Combined view par wapas aane ke liye **`All photos`** chunein ya `Source` filter clear karein.

![Photos page with Source filter open showing All photos, Web uploads, API uploads, Gallery uploads, and App camera](./images/onboarding-guides/photo-sources-filter.jpg)

| Source Option | Kya Dikhata Hai |
| :--- | :--- |
| **`All photos`** | Har source se aayi saari photos |
| **`Web uploads`** | Sitefotos website (Web Form) se upload hui photos |
| **`API uploads`** | Kisi integration ya API ke zariye aayi photos |
| **`Gallery uploads`** | Phone ki gallery se choose ki gayi photos |
| **`App camera`** | Sitefotos mobile app ke live camera se li gayi photos |

> **Note:** Source sirf yeh batata hai ke photo Sitefotos mein *kaise* aayi — akele source se yeh sabit nahi hota ke photo *kab* ya *kahan* li gayi. Purani photos par source badge shayad na dikhe, is liye hamesha **`Source`** filter use karein.

#### Part B: Jahan Kaam Kar Rahe Hain Wahin Se Web Form Open Karna
| Starting Screen | Web Form Kaise Open Karein | Pehle Se Kya Prefilled / Locked Hota Hai |
| :--- | :--- | :--- |
| **`Service History`** | **`New Services`** click karein | Kuch nahi — pehle **Site** chunein, phir **Form** |
| **`Livemap`** | Site select karein -> sidebar mein **clipboard icon** click karein | **Site** pre-selected; **Form** khud chunein |
| **`Workorders`** | Work order ki **`Actions`** column mein **`Submit Web Form`** click karein | Work order ka **Site aur Form dono locked** hote hain |
| **`Snow Command Center`** | Site select karein -> sidebar mein **clipboard icon** click karein | **Site** pre-selected; **Form** chunein |
| **`Snow Command Center 2`** | Site search/select karein -> Details panel mein **`Web form`** click karein | **Site panel par fixed**; **Form** chunein (`Back to Overview` se wapas aayein) |

- **Workorders Tip:** **`Submit Web Form`** ke liye table right scroll kar ke **`Actions`** column dekhein. Yaad rakhein **`Upload Documents`** sirf file attachment add karta hai, service form nahi kholta! Agar Work Order ka locked Site/Form galat dikhe toh close kar ke sahi work order open karein.

#### Part C: Web Form Complete Aur Submit Karna
1. **Site** aur **Form** (ya Work Order) confirm karein.
2. **`Select a contact`** se kaam karne wala banda chunein (agar pehle se bhara ho toh check karein).
3. **Date / Time & Check-In Gate:** Agar form mein **`Check in time`** aur **`Check out time`** mojood hon toh **dono valid times pehle enter karein** *(bina valid times ke photo buttons greyed out rehte hain)*.
4. Asterisk (`*`) wale saare required service/task fields fill karein.
5. Photo field (e.g., `Before Picture` / `After Picture`) ke saath **camera icon** click kar ke images chunein — thumbnail aur count ka intezar karein (e.g., `"1 of 10 photos uploaded"`).
6. Poora form scroll kar ke review karein aur **`Submit`** ek baar click karein *(koi error aaye toh pointed field fix kar ke dubara submit karein)*.
   - **Result:** Service **`Service History`** mein save hoti hai aur photos **`Photos > Web uploads`** mein aati hain.

![Web Form modal opened from Service History showing Site, Form, contact, check-in/out times, photo upload gates, and Submit](./images/onboarding-guides/photo-sources-web-form.jpg)

#### Part D: Uploaded Photo Review Aur Edit Karna
1. **`Photos`** mein **`Source > Web uploads`** lagayein aur photo par click kar ke viewer kholein (top-right par **`Web upload`** badge check karein).
2. Right panel mein **`Site`**, **`Description`**, **`Tags`**, **`Taken on`**, aur **`Taken by`** review karein.
3. Agar `Site`, `Description`, ya `Tags` change kiye hain toh **`Save`** click karein (bina save band karne ke liye **`Cancel`**).
4. Viewer mein **`Download photo`** aur **Share** buttons bhi hote hain — bahar use karne se pehle downloaded/shared image check karein.

![Photo viewer showing Web upload badge, Site, Description, Tags, Taken on, Taken by, Download photo, Share, and Save](./images/onboarding-guides/photo-sources-viewer.jpg)

---

### 3. System Actually Kaise Kaam Karta Hai (Under the Hood)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **Immediate Photo Persistence Before Submit** | Web form mein jaise hi image upload hoti hai, woh **Submit click karne se pehle hi** `Photos` mein save ho sakti hai — form close karne ya attachment hatane se zaroori nahi ke saved photo delete ho. *(Galat image ho toh service evidence delete karne se pehle administrator se check karwayein.)* |
| **Check-In / Check-Out Upload Gate** | Jin forms mein **`Check in time`** aur **`Check out time`** required hote hain, wahan photo field picker tab tak locked/greyed out rehta hai jab tak **dono valid times** enter na hon. |
| **Context Lock Hierarchy** | `Service History` dono khula chhorta hai (pehle `Site` phir `Form`); `Livemap`, `SCC`, aur `SCC 2` **`Site`** lock/fix karte hain; `Workorders` **`Site` aur `Form` dono lock** karta hai taake record galat job se na jure. |
| **Metadata Limits (`Source` & `Taken on`)** | `Source` sirf ingestion channel dikhata hai (`Web`, `API`, `Gallery`, `App camera`), aur `Taken on` uploaded photo ka viewer time dikhata hai — legal/operational proof ke liye photo ko hamesha us ke **Service History record** ke saath parhein. |

```mermaid
flowchart TD
    A["Open Web Form"] -->|"Service History (New Services)"| B["Pick Site First -> Pick Form"]
    A -->|"Livemap / SCC / SCC 2"| C["Site Fixed/Pre-Selected -> Pick Form"]
    A -->|"Workorders (Actions -> Submit Web Form)"| D["Site & Form Locked to Work Order"]
    B --> E["Select Contact -> Enter Valid Check-In & Check-Out Times"]
    C --> E
    D --> E
    E --> F["Camera Icon Unlocks -> Upload Photos (Immediately Stored in Photos)"]
    F --> G["Complete Required Fields (*) -> Review -> Click Submit Once"]
    G --> H["Service Logged in Service History + Photos Tagged in Photos (Source: Web uploads)"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **`Service History` mein Form select nahi ho raha?** Pehle **`Site`** chunein — Form list selected site ke assigned forms ke hisaab se load hoti hai.
- **Photo button greyed out hai?** Pehle required **`Check in time`** aur **`Check out time`** dono mein valid time daalein.
- **Attachment remove karne ke baad bhi photo `Photos` mein dikh rahi hai?** Photos upload hote hi save ho jati hain — account administrator se review/delete karwayein.
- **Gallery photo par source badge nahi dikh raha?** Missing badge ka matlab App camera nahi hota; confirm karne ke liye **`Photos > Source > Gallery uploads`** filter lagayein (`Web upload` ka matlab photo galat nahi, sirf upload method batata hai).
- **Submitted service nahi mil rahi?** **`Service History`** mein site, contact, form, aur date check karein — dobara submit karne se pehle pakka karein ke pehli submission fail hui thi taake duplicate na bane.

---

## 47. New User Onboarding Guide
**Source:** [New User Onboarding Guide](https://help.sitefotos.com/articles/onboarding-guide) *(Watch Video: [YouTube Walkthrough](https://www.youtube.com/watch?v=NMZ5VGk3cJg))*  
**Category:** Onboarding Guides | **Last Updated:** August 16, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
Naye account setup ke liye field operations shuru karne se pehle **3 core records ko sahi order mein link** karna hota hai:
1. **Company (`CRM → Companies`):** Top-level organization (sab clients aur sites isi se link hoti hain).
2. **Client (`CRM → Clients`):** Individual contact jo Step 1 ki **Company** se link hota hai.
3. **Site (`Sites`):** Physical property jahan geofence banti hai, photos li jati hain, aur **Primary Client Contact** select kar ke teeno records aapas mein jor diye jate hain.

> **Before You Begin:** **`sitefotos.com`** par aise account se sign in karein jis ke paas **Companies**, **Clients**, aur **Sites** create karne ki permission ho.

---

### 2. Step-by-Step Guide (Urdglish)

#### Step 1: Company Add Karna (`CRM → Companies`)
1. Left sidebar mein **`CRM → Companies`** kholein aur **`+ Add Company`** click karein.
2. **`Company Profile`** form fill karein aur **`Save`** dabayein. *(Sirf **`Company Name`** required hai — baqi saari details jaise Logo, Phone, Email, Website, Address 1, City/State/Zip, Country, aur Company Notes baad mein bhi add ki ja sakti hain.)*

![Companies list showing + Add Company button and company directory columns](./images/onboarding-guides/onboarding-companies-list.png)

![Add Company modal where Company Name is the only required field](./images/onboarding-guides/onboarding-add-company.png)

#### Step 2: Client Add Karna (`CRM → Clients`)
1. Left sidebar mein **`CRM → Clients`** kholein aur **`+ New Client`** click karein.
2. Profile fill karein (`Photo`, `First Name`, `Last Name`, `Title`, `Mobile`, `Email`, `Address`, `Contact Notes`, `Labels` [default `"Client"`], `Status` [`Active`/`Inactive`]).
3. **`Company`** dropdown mein Step 1 wali company select karein (**Required** — yahi Client ko Company se jorta hai) aur **`Save`** dabayein.

![Clients list showing + New Client button and existing client contacts](./images/onboarding-guides/onboarding-clients-list.png)

![New Client profile form showing the required Company dropdown and linked sections](./images/onboarding-guides/onboarding-new-client.png)

#### Step 3: Site Create Karna Aur Client Assign Karna (`Sites`)
1. Left sidebar mein **`Sites`** open kar ke **`+ New Site`** click karein.
2. **`Site Name`** (Required) aur **Address** enter karein — **`Geofence Boundary`** map address dalte hi khud-ba-khud position ho jata hai.
3. **`Site Information`** fill karein: `Property Type`, `Select Trade(s)`, `Site Sqft` (estimates ke liye), `Zone` (routes/reports grouping), `Operating Hours`, `Timezone` (accurate timestamps ke liye), `Site Notes` (mobile app par crews ko dikhti hain), `Custom Reference`, aur **`Auto Share Photos`** (`Automatically Share Photos` — client ke saath photos auto-share karne ke liye).
4. Neeche **`Client Information`** mein **`Primary Client Contact`** (Required) par Step 2 wala client select karein *(aur optional **`Secondary / Third Client`** bhi add kar sakte hain)*.
5. Optional **`Internal Managers`** (`Primary`, `Secondary`, `Tertiary`), **`API Integrations > QuickBooks Customer`**, aur **`Contractors`** (`+ Assign Contractors`) set kar ke **`Save`** click karein.

![Sites list showing + New Site button and site rows](./images/onboarding-guides/onboarding-sites-list.png)

![New Site form showing top Geofence Boundary map, Site Information fields, and right-side assignment sections](./images/onboarding-guides/onboarding-new-site-geofence.png)

![Client Information, Internal Managers, API Integrations, and Contractors sections on the Site creation page](./images/onboarding-guides/onboarding-site-client-info.png)

#### Verifying the Link (Teeno Links Confirm Karna)
- **`CRM → Companies`:** Company open kar ke confirm karein ke save ho gayi.
- **`CRM → Clients`:** Client open kar ke **`Sites`** section mein scroll karein — aap ki site wahan show honi chahiye.
- **`Sites`:** Site open kar ke confirm karein ke **`Client Information`** mein sahi client assigned hai.

| Step | Navigation | Key Action |
| :--- | :--- | :--- |
| **1. Company** | `CRM → Companies` | **`+ Add Company`** -> **`Company Name`** fill -> **`Save`** |
| **2. Client** | `CRM → Clients` | **`+ New Client`** -> details fill -> **`Company`** select -> **`Save`** |
| **3. Site** | `Sites` | **`+ New Site`** -> Address + **`Site Name`** -> **`Primary Client Contact`** assign -> **`Save`** |

---

### 3. System Actually Kaise Kaam Karta Hai (Under the Hood)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **3-Tier Relational Hierarchy (`Company` -> `Client` -> `Site`)** | Sitefotos ka poora relational data model **`Company`** ko top parent rakhta hai, **`Client`** ko us Company se tie karta hai, aur **`Site`** par **`Primary Client Contact`** assign hone par Client, Company, aur Site teeno bidirectional link ho jate hain. |
| **Address-Driven Auto Geofencing & Photo Tagging** | Site par **`Address`** dalne par **`Geofence Boundary`** auto-position hoti hai; jab field crew us location par photos leta hai toh woh photos automatically is site par tag ho jati hain aur assigned client ko visible hoti hain *(khaas tor par jab `Auto Share Photos` enabled ho)*. |
| **Minimal Required Gate vs Rich Optional Config** | Onboarding fast rakhne ke liye teenon forms par sirf core join keys required hain: **Company** mein sirf `Company Name`, **Client** mein `Company`, aur **Site** mein `Site Name` + `Primary Client Contact`. Baqi operational fields (`Timezone`, `Site Sqft`, `Zone`, `Select Trade(s)`, `QuickBooks Customer`) baad mein ya saath-saath fill ho sakte hain. |

```mermaid
flowchart TD
    A["Step 1: CRM -> Companies (+ Add Company -> Company Name -> Save)"] --> B["Step 2: CRM -> Clients (+ New Client -> Link Required Company -> Save)"]
    B --> C["Step 3: Sites (+ New Site -> Enter Site Name & Address)"]
    C --> D["Address Auto-Positions Geofence Boundary on Map"]
    D --> E["Assign Primary Client Contact (Plus Optional Managers, Contractors, QB Customer) -> Save"]
    E --> F["All 3 Records Linked Bi-Directionally (Client Shows Site, Site Shows Client)"]
    F --> G["Field Photos Taken at Site Auto-Tag to Site & Become Visible to Assigned Client"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Hamesha Order Follow Karein:** Pehle **Company**, phir **Client**, aur aakhir mein **Site** banayein — is se dropdowns mein har dependency pehle se mojood milti hai.
- **`Timezone` aur `Site Notes` Set Karein:** **`Timezone`** set karne se photo timestamps accurate rehte hain, aur **`Site Notes`** seedha mobile app par crews ko dikhti hain (gate codes/instructions ke liye best).
- **Site Client Profile Mein Kyun Nahi Dikh Rahi?** Site open kar ke **`Client Information > Primary Client Contact`** check karein aur **`Save`** dubara verify karein; bina client assignment ke bidirectional link complete nahi hota.
- **Address Dalne Ke Baad Geofence Map Check Karein:** Agar site galat jagah pin ho rahi ho toh **`Address 1` / `City` / `State` / `Zip`** verify kar ke geofence position check karein.

---

## 48. Photos: How to Manage Your Dashboard
**Source:** [Photos: How to Manage Your Dashboard](https://help.sitefotos.com/articles/photos-management)  
**Category:** Onboarding Guides | **Last Updated:** August 16, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
**`Photos`** module aap ke crews ki field mein li gayi har photo ki searchable gallery hai. Jab bhi koi crew mobile app par service form submit karta hai ya before/after photo leta hai, woh photo yahan **Site**, **User**, aur **Date/Time/Timezone** stamp ke saath aa jati hai. Kyunke yeh **`Service History`** aur **`Forms`** ke same underlying records par chalta hai, har photo us exact service se linked rehti hai jis ka woh proof hoti hai.

---

### 2. Step-by-Step Guide (Urdglish)

#### Part A: Photos Dashboard Open Karna Aur Gallery Filter Karna
1. Browser mein Sitefotos par sign in kar ke left menu mein **`Photos`** par click karein — sab se **latest photos top-left** par show hoti hain.
2. Har card par thumbnail, **Site name**, aur capture timestamp + timezone (e.g., `06-22-2026 12:20 PM MDT`) dikhta hai.
3. Top filter bar se gallery narrow karein:

![Photos dashboard gallery showing filter bar at top and photo cards labeled with site name and timestamp](./images/onboarding-guides/photos-dashboard-gallery.png)

| Control | Kya Kaam Karta Hai |
| :--- | :--- |
| **`Sites`** | Ek ya zyada sites par filter karna (type kar ke site search karein) |
| **`Search`** | Photo details par free-text search |
| **`Forms`** | Sirf kisi specific service form ki photos dikhana (e.g., `Snow Removal`, `Landscaping`) |
| **`Date`** | Single date ya date range par limit lagana |
| **`Keywords`** | Photos par lagaye gaye **`Photo Tags`** ke zariye search karna |
| **View toggle** | Far-right icon se **Grid (thumbnails)** aur **List view** mein switch karna |

> **Tip:** Filters combine karein — maslan **ek Site + `Snow Removal` Form + single Date** lagane se foran us storm ke dauran ki exact documentation nazar aa jati hai.

#### Part B: Photo Detail View & Photo Actions
Kisi photo card par click karne se **Photo Detail Panel** khulta hai:

![Photo detail panel showing navigation and rotate controls on the left, and metadata, tags, social sharing, and Save/Delete on the right](./images/onboarding-guides/photos-detail-panel.png)

| Element | Kya Karta Hai |
| :--- | :--- |
| **Previous / Next Arrows (`<` `>`)** | Panel band kiye baghair aglay/pichlay photo par jana |
| **Rotate Left / Rotate Right** | Photo ko 90° ghumana *(new orientation rakhne ke liye **`Save`** zaroor karein)* |
| **`Sites`** dropdown | Photo ko kisi doosre site par **reassign** karna (ya `Untagged` photo ko sahi site dena) |
| **`Photo Description`** | Free-text caption likhna |
| **`Taken On` / `Taken By`** | Capture date/time aur lene wale user ka naam (**read-only**) |
| **`Photo Tags`** | Filtering ke liye keywords add karna (maslan `before`, `after`, `damage`, `ice`) |
| **Share (`Pinterest` / `Facebook` / `LinkedIn`)** | Connected social account par photo post karna |
| **`Download`** | Photo computer par save karna |
| **`Delete`** | Photo ko **permanently** delete karna *(wapas recover nahi hoti)* |
| **`Save`** | Saare edits (`Sites`, `Description`, `Photo Tags`, rotation) commit karna |

- **Tagging aur Site Fix Karna:** Agar photo site ki geofence ke bahar li gayi ho aur **`Untagged`** aaye, ya galat property par chali jaye, toh **`Sites`** dropdown se sahi site select kar ke **`Save`** dabayein. **`Photo Tags`** mein keywords add karne se aap multiple sites ki militi-julti photos (e.g., `"damage"`) seconds mein **`Keywords`** filter se nikal sakte hain.

#### Part C: Clients Ke Saath Photos Share Karna
- **Single Photo Share / Download:** Detail panel se connected Pinterest/Facebook/LinkedIn par post karein *(pehle **`API Integrations → Social Media`** connect hona chahiye)* ya **`Download`** kar ke email mein attach karein.
- **PDF Reports & Direct Email:** Photos ko **1 photo per page** ya **4 photos per page** PDF report mein package karein, ya screen leave kiye baghair client ko seedha Sitefotos se email kar dein.
- **Automatic Delivery:** Agar aap chahte hain ke har nayi photo automatically assigned client tak pahunche, toh site record par **`Auto Share Photos`** enable kar dein.

---

### 3. System Actually Kaise Kaam Karta Hai (Under the Hood)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **Shared Service Record Link** | `Photos` alag copy nahi rakhta balke **`Service History`** aur **`Forms`** ke same records se data parhta hai — is liye photo hamesha us service submission se tied rehti hai. |
| **Permanent `Delete` Propagation Warning** | Kyunke photo aur service record linked hote hain, **`Delete`** click karne par photo **permanently** delete hoti hai (recoverable nahi) *aur* us service record se bhi hat jati hai jise woh document kar rahi thi. |
| **Explicit Commit Gate (`Save`)** | Photo detail modal mein kiya gaya koi bhi badlav (**`Sites`** reassignment, **`Photo Description`**, **`Photo Tags`**, ya **90° rotation**) tab tak save nahi hota jab tak **`Save`** click na ho. |
| **Two-Layer Organization (`Form+Site` + `Keywords`)** | Form se li gayi photos automatically us Form aur Site se link hoti hain; **`Photo Tags`** un par ek secondary cross-site keyword index add karta hai. |

```mermaid
flowchart TD
    A["Crew Takes Photo / Submits Service Form in App"] --> B["Photo Auto-Stamped (Site/Geofence, User, Timestamp + Timezone)"]
    B --> C["Appears in Photos (Newest Top-Left) Tied to Service Record"]
    C --> D["Filter via Sites, Search, Forms, Date, Keywords & Grid/List Toggle"]
    D --> E["Click Card -> Open Photo Detail View"]
    E --> F["Edit Sites Reassignment, Description, Tags, or 90-deg Rotate -> Click Save"]
    E --> G["Share: Social Integrations, Download, PDF Report (1 or 4 Per Page), or Email"]
    E --> H["Delete (Permanent -> Also Removes From Service Record)"]
    B -->|"If Auto Share Photos Enabled on Site"| I["Auto-Shared with Assigned Client"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Critical Warning — `Delete` Se Pehle Download Karein:** **`Delete`** undo nahi ho sakta aur woh photo us service record se bhi remove kar deta hai — zaroori ho toh pehle **`Download`** copy save kar lein.
- **Rotation ya Tags Save Kyun Nahi Hue?** Detail panel band karne se pehle **`Save`** click karna lazmi hai; bina **`Save`** ke rotation, tags, aur site change discard ho jate hain.
- **`Untagged` Photos Fix Karna:** Geofence se bahar li gayi photos aksar `Untagged` aati hain — detail panel mein **`Sites`** dropdown se sahi property choose kar ke **`Save`** karein.
- **Social Sharing Kaam Nahi Kar Rahi?** **`API Integrations → Social Media`** mein check karein ke Pinterest/Facebook/LinkedIn account connected hai ya nahi.

---

## 49. Site Leads: How are They Different from Sites?
**Source:** [Site Leads: How are They Different from Sites?](https://help.sitefotos.com/articles/site-leads-how-are-they-different-from-sites)  
**Category:** Onboarding Guides | **Last Updated:** August 16, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
**`Site Leads`** (`CRM > Site Leads`) aap ke prospective/potential customers ki properties ke liye **sales pipeline** hai — jabke **`Sites`** aap ki active, won, aur operational properties hoti hain.
Ek Site Lead bilkul ek asli Site wala **geofence**, **address**, aur **site information** capture karti hai, aur saath mein **`Lead Source`** aur **`Lead Status`** bhi rakhti hai taake aap use first contact se "won" hone tak track kar sakein. Jab lead customer ban jati hai toh us ka poora groundwork pehle se tayyar hota hai aur woh asaani se active **Site** ban jati hai.

---

### 2. Step-by-Step Guide (Urdglish)

#### Part A: `Site Leads` Open Aur Read Karna
1. Left navigation menu mein **`CRM`** expand karein aur **`Site Leads`** par click karein.
2. Har row ek prospective site dikhati hai. Har column header ke neeche type kar ke filter aur header par click kar ke sort kar sakte hain:

![Site Leads list under CRM showing Lead rows with Site, ID, Zone, and Status columns](./images/onboarding-guides/site-leads-list.png)

| Column | Kya Dikhata Hai |
| :--- | :--- |
| **`Site`** | Prospective property ka naam |
| **`ID`** | Lead ka identifier |
| **`Zone`** | Geographic zone |
| **`Address / City / State`** | Property ki location |
| **`Trades`** | Woh services jin mein prospect interested hai |
| **`Site Notes`** | Opportunity ke baare mein free-text notes |
| **`Client 1`** | Lead se jura hua primary contact |
| **`Status`** | Sales pipeline stage (e.g., `Made contact`) |

#### Part B: Naya Lead Add Ya Bulk Upload Karna
1. Single lead banane ke liye **`+ Site Lead`** click karein, ya spreadsheet se ek saath multiple leads lane ke liye **`Upload`** use karein.
2. Form mein 3 key parts complete karein:
   - **`Geofence Boundary`:** Property ka address search karein — map bilkul real Site create karne ki tarah geofence automatically position karta hai.
   - **`Lead Source`:** Opportunity kahan se aayi (e.g., `Trade Show`).
   - **`Lead Status`:** Current pipeline stage (e.g., `Made contact`).
3. Lead se juri saari calls, emails, aur meetings **`CRM → Activities`** mein log karein taake poori team ke paas sales history rahe.

---

### 3. System Actually Kaise Kaam Karta Hai (Site Leads vs Sites Architecture)

| Mechanism / Rule | `Site Leads` (Pre-Sale) | `Sites` (Active Operations) |
| :--- | :--- | :--- |
| **Core Schema** | **Mirrors Site creation form** (`Geofence Boundary`, `Address`, `Zone`, `Trades`, `Site Notes`, `Client 1`) | Core physical location (`Geofence Boundary`, `Address`, `Zone`, `Trades`, `Client Information`) |
| **Extra Pipeline Fields** | **`Lead Source`** + **`Lead Status`** (sales stage tracking) | Operations fields (`Operating Hours`, `Timezone`, `Auto Share Photos`, etc.) |
| **Connected Ecosystem** | Links to **`CRM → Activities`**, **`Companies`**, aur **`Clients`** | Ready for **`Pricing Contracts`**, **`Forms`**, **`Routes`**, **`Workorders`**, aur **`Photos`** |

- **Zero-Re-Entry Lead Conversion Advantage:** Kyunke **Site Lead form** ka data structure real **Site creation form** ka mirror hai, is liye jab aap prospect stage par hi address aur **geofence** set kar dete hain toh deal won hone par lead bina dubara data type kiye ek live, mappable **Site** mein convert ho jati hai.

```mermaid
flowchart TD
    A["Prospect Opportunity Arrives -> CRM > Site Leads (+ Site Lead or Upload)"] --> B["Mirror Site Schema: Address -> Auto Geofence Boundary, Zone, Trades, Client 1"]
    B --> C["Track Sales Pipeline: Lead Source + Lead Status"]
    C --> D["Log Calls, Emails & Meetings in CRM > Activities (Linked to Companies & Clients)"]
    D --> E{"Deal Won?"}
    E -->|"Not Yet"| C
    E -->|"Yes -> Converts to Active Site"| F["Live Mappable Site (Minimal Re-Entry)"]
    F --> G["Ready for Pricing Contracts, Forms, Routes & Service Operations"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Pro-Tip (Prospect Stage Par Hi Geofence Lagayein):** Lead banate waqt hi address search kar ke geofence set kar lein — deal won hone par wahi coordinates aur data seedha active Site par carry over ho jate hain.
- **Activities Log Rakhna Mat Bhoolein:** Har prospect call/email **`CRM → Activities`** mein log karein taake team members bina pooche pipeline history samajh sakein.
- **Confusion Door Karein (`CRM` vs Main List):** Active billing/servicing wali properties **`Sites`** mein hoti hain; jin properties se abhi deal finalize nahi hui woh **`CRM > Site Leads`** mein rehti hain taake crews ke mobile app ya routes mein ghalti se na aa jayein.
