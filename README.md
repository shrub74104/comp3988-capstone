# README #

This paper aims to analyze methods for utilizing survey data to develop robust building energy prediction models. It builds on existing literature by comparing results from studies that use survey data for building energy prediction with our findings. This comparison validates our model architectures and implementations as meeting or exceeding current literature standards. From there, we explore two key hypotheses: first, merging datasets based on common rows does not result in significant loss of information, and second, it is possible to use an NLP encoder to process uncommon rows so that all data is effectively utilized. Merging datasets can be beneficial as it increases the training data size and expands data inclusivity, leading to more robust models.

To achieve this, we begin by cleaning datasets such as CBECS, RECS, and RSBA, training base models on each. We then merge and augment the datasets using common features, train models on the merged data, and apply a vectorizer to the uncommon features to assess performance improvements. The results will allow us to draw conclusions about the best methods and provide recommendations. Additionally, to demonstrate the practical value of our research, we plan to develop a website for survey-based energy prediction.

### What is this repository for? ###

* Quick summary
* Version
* [Learn Markdown](https://bitbucket.org/tutorials/markdowndemo)

### How do I get set up? ###

* Summary of set up
* Configuration
* Dependencies
* Database configuration
* How to run tests
* Deployment instructions

### Contribution guidelines ###

* Writing tests
* Code review
* Other guidelines

### Who do I talk to? ###

* Repo owner or admin
* Other community or team contact