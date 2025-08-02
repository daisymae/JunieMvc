-- Create Customer table
CREATE TABLE customer (
    id INT AUTO_INCREMENT PRIMARY KEY,
    version INT,
    customer_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE,
    phone VARCHAR(255),
    created_date TIMESTAMP,
    update_date TIMESTAMP
);

-- Create Beer table
CREATE TABLE beer (
    id INT AUTO_INCREMENT PRIMARY KEY,
    version INT,
    beer_name VARCHAR(255),
    beer_style VARCHAR(255),
    upc VARCHAR(255),
    quantity_on_hand INT,
    price DECIMAL(19, 2),
    created_date TIMESTAMP,
    update_date TIMESTAMP
);

-- Create BeerOrder table
CREATE TABLE beer_order (
    id INT AUTO_INCREMENT PRIMARY KEY,
    version INT,
    order_status VARCHAR(50),
    order_status_callback_url VARCHAR(255),
    customer_id INT,
    created_date TIMESTAMP,
    update_date TIMESTAMP,
    FOREIGN KEY (customer_id) REFERENCES customer(id)
);

-- Create BeerOrderLine table
CREATE TABLE beer_order_line (
    id INT AUTO_INCREMENT PRIMARY KEY,
    version INT,
    order_quantity INT NOT NULL,
    beer_order_id INT,
    beer_id INT,
    created_date TIMESTAMP,
    update_date TIMESTAMP,
    FOREIGN KEY (beer_order_id) REFERENCES beer_order(id),
    FOREIGN KEY (beer_id) REFERENCES beer(id)
);