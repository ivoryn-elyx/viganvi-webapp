import uuid

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import or_, select
from sqlalchemy.orm import Session, joinedload

from app.database import get_db
from app.models import Department, Product
from app.schemas import DepartmentOut, ProductOut

router = APIRouter()


@router.get("/departments", response_model=list[DepartmentOut])
def list_departments(db: Session = Depends(get_db)) -> list[DepartmentOut]:
    """Return all departments."""
    departments = db.scalars(select(Department).order_by(Department.created_at, Department.name)).all()
    return [DepartmentOut.model_validate(dept) for dept in departments]


@router.get("/products", response_model=list[ProductOut])
def list_products(
    department: str | None = Query(default=None),
    q: str | None = Query(default=None),
    featured: bool | None = Query(default=None),
    db: Session = Depends(get_db),
) -> list[ProductOut]:
    """Return products filtered optionally by department, search query, or featured flag."""
    stmt = (
        select(Product)
        .join(Product.department)
        .options(joinedload(Product.department))
        .order_by(Product.created_at, Product.name)
    )

    if department is not None and department.strip():
        stmt = stmt.where(Department.code == department.strip())

    if q is not None and q.strip():
        escaped = q.strip().replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
        pattern = f"%{escaped}%"
        stmt = stmt.where(
            or_(
                Product.name.ilike(pattern, escape="\\"),
                Product.local_name.ilike(pattern, escape="\\"),
            )
        )

    if featured is True:
        stmt = stmt.where(Product.is_featured.is_(True), Product.is_in_stock.is_(True))
    elif featured is False:
        stmt = stmt.where(Product.is_featured.is_(False))

    products = db.scalars(stmt).all()
    return [ProductOut.from_product(product) for product in products]


@router.get("/products/{product_id}", response_model=ProductOut)
def get_product(product_id: uuid.UUID, db: Session = Depends(get_db)) -> ProductOut:
    """Return a single product by ID or 404 if not found."""
    product = db.scalar(
        select(Product)
        .options(joinedload(Product.department))
        .where(Product.id == product_id)
    )
    if product is None:
        raise HTTPException(status_code=404, detail="Product not found")
    return ProductOut.from_product(product)
