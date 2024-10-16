from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app, origins=['http://localhost:8080'])


@app.route('/api/data', methods=['POST'])
def handle_data():
    data = request.json
    print(data)

    predictedConsumption = (int(data["houseSize"]) * 0.5) + (int(data["numPeople"]) * 1.2) + (int(data["numRooms"]) * 2)

    # Include advanced parameters if available
    workFromHomeHours = 0 if data["workFromHome"] == "" else int(data["workFromHome"])
    if data["heatingSystem"] and data["acUsage"]:
        predictedConsumption += (100 if data["heatingSystem"] == 'electric' else 50) + \
                                (200 if data["acUsage"] == 'high' else 150 if data["acUsage"] == 'medium' else 50) + \
                                (workFromHomeHours * 0.1)
        
    return jsonify({'status': 'success', 'data': predictedConsumption})

if __name__ == '__main__':
    app.run(debug=True)
