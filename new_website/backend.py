from flask import Flask, request, jsonify,render_template, url_for, redirect
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=['http://localhost:5000'])

@app.route('/api/predict/residential', methods=['POST'])
def predict_residential():
    data = request.get_json()
    house_size = int(data.get('houseSize', 0))
    num_people = int(data.get('numPeople', 0))
    year_built = int(data.get('yearBuilt', 0))

    # Perform your prediction logic here
    predicted_energy = (house_size * 0.5) + (num_people * 1.2) + ((2023 - year_built) * 0.3)

    return jsonify({'predictedEnergy': predicted_energy})

@app.route('/api/predict/commercial', methods=['POST'])
def predict_commercial():
    data = request.get_json()

    # Extract all parameters from the incoming data
    freestn = int(data.get('freestn', 0))
    sqft = int(data.get('sqft', 0))
    nfloor = int(data.get('nfloor', 0))
    cendiv = int(data.get('cendiv', 0))
    pba = int(data.get('pba', 0))
    yrcon = int(data.get('yrcon', 0))
    ht1 = int(data.get('ht1', 0))
    cool = int(data.get('cool', 0))
    watr = int(data.get('watr', 0))
    wlcns = int(data.get('wlcns', 0))
    rfcns = int(data.get('rfcns', 0))
    rfcool = int(data.get('rfcool', 0))
    rftilt = int(data.get('rftilt', 0))
    glsspc = int(data.get('glsspc', 0))
    eqglss = int(data.get('eqglss', 0))
    flceilht = int(data.get('flceilht', 0))
    renov = int(data.get('renov', 0))
    mainht = int(data.get('mainht', 0))

    # Connect to Sams AI model here, this is just a dummy calculation. 
    predicted_energy = (sqft * 0.2) + (nfloor * 5) + (freestn * 100) + \
                       (cendiv * 2) + (pba * 1.5) + (yrcon * 0.05) + \
                       (ht1 * 30) + (cool * 50) + (watr * 20) + \
                       (wlcns * 15) + (rfcns * 10) + (rfcool * 5) + \
                       (rftilt * 2) + (glsspc * 10) + (eqglss * 3) + \
                       (flceilht * 1.5) + (renov * 20) + (mainht * 25)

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
