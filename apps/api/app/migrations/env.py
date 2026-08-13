import asyncio

from alembic import context
from sqlalchemy import pool
from sqlalchemy.ext.asyncio import create_async_engine
from sqlmodel import SQLModel

import app.db.models  # noqa: F401 — declenche le chargement de tous les modeles dans SQLModel.metadata
from app.core.config import get_settings


# apps/web (Payload CMS) gere son propre schema "payload" via ses propres
# migrations (Drizzle) — Alembic ne doit inspecter/migrer que "public".
def include_name(name, type_, parent_names):
    if type_ == "schema":
        return name in (None, "public")
    return True


def do_run_migrations(connection):
    context.configure(
        connection=connection,
        target_metadata=SQLModel.metadata,
        include_schemas=True,
        include_name=include_name,
        compare_type=True,
        compare_server_default=True,
    )
    with context.begin_transaction():
        context.run_migrations()


async def run_async_migrations():
    connectable = create_async_engine(
        str(get_settings().SQLALCHEMY_DATABASE_URI),
        poolclass=pool.NullPool,  # NullPool obligatoire pour les migrations
    )

    async with connectable.connect() as connection:
        await connection.run_sync(do_run_migrations)

    await connectable.dispose()


def run_migrations_online():
    asyncio.run(run_async_migrations())


def run_migrations_offline():
    db_url = str(get_settings().SQLALCHEMY_DATABASE_URI)
    context.configure(
        url=db_url,
        target_metadata=SQLModel.metadata,
        literal_binds=True,
        dialect_opts={"paramstyle": "named"},
        include_name=include_name,
        include_schemas=True,
    )
    with context.begin_transaction():
        context.run_migrations()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
