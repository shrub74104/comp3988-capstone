import csv

with open("2012_public_use_data_aug2016.csv","r") as survey_data:
    reader = csv.reader(survey_data)
    cols1 = set(reader.__next__())
with open("cbecs2018_final_public.csv","r") as survey_data:
    reader = csv.reader(survey_data)
    cols2 = set(reader.__next__())
common = cols1.intersection(cols2)
with open("common_columns.txt","w",newline="\n") as column_file:
    for i in common:
        if i.startswith("Z"):
            continue
        if i.endswith("C"):
            if i[:-1] in common:
                continue
        if i.startswith("FINALWT"):
            continue
        column_file.write(i + "\n")
