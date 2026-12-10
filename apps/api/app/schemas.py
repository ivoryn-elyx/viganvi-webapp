import uuid

from pydantic import BaseModel, ConfigDict

from app.models import Product


class DepartmentOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    code: str
    name: str


class ProductOut(BaseModel):
    id: uuid.UUID
    department_code: str
    name: str
    local_name: str | None
    unit: str
    price_paise: int
    image_url: str | None
    is_featured: bool
    is_in_stock: bool
    needs_cutoff: bool

    @classmethod
    def from_product(cls, product: Product) -> "ProductOut":
        """Build a ProductOut response from a Product ORM instance."""
        return cls(
            id=product.id,
            department_code=product.department.code,
            name=product.name,
            local_name=product.local_name,
            unit=product.unit,
            price_paise=product.price_paise,
            image_url=product.image_url,
            is_featured=product.is_featured,
            is_in_stock=product.is_in_stock,
            needs_cutoff=product.needs_cutoff,
        )
