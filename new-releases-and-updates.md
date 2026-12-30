# Module: New Releases and Updates

> **Category URL:** https://help.sitefotos.com/categories/new-releases-updates  
> **Guide Language:** Urdglish (Roman Urdu + English)

## Items Index
1. [New Releases & Updates: Weekly Summary 12/28](#1-new-releases-updates-weekly-summary-1228)
2. [Snow Command Center 2: Game-Changing Weather and Service Tracking](#2-snow-command-center-2-game-changing-weather-and-service-tracking)
3. [New Releases & Updates: Weekly Summary 12/18](#3-new-releases-updates-weekly-summary-1218)
4. [New Releases & Updates: Weekly Summary 12/11](#4-new-releases-updates-weekly-summary-1211)
5. [New Release: Accounting Settings](#5-new-release-accounting-settings)
6. [Update: Table and Map Views](#6-update-table-and-map-views)
7. [New Release: Weekly Summary 12/04](#7-new-release-weekly-summary-1204)
8. [New Release: Contractor Compliance Map View](#8-new-release-contractor-compliance-map-view)

---

## 1. New Releases & Updates: Weekly Summary 12/28
**Source:** [New Releases & Updates: Weekly Summary 12/28](https://help.sitefotos.com/articles/new-release-weekly-summary-12-28)  
**Category:** New Releases and Updates | **Last Updated:** December 28, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
**December 28** wali weekly release mein Sitefotos ke **12 areas** mein major upgrades aaye hain: **Snow Command Center 2** (contractor readiness/forecast controls, stand-down notices, `0.1–0.5"` minimum snow threshold, aur storm hold/resume rules), **Resource Catalog** (`1 QuickBooks item per service` + `No QuickBooks item` tile), **Pricing & Installments** safety warnings aur depth validation, **Service History** clear bulk diagnostics, **`Sites` `Maps` column** + auto-centered pins + owner-only notes, live **Routes groups**, **Sign-In / Password Reset** error improvements, accurate **Live Map Last Seen**, weekly **Payroll Overtime**, **Property Takeoffs** upload guards, aur **Client Portal** fixes!

---

### 2. Feature-by-Feature Release Breakdown (Urdglish)

#### 1. Choose How and When Contractors Hear About a Storm (`SCC2 Storm Settings & Callouts`)
- **Kya Change Hua:**
  - **`Storm settings` > `Readiness requests to contractors`:** Choose karein **`Send automatically`** *(storm open hote hi aur nayi sites join hone par auto requests jayein)* ya **`Manual only`** *(khud kuch nahi jata; `Callouts` tab par `Send readiness request` dabayein)*.
  - **`Forecast emails to contractors`:** Choose karein **`Send to every contractor in the forecast area`**, **`Only after a readiness request`**, ya **`Do not send`**.
  - **Call Off / Stand Down:** Active storm ke `Callouts` tab par ek saath saari active callouts cancel karein (**`Cancel callouts`**) ya koi ek batch (**`Cancel this callout`**) — foran **`Send stand-down notice`** button pre-written notice ke saath milta hai, aur purana link kholne wale contractor ko cancelled status dikhta hai.
  - **Phone Recording & Follow-Ups:** `Callouts` tab ab **1 row per contractor per storm** (phone number ke saath) dikhata hai; **`Mark all sites ready`** ek saath saari sites ready set karta hai jab tak **`Record it`** na dabaye save nahi hota. Follow-up emails ab row ki bajaye **callout ke andar se** send hotin hain.
- **Why It Helps & Fix:** Ab aap decide karte hain ke contractors ko kya jaye aur 2 clicks mein sab ko stand down kar sakte hain. Storm reports, desk rows, site cards, aur filter ab contractor ka code/blank ke bajaye **aapke CRM wala naam** dikhate hain.
- **Read More:** [Snow Command Center 2, Phase 3: Running a Storm](https://help.sitefotos.com/articles/snow-command-center-2-for-vendors-phase-3-running-a-storm)

![Storm settings window in Snow Command Center 2 with the readiness request, forecast email and minimum snow for service options](./images/new-releases-and-updates/weekly-12-28-storm-settings.png)

#### 2. Set How Much Snow a Site Needs Before It Requires Service (`Minimum Snow & Storm Timing`)
- **Kya Change Hua:**
  - **`Storm settings` > `Minimum snow for service`:** Pick **`0.1`, `0.2`, `0.3`, `0.4`, ya `0.5 in`** (`0.1 in` default; `< 0.1 in` trace kabhi count nahi hoti). Is se kam baraf par koi site **`Behind`** ya requiring service nahi dikhti *(client ki apni screen change nahi hoti)*.
  - Storm cards dikhate hain ke kaun si sites storm ko open rakhe hue hain aur kab clear honi chahiye.
  - Forecast se aage nikal chuki (1 day past) ya snow ke saath `24 hours` open rehne wali storm ko warning confirm karke manually end kar sakte hain.
  - Forecast storms ab main snow se pehle aane wali halki flurry ke dauran open rehti hain; dry spell ke baad auto-end hone par permanently close hone se pehle kam az kam **12 hours** resume karne ke liye milte hain.
- **Also Fixed:** Deactivated sites ab storm ko automatically end hone se nahi roktin.
- **Read More:** [Why Hasn't My Storm Started?](https://help.sitefotos.com/articles/why-hasnt-my-storm-started)

#### 3. Pick the QuickBooks Item for Each Service (`Resource Catalog`)
- **Kya Change Hua:** Har **service** ka ab apna **ek QuickBooks item** hota hai jo catalog edits, imports, invoices aur bills sab use karte hain (`Edit Item > QuickBooks Item`, poori service par apply hota hai).
- **`No QuickBooks item` Tile & Bulk Fix:** Unlinked services dekhne ke liye **`No QuickBooks item`** tile aur kayi rows ek saath update karne ke liye menu mein **`QuickBooks item (n)`** add hua hai.
- **Strict Imports & Clear Export Errors:** Imports ab mojooda services ko rename nahi kartin aur multiple matches par guess nahi lagatin; export fail ho toh seedha missing item, customer, ya vendor batata hai.
- **Also Fixed:** Dropped reply par duplicate QB invoices/bills nahi bantin; restart se ruki exports finish ho kar linked rehtin hain; due dates sahi din rakhti hain; merge par discounts & taxes carry forward hote hain.
- **Read More:** [Resource Catalog: Choose the QuickBooks Item for Each Service](https://help.sitefotos.com/articles/resource-catalog-quickbooks-item)

![Edit Item window in the Resource Catalog showing the QuickBooks Item field and the note that it applies to every catalog item on this service](./images/new-releases-and-updates/weekly-12-28-edit-item-qb.png)

#### 4. Get Warned Before a Pricing Change Costs You a Bill (`Pricing & Installments`)
- **Kya Change Hua:**
  - **`Automatic fee billing` OFF warning:** Pricing editor aur Quick Bid ke `Installments` dialog warn karte hain ke OFF hone par koi invoice/bill create nahi hogi aur Account Owner ko `Accounting Settings` mein ON karne ka batate hain.
  - **Overlap Installment Protection:** Jab naya contract purane ko replace karke early end kare, toh purane contract ki **nayi last date par due unbilled installment safe** rehti hai (sirf uske *baad* wali unbilled installments delete hotin hain, warning sahit).
  - **Snow Depth Validation:** Negative, non-numeric, ya `Lo > Hi` snow depth ranges (bulk upload, proposals, estimates par) refuse ho kar exact row name batati hain.
  - Accepted estimate se pricing contracts banana overlap confirm ke baad fail nahi hota; **`Locked`** service invoice/bill banne par **`Invoiced`/`Billed`** aur delete karne par wapas **`Locked`** hoti hai; invoices/bills/payments par role permissions strictly check hoti hain.
- **Also Fixed:** Snow & landscape estimates mein equipment pricing sahi calculate hoti hai; copied pricing contract se line delete karne par original change nahi hota.
- **Read More:** [Pricing, Invoicing and Billing, Phase 4: Automatic Fee Billing](https://help.sitefotos.com/articles/pricing-invoicing-billing-phase-4)

#### 5. See Exactly What a Service History Bulk Action Did (`Service History`)
- **Kya Change Hua:** Bulk approve, lock, reject, aur field updates ab saaf batate hain ke kya change hua aur har skipped row kyun skip hui (**skipped view** aur **retry failed** buttons ke saath).
- Invoices/bills banate waqt saare blockers ek saath list hote hain aur baaki valid services continue ho sakti hain.
- **`Select All`** ab Status filter retain karte hue tamam matching services select karta hai (batch limit se badi list par clear message aata hai); blank Snow Total, Hours, ya People values refuse hotin hain.
- **Read More:** [Service History Actions](https://help.sitefotos.com/articles/service-history-actions)

#### 6. See Each Site's Maps & Keep Pins on the Property (`Sites`)
- **Kya Change Hua:**
  - **`Sites` table `Maps` column (`Forms` ke saath):** Site ki maps ki count aur links dikhata hai (`Map Builder` access ke baghair sub-users ko links ke baghair names dikhte hain); map name filter aur export shamil hain.
  - **Pin Auto-Centering:** Geofence move/reshape karke Save karte hi pin foran nayi boundary ke **center** mein aa jata hai.
  - **Owner-Only Notes & Hours:** Site notes aur operating hours ab sirf **site owner aur team** ko dikhte hain (contractors/client portals ko nahi).
  - Multi-parcel properties (jaise airport) par auto-outline sirf site ke nearest parcel par banta hai; zero coordinates wali imports address se locate hotin hain.
- **Read More:** [Adding Sites and Managing Site Details](https://help.sitefotos.com/articles/adding-sites)

![Sites table with the Forms and Maps columns, showing a site with a linked map](./images/new-releases-and-updates/weekly-12-28-sites-maps-column.png)

#### 7. Routes Keep Their Groups (`Routes`)
- **`Everyone`**, **`All Employees`**, aur **`All Contractors`** assigned routes ab fixed names mein tootne ki bajaye live group rehte hain aur **new hires khud shamil** ho jate hain! Individually added log saath rehte hain (`"All Employees and 1 other"`), employee pages par group routes dikhte hain, aur Save par double-tap se duplicate route nahi banta.

#### 8. Sign-In & Account Updates
- Expired ya already-used password reset link par misleading internet error ke bajaye clear message + request new link / sign in button milta hai.
- Contact/company save fail hone par field ke niche exact wajah (`"Email already exists"`, `"Required"`) dikhti hai.
- Sub-users sign in hote hi apne **`Default Page`** par land karte hain (agar menu mein ho).
- Existing contractor ke liye Sitefotos account banate waqt clear error milta hai agar email kisi sub-user ki ho, multiple accounts se match kare, ya aapki apni company ki ho.

#### 9–12. Live Map, Payroll, Property Takeoffs & Client Portal
- **Live Map Last Seen:** Ab upload time ki bajaye **worker ke phone par location record hone ka asli time** dikhata hai, aur bina GPS fix ke phone par last known location barkarar rehti hai.
- **Payroll Overtime by Workweek:** Lamba pay period hone par bhi weekly overtime har **workweek** ke hisaab se calculate hota hai, aur reports double time ko alag dikhate hue sahi hours/pay show kartin hain.
- **Property Takeoffs Orders:** Attachments upload hote waqt ya fail hone par order block ho kar failed file name batata hai; unavailable/unlinked par spinner ki bajaye clear message milta hai.
- **Client Portal:** `Client Janitorial Table` user ko sirf uski allowed sites aur us site ke apne vendor ka kaam dikhata hai; limited client users ko emailed unassigned work orders **`Escalations`** tab mein dikhte hain.

---

### 3. System Actually Kaise Kaam Karta Hai (12/28 Safeguards Summary)

| Area | Old Pain Point | New Behavior (12/28 Release) |
| :--- | :--- | :--- |
| **`SCC2` Dispatch & Callouts** | Auto-emails sent to all contractors; manual row walk-back; flurries missed | **`Readiness` Auto/Manual**, **`Forecast` filter**, **`Cancel callouts` + `Stand-down`**, **`0.1–0.5"` trigger**, **12h resume window** |
| **`Resource Catalog` & QB** | No QB item field per service; silent duplicate/date bugs | **`QuickBooks Item` on Service**, **`No QuickBooks item` tile**, strict imports, **idempotent exports** |
| **Pricing & Contracts** | Silent unbilled installments; overlap drops final due bill | **Off-warning dialog**, **keeps last-day unbilled installment**, **`Lo > Hi` / negative guard**, **`Locked` revert** |
| **Sites, Routes & Auth** | Pins left outside geofence; notes leaked to contractors; routes froze groups | **Center-pin on Save**, **owner-only notes/hours**, **live Routes groups**, **clear field/token errors** |

```mermaid
flowchart TD
    W28["Weekly Summary 12/28 Release"] --> SCC["SCC2: Storm Settings (Auto/Manual + Min Snow 0.1-0.5in) & Cancel/Stand-Down Callouts"]
    W28 --> QB["Catalog & Billing: 1 QB Item per Service + Installments Off Warning + Safe Overlap End-Day"]
    W28 --> OPS["Sites, Routes & Bulk History: Maps Column + Center Pin + Live Route Groups + Skipped/Retry Actions"]
    W28 --> AUTH["Auth, Live Map & Payroll: Clear Reset/Email Errors + True GPS Last Seen + Workweek Overtime"]
```

---

### 4. Practical Tips (Kaam Ki Baatein)
- **`Storm settings` Abhi Review Karein:** Next storm se pehle `SCC2` mein **`Minimum snow for service`**, **`Readiness requests`**, aur **`Forecast emails`** confirm karein.
- **`No QuickBooks item` Clear Karein:** Next invoice export se pehle `Resource Catalog` mein **`No QuickBooks item`** tile zero karein taake koi batch block na ho.
- **`Routes` Group Assigning Use Karein:** Har naye hire ko manual add karne ke bajaye `All Employees` / `All Contractors` groups use karein taake future hires automatically add hote rahein.

---

## 2. Snow Command Center 2: Game-Changing Weather and Service Tracking
**Source:** [Snow Command Center 2: Game-Changing Weather and Service Tracking](https://help.sitefotos.com/articles/snow-command-center-2-weather-and-service-tracking)  
**Category:** New Releases and Updates | **Last Updated:** December 20, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
**Snow Command Center 2 (SCC2)** snow aur ice contractors ka unified **storm command desk** hai. Yeh har site ke upar live weather monitor karta hai, storms ko khud-ba-khud start karta hai, contractors se **bina login** email link ke zariye readiness confirm karta hai, aur barf girte waqt live batata rehta hai ke kaun si site **Behind** chal rahi hai — aur storm khatam hone par client closeout report minutes mein ready milti hai.

---

### 2. Core Features & Workflow (Urdglish)

#### 1. Weather That Watches Your Sites for You
- Map ke upar har site par **snow ring** dikhti hai: **`Next 24 h`**, **`Next 48 h`**, **`Next 72 h`**, **`Snow so far`**, ya **`Since service`**, saath mein live **`Radar`** aur National Weather Service **`Warnings`** overlays.
- **3 Days Ahead:** Jo forecast areas aap ki sites ko touch karti hain woh **`Coming Weather`** mein aati hain aur un sites ke contractors ko email par forecast mil jati hai.

![Snow Command Center 2 desk showing top map with snow rings and radar controls above Overview summary tiles](./images/new-releases-and-updates/scc2-release-desk-overview.png)

#### 2. Storms That Start Themselves (Auto-Start & Zero Tolerance)
- **Automatic Open Rule:** Jab **lagataar 2 forecast runs** dikhayein ke barf **24 hours ke andar** shuru hogi aur ilaaqe mein **kam az kam 1 inch** snow forecast ho toh storm khud-ba-khud start ho jata hai. *(Dispatcher chahe toh **`Start storm now`** se manually bhi open kar sakta hai.)*
- **Service Level Trigger & Zero Tolerance:** Har site apne **snow service level** trigger ke mutabiq storm join karti hai — agar kisi site ke level mein **`0 to 0.99 inch`** band mein deicing set ho toh woh **zero tolerance** site ban jati hai.
- Har storm mein city-by-city **`Briefing`** milta hai jis mein `Snow so far (radar estimate)`, `Additional forecast snow (next 24 h)`, aur `Snow may begin` time + NWS advisories hoti hain.

![Coming Weather tab cards showing forecast amounts, Start storm now button, Forecast briefing, and History](./images/new-releases-and-updates/scc2-release-coming-weather.png)

![Storm Briefing showing NOAA National Blend of Models forecast, city radar estimates, and NWS advisories](./images/new-releases-and-updates/scc2-release-storm-briefing.png)

#### 3. Contractors Confirm Readiness With No Login (`Callouts`)
- Storm open hote hi desk har contractor ko un ki sites ke liye readiness email bhejta hai. Contractor email link par click kar ke **bina Sitefotos login** ke **`Ready`** ya **`Not ready`** reply karta hai.
- **6-Hour Auto Reminder:** Reply-by deadline se **6 ghante pehle** ek automatic reminder email jati hai.
- **`Callouts` Tab:** Dekhein kis ne answer nahi diya, aur apni taraf se **contractors**, **clients**, ya **employees** ko custom callout bhejein (e.g., all sites ya `>= 0.5"` snow forecast wali sites).

![Writing a callout screen showing audience options, subject, template variables, deadline, and site scope](./images/new-releases-and-updates/scc2-release-callout-compose.png)

#### 4. Live Service Tracking (`Sites` Tab & `Details` Drawer)
- Har storm site par real-time status color hota hai: **`Behind`**, **`On track`**, **`Ahead`**, **`No service due`**, ya **`Needs data`** — kyunki **`Sites`** tab site par giri hui snow ko us ke **service level** aur crews ke reported services se match karta hai.
- Aap **`Group by`** / saved views bana sakte hain (`Client`, `Contractor`, `Zone`, `Manager`, ya `Snow so far`), aur **`Prioritize sites`** se dispatchers foran decide kar sakte hain pehle kahan jana hai.
- Kisi site par click karne se us ka **`Details`** panel khulta hai (address, phone, site notes, contractor contacts, snow so far, trigger) — aur wahin se **`Work order`**, **`Web form`**, **`+ Escalation`**, **`Email`**, ya **`Conversations`** open ho jate hain.

![Sites tab showing saved views, Group by, Columns, contractor forecast, snow totals, and Behind/No service due statuses](./images/new-releases-and-updates/scc2-release-sites-tab.png)

![Site Details drawer showing Site info, quick Create buttons, Contractor contact details, and Overview snow metrics](./images/new-releases-and-updates/scc2-release-site-details.png)

#### 5. Every Complaint Tracked to a Close (`Escalations` & `Conversations`)
- Ek escalation ek site ki ek problem (jaise missed walk ya entrance ice) ko first call se recorded close tak track karta hai — har item ko **`ESC-0001`** number, owner, aur ETA milta hai aur us se work order bhi ban sakta hai.
- Client aur contractor ke saath saare notes, emails, aur recorded calls escalation par aur unified **`Conversations`** page par save rehte hain.

![New escalation dialog showing Site, Issue, Details, Category, Reported by, Received by, and Work order number fields](./images/new-releases-and-updates/scc2-release-new-escalation.png)

#### 6. Shift Handoff & Client Reports (`Reports` Tab)
- **`Reports`** tab next shift ke liye **`Daily briefing`** par khulta hai (open escalations + sites requiring service, grouped by zone, contractor, ya manager) — **`PDF`**, **`Excel`**, aur **`Draft email`** ke saath.
- Storm close hone par closeout report (**`Storm report (Excel)`**, **`Download PDF`**, **`Send to client contacts`**) ready milti hai.
- **Client Email Safety Rule:** Client ko **kuch bhi email nahi hota jab tak koi **`Send to client contacts`** click na kare**. Ek baar bhejne ke baad us report ke later versions automatically unhi client contacts ko jate hain.

![Daily briefing on Reports tab showing Snapshot summary tiles, Site overview map, oldest open escalations, PDF, Excel, and Draft email](./images/new-releases-and-updates/scc2-release-daily-briefing.png)

![Closed storm report drawer showing Version 1, Download PDF, Storm report Excel, and Send to client contacts](./images/new-releases-and-updates/scc2-release-closed-report.png)

#### 7. Getting Started Prerequisites
- **Turned On by Sitefotos:** SCC2 enable hone par account ke har user ko left menu mein dikhta hai.
- **Pre-Storm Setup:** Pehle storm se pehle har snow site par **`Snow service level`**, **contractor with named contacts**, **managers**, aur **client contacts** assign karein.
- **Large Client View:** **100+ sites** wale client accounts ko Sitefotos apna dedicated client view enable kar sakta hai.

---

### 3. System Actually Kaise Kaam Karta Hai (Under the Hood)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **Auto-Storm Open Condition (`2 Runs` + `24 h` + `>= 1"`)** | Weather engine storm tab automatically open karta hai jab **2 consecutive forecast runs** snow start **<= 24 hours** aur area snowfall **>= 1 inch** predict karein. |
| **Per-Site Join & Zero Tolerance (`Service Level`)** | Har site apni **snow service level** ke lowest non-zero service band par storm join karti hai; agar `0–0.99"` band mein deicing > 0 ho toh site **Zero Tolerance** treat hoti hai. |
| **Passwordless Contractor Readiness & 6h Reminder** | Callouts mein tokenized link use hota hai (no app/web login needed) aur reply-by deadline se **6 hours pehle** auto-reminder send hoti hai. |
| **Automated vs Manual Status Matching** | Desk har site ki live snow amount (`Snow so far`) ko **`Service Level`** expectation aur submitted services se compare kar ke **`Behind` / `On track` / `Ahead` / `No service due` / `Needs data`** compute karta hai. |
| **First-Send Opt-In Lock (`Send to client contacts`)** | Client reports par manual safety gate laga hota hai — pehli baar **`Send to client contacts`** click karne par hi distribution list activate hoti hai; us ke baad revised versions auto-email hotay hain. |

```mermaid
flowchart TD
    A["Weather Engine Polls Forecast (Next 24/48/72h) -> Shows Under Coming Weather + Emails Contractors"] --> B{"2 Consecutive Runs: Snow <= 24h & >= 1 in?"}
    B -->|"Yes (or Dispatcher Clicks Start storm now)"| C["Storm Opens -> Sites Join via Snow Service Level Trigger (0-0.99 in = Zero Tolerance)"]
    C --> D["Readiness Callouts Sent (No-Login Email Link -> Ready / Not Ready; Auto Reminder 6h Before Deadline)"]
    D --> E["Live Storm Tracking: Radar + Snow So Far vs Service Level -> Behind / On Track / Ahead"]
    E --> F["Site Details Panel: Create Work Order, Web Form, + Escalation (ESC-XXXX), or Email"]
    F --> G["Shift Handoffs (Daily Briefing) -> Storm Closes -> Review Report Versions"]
    G --> H["First Click: Send to Client Contacts -> Later Versions Auto-Sent to Same Recipients"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Launch Order (`Phase 1–4`):** Poori team ko step-by-step sikhane ke liye **Snow Command Center 2, Phase 1** se start karein *(sab 4 phases + `Creating Service Levels` + `Why Hasn't My Storm Started?` guides `Onboarding Guides` aur `General` mein covered hain)*.
- **Zero Tolerance Sites Check:** Agar kuch sites bina 1 inch wait kiye storm mein aani chahiye toh check karein ke un ke **`Snow service level`** ke **`0-0.99"`** band mein deicing active hai.
- **Client Contacts ko Accidentally Draft Report Nahi Jayegi:** Closeout report ko review aur PDF/Excel download kar ke jab tak aap **`Send to client contacts`** press nahi karte, client ko email nahi jati.
- **Before Storm Checklist:** Confirm karein ke har snow site par **`Snow service level`**, **contractor named contacts** (readiness links ke liye), **managers**, aur **client contacts** filled hain.

---

## 3. New Releases & Updates: Weekly Summary 12/18
**Source:** [New Releases & Updates: Weekly Summary 12/18](https://help.sitefotos.com/articles/new-release-weekly-summary-12-18)  
**Category:** New Releases and Updates | **Last Updated:** December 19, 2026 *(Summary Date: December 18, 2026)*

### 1. Quick Summary (Asaan Lafzon Mein)
December 18 wale weekly release mein **8 major modules** improve hue hain — khasoosan bulk employee website logins (`What will happen` preview), **`Routes`** drive-time routing aur inactive default safety, **`SCC2`** saved views & paused weather clearing, **`Pricing Contracts`** exact overlap warnings, **`Accounting`** confirmed-delivery & safe PDF emails, **`Forms`** contractor team sharing + email privacy toggle, **Client Portal** site isolation, aur unified **Tables & Map** views.

---

### 2. Feature-by-Feature Release Breakdown (Urdglish)

#### 1. Give Several Employees a Website Login at Once (`CRM > Employees`)
- **Kya Change Hua:** Admins **`CRM > Employees`** mein multiple employees select kar ke ek hi click (**`Assign Role`**) se unhein website login + role de sakte hain. Apply hone se pehle **`What will happen`** preview dikhta hai (kisay naya login milega, kis ke paas pehle se role hai, aur kaun skip hoga).
- **Bug Fixes:** Unsaved picked role ab card par show nahi hota; new login setup par **`User Role`** clear ho sakta hai; login remove karte hi card foran update hota hai.

![Assign Role modal in CRM Employees showing What will happen preview before applying role changes](./images/new-releases-and-updates/weekly-12-18-bulk-employee-roles.png)

#### 2. Plan Routes With Drive Times (`Routes`)
- **Kya Change Hua:** **`Routes`** ab stops ke darmiyan real road route draw karta hai, quickest order mein stops reorder kar sakta hai, aur har stop ka **drive time** dikhata hai (`+5 min`, `Route ready: 9 min · 3.5 mi`).
- **Safety Gate:** Naye routes hamesha **inactive aur unassigned** start hotay hain aur **`Save & Activate`** se live hotay hain — taake adhoora route ghalti se crews ko na dikh jaye. Assignees list har baar (new routes par bhi) sahi load hoti hai aur pehle se assigned log checked rehte hain.

![Route editor showing road route drive times, Find Route, Reorder toggle, Active switch, and Save button](./images/new-releases-and-updates/weekly-12-18-routes-drive-times.png)

#### 3. Snow Command Center 2: Saved Views, Reports & Site Info
- **`Sites` Tab Persistence & Views:** Columns, order, sort, aur grouping remember rehti hai; `Client`, `Contractor`, `Zone`, `Manager`, `Snow so far`, aur `Last service` ke hisaab se named views save hoti hain (apni sort & grouping ke saath).
- **Reports & Drawers:** Vendor reports mein ab client reports wale summary tiles/charts aur naya **`Overdue escalations`** report shamil hai. SCC & Live Map site drawers mein **`Site info`** (address, phone, notes) aur contractors ke 2nd/3rd contacts dikhte hain *(chahe woh Sitefotos use na karein)*.
- **Paused Weather Safety & Level Separation:** Weather data paused hone par desks, storm cards, client Storm Center, aur reports purane numbers ke bajaye **snow/forecast values clear** kar dete hain. Client aur vendor **snow service levels** ab alag set hoti hain; **`Site Manager`** par bina `Service Levels` access wale users ko `Snow level` column read-only dikhta hai.

![Snow Command Center 2 Sites tab showing Group by, Columns, and named saved views](./images/new-releases-and-updates/weekly-12-18-scc2-sites-tab.png)

![Site Details drawer displaying Site info and contractor contact details](./images/new-releases-and-updates/weekly-12-18-site-drawer-info.png)

![Daily briefing report showing Snapshot summary tiles and open escalations](./images/new-releases-and-updates/weekly-12-18-daily-briefing-tiles.png)

#### 4. Pricing Contracts: Clearer Overlap Warnings & Editor Safeguards
- **Overlap Warning Clarity:** Overlapping pricing contract save/activate karne par ab exact message batata hai ke purane contract par kya hoga (kis date ko end hoga, deactivate hoga, ya shared contractors hatenge) — aur agar existing contract replace nahi ho sakta toh **save block** kar ke dates edit karne ka kehta hai.
- **Editor Field Cleanup Rules:** Row ka unit change karne par `Equipment` aur `Min Hours` clear ho jate hain (jab tak unit **`Per Hour`** na ho), aur `Materials` clear hotay hain (jab tak **`Per Item`** na ho). **`Per Hour`** par ja kar wapas aane par snow limit restore rehti hai, aur row duplicate karne par `Min Hours` & `Materials` copy hotay hain.

![Create Pricing Contract dialog showing explicit blocking overlap warning against an existing contract](./images/new-releases-and-updates/weekly-12-18-contract-overlap-warning.png)

#### 5. Invoices & Bills: Safer Emails & Deletes (`Accounting`)
- **PDF Failure & Confirmed-Delivery Rule:** Agar automatic PDF generate na ho toh email **send nahi hoti** aur document **`Sent` mark nahi hota** ("try again in a minute" message aata hai). Koi bhi invoice/bill email **sirf delivery confirm hone ke baad** **`Sent`** dikhti hai!
- **Per-Recipient Tracking & Limits:** Attachments wale invoice, bill, aur statement emails per recipient delivery & bounce (`Email Delivery Report`) track karte hain, aur attachment size / recipient limits cross karne par clear message dete hain.
- **Safer Deletes & Bulk Edits:** Agar delete nahi ho sakta toh reason dikhta hai aur dialog close ho jata hai (stuck nahi hota). Bulk Work Order / PO edits sirf unhi rows par update hotay hain jo actually save huin.

![Email Delivery Report displaying per-recipient Delivered status and Bounce Reason columns](./images/new-releases-and-updates/weekly-12-18-email-delivery-report.png)

#### 6. Forms Shared With Contractors & Worker Email Privacy
- **Contractor Team Default Sharing:** Contractor ko share kiya gaya form ab **default mein us contractor ki poori team** ko dikhta hai (contractor chahe toh specific log select kar sakta hai; `nobody` set karne par crews se hidden rehta hai). Site managers jo khud apna form bharrein unhein manager recipients ON hone par email milti hai.
- **Hide Worker Emails:** Vendors form reports, exports, aur submission views se apni team ke emails hide kar sakte hain: **`Account Settings > Miscellaneous > Hide worker email addresses on form reports`**.

![Form Builder Permissions panel showing Who can use this form and site attachment controls](./images/new-releases-and-updates/weekly-12-18-form-contractor-sharing.png)

#### 7. Client Portal & Unified Tables
- **Client Portal Live Map Fix:** Jis client-portal user par koi site assigned na ho use ab Live Map par poore portfolio ke bajaye **zero sites** dikhti hain (`main client login` ko sab dikhta hai, assigned users ko sirf apni sites).
- **`Setup Account` Site Picker & Gold Default:** User ki saved sites top par selected count aur **`Show selected only`** switch ke saath aati hain; **`Client View`** accounts mein bina level wali sites ko **Gold standard** default service level milta hai.
- **Unified Tables:** Tamam back-office tables par ek jaisi summary tiles, dropdown filters, saved views, row preview panel, aur `Sites` par Map view available hai.

---

### 3. System Actually Kaise Kaam Karta Hai (Safeguards & Behavioral Changes)

| Module | Old Risk / Behavior | New System Behavior (12/18 Update) |
| :--- | :--- | :--- |
| **`CRM > Employees`** | 1-by-1 login setup & ghost unsaved role display | Bulk **`Assign Role`** + pre-commit **`What will happen`** preview + instant card sync |
| **`Routes`** | Draft route could accidentally go live for crews | New routes start **inactive & unassigned** until **`Save & Activate`** + road drive times |
| **`SCC2` Weather** | Old/stale snow numbers could remain if feed paused | Paused weather feed **clears snow & forecast numbers** across desks/cards/reports |
| **`Pricing Contracts`** | Generic "voided" warning on overlapping contracts | Explicit date/contractor impact message or **hard save block** until dates adjusted |
| **`Invoices & Bills`** | Emails could appear `Sent` even if PDF failed or bounced | Auto-PDF fail aborts send; status turns **`Sent` only on confirmed delivery** |
| **Client Portal Map** | Unassigned portal user could see entire site portfolio | **Zero-site fail-closed rule** when no sites are assigned to a sub-user |

```mermaid
flowchart TD
    A["12/18 Platform Safeguards"] --> B["Employees: Bulk Assign Role -> Preview What Will Happen Before Commit"]
    A --> C["Routes: New Routes Stay Inactive Until Save & Activate + Reorder Drive Times"]
    A --> D["SCC2: Paused Weather Clears Stale Numbers + Separate Client/Vendor Levels"]
    A --> E["Pricing Contracts: Explicit Overlap Diff or Hard Block + Unit-Change Field Cleanup"]
    A --> F["Accounting Emails: PDF Fail Aborts + Marked Sent ONLY After Confirmed Delivery"]
    A --> G["Forms & Client Portal: Hide Worker Emails + Zero Assigned Sites = Empty Live Map"]
```

---

### 4. Practical Tips & Quick Takeaways
- **Accounting Follow-Up Confidence:** Ab **`Email Delivery Report`** mein per-recipient **`Delivered`** aur **`Bounce Reason`** zaroor check karein — ab koi invoice bina actual delivery ke **`Sent`** mark nahi hogi.
- **Contractor Forms Privacy Check:** Agar aap ke subcontractors clients ko reports bhejte waqt crew emails chhupana chahte hain toh **`Account Settings > Miscellaneous > Hide worker email addresses on form reports`** ON karwayein.
- **Zero-Site Client Portal Sub-Users Setup:** Kisi sub-user ke **`Setup Account`** par agar ghalti se koi site assign na hui toh use Live Map par blank screen dikhegi (security fail-closed improvement) — assign karne ke liye **`Show selected only`** switch use karein.

---

## 4. New Releases & Updates: Weekly Summary 12/11
**Source:** [New Releases & Updates: Weekly Summary 12/11](https://help.sitefotos.com/articles/new-release-weekly-summary-12-11)  
**Category:** New Releases and Updates | **Last Updated:** December 19, 2026 *(Summary Date: December 11, 2026)*

### 1. Quick Summary (Asaan Lafzon Mein)
December 4 ke baad se December 11 tak aane wali saari platform improvements is summary mein hain: **Automatic Payment Terms & Accounting tab**, **Unified Pricing + Automatic Fee Billing + \$0.00 Contract Pricing**, **Work Order Catalog Units**, **SCC2 Approval/Suggested Weather/Client Snow-Only Map**, **Site Phone Numbers + `Unassign Form(s)` + Locked Form Protection**, **Mobile Instant Account Lock-Out**, aur **Forms Report `Submission ID` + All-Row Export**.

*(Note: Is summary article mein website par koi image/screenshot mojood nahi hai.)*

---

### 2. Feature-by-Feature Release Breakdown (Urdglish)

#### 1. Payment Terms Auto-Fill & Sync
- **3-Level Precedence:** Invoices aur bills ab payment terms pehle **`Pricing Contract / Work Order`**, phir **`Client / Contractor`** profile, aur phir **`Account Default`** se khud bhar leti hain (note dikhta hai ke term kahan se aayi, aur aap change bhi kar sakte hain).
- **New `Payment Terms` Tab (`Account Settings > Accounting Settings > Payment Terms`):** Defaults (`Invoice`/`Bill`), custom terms, aur QuickBooks synced terms manage karein. Client aur contractor terms QuickBooks se sync ho kar invoice/bill ki due dates set karti hain.

#### 2. Pricing, Invoicing & Billing Overhaul
- **Unified Pricing Rules:** Invoices, Bills, Service History, aur Reports ab **ek hi pricing rules engine** par chalte hain — per-line tax, automatic monthly/seasonal fees, payment terms, aur **no double billing of visits**.
- **`Automatic fee billing` (`Account Settings > Accounting Settings`):** Default mein OFF rehta hai; ON karne par monthly/seasonal fees har installment date par review ke liye **unsent** invoices/bills banati hain.
- **Invoicing \$0 Services:** Har line par contract/WO/pay rate zaroori hai; **\$0** par service bill/invoice karne ke liye site ke pricing contract mein us Service Type ko **\$0.00** rate ke saath add karein.
- **Contract Site Service Level & Non-Snow Support:** Contract par site pick karne par us ka **snow service level** + direct site link dikhta hai. Monthly/seasonal pricing ab non-snow trades ke liye bhi kaam karti hai aur naye non-snow contracts ab ghalti se snow service pre-select nahi karte!

#### 3. Work Orders
- **Catalog Units Carry Over:** Resource Catalog se item work order mein add karne par us ka **unit** (`each`, `hour`, etc.) line par khud aa jata hai *(price tab tak blank rehti hai jab tak aap enter na karein)*. Parent/Child work orders workflow bhi release hua.

#### 4. Snow Command Center 2 (`Vendor Desk` + `Client View`)
- **Vendor Updates:** Escalations par **`Request approval`** (scope, authorization, NTE ke liye); **`Weather`** mein **`Suggested`** tab (active storms ke bahar snow detection); callouts mein **`Who has not answered`**; **`Reports`** mein 5 standard reports (`Daily briefing` se start).
- **Additional Contractor Contacts (`2nd` & `3rd`):** Contractor profiles mein 2nd aur 3rd contact (name, title, phone, email) add hote hain aur seedha desk ke Site Details panel mein dikhte hain.
- **Client Map Snow-Only Filter:** **100+ sites** wale client accounts ke SCC2 map par ab **sirf snow work** dikhta hai — same building ki non-snow services pins, legend counts, ya activity mein mix nahi hotin.

#### 5. Sites & Forms
- **Site Phone & `Service Level` Column:** Sites mein editable **phone number** field add hua (site page, bulk spreadsheet import, aur API mein), aur Sites table mein filterable **`Service Level`** column aaya.
- **`Unassign Form(s)` Bulk Action:** `Sites > Bulk Actions` mein ab `Assign Form(s)` ke saath **`Unassign Form(s)`** bhi hai (sirf selected sites par assigned forms list karta hai).
- **Locked Forms Stay Protected:** Subcontractors ab owner ki lock ki hui form disconnect nahi kar sakte (**`Disconnect`** button greyed out rehta hai tooltip explanation ke saath).

#### 6. Billing, Mobile App, Files & Reports
- **Billing (`\$3/site` & Free Upgrade):** Clear **\$3-per-site** pricing; free account card add kar ke self-upgrade kar sakta hai *(subscription inactive ho toh support contact prompt aata hai)*. **Free tier par archived sites upgrade ke baad bhi archived hi rehti hain.**
- **Mobile App Lock-Out & Company ID Sync:** Account mobile access lock hote hi **tamam signed-in users app se immediately log out** ho jate hain; invalid/changed/locked Company ID par ek consistent message aata hai aur **newly changed Company ID turant accept hoti hai** (refuse nahi hoti).
- **Files (10 MB) & `Forms Report` Export Rule:** File upload modal mein combined **10 MB** limit likhi aati hai (success par purani warning clear ho jati hai). **`Forms Report`** mein **bina kisi row ko tick kiye Export** dabane par *tamam* filter-matching rows export hoti hain *(rows tick karne par sirf checked rows export hoti hain)*. **`Submission ID`** column **`Form`** ke saath filterable aur clickable ho kar seedha form open karti hai.

---

### 3. System Actually Kaise Kaam Karta Hai (Behavior & Architecture Updates)

| Area | Mechanism / Rule | System Behavior |
| :--- | :--- | :--- |
| **Pricing & Accounting** | **Single Rules Engine + Zero Rate Gate** | Contract rules **no double billing** enforce karte hain; \$0 services bhi **\$0.00 contract row** ke bina invoice/bill nahi hotin |
| **Forms Ownership** | **Owner Lock Protection** | Owner ki lock ki hui forms par contractor side **`Disconnect` disabled** rehta hai |
| **Client SCC2 Map** | **Trade-Scoped Map Rendering** | Client view map non-snow data filter out kar ke pins aur legend counts purely snow work par calculate karta hai |
| **Mobile Security** | **Immediate Session Revocation** | Account mobile access lock hone par active mobile sessions turant expire/sign out ho jate hain; newly rotated Company ID immediately propagate hoti hai |
| **Reports Export** | **0-Selected = All Matching Export** | `Forms Report` par **no checkboxes ticked** -> full filtered dataset export; `>=1 ticked` -> sirf ticked rows export |

```mermaid
flowchart TD
    A["12/11 Platform Updates"] --> B["Accounting: Contract > Contact > Default Terms + $0.00 Contract Rate + Automatic Fee Billing"]
    A --> C["Work Orders & SCC2: Catalog Units Carry Over + Request Approval + Suggested Weather + Snow-Only Client Map"]
    A --> D["Sites & Forms: Phone Field + Service Level Column + Unassign Form(s) + Owner-Locked Forms Protected"]
    A --> E["Mobile & Billing: Immediate Lock Sign-Out + Instant New Company ID + Free-to-$3/Site Archived Preservation"]
    A --> F["Files & Reports: 10 MB Combined Upload + Submission ID Column + 0-Checked Exports All Rows"]
```

---

### 4. Practical Tips & Quick Takeaways
- **\$0 Inspections Invoice Karne Ke Liye:** Service History se drop hone ke bajaye pricing contract mein us service type par **\$0.00** rate daal dein.
- **`Forms Report` Poora Export Karna Ho Toh:** Koi bhi checkbox tick **mat** karein — direct Export button dabayein taake filter ke andar ki saari rows Excel mein aayein!
- **Company ID Change Ke Baad Crew Support:** Naya **`Company ID`** ab turant kaam karta hai; agar saari crews ek sath log out ho jayein aur login na ho sake toh check karein ke account mobile access locked toh nahi hua (Support se unlock karwayein).

---

## 5. New Release: Accounting Settings
**Source:** [New Release: Accounting Settings](https://help.sitefotos.com/articles/new-release-accounting-settings)  
**Category:** New Releases and Updates | **Last Updated:** December 19, 2026 *(Release: November 2026)*

### 1. Quick Summary (Asaan Lafzon Mein)
November 2026 ki update mein alag-alag tabs mein bikhri hui **Accounting Settings** ko ek unified jagah (`Settings > Accounting Settings`) par laaya gaya hai — 3 main tabs (**`Invoice Fields`**, **`Bill Fields`**, **`QuickBooks Settings`**) ke saath *(aur December 11 se **`Payment Terms`** aur **`Automatic fee billing`** bhi isi area mein shamil hain)*. Is release mein **QuickBooks field mapping**, **custom invoice numbers**, **Work Order numbers wali line descriptions**, aur **preview-matching PDFs** launch ki gayin.

> **Prerequisites:**
> - **Sirf main account holder** ko **`Settings`** ka access hota hai.
> - QuickBooks options ke liye **QuickBooks Online** connected hona chahiye (**`API Integrations > QuickBooks > Connect`**).

---

### 2. Step-by-Step Guide & Expanded Features (Urdglish)

#### 1. One Place for Accounting Settings
1. Top-right par apne **avatar** par click karein -> **`Settings`** -> **`ACCOUNTING SETTINGS`** tab open karein.
2. Yahan **3 core tabs** milti hain:
   - **`Invoice fields`:** Customer invoices par kya fields dikhein aur lines kaise QuickBooks ko map hon.
   - **`Bill fields`:** Contractor bills ke liye wahi controls.
   - **`QuickBooks Settings`:** Sitefotos data aur line descriptions QuickBooks mein kis format se jayein *(plus Dec 11 se `Payment Terms` & `Automatic fee billing`)*.

![Account Settings Accounting Settings tab showing Field Linking interface and Invoice fields, Bill fields, QuickBooks Settings subtabs](./images/new-releases-and-updates/accounting-settings-overview.png)

#### 2. Map Sitefotos Fields to QuickBooks (`Field Linking`)
- Har field (maslan `Customer`, `Invoice number`, `Invoice date`, `Due date`) ke liye choose karein ke **`SiteFotos field`** value bhejni hai, **`QuickBooks fills`** par chhorna hai, ya **`Off`** rakhna hai — taake har trade/work type se accounting team ko exact zaroori detail mile.
- Note from UI: Jab tak **`Save field links`** click nahi hota, naye changes live nahi hotay — aur save karne par `"applies to new exports only"`. Agar `QuickBooks fills` chunein aur QB khali chhor de toh export ke baad backfill/verify hota hai.

![Invoice fields mapping panel showing SiteFotos field, QuickBooks fills, Off selectors and Save field links button](./images/new-releases-and-updates/accounting-settings-invoice-fields.png)

#### 3. Custom Invoice Numbers
- Default sequence ke bajaye apni custom invoice numbering set aur QuickBooks mein send kar sakte hain. *(Screenshot detail: QuickBooks mein `"custom transaction numbers"` ON honi chahiye taake QuickBooks Sitefotos numbers accept kare.)*

#### 4. Better Line Descriptions (`Internal` & `External Work Order`)
- **`QuickBooks Settings`** tab mein **`Invoice Descriptions`** aur **`Bill Descriptions`** ke andar har line description mein ab **`Internal Work Order`** number, **`External Work Order`** number, ya dono (baqi fields jaise `Site Name`, `Date/Time`, `Description`, `Service ID`, `Event`, `Lo(in) - Hi(in)`, `Check-in`, `Check-out` ke saath) drag-and-drop kar ke order set kar sakte hain -> **`Save QuickBooks Settings`** dabayein.

![QuickBooks Settings tab showing Invoice Descriptions and Bill Descriptions chip selectors including Internal Work Order and External Work Order](./images/new-releases-and-updates/accounting-settings-quickbooks-descriptions.png)

#### 5. PDFs That Match the Preview
- Email ke zariye bheji jane wali **Invoice aur Bill PDFs** ab bilkul screen par dikhne wale preview jaisi generate hoti hain — jo aap screen par verify karte hain wahi client aur contractor ko receive hota hai.

---

### 3. System Actually Kaise Kaam Karta Hai (Under the Hood)

| Feature / Mechanism | System Behavior |
| :--- | :--- |
| **Account-Holder Exclusive Gate** | **`Settings > Accounting Settings`** sirf **main account holder** ke liye accessible hai (managers/sub-users ko `Settings` menu nahi dikhta). |
| **QuickBooks Tab Visibility Gate** | **`QuickBooks Settings`** tab tabhi appear hota hai jab **`API Integrations > QuickBooks`** connected ho (`Refresh from QuickBooks` se QBO schema sync rehta hai). |
| **New-Exports-Only Staged Field Links** | **`Field Linking`** (`SiteFotos field` / `QuickBooks fills` / `Off`) par save ki gayi changes **sirf future exports** par apply hoti hain (purane exported docs change nahi hotay). |
| **1:1 PDF Render Parity** | Invoice/Bill email PDFs aur on-screen preview ab unified rendering template use karti hain taake layout mismatch khatam ho. |

```mermaid
flowchart TD
    A["Main Account Holder Opens Settings > Accounting Settings"] --> B{"QuickBooks Connected in API Integrations?"}
    B -->|"Yes"| C["Invoice fields & Bill fields: Set SiteFotos field / QuickBooks fills / Off -> Save field links"]
    B -->|"No"| D["Connect QuickBooks Online First to Unlock QuickBooks Settings"]
    C --> E["QuickBooks Settings: Add & Reorder Line Descriptions (Internal/External WO, etc.) -> Save"]
    E --> F["Set Custom Invoice Numbering (Turn On Custom Txn Numbers in QBO)"]
    F --> G["Preview Invoice/Bill -> Emailed PDF Matches On-Screen Preview + New Exports Use Mapped Rules"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Season Start Checklist:** Season ki pehli billing run se pehle **`Invoice fields`** aur **`Bill fields`** set kar lein, phir bulk send karne se pehle **1 invoice aur 1 bill preview** zaroor check karein.
- **`QuickBooks Settings` tab nahi dikh raha?** **`API Integrations`** mein verify karein ke QuickBooks connected hai.
- **PDF preview se alag lag rahi hai?** Page refresh kar ke PDF dubara generate karein; agar phir bhi farq aaye toh exact **invoice/bill number** ke saath Support ko contact karein.

---

## 6. Update: Table and Map Views
**Source:** [Update: Table and Map Views](https://help.sitefotos.com/articles/update-table-and-map-views)  
**Category:** New Releases and Updates | **Last Updated:** December 13, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
Sitefotos ki tamam list pages (`Sites`, `Clients`, `Contractors`, `Pricing Contracts`, `Forms`, wagaira) ko naye unified look mein upgrade kar diya gaya hai — top par **Summary Tiles**, **Quick Filters** dropdowns, **Saved Views** tabs, cleaner toolbar, aur **`Sites`** par bilkul naya synchronized **Map View** + **Site Preview Drawer** shamil kiya gaya hai.

---

### 2. Feature Rollout & Guide (Urdglish)

#### 1. Summary Tiles Across All 6 Platform Areas
Pehle summary tiles sirf chand pages (`Accounting`, `Time Tracking`) par theen; ab har list page par zaroori counts top par dikhti hain (jaise `No contractor`, `Not compliant`, ya `contracts ending in the next 30 days`). Tile click karne se list filter hoti hai, **`Show all`** se clear hoti hai, aur **`Hide summary`** se collapse ho jati hai:

| Area | Pages Covered by Summary Tiles |
| :--- | :--- |
| **`Sites`** | `Sites`, `Site Leads`, `Site Observations` |
| **`CRM`** | `Clients`, `Contractors`, `Contractor Compliance`, `Employees`, `Companies`, `Activities` |
| **`Resources`** | `Resource Catalog`, `Service Types` |
| **`Pricing and work`** | `Pricing Contracts`, `Proposals`, `Service Requests`, `Routes`, `Forms` |
| **`Accounting`** | `Invoices`, `Bills` |
| **`Fleet`** | `Vehicles`, `Equipment`, `Assignments` |

![Updated Sites page displaying top Summary Tiles, Quick Filters bar, saved view tabs, and Table/Map toggle](./images/new-releases-and-updates/table-map-update-sites.jpg)

#### 2. `Quick filters`, `More filters` Aur `Saved views`
- **Quick Filters:** Zyada use hone wale filters table ke upar dropdown pills ke tor par milte hain (`Sites` par `Status`, `Client`, `Zone`, `Trade`, `State`, `Manager`, `Contractor`) — ek se zyada values select karein.
- **`More filters`:** Har column header ke neeche live search input box khol deta hai.
- **Saved Views:** **`+ View`** se rozana ke filter tabs save karein, **`Share with sub-users`** se team ke saath share karein — changes **auto-save** hoti hain.

#### 3. Unified Map View Aur Row Preview Panel (`Sites`)
- **`Table | Map` Switch:** `Sites` par `Map` view switch karein — wahi active summary tiles aur filters map par apply hotay hain. Markers ko **Status**, **Client**, **Zone**, ya **Manager** se color karein, site search karein, aur click kar ke zoom karein.
- **Zero-Navigation Preview Panel:** Table mein row ya Map par pin click karne se right side preview panel khulta hai (`Site Information`, `People`, `Work`) aur **`Open full record`** se edit mode khulta hai.
- **Consistent Toolbar (Top-Right):** Har table page ke top-right par 4 clean tools rehte hain: **`Clear Filters`**, **`Refresh Table`**, **`Manage Columns`**, aur **`Export to Excel`**.

![Sites table with Standley Lake Townhomes HOA preview panel open on the right showing Site Information, People, Work, and Open full record](./images/new-releases-and-updates/table-map-update-preview-panel.png)

---

### 3. System Actually Kaise Kaam Karta Hai (Unified UI Architecture)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **Platform-Wide Table Standardization** | Tamam **21 list pages** across 6 areas ek hi shared tile + quick filter + column filter + saved view + toolbar component render karte hain. |
| **Bi-Directional `Table` ↔ `Map` Filter Sync** | `Sites` par lagaya gaya har summary tile, quick filter, ya saved view **`Table`** aur **`Map`** switch karne par bina reset kiye synchronize rehta hai. |
| **Split Preview vs Edit Lifecycle** | Row click sirf lightweight read-only preview drawer open karta hai; full edit page load sirf **`Open full record`** par trigger hota hai. |

```mermaid
flowchart TD
    A["21 List Pages (6 Areas) Share Unified Table System"] --> B["Summary Tiles (Actionable Attention Counts + Hide summary)"]
    B --> C["Quick Filter Pills + More filters (Per-Column Search)"]
    C --> D["Auto-Saved Views (+ View, Shareable with Sub-Users)"]
    D --> E["Standard Toolbar: Clear Filters, Refresh Table, Manage Columns, Export to Excel"]
    D -->|"On Sites Page"| F["Toggle Table <-> Map View (Same Filters + Color by Status/Client/Zone/Manager)"]
    F --> G["Click Row or Pin -> Preview Drawer -> Open full record to Edit"]
```

---

### 4. Practical Tips & Quick Reference
- **Detailed Step-by-Step Guides:** Full usage aur troubleshooting ke liye **`Onboarding Guides`** ke **`Working with Tables: Summary Tiles, Filters and Saved Views`** (Item #39) aur **`Sites: Map View and Site Preview`** (Item #40) check karein.
- **Daily Audit Workflow:** Fleet, CRM Compliance, Pricing Contracts, ya Sites par subah sab se pehle warning/action summary tiles check kar ke quick gaps clear karein.

---

## 7. New Release: Weekly Summary 12/04
**Source:** [New Release: Weekly Summary 12/04](https://help.sitefotos.com/articles/new-release-weekly-summary-12-04)  
**Category:** New Releases and Updates | **Last Updated:** December 4, 2026

### 1. Quick Summary (Asaan Lafzon Mein)
November 30 se December 4, 2026 ke darmiyan launch hone wali tamaam badi updates is summary mein hain: **SCC2 Service-Level Snow Triggers**, **Forms (`Minimum Photos Required`, `Inspection` field, `Disable Upload From Gallery`)**, **`Site Observations` guide**, **Photos (`Source` filter + Full-Day Date Ranges)**, **Accounting/Time Tracking Summary Tiles & Saved Column Views**, **Self-Serve Samsara Integration**, **Parent/Child Work Orders rollout**, **Pricing Contract `Invalid site ID` guard**, aur critical bug fixes!

---

### 2. Feature & Bug-Fix Breakdown (Urdglish)

#### 1. Snow Command Center 2
- **Snow Triggers Follow Service Levels:** Har site ka snow trigger ab pricing contract ke bajaye us ke **snow service level** se aata hai (pehla band jahan koi service > 0 ho = trigger; `< 1"` deicing = **zero tolerance**).
- **Vendor Training (Phases 1–4):** Getting ready, reading the desk, running a storm, aur escalations/reports ke 4 step-by-step guides live ho gayin.

#### 2. Forms (`Form Builder`)
- **`Minimum Photos Required`:** **`Required`** photo field par minimum count set karein taake kam photos ke saath form submit na ho sake.
- **New `Inspection` Field:** Purane `Photomap Inspection` form type ki jagah naya `Inspection` field kisi bhi form mein lagayein — field issues seedha **`Site Observations`** mein jate hain.
- **`Disable Upload From Gallery`:** Crews phone gallery ki purani photos ke bajaye sirf live app camera use kar sakein.

![Form Builder photo field popover showing Required checked and Minimum Photos Required set to 1](./images/new-releases-and-updates/weekly-12-04-minimum-photos.jpg)

#### 3. Site Observations
- Nayi guide jo site map par observations review karne, priority set karne, aur un se work orders ya reports banane ka tareeqa dikhati hai.

![Site Observations view showing map with trade icon pins and photo cards below](./images/new-releases-and-updates/weekly-12-04-site-observations.jpg)

#### 4. Photos (`Source` Filter & Full-Day Date Ranges)
- **`Source` Filter:** **`Photos`** par **`Web uploads`**, **`API uploads`**, **`Gallery uploads`**, aur **`App camera`** alag filter karein aur viewer mein source badge dekhein.
- **Full-Day Date Ranges:** Photo date picker ab default mein poore din (midnight se aakhri din ke end tak) cover karta hai — agar aap khud specific times pick karein toh woh barkarar rehti hain.

#### 5. Accounting, Time Tracking & Saved Views
- **Shared Summary Tiles:** **`Invoices`**, **`Bills`**, aur **`Time Tracking`** par ab ek hi summary tiles + **full exact amounts** milti hain (e.g., `Overdue` + `Not Sent` combine karein).
- **Better Time Tracking Filters:** Detail filters ab grouped **`OR`** conditions, whole-day date matches, aur last month/quarter/year presets accurately chalate hain.
- **Saved Views Column & Version Safety:** Saved table views ab visible columns aur un ka order remember rakhti hain — aur **koi purana save ab naye save ko overwrite nahi kar sakta**.

![Invoices page showing Payment, Delivery and Export summary tiles with Overdue and Not Sent selected](./images/new-releases-and-updates/weekly-12-04-invoices-tiles.jpg)

#### 6. Integrations, Work Orders, Pricing Contracts & Core Fixes
- **Connect Samsara Yourself:** Edit permissions wale users **`API Integrations`** se khud **Samsara** connect aur disconnect kar sakte hain.
- **Parent & Child Work Orders:** Work order creation rights wale har vendor account par roll out kar diya gaya.
- **Pricing Contracts (`Id` & Site Ownership Check):** `Id` column ab real **API contract ID** dikhata hai, aur contract sirf aap ke account ki listed sites par ban sakta hai — doosri sites par **`"Invalid site ID"`** error aata hai aur kuch save nahi hota.
- **Key Bug Fixes:**
  - **`Service History`:** Back-to-back bulk approve ya lock ab **0% par stuck nahi hota**, aur **emoji / special characters** wali search kaam karti hai.
  - **`Work Orders`:** **`Ingestion Rules`** ab blank panel ke bajaye apni table load karti hain.
  - **`Service types`:** Service type names ab sirf **apne trade ke andar unique** hone chahiye — matlab do alag trades ab same service name use kar sakte hain!

---

### 3. System Actually Kaise Kaam Karta Hai (Engineering & Reliability Fixes)

| Area | Improvement / Fix | System Behavior |
| :--- | :--- | :--- |
| **Table Views Concurrency** | **Stale-Overwrite Protection** | Saved column layout + order persist hote hain, aur backend **older save ko newer view state overwrite karne se rokta hai** |
| **Pricing Contracts** | **Strict Site-Scope Validation & API ID** | Account ke bahar ki site par contract save fail-closed hokar **`"Invalid site ID"`** return karta hai; `Id` column real API ID expose karta hai |
| **Resource Catalog / Service Types** | **Trade-Scoped Uniqueness Key** | Uniqueness `(Trade, Service Name)` par check hoti hai — alag trades ab identical names rakh sakte hain |
| **Photos / Time Tracking Date Picker** | **Whole-Day Bounds (`00:00` – `23:59`)** | Manual times na dein toh date picker automatically poore din ki midnight-to-end range query karta hai |
| **Service History Bulk Queue** | **Sequential Batch Lock/Approve Fix** | Consecutive bulk approve/lock jobs bina `0%` hang hue complete hoti hain aur search emojis/special chars handle karti hai |

```mermaid
flowchart TD
    A["12/04 Platform Improvements"] --> B["SCC2: Triggers Follow Service Levels (< 1 in Deicing = Zero Tolerance)"]
    A --> C["Forms & Observations: Required -> Min Photos | Inspection -> Site Observations | Disable Gallery"]
    A --> D["Photos & Time Tracking: Source Filter + Whole-Day Date Bounds + Grouped OR Filters"]
    A --> E["Saved Views & Contracts: Columns/Order Saved (No Stale Overwrite) + API Contract ID & Invalid site ID Guard"]
    A --> F["Work Orders, Integrations & Core Fixes: Self-Serve Samsara + Parent/Child WOs + Trade-Scoped Names + No 0% Bulk Hang"]
```

---

### 4. Practical Tips & Quick Takeaways
- **Snow Triggers Verify Karein:** Storm se pehle **`Sites`** par service levels check karein kyunke triggers ab pricing contract ke bajaye **`Snow service level`** se chalte hain.
- **Alag Trades Mein Same Service Name:** Ab aap e.g., Landscaping aur Snow Removal dono trades ke neeche identical service type name safely rakh sakte hain.
- **Service History Bulk Approve/Lock:** Agar pehle back-to-back runs `0%` par atak jati theen, woh fix ho chuka hai — bina page refresh kiye lagataar batches chalayein.

---

## 8. New Release: Contractor Compliance Map View
**Source:** [New Release: Contractor Compliance Map View](https://help.sitefotos.com/articles/contractor-compliance-map-view)  
**Category:** New Releases and Updates | **Last Updated:** November 6, 2026 *(Release: November 2026)*

### 1. Quick Summary (Asaan Lafzon Mein)
**`CRM > Contractor Compliance > Map View`** ab sirf dekhne wala visual map nahi balke ek complete **planning aur bulk-assignment tool** ban chuka hai. Aap ek hi map par **Sites** aur **Contractors** dono dekh sakte hain, dono layers ko alag-alag filter kar sakte hain, map par shape/area draw kar ke andar aane wali sites select kar sakte hain, aur wahin se **`Bulk Actions`** ya detail profiles open kar sakte hain.

> **Prerequisites:**
> - Contractors **`CRM > Contractors`** mein add hon aur un ke compliance documents **`Contractor Compliance`** mein uploaded hon.
> - Sites par accurate **addresses aur geofences** set hon taake woh map par sahi jagah plot hon.

---

### 2. Step-by-Step Guide & Features (Urdglish)

#### 1. Sites Aur Contractors Ek Hi Map Par (`CRM > Contractor Compliance > Map View`)
Left menu mein **`CRM > Contractor Compliance`** kholein aur **`Map View`** tab par jayein (`Contractors` aur `Sites` dono layer toggles top-left par hain):

| Layer | Label / Color | Kya Matlab Hai |
| :--- | :--- | :--- |
| **Contractors (Shield)** | **Green (`Compliant`)** | Documents & compliance valid hain |
| **Contractors (Shield)** | **Red (`Not Compliant`)** | Compliance missing ya expired hai |
| **Sites (Pin)** | **`Compliant` (Green)** | Site par **sirf compliant** contractors assigned hain |
| **Sites (Pin)** | **`Partially Compliant` (Orange/Amber)** | Compliant + Not Compliant dono mix assigned hain |
| **Sites (Pin)** | **`Not Compliant` (Red)** | Site par **sirf not compliant** contractors assigned hain |
| **Sites (Pin)** | **`No Contractor` (Dark/Black)** | Site par abhi koi contractor assigned nahi hai |

![Contractor Compliance Map View displaying color-coded contractor shields and site pins with legend summary card](./images/new-releases-and-updates/compliance-map-overview.png)

![Site detail side panel open on Map View showing Assigned Contractors and Site Details](./images/new-releases-and-updates/compliance-map-site-panel.png)

#### 2. Independent Filters for Both Layers (`Contractor Filters` & `Site Filters`)
- Map ke upar **`Contractor Filters`** aur **`Site Filters`** use kar ke dono layers alag filter karein — maslan map par **sirf Compliant contractors** aur **`No Contractor` sites** dikhayein taake qareebi contractors ko asani se open sites mil sakein.

#### 3. Map Par Area Draw Kar Ke Select Karna (`Select area`)
1. Top-right par **`Select area`** dropdown kholein aur shape chunein: **`Rectangle`**, **`Draw any shape`**, ya **`Polygon — click point by point`**.
2. Freehand **`Draw any shape`** use karte waqt **mouse button dabaye rakhein jab tak area poora draw na ho jaye** (`continue holding the mouse button until you finish drawing the area`).
3. Area ke andar aane wali saari sites aur contractors neeche split results bar (`Area selection`) mein aa jayengi.

![Rectangular area selection drawn over Chicago on Compliance Map showing 22 contractors and 52 sites below](./images/new-releases-and-updates/compliance-map-area-select.png)

#### 4. Results List Actions & Detail Drawers
- Area select karne ke baad **Sites** ke liye **`Bulk Actions`** khol sakte hain *(wahi Bulk Actions dialog jo `Sites` page par hota hai — managers, clients, ya contractors bulk assign karne ke liye)*.
- Neeche results list mein kisi bhi row par click kar ke us contractor ya site ki detail slide-over panel kholein (jahan se **W-9 / Insurance Documents**, **Expiry dates**, **Document History**, **Active Pricing Contracts**, aur **Site Assignments** review ya edit ki ja sakti hain).

![Contractor profile drawer displaying Active W-9 and insurance coverage expirations alongside site assignments](./images/new-releases-and-updates/compliance-map-contractor-profile.png)

---

### 3. System Actually Kaise Kaam Karta Hai (Compliance Aggregation Rules)

| Mechanism / Rule | System Behavior |
| :--- | :--- |
| **Site Compliance Rollup Logic** | Site pin ka color assigned contractors ke aggregate par compute hota hai: **0 assigned** = `No Contractor`; **100% compliant** = `Compliant`; **mix** = `Partially Compliant`; **0% compliant** = `Not Compliant`. |
| **Spatial Area Selection + Dual Tabs** | **`Select area`** geometry (`Rectangle`, `Draw any shape`, `Polygon`) coordinates ke zariye ek hi selection mein matching **`Contractors`** aur **`Sites`** tables fill karta hai. |
| **Address & Inactive Visibility Gate** | Map par sirf valid addresses wali entries plot hoti hain (legend footer count e.g. `907 plotted, 7 no address` batata hai); `Inactive` contractors tab tak nahi dikhte jab tak filter allow na kare. |
| **Settings Anchor** | Compliance rules aur required documents **`Settings > Contractor Compliance`** se drive hotay hain. |

```mermaid
flowchart TD
    A["CRM > Contractor Compliance > Map View"] --> B["Toggle Layers (Contractors + Sites) & Apply Independent Filters"]
    B --> C{"Pin Compliance Evaluation"}
    C -->|"No Contractors"| D["No Contractor Pin"]
    C -->|"All Assigned Compliant"| E["Green Compliant Site Pin"]
    C -->|"Mix Compliant + Non-Compliant"| F["Amber Partially Compliant Pin"]
    C -->|"All Assigned Non-Compliant"| G["Red Not Compliant Pin"]
    B --> H["Click Select area (Rectangle / Draw any shape / Polygon) & Hold Mouse Until Complete"]
    H --> I["Bottom Dual Table: Contractors & Sites Inside Area"]
    I -->|"Bulk Assign"| J["Bulk Actions on Selected Sites"]
    I -->|"Row Click"| K["Detail Drawer (Docs, W-9, Insurance, Assignments)"]
```

---

### 4. Practical Tips & Quick Troubleshooting
- **Pro-Tip (Assign Workflow):** Pehle **`Contractor Filters`** se **`Compliant`** contractors filter karein, phir un ke aas-paas ki open (`No Contractor`) sites par **`Select area`** draw kar ke assign karein.
- **`Settings > Contractor Compliance` Check Rakhein:** Accurate green/red compliance labels ke liye Compliance Settings updated rakhein.
- **Site Map Par Nahi Dikh Rahi?** **`Sites`** page par ja kar site ka address aur geofence verify karein (galat address wale pins galat jagah ja kar area selection se miss ho sakte hain).
- **Contractor Map Par Nahi Dikh Raha?** **`Contractor Filters`** check karein aur dekhein kahin woh contractor **`Inactive`** toh set nahi hai (aur us par address dala hua hai ya nahi).
