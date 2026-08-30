# Meeting Minutes

## Week 10

### Subject: Client Meeting 9
### Facilitator: Martin 
### Prepared by: Martin 
### Mode: Zoom 
### Date: 10/10/24 
### Time: 4:30pm 
### Attendees: 
- Faham S 
- Martin Soldani 
- Sam Sun 
- Zac Enviah

### Agenda:
1. Update on data cleaning and model performance 
2. Discuss merging strategies for different datasets 
3. Vectorizer application and its potential impact 
4. Plan B strategy for dataset merging 
5. Clarify individual contributions and progress 

### Meeting Notes:

**Data Cleaning and Model Performance:**
- Max finished cleaning the RBSA data.
- Sam mentioned the gradient descent adjustments and how they helped stabilize the model's performance.
- The current model is more stable but doesn't validate well, suggesting the dataset might lack an underlying pattern for the model to capture.
- It was noted that the R^2 score barely exceeds the mean value, indicating minimal improvement and limited pattern recognition in the dataset.

**Challenges with Dataset Merging:**
- Initial attempts at raw merging of the datasets were unsuccessful. Forcibly merging common rows did not yield any valid results.
- The team is now focusing on merging datasets using code books, matching rows based on similar codes. This is a tedious process due to the 800+ columns in the dataset.
- Manual merging by columns has been challenging and hasn’t resulted in significant improvement.

**Plan B: Dataset Merging Strategy:**
- The team proposed Plan B: merging the 2015 and 2020 IECS datasets despite differing columns between the two time periods.
- Despite using fewer features, the merged model is performing exceptionally well, achieving a 0.98% accuracy compared to the baseline model's 0.95%.
- There are concerns about data leakage or overlapping inputs due to the high performance, making it appear "too good to be true."
- The team plans to perform manual inspections to determine if columns between 2015 and 2020 datasets are too similar.

**Model and Dataset Clarifications:**
- Faham was confused about the exact models being used and which datasets were involved. He requested more clarity on member-specific contributions and their progress.
- In the future, we have to stay on high-level presenations, to not make it hard for our client to understand.

**Vectorizer Application and Concerns:**
- The team expressed doubts about the vectorizer’s effectiveness, given that the model is already performing at a high level.
- Concerns were raised that the vectorizer might not improve results significantly, and further improvements seem unlikely at this stage.

**Future Steps and Final Thoughts:**
- There’s skepticism about whether merging will yield substantial results.
- The team decided to try merging the IECS 2015, 2020 datasets and the CBECS 2018, 2022 datasets, followed by a vectorizer approach to each of them.
- The RBSA dataset might be excluded from the main paper due to its poor performance but will be mentioned in the report.

### Action Items:
- Visualize the datasets to better understand patterns and anomalies.
- Max will continue working on merging by code books to see if any viable patterns can be extracted.
- The team will validate if merging the IECS and CBECS datasets is feasible.
- Sam will further investigate the performance issues and potential data leakage concerns.
- Zac to continue work on the website, preparing it for backend interaction.
- Martin to continue Paper and report writing. 
- Each member will document their contributions and provide updates for Faham's review in the next meeting.

### Next Meeting with Client:
- **Date:** 17/10/24 
- **Time:** 4:30pm 
- **Location:** Zoom Meeting
