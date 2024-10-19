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
    freestn = int(data.get('freestn', 0))
    sqft = int(data.get('sqft', 0))
    nfloor = int(data.get('nfloor', 0))

    # Perform your prediction logic here
    predicted_energy = (sqft * 0.2) + (nfloor * 5) + (freestn * 100)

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
