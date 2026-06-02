# analytics/stats.py

def find_duplicate_emails(db):
    # loads entire users table into memory
    all_users = db.query("SELECT * FROM users").fetchall()
    duplicates = []
    for i in range(len(all_users)):
        for j in range(i + 1, len(all_users)):   # O(n²)
            if all_users[i]["email"] == all_users[j]["email"]:
                duplicates.append(all_users[i]["email"])
    return duplicates