from collections.abc import AsyncGenerator

from sqlalchemy.ext.asyncio import (
    AsyncEngine,
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)

from app.core.config import get_settings

# Lazy — cree au premier appel, pas a l'import (permet les tests sans env vars)
_engine: AsyncEngine | None = None
_session_factory: async_sessionmaker | None = None


def _get_engine() -> AsyncEngine:
    global _engine
    if _engine is None:
        # pool_pre_ping=True — detecte les connexions stales apres inactivite
        _engine = create_async_engine(
            str(get_settings().SQLALCHEMY_DATABASE_URI),
            echo=False,  # passer a True affiche chaque requete SQL executee (debug local)
            pool_size=10,  # nombre de connexions gardees ouvertes en permanence
            max_overflow=20,  # connexions supplementaires autorisees en cas de pic de charge
            pool_pre_ping=True,
        )
    return _engine


def _get_session_factory() -> async_sessionmaker:
    global _session_factory
    if _session_factory is None:
        # expire_on_commit=False OBLIGATOIRE en async
        _session_factory = async_sessionmaker(
            _get_engine(), expire_on_commit=False, class_=AsyncSession
        )
    return _session_factory


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    """1 session par requete. Rollback auto sur exception. Commit = responsabilite du caller."""
    # Fonction generatrice utilisee comme dependance FastAPI (Depends(get_db)
    # dans les routes) : FastAPI ouvre une session avant la requete, l'injecte
    # dans le handler via "yield", puis la ferme automatiquement apres.
    async with _get_session_factory()() as session:
        try:
            yield session
        except Exception:
            await session.rollback()
            raise
