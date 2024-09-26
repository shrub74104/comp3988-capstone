# README #

This paper aims to analyze methods for utilizing survey data to develop robust building energy prediction models. It builds on existing literature by comparing results from studies that use survey data for building energy prediction with our findings. This comparison validates our model architectures and implementations as meeting or exceeding current literature standards. From there, we explore two key hypotheses: first, merging datasets based on common rows does not result in significant loss of information, and second, it is possible to use an NLP encoder to process uncommon rows so that all data is effectively utilized. Merging datasets can be beneficial as it increases the training data size and expands data inclusivity, leading to more robust models.

To achieve this, we begin by cleaning datasets such as CBECS, RECS, and RSBA, training base models on each. We then merge and augment the datasets using common features, train models on the merged data, and apply a vectorizer to the uncommon features to assess performance improvements. The results will allow us to draw conclusions about the best methods and provide recommendations. Additionally, to demonstrate the practical value of our research, we plan to develop a website for survey-based energy prediction.

## Running the website ##
You can run a HTTP server on localhost by doing the following (based on [this stack overflow post](https://stackoverflow.com/questions/38497334/how-to-run-html-file-on-localhost)):
1. Download and install [Node.js](https://nodejs.org/en)
1. In the console, run `npm install http-server -g`
1. Run `http-server` from the new_website folder
1. Open [localhost:8080](http://localhost:8080) in your browser