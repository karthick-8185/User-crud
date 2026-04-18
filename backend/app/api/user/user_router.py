from fastapi import APIRouter, Depends, Query, status
from sqlalchemy.orm import Session
from typing import Optional
from ...database import get_db
from .user_schema import UserCreate, UserUpdate, UserResponse, UserListResponse
from .user_controller import UserController

router = APIRouter(prefix="/user", tags=["Users"])

@router.get("/", response_model=UserListResponse, summary="Retrieve all users with pagination")
def list_users(
    page: int = Query(1, ge=1),
    size: int = Query(10, ge=1, le=100),
    search: Optional[str] = Query(None),
    db: Session = Depends(get_db)
):
    """
    Retrieve all users with support for:
    - **Pagination**: page and size parameters
    - **Search**: filter by name or email
    """
    return UserController.get_users(db, page, size, search)

@router.get("/{id}", response_model=UserResponse, summary="Get a specific user")
def get_user(id: int, db: Session = Depends(get_db)):
    return UserController.get_user(db, id)

@router.post("/", response_model=UserResponse, status_code=status.HTTP_201_CREATED, summary="Create a new user")
def create_user(user_in: UserCreate, db: Session = Depends(get_db)):
    return UserController.create_user(db, user_in)

@router.put("/{id}", response_model=UserResponse, summary="Update an existing user")
def update_user(id: int, user_in: UserUpdate, db: Session = Depends(get_db)):
    return UserController.update_user(db, id, user_in)

@router.delete("/{id}", summary="Delete a user")
def delete_user(id: int, db: Session = Depends(get_db)):
    return UserController.delete_user(db, id)
