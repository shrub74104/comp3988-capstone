# README #

This paper aims to analyze methods for utilizing survey data to develop robust building energy prediction models. It builds on existing literature by comparing results from studies that use survey data for building energy prediction with our findings. This comparison validates our model architectures and implementations as meeting or exceeding current literature standards. From there, we explore two key hypotheses: first, merging datasets based on common rows does not result in significant loss of information, and second, it is possible to use an NLP encoder to process uncommon rows so that all data is effectively utilized. Merging datasets can be beneficial as it increases the training data size and expands data inclusivity, leading to more robust models.

To achieve this, we begin by cleaning datasets such as CBECS and RECS, training base models on each. We then merge and augment the datasets using common features, train models on the merged data, and apply One hot and DistilBERT transformation to each modified dataset to assess performance improvements. The results will allow us to draw conclusions about the best methods and provide recommendations. Additionally, to demonstrate the practical value of our research, we plan to develop a website for survey-based energy prediction.

## system specification ##
All scripts are ran under the envrioments:

OS WSL 2

Python Version Python 3.10

Numpy Version 1.26.4

Pandas Version 2.2.1

Tensorflow Version 2.16.1

Processor AMD Ryzen 7 7800X3D 8-Core Processor 4.20 GHz

RAM 32.0 GB DDR4

GPU RTX 3070
## Running the models##
The notebooks for the models is in models folder. The saved_models subfolder contains saved models in h5 that is used for the webiste. The unused models is for models that is not ultimately used or experiments that have failed. To run any notebook, run by sections by ctrl enter or run all on top, use pip install for any missing libaries

The customModels.py contains the code for the Transformer and MLP model(Linear), it also contains a custom r-squared function and a learning recorder object that is used to record learning records.

The final.ipynb contains the base models with train and plotting functions, and cross validation for all the base RECS and CBECS models.

The final_oh.ipynb is similar to final.ipynb, it in addtion have data transformation according to codebook function and only cross validations for CBECS one hot encoded models.

The final_string.ipynb is based on final_oh.ipynb, it in addtion have DistilBERT in when making the data and cross validations for CBECS DistilBERT models.

The comparisons.ipynb trains all models once and plots the comparison plots.

The merger.ipynb and data_viewer.ipynb helps is used to better understand the datasets, where merger.ipynb specificly designed to check fo data leakage.

All notebooks might take a long time and substantial memory to run. It is also possible for kernel to crash, if this happens, it is recommended to run by important segments.
## Data visualizations ##
Data visualization note book are in data vis folder, it contains the summary of the data and visualization of the normalised data.
## Running the website ##
You can run the website by doing the following:

First install the `flask` and `flask-cors` Python modules:
```shell
pip install flask
pip install flask-cors
pip install pandas
pip install tensorflow
pip install scikit-learn
```

Then run the app when inside website folder:
```shell
python backend.py
```

In your browser, you can then go to http://localhost:5000 to view the site.

## Administration ##
Other folders contains adminstration records and meeting updates