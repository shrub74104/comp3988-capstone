import csv

with open("columns.txt","w",newline="\n") as column_file:
    with open("rbsa_survey_openny_dataset_final.csv","r") as survey_data:
        reader = csv.reader(survey_data)
        columns = reader.__next__()
        for i in columns:
            column_file.write(i + "\n")
