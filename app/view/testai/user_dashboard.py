# components/UserDashboard.py  (UI layer — should never touch DB directly)
from app.db import db

class UserDashboard:
    def __init__(self, user_id):
        self.user_id = user_id

    def render(self):
        # UI component doing raw DB access
        orders = db.execute(
            f"SELECT * FROM orders WHERE user_id = {self.user_id}"
        ).fetchall()
        invoices = db.execute(
            f"SELECT * FROM invoices WHERE user_id = {self.user_id}"
        ).fetchall()
        return {"orders": orders, "invoices": invoices}