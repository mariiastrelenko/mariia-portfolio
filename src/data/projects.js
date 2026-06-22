export const projects = [
  {
    title: "LLM Benchmarking",
    slug: "llm-benchmarking",
    description:
      "Evaluated open-source LLMs for Text-to-SQL generation and explored multimodal interpretation of technical documents and manufacturing videos.",
    tags: ["LLMs", "Text-to-SQL", "Gemini", "Ollama", "Python"],
    link: "/projects/llm-benchmarking",

    visual: {
      label: "Text-to-SQL Benchmarking Pipeline",
      description:
        "A reusable evaluation workflow comparing LLM-generated SQL outputs against gold-standard SQL results.",
      image: "/images/llm-pipeline.png",
      imageAlt: "Text-to-SQL benchmarking pipeline visual",
    },

    highlights: [
      {
        label: "My contribution",
        title: "Turned the thesis into a client-focused benchmark",
        text: "Helped shape the project around a practical Flanders Make problem: how LLMs could support manufacturing companies, rather than only comparing models technically.",
      },
      {
        label: "Evaluation design",
        title: "Designed a reusable LLM evaluation logic",
        text: "Contributed to a framework for testing LLM-generated SQL against gold-standard SQL outputs across different prompt context combinations.",
      },
      {
        label: "Key outcome",
        title: "Open-source LLMs showed real business potential",
        text: "The benchmark identified Qwen3-8B as the strongest open-source model and showed that recent LLMs can support internal data access use cases when evaluated carefully.",
      },
    ],

    materials: [
      {
        label: "View Thesis",
        href: "/files/llm-thesis.pdf",
      },
      {
        label: "View Presentation",
        href: "/files/llm-presentation.pdf",
      },
    ],

    meta: [
      "Master’s thesis by Mariia Strelenko and Tibo Goemaere",
      "Ghent University",
      "In collaboration with Flanders Make",
    ],

    overview:
      "This master’s thesis explored how Large Language Models can support manufacturing-related data tasks. The project focused on two areas: structured data access through Text-to-SQL generation, and an exploratory evaluation of multimodal capabilities for interpreting technical documents and manufacturing videos.",

    problem:
      "Manufacturing companies often store valuable knowledge across databases, technical documents, and process videos. However, accessing this information usually requires technical expertise, SQL knowledge, or manual document review. LLMs could potentially make this information more accessible, but their performance needs to be evaluated carefully before they can be trusted in real business workflows.",

    objective:
      "The objective was to develop an automated benchmarking pipeline to evaluate how well open-source LLMs can generate SQL queries from natural language questions. The benchmark compared model performance across different prompt input combinations, SQL difficulty levels, and model families.",

    methodology: [
      "Prepared a benchmark set of natural language questions and gold-standard SQL queries.",
      "Tested 18 open-source LLMs and Gemini 2.5 Flash as a proprietary reference model.",
      "Compared different prompt input combinations, including schema, table descriptions, and example rows.",
      "Generated SQL queries from natural language prompts.",
      "Cleaned and extracted SQL outputs before execution.",
      "Executed generated queries and compared their results with gold-standard SQL outputs.",
      "Evaluated multimodal capabilities on technical documents and manufacturing process videos.",
    ],

    contribution: [
      "Helped define the project direction around a practical client problem: how LLMs could support manufacturing companies.",
      "Proposed and supported the idea of benchmarking LLMs on a custom set of manufacturing-related data tasks.",
      "Contributed to the design of the evaluation framework.",
      "Worked on prompt design, experiment setup, and result interpretation.",
      "Analysed model performance across different input combinations and SQL difficulty levels.",
      "Contributed to the exploratory multimodal evaluation.",
      "Improved the visual presentation of findings.",
      "Translated technical results into clear insights for supervisors and stakeholders.",
    ],

    results: [
      "Gemini 2.5 Flash achieved the strongest overall performance, but was used as a proprietary reference model.",
      "Qwen3-8B was identified as the strongest open-source model in the benchmark.",
      "Models released in 2024 and 2025 generally outperformed older models from 2023.",
      "Schema and table descriptions were especially useful prompt components.",
      "The best-performing prompt combinations often included schema + description or schema + description + rows.",
      "Performance decreased as SQL query difficulty increased, especially for hard questions involving nested logic and advanced SQL structures.",
    ],

    value:
      "The project showed that open-source LLMs are becoming increasingly viable for internal business applications, especially in contexts where companies want to protect sensitive data and reduce reliance on proprietary APIs. It also created a foundation for future work in domain-specific LLM benchmarking, internal SQL assistants, and multimodal AI tools for industrial knowledge access.",
  },

  {
    title: "EV Charging Optimization",
    slug: "ev-charging-optimization",
    description:
      "Optimized EV charging station placement using spatial clustering, demand estimation, and MILP optimization.",
    tags: ["Optimization", "H3 Grids", "MILP", "Geospatial", "Python"],
    link: "/projects/ev-charging-optimization",

    visual: {
      label: "Optimized EV Charging Infrastructure",
      description:
        "Spatial clustering and MILP optimization used to identify where slow and fast chargers should be placed.",
      image: "/images/ev-optimized-map.png",
      imageAlt: "EV charging station optimization map visual",
    },

    highlights: [
      {
        label: "My contribution",
        title: "Worked on clustering, data preparation, and project clarity",
        text: "Researched clustering approaches, supported the use of H3 hexagonal grids, cleaned data, and helped make the project logic clear for the team and final presentation.",
      },
      {
        label: "Core method",
        title: "Turned scattered trip data into planning zones",
        text: "H3 hexagonal grids helped aggregate vehicle trips into interpretable spatial zones for EV demand estimation and charger placement optimization.",
      },
      {
        label: "Business result",
        title: "100% estimated demand coverage",
        text: "The MILP model allocated slow and fast chargers while considering infrastructure feasibility, capacity constraints, and profitability.",
      },
    ],

    materials: [
      {
        label: "View Report",
        href: "/files/ev-report.pdf",
      },
      {
        label: "View Presentation",
        href: "/files/ev-presentation.pdf",
      },
    ],

    meta: [
      "Group project, Ghent University",
      "Predictive and Prescriptive Analytics",
      "Ann Arbor Case",
      "Team: Hang Nguyen, Mariia Strelenko, Tibo Goemaere, Victor Owuor",
    ],

    overview:
      "This project focused on optimizing the placement of electric vehicle charging stations in Ann Arbor, Michigan. The goal was to identify where new slow and fast chargers should be installed in order to satisfy projected EV charging demand, improve infrastructure coverage, and maximize profitability. The project combined spatial clustering, demand estimation, and Mixed-Integer Linear Programming optimization.",

    problem:
      "As electric vehicle adoption increases, cities need charging infrastructure that is not only sufficient in quantity but also strategically placed. Poorly located chargers can leave many drivers underserved, even when charging infrastructure already exists. In Ann Arbor, the existing charging network was not sufficient to meet projected EV demand.",

    objective:
      "The objective was to create a data-driven optimization approach for EV charging infrastructure planning. The project aimed to estimate EV charging demand across the city, aggregate trip and charging data into spatial zones, identify high-demand areas, and optimize how many slow and fast chargers should be installed at each location.",

    methodology: [
      "Divided the city into spatial zones using H3 hexagonal grids.",
      "Compared spatial clustering approaches and selected H3 grids for their uniform coverage, interpretability, and scalability.",
      "Cleaned and prepared vehicle trip data for spatial analysis.",
      "Estimated charging demand using trip patterns and state-of-charge assumptions.",
      "Reassigned demand to zones containing charging stations using trip sequence and proximity logic.",
      "Formulated the placement problem as a Mixed-Integer Linear Programming model.",
      "Optimized the number of slow and fast chargers while considering demand coverage, capacity limits, infrastructure feasibility, and profitability.",
      "Communicated the results through maps, summary metrics, recommendations, and an interactive application created by the team.",
    ],

    contribution: [
      "Worked on the clustering part of the project.",
      "Researched spatial clustering approaches and helped compare possible methods.",
      "Contributed to the selection and explanation of H3 hexagonal grids.",
      "Cleaned and prepared data for analysis.",
      "Helped clarify the project task and requirements for the team.",
      "Supported the team in keeping the methodology aligned with the assignment criteria.",
      "Paid attention to details in the analysis and final presentation.",
      "Prepared and improved presentation materials.",
      "Contributed to the communication of technical results in a clear and business-oriented way.",
    ],

    results: [
      "The optimization model achieved 100% estimated demand coverage.",
      "The project identified high-demand areas with insufficient existing charging infrastructure.",
      "The model optimized the allocation of slow and fast chargers across the city.",
      "For the resolution 8 scenario, the project estimated the need for 1,285 new chargers: 1,079 slow chargers and 206 fast chargers.",
      "The optimized deployment was projected to generate approximately $20M in yearly profit with an initial investment of approximately $1.7M.",
      "The project delivered recommendations for strategic placement of fast chargers and high-demand infrastructure investment.",
    ],

    value:
      "The project showed that charger placement matters more than the total number of chargers alone. Spatial clustering helped transform scattered trip data into actionable planning zones, while optimization modelling supported data-driven infrastructure decisions. The final recommendations could help cities prioritize high-demand zones, deploy fast chargers strategically, and use scenario planning for future EV infrastructure expansion.",
  },

  {
    title: "Box Office Prediction",
    slug: "box-office-prediction",
    description:
      "Predicted movie financial performance using online audience reactions, sentiment analysis, and Random Forest modelling.",
    tags: ["Social Media", "NLP", "Random Forest", "R"],
    link: "/projects/box-office-prediction",

    visual: {
      label: "Online Reactions as Business Signals",
      description:
        "Sentiment shifts, platform discussions, and social media features used to predict movie financial performance.",
      image: "/images/box-office-sentiment-shift.png",
      imageAlt: "Box office prediction social media analytics visual",
    },

    highlights: [
      {
        label: "My contribution",
        title: "Owned the predictive modelling part",
        text: "Developed the Random Forest modelling, compared feature configurations, interpreted the results, and connected the model outputs to business insights.",
      },
      {
        label: "Key insight",
        title: "Sentiment shifts were more useful than static sentiment",
        text: "The project showed that changes in audience perception after release were more informative than overall sentiment scores alone.",
      },
      {
        label: "Business value",
        title: "Moved beyond metrics into recommendations",
        text: "Connected model results with practical studio decisions around word-of-mouth monitoring, opening week engagement, and budget risk.",
      },
    ],

    materials: [
      {
        label: "View Presentation",
        href: "/files/box-office-presentation.pdf",
      },
    ],

    meta: [
      "Group project, Ghent University",
      "Social Media and Web Analytics",
      "Team: Tibo Goemaere, Hang Nguyen, Mariia Strelenko, Xinyi Xu",
    ],

    overview:
      "This project explored whether early online audience reactions can help predict the commercial success of movies. The analysis focused on 93 top-grossing movies released in 2023 and combined social media, review, and box office data to predict movie financial performance. The project included social media exploration, sentiment analysis, topic modelling, hashtag network analysis, and predictive modelling.",

    problem:
      "Movie studios invest heavily in production and marketing, but early prediction of a film’s financial success remains difficult. Traditional indicators such as budget, distributor, genre, and opening week sales are useful, but online audience reactions may provide additional signals about public interest, perception, and word-of-mouth.",

    objective:
      "The objective was to investigate whether online reactions from different platforms could improve the prediction of movie financial performance. The project aimed to collect and combine movie-related data from multiple sources, analyse audience and critic reactions, extract sentiment and text-based features, build a predictive model, and translate results into business recommendations.",

    methodology: [
      "Collected movie financial and metadata from The Numbers.",
      "Gathered movie-related social media and review data from Reddit, Mastodon, Rotten Tomatoes, and Bluesky.",
      "Defined financial performance as Worldwide Gross divided by Production Budget.",
      "Filtered text data using movie-related keywords and aligned it with the early release window.",
      "Explored how different platforms discussed movies such as Wonka, Oppenheimer, Napoleon, Barbie, M3GAN, and Fast X.",
      "Created a hashtag co-occurrence network for Oppenheimer discussions.",
      "Compared sentiment before release and during the first week after release.",
      "Used topic modelling to identify themes in movie discussions.",
      "Developed Random Forest models to predict movie financial performance.",
      "Compared feature configurations including structured movie metadata, sentiment variables, and text embeddings.",
    ],

    contribution: [
      "Actively contributed to the project idea and helped define a feasible research direction.",
      "Helped shape the project story around whether early online reactions can predict box office success.",
      "Was responsible for the predictive modelling part of the project.",
      "Developed the Random Forest modelling part.",
      "Compared different model configurations.",
      "Analysed the value of sentiment features and sentiment shifts.",
      "Interpreted the modelling results.",
      "Translated model results into business insights.",
      "Connected technical findings with practical recommendations for movie studios.",
      "Contributed to the final analytical narrative and presentation structure.",
    ],

    results: [
      "Opening week sales were a strong indicator of financial success.",
      "Sentiment shifts were more informative than static sentiment scores.",
      "Movies with declining sentiment after release tended to perform worse.",
      "Movies with positive sentiment shifts showed stronger potential.",
      "Different platforms emphasized different topics around the same movie.",
      "Budget remained an important risk factor, as high-budget films required stronger initial audience engagement to become profitable.",
      "The final Random Forest model achieved modest predictive performance, with an R² of approximately 0.20 on the validation set.",
    ],

    value:
      "The project showed that early online reactions can provide useful supporting signals, but they should not be used as a standalone prediction tool. The strongest business insight was that studios should monitor early word-of-mouth, track sentiment changes after release, compare discussions across platforms, and interpret social media analytics together with structured business variables such as budget and opening week sales.",
  },

  {
    title: "Sales Volume Prediction",
    slug: "sales-volume-prediction",
    description:
      "Predicted product-level sales for an online sportswear retailer using feature engineering, model comparison, and Gradient Boosting.",
    tags: ["Machine Learning", "Forecasting", "Feature Engineering", "R"],
    link: "/projects/sales-volume-prediction",

    visual: {
      label: "Post-COVID Sales Adjustment",
      description:
        "A targeted adjustment treated 2020 as an outlier and aligned forecasts with expected post-COVID sales trajectories.",
      image: "/images/sales-covid-adjustment.png",
      imageAlt:
        "Observed versus adjusted sales trend for sales volume prediction project",
    },

    highlights: [
      {
        label: "My contribution",
        title: "Engineered features from messy product text",
        text: "Extracted clothing category, sport type, item type, and target audience from product names, brands, categories, and other text-based product fields.",
      },
      {
        label: "Reliability",
        title: "Actively prevented data leakage",
        text: "Reviewed and corrected data preparation logic to ensure the model did not use future information when predicting future sales.",
      },
      {
        label: "Business insight",
        title: "Adjusted the forecast for post-COVID reality",
        text: "Helped identify that 2020 behaved unusually and supported an adjustment so predictions better reflected expected post-COVID sales patterns.",
      },
    ],

    materials: [
      {
        label: "View Report",
        href: "/files/sales-report.pdf",
      },
      {
        label: "View Poster",
        href: "/files/sales-poster.pdf",
      },
    ],

    meta: [
      "Group project, Ghent University",
      "Machine Learning",
      "In-class Kaggle Competition with Crunch Analytics",
      "Team: Bram Van der Linden, Mariia Strelenko, Nilay Capa, Tibo Goemaere, Timmy Kimpe",
    ],

    overview:
      "This project focused on predicting future sales volumes for an online retailer selling sportswear and sports equipment. The goal was to forecast product-level sales for 2021 using historical sales and product data from previous years. The project followed a complete machine learning workflow: data cleaning, feature engineering, time-based splitting, model training, hyperparameter tuning, model comparison, and business recommendation development.",

    problem:
      "Retailers need reliable sales forecasts to plan inventory, manage suppliers, identify high-potential products, and reduce the risk of overstocking or understocking. However, sales prediction is challenging when product information is messy, historical trends are affected by unusual events, and useful features are hidden in unstructured text fields.",

    objective:
      "The objective was to build a machine learning model that could predict annual product sales and support better business decisions for an online retail company. The project aimed to clean and prepare historical sales data, create meaningful predictive features, avoid data leakage, compare multiple machine learning models, and translate model outputs into actionable business recommendations.",

    methodology: [
      "Cleaned historical sales and product data from an online sportswear and sports equipment retailer.",
      "Handled missing values, inconsistent formatting, and text-based product fields.",
      "Created lag features based on sales from previous years.",
      "Engineered year-over-year sales differences and average sales features.",
      "Extracted useful product-level information from product names, brands, categories, and text fields.",
      "Created features related to sport type, item type, clothing category, and target audience.",
      "Used a time-based splitting strategy to avoid data leakage.",
      "Compared multiple machine learning models, including linear models, Random Forest, Gradient Boosting, LightGBM, Support Vector Regression, and Neural Networks.",
      "Evaluated models using RMSE.",
      "Adjusted predictions to better reflect expected post-COVID sales patterns.",
    ],

    contribution: [
      "Worked on data preparation and cleaning.",
      "Extracted meaningful variables from text-based product information.",
      "Engineered features related to clothing category, sport type, item type, and target audience.",
      "Contributed to the development and testing of multiple machine learning models.",
      "Identified the effect of the COVID period on sales patterns.",
      "Supported the decision to adjust predictions to better reflect post-COVID sales expectations.",
      "Carefully reviewed data preparation logic to prevent data leakage.",
      "Checked and corrected parts of the code to ensure future information was not used during training.",
      "Contributed to the interpretation of model results and business recommendations.",
      "Supported the final poster presentation.",
    ],

    results: [
      "Tree-based ensemble methods performed especially well because they could capture non-linear relationships and interactions between product features.",
      "Gradient Boosting achieved the best performance with a validation RMSE of approximately 6.39.",
      "Historical sales features were among the most important predictors.",
      "Product uniqueness was highly informative.",
      "Lag features and average sales helped capture product-level demand patterns.",
      "COVID-period data required careful interpretation.",
      "Engineered features from product text fields improved the analytical value of the dataset.",
    ],

    value:
      "The project showed that reliable sales forecasting depends not only on advanced algorithms, but also on data preparation, leakage prevention, feature engineering, and business context. The model results supported recommendations around inventory planning, supplier monitoring, high-margin product promotion, declining category management, and seasonal campaign planning.",
  },
];