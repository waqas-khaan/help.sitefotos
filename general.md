# Module: General

> **Category URL:** https://help.sitefotos.com/categories/general  
> **Guide Language:** Urdglish (Roman Urdu + English)

## Items Index
1. [Work Order Statuses and Scheduled Dates](#1-work-order-statuses-and-scheduled-dates)
2. [Form Builder Field Types Explained](#2-form-builder-field-types-explained)
3. [Form Emails Aren't Reaching a Shared Mailbox](#3-form-emails-arent-reaching-a-shared-mailbox)
4. [Sites FAQ](#4-sites-faq)
5. [Snow Command Center FAQ](#5-snow-command-center-faq)
6. [Why Hasn't My Storm Started?](#6-why-hasnt-my-storm-started)
7. [Forms FAQ](#7-forms-faq)
8. [Reports: Forms Report Updates](#8-reports-forms-report-updates)
9. [Snow Command Center 2: Site Drawer](#9-snow-command-center-2-site-drawer)
10. [How to Link an Existing Contractor Account](#10-how-to-link-an-existing-contractor-account)
11. [Signing Into the Sitefotos Website and Resetting Your Password](#11-signing-into-the-sitefotos-website-and-resetting-your-password)
12. [I Can't Create an Invoice or Bill for a \$0 Service](#12-i-cant-create-an-invoice-or-bill-for-a-0-service)
13. [Snow Command Center2: Snow Triggers Now Follow Service Levels](#13-snow-command-center2-snow-triggers-now-follow-service-levels)
14. [New Release: Resource Catalog, Estimates & Proposal Builder](#14-new-release-resource-catalog-estimates-and-proposal-builder)
15. [Service History Statuses Explained](#15-service-history-statuses-explained)
16. [Sites: Assign Clients and Managers in Bulk](#16-sites-assign-clients-and-managers-in-bulk)
17. [How to Contact Support and Track your Requests](#17-how-to-contact-support-and-track-your-requests)
18. [Backoffice Page Looks Wrong or Data Seems Missing](#18-backoffice-page-looks-wrong-or-data-seems-missing)
19. [Form Report Links you Receive by Email](#19-form-report-links-you-receive-by-email)
20. [Why a Contractor is Missing Work Orders](#20-why-a-contractor-is-missing-work-orders)
21. [I Can't Add a User Because the Email Is Already in Use](#21-i-cant-add-a-user-because-the-email-is-already-in-use)

---

## 1. Work Order Statuses and Scheduled Dates

- **Article URL:** https://help.sitefotos.com/articles/work-order-statuses
- **Last Updated:** December 19, 2026

### Quick Summary (Asaan Lafzon Mein)
Sitefotos mein har Work Order **6 statuses** mein se guzarta hai. Is mein zyada tar transitions **automatic** hoti hain — yaani aapka **Scheduled Date** aur field mein **contractor ki activity** decide karti hai ke status kab aur kaise change hoga. Aapko har waqt manually status change karne ki zaroorat nahi parti.

---

### 1. The Six Statuses (6 Statuses Aur Unka Matlab)

| Status | Asaan Matlab (Urdglish) | App Visibility / Form State |
| :--- | :--- | :--- |
| **Scheduled** | Work order future ki kisi date ke liye scheduled hai. | Form **inactive** hota hai; assigned contractor ko yeh app mein **nazar nahi aata**. |
| **Open** | Work order live hai. Ya toh scheduled date aa gayi hai, ya aaj ki/purani date par create hua hai. | Form **active** hota hai; assigned contractor ko app mein **nazar aata hai**. |
| **Paused** | Mostly external work orders (jaise **ServiceChannel** ya **FMPilot**) ke liye use hota hai jinhein open rakhna zaroori ho aur sirf month ya billing period ke end par close karna ho. | Open/hold state mein rehta hai billing cycle ke end tak. |
| **In Progress** | Field mein kaam shuru ho chuka hai. (**Parent work order** ke case mein iska matlab hai ke kam az kam 1 child complete ho chuka hai jabke baaki abhi open hain.) | Active work chal raha hai. |
| **Completed** | Kaam mukammal ho gaya hai. | Work order **close** ho jata hai. |
| **Cancelled** | Kaam cancel (call off) kar diya gaya hai. | Work order **close** ho jata hai. |

---

### 2. How the System Actually Works (System Behind the Scenes Kaise Kaam Karta Hai)

#### A. Lifecycle Flow Diagram
```mermaid
flowchart LR
    C["Work Order Created"] -->|"Scheduled Date is Future"| S["Scheduled (Form Inactive, Hidden in App)"]
    C -->|"Scheduled Date is Today or Past"| O["Open (Form Active, Visible in App)"]
    S -->|"Scheduled Day Arrives (Auto)"| O
    O -->|"Contractor Starts Job (Field)"| IP["In Progress"]
    IP -->|"Form Submitted (Close on Submission = Yes)"| COMP["Completed (Closed)"]
    IP -->|"Form Submitted (Multi-visit Job)"| MV["Stays Open Across Submissions"]
    O -->|"Manual / API Action"| COMP
    O -->|"Manual / API Action"| CANC["Cancelled (Closed)"]
    S -->|"Manual / API Action"| CANC
    IP -->|"Manual / API Action"| CANC
```

#### B. System Logic & Rules (Step-by-Step)

1. **Creation Par Status Kaise Decide Hota Hai (Auto-Derivation):**
   - Jab aap naya work order banate hain, toh aap khud status de sakte hain **ya sirf Scheduled Date daal dein** — Sitefotos khud status derive kar lega:
     - **Aaj ki date ya guzri hui (past) date** → System isay **`Open`** se start karta hai.
     - **Aane wali (future) date** → System isay **`Scheduled`** se start karta hai.

2. **Scheduled Date Driven Visibility Gate (App Mein Kab Dikhega?):**
   - Jab tak work order `Scheduled` hota hai, system uska **form inactive** rakhta hai. Is wajah se contractor ko mobile app mein future ke jobs show nahi hote.
   - **Fayda:** Aap hafton ya dinon pehle saare jobs system mein load kar sakte hain — field team ko sirf **usi din** ka kaam dikhega jis din woh scheduled hai.
   - Jaise hi scheduled din aata hai, Sitefotos **automatically** usay `Scheduled` se **`Open`** mein flip karta hai aur uska **form activate** kar deta hai.

3. **Field Activity Se Status Movement (Mobile App → System):**
   - Jab contractor field mein job start karta hai → System status ko **`In Progress`** kar deta hai.
   - Jab contractor completed form submit karta hai:
     - Agar work order **"close on submission"** par set hai → Submit hote hi status **`Completed`** ho jata hai aur work order close ho jata hai.
     - Agar yeh **multi-visit job** hai (yaani close on submission par nahi hai) → Ek se zyada form submissions ke bawajood work order **open** rehta hai taake agli visits bhi isi par log ho sakein.

4. **Creation Ke Baad Aap Kya Change Kar Sakte Hain (Manual & API Control):**
   - Creation ke baad aap (ya aapka system integration) directly sirf **2 statuses** set kar sakte hain:
     1. **`Completed`**
     2. **`Cancelled`**
   - Baaki sab transitions system aur field activity khud handle karti hai.
   - **API Rule:** Agar aap Sitefotos API ke zariye work orders push karte hain toh bilkul yahi rules apply hote hain — API se bhi sirf `Completed` aur `Cancelled` set ho sakte hain, aur future `Scheduled Date` wala job scheduled din tak field se hidden rehta hai.

5. **Expiry Date, Recurring Schedules aur NTEs:**
   - **Expiry Date:** Agar aap chahte hain ke agar job waqt par complete na ho toh lapse (expire) ho jaye, toh us par **Expiry Date** set karein.
   - **Recurring Schedules:** Bar-bar repeat hone wale kaam ke liye path par jayein:  
     `Workorders > settings > Schedules`
     - System har matching din ke liye pehle se ek work order create kar deta hai **`Scheduled`** status ke saath.
     - Har work order apni scheduled date par app mein appear hota hai aur tab tak wahan rehta hai jab tak woh **`Completed`** na ho jaye, ya uski **`Expiry Date`** (agar set ki gayi ho) na aa jaye.
   - **NTEs:** Har work order ki cost/price ko cap aur price karne ke liye NTEs use hoti hain (details *Work Order Schedules and NTEs* article mein hoti hain).

6. **Parent aur Child Work Orders Kaise Sync Hote Hain:**
   - Har **child work order** apni alag status lifecycle follow karta hai (`Scheduled` → `Open` → `In Progress` → `Completed`).
   - **Parent work order** tab tak open rehta hai jab tak **har ek child** complete na ho jaye.
   - Jaise hi kam az kam **1 child `Completed`** hota hai aur baaki abhi open hote hain, **Parent** ka status **`In Progress`** dikhne lagta hai (details *Parent and Child Work Orders* article mein hoti hain).

7. **External Integrations (`Paused` Status):**
   - **ServiceChannel** ya **FMPilot** jaise external platforms se aane wale work orders ko aksar month-end ya billing cycle khatam hone tak open rakhna parta hai. Aise cases mein **`Paused`** status use hota hai.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Agar kisi contractor ko uska work order app mein nazar nahi aa raha, toh sab se pehle check karein ke kahin uski **Scheduled Date future ki** toh nahi (kyunki `Scheduled` status mein form inactive aur job hidden hota hai).
- Advance planning ke liye bina tension future dates daal kar jobs load karein; field team confuse nahi hogi.
- Multi-visit kaam ke liye confirm karein ke work order **close on submission** par set na ho, warna pehli visit ki submission par hi close ho jayega.

---

## 2. Form Builder Field Types Explained

- **Article URL:** https://help.sitefotos.com/articles/form-builder-field-types
- **Last Updated:** December 19, 2026

### Quick Summary (Asaan Lafzon Mein)
Form Builder mein aap left side ki **field palette** se fields drag karke beech mein mojood **phone preview** mein drop karte hain (aur right panel se Form Name, Form Type, Permissions, Compliance aur Email Recipients configure karte hain).  
Yeh article batata hai ke har field kis kaam aati hai aur **actually system ke peeche kaunsa data kahan flow hota hai** (jaise Service History, Pricing, Site Observations, ya Work Orders).

![Form Builder with the field palette on the left and a phone preview of the form](./images/general/form-builder-palette-preview.png)
*Drag any field from the palette into the phone preview.*

---

### 1. Field Groups Aur Unka Matlab (Urdglish Guide)

#### A. Answer Fields (Jawab Collect Karne Ke Liye)
| Field | Asaan Matlab (Urdglish) | System Behaviour |
| :--- | :--- | :--- |
| **Text** | Chhote/short answers ke liye (e.g., gate code, name). | Plain short text input. |
| **Paragraph** | Lambe notes aur observations likhne ke liye. | Multi-line text input. |
| **Number** | Sirf numbers accept karta hai. | Input validation: sirf numeric values allow karta hai. |
| **Email** | Sirf valid email format accept karta hai. | Input validation: sirf email address allow karta hai. |
| **URL** | Form ke upar ek clickable link show karta hai. | User tap karke link open kar sakta hai. |
| **Date** | User se sirf date pick karwata hai. | **Auto setting:** On karne par current date khud fill ho jati hai aur field **grey out** (locked) ho jati hai. |
| **Date/Time** | Date aur time dono pick karwata hai. | **Auto setting:** On karne par current date/time khud fill hota hai aur field **grey out** (locked) ho jati hai. |

---

#### B. Choice Fields (Options Select Karne Ke Liye)
| Field | Kab Use Karein? | System Feature / Rule |
| :--- | :--- | :--- |
| **Radio** | Jab **2 ya 3 mutually exclusive** options hon (yaani sirf 1 select ho sake, jaise Yes/No). | **Segment setting** se isay segment bar ki shape mein dikhaya ja sakta hai. |
| **Checkboxes** | Jab user thori choices mein se **ek se zyada** select kar sake. | Multi-select checkboxes. |
| **Select** | Jab **3 ya 4 se zyada** choices hon toh `Radio` ki bajaye yeh dropdown use karein. | Single-choice dropdown. |
| **Select Multiple** | Jab taqreeban **5 se zyada** choices hon aur multiple selection chahiye toh `Checkboxes` ki bajaye yeh use karein. | Multi-choice dropdown/list. |
| **Score** | Kisi cheez ka score record karne ke liye. | Numeric/score value store karta hai. |

> **Conditional Logic:** `Radio`, `Checkboxes`, aur `Select` teeno **conditional questions** chala sakte hain — yaani aise follow-up fields jo form mein **sirf tab appear honge** jab user koi specific answer select kare.

---

#### C. Structure and Guidance (Form Ko Organize Aur Guide Karne Ke Liye)
- **Header:** Kisi section ko title dene ke liye (koi input nahi leta).
- **Label:** Static instructions dikhane ke liye (koi input nahi leta).
- **Panel:** Related fields ko ek group mein band karta hai.
  - **Required Panel:** Agar panel required set ho, toh user ko uske andar **kam az kam ek field** lazmi fill karni parti hai.
  - **Repeatable Panel:** Jaise room-by-room inspection mein user har room ke liye poora panel **duplicate** kar sakta hai.
- **Site Info:** Form fill karne wale ko site ke **Notes**, **Operating Hours**, aur **Maps** (tabs ke zariye) dikhata hai.
  - **System Rule:** Yeh field form mein **sirf tab appear hota hai** jab site ke detail page par woh information pehle se mojood ho.

---

#### D. Proof From the Field (Field Se Saboot Lene Ke Liye)
- **Photo:** Sitefotos camera open karta hai aur khinchi gayi photos ko form ke **usi exact section** ke saath attach karta hai.
- **Signature:** User ya client se signature collect karta hai.
- **Sketch:** Haath se banaya gaya sketch (hand-drawn sketch) collect karta hai.
- **Weather:** **Jis waqt form submit hota hai**, system automatically us moment ka weather record kar leta hai.

---

#### E. Operations Fields (Services, Materials, Crew & Inspections)
Yeh fields sab se zyada important hain kyunki yeh seedha operations, reporting aur billing se judi hoti hain:

| Field | Kya Karta Hai? | System Data Flow / Rule |
| :--- | :--- | :--- |
| **Service** | Site par ki gayi service log karta hai. | Options aapke **Resource Catalog** (`Resources > Resource Catalog`) se aati hain. **Yahi fields Service History aur pricing ko feed karte hain.** |
| **Material / Multiple Materials** | Use hone wale materials log karte hain. | Yeh bhi **Resource Catalog** se aate hain. `Multiple Materials` ek field mein kai materials cover karne deta hai aur user on-the-fly entries add kar sakta hai. |
| **New Issue** | Photo aur notes ke saath site issue record karta hai. | Issues record karne ke liye text field ki bajaye hamesha `New Issue` use karein. |
| **Crew** | Crew lead ko crew members select karne deta hai. | Related crew panel record karta hai ke **kis ne kaunsi service aur kab** perform ki. |
| **Crew Lead** | Ek banda poori crew ke liye report karta hai. | Har crew member (`Employee`) ke liye ek block add karta hai jis mein us employee ki ki hui services aur materials log hote hain. |
| **Inspection** | Ek **photomap** create karta hai. | Crews jo kuch iske zariye submit karti hain woh **Site Observations** mein show hota hai. |

---

#### F. Workorder Systems (Form Ko Work Order System Se Jorna)
- **Workorder Systems** group mein woh fields hoti hain jo ek form ko kisi work order system se connect karti hain.
- **`Sitefotos` field:** Form ko **Sitefotos work order template** mein convert kar deti hai (jaise screenshot mein orange highlight hai aur mobile preview mein `Sitefotos` section ke andar `* Before Photo` aur `* After Photo` show ho rahe hain).

![Form Builder with the Sitefotos field under Workorder Systems added to a form](./images/general/form-builder-workorder-systems.png)

---

### 2. How the System Actually Works (Behind the Scenes Logic)

```mermaid
flowchart TD
    F["Form Builder Fields"] -->|"Generic Checkboxes / Text"| ANS["Sirf Form Answer (No Billing / Service History)"]
    F -->|"Service Field (Checkbox or People/Hours)"| SH["Service History + Pricing"]
    F -->|"Material inside Service (Conditional Tool)"| MU["Service History -> Material Unit Column (Tracking Only)"]
    RC["Resource Catalog (Resources > Resource Catalog)"] -->|"Billed Material Setup as Service"| SH
    F -->|"Inspection Field"| SO["Site Observations (Photomap)"]
    F -->|"Workorder Systems -> Sitefotos"| WOT["Sitefotos Work Order Template"]
    F -->|"Workorder Systems -> ServiceChannel / FMPilot"| EXT["External Work Order Template (When Connected)"]
```

1. **Generic Checkboxes vs Service / Material Fields (Sab Se Badi Galti Se Bachein):**
   - Services ke liye hamesha **`Service`** field aur materials ke liye hamesha **`Material`** field use karein — kabhi generic **`Checkboxes`** use na karein.
   - **Kyun?** System architecture mein **sirf dedicated `Service` aur `Material` fields** hi **Service History, reporting, aur pricing** mein flow karte hain. Agar aap generic Checkbox lagayenge toh woh sirf ek sada form answer banke reh jayega aur billing/history mein nahi jayega.

2. **Service Field Ki 2 Types (Checkbox vs People/Hours):**
   - Form Builder mein kisi `Service` field par click karke aap uski **Service type** set karte hain:
     - **`Checkbox`:** Crew kaam mukammal hone par sirf tick karti hai.
     - **`People/Hours`:** Crew logo ki tadad (`people`) aur ghante (`hours`) enter karti hai — yeh **hourly pricing** calculate karne ke liye use hota hai.

3. **Tracked Material vs Billed Material System Logic:**
   - **Agar material sirf track karna hai (bill nahi karna):** Usay `Service` field ke **andar** rakhein — `Service` field ke **conditional tool** se `Material` field add karein. Iski quantity **Service History** ke **`Material Unit`** column mein dikhti hai.
   - **Agar material ke paise charge (bill) karne hain:** Usay **Resource Catalog** mein **service** ke taur par setup karein (taake woh pricing/billing engine mein jaye).

4. **Workorder Template Ki Pehchan (`Sitefotos` Field Rule):**
   - Aap form ka naam kuch bhi rakh lein, us se work order template nahi banta.
   - **Sirf wahi forms Sitefotos work orders create kar sakte hain jin mein `Workorder Systems > Sitefotos` field drag karke daali gayi ho.**
   - Agar aapka account **ServiceChannel** ya **FMPilot** jaise external systems se connected ho, toh unki fields bhi `Workorder Systems` mein khud aa jati hain taake unka template banaya ja sake.

5. **Form Auto-Fill, Dynamic Visibility aur Permissions:**
   - **`Date` / `Date/Time` (`auto`):** `auto` setting on hone par current value khud fill ho jati hai aur field grey out (locked) ho jati hai.
   - **`Weather`:** Submit button dabte hi us waqt ka weather capture hota hai.
   - **`Site Info`:** Dynamic check — agar site ke detail page par notes/hours/maps hain tabhi form mein dikhega, warna hide rahega.
   - **Permissions Override Rule:** Form settings mein **`Who can use this form`** ko **`Everyone`** par set karna aapke select kiye hue kisi bhi specific users ko **override** kar deta hai.

---

### 3. Practical Tips (Kaam Ki Baatein)
- **Catalog First:** Services aur Materials ko form mein drag karne se pehle `Resources > Resource Catalog` mein setup karein.
- **Work Order Form Banate Waqt:** Agar form se Sitefotos work order banana hai toh `Workorder Systems` mein se **`Sitefotos`** field add karna na bhoolein.
- **Room-by-Room Inspections:** Har room ke liye alag fields copy-paste karne ki bajaye ek **Repeatable Panel** bana dein.
- **Issues Reporting:** Field team se issues report karwane ke liye `Paragraph` ya `Text` ki jagah **`New Issue`** field lagayein taake photo aur notes proper issue record ke taur par save hon.

---

## 3. Form Emails Aren't Reaching a Shared Mailbox

- **Article URL:** https://help.sitefotos.com/articles/form-emails-not-reaching-shared-mailbox
- **Last Updated:** December 19, 2026 (Article note: December 18, 2026)

### Quick Summary (Asaan Lafzon Mein)
Agar kuch form emails kisi **shared ya group mailbox** (jaise Outlook shared mailbox) par pahunch rahe hain aur kuch nahi pahunch rahe — jabke individual logon ke emails theek aa rahe hain — toh yeh masla taqreeban hamesha **receiving email server** ki taraf se hota hai (Sitefotos ki taraf se nahi). Sitefotos ka **Email Delivery Report** aapko exact wajah bata deta hai.

![Email Delivery Report with the Status and Bounce Reason columns](./images/general/email-delivery-report.png)

---

### 1. Before You Start & Step-by-Step Guide (Urdglish)

**Zaroori Cheezein:**
- Aapke paas **Reports** ka access ho.
- Aapko pata ho ke kaunsa **form** aur kaunsa **mailbox address** affected hai.

**Steps:**
1. **Reports** mein jayein (`Report Generator`) aur **Select Report** dropdown kholein. List mein **sab se aakhri (last) report** **`Email Delivery Report`** hoti hai. Isay run karein — yeh pichle **30 days** ke emails cover karti hai aur har email ka status dikhati hai.
2. Shared mailbox par bheje gaye emails dhoondein.
3. Agar email bounce hua ho, toh bilkul right side par **`Bounce Reason`** column mein rejection ki exact wajah likhi hogi.
4. Woh **Bounce Reason** apni **IT team** ko bhejein taake woh receiving server par woh messages allow kar dein.

---

### 2. How the System Actually Works (Diagnostic & Delivery Flow)

```mermaid
flowchart TD
    F["Form Submitted"] -->|"Recipients Configured Properly?"| S["Sitefotos Sends Email"]
    F -->|"Not in Email Delivery Report"| C1["Check Form Email Recipients + Site Client/Manager Assignment"]
    S -->|"Email Delivery Report (Last 30 Days)"| R{"Status & Bounce Reason?"}
    R -->|"Bounced (Bounce Reason Shown)"| C2["Receiving Server Rejected (e.g., M365 External Forwarding Block) -> IT Fix Needed"]
    C2 -->|"After IT Fixes"| NEW["New Emails Deliver; Old Bounced Ones NOT Auto-Resent (View in Forms Report)"]
    R -->|"Status = Delivered, Still Missing"| C3["Check Spam / Quarantine Folder + Ask IT to Check Mail Logs"]
```

#### System Rules & 3 Real Scenarios:

1. **Report Mein Email Bilkul Show Nahi Ho Raha (Not Triggered by Sitefotos):**
   - Iska matlab email sending pipeline tak gaya hi nahi.
   - Check karein ke Form settings ke **Email Recipients** mein woh email address add hai ya sahi **Client / Manager** checkbox ticked hai, aur us specific **Site** par woh Client ya Manager assigned hai ya nahi (details *Forms FAQ* mein hain).

2. **Report Mein Bounce Show Ho Raha Hai (`Bounce Reason` Column):**
   - Sitefotos ne email bheja, lekin **receiving mail server** ne usay reject (bounce) kar diya.
   - **Common Example (`"Your organization does not allow external forwarding"`):** Yeh error **Microsoft 365 / Outlook** se aata hai. Organization ki email security settings bahar ke addresses se/ko forwarding block karti hain, isliye shared mailbox kuch messages reject kar deta hai. Sirf aapki **IT team** hi yeh setting change kar sakti hai.
   - **Form se address delete karke dobara add karne ka koi fayda nahi** — kyunki block receiving server par hai, Sitefotos par nahi.
   - **No Auto-Retry on Old Bounces:** Jab IT team setting theek kar deti hai, toh **sirf naye form emails** shared mailbox mein pahunchna shuru hote hain. Jo emails pehle bounce ho chuke hain, system unhein **dobara resend nahi karta** — lekin woh data zaya nahi hota, aap un submissions ko ab bhi **Forms Report** mein ja kar open kar sakte hain.

3. **Report Mein `Delivered` Hai Lekin Inbox Mein Nahi Dikh Raha:**
   - Iska matlab Sitefotos ke server ne email successfully receiving server ko hand over kar diya hai (`Status: Delivered`).
   - Ab mailbox ka **Spam** ya **Quarantine** folder check karein, aur agar wahan bhi na mile toh apni **IT team** se unke **mail logs** check karne ko kahein.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Jab bhi koi complain kare ke "form email nahi aaya", toh sab se pehle **`Email Delivery Report`** (Reports dropdown ki last report) run karein — is se turant clear ho jata hai ke galti Sitefotos configuration ki hai ya receiving mail server ki.
- Purani bounced submissions dekhne ke liye wait ya resend karne ke bajaye seedha **Forms Report** open karein.
- Report filters mein `Start Date` / `End Date` aur `Status` / `Bounce Reason` columns use karke sirf 30 days ke window mein exact failed message trace karein.

---

## 4. Sites FAQ

- **Article URL:** https://help.sitefotos.com/articles/sites-faq
- **Last Updated:** December 28, 2026 (Article note: December 18, 2026)

### Quick Summary (Asaan Lafzon Mein)
Yeh FAQ batata hai ke **Site par upload ki gayi files/docs** kaun dekh sakta hai (internal web users vs crew vs clients), **Mobile App mein site map** kaise show hota hai, PDF/PNG maps ka kya rule hai, **Map Builder layers** par permission error kyun aata hai, aur agar **site ka pin geofence se bahar** ho toh usay address badle baghair kaise fix karein.

*(Note: Is help article mein website par koi image/screenshot nahi hai.)*

---

### 1. Questions & Answers (Urdglish Guide)

1. **Kya meri crew mobile app mein site par upload ki gayi files dekh sakti hai?**
   - **Nahi.** Site ke **Files/Docs** section mein upload ki gayi files aur maps sirf **website** par rehti hain.
   - Mobile app mein **sirf Sitefotos maps** dikhte hain jo **Map Builder** mein banaye gaye hon *(neeche #4 dekhein)*.

2. **Kya mere clients site par upload ki gayi files dekh sakte hain?**
   - **Nahi.** Site par upload ki gayi files aur maps sirf aapke **`sitefotos.com` web account** ke users ko nazar aati hain. Clients unhein nahi dekh sakte.

3. **Kya main site files ko sirf apni internal team tak mehdood (internal only) rakh sakta hoon?**
   - **Haan.** Site par upload ki gayi files waise hi **sirf internal use** ke liye hoti hain.
   - Agar aap internal team mein bhi yeh control karna chahte hain ke kaunse **managers** sites ko view ya edit kar sakein, toh **main account holder** `Settings > Roles` mein ja kar unhein sahi permissions wala role assign kar sakta hai *(dekhein [Employees: Roles & Permissions](https://help.sitefotos.com/articles/employees-roles-permissions))*.

4. **Mobile app mein site map kaise show karwayein?**
   - Iske 3 steps hain:
     1. **Map Builder** mein map banayein.
     2. Us map ko us **Site** par assign karein.
     3. Crew jo **Form** use karti hai, us form mein **`Site Info`** field add karein.
   - Jo bhi shakhs us site par woh form use kar sakta hai, usay woh map dikhega — isliye form ki site aur people assignment zaroor check karein *(dekhein [Forms FAQ](https://help.sitefotos.com/articles/forms-faq))*.

5. **Kya main Maps mein PDF ya PNG map seedha upload kar sakta hoon?**
   - **Nahi.** Maps ko **Map Builder** mein hi banana parta hai.
   - Agar aapke paas pehle se PDF ya image maps mojood hain, toh Sitefotos ki sister company **Property Takeoffs** aapki files se unhein **Sitefotos maps** ke taur par rebuild karke aapke account mein add kar sakti hai (quote ke liye support se rabta karein).

6. **Map par yeh kyun likha aata hai ke mujhe layer change karne ki permission nahi hai?**
   - **Pre-set layers** ko **koi bhi edit nahi kar sakta** (system-locked hoti hain).
   - Apni khud ki layers banane ke liye **Layer Manager** use karein.
   - Kisi layer par shape dalne ke liye pehle **polygon**, **polyline**, ya koi aur shape tool le kar shape **draw** karein — phir system khud aapse poochta hai ke isay kis layer par rakhna hai.

7. **Meri site ka pin uski geofence se bahar hai — isay kaise theek karein?**
   - **Site kholein** → uski **geofence ko move ya reshape** karein → **`Save`** click karein.
   - Save karte hi **pin foran nayi boundary ke bilkul center** mein aa jata hai, aur **site ka address change nahi hota**!

---

### 2. How the System Actually Works (Permissions, Maps, Geofence & Visibility Architecture)

```mermaid
flowchart LR
    U1["Site Files / Docs (PDF, PNG, Docs)"] -->|"Internal Web Only"| WEB["sitefotos.com Web Users (Controlled via Settings > Roles)"]
    U1 -.->|"Blocked / Not Synced"| NO["Crew Mobile App & Clients Cannot See"]
    MB["Map Builder (Native Sitefotos Map)"] -->|"Assign to Site"| SITE["Site Record"]
    SITE -->|"Add 'Site Info' Field to Form"| FORM["Assigned Form (Site + User Permissions)"]
    FORM -->|"Visible in Field"| APP["Crew Mobile App"]
    U1 -->|"Optional Conversion Service"| PT["Property Takeoffs Rebuilds as Native Map"]
    PT --> MB
    GF["Move or Reshape Geofence -> Save"] -->|"Auto-Centers Immediately"| PIN["Pin Moves to Center of New Boundary (Address Unchanged)"]
```

#### System Rules Breakdown:

1. **Files/Docs Storage Boundary (Strict Internal Isolation):**
   - Site ke **Files/Docs** section mein upload ki gayi har file (documents, PDFs, static PNG maps) **web-only storage** mein rehti hai.
   - System isay na **Client portal/view** par expose karta hai aur na **Mobile App** par sync karta hai.
   - Web par bhi kaunsa manager kis site ko view/edit kar sakta hai, yeh **`Settings > Roles`** ke zariye **main account holder** control karta hai.

2. **Mobile App Map Pipeline (Map Builder → Site → Form `Site Info`):**
   - Mobile app uploaded Files/Docs nahi dikhata — app sirf **Map Builder** mein banaye gaye Sitefotos maps show karta hai.
   - Map ko field mein dikhane ke liye **3 cheezein connected honi chahiye**:
     1. Map **Map Builder** mein bana ho.
     2. Map us **Site** ko assigned ho.
     3. Crew ke **Form** mein **`Site Info`** field dali ho, aur woh form us site aur user ko assigned ho.
   - **Resulting Access Rule:** Jo bhi user us site par us form ka access rakhta hai, woh map dekh sakta hai.

3. **PDF / PNG Map Limitation & Workaround:**
   - **Maps** mein direct PDF ya PNG upload nahi ki ja sakti; maps ko **Map Builder** mein hi banana parta hai. Ya toh khud **Map Builder** mein banayein ya **Property Takeoffs** se rebuild karwayein.

4. **Map Layer Locking & Draw-First Workflow:**
   - **Pre-set layers** system-protected hoti hain — admin/user koi bhi unhein modify nahi kar sakta.
   - Custom layers sirf **Layer Manager** se banti hain.
   - **UI Order of Operations:** Pehle shape (`polygon`, `polyline`, etc.) canvas par **draw** hoti hai → phir system prompt karta hai ke **kis layer par assign** karni hai (pehle layer select karke draw karne ki bajaye, draw-then-assign workflow hai).

5. **Geofence-Driven Pin Auto-Centering (Address Preserved):**
   - Site ka **pin** manually drag karne ki zaroorat nahi — jaise hi aap geofence ko move ya reshape karke **`Save`** karte hain, Sitefotos pin ko automatically **nayi boundary ke center** par recalculate kar deta hai jabke site ka street address wahi rehta hai.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Agar crew keh rahi hai ke unhein mobile app mein site map nahi dikh raha, toh yeh 3 cheezein check karein: (1) map **Map Builder** mein bana hai (Files/Docs mein uploaded PDF/PNG toh nahi?), (2) map us site ko assigned hai, aur (3) crew ke form mein **`Site Info`** field mojood hai aur form us user + site par assigned hai.
- Sensitive internal site documents bina tension **Files/Docs** mein upload karein — clients aur field crew unhein nahi dekh sakte; internal managers ki access **`Settings > Roles`** se control karein.
- Map Builder mein layer error aaye toh pre-set layer chhor kar **Layer Manager** se apni layer banayein aur pehle shape draw karein.
- Agar map pin geofence ke bahar nazar aaye toh address edit mat karein — bas geofence ko theek karke **`Save`** karein, pin khud center mein aa jayega.

---

## 5. Snow Command Center FAQ

- **Article URL:** https://help.sitefotos.com/articles/snow-command-center-faq
- **Last Updated:** December 19, 2026

### Quick Summary (Asaan Lafzon Mein)
Yeh FAQ Snow Command Center ke 3 ahem sawalon ka jawab deta hai: (1) storm ke baad site ka **snow total kyun badalta hai**, (2) site ka **snow trigger kaise set hota hai**, aur (3) snow/forecast numbers **blank kyun dikhte hain**.

![Sites tab with the Snow so far and Contractor forecast columns highlighted](./images/general/snow-command-center-sites-tab.png)

---

### 1. Questions & Answers (Urdglish Guide)

1. **Meri site ka snow total kyun change hua?**
   - Sitefotos **snow towers use nahi karta**.
   - Storm ke dauran site ka total (**`Snow so far`**) **radar se live estimate** hota hai, jisko **NOAA ke national snowfall analysis** ke saath adjust kiya jata hai.
   - NOAA ke shuruati numbers kabhi zyada ya kam ho sakte hain aur aksar **taqreeban 1 din (about a day)** ke andar revise ho jate hain — is wajah se storm ke baad **Sites tab** par **`Snow so far`** badal sakta hai.
   - **Billing aur reviews** ke liye hamesha **settled total** (revised hone ke baad wala total) use karein.
   - **Note (`Contractor forecast` column):** Sites tab par **`Contractor forecast`** column measured total nahi hai — yeh woh **aakhri forecast email** dikhata hai jo contractor ko storm se pehle mili thi.

2. **Meri site ka snow trigger kis cheez se set hota hai?**
   - Site ke **snow service level** se.
   - **Snow Command Center 2** us level ke andar **pehli snowfall band** ko pick karta hai jahan koi bhi service (**deicing samet**) **zero se upar (above zero)** ho.
   - **Level ka naam kuch bhi ho**, us se trigger par koi farq nahi parta (details *New Release: Snow Triggers Now Follow Service Levels* mein hain).

3. **Snow aur forecast figures blank (khaali) kyun dikh rahi hain?**
   - Jab **weather data paused** hota hai, toh purane numbers dikhane ki bajaye **Snow Command Center**, **storm cards**, **client Storm Center**, aur **reports** snow aur forecast figures ko **clear (blank)** kar dete hain.
   - Jab weather data dobara resume hota hai toh yeh numbers phir se bhar jate hain.

---

### 2. How the System Actually Works (Weather Pipeline, Triggers & Pause Behaviour)

```mermaid
flowchart TD
    R["Live Radar + NOAA National Snowfall Analysis"] -->|"During Storm (Live Estimate)"| SSF["Sites Tab -> Snow so far"]
    NOAA["NOAA Revises Numbers (~1 Day Later)"] -->|"Updates to Settled Total"| FIN["Use Settled Total for Billing & Reviews"]
    PRE["Last Forecast Email Sent Before Storm"] -->|"Snapshot Value"| CF["Sites Tab -> Contractor forecast"]
    SL["Site Snow Service Level"] -->|"First Band with Any Service > 0 (incl. Deicing)"| TRG["Site Snow Trigger (Ignores Level Name)"]
    WD["Weather Data Paused?"] -->|"Yes: Prevents Stale Data"| BLK["Clears Figures Across SCC, Storm Cards, Client Storm Center & Reports"]
    WD -->|"Resumes"| FILL["Figures Populate Again"]
```

#### System Rules Breakdown:

1. **Two-Stage Snow Measurement (`Live` → `Settled`):**
   - Sitefotos physical snow towers par depend nahi karta.
   - **Stage 1 (During Storm):** Live radar estimate ko NOAA ke national snowfall analysis se adjust karke **`Snow so far`** column update hota rehta hai.
   - **Stage 2 (Post-Storm Revision ~1 Day):** NOAA jab apne initial figures revise karta hai, toh system **`Snow so far`** ko update kar deta hai. Isliye storm khatam hote hi turant bill karne ki bajaye **settled total** ka intezar karna sahi rehta hai.
   - **`Contractor forecast` ≠ Actual Snow:** Yeh column sirf pre-storm contractor forecast email ki aakhri value store karke dikhata hai (`about X in · v13` jaisa screenshot mein hai), measured total nahi.

2. **Service-Level Driven Trigger Calculation (SCC 2):**
   - Trigger alag se level ke naam se read nahi hota (chahe aap level ka naam kuch bhi rakh dein).
   - System service level ki snowfall bands ko check karta hai aur **pehli band jahan koi bhi service (even deicing) > 0 ho**, usay us site ka **trigger** set kar deta hai.

3. **Stale-Data Protection When Weather Data Pauses:**
   - Jab weather feed paused hoti hai, toh system ghalat/purane numbers dikhane se bachne ke liye har jagah figures **blank** kar deta hai:
     - **Snow Command Center**
     - **Storm cards**
     - **Client Storm Center**
     - **Reports**
   - Data resume hote hi saare views dobara populate ho jate hain.

---

### 3. Practical Tips (Kaam Ki Baatein)
- **Billing & Disputes:** Storm khatam hone ke ~1 din baad NOAA revision settle hone dein, aur phir **`Snow so far`** ke settled total par billing/reviews karein.
- **Trigger Debug Karna Ho:** Agar `Level / trigger` column mein expected trigger nahi dikh raha, toh level ka naam nahi balke us level ki snowfall bands mein check karein ke pehli kis band par koi service (including deicing) `> 0` set hai.
- **Blank Numbers Dekh Kar Ghabrayein Mat:** Agar har jagah (SCC, storm cards, client portal, reports) figures blank hon toh iska matlab weather data temporarily paused hai — purana stale data na dikhane ke liye system khud values clear karta hai.

---

## 6. Why Hasn't My Storm Started?

- **Article URL:** https://help.sitefotos.com/articles/why-hasnt-my-storm-started
- **Last Updated:** December 19, 2026

### Quick Summary (Asaan Lafzon Mein)
Snow Command Center har site ki forecast monitor karta hai aur weather data support karne par khud storm open karta hai. Agar koi **site kabhi bhi storms mein join hi nahi karti**, toh check karein ke us par **`Snow removal` trade** aur **`Snow service level`** lage hue hain ya nahi. Aur agar storm **Coming Weather** mein dikh raha hai lekin start nahi hua, toh woh system ki **2-run forecast condition** poori hone ka intezar kar raha hota hai — ya aap khud **`Start storm now`** se start kar sakte hain.

![Coming Weather cards on the Weather tab with the Start storm now button highlighted](./images/general/coming-weather-start-storm-now.png)

---

### 1. Urdglish Guide (Step-by-Step)

#### A. Automatic Start Kaise Hota Hai?
- System **3 din aage (three days ahead)** tak ki forecasts dekhta hai, lekin storm sirf tab open karta hai jab barf qareeb aa jaye.
- **Area Mein Storm Open Hone Ki Condition:**
  - **Lagatar 2 forecast runs (`two forecast runs in a row`)** dono batayein ke snow **24 hours ke andar** shuru hogi, **AUR**
  - Us area mein kam az kam **1 inch** snow forecast ho.
- **Har Site Storm Join Kab Karti Hai?**
  - Storm open hone ke baad, har site tab join karti hai jab us **site ki apni forecast** uske **trigger** tak pahunche.
  - Trigger site ke **Snow Service Level** ki **pehli aisi band** se aata hai jahan koi bhi service **zero se zyada (`> 0`)** ho:
    - *Example 1:* Agar site ka service level **2 inches** se start hota hai, toh woh **1 inch** forecast wale storm mein join **nahi** karegi.
    - *Example 2:* Agar site ki **0 to 0.99 inch** band mein koi **deicing** service set hai, toh woh **0.1 inch** par hi storm join kar legi.
- **Weather Tab Par Live Reason:** **Weather tab** ke **Coming Weather** card par likha hota hai ke area ne abhi tak storm kyun open nahi kiya aur latest forecast run mein kya result aaya (jaise screenshot mein likha hai ke next run kab scheduled hai).

#### B. Manually Storm Start Karna
- Jab tak storm auto-open nahi hota, woh area **Weather tab** ki **Coming Weather** list mein rehta hai.
- Agar aapka apna weather source ya local information kahe ke site par kaam zaroori hai, toh kisi bhi waqt card par **`Start storm now`** button click karke storm manually start kar sakte hain.

#### C. Storm Khud Kab End Aur Close Hota Hai?
1. **Agar Snow Hui (`If it snowed`):**
   - Radar par **12 dry hours** ke baad storm **End** hota hai.
   - Jab **har site** ko apna snowfall estimate mil jata hai, tab storm **Close** ho jata hai.
2. **Agar Bilkul Snow Nahi Hui (`If no snow fell`):**
   - Storm **24 hours** ke baad khud **End** ho jata hai.
   - Uske **24 hours baad** **Close** ho jata hai (**zyada se zyada 72 hours** mein).
- **Storm cards** par time likha hota hai ke end aur close kab hoga.
- **No-Snow Prompt & Dismiss Rules:**
  - Agar snow nahi hui lekin storm par pehle se **callouts ya services** lag chuki hain, toh **no-snow prompt** aapko khud storm end karne deta hai.
  - **`Dismiss`** sirf un storms par kaam karta hai jin par **koi kaam (work) na hua ho**.
  - **Dismissed storms** mein **`Excel`** ya **`Reports`** buttons show nahi hote.

#### D. Agar Forecast Ghalat Lage Toh Support Ko Kaise Report Karein?
Support ko yeh **5 details** bhejein:
1. **Site name**
2. **Date**
3. **Sitefotos ki forecast**
4. **Doosre source ki forecast**
5. **Doosre source ka naam**  
*(Ek single example ki bajaye ek saath kai examples bhejne se investigate karna zyada asaan hota hai.)*

---

### 2. How the System Actually Works (Storm Lifecycle & Gate Logic)

```mermaid
flowchart TD
    PRE["Site Prerequisite: Snow Removal Trade + Snow Service Level"] -->|"Missing"| NOJOIN["Site Never Joins Any Storm"]
    PRE -->|"Configured"| FC["Forecast Looks Up to 3 Days Ahead"]
    FC -->|"2 Consecutive Runs: Start <= 24h AND Area >= 1 in"| AUTO["Storm Opens (Active / Running)"]
    FC -->|"Waiting on Conditions"| CW["Stays on Weather Tab -> Coming Weather Card"]
    CW -->|"User Clicks 'Start storm now'"| AUTO
    AUTO -->|"Site Forecast >= First Service Band > 0"| JOIN["Site Joins Storm"]
    AUTO -->|"Snowed on Radar"| END1["Ends After 12 Dry Hours -> Closes When All Sites Have Snow Estimate"]
    AUTO -->|"No Snow Fell"| END2["Ends After 24h -> Closes 24h Later (72h Latest)"]
    END2 -->|"Has Callouts / Services"| NSP["No-Snow Prompt Lets You End Manually"]
    END2 -->|"Has Zero Work"| DIS["Can Be Dismissed (Hides Excel & Reports Buttons)"]
```

#### System Rules Breakdown:

1. **Two-Tier Gate (Area Open Gate vs Site Join Gate):**
   - **Gate 1 (Area Level — Storm Creation):** Do lagatar forecast runs dono `start within 24 hours` + `area forecast >= 1 inch` confirm karein tabhi storm auto-open hota hai. (Isliye ek single run change hone se ya 3 din door storm hone par storm open nahi hota.)
   - **Gate 2 (Site Level — Site Inclusion):** Storm open hone ka matlab yeh nahi ke area ki har site automatically andar aa jaye. Har site apni individual forecast ko apni **service level trigger band** (pehli band jahan koi service `> 0` ho) se compare karke join hoti hai.

2. **Manual Override (`Start storm now`):**
   - `Coming Weather` card basically "pre-storm staging queue" hai. `Start storm now` click karne par system Gate 1 (two-run wait) ko bypass karke storm immediately open kar deta hai.

3. **Auto-End & Auto-Close State Machine:**
   - **Wet/Snow Branch:** Radar par continuous **12 dry hours** milne par storm end hota hai, aur **all-sites snowfall estimate completion** par close hota hai.
   - **Dry/False-Alarm Branch:** **24h** par auto-end → **+24h** par auto-close (**72h max cap**).
   - **Work-Protection Guard on `Dismiss`:** System `Dismiss` ko block karta hai agar storm par koi callout ya service log ho (taake billing/audit work delete na ho); work wale no-snow storm ko aap **no-snow prompt** se end karte hain. Jise dismiss kar diya jaye us par **Excel / Reports** export buttons hide ho jate hain.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Agar koi site **kabhi storms mein aati hi nahi**, toh sab se pehle uski site settings mein **`Snow removal` trade** aur **Snow service level** verify karein.
- Storm open kyun nahi ho raha yeh guess karne ke bajaye **Weather tab → Coming Weather** card par text padhein — wahan system khud batata hai ke pichle run mein kya missing tha aur agla run kis time par hai.
- Agar storm shuru hone ke baad snow nahi hui lekin crews callout/service kar chuki hain, toh `Dismiss` kaam nahi karega — **no-snow prompt** se end karein taake reports/Excel available rahein.

---

## 7. Forms FAQ

- **Article URL:** https://help.sitefotos.com/articles/forms-faq
- **Last Updated:** December 19, 2026

### Quick Summary (Asaan Lafzon Mein)
Sitefotos mein ab **saare forms ek hi type ke** hote hain (generic form aur photomap inspection form ka farq khatam ho gaya hai — bas `Inspection` field dalne se photomap aur Site Observations ban jata hai). Yeh FAQ form compliance (gallery block, minimum photos, check-in/out), auto-emails, client-specific reports, Guest LiveMap, mobile site maps, contractor visibility aur skipped/blocked services record karne ke tareeqe samjhata hai.

---

### 1. Questions & Answers (Urdglish Guide)

#### A. Photos, Proof & Compliance Controls
1. **Kya crews apne phone ki gallery se form mein photos upload kar sakti hain?**
   - **Haan**, jab tak aap isay band na karein. Jab photos proof of service hon (taake crew sirf Sitefotos app camera se live photo le sake, purani ya drone photos upload na kar sake), toh band kar dein:
     1. **Forms** mein ja kar form kholein.
     2. Right side settings mein **Compliance** ke neeche **`Disable Upload From Gallery`** tick karein.
     3. **Save** karein. (Untick karne par dobara allow ho jayega.)

   ![Form Builder settings with Disable Upload From Gallery under Compliance](./images/general/forms-compliance-disable-gallery.png)

2. **Kya main minimum photos required kar sakta hoon?**
   - **Haan.** Form Builder mein photo field (jaise `Before Picture`) par click karein → **`Required`** tick karein → **`Minimum Photos Required`** mein number dalen → **Apply** → **Save**. Jab tak utni photos add nahi hongi, crew form submit nahi kar sakegi.

3. **Photomap kaise banate hain ya issues Site Observations mein kaise bhejte hain?**
   - **Time Tracking, Services and Materials** se **`Inspection`** field drag karke phone preview mein dalen → **Title** dein → **Apply** → **Save**. Crews jo bhi submit karengi woh **Site Observations** mein show hoga.

4. **Kya main crews ke liye form par Check In aur Check Out lazmi kar sakta hoon?**
   - **Haan.** **Compliance** ke neeche **`Require Check In / Out`** tick karein. Saath hi **`Alert if not checked out after`** mein time select kar sakte hain taake agar koi zyada der checked-in rahe toh alert mil jaye.

---

#### B. Automatic Form Emails, Client Filtering & Privacy
5. **Form reports (photos ke saath) automatically email kaise karwayein?**
   - Har submission par selected logon ko poori report (photos aur completed services samet) jati hai:
     1. **Site** ki details mein **`Client`** aur **`Manager`** fields fill karein (**har ek ke max 3**).
     2. **Form** kholein → Right side par **`Email Recipients`** mein tick karein: `App user`, `Assigned Contractor`, `Manager 1`–`Manager 3`, `Client 1`–`Client 3`, ya **`Enter Other Recipient Emails`** mein extra addresses likhein → **Save**.
   - **Special Rules:**
     - `Client` aur `Manager` checkboxes sirf tab email bhejte hain jab us site par woh client/manager assigned ho.
     - Agar koi **site manager khud form fill kare**, toh jab manager recipients selected hon usay phir bhi email milega — **chahe sender copy (`App user`) off ho**.
     - **Workers ke emails chupane ke liye:** `Account Settings > Miscellaneous` mein **`Hide worker email addresses on form reports`** on karein (yeh form reports, exports aur submission views se worker email hide kar deta hai).

   ![Email Recipients section in the Form Builder settings](./images/general/forms-email-recipients.png)

6. **Kya main form reports sirf kuch specific clients ko bhej sakta hoon?**
   - **Haan.** Har client ko **sirf unhi sites** ki reports milti hain jin par woh assigned hai:
     1. `CRM > Clients` mein har client ka profile banayein.
     2. Har client ko unki sites par **`Client 1`**, **`2`**, ya **`3`** assign karein.
     3. Form ke **`Email Recipients`** mein matching `Client 1/2/3` box tick karke save karein. Baaki clients ko woh email nahi jayega.

   ![Client record in CRM > Clients with its assigned sites](./images/general/forms-client-guest-livemap.png)

---

#### C. Manual Sharing, Exports & Link Fields
7. **Kisi ko photos ya form report manually email kaise karein?**
   - **Sirf Photos:** **Photo dashboard** mein photos select karke **PDF** save karein aur email kar dein.
   - **Single Form Report (PDF):** **Reports** → **`Forms Report`** → `Start Date` / `End Date` → **Go** → **`Submission ID`** ya `Actions` ke neeche **`View Form`** icon click karein → naye tab mein form khulega → **`Print to PDF`** click karke email karein.
   - **Multiple Sites / Visits (Spreadsheet):** **Reports** mein **`Form to Table`** report run karein (form ki har field ek **column** ban jati hai) → spreadsheet export karke bhejein. **Photos links ki form mein aati hain jo accessible rehti hain.**
   - **Note:** Email mein milne wale **Report links bina Sitefotos login ke open ho jate hain.**

   ![Forms Report with the View Form icon under Actions](./images/general/forms-report-view-form.png)

   ![Submitted form open in a new tab with the Print to PDF button](./images/general/forms-submitted-print-pdf.png)

8. **Link field form email ya printout mein kyun nahi dikhi thi?**
   - Link fields ab form emails aur printed forms mein show hoti hain. **Sirf web addresses clickable hote hain; baaki kuch bhi plain text ke taur par dikhta hai.**

---

#### D. Client Guest LiveMap, Mobile Site Maps & Visibility
9. **Kya clients har email liye bina khud apni sites ki photos aur forms dekh sakte hain?**
   - **Haan — Client Guest LiveMap share karein:**
     - Assigned sites map par dots ke taur par dikhti hain, **pichle 30 minutes se lekar pichle 1 week** tak ki activity ke saath (site par click karne par check-in/out times, photos, services aur submitted forms dikhte hain).
     - Setup: `CRM > Clients` → client kholein → **`Client Guest LiveMap`** ke neeche **`Enable Client Guest Map`** tick karein → unique Sitefotos web link copy karke client ko bhej dein. *(Oopar `CRM > Clients` screenshot mein dono sections highlighted hain.)*
     - **Client Portals (Own Login):** Apne login wale client portals aapke account se set up nahi hote — **Sitefotos team** banati hai (support se rabta karein).

10. **Kya meri crew form ke andar site map dekh sakti hai?**
    - **Haan**, agar map Sitefotos mein bana ho (`Site Info` field mobile app mein sirf Sitefotos maps dikhata hai, PDFs ya outside maps nahi):
      1. **Map Builder** mein map banayein.
      2. Map ko **site** par assign karein.
      3. Site kholein → **Maps** section mein map ke saath **`Map Mobile` icon (phone icon)** click karein taake field crews dekh sakein.
      4. Form mein **`Site Info`** field add karein.
    - PDF ya outside maps ke liye **Property Takeoffs** unhein Sitefotos maps mein rebuild kar sakti hai.

    ![Maps section of a site with the Map Mobile icon highlighted](./images/general/forms-site-map-mobile-icon.png)

11. **Jab main apni contractor ke saath koi form share karta hoon, toh unki team mein kaun-kaun usay dekh sakta hai?**
    - **By default contractor ki poori team (`Everyone`).**
    - Contractor chahe toh Form Builder mein **specific people** select kar sakta hai, aur agar contractor usay **nobody** par set kar de toh woh unki crews se **hidden** rehta hai.

12. **Crews aisi service kaise record karein jo woh nahi kar sakein (jaise parking lot mein gaadi khari thi)?**
    - Existing form mein field lagayein ya naya form banayein — 2 fields best kaam karti hain:
      1. **`Select` field:** Crew dropdown se reason pick kare (answer **Reports** mein padhein ya submitted form forward karein).
      2. **`Service` field:** Jo service complete na ho saki (e.g., customer issue ki wajah se), usay **Service History** mein apni alag row ke taur par record karta hai taake aap review kar sakein aur **zaroorat ho toh bill bhi kar sakein**.

---

### 2. How the System Actually Works (Forms Engine, Routing & Permissions)

```mermaid
flowchart TD
    FRM["Unified Form (All Forms Same Type)"] -->|"Add Inspection Field"| SO["Photomap -> Site Observations"]
    FRM -->|"Compliance Settings"| CMP["Block Gallery Upload / Require Min Photos / Require Check-In-Out + Alert"]
    FRM -->|"Submission Trigger"| ER{"Email Recipients Mapping"}
    ER -->|"Client 1-3 / Manager 1-3 Ticked"| SITE["Matches Site's Client 1-3 & Manager 1-3 (Max 3 Each)"]
    ER -->|"Other Emails / App User / Contractor"| DIRECT["Sends Login-Free Form Report Link + Photos"]
    CRM["CRM > Clients -> Enable Client Guest Map"] -->|"Unique URL (30m - 1w Activity)"| GUEST["Client Views Dots, Times, Photos, Services, Forms Without Emails"]
    MAP["Map Builder -> Site -> Click Phone (Map Mobile) Icon + Form Site Info"] -->|"Mobile App"| CREWMAP["Crew Sees Map Inside Form"]
```

#### System Architecture & Rules:
1. **Single Form Architecture + Compliance Gates:**
   - Ab alag "Photomap Inspection Form" type nahi hai — har form same base par chalta hai aur **`Inspection`** field add karte hi Site Observations pipeline connect ho jati hai.
   - `Disable Upload From Gallery` phone gallery picker block karta hai (force camera-only proof).
   - `Minimum Photos Required` submission gate lagata hai (form submit nahi ho sakta jab tak utni photos add na hon).
2. **Site-Bound Email Routing (`Client 1–3` / `Manager 1–3`):**
   - Form template global hota hai, lekin email recipients **site record se dynamically resolve** hote hain (`Client 1–3`, `Manager 1–3`). Isliye same form different sites par different clients ko report bhejta hai!
   - Site manager ke khud form bharne par manager-recipient rule sender-copy off hone ke bawajood trigger rehta hai.
   - `Hide worker email addresses on form reports` (`Account Settings > Miscellaneous`) reports, exports aur submission views par worker email mask/hide kar deta hai.
3. **4-Link Mobile Map Chain (`Map Builder` → `Site` → `Map Mobile Phone Icon` → `Form Site Info`):**
   - Sirf map bana kar site par lagana aur `Site Info` dalna kaafi nahi — site ke `Maps` section mein **`Map Mobile` (phone icon)** enable hona zaroori hai tabhi field crew mobile app mein dekh payegi!
4. **Skipped/Blocked Service Accounting (`Select` vs `Service`):**
   - `Select` sirf reporting/communication ke liye hai; jabke **`Service`** field use karne se incomplete job bhi **Service History** row ban kar aati hai jise review aur optionally bill kiya ja sakta hai.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Proof-of-service forms par **`Disable Upload From Gallery`** + **`Minimum Photos Required`** dono lagayein taake crew purani gallery photos upload na kare aur required photos miss na hon.
- Clients ko har submission ki emails se tang kiye bina live visibility deni ho toh **`Enable Client Guest Map`** on karke unka unique Guest LiveMap link share karein.
- Mobile app mein site map na dikhne par site ke **Maps** section mein **Phone (`Map Mobile`) icon** lazmi check karein.

---

## 8. Reports: Forms Report Updates

- **Article URL:** https://help.sitefotos.com/articles/forms-report-updates
- **Last Updated:** December 19, 2026 (Article note: November 2026)

### Quick Summary (Asaan Lafzon Mein)
Zyada form submissions wale accounts mein pehle **Forms Report** poora load nahi ho pata tha. Ab report **ek waqt mein ek page (paginated)** load hoti hai, lekin **filtering, sorting aur Excel export** aapke **pooray date range ke matching data** par chalta hai — sirf screen par dikhne wale ek page par nahi. Saath hi **`Work Order`**, **`State`**, **`Trade`**, aur **`Client Site ID`** filtering add ki gayi hai.

![Forms Report with Zones, Site, State, Trade, Work Order columns and pagination](./images/general/forms-report-updates-overview.png)

---

### 1. Urdglish Guide (New Columns, Steps & Export)

#### A. Kya Naya Add Hua Hai?
- **Work Order (`Internal WO` / `External WO`):** `Forms Report` aur `Form to Table` (`Form Data Report`) dono mein dikhta hai ke submission kis work order se judi hai. Aap is par filter aur sort kar sakte hain. *(Clients sirf apne work orders dekh sakte hain.)*
- **State aur Trade:** `Forms Report` par 2 naye columns. **`Trade`** site ka set kiya hua trade dikhata hai (agar site par trade set na ho toh blank aata hai; **ClientView** accounts mein bilkul wahi Trade dikhta hai jo **rollup manager** mein set ho).
- **Client Site ID Filtering:** Aap **`Client Site ID`** type karke **`Forms Report`**, **`Form Data Report`**, aur **janitorial tables** filter kar sakte hain.

#### B. Forms Report Run Karne Ka Tareeqa
1. Left navigation menu mein **Reports** par click karein.
2. **Select Report** dropdown se **`Forms Report`** choose karein.
3. **Start Date** aur **End Date** set karein aur **Go** par click karein.
4. Pehla page load ho jayega; neeche page controls (`1 2 3 ...`) se baaki pages dekhein.

#### C. Filtering, Sorting & Work Order Lookup
- Kisi bhi column header par click karke sort karein, ya column filters use karein (e.g., `Trade`, `State`, `Work Order`, ya `Client Site ID`).
- Yeh filters aur sorting us date range ki **har matching submission** par apply hote hain, sirf current page par nahi.
- Kisi ek job ki saari submissions nikalne ke liye **`Work Order`** (`Internal WO ID` / `External WO ID`) column par filter lagayein — yeh **`Forms Report`** aur **`Form to Table`** dono mein kaam karta hai.

![The Forms Report with the Trade column filter open and Snow removal selected](./images/general/forms-report-trade-filter.png)

![Form to Table filtered to one work order with the Internal WO ID filter](./images/general/form-to-table-wo-filter.png)

#### D. Excel Export Ka Zaroori Rule
- **Poora filtered data export karna ho:** Export se pehle **koi bhi row tick/select na karein** — Excel export mein aapke filters se match karne wali **saari rows** (har page ki) aayengi.
- **Sirf kuch specific rows export karni hon:** Un rows ko tick/select karein — tab **sirf wahi selected rows** export hongi.

---

### 2. How the System Actually Works (Pagination, Query Scope & Visibility Rules)

```mermaid
flowchart TD
    Q["User Sets Start Date + End Date -> Clicks Go"] -->|"Paginated View"| PG["Loads 1 Page at a Time (e.g. 100 rows per page)"]
    FLT["Column Filters / Sort (Trade, State, WO, Client Site ID)"] -->|"Runs Across Full Dataset in Date Range"| FULL["Full Matching Result Set"]
    FULL --> PG
    FULL --> EXP{"Rows Selected Before Excel Export?"}
    EXP -->|"No Rows Selected"| ALLM["Exports ALL Matching Rows Across All Pages"]
    EXP -->|"Specific Rows Ticked"| ONLY["Exports ONLY Selected Rows"]
    SUB["Submission Source"] -->|"Submitted Against Work Order"| WO["Work Order Column Filled (Clients See Only Their Own)"]
    SUB -->|"Standalone Form (No WO)"| EMP["Work Order Column Blank"]
```

#### System Rules & Troubleshooting Logic:
1. **Page-by-Page Display vs Full-Set Operations:**
   - Pehle bohot zyada submissions wale accounts mein report poori load nahi hoti thi; ab table **ek waqt mein ek page** load hoti hai (jaise screenshot mein `1-100 of 902 rows`), lekin **sorting, column filtering, aur Excel export** date range ke **pooray matching result set** par run hote hain — sirf screen par dikhne wali rows par nahi.
2. **Column Population Conditions:**
   - **`Work Order` blank kyun hai?** Submission kisi work order ke against nahi hui thi (standalone form submission thi).
   - **Client ko work order kyun nahi dikh raha?** Security/visibility rule: Clients ko sirf **unhi ke work orders** dikhte hain.
   - **`Trade` blank kyun hai?** Site record par koi trade set nahi hai (ClientView par rollup manager se trade aata hai).

---

### 3. Practical Tips (Kaam Ki Baatein)
- Bade accounts par pehle tight date range aur `Trade` / `State` / `Client Site ID` filters lagayein — report jaldi load hogi aur Excel file manage karna asaan rahega.
- Jab client kisi ek job ki saari details maange (*"show me everything submitted for this job"*), toh **`Forms Report`** ya **`Form to Table`** mein **`Work Order`** filter use karein.
- Poori report export karte waqt galti se koi checkbox select mat chhodein, warna sirf ticked rows export hongi.

---

## 9. Snow Command Center 2: Site Drawer

- **Article URL:** https://help.sitefotos.com/articles/snowcommand-site-drawer
- **Last Updated:** December 19, 2026 (Article note: November 2026)

### Quick Summary (Asaan Lafzon Mein)
Pehle kisi ek site ko check karne ke liye alag-alag screens par jana parta tha. **Site Drawer** ek hi side panel mein us location ki **Activity**, **Weather**, **Work Orders**, aur **Escalations** le aata hai — aur aap yahin se **Web form** bhi submit kar sakte hain. Is mein built-in safety bhi hai ke agar form send fail ho toh aapka likha hua data zaya nahi hota.

![Snow Command Center 2 interface with Site Drawer open showing Overview, Activity, Weather, and WOs & Escalations](./images/general/site-drawer-overview.png)

---

### 1. Prerequisites & Urdglish Guide

**Prerequisites (Zaroori Conditions):**
- Site aapke account mein visible ho (aapki own ki hui ho ya aapko assigned ho).
- Drawer se forms submit karne ke liye aapke **role** mein us site ke liye forms submit karne ki permission ho.

#### A. Drawer Open Karna
- **Map** par ya **Sites tab** mein kisi site par click karein.
- Right side par **Site Drawer** khul jata hai jabke aapki list/map wahi rehti hai (aap page par apni jagah loose nahi karte).
- Drawer mein site ki **recent activity**, **current weather**, **open work orders**, aur **escalations** dikhti hain.

#### B. Drawer Ke Main Sections
- **Activity:** Site par kya-kya hua uski timeline. **Work order entries mein ab description bhi seedha dikhti hai**, isliye clients ko har work order alag khol kar yeh dekhne ki zaroorat nahi ke kya request ki gayi thi.
- **Weather:** Drawer chhore bina us site ka radar, snow totals aur forecast dekhein.
- **Work orders:** Site ke work orders review karein ya naye banayein. Agar work order banate waqt error aaye, toh message clearly batata hai ke **work order create hua tha ya nahi** (taake ghalat dubara creation na ho).
- **Escalations:** Site par raise ki gayi escalations dekhein ya `+ Escalation` se nayi banayein. Agar aap aisi escalation edit karein jo pehle wali kisi escalation ko repeat karti hai, toh Sitefotos **chup-chaap purani report dobara send nahi karta**, balke batata hai ke aage kya karna hai.

![Site drawer panel showing New escalation form](./images/general/site-drawer-escalation.png)

#### C. Drawer Se Form Create Aur Send Karna
1. Drawer mein **`Web form`** par click karein aur jo form fill karna hai woh select karein.
2. Drawer ke andar hi form fill karein aur send kar dein.
3. **Result:** Form us site ke liye submit ho jata hai. Agar send fail ho ya response na aaye, toh drawer error dikhata hai lekin **aapki entries sambhal kar rakhta hai** (aapko dobara type nahi karna parta).

![Site drawer panel displaying Web form creation options](./images/general/site-drawer-web-form.png)

---

### 2. How the System Actually Works (State Safety & Error Handling)

```mermaid
flowchart TD
    CLK["Click Site on Map or Sites Tab"] -->|"Context-Preserving Side Panel"| DRW["Site Drawer Opens (Overview, Activity, Weather, WOs & Escalations)"]
    DRW -->|"Activity List"| DESC["Includes Work Order Description Directly (No Extra Click Needed)"]
    DRW -->|"Create Work Order -> Error"| WOC{"System Reports Exact Outcome"}
    WOC -->|"Created"| FIND["Do Not Recreate -> Find in Work Orders List"]
    WOC -->|"Not Created"| RETRYWO["Safe to Try Again"]
    DRW -->|"Edit Repeat Escalation"| ESC["Blocks Auto-Resend of Older Report -> Shows Guidance"]
    DRW -->|"Web Form -> Send"| WF{"Send Succeeds?"}
    WF -->|"Fails / No Answer / Site Removed From List"| KEEP["Draft Preserved in Drawer (Retry Without Retyping & No Duplicate)"]
```

#### System Architecture & Safeguards:
1. **Context-Preserving Panel:** Page navigate karne ki bajaye ek overlay/side drawer open hota hai jo us site ki Weather, Activity, Work Orders, Escalations aur Quick Actions (`Work order`, `Web form`, `+ Escalation`, `Email`, `Conversations`) ko ek jagah bind karta hai.
2. **Idempotent Retry & Draft Preservation on Forms:**
   - Form send fail hone, timeout/no-answer aane, ya even **aapke kaam karte waqt site list se remove ho jane par bhi** system aapki form entries preserve rakhta hai.
   - Same drawer se dubara send karne par **duplicate submission create nahi hoti**.
3. **Explicit Outcome Reporting on Work Order Errors:**
   - Pehle ambiguous error par user dubara click karke duplicate work order bana deta tha; ab error message explicitly state karta hai ke **creation succeed hui ya nahi**.
4. **Repeat Escalation Guard:**
   - Agar edited escalation kisi earlier escalation ka repeat ho, toh auto-resend rok kar system user ko guidance dikhata hai.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Storm ya busy service day par har cheez alag tabs mein kholne ki bajaye **Site Drawer** use karein.
- Agar form send fail ho toh page refresh mat karein — thori der ruk kar **usi drawer se dubara send** karein; aapka data mehfooz rahega aur duplicate nahi banega.
- Agar work order creation par error aaye toh pehle message padhein: agar likha hai ke work order ban gaya hai, toh dobara mat banayein aur Work Orders list check karein.

---

## 10. How to Link an Existing Contractor Account

- **Article URL:** https://help.sitefotos.com/articles/how-to-link-an-existing-contractor-account
- **Last Updated:** December 19, 2026 (Article note: November 2026)

### Quick Summary (Asaan Lafzon Mein)
Agar aapke contractor ke paas pehle se apna Sitefotos account hai, toh aapko unka naya vendor account create karne ki zaroorat nahi hoti — aap unki **32-character Long Company ID** use karke unka existing account apne contractor profile se link kar sakte hain.

> **IMPORTANT:** Is process ke liye hamesha contractor ki **Long Company ID (32-character code)** use karein — **Short ID bilkul use na karein.**

---

### 1. Urdglish Guide (Dono Scenarios)

#### Scenario A: Existing Contractor Profile Ko Update Karna
*(Agar aapne apne account mein contractor ka profile pehle se bana rakha hai)*
1. Contractor se unka **Long Company ID (32 characters)** mangwayein.
2. Apne account mein contractor ka profile kholein aur neeche left side par **`Sitefotos Account`** section mein jayein.
3. Maujooda Company ID (`Sitefotos Contractor ID`) ko contractor ki di hui existing ID se **replace** karein.
4. **Text field ke bahar kahin bhi click karein** taake database refresh ho — **`Short ID` (`Sitefotos Contractor ShortID`) khud-ba-khud update ho jayega.**
5. **`Save`** par click karein.

![Contractor profile page showing highlighted Sitefotos Account section with Contractor ID and ShortID](./images/general/contractor-link-existing-id.png)

#### Scenario B: Naya Contractor Profile Banate Waqt Existing ID Link Karna
*(Agar contractor ne profile banne se pehle apni ID share kar di hai)*
1. Contractor se unka **Long Company ID (32 characters)** mangwayein.
2. Naya contractor profile kholein aur **`Sitefotos Account`** section mein jayein.
3. **`Create Sitefotos Account`** button par click **NA karein** — iski bajaye di gayi Company ID ko seedha **`Sitefotos Contractor ID`** field mein paste karein.
4. **Text field ke bahar kahin bhi click karein** taake database refresh ho — **`Short ID` automatically update ho jayega.**
5. **`Save`** par click karein.

![New Contractor profile page with Sitefotos Contractor ID field and Create Sitefotos Account button](./images/general/contractor-link-new-profile.png)

> **Email Notification Note:** Dono cases mein `Save` karne par contractor ko ek **email** jati hai jo unhein batati hai ke unhein **subcontractor ke taur par add** kar liya gaya hai.

---

### 2. How the System Actually Works (ID Resolution, Refresh & Linking)

```mermaid
flowchart TD
    ID["Contractor Shares 32-Character Long Company ID (Not Short ID)"] --> SC{"Existing Profile or New Profile?"}
    SC -->|"Existing Profile"| REP["Replace Sitefotos Contractor ID"]
    SC -->|"New Profile"| PST["Paste into Sitefotos Contractor ID (Do NOT Click Create Sitefotos Account)"]
    REP --> BLUR["Click Outside Text Field"]
    PST --> BLUR
    BLUR -->|"Triggers Database Refresh"| SHRT["Short ID Auto-Updates"]
    SHRT --> SAV["Click Save"]
    SAV -->|"Links Account & Sends Email"| NOTIF["Contractor Receives 'Added as Subcontractor' Email"]
```

#### System Architecture & Rules:
1. **`Long Company ID` (32-char) = Linking Key, `Short ID` = Auto-Resolved Output:**
   - System linking lookup sirf 32-character **Long Company ID** par karta hai; **Short ID** se linking nahi hoti balke Long ID dalne par system database se **Short ID khud nikal kar update** karta hai.
2. **"Click Outside the Field" (Database Refresh Trigger):**
   - Jab aap ID paste/replace karke text field ke bahar click karte hain, toh database refresh trigger hota hai aur `Short ID` update hota hai. Seedha `Save` dabane se pehle field se bahar click karke refresh hone dena zaroori hai.
3. **`Create Sitefotos Account` Button vs Existing ID Paste:**
   - `Create Sitefotos Account` dabane par system Sitefotos mein ek **naya vendor account** bana deta hai aur ID khud bhar deta hai (jaisa UI note mein bhi likha hai). Existing account link karne ke liye is button ko skip karke ID paste karna zaroori hai.
4. **Subcontractor Relationship & Email Trigger:**
   - `Save` karne par dono accounts aapas mein subcontractor link ho jate hain aur contractor ko automatically notification email bheji jati hai.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Contractor se ID mangwate waqt clearly **32-character Long Company ID** mangwayein, warna Short ID kaam nahi karegi.
- Naye profile par ghalti se **`Create Sitefotos Account`** mat dabayein agar contractor pehle se Sitefotos use kar raha hai — warna unka ek alag/duplicate vendor account ban jayega.
- ID paste karne ke baad **field ke bahar click** karke confirm karein ke **`Short ID`** update ho gaya hai, phir **`Save`** karein.

---

## 11. Signing Into the Sitefotos Website and Resetting Your Password

- **Article URL:** https://help.sitefotos.com/articles/website-sign-in-password-reset
- **Last Updated:** December 28, 2026

### Quick Summary (Asaan Lafzon Mein)
Sitefotos ki **website (`www.sitefotos.com`)** aur **mobile app** ke login systems bilkul alag hain:
- **Website (Admins & Office Users):** **Email + Password** se chalti hai.
- **Mobile App (Field Crews):** **Email + Company ID** se chalti hai — **bina kisi password ke** *(dekhein [Signing in to the Sitefotos Mobile App](https://help.sitefotos.com/articles/mobile-app-sign-in))*.

![The Sitefotos sign-in modal with email, password, and Forgot your password link highlighted](./images/general/website-sign-in-forgot-password.png)

---

### 1. Urdglish Guide (Sign In & Password Reset)

#### A. Website Par Sign In Karna
1. `www.sitefotos.com` par jayein aur **Sign in** select karein.
2. Apna **Email address** aur **Password** enter karein.
3. Agar aap naye user hain, toh jab administrator ne aapka account banaya hoga, aapka password **`Sitefotos website login`** subject wali welcome email mein aaya hoga.

#### B. Bhoola Hua Password Reset Karna
1. Sign-in modal par **`Forgot your password?`** (`Forgot Password`) click karein.
2. Apna email address enter karke submit karein.
3. **`noreply@sitefotos.com`** ki taraf se **`Reset Password - Sitefotos`** subject wali email check karein (inbox mein na mile toh **spam folder** dekhein) aur steps follow karein.
4. **Reset Link Expired / Already Used Error:** Agar reset link kholne par likha aaye ke **link expire ho gaya hai ya pehle hi use ho chuka hai** — toh yaad rakhein har link **sirf ek baar** aur **mehdood waqt (limited time)** ke liye kaam karta hai! Usi page par **naya link request karne wala button** click karein, ya agar password pehle hi change kar chuke hain toh seedha **Sign in** karein.

#### C. Agar Reset Email Bilkul Na Aaye Toh Kya Karein?
- Reset email **sirf tabhi aati hai jab diya gaya email kisi active account par registered ho**.
- Agar spelling mein ghalti (typo) ho ya aap woh email daal rahe hon jo administrator ke enter kiye hue address se mukhtalif ho, toh **koi email nahi aayegi**.
- **Hal:** Apne **administrator** se rabta karein — woh confirm kar sakte hain ke aapke account par kaunsa email registered hai, aur team members ke liye Sitefotos se **login email resend** kar sakte hain (jis se **ek naya / fresh password issue** ho jata hai).
- Field crews ko aam taur par website password ki zaroorat hi nahi hoti — mobile app sign-in ke liye [Signing in to the Sitefotos Mobile App](https://help.sitefotos.com/articles/mobile-app-sign-in) dekhein.

---

### 2. How the System Actually Works (Dual Auth & Reset Validation)

```mermaid
flowchart TD
    USR{"User Type / Platform"} -->|"Website (www.sitefotos.com) - Office / Admins"| WEB["Login: Email + Password (Welcome Email: 'Sitefotos website login')"]
    USR -->|"Mobile App - Field Crews"| APP["Login: Email + Company ID (No Website Password Needed)"]
    WEB -->|"Forgot Password"| RST{"Email Matches Active Registered Account?"}
    RST -->|"Yes"| SENT["Sends 'Reset Password - Sitefotos' from noreply@sitefotos.com (Single-Use + Time-Limited Link)"]
    SENT -->|"Link Clicked Later / Twice"| EXP["Shows Expired / Already Used -> Click Request New Link OR Sign In If Already Changed"]
    RST -->|"Typo / Wrong Email / Inactive Account"| NONE["No Reset Email Sent"]
    NONE -->|"Admin Action"| RESEND["Admin Checks Email & Resends Login Email -> Issues Fresh Password"]
```

#### System Architecture & Rules:
1. **Separate Web vs Mobile Authentication:**
   - Website password-based auth use karti hai (`www.sitefotos.com`), jabke mobile app Company ID + email auth use karti hai (crews ko website password ki zaroorat nahi hoti).
2. **Single-Use & Time-Limited Reset Tokens:**
   - Har password reset link **ek hi baar** aur **mehdood time window** tak valid rehta hai. Dobara click ya expiry par page seedha **new link request button** deta hai (ya password pehle change ho chuka ho toh direct login karein).
3. **Active-Account & Exact-Match Filter on Reset:**
   - Password reset sirf active registered email match hone par hi `noreply@sitefotos.com` se mail bhejta hai; mismatch/typo/inactive account par email trigger nahi hoti.
4. **Admin Resend Issues a Fresh Password:**
   - Admin jab team member ka login email Sitefotos se resend karta hai, toh system purane ki bajaye ek **fresh password** issue karta hai.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Field crew ke liye website password reset karne ki zaroorat nahi — unhein mobile app ke liye sirf unka registered email aur **Company ID** chahiye.
- Reset email na mile toh pehle **Spam/Junk** mein `noreply@sitefotos.com` search karein, phir admin se account email verify karwayein.
- Reset link "expired or already used" kahe toh purani mail bar-bar kholne ke bajaye page ke button se fresh link request karein.

---

## 12. I Can't Create an Invoice or Bill for a \$0 Service

- **Article URL:** https://help.sitefotos.com/articles/cant-create-invoice-or-bill-for-0-service
- **Last Updated:** December 19, 2026 (Article note: December 18, 2026)

### Quick Summary (Asaan Lafzon Mein)
Jab aap **Service History** mein kisi zero-price service (jaise **inspection** ya **supervision visit**) ko select karke **Add to invoice** ya **Add to bill** karte hain aur `"no price"` ya `"nothing to bill"` error aata hai, toh iski wajah yeh hoti hai ke us service type ke liye site ke **Pricing Contract** mein koi rate (even **`$0.00`**) set hi nahi hai. Contract mein **`$0.00`** ki row add karke **Save** karte hi system services ko re-price kar deta hai aur `$0.00` ka invoice/bill ban jata hai.

![The Select Invoice Grouping Method window showing no-price and nothing-to-bill messages](./images/general/invoice-zero-service-error.jpg)

---

### 1. Urdglish Guide (Problem, Reason & Fix)

#### A. Masla Kya Aata Hai?
- Aap **Service History** mein services select karke **Add to invoice** ya **Add to bill** click karte hain, lekin invoice ya bill nahi banta, aur window mein messages aate hain jaise:
  - `"Log #16780645: no price"`
  - `"Group 84907 dropped: nothing to bill"`

#### B. Aisa Kyun Hota Hai?
- Sitefotos har invoice aur bill line ki price **Pricing Contract**, **Work Order**, ya **Contractor Pay Rate** se uthata hai.
- Agar reported service ki **service type** site ke pricing contract par hai hi nahi, toh system ko **koi rate nahi milta** — isliye woh **\$0 par bhi** invoice ya bill create nahi kar sakta.

#### C. Fix Karne Ke 4 Steps
1. **Pricing Contracts** mein jayein aur us **site** aur **trade** ke liye **active contract** kholein:
   - **Invoices** ke liye → **Client contract**
   - **Bills** ke liye → **Contractor contract**
2. Crew ne jo service type report ki hai, uske liye contract mein ek **row add** karein aur price **`$0.00`** daal dein.
3. **Save** click karein — **services is nayi row se automatically re-price ho jati hain.**
4. **Service History** mein wapas ja kar services dobara select karein aur **Add to invoice** ya **Add to bill** choose karein.

![Creating Invoices window showing a completed $0.00 invoice](./images/general/invoice-zero-service-created.png)

#### D. `Locked` Services Kaise Move Hoti Hain (`Invoiced` / `Billed`)?
- Aap **`Approved`** ya **`Locked`** status wali services ke liye invoices aur bills bana sakte hain.
- **`Locked`** status service ke **snow totals aur pricing ko freeze** kar deta hai (ek admin usay unlock kar sakta hai).
- Jab aap kisi `Locked` service par invoice ya bill banate hain, toh uska status update hokar **`Invoiced`** ya **`Billed`** ho jata hai (**`Invoiced & Billed`** final status hai).
- **Aisi `Locked` services kaise dhoondein jin par abhi invoice/bill nahi bana?**  
  **Service History** mein ek filtered view banayein:
  - **Status = `Locked`**
  - **Invoice number** (ya **Bill number**) column **empty**

---

### 2. How the System Actually Works (Pricing Resolution & Status Transition)

```mermaid
flowchart TD
    SH["Service History: Select Services -> Add to Invoice / Bill"] -->|"Rate Lookup: Pricing Contract / Work Order / Contractor Pay Rate"| CHK{"Service Type Found With Rate?"}
    CHK -->|"Missing From Contract (No Rate)"| ERR["Dropped: 'no price' / 'nothing to bill' (Cannot Bill Even at $0)"]
    ERR --> FIX["Open Active Client/Contractor Pricing Contract -> Add Service Row at $0.00 -> Save"]
    FIX -->|"Auto Re-Prices Services"| SH
    CHK -->|"Rate Found (Including $0.00) + Status is Approved or Locked"| OK["Creates $0.00 Invoice or Bill"]
    OK -->|"Status Updates"| FIN["Moves to Invoiced / Billed (Final Status: Invoiced & Billed)"]
```

#### System Architecture & Rules:
1. **Missing Rate ≠ `$0.00` Rate:**
   - Billing engine `$0.00` ka invoice/bill **bana sakta hai**, lekin sirf tab jab us service type ka ek **explicit rate (`$0.00`)** contract/work order/pay rate par defined ho. Agar service type contract mein exist hi nahi karti toh engine usay `"no price"` samajh kar group se drop kar deta hai.
2. **Contract Save Triggers Automatic Re-Pricing:**
   - Active pricing contract par `$0.00` row add karke `Save` karne par system un reported services ko us nayi row ke mutabiq **re-price** karta hai, jiske baad woh billing ke liye eligible ho jati hain.
3. **`Locked` Status Freeze & Final Progression:**
   - `Locked` snow totals aur pricing ko lock karta hai (sirf admin unlock kar sakta hai) taake numbers change na hon, lekin invoice/bill creation allow rehti hai — aur invoice/bill bante hi status **`Invoiced`** / **`Billed`** (final: **`Invoiced & Billed`**) mein aage badh jata hai.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Inspections ya supervision visits jaisi zero-charge services report karwani hon toh pehle se active Client/Contractor Pricing Contract mein unki **`$0.00`** row add kar ke rakhein.
- Agar `Locked` services bill hone se reh gayi hon toh **Status = `Locked`** + **empty invoice/bill number** wala filter laga kar check karein.
- Phir bhi issue aaye toh **site**, **service date**, aur error **message ka screenshot** support ko bhejein.

---

## 13. Snow Command Center2: Snow Triggers Now Follow Service Levels

- **Article URL:** https://help.sitefotos.com/articles/snowcommand-snow-triggers-follow-service-levels
- **Last Updated:** December 19, 2026 (Article note: December 2026)

### Quick Summary (Asaan Lafzon Mein)
Pehle **Snow Command Center** site ka snow trigger **Pricing Contract** se uthata tha. Ab **Snow Command Center 2** site ke assigned **Snow Service Level** ko use karta hai taake decide ho sake ke site kis snowfall par storm join karegi (aur storm closeout, forecast card, aur expected vs completed services comparison bhi isi rule par chalta hai).

---

### 1. Prerequisites & Urdglish Guide

**Prerequisites:**
- **Snow Command Center 2**, **Sites**, aur **Snow Bidder** ka access.
- Har site par **`Snow removal` trade** assigned ho (tabhi SCC 2 mein dikhegi).
- Har site par ek **Snow service level** assigned ho.

#### A. Trigger Kaise Calculate Hota Hai?
Service level batata hai ke har snowfall range mein kitni services expected hain (lot plowing, sidewalk clearing, lot deicing, sidewalk deicing — **saari rows count hoti hain**).  
SCC 2 **pehli snowfall band** jahan **kisi bhi service ki quantity `> 0` ho**, usay site ka trigger set karta hai:
- **`0 to 0.99 inch` band mein koi bhi service `> 0`:** **Zero tolerance** (site **0.1 inch** forecast par hi qualifying storm join kar sakti hai).
- **1 inch se neeche kuch nahi, pehli service `1 to 1.99 inch` band mein:** **1 inch trigger**.
- **2 inches se neeche kuch nahi, pehli service `2 to 2.99 inch` band mein:** **2 inch trigger**.

> **2 Bohot Zaroori Rules:**
> 1. **Level Ka Naam Trigger Decide Nahi Karta:** Agar level ka naam `"1-inch Trigger"` hai lekin uske `0-0.99"` band mein deicing `> 0` hai, toh system usay **zero tolerance** treat karega!
> 2. **`0.5` Ka Matlab Zero Tolerance Hai:** `0-0.99` band mein `0.5` dalne se half-inch trigger **nahi** banta — kyunki `0.5 > 0` hai, isliye woh **zero tolerance** hi banta hai.

#### B. Step 1: Service Levels Review Karna (`Snow Bidder`)
1. **`Snow Bidder > Assumptions > Service Levels`** mein jayein.
2. Har level open karke **lowest bands** ki har service row (`Deice Lots`, `Deice Walks`, `Push Lots`, `Push Walks`) check karein.
3. Quantities ko wahi rakhein jo aap actually owe karte hain (agar plowing se pehle deicing chahiye toh earlier trigger sahi hai).

![Service Levels table under Snow Bidder Assumptions showing bands from 0-0.99 to 12+ inches](./images/general/snow-triggers-service-levels.png)

#### C. Step 2: Har Site Check Karna (Single Site vs Bulk Actions)
- **Single Site:** **`Sites`** → site open karein → **Site Information** mein confirm karein ke **`Snow removal` trade** aur sahi **`Snow service level`** selected hai → **`Save`**.

![Site Information showing Snow removal trade and Snow service level selected](./images/general/snow-triggers-site-information.png)

- **Multiple Sites (Bulk Actions):** **`Sites`** page par sites select karein → **`Bulk Actions`** click karein → **`SITE SETTINGS`** ke neeche **`Select Service Level`** choose karein → **`Save`**. *(Sirf jo fields aap fill karenge wahi selected sites par apply hongi.)*

![Bulk Actions modal showing Select Service Level dropdown under Site Settings](./images/general/snow-triggers-bulk-actions.png)

#### D. Storm Kab Open Hota Hai Aur Callouts Kab Jati Hain?
- **72 hours pehle tak:** Forecasts sirf planning ke liye dikhti hain — iska matlab storm open hona ya callout jana **nahi** hai.
- **24 hours ke andar:** Jab **lagatar 2 forecast runs** dono snow start ko 24 hours ke andar aur area mein **>= 1 inch** snow batayein, tab storm khud open hota hai.
- **Storm Open Hone Par:** Jin sites ki forecast unke **apne trigger** ko meet karti hai woh storm mein shamil hoti hain, aur unke assigned **contractor contacts** ko **first readiness callouts** chali jati hain. (**Self-performed sites ko contractor callouts nahi jati.**)
- **1-Inch Area Rule vs Site Trigger:** Area mein storm open karne ka 1-inch rule har site ke apne trigger se **alag** hai — storm open hote hi ek **zero-tolerance site 0.1 inch** par bhi join kar sakti hai!
- **Timing Note:** Callouts hamesha exact 24 hours pehle nahi jati; agar sirf 1 qualifying forecast run aayi ho toh storm agle run ka intezar karta hai.

---

### 2. How the System Actually Works (Service Level vs Pricing Contract Separation)

```mermaid
flowchart TD
    SL["Snow Bidder > Assumptions > Service Levels"] -->|"First Snowfall Band With Any Row Quantity > 0 (Ignores Name; 0.5 > 0)"| TRG["Site Snow Trigger (SCC 2)"]
    SITE["Site Information: Trade = Snow removal + Snow Service Level"] --> TRG
    TRG -->|"Decides"| JOIN["Storm Join + Readiness Callouts + Expected vs Completed Comparison + Closeout"]
    PC["Pricing Contract (Trigger Depth + Depth Tiers)"] -->|"Used For"| REC["Contract Records + Service History Pricing (NOT SCC 2 Storm Triggers)"]
    JOIN -->|"Contractor Site"| CALL["First Readiness Callouts Sent to Assigned Contractor Contacts"]
    JOIN -->|"Self-Performed Site"| NOCALL["No Contractor Callout Sent"]
```

#### System Architecture & Rules:
1. **Service Level vs Pricing Contract Split (Clean Separation of Duties):**
   - **SCC 2 Storms (`Snow Service Level`):** Storm join triggers, forecast cards, expected vs completed service tracking, aur storm closeout chalata hai.
   - **Pricing & Records (`Pricing Contract`):** Contract par **`Trigger Depth`** sirf contract records accurate rakhne ke liye rehta hai, aur **Service History** contract ke **depth tiers** se billing/pricing calculate karta hai.
2. **Minimum Non-Zero Band Scanner:**
   - System level ke naam ko ignore karke lowest snowfall band se scan shuru karta hai aur jahan pehli baar kisi bhi service row (plowing ya deicing, even `0.5`) ki value `> 0` mile, us band ko trigger bana deta hai.
3. **Two-Step Forecast Confirmation + Callout Dispatch:**
   - Planning forecast (72h) callout nahi bhejti; 2 consecutive runs (`<= 24h` + `>= 1"` area) storm open karti hain, phir site-level trigger pass hone par contractor contacts ko readiness callouts dispatch hoti hain (self-performed sites excluded).

---

### 3. Practical Tips (Kaam Ki Baatein)
- Levels ko storm shuru hone se **pehle** review karein, storm ke dauran nahi — khas taur par `0-0.99"` band mein deicing quantity (`0.5` bhi zero-tolerance bana deti hai).
- Level change karne ke baad har site ke **contractor contacts** verify karein taake callouts sahi logon ko jayein.
- Agar site aapke khayal se jaldi storm join kar rahi hai, toh `Snow Bidder > Assumptions > Service Levels` mein uski **lowest bands** (deicing/sidewalk rows) check karein.
- Agar client service level control karta ho aur aap edit na kar sakein toh support se contact karein.

---

## 14. New Release: Resource Catalog, Estimates & Proposal Builder

- **Article URL:** https://help.sitefotos.com/articles/new-release-resource-catalog-estimates-and-proposal-builder
- **Last Updated:** December 19, 2026 (September 18 / September 2026 Feature Release)

### Quick Summary (Asaan Lafzon Mein)
September 2026 release ne Sitefotos ke poore project lifecycle ko aapas mein jor diya hai — **Resource Catalog** & **Custom Service Types** se lekar **AI-powered Estimator**, **Client-Facing Proposal Builder**, aur **Parent/Child Work Orders** tak. Pehli login par ek chhota automated setup wizard aapki purani materials aur services ko naye Resource Catalog mein migrate kar deta hai.

---

### 1. Six Major Updates (Urdglish Guide)

#### 1. The New Resource Catalog (`Resources > Resource Catalog`)
- Purani alag-alag **Services, Equipment, aur Material** libraries ko **ek hi unified hub** mein jama kar diya gaya hai.
- **Categories & Pricing:** Aap **Services**, **Equipment**, **Material**, aur **Labor** ke neeche items bana kar unki internal **Cost** aur customer-facing **Price** set kar sakte hain.
- **Client/Site Specificity & Expiry Dates:** Kisi item ko specific **Client** ya **Site** se link kiya ja sakta hai (`PRICING APPLIES ONLY TO`), aur pricing par **Start/Stop (expiration) dates** bhi lagayi ja sakti hain.

![Resource Catalog table showing Item IDs, Category, Trade, Service Type, Equipment and Materials](./images/general/release-resource-catalog-table.png)

![Resource Catalog New Item and Edit Item modals showing Pricing, Dates, Client and Site specificity](./images/general/release-resource-catalog-item-modal.png)

#### 2. Custom Service Types (`Resources > Service Types`)
- Pre-set service categories ki limit khatam kar di gayi hai — ab aap **unlimited custom Service Types** bana sakte hain (`Service Type Name`, `Trade`, optional `Category`).
- Yeh purani **"Internal Service" library** ko completely replace karta hai.

![Service Types page with Add Service Type modal](./images/general/release-custom-service-types.png)

#### 3. The Upgraded Estimator (`Maps & Estimates > Estimates`)
- Ab estimating ke **3 pathways** hain:
  1. **Snow & Ice Contract** (Snow Estimator — seasonal, per push, per event, T&M)
  2. **Recurring Service Contract** (Landscape, janitorial, facilities)
  3. **One-Time Project** (Enhancements, repairs, installations)
- **AI-Powered Building:** Manually banayein ya job describe karke **AI tool (`Build`)** se draft estimate generate karwayein.
- **Catalog + Ad-Hoc Items:** Seedha **Resource Catalog** se items add karein ya estimate screen chhore bina **ad-hoc (one-time) items** bana lein.

![Estimator modal with Snow & Ice Contract, Recurring Service Contract, One-Time Project and AI job description builder](./images/general/release-estimator-ai-modal.png)

![Resource Catalog items added to Project Estimator with Item Name ad-hoc or list selector](./images/general/release-project-estimator-catalog.png)

#### 4. Client-Facing Proposals (`Proposals`)
- Estimates se seedha customized proposals (`Cover / Header`, `Executive Intro`, `Scope of Work`, `Assumptions`, `Exclusions`, `Commercial Terms`, `Acceptance`) design karke clients ko email karein.
- **Interactive Client Portal:** Client online **Accept & Sign**, **Reject**, **Request Revision** (message ke saath), ya **Download PDF** kar sakta hai. Revision request par aap document update karke resend kar sakte hain.

![Proposal Builder interface showing Section List, Section Editor and Live Preview](./images/general/release-proposal-builder.png)

![Digital Proposal for client review with Accept & Sign, Reject, Request Revision and Download PDF buttons](./images/general/release-client-proposal-portal.png)

#### 5. Parent & Child Work Orders (`Add Workorder`)
- Ek accepted estimate ko multiple **Child Work Orders** mein split kiya ja sakta hai (`Workorder 1`, `Workorder 2`, `Workorder 3`...).
- Har child ko alag contractor ya internal crew ko assign kar sakte hain aur har ek ke **NTEs, Scheduled/Expiry Dates, Form, Cost aur Price** alag manage kar sakte hain — jabke sab ek **Parent Workorder** ke neeche grouped rehte hain.

![Add Workorder modal showing Parent Workorder and three Child Workorders with separate forms, dates, assignees and line items](./images/general/release-parent-child-workorders.png)

#### 6. New `Service Status` Column (`Workorders` Dashboard)
- Workorders list mein naya **`Service Status`** column (`Logged`, `Invoiced`, `Invoiced/Billed`) aur `Invoice #` / `Bill #` columns aapko turant dikhate hain ke work order billing cycle mein kahan tak pahuncha hai.

![Workorders dashboard showing Status, Service Status, Invoice # and Bill # columns](./images/general/release-workorders-service-status.png)

---

### 2. How the System Actually Works (End-to-End Connected Architecture)

```mermaid
flowchart TD
    MIG["First Login: Automated Setup Wizard"] -->|"Migrates Legacy Services & Materials"| RC["Resource Catalog + Unlimited Custom Service Types"]
    RC -->|"Pull Items (Unless Restricted to Different Client/Site)"| EST{"Estimator (Manual or AI Draft)"}
    EST -->|"Path 1 & 2"| ER1["Snow & Ice / Recurring Service Estimate"]
    EST -->|"Path 3"| ER2["One-Time Project Estimate"]
    ER1 --> PROP["Proposal Builder -> Email to Client"]
    ER2 --> PROP
    PROP -->|"Client Portal Action"| PORT{"Client Decision"}
    PORT -->|"Request Revision"| REV["Edit Proposal & Resend"]
    REV --> PROP
    PORT -->|"Accepted / Approved"| UNL["Unlocks Next Step (Nothing Auto-Created Until Clicked)"]
    UNL -->|"For Snow / Recurring (Click Create Contract)"| PC["Pricing Contract"]
    UNL -->|"For One-Time Project (Click Create Work Order)"| WO["Parent / Child Work Orders"]
    WO -->|"Field Execution & Billing"| DASH["Workorders Dashboard: Status + Service Status (Logged -> Invoiced -> Invoiced/Billed)"]
```

#### System Rules & Troubleshooting Logic:
1. **Connected Single-Source Pipeline ("Garbage In, Garbage Out"):**
   - **Resource Catalog** + **Service Types** foundation hain; Estimator, Proposals, Pricing Contracts aur Work Orders sab inhi se data pull karte hain.
2. **Client/Site Scoping Hides Items Automatically:**
   - Agar aapne Resource Catalog mein kisi item par specific **Client** ya **Site** assign kiya hai, toh system us item ko **baaki sab clients/sites ke estimates se hide** kar deta hai! Har jagah dikhane ke liye Client/Site assignment empty chhorein.
3. **Approval Gate + Pathway Restriction on Creation:**
   - **Nothing Auto-Creates:** Proposal `Accepted` hone par next button unlock hota hai, lekin jab tak aap click nahi karte tab tak Contract ya Work Order create nahi hota.
   - **Pathway Lock:**
     - **One-Time Project** estimate (once Proposal is `Accepted`) → **`Create Work Order`** unlock hota hai.
     - **Snow & Ice** / **Recurring Service** estimate → **`Create Contract`** (Pricing Contract) unlock hota hai, Work Order nahi!

---

### 3. Practical Tips (Kaam Ki Baatein)
- Sab se pehle apna **Resource Catalog** aur **Custom Service Types** saaf-suthra setup karein (costs, prices, aur global vs client/site items), phir Estimator aur Proposal Builder bohot fast chalenge.
- Agar Estimator mein koi catalog item na dikhe toh Resource Catalog mein uska **Client / Site filter** check karein.
- Work Order generate na ho raha ho toh 2 cheezein check karein: (1) Estimate **One-Time Project** type ka ho (Snow/Recurring se Pricing Contract banta hai), aur (2) uska **Proposal `Accepted`** ho chuka ho.

---

## 15. Service History Statuses Explained

- **Article URL:** https://help.sitefotos.com/articles/service-history-statuses
- **Last Updated:** December 19, 2026 (Article note: December 18, 2026)

### Quick Summary (Asaan Lafzon Mein)
**Service History** page par har service record ka ek status hota hai jo **3 stages** mein chalta hai:
1. **Logging Statuses** (service kaise aur kahan se log hui)
2. **Review Statuses** (`Approved` ya `Rejected`)
3. **Accounting Statuses** (`Locked`, `Invoiced`, `Billed`, `Invoiced & Billed`)

![The Service History page with one record in Logged status and one in Approved status](./images/general/service-history-statuses.png)
*One record in Logged, one already Approved.*

---

### 1. Three Stages & All Statuses (Urdglish Guide)

#### Stage 1: Logging Statuses (Record Kaise Aaya)
| Status | Asaan Matlab (Urdglish) |
| :--- | :--- |
| **Logged / Logged - Mobile** | Field se mobile app ke zariye service record hui. |
| **Logged - Admin** | Backoffice mein administrator ne service enter ki. |
| **PostDated - Admin** | Administrator ne guzri hui (past) date ke liye service enter ki. |
| **Pending** | Record abhi action ka intezar kar raha hai. |
| **Sent** | Contractor ko ek service email bheji gayi. |

#### Stage 2: Review Statuses (Approve / Reject)
- Kisi bhi logging status se administrator record ko **`Approved`** ya **`Rejected`** par move kar sakta hai.
- **Permission-Gated Reversal:** Decision ko reverse karna role permissions se controlled hota hai — **rejected record ko approve karna** aur **approved record ko reject karna** do **alag-alag permissions** hain jo account administrator har role ko alag deta hai.

#### Stage 3: Accounting Statuses (Lock, Invoice & Bill)
| Status | Asaan Matlab (Urdglish) | Edit / Next Rule |
| :--- | :--- | :--- |
| **Locked** | Approved service ke **snow totals aur pricing ko freeze** karta hai (admin unlock kar sakta hai). | Invoice ya bill banane par status phir bhi `Invoiced` ya `Billed` ho jata hai. |
| **Invoiced** | Record ke liye **invoice** ban chuka hai. | Edit/reject tab tak nahi ho sakta jab tak line invoice se remove na ho. |
| **Billed** | Record ke liye **bill** ban chuka hai. | Edit/reject tab tak nahi ho sakta jab tak line bill se remove na ho. |
| **Invoiced & Billed** | Invoice aur Bill **dono** exist karte hain. | **Final status — iske baad kuch bhi change nahi ho sakta.** |

---

### 2. How the System Actually Works (Eligibility, Locks & Permissions)

```mermaid
flowchart TD
    LOG["Stage 1: Logging (Logged / Logged-Mobile / Logged-Admin / PostDated-Admin / Pending / Sent)"] -->|"Admin Review"| REV{"Approved or Rejected?"}
    REV -->|"Rejected"| REJ["Rejected (Filtered Out of Invoicing; Re-Approve Needs Separate Role Permission)"]
    REV -->|"Approved"| APP["Approved (Editable; Rejecting Needs Separate Role Permission)"]
    APP -->|"Admin Locks"| LCK["Locked (Freezes Snow Totals & Pricing; Fields Read-Only)"]
    LCK -->|"Admin Unlocks"| APP
    APP -->|"Add to Invoice / Bill"| ACC["Invoiced or Billed (Cannot Edit/Reject Until Removed From Document)"]
    LCK -->|"Add to Invoice / Bill"| ACC
    ACC -->|"Both Invoice & Bill Created"| FIN["Invoiced & Billed (Final Immutable Status)"]
```

#### System Architecture & Rules:
1. **Billing Eligibility Filter:**
   - Sirf **`Approved`**, **`Locked`**, **`Invoiced`**, ya **`Billed`** statuses wali services hi invoice aur bill creation ke liye pick ki ja sakti hain.
   - Logging statuses (`Logged`, `Pending`, `Sent`, etc.) aur **`Rejected`** records invoice/bill creation se **automatically filter out** ho jate hain.
2. **Strict Edit Lock (`Locked` & Accounting Statuses):**
   - Jaise hi record **`Locked`** ya kisi **accounting status** mein aata hai, uski fields (**snow totals, event, people, hours**) **koi bhi edit nahi kar sakta**.
   - **Correction Workflow:**
     - Agar record **`Locked`** hai → pehle **`Approved`** par **unlock** karein → fields edit karein → dubara **lock** karein.
     - Agar record **`Invoiced`** ya **`Billed`** hai → pehle us **invoice ya bill document se uski line remove** karein, tabhi edit ya reject possible hoga.
     - Agar record **`Invoiced & Billed`** hai → **locked permanently** (final status; kuch change nahi ho sakta).
3. **Granular Transition Permissions:**
   - Role permissions sirf "edit" tak mehdood nahi hain — **Approved → Rejected** aur **Rejected → Approved** transitions ke liye alag role permissions required hoti hain.

---

### 3. Practical Tips / Common Troubleshooting
- **Record edit kyun nahi ho raha?** Check karein ke status **`Locked`** ya kisi accounting status (`Invoiced`, `Billed`, `Invoiced & Billed`) mein toh nahi.
- **Approve ya Reject button kaam kyun nahi kar raha?** Aapke **role** mein us specific transition ki permission missing hai — account administrator se role permission update karwayein.
- **Record invoicing mein kyun nahi dikh raha?** Woh abhi `Approved` ya `Locked` nahi hua (logging status mein hai ya `Rejected` hai). Pehle approve karein!

---

## 16. Sites: Assign Clients and Managers in Bulk

- **Article URL:** https://help.sitefotos.com/articles/assign-clients-and-managers-in-bulk
- **Last Updated:** December 8, 2026 (Article note: December 2026)

### Quick Summary (Asaan Lafzon Mein)
Ek-ek site khol kar clients ya internal managers lagane ki bajaye ab aap **Sites** page (aur **Contractor Compliance map**) ke **Bulk Actions** dialog se ek hi baar mein **3 Clients (`Client 1–3`)** aur **3 Managers (`Manager 1–3`)** saari selected sites par apply kar sakte hain.

![Bulk Actions dialog showing Client 1-3 and Manager 1-3 assignment slots alongside Site Settings](./images/general/sites-bulk-assign-clients-managers.png)

---

### 1. Prerequisites & Urdglish Guide

**Prerequisites:**
- **Sites** ka access aur assignments edit karne ki permission.
- Jo clients aur managers assign karne hain woh pehle se aapke account mein **contacts** ke taur par maujood hon.

#### A. Sites Page Se Clients Aur Managers Bulk Assign Karna
1. **Sites** par jayein (achha tareeqa: pehle zone ya client se filter kar lein).
2. Jin sites ko update karna hai unke boxes tick karein.
3. **`Bulk Actions`** click karein.
4. **`ASSIGNMENTS`** ke neeche **`Client 1`**, **`Client 2`**, **`Client 3`** aur **`Manager 1`**, **`Manager 2`**, **`Manager 3`** slots mein contacts select karein.
5. **`Save`** click karein — ek hi save mein saari selected sites ke detail pages update ho jate hain.

#### B. Isi Dialog Se Aur Kya-Kya Ho Sakta Hai?
- **Contractor(s):** Add karein — ya neeche **`Replace contractors (instead of adding)`** checkbox tick karke purane contractors replace karein.
- **Site Settings:** `Status`, `Trade(s)`, `Zone`, `Assign Form(s)` / `Unassign Form(s)`, aur snow service level (**`Select Service Level`**) set karein.
- **Contracts:** Selected sites ke liye **`Upload Snow Pricing Contracts`** use karein.

---

### 2. How the System Actually Works (Slot Deduplication & Partial Updates)

```mermaid
flowchart TD
    FLT["Sites Page (or Contractor Compliance Map) -> Filter & Select Sites"] --> BLCK["Open Bulk Actions Dialog"]
    BLCK -->|"Pick Contact in Client 1 or Manager 1"| HIDE["System Hides That Contact From Other Slots (Prevents Duplicate Assignment)"]
    BLCK -->|"Empty Fields Left Blank"| SKIP["Only Filled Fields Apply to Selected Sites"]
    BLCK -->|"Contractor(s) Chosen"| CON{"Replace Contractors Ticked?"}
    CON -->|"No (Default)"| ADD["Adds Contractor(s) to Sites"]
    CON -->|"Yes"| REP["Replaces Existing Contractors"]
    BLCK -->|"Click Save"| APPLY["Applies Assignments (Max 3 Clients + 3 Managers) in One Pass"]
```

#### System Architecture & Rules:
1. **Dynamic Slot Filtering (No Double-Assignment):**
   - Jab aap kisi contact ko ek slot (`Client 1` ya `Manager 1`) mein pick karte hain, toh system us contact ko **baaki slots ke dropdowns se hide** kar deta hai taake same banda ghalti se do baar add na ho.
   - *(Isi wajah se agar koi contact kisi slot mein nahi mil raha, toh ya woh pehle se kisi aur slot mein picked hai, ya contacts mein created nahi hai.)*
2. **Non-Destructive Partial Updates:**
   - Dialog sirf wahi fields apply karta hai jo aapne fill ki hain (`Only the fields you fill are applied`); blank chhori gayi fields existing data ko touch nahi kartin.
   - *(Forms mein bhi same mutual-exclusion rule chalta hai: `Assign Form(s)` mein select kiya gaya form `Unassign Form(s)` se hide ho jata hai, aur `Unassign Form(s)` sirf wahi forms dikhata hai jo selected sites par currently assigned hon.)*
3. **Employee Site Visibility Shortcut:**
   - Kisi employee ki website access sirf kuch sites tak mehdood karni ho, toh ek-ek site kholne ki bajaye Bulk Actions se unhein un sites par **Manager** assign kar dein (details *Limit Which Sites an Employee Can See* mein hain).
4. **Known Fix Note:**
   - *"A contractor came back after I saved clients"* wala issue **Nov 29** ko fix ho gaya tha — agar kabhi dobara dikhe toh site names ke saath support ko batayein.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Hamesha pehle **Sites list ko filter** karein (e.g., zone ya client se), phir Select All karke Bulk Actions chalayein taake ghalti se wrong sites update na hon.
- Naye clients/managers bulk assign karne se pehle check karein ke unke profiles aapke account ke contacts mein bane hue hain.
- Contractors update karte waqt dhyan dein: agar existing contractors ko replace karna hai toh **`Replace contractors (instead of adding)`** tick karna na bhoolein.

---

## 17. How to Contact Support and Track your Requests

- **Article URL:** https://help.sitefotos.com/articles/contact-support
- **Last Updated:** August 16, 2026

### Quick Summary (Asaan Lafzon Mein)
Sitefotos support se rabta karne ke **3 tareeqe** hain aur **sab ek hi queue aur ek hi team** tak pahunchte hain. Chhotay sawalon ke liye pehle `help.sitefotos.com` par Search ya **Ask AI** use karein; ticket banana ho toh Help Center form ya **`support@sitefotos.com`** par email bhejein, aur **`My tickets`** se status track karein.

![The Sitefotos help center home page with its search box](./images/general/help-center-search-contact.png)
*help.sitefotos.com: search first, then raise a request.*

---

### 1. Urdglish Guide (Contact Channels, Tracking & Checklist)

#### A. Search First, Ask Second
- `help.sitefotos.com` par **search box** aur **Ask AI** option hai jo inhi help articles se **citations** ke saath jawab deta hai. "How-do-I" sawalon ke liye yeh reply ka intezar karne se zyada tez hota hai.

#### B. Option 1 — Help Center Se Request Raise Karna
1. `help.sitefotos.com` open karein aur **Contact support** (ya **New request** form) par jayein.
2. **Subject** likhein, **category** choose karein (`General`, `Billing`, `Technical`, ya `Bug report`), aur problem likhein. *(Type karte waqt form khud related articles suggest karta hai.)*
3. Submit karein — replies **email** se aati hain aur un emails par reply karke conversation jari rakhi ja sakti hai.

#### C. Option 2 — Seedha Email Bhejna
- Apne **Sitefotos account wale email address** se **`support@sitefotos.com`** par email bhejein.
- Har email **automatically ek support request** banati hai aur aage ke replies usi same ticket thread se jude rehte hain.

#### D. Requests Track Karna (`My tickets`)
- Help Center par **`My tickets`** page aapke **poore account** ki har ticket dikhata hai (`Open`, `Closed`, aur `All` views ke saath) — taake emails mein dhundne ki bajaye turant status mil jaye.

#### E. Fast Resolution Ke Liye Ticket Mein Kya Likhein?
- Sign-in **email address**
- **Company name** ya **Company ID**
- Exact **site** aur **form names**
- Kya **expect** tha aur uski jagah **kya hua**
- Visual error ho toh **screenshot**
- **Mobile app issue** ho toh: **phone model** aur kya **teammates** ko bhi same masla aa raha hai
- **Golden Rule:** 5 problems ek request mein likhne ke bajaye **ek problem = ek request** rakhein!

---

### 2. How the System Actually Works (Unified Queue & Ticket Threading)

```mermaid
flowchart TD
    Q{"Need Help?"} -->|"How-do-I Question"| AI["help.sitefotos.com Search / Ask AI (Answers With Article Citations)"]
    Q -->|"Help Center New Request Form"| FORM["Categories: General / Billing / Technical / Bug Report (Suggests Articles While Typing)"]
    Q -->|"Email From Registered Account Email -> support@sitefotos.com"| EML["Auto-Creates Support Ticket & Threads Replies"]
    FORM --> QUE["Same Unified Support Queue & Team"]
    EML --> QUE
    QUE -->|"Track Account-Wide"| MT["My Tickets Page: Open / Closed / All Views"]
    QUE -->|"Email Replies"| THR["Reply to Email Keeps Conversation on Same Ticket"]
```

#### System Rules:
1. **Single Unified Queue:** Help Center form ho ya `support@sitefotos.com` email — dono **ek hi queue aur team** mein jate hain (koi channel slow ya alag nahi hai).
2. **Account-Wide Visibility on `My tickets`:** `My tickets` sirf aapki nahi balke **poore account** ki requests (`Open`, `Closed`, `All`) track karne deta hai.
3. **Independent Routing ("One Request Per Problem"):** Har separate ticket alag route aur resolve hota hai, isliye multi-problem ticket ki tarah ek problem doosre ki wajah se block nahi hoti.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Pehle `help.sitefotos.com` par Search / Ask AI check karein.
- Email se ticket banate waqt **apne registered Sitefotos email address** se hi email bhejein taake account ke saath sahi link ho.
- Har alag issue ke liye separate ticket banayein aur mobile issues mein phone model lazmi mention karein.

---

## 18. Backoffice Page Looks Wrong or Data Seems Missing

- **Article URL:** https://help.sitefotos.com/articles/backoffice-page-looks-wrong
- **Last Updated:** August 16, 2026

### Quick Summary (Asaan Lafzon Mein)
Agar backoffice page load hone par aapka known data missing lage, list empty aaye, ya page aise chale jaise aap koi aur user hon — toh yeh data delete hone ki wajah se nahi, balke aksar **stale browser session** ki wajah se hota hai (khas taur par accounts switch karne ya jaldi sign-out/sign-in karne par).

*(Note: Is help article mein website par koi image/screenshot nahi hai.)*

---

### 1. Urdglish Guide (Step-by-Step Fix & Isolation Test)

#### Step 1: Session Reset Karein
1. Sirf tab band karne ki bajaye **`www.sitefotos.com` ke Sign-out option** se properly **Sign out** karein.
2. Browser tab close karein.
3. Ek naya fresh tab kholein, `www.sitefotos.com` par jayein, aur dubara Sign in karein.

#### Step 2: Agar Abhi Bhi Galat Dikhe (Incognito Test + Clear Site Data)
1. Ek **Private ya Incognito window** kholein aur wahan sign in karein.
2. Private window bilkul **clean session** se start hoti hai:
   - **Agar Private window mein page bilkul sahi dikhe:** Samajh jayein ke masla aapke normal browser ki **leftover cookies aur cached data** ka hai.
   - Normal window mein wapas aa kar sirf **`www.sitefotos.com` ki cookies aur cached data clear** karein aur phir sign in karein.

#### Step 3: Jab Masla Session Ka Na Ho (Support Ko Contact Karein)
- Agar **Private / Incognito window mein bhi same masla** dikhe, toh yeh session ka issue nahi hai.
- Support ko yeh **3 cheezein** bhejein taake woh backend/account side trace kar sakein:
  1. **Page name**
  2. **Kya missing hai**
  3. **Sign-in email address**

---

### 2. How the System Actually Works (Diagnostic Isolation Flow)

```mermaid
flowchart TD
    SYM["Backoffice Page Wrong / Empty List / Wrong User Behaviour"] -->|"Most Common After Account Switch or Quick Re-Login"| RST["Sign Out Properly -> Close Tab -> Fresh Tab Sign In"]
    RST -->|"Still Broken?"| INC["Test in Private / Incognito Window (Clean Session)"]
    INC -->|"Looks Right in Incognito"| CLR["Normal Browser Has Stale Cookies/Cache -> Clear Cookies & Cache for www.sitefotos.com -> Re-Sign In"]
    INC -->|"Same Problem in Incognito"| SUP["Not a Session Issue -> Contact Support (Page Name + What Is Missing + Sign-In Email)"]
```

#### System Rules:
1. **Tab Close ≠ Sign Out:** Browser tab close karne se session clear nahi hota; `Sign out` button use karna zaroori hai.
2. **Stale Session Persistence:** Jab aap multiple accounts ke darmiyan switch karte hain ya jaldi se sign out aur sign in karte hain, toh purani cookies/cache linger kar sakti hain even jab page normally load hota dikh raha ho.
3. **Incognito = Clean-Room Test:** Incognito mode leftover cookies/cache ko bypass karke turant prove kar deta hai ke bug **local browser state** mein hai ya **account/server side** par.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Multiple Sitefotos accounts use karte hain toh alag accounts ke liye alag browser profiles ya Incognito use karein taake stale session clash na kare.
- Browser ki poori history delete karne ki zaroorat nahi — sirf **`www.sitefotos.com`** ki cookies aur cached data clear karna kaafi hota hai.

---

## 19. Form Report Links you Receive by Email

- **Article URL:** https://help.sitefotos.com/articles/form-report-links
- **Last Updated:** July 30, 2026 (Article note: July 2026)

### Quick Summary (Asaan Lafzon Mein)
Sitefotos completed form reports email mein **links** ke zariye bhejta hai taake property managers ya clients **bina Sitefotos login kiye** browser mein report ya uski PDF dekh sakein. Har link us ek report ke liye unique aur secure hota hai (`t=` token ke saath).

*(Note: Is help article mein website par koi image/screenshot nahi hai.)*

---

### 1. Urdglish Guide (How Links Work & Troubleshooting)

#### A. Links Kaise Kaam Karte Hain?
- **No Login Needed:** Link khud hi key hai — jis ke paas link hoga woh **sirf woh ek report** dekh sakta hai, uske ilawa account ki koi doosri cheez nahi khulti.
- **Unique Security Token (`t=`):** URL mein ek lamba security token (`t=` wala hissa) hota hai. Koi bhi isay guess ya edit karke doosri report nahi khol sakta.
- **Durable Links:** Same report ka link hamesha wahi rehta hai — jo link pehle kaam kar raha tha woh aage bhi kaam karega, aur original email forward karne par bhi chalta rehta hai.
- **Safety Warning:** Link ko ek chaabi (key) samjhein — sirf sahi logon ko forward karein aur kabhi public jagah post na karein.

#### B. Agar Link Open Na Ho Toh Kya Wajah Ho Sakti Hai?
1. **Link Aadha Cut Gaya Ho (Truncated URL):** Security token lamba hota hai aur kuch email apps lambe links ko tod/wrap kar dete hain → Copy-paste karne ki bajaye **seedha click** karein, ya poora URL **ek piece mein** copy karein.
2. **Purane `fid=` Links Band Ho Chuke Hain (August 1, 2026):** Purane format wale links jin mein `t=` ki bajaye **`fid=`** likha hota tha, **August 1, 2026** se band ho chuke hain → Recent email ka link use karein ya sender company se report **re-send** karwayein.
3. **Report Remove Ho Gayi Ho (`"Not Found"`):** Agar poora aur current (`t=`) link open karne par bhi **`Not Found`** aaye, toh shayad report remove ho chuki hai → sender company ya Sitefotos support se rabta karein.

---

### 2. How the System Actually Works (Token Scope, Deprecation & Failure Modes)

```mermaid
flowchart TD
    LNK["Email Form Report Link"] --> FMT{"URL Parameter Format?"}
    FMT -->|"Old Format: fid= (Before Aug 2026)"| DEP["Deprecated as of August 1, 2026 -> Fails to Open (Ask Sender to Re-Send)"]
    FMT -->|"Current Format: t= (Long Security Token)"| CUT{"Complete URL Preserved?"}
    CUT -->|"Wrapped / Truncated by Email Client"| TRNC["Fails -> Click Directly or Copy Full URL in One Piece"]
    CUT -->|"Full Token Intact"| CHK{"Report Still Exists?"}
    CHK -->|"Yes"| OPEN["Opens Only That Single Report / PDF Without Sitefotos Login"]
    CHK -->|"Removed"| NF["Shows 'Not Found' -> Contact Sender Company or Support"]
```

#### System Architecture & Rules:
1. **Single-Report Token Isolation (`t=`):**
   - Token sirf us **ek specific report** tak scoped hota hai; URL modify ya guess karke kisi aur report tak access nahi mil sakti.
2. **Legacy `fid=` Cutoff:**
   - Purane format wale links jin mein `t=` ki bajaye **`fid=`** tha, **August 1, 2026** se open hona band ho chuke hain; naye ya re-sent emails **`t=`** format use karte hain.
3. **Permanent / Idempotent Link Stability:**
   - Current report ka URL stable rehta hai (forwarding ya baad mein dubara kholne par expire nahi hota jab tak report removed na ho).

---

### 3. Practical Tips (Kaam Ki Baatein)
- Agar kisi client ko purani email se link nahi khul raha, toh URL mein check karein ke **`fid=`** hai ya **`t=`** — agar `fid=` hai toh turant nayi report email re-send karein.
- Link forward karte waqt dhyan rakhein ke public forum ya shared public page par paste na ho, aur email client ne lamba URL do lines mein tod na diya ho.

---

## 20. Why a Contractor is Missing Work Orders

- **Article URL:** https://help.sitefotos.com/articles/contractor-cant-see-work-order
- **Last Updated:** July 30, 2026 (Article note: July 2026)

### Quick Summary (Asaan Lafzon Mein)
Agar aapne work order create karke contractor ko assign bhi kar diya, lekin uski mobile app mein kuch nahi dikh raha — toh iski aksar **2 wajoohaat** mein se ek hoti hai: (1) contractor **site par assigned nahi hai**, ya (2) work order ki **scheduled date future ki hai**.

*(Note: Is help article mein website par koi image/screenshot nahi hai.)*

---

### 1. Urdglish Guide (2 Main Causes + Checklist)

#### Cause 1: Contractor Site Par Assigned Nahi Hai (Sab Se Common Mistake!)
- **Site access** aur **work order assignment** do **bilkul alag** cheezein hain:
  - **Site Access (Site ki Contractor Assignment):** Yeh decide karti hai ke contractor ki app mein woh site (aur us par koi bhi cheez) dikhegi ya nahi.
  - **Work Order Assignment:** Yeh sirf batati hai ke job kis contractor ke liye hai — work order khud se site access nahi deta.
- **Result:** Agar contractor ko work order assign hai lekin woh **site par assigned nahi** hai, toh usay work order bilkul **nazar nahi aayega**.
- **Fix:** Contractor ko **site** par bhi assign karein. Dono honge tabhi app mein dikhega!

#### Cause 2: Scheduled Date Future Ki Hai
- Future scheduled date wala work order **`Scheduled`** status mein rehta hai aur uska form **inactive** hota hai jab tak woh din na aa jaye.
- Us din ke aate hi system khud usay open kar deta hai aur woh app mein appear ho jata hai.

> **Zaroori Side-Effect Warning (All-Contractors Form Sharing):**  
> Jab aap kisi contractor ko site par assign kar dete hain, toh usay us site ke **saare eligible forms** app mein dikhne lagte hain — sirf work order form hi nahi! Agar aap chahte hain ke contractor sirf work order dekhe, toh us site par doosre forms ki **"all contractors" sharing off** rakhein.

#### Quick 4-Point Checklist
1. Kya **contractor ki company** us site par assigned hai?
2. Kya **work order** sahi contractor ko assigned hai?
3. Kya **scheduled date** aaj ki ya past ki hai (future ki toh nahi)?
4. **Phone par:** Kya user **sahi email aur Company ID** se signed in hai, aur kya app ko **freshly reopen** kiya gaya hai?

---

### 2. How the System Actually Works (Two-Key Visibility Gate)

```mermaid
flowchart TD
    WO["Work Order Assigned to Contractor"] --> G1{"Gate 1: Is Contractor Assigned to the Site?"}
    G1 -->|"No"| HID1["Invisible in App (Work Order Does NOT Grant Site Access)"]
    G1 -->|"Yes"| G2{"Gate 2: Scheduled Date <= Today?"}
    G2 -->|"Future Date (Scheduled)"| HID2["Form Inactive & Hidden Until Scheduled Day"]
    G2 -->|"Today or Past (Open)"| G3{"Phone: Correct Email + Company ID & Fresh Reopen?"}
    G3 -->|"Yes"| VIS["Work Order Visible in App"]
    G1 -->|"Yes (Side Effect)"| OTHER["Other Forms on Site With 'All Contractors' Sharing Also Become Visible"]
```

#### System Architecture & Rules:
1. **Two-Key Authorization Model (`Site Access` × `Work Order Assignment`):**
   - Work order ek **form** hai jo kisi **site** aur **assignment** se juda hota hai, lekin mobile app par site ka visibility gate **Site-level Contractor Assignment** se khulta hai. Dono conditions true hongi tabhi job dikhega.
2. **Temporal Gate (`Scheduled` vs `Open`):**
   - Future date wale jobs pre-staged rehte hain (`Scheduled`, form inactive) aur date aane par auto-open hote hain.
3. **Site-Level Form Inheritance:**
   - Site par contractor add karte hi site par shared `"all contractors"` forms bhi inherit ho jate hain — isliye sirf work order dikhane ke liye baaki forms ki sharing restrict karna zaroori hai.

---

### 3. Practical Tips (Kaam Ki Baatein)
- Jab bhi koi contractor kahe *"mujhe work order nahi dikh raha"*, pehle **Site → Contractors** check karein (work order assign hona kaafi nahi hai), phir **Scheduled Date** check karein.
- Subcontractor ko sirf specific work orders dikhane hon toh us site par generic forms ko `"all contractors"` sharing se hata dein.
- Phone par troubleshooting mein app band karke **freshly reopen** karwayein aur Email + Company ID verify karein.

---

## 21. I Can't Add a User Because the Email Is Already in Use

- **Article URL:** https://help.sitefotos.com/categories/general
- **Last Updated:** December 28, 2026 *(Article note: December 22, 2026)*

### Quick Summary (Asaan Lafzon Mein)
Jab aap kisi teammate ya employee ko account mein add karte hain (ya unhein/khud ko **`Role`** dete hain), aur contact form par email ke neeche error aaye: **`"Email already exists"`**, halanke woh banda aapke poore account mein kahin maujood hi nahi — toh iska matlab hai ke **woh email kisi doosre Sitefotos account ke login par pehle se registered hai**. Kyunke Sitefotos mein **ek email ek waqt mein sirf ek hi account login par chal sakta hai**, is guide mein is error ki wajah aur **2 hal (fixes)** samjhaye gaye hain.

---

### 1. Why It Happens & Two Ways to Fix It (Urdglish Guide)

#### Yeh Error Kyun Aata Hai?
- Us bande ne pehle kabhi usi email se apna khud ka **standalone Sitefotos account** banaya tha, **YA**
- Us bande ka login abhi bhi kisi **purane company account** par bana hua hai (maslan koi purana account jo aapki company pehle use karti thi).
- Agar aap Sitefotos Support ko us bande ki email bhejein toh woh check karke bata sakte hain ke woh email kis account par hai *(dekhein [How to Contact Support and Track your Requests](https://help.sitefotos.com/articles/contact-support))*.

#### Before You Start
- Us bande ki **email address** jo aap add karne ki koshish kar rahe hain.
- Us account ka **naam ya main email** jis mein aap usay add karna chahte hain.

---

#### Option 1: Us Email Ko Free Karwayein (`Best Clean Fix`)
1. Sitefotos Support ko contact karein aur dein:
   - Us bande ki **email address**
   - Jis **account** mein aap usay add karna chahte hain uska naam / main email
2. Sitefotos purane login par email badal kar koi aur address kar deta hai, ya band ho chuke purane account se woh login remove kar deta hai. *(Email badalne se us login par li gayi purani **photos ka access barkarar rehta hai**!)*
3. Jab support confirm kar de, toh aap apne account mein us bande ko uski **normal email address** ke saath dubara add kar lein.

---

#### Option 2: Email Alias Se Foran Add Karein (`Immediate Access Without Waiting`)
Agar teammate ko **aaj hi access chahiye** aur aap wait nahi kar sakte:
1. Unki email mein **`@`** se pehle **`+` aur ek number** add kar dein — maslan **`name+1@yourcompany.com`**. Sitefotos isay bilkul naya email address samjhta hai, jabke is par aane wali saari emails **usi purane inbox** mein pahunchti hain!
2. Us **`+1` alias** ke saath us bande ko apne account mein add karein (ya Role assign karein).
3. Us bande ko bata dein ke aage se **usi alias (`name+1@...`) se sign in** kare — unki original email purane login ke saath hi rehti hai.

> **Result:** Us bande ka login aapke account mein ban jata hai aur aap unhein zaroori Role assign kar sakte hain.

---

### 2. How the System Actually Works (Global Login Uniqueness & Resolution Options)

| Approach | Kab Use Karein | System Effect |
| :--- | :--- | :--- |
| **Option 1: Free Up Email via Support** | Jab bande ko apni clean normal email hi rakhni ho aur thoda wait chal sakta ho | Old login par email change ya inactive login delete hota hai; purani **photos ka access preserve** rehta hai |
| **Option 2: `+number` Email Alias (`name+1@...`)** | Jab **aaj hi turant** account login / role chahiye | Sitefotos unique login string manta hai, aur mail server emails same inbox mein deliver karta hai |
| **Global Uniqueness Rule** | Sab Sitefotos logins par laagu | **1 email = 1 Sitefotos login globally** — ek hi company ke ilawa cross-account duplicates bhi blocked hote hain |

```mermaid
flowchart TD
    ERR["Save User / Assign Role Fails: 'Email already exists' (Not Found in Your Account)"] --> WHY{"Email Bound Elsewhere"}
    WHY --> W1["Standalone Sitefotos Account Created Earlier"]
    WHY --> W2["Login Still Active on Older Company Account"]
    W1 --> FIX{"Choose Fix"}
    W2 --> FIX
    FIX -->|"Option 1: Need Normal Email"| SUP["Contact Support (Email + Target Account) -> Support Swaps/Removes Old Login (Photos Preserved) -> Re-Add Normal Email"]
    FIX -->|"Option 2: Need Access Today"| AL["Use Alias Before @ (e.g. name+1@domain.com) -> Routing Stays in Same Inbox -> Sign In With Alias"]
```

---

### 3. Troubleshooting & Related Guides
- **Troubleshooting — "Update ke baad mera Admin role chala gaya aur main khud ko wapas nahi de pa raha":**
  - Mumkin hai aapki email main company account ke bajaye kisi **standalone account** par lagi ho. Support se poochein ke aapki email kis account par hai. Agar aapko pehle se apna required access mil raha hai toh usay waise hi rehne de sakte hain — warna **Option 1** ya **Option 2** use karein!
- **Related Guides:**
  - [Employees: Setup](https://help.sitefotos.com/articles/employees-setup)
  - [Employees: Roles & Permissions](https://help.sitefotos.com/articles/employees-roles-permissions)
  - [Signing Into the Sitefotos Website and Resetting Your Password](https://help.sitefotos.com/articles/website-sign-in-password-reset)
