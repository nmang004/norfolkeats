# **Software Requirements Specification (SRS)**

Project Name: Norfolk Restaurant Initiative (NRI) Platform  
Document Version: 2.0 (Master)  
Date: November 30, 2025  
Status: Approved for Development

# **Table of Contents**

1. [Introduction](https://www.google.com/search?q=%231-introduction)  
2. [Overall Description](https://www.google.com/search?q=%232-overall-description)  
3. [System Features: The Central Hub](https://www.google.com/search?q=%233-system-features-the-central-hub)  
4. [System Features: The Restaurant Framework](https://www.google.com/search?q=%234-system-features-the-restaurant-framework)  
5. [Data Requirements](https://www.google.com/search?q=%235-data-requirements)  
6. [Interface Requirements](https://www.google.com/search?q=%236-interface-requirements)  
7. [Non-Functional Requirements](https://www.google.com/search?q=%237-non-functional-requirements)

# **1\. Introduction**

## **1.1 Purpose**

The purpose of this document is to define the comprehensive software requirements for the **Norfolk Restaurant Initiative (NRI)** ecosystem. This ecosystem consists of two distinct software products:

1. **The Main Portal (norfolkeats.org):** A public-facing directory and non-profit resource hub.  
2. **The Restaurant Framework (nri-template):** A standardized, open-source React codebase used to deploy individual websites for beneficiary restaurants.

## **1.2 Scope**

The NRI is a non-profit "Digital Main Street" project. It aims to solve the "Digital Equity Gap" in Norfolk, VA, where independent restaurants lose business to chains due to poor web presence. The software scope includes the frontend architecture, data schema, and deployment strategy for providing free, high-performance websites to these businesses.

## **1.3 Definitions & Acronyms**

* **NRI:** Norfolk Restaurant Initiative.  
* **SPA:** Single Page Application (React-based).  
* **Beneficiary:** The restaurant owner receiving services.  
* **The Hub:** The main directory website.  
* **The Framework:** The re-usable template code for individual sites.  
* **WCAG:** Web Content Accessibility Guidelines (The standard for disability access).  
* **FCP:** First Contentful Paint (A speed metric).

# **2\. Overall Description**

## **2.1 Product Perspective**

The system operates as a **Static Web Ecosystem**. To ensure financial sustainability for the non-profit, the architecture strictly avoids paid server infrastructure. It relies on Client-Side Rendering (CSR) via React and static hosting (Netlify/Vercel/GitHub Pages).

## **2.2 User Classes & Characteristics**

### **2.2.1 The Diner (Public User)**

* **Role:** The end-consumer looking for food.  
* **Context:** 85% Mobile usage. often on cellular data. Impatient.  
* **Needs:** Fast load times, immediate access to menus (no PDFs), and clear location data.

### **2.2.2 The Restaurateur (Beneficiary)**

* **Role:** The client receiving the website.  
* **Context:** Low technical literacy. High stress environment.  
* **Needs:** A "set it and forget it" solution. They will not log in to complex dashboards. Updates are handled via email/form submission to NRI volunteers.

### **2.2.3 The Content Volunteer (Admin)**

* **Role:** Updates the directory and restaurant data.  
* **Context:** Moderate technical literacy.  
* **Needs:** Clear JSON data structures or simple interfaces to update listings.

### **2.2.4 The Developer Volunteer**

* **Role:** Maintains the code.  
* **Context:** Varying skill levels (Bootcamp grads to Senior Devs).  
* **Constraints:** Code must be simple (Vanilla React) to prevent knowledge silos.

## **2.3 Operating Environment**

* **Browsers:** Chrome, Safari (iOS/macOS), Firefox, Edge.  
* **Devices:** Optimized for screens as small as 320px (iPhone SE) and as large as 4k Desktops.  
* **Network:** Must function reasonably well on 3G/4G connections.

# **3\. System Features: The Central Hub**

*This section details the requirements for the main norfolkeats.org website.*

## **3.1 Module A: The Directory Engine**

* **FR-A1 (The Grid):** The system shall display a responsive grid of "Restaurant Cards."  
* **FR-A2 (Card Content):** Each card must display:  
  * Thumbnail Image (Lazy loaded).  
  * Restaurant Name.  
  * Cuisine Tag (e.g., "Seafood").  
  * District Tag (e.g., "Ghent").  
  * Price Tier ($ \- $$$$).  
  * "Verified Local" Badge.  
* **FR-A3 (Filtering):** Users must be able to filter the grid by **Cuisine**, **District**, and **Price** without a page reload.  
* **FR-A4 (Search):** A real-time search bar must filter results based on Restaurant Name and Description.  
* **FR-A5 (Routing):** Clicking a card routes the user to the restaurant's specific URL (external).

## **3.2 Module B: The Resource Portal**

* **FR-B1 (Mission Education):** A static page explaining the "Digital Equity" mission to donors/partners.  
* **FR-B2 (Intake Form):** A link to the Google Form/Typeform for owners to apply for services.  
* **FR-B3 (Asset Download):** A public section allowing owners to download the "NRI Member" window decal PDF and social media assets.

## **3.3 Module C: The Impact Dashboard**

* **FR-C1 (Metrics):** A visualization section displaying:  
  * Counter: "Restaurants Supported" (Manual update).  
  * Counter: "Estimated Savings" (Calculated: Sites \* Avg Agency Cost).  
  * Map: A static visual map showing the density of supported businesses.

# **4\. System Features: The Restaurant Framework**

*This section details the requirements for the nri-template used to build individual sites.*

## **4.1 Architecture Constraints**

* **FR-T1 (One Repo, Many Sites):** The architecture must support cloning the repository and customizing it entirely via a single configuration file (data.json) and Tailwind config themes.  
* **FR-T2 (No Backend):** The site must not require a database connection to load.

## **4.2 Mandatory Page Structure**

* **FR-T3 (Home):** Must include a Hero section, "About Us" snippet, Featured Items, and Footer with Hours/Address.  
* **FR-T4 (Menu):**  
  * Must render menu items as accessible HTML text.  
  * Must support Categories (Starters, Mains, Drinks).  
  * **Strict Prohibition:** No embedding of PDF files as the primary menu view.  
* **FR-T5 (Contact):** Must include an interactive Google Map and tel: hyperlinked phone number.

## **4.3 Theming Engine**

* **FR-T6 (Color Injection):** The system shall utilize Tailwind's configuration to allow a developer to set a "Primary Brand Color" (e.g., colors.brand.500) that propagates to all buttons, links, and accents automatically.

# **5\. Data Requirements**

## **5.1 Data Dictionary (Restaurant Schema)**

The system relies on the following JSON schema. All individual sites must adhere to this structure to ensure future interoperability with the Central Hub.

{  
  "restaurant\_id": "string (slug)",  
  "metadata": {  
    "name": "string",  
    "tagline": "string",  
    "seo\_description": "string (max 160 chars)",  
    "theme\_color": "hex\_code"  
  },  
  "contact": {  
    "phone": "string",  
    "email": "string",  
    "address": {  
      "street": "string",  
      "city": "Norfolk",  
      "state": "VA",  
      "zip": "string",  
      "google\_maps\_link": "url"  
    },  
    "social": {  
      "instagram": "url",  
      "facebook": "url"  
    }  
  },  
  "hours": \[  
    { "day": "Monday", "open": "11:00", "close": "22:00" },  
    { "day": "Tuesday", "open": "11:00", "close": "22:00" }  
    // ...  
  \],  
  "menu": \[  
    {  
      "category\_name": "string",  
      "items": \[  
        {  
          "name": "string",  
          "description": "string",  
          "price": "number",  
          "dietary": \["GF", "V", "VG"\]  
        }  
      \]  
    }  
  \]  
}

# **6\. Interface Requirements**

## **6.1 Visual Design System ("The NRI Look")**

* **Primary Color:** Slate 900 (\#0f172a) \- Used for Navbars, Footers, and Text.  
* **Secondary Color:** Amber 500 (\#f59e0b) \- Used for Primary Buttons and Highlights.  
* **Typography:**  
  * **Headings:** Serif (e.g., *Playfair Display* or *Merriweather*) to evoke tradition/quality.  
  * **Body:** Sans-serif (e.g., *Inter* or *Lato*) for readability.

## **6.2 Hardware Interfaces**

* **Mobile First:** All CSS must be written mobile-first (min-width media queries).  
* **Touch Targets:** All interactive elements (buttons, menu tabs) must have a minimum hit area of 44x44px.

# **7\. Non-Functional Requirements**

## **7.1 Accessibility (Mission Critical)**

* **NFR-01 (WCAG Compliance):** The platform must pass an automated audit (e.g., Axe DevTools) for **WCAG 2.1 Level AA** compliance.  
* **NFR-02 (Keyboard Nav):** All interactive elements must be reachable and usable via Tab key.  
* **NFR-03 (Screen Readers):** All images must have descriptive alt text. Menu items must not be images of text.

## **7.2 Performance**

* **NFR-04 (Lighthouse Score):** The Main Hub and all Framework sites must achieve a Performance score of **90+** on Google Lighthouse.  
* **NFR-05 (Image Optimization):** All images must be served in modern formats (WebP) and properly sized.

## **7.3 Maintainability (The "Bus Factor")**

* **NFR-06 (Language):** The codebase must use standard **JavaScript (ES6+)**. TypeScript is explicitly excluded to maximize the pool of potential volunteers.  
* **NFR-07 (Documentation):** All major components must include JSDoc comments explaining props and logic.