# starter-kit

A stripped-down, domain-agnostic multi-tenant SaaS and Point-of-Sale (POS) web UI starter kit built with **Bootstrap 5**, **Thymeleaf**, and a lightweight **vanilla JavaScript** helper module (`saas-ui.js`), paired with [`saas-core-lib`](https://github.com/RueCostaUI/saas-core-lib).

## Included Templates & Assets

* **Fragments (`WEB-INF/templates/fragments/navbar.html`)**: Parameterized Bootstrap 5 navigation bar with role-aware links (`SUPER_ADMIN` vs. `SITE_OPERATOR`) and back/dashboard/logout controls.
* **Authentication (`WEB-INF/templates/auth/login.html`, `signup.html`)**: Login and tenant onboarding forms with alert banners, password complexity rules, and live password-match validation.
* **Dashboard (`WEB-INF/templates/dashboard.html`)**: Role-aware overview, active catalog pricing widget, operator sale form with client-side stock guard, and transaction receipt modal.
* **POS & Stock (`WEB-INF/templates/pos/stock-intake.html`, `stock-reconciliation.html`)**: Role-locked branch allocation, supplier auto-code assignment, reverse tax calculation, and shift stock reconciliation.
* **Admin Console (`WEB-INF/templates/admin/admin-console.html`)**: Tabbed admin console with URL tab persistence, KPI metric cards, dual-mode date/amount audit filters, and confirmation modals.
* **Receipts (`WEB-INF/templates/receipts/thermal-receipt.html`)**: 300px monospace thermal receipt layout suited for HTML-to-PDF rendering.
* **Assets (`assets/js/saas-ui.js`, `assets/css/styles.css`)**: Shared client-side helpers for line totals, tax breakdowns, stock guards, vendor code selection, tab state, and filter mode toggles.

## Prerequisites

* **Java:** JDK 17 or higher
* **Build Tool:** Apache Maven 3.8+
* **Server Runtime:** Jakarta EE 10 compatible web container (such as Eclipse GlassFish 7 or Apache Tomcat 10+)
* **Core Library:** [`saas-core-lib`](https://github.com/RueCostaUI/saas-core-lib) installed in your local Maven repository (`~/.m2`)

## Installation & Build

1. Build and install `saas-core-lib` first:

git clone [https://github.com/RueCostaUI/saas-core-lib.git](https://github.com/RueCostaUI/saas-core-lib.git)
cd saas-core-lib
mvn clean install

2. Clone and package starter-kit:

git clone [https://github.com/RueCostaUI/starter-kit.git](https://github.com/RueCostaUI/starter-kit.git)
cd starter-kit
mvn clean package

3. Deploy target/starter-kit.war to your Jakarta EE 10 server (or run directly from Apache NetBeans

Project Structure

```starter-kit/
├── README.md
├── gitignore
├── pom.xml
└── src
    └── main
        └── webapp
            └── assets
                ├── WEB-INF
                │   └── templates
                │       ├── admin
                │       │   └── admin-console.html
                │       ├── auth
                │       │   ├── login.html
                │       │   └── signup.html
                │       ├── dashboard.html
                │       ├── fragments
                │       │   └── navbar.html
                │       ├── pos
                │       │   ├── stock-intake.html
                │       │   └── stock-reconciliation.html
                │       └── receipts
                │           └── thermal-receipt.html
                ├── css
                │   └── styles.css
                └── js
                    └── saas-ui.js
```

Companion Library

Core financial, code-generation, variance-auditing, and password-validation utilities live in saas-core-lib under RueCostaUI.

License

MIT License


<ElicitationsGroup message="Next steps for starter-kit:">
  <Elicitation label="Create and push starter-kit repo" query="Walk me through creating the RueCostaUI/starter-kit repo on GitHub and pushing my project from the terminal."/>
  <Elicitation label="Add MIT LICENSE files to both repos" query="Give me a copy-paste MIT LICENSE file and git commands to add it to both saas-core-lib and starter-kit."/>
  <Elicitation label="Add sample Java servlets or controllers" query="Provide minimal starter Jakarta EE / JAX-RS controller classes so starter-kit runs out of the box on GlassFish 7."/>
</ElicitationsGroup>
