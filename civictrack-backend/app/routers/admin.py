
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.deps import require_admin
from app.models import Complaint, User
from app.schemas import ComplaintOut, ComplaintUpdate


router = APIRouter(
    prefix="/admin",
    tags=["Administration"]
)


@router.get(
    "/complaints",
    response_model=list[ComplaintOut]
)
def all_complaints(
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):
    return (
        db.query(Complaint)
        .order_by(Complaint.created_at.desc())
        .all()
    )


@router.patch(
    "/complaints/{complaint_id}",
    response_model=ComplaintOut
)
def update_complaint(
    complaint_id: int,
    payload: ComplaintUpdate,
    db: Session = Depends(get_db),
    admin: User = Depends(require_admin)
):
    complaint = (
        db.query(Complaint)
        .filter(Complaint.id == complaint_id)
        .first()
    )

    if not complaint:
        raise HTTPException(
            status_code=404,
            detail="Complaint not found"
        )

    complaint.status = payload.status
    complaint.admin_note = payload.admin_note

    db.commit()
    db.refresh(complaint)

    return complaint
