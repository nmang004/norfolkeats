# **Norfolk Restaurant Initiative: Launch Roadmap**

Start Date: December 1, 2025  
Target Launch: January 26, 2026  
Duration: 8 Weeks

## **Phase 1: The Digital Foundation (Weeks 1-3)**

*Focus: Getting the skeleton built and the design system locked in.*

### **Week 1: Setup & Architecture (Dec 1 \- Dec 7\)**

* \[ \] **Repo Init:** Initialize React (Vite) \+ Tailwind project.  
* \[ \] **Design System:** Implement the "Slate Navy & Amber Gold" theme in tailwind.config.js.  
* \[ \] **Routing:** Set up React Router for Home, Directory, and Resources pages.  
* \[ \] **Navigation:** Build the responsive Navbar (Hamburger menu) and Footer.  
* \[ \] **Milestone:** *A clickable site where you can navigate between blank pages.*

### **Week 2: The Directory Engine (Dec 8 \- Dec 14\)**

* \[ \] **Data Structure:** Define the JSON schema for a restaurant (Name, Cuisine, District, Image, Link).  
* \[ \] **Component Build:** Create the RestaurantCard and FilterBar components.  
* \[ \] **Mock Data:** Populate with 10 fake restaurants to test the layout.  
* \[ \] **Milestone:** *A working, filterable grid of restaurants.*

### **Week 3: The Mission Pages (Dec 15 \- Dec 21\)**

* \[ \] **Home Page:** Build the Hero section ("Savor the Spirit") and Mission Statement.  
* \[ \] **Resources Page:** Build the "For Owners" section with download buttons for assets.  
* \[ \] **Accessibility Audit:** Run the first Lighthouse check to ensure colors are accessible.  
* \[ \] **Milestone:** *The site looks like a real organization, even with fake data.*

## **Phase 2: Content & Community (Weeks 4-6)**

*Focus: Replacing "Lorem Ipsum" with real stories and real restaurants.*

### **Week 4: The Holiday Push / Data Entry (Dec 22 \- Dec 28\)**

*Note: Low code intensity week due to holidays.*

* \[ \] **Data Gathering:** Compile the list of the "First 20" Founding Member restaurants.  
* \[ \] **Asset Creation:** Use Nana Banana/Midjourney to generate generic "Norfolk Vibe" images for the UI.  
* \[ \] **Copywriting:** Write the final draft of the "Digital Equity" mission text.

### **Week 5: Integration (Dec 29 \- Jan 4\)**

* \[ \] **Real Data Injection:** Replace the mock JSON with the real list of the First 20 restaurants.  
* \[ \] **Impact Dashboard:** Build the simple metrics section (e.g., "0 Fees Charged").  
* \[ \] **SEO Setup:** Add meta tags, open graph images (for social sharing), and sitemap.xml.

### **Week 6: The "Soft Launch" (Jan 5 \- Jan 11\)**

* \[ \] **Deploy:** Push the build to Netlify/Vercel (password protected or hidden URL).  
* \[ \] **Board Review:** Send the link to stakeholders/partners for feedback.  
* \[ \] **Mobile Stress Test:** Test the site on an actual iPhone and Android device (not just the browser inspector).  
* \[ \] **Milestone:** *The site is live on the web, but not public.*

## **Phase 3: Launch Prep (Weeks 7-8)**

*Focus: Polish, bug fixing, and marketing.*

### **Week 7: Polish & QA (Jan 12 \- Jan 18\)**

* \[ \] **Bug Bash:** Fix any broken links, typos, or layout shifts.  
* \[ \] **Performance:** Optimize images (convert to WebP) to hit that 90+ Lighthouse score.  
* \[ \] **Legal:** Add "Terms of Service" and "Privacy Policy" (Standard non-profit boilerplate).

### **Week 8: GO LIVE (Jan 19 \- Jan 26\)**

* \[ \] **Domain Switch:** Point norfolkeats.org (or similar) to the Netlify production build.  
* \[ \] **Social Media Blast:** Announce the launch on Instagram/Facebook.  
* \[ \] **Press Release:** Send the "Digital Equity" story to local Norfolk news outlets.  
* \[ \] **Launch Party:** (Optional) A small meetup at one of the member restaurants.

## **Critical Path Risks (What could go wrong?)**

1. **Content Delay:** Waiting for restaurants to send logos/photos.  
   * *Mitigation:* Use high-quality stock/AI placeholders if they are slow. Don't let their delay stop the code.  
2. **Scope Creep:** Trying to add "User Login" or "Reviews."  
   * *Mitigation:* Strictly adhere to the SRS. No logins for V1.  
3. **Volunteer Drop-off:** If you get busy.  
   * *Mitigation:* The "Vanilla React" choice means you can pause for a week and pick it up easily without relearning complex logic.