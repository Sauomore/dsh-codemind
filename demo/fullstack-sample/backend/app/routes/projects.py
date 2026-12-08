from typing import Annotated

from fastapi import APIRouter, Depends, HTTPException, status
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.routes.auth import current_user
from app.schemas import ProjectIn, ProjectOut, RunOut, UserOut
from app.services import project_service

router = APIRouter()


@router.get("", response_model=list[ProjectOut])
def list_projects(
    user: Annotated[UserOut, Depends(current_user)],
    db: Annotated[Session, Depends(get_db)],
    status_filter: str | None = None,
) -> list[ProjectOut]:
    projects = project_service.list_projects(db, user.id, status_filter)
    return [ProjectOut.model_validate(item, from_attributes=True) for item in projects]


@router.post("", response_model=ProjectOut, status_code=status.HTTP_201_CREATED)
def create_project(
    payload: ProjectIn,
    user: Annotated[UserOut, Depends(current_user)],
    db: Annotated[Session, Depends(get_db)],
) -> ProjectOut:
    project = project_service.create_project(db, user.id, payload.name, payload.description or "")
    return ProjectOut.model_validate(project, from_attributes=True)


@router.get("/{project_id}", response_model=ProjectOut)
def get_project(
    project_id: str,
    user: Annotated[UserOut, Depends(current_user)],
    db: Annotated[Session, Depends(get_db)],
) -> ProjectOut:
    project = project_service.get_project(db, project_id, user.id)
    if project is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="project not found")
    return ProjectOut.model_validate(project, from_attributes=True)


@router.patch("/{project_id}", response_model=ProjectOut)
def update_project(
    project_id: str,
    payload: ProjectIn,
    user: Annotated[UserOut, Depends(current_user)],
    db: Annotated[Session, Depends(get_db)],
) -> ProjectOut:
    project = project_service.get_project(db, project_id, user.id)
    if project is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="project not found")
    updated = project_service.update_project(db, project, name=payload.name, description=payload.description)
    return ProjectOut.model_validate(updated, from_attributes=True)


@router.delete("/{project_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_project(
    project_id: str,
    user: Annotated[UserOut, Depends(current_user)],
    db: Annotated[Session, Depends(get_db)],
) -> None:
    project = project_service.get_project(db, project_id, user.id)
    if project is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="project not found")
    project_service.delete_project(db, project)


@router.get("/{project_id}/runs", response_model=list[RunOut])
def list_runs(
    project_id: str,
    user: Annotated[UserOut, Depends(current_user)],
    db: Annotated[Session, Depends(get_db)],
) -> list[RunOut]:
    runs = project_service.list_runs(db, project_id)
    return [RunOut.model_validate(item, from_attributes=True) for item in runs]


@router.post("/{project_id}/runs", response_model=RunOut, status_code=status.HTTP_201_CREATED)
def start_run(
    project_id: str,
    user: Annotated[UserOut, Depends(current_user)],
    db: Annotated[Session, Depends(get_db)],
) -> RunOut:
    project = project_service.get_project(db, project_id, user.id)
    if project is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="project not found")
    run = project_service.start_run(db, project)
    return RunOut.model_validate(run, from_attributes=True)
