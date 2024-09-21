# Meeting Minutes

## Week 8 

### Subject: Client Meeting 7
### Facilitator: Martin
### Prepared by: Martin
### Mode: Zoom
### Date: 19/9/24
### Time: 4:30pm

### Attendees:
- Faham Tahmasebinia
- Martin Soldani
- Sam Sun

#### Absentees
- Max Geddes (due to external academic commitment)
- Zac Enviah (same reason)

### Agenda:
1. Task assignment and progress update
2. Dataset merging difficulties
3. Overfitting problem in the vectorizer
4. Epochs and model convergence criteria
5. Hyperparameter tuning and test set creation
6. Data visualisation, cleaning, and feature selection
7. Website development
8. Assumptions and limitations

### Meeting Notes:

#### 1. Task assignment and progress update
- **Discussion:** We gave Faham a quick update on how tasks have been assigned to each group member. Sam showed the current presentation to the client, demonstrating that the models are performing well.
- **Decisions:** Continue with the assigned tasks.
- **Action Items:** None.

#### 2. Dataset merging difficulties
- **Discussion:** We discussed the difficulties encountered in merging datasets, which may require manual assessment. The vectorizer, which standardizes free user input, stabilizes on R² by the end of training but is overfitting significantly.
- **Decisions:** Explore potential solutions to mitigate overfitting.
- **Action Items:** Research ways to address overfitting.

#### 3. Overfitting problem in the vectorizer
- **Discussion:** The vectorizer overfits, so solutions are required.
- **Decisions:** Investigate methods to prevent overfitting, such as regularization techniques.
- **Action Items:** Implement regularization in the vectorizer model.

#### 4. Epochs and model convergence criteria
- **Discussion:** We discussed the convergence point of epochs and the criteria that determine model convergence. Sam explained the concept of epochs to Faham.
- **Decisions:** Define clear convergence criteria for the models.
- **Action Items:** Establish criteria for model convergence in future training sessions.

#### 5. Hyperparameter tuning and test set creation
- **Discussion:** Hyperparameter tuning was discussed, with some questions raised about its importance in answering our research question. Additionally, test sets need to be created for the vectorizer (free user text to number conversion).
- **Decisions:** Hyperparameter tuning is important but does not directly answer the research question.
- **Action Items:** Create test sets for the vectorizer.

#### 6. Data visualisation, cleaning, and feature selection
- **Discussion:** We need better visualisation for the dataset, which will be a key component of the paper. Scripts for cleaning the dataset were uploaded to Bitbucket. Max is working on converting text ranges to numerical values. Splitting the dataset into multiple categorical datasets and handling multiple columns (dropdown answers) were also discussed. Feature selection using PCA is planned for the RECS and CBECS datasets.
- **Decisions:** Focus on improving visualisation and feature selection.
- **Action Items:** Continue visualisation work and PCA-based feature selection.

#### 7. Website development
- **Discussion:** The website development is ongoing, and assumptions and limitations of the datasets need to be included.
- **Decisions:** Document assumptions and limitations in the research paper.
- **Action Items:** Include assumptions and limitations on the website.

#### 8. Assumptions and limitations
- **Discussion:** Assumptions and limitations regarding our datasets were discussed. We acknowledged the need to clearly state these in our work to manage expectations.
- **Decisions:** Assumptions and limitations will be explicitly addressed in both the paper and website.
- **Action Items:** Draft a section outlining dataset assumptions and limitations.

### Tasks:
- Visualise datasets better through visuals.
- Max to add code that converts text ranges into numbers.
- Split the dataset into categorical subsets.
- Handle multiple columns with dropdown answers.
- Tune hyperparameters for the models.
- Create test sets for the vectorizer.
- Finalize paper sections on literature review and dataset visualisation.
- Feature selection for RECS and CBECS data using PCA.
- Continue website development.
- Document assumptions and limitations of the datasets.
