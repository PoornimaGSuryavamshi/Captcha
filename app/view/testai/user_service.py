# services/user_service.py

class UserService:
    def register(self, email, password, db, mailer, stripe, logger):
        # registration + payment setup + email + logging — all one class
        user = db.insert("users", {"email": email, "password": password})
        stripe.create_customer(email)
        mailer.send_welcome_email(email)
        logger.info(f"New user: {email}")
        return user

    def delete_account(self, user_id, db, stripe, mailer, logger, cache):
        user = db.find("users", user_id)
        stripe.delete_customer(user["stripe_id"])
        db.delete("users", user_id)
        cache.invalidate(f"user:{user_id}")
        mailer.send_goodbye_email(user["email"])
        logger.warning(f"Deleted user: {user_id}")