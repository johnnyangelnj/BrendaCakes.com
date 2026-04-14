from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime


# User Schemas
class UserBase(BaseModel):
    email: EmailStr
    first_name: str
    last_name: str


class UserCreate(UserBase):
    password: str


class UserResponse(UserBase):
    id: int
    is_active: bool
    is_admin: bool
    created_at: datetime

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    email: Optional[str] = None


# Menu Schemas
class MenuItemBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    category: str
    image_url: Optional[str] = None


class MenuItemCreate(MenuItemBase):
    pass


class MenuItemResponse(MenuItemBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# Order Schemas
class OrderBase(BaseModel):
    name: str
    email: EmailStr
    phone: str
    event_type: str
    event_date: str
    cake_type: str
    message: Optional[str] = None


class OrderCreate(OrderBase):
    pass


class OrderResponse(OrderBase):
    id: int
    status: str
    created_at: datetime

    class Config:
        from_attributes = True


# Gallery Schemas
class GalleryItemBase(BaseModel):
    title: str
    description: Optional[str] = None
    image_url: str
    category: Optional[str] = None


class GalleryItemCreate(GalleryItemBase):
    pass


class GalleryItemResponse(GalleryItemBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True


# Promotion Schemas
class PromotionBase(BaseModel):
    title: str
    description: str
    discount_percent: Optional[int] = None
    code: Optional[str] = None
    expires_at: Optional[datetime] = None


class PromotionCreate(PromotionBase):
    pass


class PromotionResponse(PromotionBase):
    id: int
    active: int
    created_at: datetime

    class Config:
        from_attributes = True
