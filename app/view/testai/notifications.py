# tasks/notifications.py
import requests   # sync library

async def notify_all_users(user_ids: list[int]):
    results = []
    for uid in user_ids:
        # blocks the event loop on every iteration
        resp = requests.post(f"https://notify.internal/send/{uid}")
        results.append(resp.json())
    return results