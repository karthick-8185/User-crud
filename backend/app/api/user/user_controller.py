from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from typing import Optional
from .user_service import UserService
from .user_schema import UserCreate, UserUpdate, UserListResponse

class UserController:
    @staticmethod
    def get_users(db: Session, page: int, size: int, search: Optional[str]) -> UserListResponse:
        users, total = UserService.get_users(db, page, size, search)
        return UserListResponse(
            items=users,
            total=total,
            page=page,
            size=size
        )

    @staticmethod
    def get_user(db: Session, user_id: int):
        user = UserService.get_user_by_id(db, user_id)
        if not user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"User with id {user_id} not found"
            )
        return user

    @staticmethod
    def create_user(db: Session, user_in: UserCreate):
        existing_user = UserService.get_user_by_email(db, user_in.email)
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )
        return UserService.create_user(db, user_in)

    @staticmethod
    def update_user(db: Session, user_id: int, user_in: UserUpdate):
        db_user = UserService.get_user_by_id(db, user_id)
        if not db_user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"User with id {user_id} not found"
            )
        
        if user_in.email and user_in.email != db_user.email:
            existing_user = UserService.get_user_by_email(db, user_in.email)
            if existing_user:
                raise HTTPException(
                    status_code=status.HTTP_400_BAD_REQUEST,
                    detail="Email already in use"
                )
        
        return UserService.update_user(db, db_user, user_in)

    @staticmethod
    def delete_user(db: Session, user_id: int):
        db_user = UserService.get_user_by_id(db, user_id)
        if not db_user:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail=f"User with id {user_id} not found"
            )
        UserService.delete_user(db, db_user)
        return {"detail": "User deleted successfully"}
