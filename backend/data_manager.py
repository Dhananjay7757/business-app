from models import db, Region, Vegetable, VegetablePrice, TransportRoute
from datetime import datetime, date
from sqlalchemy import func

class DataManager:
    """Handles all business logic and data operations"""
    
    @staticmethod
    def get_all_regions():
        """Get all regions with states and districts"""
        regions = Region.query.all()
        return [region.to_dict() for region in regions]
    
    @staticmethod
    def get_regions_by_state(state):
        """Get regions filtered by state"""
        regions = Region.query.filter_by(state=state).all()
        return [region.to_dict() for region in regions]
    
    @staticmethod
    def get_all_vegetables():
        """Get all vegetables"""
        vegetables = Vegetable.query.all()
        return [veg.to_dict() for veg in vegetables]
    
    @staticmethod
    def get_vegetable_by_name(name):
        """Get vegetable by name"""
        vegetable = Vegetable.query.filter_by(name=name).first()
        return vegetable.to_dict() if vegetable else None
    
    @staticmethod
    def get_prices(vegetable_id=None, region_id=None, state=None):
        """Get vegetable prices with optional filters"""
        query = VegetablePrice.query
        
        if vegetable_id:
            query = query.filter_by(vegetable_id=vegetable_id)
        
        if region_id:
            query = query.filter_by(region_id=region_id)
        
        if state:
            query = query.join(Region).filter(Region.state == state)
        
        prices = query.order_by(VegetablePrice.date.desc()).all()
        return [price.to_dict() for price in prices]
    
    @staticmethod
    def get_price_comparison(vegetable_id):
        """Get price comparison across all regions for a vegetable"""
        prices = VegetablePrice.query.filter_by(vegetable_id=vegetable_id)\
            .order_by(VegetablePrice.price.asc()).all()
        
        result = []
        for price in prices:
            data = price.to_dict()
            # Calculate potential profit if buying from this region
            if prices:
                min_price = prices[0].price
                data['potential_savings'] = round(data['price'] - min_price, 2)
            result.append(data)
        
        return result
    
    @staticmethod
    def add_price_entry(data):
        """Add new price entry"""
        try:
            price_entry = VegetablePrice(
                vegetable_id=data['vegetable_id'],
                region_id=data['region_id'],
                price=data['price'],
                quantity_available=data.get('quantity_available', 0),
                date=datetime.strptime(data.get('date', str(date.today())), '%Y-%m-%d').date()
            )
            db.session.add(price_entry)
            db.session.commit()
            return {'success': True, 'data': price_entry.to_dict()}
        except Exception as e:
            db.session.rollback()
            return {'success': False, 'error': str(e)}
    
    @staticmethod
    def get_transport_routes(from_region_id=None, to_region_id=None):
        """Get transport routes with optional filters"""
        query = TransportRoute.query
        
        if from_region_id:
            query = query.filter_by(from_region_id=from_region_id)
        
        if to_region_id:
            query = query.filter_by(to_region_id=to_region_id)
        
        routes = query.all()
        return [route.to_dict() for route in routes]
    
    @staticmethod
    def calculate_transport_cost(vegetable_id, from_region_id, to_region_id, quantity_kg):
        """Calculate total transport cost for a vegetable"""
        # Get the route
        route = TransportRoute.query.filter_by(
            from_region_id=from_region_id,
            to_region_id=to_region_id
        ).first()
        
        if not route:
            return {'success': False, 'error': 'No transport route found'}
        
        # Get prices at both locations
        from_price = VegetablePrice.query.filter_by(
            vegetable_id=vegetable_id,
            region_id=from_region_id
        ).order_by(VegetablePrice.date.desc()).first()
        
        to_price = VegetablePrice.query.filter_by(
            vegetable_id=vegetable_id,
            region_id=to_region_id
        ).order_by(VegetablePrice.date.desc()).first()
        
        if not from_price or not to_price:
            return {'success': False, 'error': 'Price data not available'}
        
        # Calculate costs
        purchase_cost = from_price.price * quantity_kg
        transport_cost = route.cost_per_kg * quantity_kg
        total_cost = purchase_cost + transport_cost
        selling_price = to_price.price * quantity_kg
        profit = selling_price - total_cost
        profit_margin = (profit / total_cost * 100) if total_cost > 0 else 0
        
        return {
            'success': True,
            'data': {
                'quantity_kg': quantity_kg,
                'from_region': route.from_region.to_dict(),
                'to_region': route.to_region.to_dict(),
                'purchase_price_per_kg': from_price.price,
                'selling_price_per_kg': to_price.price,
                'transport_cost_per_kg': route.cost_per_kg,
                'purchase_cost': round(purchase_cost, 2),
                'transport_cost': round(transport_cost, 2),
                'total_cost': round(total_cost, 2),
                'selling_price': round(selling_price, 2),
                'profit': round(profit, 2),
                'profit_margin_percent': round(profit_margin, 2),
                'distance_km': route.distance_km,
                'transport_mode': route.transport_mode,
                'estimated_time_hours': route.estimated_time_hours
            }
        }
    
    @staticmethod
    def add_transport_route(data):
        """Add new transport route"""
        try:
            route = TransportRoute(
                from_region_id=data['from_region_id'],
                to_region_id=data['to_region_id'],
                distance_km=data['distance_km'],
                transport_mode=data.get('transport_mode', 'Road'),
                cost_per_kg=data['cost_per_kg'],
                estimated_time_hours=data.get('estimated_time_hours')
            )
            db.session.add(route)
            db.session.commit()
            return {'success': True, 'data': route.to_dict()}
        except Exception as e:
            db.session.rollback()
            return {'success': False, 'error': str(e)}
    
    @staticmethod
    def get_states_summary():
        """Get summary statistics by state"""
        states = db.session.query(Region.state).distinct().all()
        summary = []
        
        for state_tuple in states:
            state = state_tuple[0]
            
            # Count regions in this state
            region_count = Region.query.filter_by(state=state).count()
            
            # Get average prices for this state
            avg_prices = db.session.query(
                func.avg(VegetablePrice.price)
            ).join(Region).filter(Region.state == state).scalar()
            
            # Count unique vegetables available
            veg_count = db.session.query(func.count(func.distinct(VegetablePrice.vegetable_id)))\
                .join(Region).filter(Region.state == state).scalar()
            
            summary.append({
                'state': state,
                'districts_count': region_count,
                'vegetables_available': veg_count or 0,
                'average_price': round(avg_prices, 2) if avg_prices else 0
            })
        
        return summary
    
    @staticmethod
    def add_region(data):
        """Add new region"""
        try:
            region = Region(
                state=data['state'],
                district=data['district'],
                pincode=data.get('pincode')
            )
            db.session.add(region)
            db.session.commit()
            return {'success': True, 'data': region.to_dict()}
        except Exception as e:
            db.session.rollback()
            return {'success': False, 'error': str(e)}
    
    @staticmethod
    def add_vegetable(data):
        """Add new vegetable"""
        try:
            vegetable = Vegetable(
                name=data['name'],
                category=data.get('category'),
                unit=data.get('unit', 'kg')
            )
            db.session.add(vegetable)
            db.session.commit()
            return {'success': True, 'data': vegetable.to_dict()}
        except Exception as e:
            db.session.rollback()
            return {'success': False, 'error': str(e)}
