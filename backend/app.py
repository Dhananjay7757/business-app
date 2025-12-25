from flask import Flask, request, jsonify
from flask_cors import CORS
from models import db, Region, Vegetable, VegetablePrice, TransportRoute
from data_manager import DataManager
import os
from datetime import datetime

app = Flask(__name__)
CORS(app)

# Database configuration
database_url = os.getenv('DATABASE_URL', 'postgresql://vegadmin:vegpass123@localhost:5432/vegetable_db')
app.config['SQLALCHEMY_DATABASE_URI'] = database_url
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SQLALCHEMY_ENGINE_OPTIONS'] = {
    'pool_pre_ping': True,
    'pool_recycle': 300,
}

# Initialize database
db.init_app(app)

# Create tables
with app.app_context():
    try:
        db.create_all()
        print("✅ Database tables created successfully!")
    except Exception as e:
        print(f"❌ Database connection failed: {e}")

# ==================== HEALTH CHECK ====================
@app.route('/')
def home():
    return jsonify({
        'status': 'running',
        'message': 'Vegetable Business API',
        'version': '1.0.0',
        'timestamp': datetime.utcnow().isoformat()
    })

@app.route('/health')
def health():
    try:
        # Test database connection
        db.session.execute(db.text('SELECT 1'))
        return jsonify({'status': 'healthy', 'database': 'connected'})
    except Exception as e:
        return jsonify({'status': 'unhealthy', 'error': str(e)}), 500

# ==================== REGIONS API ====================
@app.route('/api/regions', methods=['GET'])
def get_regions():
    state = request.args.get('state')
    if state:
        regions = DataManager.get_regions_by_state(state)
    else:
        regions = DataManager.get_all_regions()
    return jsonify({'success': True, 'data': regions})

@app.route('/api/states', methods=['GET'])
def get_states():
    try:
        states = db.session.query(Region.state).distinct().all()
        return jsonify({
            'success': True,
            'data': [state[0] for state in states]
        })
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 500

# ==================== VEGETABLES API ====================
@app.route('/api/vegetables', methods=['GET'])
def get_vegetables():
    vegetables = DataManager.get_all_vegetables()
    return jsonify({'success': True, 'data': vegetables})

# ==================== PRICES API ====================
@app.route('/api/prices', methods=['GET'])
def get_prices():
    vegetable_id = request.args.get('vegetable_id', type=int)
    region_id = request.args.get('region_id', type=int)
    state = request.args.get('state')
    
    prices = DataManager.get_prices(
        vegetable_id=vegetable_id,
        region_id=region_id,
        state=state
    )
    return jsonify({'success': True, 'data': prices, 'count': len(prices)})

# ==================== TRANSPORT API ====================
@app.route('/api/transport/calculate', methods=['POST'])
def calculate_transport():
    data = request.get_json()
    required_fields = ['vegetable_id', 'from_region_id', 'to_region_id', 'quantity_kg']
    
    if not all(field in data for field in required_fields):
        return jsonify({'success': False, 'error': 'Missing required fields'}), 400
    
    result = DataManager.calculate_transport_cost(
        vegetable_id=data['vegetable_id'],
        from_region_id=data['from_region_id'],
        to_region_id=data['to_region_id'],
        quantity_kg=data['quantity_kg']
    )
    return jsonify(result)

# ==================== ERROR HANDLERS ====================
@app.errorhandler(404)
def not_found(error):
    return jsonify({'success': False, 'error': 'Endpoint not found'}), 404

@app.errorhandler(500)
def internal_error(error):
    db.session.rollback()
    return jsonify({'success': False, 'error': 'Internal server error'}), 500

# ==================== RUN SERVER ====================
if __name__ == '__main__':
    # host='0.0.0.0' is REQUIRED for Docker to allow external access
    app.run(host='0.0.0.0', port=5000, debug=True)