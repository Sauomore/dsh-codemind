import re
from datetime import datetime, timezone

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.db.models import Project, Run


def slugify(name: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", name.strip().lower()).strip("-")
    return slug or "project"


def list_projects(db: Session, owner_id: str, status: str | None = None) -> list[Project]:
    stmt = select(Project).where(Project.owner_id == owner_id)
    if status:
        stmt = stmt.where(Project.status == status)
    return list(db.scalars(stmt.order_by(Project.updated_at.desc().nullslast())).all())


def get_project(db: Session, project_id: str, owner_id: str) -> Project | None:
    return db.scalar(select(Project).where(Project.id == project_id, Project.owner_id == owner_id))


def create_project(db: Session, owner_id: str, name: str, description: str = "") -> Project:
    project = Project(
        name=name,
        slug=slugify(name),
        description=description,
        owner_id=owner_id,
    )
    db.add(project)
    db.commit()
    db.refresh(project)
    return project


def update_project(db: Session, project: Project, **changes) -> Project:
    for key, value in changes.items():
        if value is not None:
            setattr(project, key, value)
    db.commit()
    db.refresh(project)
    return project


def delete_project(db: Session, project: Project) -> None:
    db.delete(project)
    db.commit()


def start_run(db: Session, project: Project) -> Run:
    run = Run(project_id=project.id, status="queued")
    db.add(run)
    db.commit()
    db.refresh(run)
    return run


def finish_run(db: Session, run: Run, status: str, log_url: str | None = None) -> Run:
    run.status = status
    run.finished_at = datetime.now(timezone.utc)
    run.log_url = log_url
    db.commit()
    db.refresh(run)
    return run


def list_runs(db: Session, project_id: str, limit: int = 20) -> list[Run]:
    stmt = select(Run).where(Run.project_id == project_id).order_by(Run.started_at.desc()).limit(limit)
    return list(db.scalars(stmt).all())
