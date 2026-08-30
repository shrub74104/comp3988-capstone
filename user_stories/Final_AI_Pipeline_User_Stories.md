### **User Story 1: As an AI Engineer**  
| **User Story**                                                                                                      | **Acceptance Criteria**                                                                                                                                                       |  
|--------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|  
| "As an AI Engineer, I want to compare different models (Transformer, MLP, SVM, XGBoost) on a dataset to find the best model for specific data formats." | The system must train and evaluate each model, log their performance, and present a comparison of accuracy, R-squared, and training time in visualizations.                      |  

### **User Story 2: As an AI Researcher**  
| **User Story**                                                                                                      | **Acceptance Criteria**                                                                                                                                                       |  
| "As an AI researcher, I want to compare the effects of merging datasets using different techniques to see if merging improves model performance." | The system must support merging by common columns and padding uncommon columns, train models on merged data, and show side-by-side performance comparisons.                     |  

### **User Story 3: As an AI Engineer**  
| **User Story**                                                                                                      | **Acceptance Criteria**                                                                                                                                                       |  
| "As an AI Engineer, I want to apply one-hot encoding and embeddings (DistilBERT) to categorical and text data to assess their impact on model performance." | The system must apply one-hot encoding and embeddings to relevant data, train models on transformed and untransformed datasets, and compare their performance.                  |  

### **User Story 4: As an AI Researcher**  
| **User Story**                                                                                                      | **Acceptance Criteria**                                                                                                                                                       |  
| "As an AI Researcher, I want to compare one-hot encoding vs. embeddings (DistilBERT) for text data to choose the best method." | The system must allow model training on both one-hot encoded and embedding-transformed data, and present a comparison of their performance using metrics like accuracy and R-squared. |  

### **User Story 5: As a Data Engineer**  
| **User Story**                                                                                                      | **Acceptance Criteria**                                                                                                                                                       |  
| "As a Data Engineer, I want to clean datasets by removing columns with missing values and converting text to numeric values for training." | The system must remove columns with >50% missing data, convert text to numeric values, and provide a summary of the cleaned dataset for further processing.                     |  

### **User Story 6: As a Data Analyst**  
| **User Story**                                                                                                      | **Acceptance Criteria**                                                                                                                                                       |  
| "As a Data Analyst, I want to execute survey dataset visualization techniques regarding our proposal datasets (RECS, CBECS) and make them as user friendly as possible, demonstrating helpful trends and patterns." | Comprehensive dataset visualization graphs are presented for each used dataset. They are easy to interpret for readers of the paper.                                            |  

### **User Story 7: As a Data Engineer**  
| **User Story**                                                                                                      | **Acceptance Criteria**                                                                                                                                                       |  
| "As a Data Engineer, I want to summarize the findings of the survey dataset visualization and analysis for inclusion in the research paper." | Comprehensive interpretation and summary of each data visualization, helping the reader understand the implications of our chosen datasets.                                      |  

### **User Story 8: As an AI Researcher**  
| **User Story**                                                                                                      | **Acceptance Criteria**                                                                                                                                                       |  
|--------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|  
| "As an AI Researcher, I want the AI models to complete training efficiently so that I can analyze results without excessive delays." | The AI models must complete training within 12 hours using the specified hardware and datasets.                                                                                 |  

### **User Story 9: As an AI Researcher**  
| **User Story**                                                                                                      | **Acceptance Criteria**                                                                                                                                                       |  
| "As an AI Researcher, I want the AI pipeline to be scalable so that it can handle larger datasets in future studies." | The pipeline should handle datasets up to 2 times the current size without causing a significant performance drop.                                                              |  

### **User Story 10: As an AI Researcher**  
| **User Story**                                                                                                      | **Acceptance Criteria**                                                                                                                                                       |  
| "As an AI Researcher, I want the AI pipeline to be reproducible so that the same results can be obtained when the experiments are rerun." | The pipeline must provide detailed logs and configuration files that allow identical results when rerun.                                                                        |  
