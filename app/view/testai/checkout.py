# routes/checkout.py
from fastapi import APIRouter
from app.db import db

router = APIRouter()

@router.post("/checkout")
def checkout(order: dict):
    # pricing, tax, inventory — all business logic inside the route
    subtotal = sum(item["price"] * item["qty"] for item in order["items"])
    tax = subtotal * 0.18
    total = subtotal + tax

    for item in order["items"]:
        db.execute(
            f"UPDATE inventory SET stock = stock - {item['qty']} WHERE id = {item['id']}"
        )

    db.execute(
        "INSERT INTO orders (total, status) VALUES (?, ?)", (total, "pending")
    )
    return {"total": total, "status": "pending"}