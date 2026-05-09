from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
import mysql.connector
import random

app = Flask(__name__)
app.secret_key = "moviesecret"
CORS(app)

def get_db():
    return mysql.connector.connect(
        host="localhost",
        user="root",
        password="uday@9505",
        database="moviesdb"
    )

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:filename>')
def serve_file(filename):
    return send_from_directory('.', filename)

@app.route('/register', methods=['POST'])
def register():
    try:
        data = request.json
        db = get_db()
        cursor = db.cursor()
        cursor.execute("INSERT INTO users (username, email, password) VALUES (%s, %s, %s)",
                       (data['username'], data['email'], data['password']))
        db.commit()
        db.close()
        return jsonify({"message": "Registered successfully!"})
    except Exception as e:
        return jsonify({"message": str(e)}), 500

@app.route('/login', methods=['POST'])
def login():
    data = request.json
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT * FROM users WHERE email=%s AND password=%s",
                   (data['email'], data['password']))
    user = cursor.fetchone()
    db.close()
    if user:
        return jsonify({"message": "Login successful!", "user_id": user[0], "username": user[1]})
    return jsonify({"message": "Invalid credentials!"})

@app.route('/forgotpassword', methods=['POST'])
def forgot_password():
    data = request.json
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT * FROM users WHERE email=%s", (data['email'],))
    user = cursor.fetchone()
    if not user:
        db.close()
        return jsonify({"message": "Email not found!"})
    new_password = str(random.randint(100000, 999999))
    cursor.execute("UPDATE users SET password=%s WHERE email=%s",
                   (new_password, data['email']))
    db.commit()
    db.close()
    return jsonify({"message": "Your new password is: " + new_password})

@app.route('/movies', methods=['GET'])
def get_movies():
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT * FROM movies")
    movies = cursor.fetchall()
    db.close()
    return jsonify(movies)

@app.route('/movies', methods=['POST'])
def add_movie():
    data = request.json
    db = get_db()
    cursor = db.cursor()
    cursor.execute("INSERT INTO movies (title, genre, year, poster, description) VALUES (%s, %s, %s, %s, %s)",
                   (data['title'], data['genre'], data['year'], data['poster'], data['description']))
    db.commit()
    db.close()
    return jsonify({"message": "Movie added!"})

@app.route('/rate', methods=['POST'])
def rate_movie():
    try:
        data = request.json
        db = get_db()
        cursor = db.cursor()
        cursor.execute("""
            INSERT INTO ratings (user_id, movie_id, rating)
            VALUES (%s, %s, %s)
            ON DUPLICATE KEY UPDATE rating = VALUES(rating)
        """, (data['user_id'], data['movie_id'], data['rating']))
        db.commit()
        db.close()
        return jsonify({"message": "Rating submitted!", "success": True})
    except Exception as e:
        return jsonify({"message": str(e), "success": False}), 500

@app.route('/avgrating/<int:movie_id>', methods=['GET'])
def avg_rating(movie_id):
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT AVG(rating) FROM ratings WHERE movie_id=%s", (movie_id,))
    result = cursor.fetchone()
    db.close()
    avg = round(result[0], 1) if result[0] else None
    return jsonify({"avg": avg})

@app.route('/watchlist', methods=['POST'])
def add_watchlist():
    try:
        data = request.json
        db = get_db()
        cursor = db.cursor()
        cursor.execute("SELECT * FROM watchlist WHERE user_id=%s AND movie_id=%s",
                       (data['user_id'], data['movie_id']))
        existing = cursor.fetchone()
        if existing:
            cursor.execute("DELETE FROM watchlist WHERE user_id=%s AND movie_id=%s",
                           (data['user_id'], data['movie_id']))
            db.commit()
            db.close()
            return jsonify({"message": "Removed from watchlist!", "action": "removed"})
        cursor.execute("INSERT INTO watchlist (user_id, movie_id) VALUES (%s, %s)",
                       (data['user_id'], data['movie_id']))
        db.commit()
        db.close()
        return jsonify({"message": "Added to watchlist!", "action": "added"})
    except Exception as e:
        return jsonify({"message": str(e), "action": "error"}), 500

@app.route('/watchlist/<int:user_id>', methods=['GET'])
def get_watchlist(user_id):
    db = get_db()
    cursor = db.cursor()
    cursor.execute("SELECT movie_id FROM watchlist WHERE user_id=%s", (user_id,))
    result = cursor.fetchall()
    db.close()
    movie_ids = [row[0] for row in result]
    return jsonify({"watchlist": movie_ids})

if __name__ == '__main__':
    app.run(debug=True)