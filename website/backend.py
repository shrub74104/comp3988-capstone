from flask import Flask, request, jsonify,render_template, url_for, redirect
from flask_cors import CORS
from tensorflow.keras.models import load_model
import pandas as pd
import tensorflow.keras.backend as K
from sklearn.preprocessing import StandardScaler

def r_squared(y_true, y_pred):
    ss_res = K.sum(K.square(y_true - y_pred)) 
    ss_tot = K.sum(K.square(y_true - K.mean(y_true))) 
    return 1 - ss_res / (ss_tot + K.epsilon())

recs20 = pd.read_csv('../datasets/recs2020_public_v7.csv').drop(columns=['DOEID'])
recs20 = recs20.drop(columns=['BTUELSPH', 'BTUELCOL', 'BTUELWTH', 'BTUELRFG', 'BTUELRFG1', 'BTUELRFG2', 'BTUELFRZ', 'BTUELCOK', 'BTUELMICRO', 'BTUELCW', 'BTUELCDR', 'BTUELDWH', 'BTUELLGT', 'BTUELTVREL', 'BTUELTV1', 'BTUELTV2', 'BTUELTV3', 'BTUELAHUHEAT', 'BTUELAHUCOL', 'BTUELCFAN', 'BTUELDHUM', 'BTUELHUM', 'BTUELPLPMP', 'BTUELHTBPMP', 'BTUELHTBHEAT', 'BTUELEVCHRG', 'BTUELNEC', 'BTUELOTH', 'DOLELSPH', 'DOLELCOL', 'DOLELWTH', 'DOLELRFG', 'DOLELRFG1', 'DOLELRFG2', 'DOLELFRZ', 'DOLELCOK', 'DOLELMICRO', 'DOLELCW', 'DOLELCDR', 'DOLELDWH', 'DOLELLGT', 'DOLELTVREL', 'DOLELTV1', 'DOLELTV2', 'DOLELTV3', 'DOLELAHUHEAT', 'DOLELAHUCOL', 'DOLELCFAN', 'DOLELDHUM', 'DOLELHUM', 'DOLELPLPMP', 'DOLELHTBPMP', 'DOLELHTBHEAT', 'DOLELEVCHRG', 'DOLELNEC'])
recs_target = ['KWHCDR', 'KWHSPH', 'KWHCFAN', 'KWH', 'KWHNEC', 'KWHPLPMP', 'KWHAHUHEAT', 'KWHCOL', 'KWHTVREL', 'KWHHTBHEAT', 'KWHCW', 'KWHAHUCOL', 'KWHCOK', 'KWHFRZ', 'KWHRFG2', 'KWHDWH', 'KWHHUM', 'KWHRFG1', 'KWHTV1', 'KWHLGT', 'KWHRFG', 'KWHMICRO', 'KWHWTH', 'KWHHTBPMP', 'KWHDHUM', 'KWHTV2']
recs_output = recs20[recs_target]
recs_input = recs20.drop(columns=recs_target)

non_numeric_columns = recs_input.select_dtypes(exclude=['number']).columns
recs_input = pd.get_dummies(recs_input, columns=non_numeric_columns)
scaler_recs = StandardScaler()
scaler_recs.fit_transform(recs_input)

scaler_y_recs = StandardScaler()
scaler_y_recs.fit_transform(recs_output)
default_recs = recs_input.mean().to_dict()


cbecs12 = pd.read_csv('../datasets/2012_public_use_data_aug2016.csv').drop(columns=['PUBID'])
cbecs12 = cbecs12.drop(columns=['ELBTU', 'ELEXP', 'ELHTBTU','ELCLBTU','ELVNBTU','ELWTBTU','ELLTBTU','ELCKBTU','ELRFBTU','ELOFBTU','ELPCBTU','ELOTBTU'])
cbecs_target = ['FINALWT', 'ELCNS']
cbecs_output = cbecs12[cbecs_target]
cbecs_input = cbecs12.drop(columns=cbecs_target)

scaler_cbecs = StandardScaler()
scaler_cbecs.fit_transform(cbecs_input)

scaler_y_cbecs = StandardScaler()
scaler_y_cbecs.fit_transform(cbecs_output)
default_cbecs = cbecs_input.mean().to_dict()


model_recs = load_model('../models/saved_models/recs20.h5', custom_objects={'r_squared': r_squared})
model_cbecs = load_model('../models/saved_models/cbecs12.h5', custom_objects={'r_squared': r_squared})

print('starting...')
app = Flask(__name__)
CORS(app, origins=['http://localhost:5000'])
@app.route('/api/predict/residential', methods=['POST'])
def predict_residential():
    data = request.get_json()

    # THIS IS FINALISED, ALL COLUMNS EXIST IN THE RECS2020 AND ALL VALUES ARE FOR THE RECS2020 DATASET
    data_dict = {
        'TYPEHUQ': int(data.get('typeHousingUnit', 0)),
        'YEARMADERANGE': int(data.get('yearMadeRange', 0)),
        'SQFTEST': int(data.get('sqft', 0)) * 10.764,  # Convert from square meters to square feet
        'NHSLDMEM': int(data.get('householdSize', 0)),
        'STORIES': int(data.get('stories', 0)),
        'BEDROOMS': int(data.get('bedrooms', 0)),
        'HDD65': int(data.get('hdd65', 0)) * 24,  # Convert to hours
        'CDD65': int(data.get('cdd65', 0)) * 24,  # Convert to hours
        'WINDOWS': int(data.get('numWindows', 0)),
        'TYPEGLASS': int(data.get('typeGlass', 0)),
        'WALLTYPE': int(data.get('wallType', 0)),
        'ROOFTYPE': int(data.get('roofType', 0)),
        'FUELHEAT': int(data.get('fuelHeat', 0)),
        'EQUIPM': int(data.get('equipm', 0)),
        'ACEQUIPM_PUB': int(data.get('acEquipm', 0)),
        'DISHWASH': int(data.get('dishwash', 0)),
        'NUMFRIG': int(data.get('numFrig', 0)),
        'DESKTOP': int(data.get('numPC', 0)),
        'TVCOLOR': int(data.get('numTV', 0)),
        'ATTIC': int(data.get('attic', 0)),
        'SOLAR': int(data.get('solarPanels', 0))
    }

    # Debug: Check what is being received in the request
    print("Received data:", data)

    # Debug: Check if the parameters are correctly mapped to data_dict
    print("Mapped data_dict:", data_dict)

    for key in default_recs:
        if key in data_dict:
            default_recs[key] = data_dict[key]

    # Debug: Check the final input for prediction
    print("Final input for prediction:", default_recs)

    input_for_prediction = pd.DataFrame([default_recs])
    
    input_for_prediction = scaler_recs.fit_transform(input_for_prediction)
    predictions = model_recs.predict(input_for_prediction)
    predictions = scaler_y_recs.inverse_transform(predictions)
    
    predictions_df = pd.DataFrame(predictions, columns=recs_target)

    # Extract the 'KWH' value
    predicted_energy = float(predictions_df['KWH'].iloc[0])

    return jsonify({'predictedEnergy': predicted_energy})

@app.route('/api/predict/commercial', methods=['POST'])
def predict_commercial():
    data = request.get_json()
    print('pred com')
    data_dict = {
        'FREESTN': int(data.get('freestn', 0)),
        'SQFT': int(data.get('sqft', 0)),
        'NFLOOR': int(data.get('nfloor', 0)),
        'CENDIV': int(data.get('cendiv', 0)),
        'PBA': int(data.get('pba', 0)),
        'YRCON': int(data.get('yrcon', 0)),
        'HT1': int(data.get('ht1', 0)),
        'COOL': int(data.get('cool', 0)),
        'WATR': int(data.get('watr', 0)),
        'WLCNS': int(data.get('wlcns', 0)),
        'RFCNS': int(data.get('rfcns', 0)),
        'RFCOOL': int(data.get('rfcool', 0)),
        'RFTILT': int(data.get('rftilt', 0)),
        'GLSSPC': int(data.get('glsspc', 0)),
        'EQGLSS': int(data.get('eqglss', 0)),
        'FLCEILHT': int(data.get('flceilht', 0)),
        'RENOV': int(data.get('renov', 0)),
        'MAINHT': int(data.get('mainht', 0))
    }

    # Debug: Check what is being received in the request
    print("Received data:", data)

    # Debug: Check if the parameters are correctly mapped to data_dict
    print("Mapped data_dict:", data_dict)

    for key in default_cbecs:
        if key in data_dict:
            default_cbecs[key] = data_dict[key]
    
    
    # Debug: Check the final input for prediction
    print("Final input for prediction:", default_recs)

    input_for_prediction = pd.DataFrame([default_cbecs])

    input_for_prediction = scaler_cbecs.fit_transform(input_for_prediction)
    predictions = model_cbecs.predict(input_for_prediction)[1]
    predictions = scaler_y_cbecs.inverse_transform(predictions)
    
    predictions_df = pd.DataFrame(predictions, columns=cbecs_target)

    # Extract the 'ELCNS' value
    predicted_energy = float(predictions_df['ELCNS'].iloc[0])
    print(predictions_df)
    # As long as predicted energy is a valid number, just return it and everything will work.
    return jsonify({'predictedEnergy': predicted_energy})



@app.route("/", methods=["GET"])
def home_page():
    return render_template("index.html")

@app.route("/about")
def about_page():
    return render_template("about.html")

@app.route("/donate")
def donate_page():
    return render_template("donate.html")

@app.route("/faq")
def faq_page():
    return render_template("faq.html")

@app.route("/legal")
def legal_page():
    return render_template("legal.html")

@app.route("/file/<name>")
def get_file(name):
    return redirect(url_for("static",filename=name))

@app.route("/index")
def index_page():
    return redirect(url_for("home_page"))


if __name__ == '__main__':
    app.run(debug=True)
