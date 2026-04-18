from sqlalchemy.orm import Session
from sqlalchemy import select, func, or_
from typing import Optional, Tuple
from .user_model import User
from .user_schema import UserCreate, UserUpdate
from ...utils.auth import hash_password

class UserService:
    @staticmethod
    def get_users(db: Session, page: int = 1, size: int = 10, search: Optional[str] = None) -> Tuple[list[User], int]:
        query = select(User)
        
        if search:
            search_filter = f"%{search}%"
            query = query.where(
                or_(
                    User.name.ilike(search_filter),
                    User.email.ilike(search_filter)
                )
            )
        
        # Count total for pagination
        total_stmt = select(func.count()).select_from(query.subquery())
        total = db.execute(total_stmt).scalar() or 0
        
        # Apply pagination
        offset = (page - 1) * size
        stmt = query.offset(offset).limit(size)
        result = db.execute(stmt)
        return list(result.scalars().all()), total

    @staticmethod
    def get_user_by_id(db: Session, user_id: int) -> Optional[User]:
        return db.get(User, user_id)

    @staticmethod
    def get_user_by_email(db: Session, email: str) -> Optional[User]:
        stmt = select(User).where(User.email == email)
        return db.execute(stmt).scalar_one_or_none()

    @staticmethod
    def create_user(db: Session, user_in: UserCreate) -> User:
        hashed_pwd = hash_password(user_in.password)
        db_user = User(
            name=user_in.name,
            email=user_in.email,
            hashed_password=hashed_pwd
        )
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user

    @staticmethod
    def update_user(db: Session, db_user: User, user_in: UserUpdate) -> User:
        update_data = user_in.model_dump(exclude_unset=True)
        if "password" in update_data:
            update_data["hashed_password"] = hash_password(update_data.pop("password"))
        
        for key, value in update_data.items():
            setattr(db_user, key, value)
        
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user

    @staticmethod
    def delete_user(db: Session, db_user: User) -> None:
        db.delete(db_user)
        db.commit()
