from flask import Flask, request, jsonify,render_template, url_for, redirect
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=['http://localhost:5000'])


@app.route('/api/data', methods=['POST'])
def handle_data():
    #CODE FOR MODEL CALCULATION

    #data is dictionary of inputs. All keys/values are string.
    data = request.json
    print(data)

    predictedConsumption = (int(data["houseSize"]) * 0.5) + (int(data["numPeople"]) * 1.2) + (int(data["numRooms"]) * 2)

    # Include advanced parameters if available
    workFromHomeHours = 0 if data["workFromHome"] == "" else int(data["workFromHome"])
    if data["heatingSystem"] and data["acUsage"]:
        predictedConsumption += (100 if data["heatingSystem"] == 'electric' else 50) + \
                                (200 if data["acUsage"] == 'high' else 150 if data["acUsage"] == 'medium' else 50) + \
                                (workFromHomeHours * 0.1)
        
    #predictedConsumption is the output value of the website
    return jsonify({'status': 'success', 'data': predictedConsumption})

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
