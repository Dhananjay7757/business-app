from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class Region(db.Model):
    __tablename__ = 'regions'
    
    id = db.Column(db.Integer, primary_key=True)
    state = db.Column(db.String(100), nullable=False)
    district = db.Column(db.String(100), nullable=False)
    pincode = db.Column(db.String(10))
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    prices = db.relationship('VegetablePrice', backref='region', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        return {
            'id': self.id,
            'state': self.state,
            'district': self.district,
            'pincode': self.pincode,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }


class Vegetable(db.Model):
    __tablename__ = 'vegetables'
    
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False, unique=True)
    category = db.Column(db.String(50))  # e.g., Leafy, Root, Fruit
    unit = db.Column(db.String(20), default='kg')  # kg, quintal, ton
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    prices = db.relationship('VegetablePrice', backref='vegetable', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'category': self.category,
            'unit': self.unit,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }


class VegetablePrice(db.Model):
    __tablename__ = 'vegetable_prices'
    
    id = db.Column(db.Integer, primary_key=True)
    vegetable_id = db.Column(db.Integer, db.ForeignKey('vegetables.id'), nullable=False)
    region_id = db.Column(db.Integer, db.ForeignKey('regions.id'), nullable=False)
    price = db.Column(db.Float, nullable=False)  # Price per unit
    quantity_available = db.Column(db.Float, default=0)  # Available quantity
    date = db.Column(db.Date, nullable=False, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    def to_dict(self):
        return {
            'id': self.id,
            'vegetable_id': self.vegetable_id,
            'vegetable_name': self.vegetable.name if self.vegetable else None,
            'region_id': self.region_id,
            'state': self.region.state if self.region else None,
            'district': self.region.district if self.region else None,
            'price': self.price,
            'quantity_available': self.quantity_available,
            'unit': self.vegetable.unit if self.vegetable else 'kg',
            'date': self.date.isoformat() if self.date else None,
            'updated_at': self.updated_at.isoformat() if self.updated_at else None
        }


class TransportRoute(db.Model):
    __tablename__ = 'transport_routes'
    
    id = db.Column(db.Integer, primary_key=True)
    from_region_id = db.Column(db.Integer, db.ForeignKey('regions.id'), nullable=False)
    to_region_id = db.Column(db.Integer, db.ForeignKey('regions.id'), nullable=False)
    distance_km = db.Column(db.Float, nullable=False)
    transport_mode = db.Column(db.String(50))  # Road, Rail, Air
    cost_per_kg = db.Column(db.Float, nullable=False)
    estimated_time_hours = db.Column(db.Float)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relationships
    from_region = db.relationship('Region', foreign_keys=[from_region_id], backref='routes_from')
    to_region = db.relationship('Region', foreign_keys=[to_region_id], backref='routes_to')
    
    def to_dict(self):
        return {
            'id': self.id,
            'from_region_id': self.from_region_id,
            'from_state': self.from_region.state if self.from_region else None,
            'from_district': self.from_region.district if self.from_region else None,
            'to_region_id': self.to_region_id,
            'to_state': self.to_region.state if self.to_region else None,
            'to_district': self.to_region.district if self.to_region else None,
            'distance_km': self.distance_km,
            'transport_mode': self.transport_mode,
            'cost_per_kg': self.cost_per_kg,
            'estimated_time_hours': self.estimated_time_hours,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
