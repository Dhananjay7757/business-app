-- Vegetable Business Database Initialization Script
-- This script creates tables and inserts sample data

-- Create regions table
CREATE TABLE IF NOT EXISTS regions (
    id SERIAL PRIMARY KEY,
    state VARCHAR(100) NOT NULL,
    district VARCHAR(100) NOT NULL,
    pincode VARCHAR(10),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create vegetables table
CREATE TABLE IF NOT EXISTS vegetables (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    category VARCHAR(50),
    unit VARCHAR(20) DEFAULT 'kg',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create vegetable_prices table
CREATE TABLE IF NOT EXISTS vegetable_prices (
    id SERIAL PRIMARY KEY,
    vegetable_id INTEGER NOT NULL REFERENCES vegetables(id) ON DELETE CASCADE,
    region_id INTEGER NOT NULL REFERENCES regions(id) ON DELETE CASCADE,
    price NUMERIC(10, 2) NOT NULL,
    quantity_available NUMERIC(10, 2) DEFAULT 0,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(vegetable_id, region_id, date)
);

-- Create transport_routes table
CREATE TABLE IF NOT EXISTS transport_routes (
    id SERIAL PRIMARY KEY,
    from_region_id INTEGER NOT NULL REFERENCES regions(id) ON DELETE CASCADE,
    to_region_id INTEGER NOT NULL REFERENCES regions(id) ON DELETE CASCADE,
    distance_km NUMERIC(10, 2) NOT NULL,
    transport_mode VARCHAR(50),
    cost_per_kg NUMERIC(10, 2) NOT NULL,
    estimated_time_hours NUMERIC(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(from_region_id, to_region_id, transport_mode)
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_prices_vegetable ON vegetable_prices(vegetable_id);
CREATE INDEX IF NOT EXISTS idx_prices_region ON vegetable_prices(region_id);
CREATE INDEX IF NOT EXISTS idx_prices_date ON vegetable_prices(date);
CREATE INDEX IF NOT EXISTS idx_transport_from ON transport_routes(from_region_id);
CREATE INDEX IF NOT EXISTS idx_transport_to ON transport_routes(to_region_id);
CREATE INDEX IF NOT EXISTS idx_regions_state ON regions(state);

-- ========================================
-- INSERT SAMPLE DATA
-- ========================================

-- Insert sample regions (Major agricultural regions in India)
INSERT INTO regions (state, district, pincode) VALUES
    ('Maharashtra', 'Nashik', '422001'),
    ('Maharashtra', 'Pune', '411001'),
    ('Gujarat', 'Ahmedabad', '380001'),
    ('Gujarat', 'Surat', '395001'),
    ('Punjab', 'Ludhiana', '141001'),
    ('Punjab', 'Amritsar', '143001'),
    ('West Bengal', 'Kolkata', '700001'),
    ('West Bengal', 'Howrah', '711101'),
    ('Tamil Nadu', 'Chennai', '600001'),
    ('Tamil Nadu', 'Coimbatore', '641001'),
    ('Karnataka', 'Bangalore', '560001'),
    ('Karnataka', 'Mysore', '570001'),
    ('Uttar Pradesh', 'Lucknow', '226001'),
    ('Uttar Pradesh', 'Kanpur', '208001'),
    ('Rajasthan', 'Jaipur', '302001'),
    ('Rajasthan', 'Jodhpur', '342001'),
    ('Haryana', 'Gurgaon', '122001'),
    ('Haryana', 'Faridabad', '121001'),
    ('Madhya Pradesh', 'Indore', '452001'),
    ('Madhya Pradesh', 'Bhopal', '462001')
ON CONFLICT DO NOTHING;

-- Insert sample vegetables
INSERT INTO vegetables (name, category, unit) VALUES
    ('Tomato', 'Fruit Vegetable', 'kg'),
    ('Potato', 'Root Vegetable', 'kg'),
    ('Onion', 'Bulb Vegetable', 'kg'),
    ('Cabbage', 'Leafy Vegetable', 'kg'),
    ('Cauliflower', 'Flower Vegetable', 'kg'),
    ('Carrot', 'Root Vegetable', 'kg'),
    ('Brinjal', 'Fruit Vegetable', 'kg'),
    ('Spinach', 'Leafy Vegetable', 'kg'),
    ('Lady Finger', 'Fruit Vegetable', 'kg'),
    ('Cucumber', 'Fruit Vegetable', 'kg'),
    ('Pumpkin', 'Fruit Vegetable', 'kg'),
    ('Bitter Gourd', 'Fruit Vegetable', 'kg'),
    ('Bottle Gourd', 'Fruit Vegetable', 'kg'),
    ('Green Chilli', 'Fruit Vegetable', 'kg'),
    ('Coriander', 'Herb', 'kg')
ON CONFLICT (name) DO NOTHING;

-- Insert sample prices (Current market rates with regional variations)
-- Maharashtra - Nashik (Major onion producer)
INSERT INTO vegetable_prices (vegetable_id, region_id, price, quantity_available, date) VALUES
    (1, 1, 25.50, 5000, CURRENT_DATE),   -- Tomato
    (2, 1, 18.00, 8000, CURRENT_DATE),   -- Potato
    (3, 1, 22.00, 12000, CURRENT_DATE),  -- Onion (cheap here)
    (4, 1, 30.00, 3000, CURRENT_DATE),   -- Cabbage
    (5, 1, 35.00, 2500, CURRENT_DATE);   -- Cauliflower

-- Maharashtra - Pune
INSERT INTO vegetable_prices (vegetable_id, region_id, price, quantity_available, date) VALUES
    (1, 2, 28.00, 4000, CURRENT_DATE),
    (2, 2, 20.00, 6000, CURRENT_DATE),
    (3, 2, 25.00, 5000, CURRENT_DATE),
    (6, 2, 45.00, 2000, CURRENT_DATE),   -- Carrot
    (7, 2, 32.00, 3500, CURRENT_DATE);   -- Brinjal

-- Gujarat - Ahmedabad
INSERT INTO vegetable_prices (vegetable_id, region_id, price, quantity_available, date) VALUES
    (1, 3, 30.00, 3500, CURRENT_DATE),
    (2, 3, 22.00, 7000, CURRENT_DATE),
    (3, 3, 35.00, 4000, CURRENT_DATE),   -- Onion (expensive)
    (8, 3, 40.00, 1500, CURRENT_DATE),   -- Spinach
    (9, 3, 38.00, 2000, CURRENT_DATE);   -- Lady Finger

-- Punjab - Ludhiana (Major potato producer)
INSERT INTO vegetable_prices (vegetable_id, region_id, price, quantity_available, date) VALUES
    (1, 5, 32.00, 2500, CURRENT_DATE),
    (2, 5, 15.00, 15000, CURRENT_DATE),  -- Potato (cheap here)
    (3, 5, 28.00, 6000, CURRENT_DATE),
    (4, 5, 25.00, 4000, CURRENT_DATE),
    (5, 5, 30.00, 3500, CURRENT_DATE);

-- West Bengal - Kolkata
INSERT INTO vegetable_prices (vegetable_id, region_id, price, quantity_available, date) VALUES
    (1, 7, 26.00, 4500, CURRENT_DATE),
    (2, 7, 19.00, 8500, CURRENT_DATE),
    (3, 7, 30.00, 7000, CURRENT_DATE),
    (10, 7, 22.00, 5000, CURRENT_DATE),  -- Cucumber
    (11, 7, 18.00, 6000, CURRENT_DATE);  -- Pumpkin

-- Tamil Nadu - Chennai
INSERT INTO vegetable_prices (vegetable_id, region_id, price, quantity_available, date) VALUES
    (1, 9, 35.00, 3000, CURRENT_DATE),
    (2, 9, 24.00, 5000, CURRENT_DATE),
    (3, 9, 38.00, 4500, CURRENT_DATE),
    (12, 9, 45.00, 2000, CURRENT_DATE),  -- Bitter Gourd
    (13, 9, 28.00, 3000, CURRENT_DATE);  -- Bottle Gourd

-- Karnataka - Bangalore
INSERT INTO vegetable_prices (vegetable_id, region_id, price, quantity_available, date) VALUES
    (1, 11, 32.00, 3800, CURRENT_DATE),
    (2, 11, 22.00, 6500, CURRENT_DATE),
    (3, 11, 32.00, 5500, CURRENT_DATE),
    (14, 11, 55.00, 1500, CURRENT_DATE), -- Green Chilli
    (15, 11, 80.00, 800, CURRENT_DATE);  -- Coriander

-- Uttar Pradesh - Lucknow
INSERT INTO vegetable_prices (vegetable_id, region_id, price, quantity_available, date) VALUES
    (1, 13, 27.00, 4200, CURRENT_DATE),
    (2, 13, 17.00, 9000, CURRENT_DATE),
    (3, 13, 24.00, 8000, CURRENT_DATE),
    (4, 13, 28.00, 3500, CURRENT_DATE),
    (5, 13, 33.00, 3000, CURRENT_DATE);

-- Insert sample transport routes
-- Maharashtra routes
INSERT INTO transport_routes (from_region_id, to_region_id, distance_km, transport_mode, cost_per_kg, estimated_time_hours) VALUES
    (1, 2, 185, 'Road', 2.50, 4),        -- Nashik to Pune
    (1, 3, 425, 'Road', 4.20, 8),        -- Nashik to Ahmedabad
    (1, 11, 845, 'Road', 6.80, 16),      -- Nashik to Bangalore
    (1, 9, 1245, 'Road', 9.50, 24);      -- Nashik to Chennai

-- Gujarat routes
INSERT INTO transport_routes (from_region_id, to_region_id, distance_km, transport_mode, cost_per_kg, estimated_time_hours) VALUES
    (3, 1, 425, 'Road', 4.20, 8),        -- Ahmedabad to Nashik
    (3, 2, 655, 'Road', 5.50, 12),       -- Ahmedabad to Pune
    (3, 15, 685, 'Road', 5.80, 13);      -- Ahmedabad to Jaipur

-- Punjab routes
INSERT INTO transport_routes (from_region_id, to_region_id, distance_km, transport_mode, cost_per_kg, estimated_time_hours) VALUES
    (5, 7, 1850, 'Road', 12.00, 36),     -- Ludhiana to Kolkata
    (5, 13, 550, 'Road', 5.00, 10),      -- Ludhiana to Lucknow
    (5, 17, 310, 'Road', 3.50, 6);       -- Ludhiana to Gurgaon

-- West Bengal routes
INSERT INTO transport_routes (from_region_id, to_region_id, distance_km, transport_mode, cost_per_kg, estimated_time_hours) VALUES
    (7, 9, 1665, 'Road', 11.00, 32),     -- Kolkata to Chennai
    (7, 11, 1880, 'Road', 12.50, 36),    -- Kolkata to Bangalore
    (7, 13, 985, 'Road', 7.50, 18);      -- Kolkata to Lucknow

-- Karnataka routes
INSERT INTO transport_routes (from_region_id, to_region_id, distance_km, transport_mode, cost_per_kg, estimated_time_hours) VALUES
    (11, 9, 350, 'Road', 3.80, 7),       -- Bangalore to Chennai
    (11, 2, 845, 'Road', 6.80, 16),      -- Bangalore to Pune
    (11, 19, 985, 'Road', 7.80, 19);     -- Bangalore to Indore

-- Rail transport (cheaper but slower)
INSERT INTO transport_routes (from_region_id, to_region_id, distance_km, transport_mode, cost_per_kg, estimated_time_hours) VALUES
    (1, 11, 845, 'Rail', 4.50, 24),      -- Nashik to Bangalore by Rail
    (5, 7, 1850, 'Rail', 8.00, 48),      -- Ludhiana to Kolkata by Rail
    (7, 9, 1665, 'Rail', 7.50, 40);      -- Kolkata to Chennai by Rail

-- Print success message
DO $$
BEGIN
    RAISE NOTICE '✅ Database initialized successfully!';
    RAISE NOTICE '📊 Sample data inserted:';
    RAISE NOTICE '   - Regions: 20 districts across India';
    RAISE NOTICE '   - Vegetables: 15 common varieties';
    RAISE NOTICE '   - Prices: Current market rates';
    RAISE NOTICE '   - Transport: Routes with costs';
END $$;
