# python -m pip install flask
# python -m flask --app tutorial/src/server.py run


from flask import Flask
from hello_world import number

app = Flask(__name__)


@app.get("/number/<int:value>")
def get_number(value):
    return {"result": number(value)}, {
        "Access-Control-Allow-Origin": "http://localhost:5173"
    }