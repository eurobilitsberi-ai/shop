INSERT IGNORE INTO categories (id, name) VALUES
  (1, 'Books'),
  (2, 'Electronics');

INSERT INTO products (name, price, category_id) VALUES
  ('Clean Code', 1200.50, 1),
  ('Refactoring', 1500.00, 1),
  ('USB-C Cable', 450.00, 2);
