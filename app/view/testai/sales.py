# reports/sales.py

def get_all_orders_with_users(db):
    orders = db.query("SELECT * FROM orders")
    result = []
    for order in orders:
        # N+1: fires a separate query for EVERY order
        user = db.query(f"SELECT * FROM users WHERE id = {order['user_id']}").fetchone()
        result.append({**order, "user": user})
    return result