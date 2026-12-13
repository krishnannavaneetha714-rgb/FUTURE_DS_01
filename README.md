# FUTURE_DS_01: Business Sales Performance Dashboard

## 📌 Future Interns – Data Science & Analytics Internship

### 🔹 Internship Task Information

| Details | Information |
|---|---|
| Internship Track | Data Science & Analytics |
| Task Number | Task 1 |
| Task Name | Business Sales Performance Analytics |
| Repository Name | FUTURE_DS_01 |
| Developed By | NAVANEETHA KRISHNAN C |
| CIN ID | FIT/NOV267/DS24633 |

---

## 🧾 Project Description

This project analyzes the Superstore sales dataset and turns it into an interactive web dashboard that shows how the business is performing.

The dashboard gives a complete overview of sales through KPI cards, charts, rankings and regional analysis. It opens with the Superstore dataset already loaded, and anyone can upload their own dataset at any time.

**Objectives:**

- Identify revenue and profit trends
- Highlight top-selling products and categories
- Analyze high-performing and weak regions
- Understand how discounts affect profit
- Generate clear business recommendations

---

## 🎯 Project Objectives

✅ Analyze overall sales performance  
✅ Identify the most profitable categories and regions  
✅ Discover top products and loss-making sub-categories  
✅ Measure the impact of discounts on profit  
✅ Generate actionable business insights  
✅ Create a professional and client-ready dashboard  

---

## 🛠️ Tools & Technologies Used

| Tool / Technology | Purpose |
|---|---|
| HTML5 & CSS3 | Page structure, layout, light and dark themes |
| JavaScript (ES6) | Data processing, KPI calculations, interactions |
| Chart.js | Interactive charts |
| SheetJS (xlsx) | Reading .xls, .xlsx and .csv files |
| Microsoft Excel | Source dataset (Sample - Superstore) |

---

## 📂 Repository Structure

```
FUTURE_DS_01/
│
├── index.html            (landing page)
├── dashboard.html        (analytics dashboard)
│
├── css/
│   ├── base.css          (shared design language)
│   ├── landing.css       (landing page theme)
│   └── dashboard.css     (dashboard theme)
│
├── js/
│   ├── app.js            (data loading, analytics, charts)
│   ├── theme.js          (light / dark switch)
│   └── default-data.js   (built-in Superstore dataset)
│
├── screenshots/
│   ├── landing.png
│   ├── overview.png
│   └── profitability.png
│
├── README.md
└── LICENSE
```

---

## 📷 Dashboard Preview

### 🖥️ Executive Overview

![Executive Overview](screenshots/overview.png)

### 📉 Profitability Analysis

![Profitability Analysis](screenshots/profitability.png)

### 🏠 Landing Page

![Landing Page](screenshots/landing.png)

---

## 📈 Dashboard KPIs

| KPI | Value |
|---|---|
| 💰 Total Revenue | $2.33M |
| 📈 Total Profit | $292.3K |
| 🛒 Unique Orders | 5,111 |
| 📦 Quantity Sold | 38,654 |
| 🧾 Average Order Value | $455.20 |
| 📊 Profit Margin | 12.6% |

---

## 📊 Dashboard Features

### 🔹 Dataset
- Superstore dataset loads automatically on open (10,194 records, 21 columns)
- **Upload Your Dataset** supports .csv, .xls and .xlsx files
- One click back to the default dataset

### 🔹 Revenue Over Time
- Revenue by year: 2023 $494K, 2024 $473K, 2025 $614K, 2026 $746K
- Growth of about 30% in 2025 and 21% in 2026
- Peak month: November 2026 ($118.5K)

### 🔹 Revenue by Category
- Technology leads with $839.9K (36.1% of revenue) at a 17.4% margin
- Furniture earns $754.7K but only a 2.6% margin
- Office Supplies earns $731.9K at a 17.2% margin

### 🔹 Revenue by Region
- West leads with $739.8K and a 15.0% margin
- East follows with $691.8K (13.7% margin)
- Central has the thinnest margin at 7.9%

### 🔹 Product Intelligence
- Top product: Canon imageCLASS 2200 Advanced Copier ($61.6K in sales)
- Sortable ranking of products by sales and profit
- Export products to CSV

### 🔹 Profitability Analysis
- 1,415 line items discounted 30% or more lost $136,021 in total
- Loss-making sub-categories: Tables (-$17,753), Bookcases (-$3,632), Supplies (-$1,171)

### 🔹 Pages and Controls
- 7 pages: Dataset, Executive Overview, Sales Performance, Product Intelligence, Regional Performance, Profitability, Strategic Insights
- Filters by year, region and category
- Rotating 3D revenue skyline and layered revenue stack
- Light and dark theme, print report

---

## 💡 Business Recommendations

✅ Review discounts above 30%, they are the biggest profit leak  
✅ Re-price or review Tables, Bookcases and Supplies  
✅ Improve the Furniture margin (2.6% against 17.4% for Technology)  
✅ Investigate why Central has the lowest margin  
✅ Keep investing in Technology and the West region  
✅ Track monthly revenue to plan stock for peak months  

---

## 🧹 Data Validation on Every Load

- Required columns checked: Order ID, Order Date, Sales, Profit
- Optional columns detected: Segment, Region, Category, Sub-Category, Product Name, Quantity, Discount
- Dates converted to a proper format
- Invalid rows skipped and counted
- Missing cells and duplicate rows counted

Result for the Superstore dataset: 10,194 records, 21 columns, 0 missing cells, 0 duplicate rows, 0 rows skipped.

---

## 📚 Skills Gained

✅ Business Analytics  
✅ KPI Analysis  
✅ Dashboard Development  
✅ Data Validation  
✅ JavaScript Data Visualization  
✅ Insight Generation  
✅ Responsive UI Design  
✅ Business Reporting  

---

## 🚀 Project Outcome

✔ Delivered a professional interactive dashboard  
✔ Generated actionable insights for business growth  
✔ Supported data-driven decision-making  
✔ Portfolio-ready project for internship evaluation  

---

## ⚠️ Challenges Faced

- Handling different file formats and column names
- Keeping a large dataset fast in the browser
- Designing clear visualizations
- Balancing dashboard aesthetics with clarity

---

## 📌 Future Improvements

- Predictive sales forecasting
- Customer segmentation analysis
- Support for more data sources
- Real-time dashboard integration

---

## ▶️ How to Run

1. Download or clone the repository
2. Open `index.html` in a browser, or run `python3 -m http.server 8000` and open http://localhost:8000
3. Click **Open dashboard**, the Superstore dataset is already loaded
4. Use **Upload Your Dataset** to analyze your own file

---

## 👨‍💻 Author

**YOUR NAME**  
🎓 YOUR DEGREE  
🏫 YOUR COLLEGE  

---

## ⭐ Acknowledgement

This project was completed as part of the Future Interns – Data Science & Analytics Internship Program.

Special thanks to Future Interns for providing practical industry-oriented learning opportunities.
