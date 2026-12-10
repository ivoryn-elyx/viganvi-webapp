import os
from datetime import time

from pwdlib import PasswordHash
from pwdlib.hashers.bcrypt import BcryptHasher
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.config import BASE_DIR  # noqa: F401 (ensures .env is loaded)
from app.database import SessionLocal
from app.models import DeliverySlot, Department, Product, ServicePincode, User

password_hash = PasswordHash((BcryptHasher(),))

DEPARTMENTS = [
    {"code": "fresh", "name": "Fresh vegetables"},
    {"code": "cut", "name": "Cut vegetables"},
    {"code": "batter", "name": "Batter"},
]

PRODUCTS = [
    {
        "name": "Tomato",
        "local_name": "Thakkali",
        "department_code": "fresh",
        "unit": "kg",
        "price_paise": 4000,
        "is_featured": True,
        "needs_cutoff": False,
    },
    {
        "name": "Onion",
        "local_name": "Vengayam",
        "department_code": "fresh",
        "unit": "kg",
        "price_paise": 3000,
        "is_featured": True,
        "needs_cutoff": False,
    },
    {
        "name": "Beans",
        "local_name": "Beans",
        "department_code": "cut",
        "unit": "pack",
        "price_paise": 4500,
        "is_featured": False,
        "needs_cutoff": True,
    },
    {
        "name": "Carrot",
        "local_name": "Carrot",
        "department_code": "cut",
        "unit": "pack",
        "price_paise": 5000,
        "is_featured": False,
        "needs_cutoff": True,
    },
    {
        "name": "Dosa batter",
        "local_name": "Dosa maavu",
        "department_code": "batter",
        "unit": "kg",
        "price_paise": 8000,
        "is_featured": True,
        "needs_cutoff": True,
    },
    {
        "name": "Idli batter",
        "local_name": "Idli maavu",
        "department_code": "batter",
        "unit": "kg",
        "price_paise": 7000,
        "is_featured": False,
        "needs_cutoff": True,
    },
]

SERVICE_PINCODES = ["560038", "560001"]

DELIVERY_SLOTS = [
    {
        "code": "morning",
        "name": "Morning",
        "start_time": time(6, 0),
        "end_time": time(9, 0),
    },
    {
        "code": "evening",
        "name": "Evening",
        "start_time": time(17, 0),
        "end_time": time(20, 0),
    },
]


def seed_database(db: Session) -> None:
    """Insert initial catalog, delivery configuration, and staff user idempotently."""
    department_by_code: dict[str, Department] = {}
    for item in DEPARTMENTS:
        dept = db.scalar(select(Department).where(Department.code == item["code"]))
        if dept is None:
            dept = Department(code=item["code"], name=item["name"])
            db.add(dept)
            db.flush()
        department_by_code[dept.code] = dept

    for item in PRODUCTS:
        dept = department_by_code[item["department_code"]]
        existing = db.scalar(
            select(Product).where(
                Product.department_id == dept.id,
                Product.name == item["name"],
            )
        )
        if existing is None:
            db.add(
                Product(
                    department_id=dept.id,
                    name=item["name"],
                    local_name=item["local_name"],
                    unit=item["unit"],
                    price_paise=item["price_paise"],
                    is_featured=item["is_featured"],
                    is_in_stock=True,
                    needs_cutoff=item["needs_cutoff"],
                )
            )

    for pincode in SERVICE_PINCODES:
        if db.get(ServicePincode, pincode) is None:
            db.add(ServicePincode(pincode=pincode, is_active=True))

    for slot in DELIVERY_SLOTS:
        if db.scalar(select(DeliverySlot).where(DeliverySlot.code == slot["code"])) is None:
            db.add(
                DeliverySlot(
                    code=slot["code"],
                    name=slot["name"],
                    start_time=slot["start_time"],
                    end_time=slot["end_time"],
                )
            )

    staff_phone = os.getenv("DEV_STAFF_PHONE")
    staff_password = os.getenv("DEV_STAFF_PASSWORD")
    if not staff_phone or not staff_password:
        raise RuntimeError("DEV_STAFF_PHONE and DEV_STAFF_PASSWORD must be set in environment")

    if db.scalar(select(User).where(User.phone == staff_phone)) is None:
        db.add(
            User(
                full_name="Shop Staff",
                phone=staff_phone,
                password_hash=password_hash.hash(staff_password),
                role="staff",
            )
        )

    db.commit()


def main() -> None:
    """Run database seed as a CLI module."""
    with SessionLocal() as db:
        seed_database(db)


if __name__ == "__main__":
    main()
