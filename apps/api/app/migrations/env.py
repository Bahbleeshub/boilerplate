# Script execute par Alembic (outil de migrations DB) - pas importe par le
# reste de l'app. Sert a generer (autogenerate) puis appliquer les migrations
# de schema Postgres via la commande "alembic upgrade head".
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


# "target_metadata=SQLModel.metadata" = la reference qu'Alembic compare a
# l'etat reel de la base pour deduire automatiquement les migrations
# (nouvelles tables/colonnes) via "alembic revision --autogenerate".
def do_run_migrations(connection):
    context.configure(
        connection=connection,
        target_metadata=SQLModel.metadata,
        include_schemas=True,
        include_name=include_name,
        compare_type=True,  # detecte aussi les changements de type de colonne
        compare_server_default=True,  # detecte aussi les changements de valeur par defaut
    )
    with context.begin_transaction():
        context.run_migrations()


# Mode "online" (le plus courant) : Alembic se connecte reellement a la base
# pour executer les migrations.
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


# Mode "offline" : genere le SQL des migrations sans se connecter a une base
# (utile pour relire/valider les requetes avant de les executer en prod).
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


# Point d'entree du script : Alembic appelle ce fichier et decide lui-meme du
# mode (offline/online) selon la commande lancee ; on route vers la bonne
# fonction en consequence.
if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()
